# Jyotish Kundli: Android app project

What's new in this version: the daily checklist is saved every day on the phone, and a new Progress section (menu item "Progress") shows streaks, averages, a 12-week calendar, a 30-day chart, time-of-day and weekday results, and a day-by-day list of the tasks you ticked.

## Update the app with VS Code (no Android Studio needed)
1. Unzip this folder and open it in VS Code (File > Open Folder).
2. If your earlier app came from a GitHub repository: in VS Code, open Source Control (Ctrl+Shift+G), "Clone Repository", pick that repository, then copy these files over it (replace www/index.html, .github/workflows/apk.yml and add the keystore folder).
3. In Source Control, type a message such as "Add progress page", click Commit, then Sync Changes (push).
4. On github.com, open the repository > Actions. "Build APK" runs by itself; when it is green, download "jyotish-kundli-apk", unzip it and install app-debug.apk on the phone.

## Build on your own computer instead
Install Node 20, JDK 17 and Android Studio (for the Android SDK). In the VS Code terminal (Ctrl+`):
    npm install
    npx cap add android        (first time only)
    npx cap sync android
    copy keystore\debug.keystore %USERPROFILE%\.android\debug.keystore     (Windows; on Mac/Linux: cp keystore/debug.keystore ~/.android/)
    cd android
    gradlew assembleDebug      (Mac/Linux: ./gradlew assembleDebug)
The APK is at android/app/build/outputs/apk/debug/app-debug.apk

After you change anything in www/, run `npx cap sync android` again before building.

## About installing over the old app
Android only lets a new APK replace the old one when both are signed with the same key. Your earlier APK was signed with a random key, so this one time Android may say "App not installed": uninstall the old app first (this clears profiles and ticks saved in it, so note down birth details first). From this version on, every build uses the key in the keystore folder, so future updates install over the top and keep your data.
The keystore here is a debug key for personal use. For Google Play you need your own private release key, never shared.

## Connect Claude (optional, keep your key off the phone)
Never put an Anthropic API key inside the app: anyone can extract it from an APK.
1. cd proxy && npx wrangler login
2. npx wrangler secret put ANTHROPIC_API_KEY   (paste your key)
3. npx wrangler secret put APP_TOKEN           (any long random string)
4. npx wrangler deploy   (prints your worker URL)
5. Edit www/bridge.js: set JK_API to that URL and JK_TOKEN to the APP_TOKEN value. Rebuild the APK.

## Notes
- Everything runs on the phone and works offline. History is stored on the phone; uninstalling the app or clearing its storage deletes it.
- Chart calculations use the bundled astronomy library.
