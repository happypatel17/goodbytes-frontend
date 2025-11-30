# How to set up and run GoodBytes

## What you need
- Node.js 18+ (npm 9+ comes with it).
- `npx expo` available (downloads on demand, no global install needed).
- Expo Go on your phone for quick testing.
- Optional simulators: Android Studio (Android), Xcode (iOS on macOS).

## Get the code ready
```bash
cd /path/to/GoodBytes
npm install
```

## Run it
- Start the dev server (Metro):
  ```bash
  npm start   # same as: npx expo start
  ```
- On your phone: open Expo Go and scan the QR code from the terminal or browser tab.
- On Android emulator: start an emulator in Android Studio, then run:
  ```bash
  npm run android
  ```
- On iOS Simulator (macOS + Xcode):
  ```bash
  npm run ios
  ```
- In a browser (experimental):
  ```bash
  npm run web
  ```

## Helpful tips
- If `npm start` complains about a global Expo CLI, remove it (`npm uninstall -g expo-cli`) and rerun with `npx expo start`.
- Keep the Metro server running while you develop; it serves and bundles the app.
