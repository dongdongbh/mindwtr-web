# Mobile Installation

Detailed installation instructions for Android and iOS.

For release-candidate and beta builds, see [Join the Beta Channels](/start/beta-channels).

---

## Android

### Google Play (Recommended)

[![Google Play](https://img.shields.io/badge/Google_Play-Install-414141?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr)

Mindwtr is available on [Google Play](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr).

### F-Droid

[![F-Droid Version](https://img.shields.io/f-droid/v/tech.dongdongbh.mindwtr?label=F-Droid&logo=fdroid&logoColor=white&color=1976D2)](https://f-droid.org/en/packages/tech.dongdongbh.mindwtr/)

Install from F-Droid:

1. Install the F-Droid client.
2. Open [Mindwtr on F-Droid](https://f-droid.org/en/packages/tech.dongdongbh.mindwtr/) and install.

### IzzyOnDroid

[![IzzyOnDroid](https://img.shields.io/endpoint?url=https://apt.izzysoft.de/fdroid/api/v1/shield/tech.dongdongbh.mindwtr&label=IzzyOnDroid)](https://apt.izzysoft.de/packages/tech.dongdongbh.mindwtr)

Install from IzzyOnDroid if you use an F-Droid-compatible client such as Droid-ify, Neo Store, or F-Droid:

1. Add the IzzyOnDroid repository: `https://apt.izzysoft.de/fdroid/repo`.
2. Open [Mindwtr on IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/tech.dongdongbh.mindwtr) and install.

### Download APK

1. Go to [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Download the latest APK (e.g., `mindwtr-<version>.apk`)
3. Open the APK on your device

### Install from Unknown Sources

If prompted, enable installation from unknown sources:

1. Go to **Settings → Security** (or **Settings → Apps → Special access**)
2. Enable **Install unknown apps** for your browser or file manager
3. Return to the APK and install

### Verify Installation

After installation:
1. Open Mindwtr from your app drawer
2. Grant any requested permissions
3. Start capturing tasks!

---

## iOS

### Current Status

iOS is now available on the App Store:

[![App Store](https://img.shields.io/badge/App_Store-iOS-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

TestFlight beta is also available at https://testflight.apple.com/join/7SMJCTSR. See [Join the Beta Channels](/start/beta-channels) for leave-beta instructions and other beta platforms.

[![TestFlight beta](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

The iOS app includes a native Apple Watch companion tested on a paired physical Watch. Pair an Apple Watch running watchOS 10 or later with your iPhone, install Mindwtr, then install it from the Watch app on the iPhone. Tap **Speak to Capture** to record audio for iPhone transcription, or tap **Type** to enter text. You can also complete or defer Focus tasks and control a linked Pomodoro timer from your wrist.

### Options

1. **App Store (Recommended)**: Install the stable release
2. **TestFlight**: Install the latest iOS beta build
3. **Simulator builds**: Available in the source code for development
4. **Self-build**: Build and sign the app yourself with Xcode (Apple Developer account required for device signing)

However, maintaining the iOS version on the App Store requires a substantial annual fee (see the [Apple Developer Program](https://developer.apple.com/support/enrollment/)), which I currently cover out of pocket.

To ensure Mindwtr's continued existence and future development, your support is greatly appreciated. If you find value in the app, please consider supporting the project via [GitHub Sponsors](https://github.com/sponsors/dongdongbh) or [Ko-fi](https://ko-fi.com/D1D01T20WK).

---

## Building from Source (Developers)

Since `1.4.0`, the iPhone and Android apps are native apps in `apps/ios-native` (Swift + SwiftUI) and `apps/android-native` (Kotlin + Jetpack Compose). The `1.3.x` React Native app in `apps/mobile` is frozen legacy.

### iOS (`apps/ios-native`)

Requires macOS with Xcode, Bun, and Python 3. No Expo prebuild or CocoaPods step is used. From the repository root:

```bash
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

To build or sign for a device in Xcode, open `apps/ios-native/MindwtrNative.xcodeproj` (device signing requires an Apple Developer account).

### Android (`apps/android-native`)

Requires Bun, Node.js, a JDK, and the Android SDK with NDK `27.1.12297006` (`ndk;27.1.12297006`) and CMake `3.22.1` (`cmake;3.22.1`). From the repository root:

```bash
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

See [Developer Guide](/developers/developer-guide) for full mobile build and test instructions.

---

## Data Location

Mobile data is stored in app-internal storage with SQLite as the primary store, plus JSON backup/sync data.

---

## Updating

### Android

1. Download the new APK from [Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Install over the existing app
3. Your data is preserved

> **Tip:** In the app, go to **Settings → About → Check for Updates** to see if a new version is available.

---

## Uninstalling

### Android

1. Long-press the Mindwtr icon
2. Select **Uninstall** or drag to the trash

### Data Cleanup

Uninstalling removes all local data. If you want to preserve your data:
1. Export a backup first (**Settings → Data → Export Backup**)
2. Save the exported file
3. Uninstall the app

---

## Troubleshooting

### App Crashes on Startup

Try clearing app data:
1. Go to **Settings → Apps → Mindwtr**
2. Tap **Storage → Clear Data**
3. Reopen the app

> **Note:** This will delete all local data. Restore from sync or backup.

### Sync Not Working

See [Data and Sync](/data-sync/) for sync troubleshooting.

### APK Won't Install

- Ensure you have enough storage space
- Enable installation from unknown sources
- Try downloading the APK again (may have been corrupted)

---

## See Also

- [Getting Started](/start/getting-started)
- [User Guide Mobile](/use/mobile)
- [Data and Sync](/data-sync/)
