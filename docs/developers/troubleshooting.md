# Developer Troubleshooting

This page collects the most common local development problems and the shortest path to diagnose them.

---

## Dependency / Workspace Issues

### `bun install` fails or packages look out of sync

- Run `bun install` from the repo root, not from an app subdirectory.
- Remove stale lockfile assumptions before debugging code-level failures.
- If versions were just bumped, make sure `bun install` completed after the bump script.

### TypeScript cannot resolve workspace packages

- Check that you are running commands from the repo root unless the package docs say otherwise.
- Re-run `bun install`.
- Confirm the package filter matches the workspace name (`@mindwtr/core`, `mindwtr`, `mindwtr-cloud`, `mindwtr-mcp`).

---

## Desktop Build Issues

### Tauri build fails on Linux

Common missing prerequisites:

- Rust toolchain
- WebKitGTK development packages
- OpenSSL development packages
- GTK development packages

See [Developer Guide](/developers/developer-guide) for platform-specific install commands.

### Desktop app starts but diagnostics are missing

Release diagnostics are only available when the app is built with the `diagnostics` feature:

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Desktop data or config path confusion

See [Data and Sync](/data-sync/) for the per-OS database, JSON, and config paths, and the in-app Settings screens.

---

## Mobile Development Issues

### Core host bundle is missing or out of date

Both native mobile apps load a generated JavaScript bundle (`core-host.js`) built from `packages/core`:

- **Android (`apps/android-native`):** Run `node apps/android-native/scripts/build-bundle.mjs` from the repo root before running Gradle if `core-host.js` is missing or core code changed.
- **iOS (`apps/ios-native`):** On macOS, run `bun apps/ios-native/scripts/build-bundle.mjs` or `bash apps/ios-native/scripts/validate.sh` from the repo root to regenerate `Resources/core-host.js` and `Resources/label-keys.json`.

### Android native build fails on NDK or CMake

- `apps/android-native` compiles the shared C++ file-sync lock (`apps/mobile/modules/sync-file-lock/android/src/main/cpp`) into `libsync-file-lock.so`.
- Install Android NDK `27.1.12297006` (`ndk;27.1.12297006`) and CMake `3.22.1` (`cmake;3.22.1`) in the Android SDK, and confirm your SDK path is configured before running `./gradlew :app:assembleDebug` in `apps/android-native/android`.

### iOS native build or Whisper vendor preparation fails

- Native iOS builds require macOS with Xcode installed. CI compiles the iOS app on hosted macOS runners when iOS code or the shared core changes.
- Run `bun install` from the repo root first, then run `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` before `bash apps/ios-native/scripts/validate.sh` or opening `apps/ios-native/MindwtrNative.xcodeproj`.
- `prepare_vendor.py` performs no network download and refuses changed existing vendor files, so `node_modules/whisper.rn` must match the locked dependencies.

### Native/device-only bug is not reproducible in tests

- Add the smallest possible unit/integration test for shared logic
- Document the manual device steps in the PR
- Capture logs before changing behavior

---

## Sync / Storage Debugging

### Need more detail from sync failures

Use the built-in diagnostics flow documented in [Diagnostics and Logs](/data-sync/diagnostics-logs).

### Suspect a merge or data-integrity bug

Start in this order:

1. `packages/core` tests for the relevant sync/search/store helper
2. platform wrapper tests (desktop/mobile)
3. local diagnostics logs

Do not jump straight to UI changes if the failure mode is actually in the shared core logic.

---

## Testing Problems

### A package test fails but the full app still runs

- Treat the test failure as a real regression until disproven.
- Re-run the narrowest package-level test first.
- Check whether the failure is in the app code or the test harness.

---

## When To Add More Diagnostics

Add logs or instrumentation when:

- the failure cannot be reproduced consistently
- the bug crosses package boundaries
- sync timing or storage state matters
- a native provider/API behaves differently by platform

Keep logs local and redact secrets/tokens.

---

## Related

- [Developer Guide](/developers/developer-guide)
- [Testing Strategy](/developers/testing-strategy)
- [Diagnostics and Logs](/data-sync/diagnostics-logs)
- [Architecture](/developers/architecture)
