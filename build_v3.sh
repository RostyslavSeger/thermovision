#!/usr/bin/env bash
set -e

if [ ! -f "$GITHUB_WORKSPACE/release.keystore" ]; then
  echo "ERROR: release.keystore NOT FOUND!"
  exit 1
fi

mkdir -p twa/src/main/res/drawable
mkdir -p twa/src/main/res/mipmap-xxxhdpi
mkdir -p twa/src/main/res/xml
mkdir -p twa/src/main/java/io/github/rostyslavseger/tvapp

cp "$GITHUB_WORKSPACE/icon-512.png" twa/src/main/res/drawable/ic_launcher.png
cp "$GITHUB_WORKSPACE/icon-512.png" twa/src/main/res/mipmap-xxxhdpi/ic_launcher.png

cd twa

python3 -c '
xml = """<?xml version="1.0" encoding="utf-8"?>
<resources>
    <usb-device vendor-id="13428" product-id="17858" />
    <usb-device vendor-id="13428" />
    <usb-device class="255" />
    <usb-device class="14" subclass="1" />
    <usb-device class="239" subclass="2" />
</resources>
"""
open("src/main/res/xml/usb_device_filter.xml", "w").write(xml)

ns_a = "http://schemas.android" + ".com/apk/res/android"
manifest = f"""<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="{ns_a}">
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="com.android.vending.BILLING" />
    <uses-feature android:name="android.hardware.usb.host" android:required="false" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="ThermoVision PRO"
        android:hardwareAccelerated="true"
        android:supportsRtl="true"
        android:usesCleartextTraffic="true"
        android:theme="@android:style/Theme.NoTitleBar.Fullscreen">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|screenSize|keyboardHidden"
            android:screenOrientation="fullSensor"
            android:label="ThermoVision">
            <meta-data
                android:name="android.hardware.usb.action.USB_DEVICE_ATTACHED"
                android:resource="@xml/usb_device_filter" />
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.hardware.usb.action.USB_DEVICE_ATTACHED" />
            </intent-filter>
        </activity>
    </application>
</manifest>
"""
open("src/main/AndroidManifest.xml", "w").write(manifest)
'
cat << 'EOF' > src/main/java/io/github/rostyslavseger/tvapp/MainActivity.java
package io.github.rostyslavseger.tvapp;

import android.Manifest;
import android.app.Activity;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.hardware.usb.*;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.*;
import com.android.billingclient.api.*;
import java.io.*;
import java.net.*;
import java.util.*;

public class MainActivity extends Activity {
    private static final String ACTION_USB_PERMISSION = "io.github.rostyslavseger.tvapp.USB_PERMISSION";
    private WebView webView;
    private ValueCallback<Uri[]> fileCallback;
    private BillingClient billingClient;
    private volatile byte[] latestJpeg = null;
    private volatile String usbStatus = "DISCONNECTED";
    private ServerSocket httpServer;
    private volatile boolean running = true;

    private final BroadcastReceiver usbReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            try {
                String action = intent.getAction();
                if (ACTION_USB_PERMISSION.equals(action)) {
                    UsbDevice device = intent.getParcelableExtra(UsbManager.EXTRA_DEVICE);
                    if (intent.getBooleanExtra(UsbManager.EXTRA_PERMISSION_GRANTED, false) && device != null) {
                        startThermalReader(device);
                    }
                } else if (UsbManager.ACTION_USB_DEVICE_ATTACHED.equals(action)) {
                    checkUsbDevices();
                }
            } catch (Throwable ignored) {}
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#05070e"));
        setContentView(webView);

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setGeolocationEnabled(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);

