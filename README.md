# Finals_Bott

## Ylena's Bread Store

The Ionic PWA lives in [`bott-app-exam/`](./bott-app-exam/). GitHub Actions builds and deploys
it to GitHub Pages when changes are pushed to `main`.

The expected site URL is <https://breadleinschool.github.io/Finals_Bott/>. To enable deployment,
set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Push an app,
workflow, or README change to `main` to deploy; the workflow can also be started manually.

## Android

Install Android Studio with Android SDK Platform 37 and a compatible JDK (17 or later). From
`bott-app-exam/`, build a debug APK with:

```sh
npm run android:build
```

The APK is written to
`bott-app-exam/android/app/build/outputs/apk/debug/app-debug.apk`. To run the app on an emulator or
connected device from Android Studio instead, synchronize the web assets and open the project:

```sh
npm run android:sync
npm run android:open
```
