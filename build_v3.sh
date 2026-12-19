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
    <uses-feature android:name="android.hardware.camera.external" android:required="false" />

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
import android.graphics.ImageFormat;
import android.hardware.camera2.*;
import android.hardware.usb.*;
import android.media.Image;
import android.media.ImageReader;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.view.Surface;
import android.webkit.*;
import com.android.billingclient.api.*;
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
    private CameraDevice extCamDevice;
    private ImageReader extImageReader;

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
                ws.setCacheMode(WebSettings.LOAD_NO_CACHE);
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
        webView.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void savePdf(String base64Data, String fileName, String msg) {
                runOnUiThread(() -> {
                    try {
                        byte[] pdfBytes = android.util.Base64.decode(base64Data, android.util.Base64.DEFAULT);
                        if (Build.VERSION.SDK_INT >= 29) {
                            android.content.ContentValues cv = new android.content.ContentValues();
                            cv.put(android.provider.MediaStore.MediaColumns.DISPLAY_NAME, fileName);
                            cv.put(android.provider.MediaStore.MediaColumns.MIME_TYPE, "application/pdf");
                            cv.put(android.provider.MediaStore.MediaColumns.RELATIVE_PATH, android.os.Environment.DIRECTORY_DOWNLOADS);
                            Uri uri = getContentResolver().insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                            if (uri != null) {
                                try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                                    if (os != null) os.write(pdfBytes);
                                }
                                android.widget.Toast.makeText(MainActivity.this, msg + " (Downloads/" + fileName + ")", android.widget.Toast.LENGTH_LONG).show();
                            }
                        } else {
                            File dir = android.os.Environment.getExternalStoragePublicDirectory(android.os.Environment.DIRECTORY_DOWNLOADS);
                            File out = new File(dir, fileName);
                            try (FileOutputStream fos = new FileOutputStream(out)) { fos.write(pdfBytes); }
                            android.widget.Toast.makeText(MainActivity.this, msg + " (" + out.getAbsolutePath() + ")", android.widget.Toast.LENGTH_LONG).show();
                        }
                    } catch (Throwable e) {
                        android.widget.Toast.makeText(MainActivity.this, "PDF Error: " + e.getMessage(), android.widget.Toast.LENGTH_LONG).show();
                    }
                });
            }
        }, "AndroidExport");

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
    private void startExternalCamera2() {
        try {
            if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) return;
            CameraManager cm = (CameraManager) getSystemService(Context.CAMERA_SERVICE);
            if (cm == null) return;
            for (String camId : cm.getCameraIdList()) {
                CameraCharacteristics cc = cm.getCameraCharacteristics(camId);
                Integer facing = cc.get(CameraCharacteristics.LENS_FACING);
                if (facing != null && facing == CameraCharacteristics.LENS_FACING_EXTERNAL) {
                    HandlerThread ht = new HandlerThread("ExtUVC");
                    ht.start();
                    Handler h = new Handler(ht.getLooper());
                    extImageReader = ImageReader.newInstance(256, 192, ImageFormat.YUV_420_888, 2);
                    extImageReader.setOnImageAvailableListener(reader -> {
                        try (Image img = reader.acquireLatestImage()) {
                            if (img == null) return;
                            int w = img.getWidth(), hi = img.getHeight();
                            ByteBuffer yBuf = img.getPlanes()[0].getBuffer();
                            int rowStride = img.getPlanes()[0].getRowStride();
                            Bitmap bmp = Bitmap.createBitmap(w, hi, Bitmap.Config.ARGB_8888);
                            int[] px = new int[w * hi];
                            for (int r = 0; r < hi; r++) {
                                for (int c = 0; c < w; c++) {
                                    int y = yBuf.get(r * rowStride + c) & 0xFF;
                                    px[r * w + c] = Color.rgb(Math.min(255, (int)(y * 1.5)), Math.min(255, Math.max(0, (y - 85) * 2)), Math.max(0, 220 - Math.abs(y - 85) * 2));
                                }
                            }
                            bmp.setPixels(px, 0, w, 0, 0, w, hi);
                            ByteArrayOutputStream baos = new ByteArrayOutputStream();
                            bmp.compress(Bitmap.CompressFormat.JPEG, 85, baos);
                            latestJpeg = baos.toByteArray();
                            usbStatus = "UVC LIVE (" + w + "x" + hi + ")";
                        } catch (Throwable ignored) {}
                    }, h);
                    cm.openCamera(camId, new CameraDevice.StateCallback() {
                        @Override public void onOpened(CameraDevice camera) {
                            extCamDevice = camera;
                            try {
                                Surface s = extImageReader.getSurface();
                                CaptureRequest.Builder b = camera.createCaptureRequest(CameraDevice.TEMPLATE_PREVIEW);
                                b.addTarget(s);
                                camera.createCaptureSession(Collections.singletonList(s), new CameraCaptureSession.StateCallback() {
                                    @Override public void onConfigured(CameraCaptureSession session) {
                                        try { session.setRepeatingRequest(b.build(), null, h); } catch (Throwable ignored) {}
                                    }
                                    @Override public void onConfigureFailed(CameraCaptureSession session) {}
                                }, h);
                            } catch (Throwable ignored) {}
                        }
                        @Override public void onDisconnected(CameraDevice camera) { camera.close(); }
                        @Override public void onError(CameraDevice camera, int error) { camera.close(); }
                    }, h);
                    return;
                }
            }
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
                        if (planId != null && planId.equals(offer.getBasePlanId())) { token = offer.getOfferToken(); break; }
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
        startExternalCamera2();
        try {
            UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);
            if (manager == null) return;
            for (UsbDevice device : manager.getDeviceList().values()) {
                if ((device.getVendorId() == 0x3474) || device.getInterfaceCount() > 0) {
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
        startExternalCamera2();
        startThermalReader(device);
    }

    private static byte[] hexBytes(String hex) {
        int len = hex.length();
        byte[] out = new byte[len / 2];
        for (int i = 0; i < len; i += 2) {
            out[i / 2] = (byte) ((Character.digit(hex.charAt(i), 16) << 4) + Character.digit(hex.charAt(i + 1), 16));
        }
        return out;
    }

    private void startThermalReader(final UsbDevice device) {
        usbStatus = "P1: Claiming interfaces...";
        new Thread(() -> {
            try {
                UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);
                UsbDeviceConnection conn = manager.openDevice(device);
                if (conn == null) { usbStatus = "ERR:openDevice null"; return; }

                UsbInterface iface0 = null;
                UsbInterface iface1Alt1 = null;
                UsbEndpoint ep81 = null;
                UsbEndpoint ep84 = null;

                for (int i = 0; i < device.getInterfaceCount(); i++) {
                    UsbInterface iface = device.getInterface(i);
                    if (iface.getId() == 0 && iface.getAlternateSetting() == 0) iface0 = iface;
                    if (iface.getId() == 1 && iface.getAlternateSetting() == 1) iface1Alt1 = iface;
                    for (int j = 0; j < iface.getEndpointCount(); j++) {
                        UsbEndpoint ep = iface.getEndpoint(j);
                        if (ep.getDirection() == UsbConstants.USB_DIR_IN) {
                            if (ep.getAddress() == 0x81) ep81 = ep;
                            if (ep.getAddress() == 0x84) ep84 = ep;
                        }
                    }
                }

                boolean c0 = (iface0 != null) && conn.claimInterface(iface0, true);
                boolean c1 = (iface1Alt1 != null) && conn.claimInterface(iface1Alt1, true);
                boolean s1 = (iface1Alt1 != null && Build.VERSION.SDK_INT >= 21) && conn.setInterface(iface1Alt1);

                String[] wakeHex = new String[] {
                    "0101810001000000000000001e0000004f90",
                    "0101810002000000000000000c0000001f63",
                    "01018100060000000000000004000000654f",
                    "01018100070000000000000004000000104c",
                    "010181000a00000000000000040000001959",
                    "1021810000000000000000000200000095d1",
                    "010181000f0000000000000004000000b857"
                };

                byte[] ackBuf = new byte[64];
                int ackBytes = 0;
                for (String hex : wakeHex) {
                    byte[] cmd = hexBytes(hex);
                    conn.controlTransfer(0x41, 0x20, 0x0000, 0x0000, cmd, cmd.length, 300);
                    Thread.sleep(10);
                    int rIn = conn.controlTransfer(0xC1, 0x21, 0x0000, 0x0000, ackBuf, ackBuf.length, 150);
                    if (rIn > 0) ackBytes += rIn;
                    Thread.sleep(10);
                }

                // Дублируем команду START PREVIEW (0x0f) на wIndex = 1 (Interface 1)
                byte[] startPreview = hexBytes("010181000f0000000000000004000000b857");
                conn.controlTransfer(0x41, 0x20, 0x0000, 0x0001, startPreview, startPreview.length, 300);
                Thread.sleep(10);
                conn.controlTransfer(0xC1, 0x21, 0x0000, 0x0001, ackBuf, ackBuf.length, 150);

                final int W = 256;
                final int H = 150;
                final int FRAME_BYTES = W * H * 2;
                byte[] chunk = new byte[16384];
                ByteArrayOutputStream frameBuf = new ByteArrayOutputStream(FRAME_BYTES + 16384);
                Bitmap bmp = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888);
                int[] pixels = new int[W * H];
                long framesOk = 0;
                long total81 = 0, total84 = 0;

                while (running) {
                    int r81 = -9, r84 = -9;
                    if (ep81 != null) {
                        r81 = conn.bulkTransfer(ep81, chunk, chunk.length, 150);
                        if (r81 > 0) {
                            total81 += r81;
                            frameBuf.write(chunk, 0, r81);
                        }
                    }
                    if (ep84 != null) {
                        r84 = conn.bulkTransfer(ep84, chunk, chunk.length, 150);
                        if (r84 > 0) {
                            total84 += r84;
                            if (total81 == 0) frameBuf.write(chunk, 0, r84);
                        }
                    }

                    if (frameBuf.size() >= FRAME_BYTES) {
                        byte[] raw = frameBuf.toByteArray();
                        frameBuf.reset();
                        int offset = Math.max(0, raw.length - FRAME_BYTES);

                        int minY = 255, maxY = 0;
                        for (int k = 0; k < W * H; k++) {
                            int y = raw[offset + k * 2] & 0xFF;
                            if (y < minY) minY = y;
                            if (y > maxY) maxY = y;
                        }
                        int span = Math.max(1, maxY - minY);

                        for (int k = 0; k < W * H; k++) {
                            int yRaw = raw[offset + k * 2] & 0xFF;
                            int y = Math.min(255, Math.max(0, ((yRaw - minY) * 255) / span));
                            int r = Math.min(255, Math.max(0, (int)(y * 1.5)));
                            int g = Math.min(255, Math.max(0, (y - 85) * 2));
                            int b = Math.max(0, 210 - Math.abs(y - 85) * 2);
                            pixels[k] = Color.rgb(r, g, b);
                        }
                        bmp.setPixels(pixels, 0, W, 0, 0, W, H);
                        ByteArrayOutputStream baos = new ByteArrayOutputStream();
                        bmp.compress(Bitmap.CompressFormat.JPEG, 88, baos);
                        latestJpeg = baos.toByteArray();
                        framesOk++;
                        usbStatus = "P1 LIVE! F:" + framesOk + " (81:" + total81 + " 84:" + total84 + ")";
                    } else {
                        usbStatus = "C0:" + c0 + " C1:" + c1 + " S1:" + s1 + " | R81:" + r81 + " R84:" + r84;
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
            if (line != null && line.contains("/refresh")) checkUsbDevices();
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
            if (extCamDevice != null) extCamDevice.close();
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
org.gradle.jvmargs=-Xmx2048m -Djava.net.preferIPv4Stack=true
EOF

cat << 'EOF' > settings.gradle
rootProject.name = "twa"
EOF

cat << 'EOF' > build.gradle
buildscript {
    repositories {
        google()
        maven { url "https://maven-central.storage-download.googleapis.com/maven2/" }
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.5.2'
    }
}
allprojects {
    repositories {
        google()
        maven { url "https://maven-central.storage-download.googleapis.com/maven2/" }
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
        versionCode 22
        versionName "1.3.0"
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
./gradlew bundleRelease --no-daemon --max-workers=1 --console=plain \
  -Pandroid.injected.signing.store.file="$GITHUB_WORKSPACE/release.keystore" \
  -Pandroid.injected.signing.store.password="Thermo2026" \
  -Pandroid.injected.signing.key.alias="tvkey" \
  -Pandroid.injected.signing.key.password="Thermo2026"

./gradlew assembleRelease --no-daemon --max-workers=1 --console=plain \
  -Pandroid.injected.signing.store.file="$GITHUB_WORKSPACE/release.keystore" \
  -Pandroid.injected.signing.store.password="Thermo2026" \
  -Pandroid.injected.signing.key.alias="tvkey" \
  -Pandroid.injected.signing.key.password="Thermo2026"