        webView.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void buyPro() {
                runOnUiThread(() -> launchGooglePlayBilling("monthly-pro"));
            }
            @JavascriptInterface
            public void buyProPlan(String planId) {
                runOnUiThread(() -> launchGooglePlayBilling(planId));
            }
        }, "AndroidBilling");

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> request.grant(request.getResources()));
            }
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                callback.invoke(origin, true, false);
            }
            @Override
            public boolean onShowFileChooser(WebView wv, ValueCallback<Uri[]> cb, FileChooserParams params) {
                fileCallback = cb;
                startActivityForResult(params.createIntent(), 101);
                return true;
            }
        });

        requestRuntimePermissions();
        initBilling();
        try {
            IntentFilter filter = new IntentFilter(ACTION_USB_PERMISSION);
            filter.addAction(UsbManager.ACTION_USB_DEVICE_ATTACHED);
            if (Build.VERSION.SDK_INT >= 33) {
                registerReceiver(usbReceiver, filter, Context.RECEIVER_EXPORTED);
            } else {
                registerReceiver(usbReceiver, filter);
            }
            startLocalBridgeServer();
            checkUsbDevices();
        } catch (Throwable ignored) {}

        String appUrl = "https://" + "rostyslavseger" + ".github.io" + "/thermovision/";
        webView.loadUrl(appUrl);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
        private void requestRuntimePermissions() {
        List<String> perms = new ArrayList<>();
        String[] req = {Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO, Manifest.permission.ACCESS_FINE_LOCATION};
        for (String p : req) {
            if (checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) perms.add(p);
        }
        if (!perms.isEmpty()) requestPermissions(perms.toArray(new String[0]), 100);
    }

    private void initBilling() {
        try {
            billingClient = BillingClient.newBuilder(this)
                .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .setListener((res, purchases) -> {
                    if (res.getResponseCode() == BillingClient.BillingResponseCode.OK && purchases != null) {
                        for (Purchase p : purchases) {
                            if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                                if (!p.isAcknowledged()) {
                                    billingClient.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build(), r -> {});
                                }
                                runOnUiThread(() -> webView.evaluateJavascript("localStorage.setItem('tv_pro','1');if(typeof isPro!=='undefined')isPro=true;if(typeof updateProUI==='function')updateProUI();", null));
                            }
                        }
                    }
                }).build();
            billingClient.startConnection(new BillingClientStateListener() {
                @Override public void onBillingSetupFinished(BillingResult res) {
                    if (res.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                        billingClient.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.SUBS).build(), (r, list) -> {
                            if (list != null && !list.isEmpty()) {
                                runOnUiThread(() -> webView.evaluateJavascript("localStorage.setItem('tv_pro','1');if(typeof isPro!=='undefined')isPro=true;if(typeof updateProUI==='function')updateProUI();", null));
                            }
                        });
                    }
                }
                @Override public void onBillingServiceDisconnected() {}
            });
        } catch (Throwable ignored) {}
    }

    private void launchGooglePlayBilling(String planId) {
        if (billingClient == null || !billingClient.isReady()) return;
        QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
            .setProductList(Collections.singletonList(QueryProductDetailsParams.Product.newBuilder()
                .setProductId("thermovision_pro").setProductType(BillingClient.ProductType.SUBS).build())).build();
        billingClient.queryProductDetailsAsync(params, (res, result) -> {
            List<ProductDetails> list = result != null ? result.getProductDetailsList() : null;
            if (list != null && !list.isEmpty()) {
                ProductDetails pd = list.get(0);
                String token = "";
                if (pd.getSubscriptionOfferDetails() != null) {
                    for (ProductDetails.SubscriptionOfferDetails offer : pd.getSubscriptionOfferDetails()) {
                        if (planId != null && planId.equals(offer.getBasePlanId())) {
                            token = offer.getOfferToken();
                            break;
                        }
                    }
                    if (token.isEmpty() && !pd.getSubscriptionOfferDetails().isEmpty()) {
                        token = pd.getSubscriptionOfferDetails().get(0).getOfferToken();
                    }
                }
                BillingFlowParams flow = BillingFlowParams.newBuilder()
                    .setProductDetailsParamsList(Collections.singletonList(
                        BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(pd).setOfferToken(token).build())).build();
                runOnUiThread(() -> billingClient.launchBillingFlow(this, flow));
            }
        });
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == 101 && fileCallback != null) {
            fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
            fileCallback = null;
        }
        super.onActivityResult(req, res, data);
    }
        private void checkUsbDevices() {
        try {
            UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);
            if (manager == null) return;
            for (UsbDevice device : manager.getDeviceList().values()) {
                if ((device.getVendorId() == 0x3474) || device.getInterfaceCount() > 0) {
                    if (manager.hasPermission(device)) startThermalReader(device);
                    else {
                        int flags = Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0;
                        manager.requestPermission(device, PendingIntent.getBroadcast(this, 0, new Intent(ACTION_USB_PERMISSION), flags));
                    }
                    break;
                }
            }
        } catch (Throwable ignored) {}
    }

    private void startThermalReader(final UsbDevice device) {
        usbStatus = "CONNECTED:" + device.getProductName() + " (Init Tiny1C/UVC...)";
        new Thread(() -> {
            try {
                UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);
                UsbDeviceConnection conn = manager.openDevice(device);
                if (conn == null) { usbStatus = "ERR:openDevice null"; return; }

                // Захватываем все интерфейсы (I0 командный, I1 видеопоток для Tiny1-C class 255)
                List<UsbEndpoint> bulkIns = new ArrayList<>();
                List<UsbEndpoint> bulkOuts = new ArrayList<>();
                UsbInterface uvcIface = null;
                UsbEndpoint uvcIn = null;

                for (int i = 0; i < device.getInterfaceCount(); i++) {
                    UsbInterface iface = device.getInterface(i);
                    conn.claimInterface(iface, true);
                    if (iface.getAlternateSetting() > 0) conn.setInterface(iface);
                    for (int j = 0; j < iface.getEndpointCount(); j++) {
                        UsbEndpoint ep = iface.getEndpoint(j);
                        if (ep.getType() == UsbConstants.USB_ENDPOINT_XFER_BULK) {
                            if (ep.getDirection() == UsbConstants.USB_DIR_IN) {
                                bulkIns.add(ep);
                                if (iface.getInterfaceClass() == 14) { uvcIface = iface; uvcIn = ep; }
                            } else {
                                bulkOuts.add(ep);
                            }
                        }
                    }
                }

                if (bulkIns.isEmpty()) {
                    usbStatus = "ERR:No Bulk IN (" + device.getInterfaceCount() + " ifaces)";
                    return;
                }

                boolean isVendorTiny1C = (device.getInterface(0).getInterfaceClass() == 255 || device.getVendorId() == 0x3474);
                UsbEndpoint videoIn = (isVendorTiny1C && bulkIns.size() > 1) ? bulkIns.get(1) : (uvcIn != null ? uvcIn : bulkIns.get(0));
                UsbEndpoint cmdOut = !bulkOuts.isEmpty() ? bulkOuts.get(0) : null;

                if (isVendorTiny1C) {
                    // Последовательность инициализации и запуска потока InfiRay Tiny1-C / Thermal Master P1 (256x192)
                    byte[] dummy = new byte[64];
                    conn.controlTransfer(0xC1, 0x01, 0x0000, 0, dummy, 8, 500);
                    // Команда пробуждения сенсора и запуска Y16/256x192 видеопотока Tiny1-C
                    byte[] wakeCmd = new byte[]{0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00};
                    conn.controlTransfer(0x41, 0x01, 0x0001, 0, wakeCmd, 8, 500);
                    conn.controlTransfer(0x41, 0x02, 0x0001, 0, wakeCmd, 8, 500);
                    // Стандартный 24-байтный пакет Tiny1-C START_PREVIEW (cmd 0x0401 / 0x0101, 256x192)
                    byte[] startPreview = new byte[]{
                        0x14, 0x00, 0x00, 0x00, 0x01, 0x04, 0x00, 0x00,
                        0x00, 0x01, (byte)0xC0, 0x00, 0x01, 0x00, 0x00, 0x00,
                        0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00
                    };
                    conn.controlTransfer(0x41, 0x04, 0x0001, 0, startPreview, startPreview.length, 500);
                    if (cmdOut != null) {
                        conn.bulkTransfer(cmdOut, startPreview, startPreview.length, 300);
                    }
                    usbStatus = "Tiny1C[I" + (bulkIns.size() > 1 ? 1 : 0) + "] Start...";
                } else if (uvcIface != null) {
                    int vsId = uvcIface.getId();
                    byte[] probe = new byte[26];
                    if (conn.controlTransfer(0xA1, 0x87, 0x0100, vsId, probe, 26, 1000) < 26) {
                        probe[0] = 0x01; probe[2] = 0x01; probe[3] = 0x01;
                        probe[4] = (byte)0x80; probe[5] = 0x1A; probe[6] = 0x06;
                    }
                    conn.controlTransfer(0x21, 0x01, 0x0100, vsId, probe, 26, 1000);
                    conn.controlTransfer(0x21, 0x01, 0x0200, vsId, probe, 26, 1000);
                    usbStatus = "UVC[I" + vsId + "] Start...";
                }
                                int w = 256, h = 192;
                int xferSize = 16384;
                byte[] pkt = new byte[xferSize];
                ByteArrayOutputStream frameBuf = new ByteArrayOutputStream(256 * 256 * 2);
                Bitmap bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                int[] pixels = new int[w * h];
                long totalBytes = 0;

                while (running) {
                    int len = conn.bulkTransfer(videoIn, pkt, pkt.length, 400);
                    if (len > 0) {
                        totalBytes += len;
                        frameBuf.write(pkt, 0, len);
                        if (frameBuf.size() >= 256 * 192 * 2) {
                            byte[] raw = frameBuf.toByteArray();
                            frameBuf.reset();
                            int offset = raw.length > 256 * 192 * 2 ? (raw.length - 256 * 192 * 2) : 0;
                            int minV = 65535, maxV = 0;
                            for (int k = 0; k < w * h; k++) {
                                int idx = offset + k * 2;
                                int v = ((raw[idx + 1] & 0xFF) << 8) | (raw[idx] & 0xFF);
                                if (v > 100 && v < 65000) {
                                    if (v < minV) minV = v;
                                    if (v > maxV) maxV = v;
                                }
                            }
                            int span = Math.max(1, maxV - minV);
                            for (int k = 0; k < w * h; k++) {
                                int idx = offset + k * 2;
                                int v = ((raw[idx + 1] & 0xFF) << 8) | (raw[idx] & 0xFF);
                                int norm = Math.min(255, Math.max(0, ((v - minV) * 255) / span));
                                int r = Math.min(255, Math.max(0, (int)(norm * 1.5)));
                                int g = Math.min(255, Math.max(0, (norm - 90) * 2));
                                int b = Math.max(0, 220 - Math.abs(norm - 85) * 2);
                                pixels[k] = Color.rgb(r, g, b);
                            }
                            bmp.setPixels(pixels, 0, w, 0, 0, w, h);
                            ByteArrayOutputStream baos = new ByteArrayOutputStream();
                            bmp.compress(Bitmap.CompressFormat.JPEG, 88, baos);
                            latestJpeg = baos.toByteArray();
                        }
                    } else {
                        // Если второй интерфейс молчит, пробуем первый
                        if (isVendorTiny1C && bulkIns.size() > 1 && totalBytes == 0) {
                            videoIn = (videoIn == bulkIns.get(1)) ? bulkIns.get(0) : bulkIns.get(1);
                        }
                        usbStatus = "P1[c" + device.getInterface(0).getInterfaceClass() + "/ins:" + bulkIns.size() + "] B:" + totalBytes + " R:" + len;
                    }
                }
                conn.close();
            } catch (Throwable t) {
                usbStatus = "USB ERR: " + t.getMessage();
            }
        }).start();
    }

    private void startLocalBridgeServer() {
        new Thread(() -> {
            try {
                httpServer = new ServerSocket(8765, 5, InetAddress.getByName("127.0.0.1"));
                while (running) handleClient(httpServer.accept());
            } catch (Throwable ignored) {}
        }).start();
    }

    private void handleClient(Socket s) {
        try (BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream())); OutputStream out = s.getOutputStream()) {
            String line = in.readLine();
            if (line != null && line.contains("/refresh")) {
                checkUsbDevices();
            }
            if (line != null && line.contains("/frame.jpg") && latestJpeg != null) {
                out.write(("HTTP/1.1 200 OK\r\nAccess-Control-Allow-Origin: *\r\nContent-Type: image/jpeg\r\nContent-Length: " + latestJpeg.length + "\r\n\r\n").getBytes());
                out.write(latestJpeg);
            } else {
                byte[] body = usbStatus.getBytes();
                out.write(("HTTP/1.1 200 OK\r\nAccess-Control-Allow-Origin: *\r\nContent-Type: text/plain\r\nContent-Length: " + body.length + "\r\n\r\n").getBytes());
                out.write(body);
            }
            out.flush(); s.close();
        } catch (Throwable ignored) {}
    }

    @Override
    protected void onDestroy() {
        running = false;
        try { unregisterReceiver(usbReceiver); if (httpServer != null) httpServer.close(); } catch (Throwable ignored) {}
        super.onDestroy();
    }
}
EOF
cat << 'EOF' > gradle.properties
android.useAndroidX=true
android.enableJetifier=true
android.suppressUnsupportedCompileSdk=36
org.gradle.jvmargs=-Xmx2048m
EOF

cat << 'EOF' > settings.gradle
rootProject.name = "twa"
EOF

cat << 'EOF' > build.gradle
buildscript {
    repositories {
        google()
        maven { url "https://google.com" }
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.5.2'
    }
}
allprojects {
    repositories {
        google()
        maven { url "https://google.com" }
        mavenCentral()
    }
}
apply plugin: 'com.android.application'
android {
    namespace 'io.github.rostyslavseger.tvapp'
    compileSdk 36
    defaultConfig {
        applicationId "io.github.rostyslavseger.tvapp"
        minSdk 24
        targetSdk 36
        versionCode 11
        versionName "1.1.8"
    }
    buildTypes {
        release {
            minifyEnabled false
        }
    }
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
}
dependencies {
    implementation 'com.android.billingclient:billing:8.0.0'
}
EOF

gradle wrapper --gradle-version 8.7
./gradlew bundleRelease --max-workers=2 --console=plain \
  -Pandroid.injected.signing.store.file="$GITHUB_WORKSPACE/release.keystore" \
  -Pandroid.injected.signing.store.password="Thermo2026" \
  -Pandroid.injected.signing.key.alias="tvkey" \
  -Pandroid.injected.signing.key.password="Thermo2026"
  
