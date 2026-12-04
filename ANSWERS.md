# Answers

1. A PWA is a web app that is opened in the browser but can be installed for app-like use, while a Capacitor Android app wraps the same web code inside a native Android package. A PWA is easy to reach across browsers and devices, and the Android app can integrate more closely with native Android features.

2. I forgot to rebuild and copy the updated web files into the Android project. From `bott-app-exam/`, run `npm run android:sync` to build and synchronize the changes with Capacitor, then reopen or rerun the app in Android Studio.

3. The app was installable because it included a web app manifest, a service worker, and HTTPS hosting. The manifest supplied the app name, icons, colors, and standalone display, while the service worker handled caching and HTTPS gave the browser a secure installation context.

4. GitHub Pages hosts the site beneath a repository subpath, so Vite needs that subpath, such as `'/Bott-app-exam/'` or `'/Finals_Bott/'` for this repository, as the base for asset URLs. A Capacitor app loads its bundled files from the Android WebView’s local root, so `/` is the correct base.

5. I used the Capacitor Haptics plugin. After someone sends a message, the app shows a small thank-you alert at the bottom that includes the name they entered, and the plugin can also provide tactile feedback through the device.
