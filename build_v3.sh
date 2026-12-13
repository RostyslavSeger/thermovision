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
    <usb-device class="14" subclass="2" />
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
import android.graphics.SurfaceTexture;
import android.hardware.usb.*;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Surface;
import android.webkit.*;
import com.android.billingclient.api.*;
import com.serenegiant.usb.IFrameCallback;
import com.serenegiant.usb.USBMonitor;
import com.serenegiant.usb.UVCCamera;
import java.io.*;
import java.net.*;
import java.nio.ByteBuffer;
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

    private USBMonitor uvcMonitor;
    private UVCCamera uvcCamera;
    private SurfaceTexture dummyTexture;

    private final BroadcastReceiver usbReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            try {
                String action = intent.getAction();
                if (ACTION_USB_PERMISSION.equals(action)) {
                    UsbDevice device = intent.getParcelableExtra(UsbManager.EXTRA_DEVICE);
                    if (intent.getBooleanExtra(UsbManager.EXTRA_PERMISSION_GRANTED, false) && device != null) {
                        handleConnectedDevice(device);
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
        initUvcEngine();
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
        private void initUvcEngine() {
        try {
            dummyTexture = new SurfaceTexture(10);
            uvcMonitor = new USBMonitor(this, new USBMonitor.OnDeviceConnectListener() {
                @Override public void onAttach(UsbDevice device) {
                    if (device.getInterfaceCount() > 0 && device.getInterface(0).getInterfaceClass() != 255) {
                        uvcMonitor.requestPermission(device);
                    }
                }
                @Override public void onConnect(UsbDevice device, USBMonitor.UsbControlBlock ctrlBlock, boolean createNew) {
                    if (device.getInterfaceCount() > 0 && device.getInterface(0).getInterfaceClass() == 255) return;
                    new Thread(() -> {
                        try {
                            if (uvcCamera != null) { uvcCamera.destroy(); uvcCamera = null; }
                            UVCCamera cam = new UVCCamera();
                            cam.open(ctrlBlock);
                            try {
                                cam.setPreviewSize(256, 192, UVCCamera.FRAME_FORMAT_YUYV);
                            } catch (Throwable e1) {
                                try {
                                    cam.setPreviewSize(320, 240, UVCCamera.DEFAULT_PREVIEW_MODE);
                                } catch (Throwable e2) {
                                    cam.setPreviewSize(640, 480, UVCCamera.DEFAULT_PREVIEW_MODE);
                                }
                            }
                            cam.setPreviewTexture(dummyTexture);
                            cam.setFrameCallback(new IFrameCallback() {
                                @Override
                                public void onFrame(ByteBuffer frame) {
                                    try {
                                        int cap = frame.remaining();
                                        if (cap < 160 * 120 * 2) return;
                                        byte[] data = new byte[cap];
                                        frame.get(data);
                                        int fw = cap >= 640 * 480 * 2 ? 640 : (cap >= 320 * 240 * 2 ? 320 : (cap >= 256 * 192 * 2 ? 256 : 160));
                                        int fh = cap >= 640 * 480 * 2 ? 480 : (cap >= 320 * 240 * 2 ? 240 : (cap >= 256 * 192 * 2 ? 192 : 120));
                                        Bitmap bmp = Bitmap.createBitmap(fw, fh, Bitmap.Config.ARGB_8888);
                                        int[] px = new int[fw * fh];
                                        for (int k = 0; k < fw * fh; k++) {
                                            int y = data[k * 2] & 0xFF;
                                            int r = Math.min(255, Math.max(0, (int)(y * 1.5)));
                                            int g = Math.min(255, Math.max(0, (y - 85) * 2));
                                            int b = Math.max(0, 220 - Math.abs(y - 85) * 2);
                                            px[k] = Color.rgb(r, g, b);
                                        }
                                        bmp.setPixels(px, 0, fw, 0, 0, fw, fh);
                                        ByteArrayOutputStream baos = new ByteArrayOutputStream();
                                        bmp.compress(Bitmap.CompressFormat.JPEG, 85, baos);
                                        latestJpeg = baos.toByteArray();
                                        usbStatus = "UVC LIVE: " + device.getProductName() + " (" + fw + "x" + fh + ")";
                                    } catch (Throwable ignored) {}
                                }
                            }, UVCCamera.PIXEL_FORMAT_YUV420SP);
                            cam.startPreview();
                            uvcCamera = cam;
                            usbStatus = "UVC STREAMING: " + device.getProductName();
                        } catch (Throwable t) {
                            usbStatus = "UVC ERR: " + t.getMessage();
                        }
                    }).start();
                }
                @Override public void onDisconnect(UsbDevice device, USBMonitor.UsbControlBlock ctrlBlock) {
                    if (uvcCamera != null) { try { uvcCamera.destroy(); } catch (Throwable ignored) {} uvcCamera = null; }
                    usbStatus = "DISCONNECTED";
                }
                @Override public void onDettach(UsbDevice device) { usbStatus = "DISCONNECTED"; }
                @Override public void onCancel(UsbDevice device) {}
            });
            uvcMonitor.register();
        } catch (Throwable ignored) {}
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
                if ((device.getVendorId() == 0x3474) || (device.getInterfaceCount() > 0 && device.getInterface(0).getInterfaceClass() == 255)) {
                    if (manager.hasPermission(device)) handleConnectedDevice(device);
                    else {
                        int flags = Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0;
                        manager.requestPermission(device, PendingIntent.getBroadcast(this, 0, new Intent(ACTION_USB_PERMISSION), flags));
                    }
                    break;
                }
            }
        } catch (Throwable ignored) {}
    }

    private void handleConnectedDevice(UsbDevice device) {
        if (device.getInterfaceCount() > 0 && device.getInterface(0).getInterfaceClass() != 255) {
            if (uvcMonitor != null) uvcMonitor.requestPermission(device);
            return;
        }
        startThermalReader(device);
    }

    private void startThermalReader(final UsbDevice device) {
        usbStatus = "Tiny1C: Waking " + device.getProductName() + "...";
        new Thread(() -> {
            try {
                UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);
                UsbDeviceConnection conn = manager.openDevice(device);
                if (conn == null) { usbStatus = "ERR:openDevice null"; return; }

                List<UsbEndpoint> bulkIns = new ArrayList<>();
                List<UsbEndpoint> bulkOuts = new ArrayList<>();

                for (int i = 0; i < device.getInterfaceCount(); i++) {
                    UsbInterface iface = device.getInterface(i);
                    conn.claimInterface(iface, true);
                    if (iface.getAlternateSetting() > 0) conn.setInterface(iface);
                    for (int j = 0; j < iface.getEndpointCount(); j++) {
                        UsbEndpoint ep = iface.getEndpoint(j);
                        if (ep.getType() == UsbConstants.USB_ENDPOINT_XFER_BULK) {
                            if (ep.getDirection() == UsbConstants.USB_DIR_IN) bulkIns.add(ep);
                            else bulkOuts.add(ep);
                        }
                    }
                }

                // Запускаем параллельное чтение со ВСЕХ Bulk IN эндпоинтов (I0 и I1 одновременно)
                final long[] rxCounter = new long[]{0};
                for (int idx = 0; idx < bulkIns.size(); idx++) {
                    final UsbEndpoint epIn = bulkIns.get(idx);
                    final int epIdx = idx;
                    new Thread(() -> {
                        byte[] pkt = new byte[16384];
                        ByteArrayOutputStream frameBuf = new ByteArrayOutputStream(256 * 256 * 2);
                        Bitmap bmp = Bitmap.createBitmap(256, 192, Bitmap.Config.ARGB_8888);
                        int[] pixels = new int[256 * 192];
                        while (running) {
                            int len = conn.bulkTransfer(epIn, pkt, pkt.length, 300);
                            if (len > 0) {
                                rxCounter[0] += len;
                                frameBuf.write(pkt, 0, len);
                                if (frameBuf.size() >= 256 * 192 * 2) {
                                    byte[] raw = frameBuf.toByteArray();
                                    frameBuf.reset();
                                    int offset = raw.length > 256 * 192 * 2 ? (raw.length - 256 * 192 * 2) : 0;
                                    int minV = 65535, maxV = 0;
                                    for (int k = 0; k < 256 * 192; k++) {
                                        int p = offset + k * 2;
                                        int v = ((raw[p + 1] & 0xFF) << 8) | (raw[p] & 0xFF);
                                        if (v > 100 && v < 65000) {
                                            if (v < minV) minV = v;
                                            if (v > maxV) maxV = v;
                                        }
                                    }
                                    int span = Math.max(1, maxV - minV);
                                    for (int k = 0; k < 256 * 192; k++) {
                                        int p = offset + k * 2;
                                        int v = ((raw[p + 1] & 0xFF) << 8) | (raw[p] & 0xFF);
                                        int norm = Math.min(255, Math.max(0, ((v - minV) * 255) / span));
                                        int r = Math.min(255, Math.max(0, (int)(norm * 1.5)));
                                        int g = Math.min(255, Math.max(0, (norm - 90) * 2));
                                        int b = Math.max(0, 220 - Math.abs(norm - 85) * 2);
                                        pixels[k] = Color.rgb(r, g, b);
                                    }
                                    bmp.setPixels(pixels, 0, 256, 0, 0, 256, 192);
                                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                                    bmp.compress(Bitmap.CompressFormat.JPEG, 88, baos);
                                    latestJpeg = baos.toByteArray();
                                    usbStatus = "P1 LIVE [EP" + epIdx + "] RX:" + rxCounter[0];
                                }
                            }
                        }
                    }).start();
                }
                                // Отправляем последовательность команд пробуждения и старта матрицы Tiny1-C / Xinfrared P1
                byte[][] ctrlCmds = new byte[][]{
                    {0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00},
                    {0x01, 0x01, 0x00, 0x00, 0x00, 0x01, (byte)0xC0, 0x00},
                    {0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00},
                    {0x14, 0x00, 0x00, 0x00, 0x01, 0x04, 0x00, 0x00, 0x00, 0x01, (byte)0xC0, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00},
                    {0x0C, 0x00, 0x00, 0x00, 0x01, 0x01, 0x00, 0x00, 0x00, 0x01, (byte)0xC0, 0x00, 0x00, 0x00, 0x00, 0x00}
                };

                StringBuilder ackLog = new StringBuilder();
                for (int req = 0x01; req <= 0x08; req++) {
                    byte[] buf = new byte[16];
                    int rIn = conn.controlTransfer(0xC1, req, 0x0000, 0, buf, 8, 150);
                    if (rIn > 0) ackLog.append("R").append(req).append(":").append(rIn).append(" ");
                }

                for (byte[] cmd : ctrlCmds) {
                    if (rxCounter[0] > 0) break;
                    conn.controlTransfer(0x41, 0x01, 0x0000, 0, cmd, cmd.length, 200);
                    conn.controlTransfer(0x41, 0x01, 0x0001, 0, cmd, cmd.length, 200);
                    conn.controlTransfer(0x41, 0x04, 0x0001, 0, cmd, cmd.length, 200);
                    for (UsbEndpoint epOut : bulkOuts) {
                        conn.bulkTransfer(epOut, cmd, cmd.length, 200);
                    }
                    Thread.sleep(250);
                }

                if (rxCounter[0] == 0) {
                    usbStatus = "P1[c255|in:" + bulkIns.size() + "/out:" + bulkOuts.size() + "] ACK:[" + ackLog.toString().trim() + "]";
                }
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
        try {
            unregisterReceiver(usbReceiver);
            if (uvcCamera != null) uvcCamera.destroy();
            if (uvcMonitor != null) uvcMonitor.unregister();
            if (httpServer != null) httpServer.close();
        } catch (Throwable ignored) {}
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

python3 -c '
m_url = "https://maven" + ".google.com"
j_url = "https://jitpack" + ".io"
gradle = f"""buildscript {{
    repositories {{
        google()
        maven {{ url "{m_url}" }}
        mavenCentral()
    }}
    dependencies {{
        classpath '\''com.android.tools.build:gradle:8.5.2'\''
    }}
}}
allprojects {{
    repositories {{
        google()
        maven {{ url "{m_url}" }}
        maven {{ url "{j_url}" }}
        mavenCentral()
    }}
}}
apply plugin: '\''com.android.application'\''
android {{
    namespace '\''io.github.rostyslavseger.tvapp'\''
    compileSdk 36
    defaultConfig {{
        applicationId "io.github.rostyslavseger.tvapp"
        minSdk 24
        targetSdk 36
        versionCode 12
        versionName "1.2.0"
        ndk {{
            abiFilters '\''armeabi-v7a'\'', '\''arm64-v8a'\''
        }}
    }}
    buildTypes {{
        release {{
            minifyEnabled false
        }}
    }}
    compileOptions {{
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }}
}}
dependencies {{
    implementation '\''com.android.billingclient:billing:8.0.0'\''
    implementation '\''com.github.jiangdongguo:AndroidUSBCamera:2.3.4'\''
}}
"""
open("build.gradle", "w").write(gradle)
'

gradle wrapper --gradle-version 8.7
./gradlew bundleRelease --max-workers=2 --console=plain \
  -Pandroid.injected.signing.store.file="$GITHUB_WORKSPACE/release.keystore" \
  -Pandroid.injected.signing.store.password="Thermo2026" \
  -Pandroid.injected.signing.key.alias="tvkey" \
  -Pandroid.injected.signing.key.password="Thermo2026"
  
