# Android build

Still ships as a Capacitor shell around the same Vite bundle. The Android
project is **not committed** — it is generated, because it is ~40 MB of Gradle
wrapper and binary assets that change on every Capacitor version.

## One-time setup

```bash
npm install
npm run build
npm run cap:add:android      # generates ./android (Capacitor 6)
```

`capacitor.config.json` already points at `dist` with app id `com.still.space`.

## Icons and splash

`android-icons/` holds the launcher sources:

- `ic_launcher-512.png` — rounded, night background
- `ic_launcher-foreground-432.png` — transparent foreground for adaptive icons

Drop them into `android/app/src/main/res/mipmap-*/` (or use Android Studio's
Image Asset wizard with the foreground layer).

## Build

```bash
npm run android:build        # cap sync + ./gradlew assembleRelease
```

Output: `android/app/build/outputs/apk/release/app-release.apk`

A debug build is faster to smoke-test:

```bash
npm run cap:sync
cd android && ./gradlew assembleDebug
```

## Signing a release

Generate a key once, keep it **out of git**:

```bash
keytool -genkey -v -keystore still-release.jks -keyalg RSA \
  -keysize 2048 -validity 10000 -alias still
```

Then add to `android/app/build.gradle` (or `~/.gradle/gradle.properties`):

```gradle
android {
  signingConfigs {
    release {
      storeFile file(System.getenv("STILL_KEYSTORE") ?: "../../../still-release.jks")
      storePassword System.getenv("STILL_STORE_PASSWORD")
      keyAlias "still"
      keyPassword System.getenv("STILL_KEY_PASSWORD")
    }
  }
  buildTypes { release { signingConfig signingConfigs.release } }
}
```

Build with the secrets in the environment:

```bash
STILL_STORE_PASSWORD=... STILL_KEY_PASSWORD=... npm run android:build
```

## Why there is no APK in this repository

The CI sandbox that produced this code has no JDK and no Android SDK, so
`gradlew` cannot run here. Everything else is in place: the web bundle builds
clean, Capacitor is configured, icons exist, and the commands above are the
complete path to a signed APK on any machine with Android Studio installed.
