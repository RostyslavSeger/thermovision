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
    <usb-device class="14" subclass="1" />
    <usb-device class="239" subclass="2" />
</resources>
"""
open("src/main/res/xml/usb_device_filter.xml", "w").write(xml)

ns_a = "http://schemas.android" + ".com/apk/res/android"
ns_t = "http://schemas.android" + ".com/tools"
site = "https://rostyslavseger" + ".github.io"
url = site + "/thermovision/"

manifest = f"""<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="{ns_a}" xmlns:tools="{ns_t}">
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="com.android.vending.BILLING" />
    <uses-feature android:name="android.hardware.usb.host" android:required="false" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="ThermoVision PRO"
        android:supportsRtl="true"
        android:usesCleartextTraffic="true"
        android:theme="@android:style/Theme.Translucent.NoTitleBar">

        <meta-data
            android:name="asset_statements"
            android:value="[{{'\''relation'\'': ['\''delegate_permission/common.handle_all_urls'\''], '\''target'\'': {{'\''namespace'\'': '\''web'\'', '\''site'\'': '\''{site}'\''}}}}]" />

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="fullSensor"
            tools:replace="android:screenOrientation"
            android:label="ThermoVision">
            <meta-data
                android:name="android.support.customtabs.trusted.DEFAULT_URL"
                android:value="{url}" />
            <meta-data
                android:name="android.support.customtabs.trusted.STATUS_BAR_COLOR"
                android:value="#05070e" />
            <meta-data
                android:name="android.support.customtabs.trusted.NAVIGATION_BAR_COLOR"
                android:value="#05070e" />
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
            <intent-filter android:autoVerify="true">
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="https" android:host="rostyslavseger.github.io" android:pathPrefix="/thermovision" />
            </intent-filter>
        </activity>

        <service
            android:name="com.google.androidbrowserhelper.trusted.DelegationService"
            android:exported="true">
            <intent-filter>
                <action android:name="android.support.customtabs.trusted.TRUSTED_WEB_ACTIVITY_SERVICE" />
                <category android:name="android.intent.category.DEFAULT" />
            </intent-filter>
        </service>
    </application>
</manifest>
"""
open("src/main/AndroidManifest.xml", "w").write(manifest)
'
cat << 'EOF' > src/main/java/io/github/rostyslavseger/tvapp/MainActivity.java
package io.github.rostyslavseger.tvapp;

import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.hardware.usb.*;
import android.os.Build;
import android.os.Bundle;
import com.google.androidbrowserhelper.trusted.LauncherActivity;
import java.io.*;
import java.net.*;
import java.util.HashMap;

public class MainActivity extends LauncherActivity {
    private static final String ACTION_USB_PERMISSION = "io.github.rostyslavseger.tvapp.USB_PERMISSION";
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
    }

    private void checkUsbDevices() {
        try {
            UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);
            if (manager == null) return;
            HashMap<String, UsbDevice> deviceList = manager.getDeviceList();
            for (UsbDevice device : deviceList.values()) {
                if ((device.getVendorId() == 0x3474 && device.getProductId() == 0x45c2) || device.getInterfaceCount() > 0) {
                    if (manager.hasPermission(device)) {
                        startThermalReader(device);
                    } else {
                        int flags = Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0;
                        PendingIntent pi = PendingIntent.getBroadcast(this, 0, new Intent(ACTION_USB_PERMISSION), flags);
                        manager.requestPermission(device, pi);
                    }
                    break;
                }
            }
        } catch (Throwable ignored) {}
    }

    private void startThermalReader(final UsbDevice device) {
        usbStatus = "CONNECTED:" + device.getProductName();
        new Thread(() -> {
            try {
                UsbManager manager = (UsbManager) getSystemService(Context.USB_SERVICE);
                UsbDeviceConnection conn = manager.openDevice(device);
                if (conn == null) return;
                UsbInterface videoIface = null;
                UsbEndpoint inEp = null;
                for (int i = 0; i < device.getInterfaceCount(); i++) {
                    UsbInterface iface = device.getInterface(i);
                    for (int j = 0; j < iface.getEndpointCount(); j++) {
                        UsbEndpoint ep = iface.getEndpoint(j);
                        if (ep.getDirection() == UsbConstants.USB_DIR_IN && ep.getMaxPacketSize() >= 64) {
                            videoIface = iface;
                            inEp = ep;
                            break;
                        }
                    }
                    if (inEp != null) break;
                }
                if (videoIface == null || inEp == null) return;
                conn.claimInterface(videoIface, true);
                byte[] buf = new byte[77440];
                int w = 160, h = 120;
                Bitmap bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                while (running) {
                    int len = conn.bulkTransfer(inEp, buf, buf.length, 500);
                    if (len >= w * h * 2) {
                        int offset = len >= 77440 ? 1280 : 0;
                        for (int y = 0; y < h; y++) {
                            for (int x = 0; x < w; x++) {
                                int idx = offset + (y * w + x) * 2;
                                if (idx + 1 < len) {
                                    int val = ((buf[idx + 1] & 0xFF) << 8) | (buf[idx] & 0xFF);
                                    int norm = Math.min(255, Math.max(0, (val - 26000) / 25));
                                    bmp.setPixel(x, y, Color.rgb(norm, Math.max(0, 255 - Math.abs(norm - 128) * 2), 255 - norm));
                                }
                            }
                        }
                        ByteArrayOutputStream baos = new ByteArrayOutputStream();
                        bmp.compress(Bitmap.CompressFormat.JPEG, 85, baos);
                        latestJpeg = baos.toByteArray();
                    }
                }
                conn.close();
            } catch (Throwable ignored) {}
        }).start();
    }

    private void startLocalBridgeServer() {
        new Thread(() -> {
            try {
                httpServer = new ServerSocket(8765, 5, InetAddress.getByName("127.0.0.1"));
                while (running) {
                    Socket client = httpServer.accept();
                    handleClient(client);
                }
            } catch (Throwable ignored) {}
        }).start();
    }

    private void handleClient(Socket s) {
        try (BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream()));
             OutputStream out = s.getOutputStream()) {
            String line = in.readLine();
            if (line != null && line.contains("/frame.jpg") && latestJpeg != null) {
                String hdr = "HTTP/1.1 200 OK\r\nAccess-Control-Allow-Origin: *\r\nContent-Type: image/jpeg\r\nContent-Length: " + latestJpeg.length + "\r\n\r\n";
                out.write(hdr.getBytes());
                out.write(latestJpeg);
            } else {
                byte[] body = usbStatus.getBytes();
                String hdr = "HTTP/1.1 200 OK\r\nAccess-Control-Allow-Origin: *\r\nContent-Type: text/plain\r\nContent-Length: " + body.length + "\r\n\r\n";
                out.write(hdr.getBytes());
                out.write(body);
            }
            out.flush();
            s.close();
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

python3 -c '
maven_url = "https://maven" + ".google.com"
gradle = f"""buildscript {{
    repositories {{
        google()
        maven {{ url "{maven_url}" }}
        mavenCentral()
    }}
    dependencies {{
        classpath '\''com.android.tools.build:gradle:8.5.2'\''
    }}
}}
allprojects {{
    repositories {{
        google()
        maven {{ url "{maven_url}" }}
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
        versionCode 5
        versionName "1.1.2"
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
    implementation '\''com.google.androidbrowserhelper:androidbrowserhelper:2.5.0'\''
    implementation '\''com.google.androidbrowserhelper:billing:1.0.0-alpha10'\''
    implementation '\''com.android.billingclient:billing:8.0.0'\''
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
  
