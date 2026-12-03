# Developer Guide

This guide covers development setup and contribution guidelines for Mindwtr.

---

## Product Philosophy

Mindwtr is built to be **simple by default, powerful when you need it, and forgiving when life gets messy**. We focus on reducing cognitive load, cutting the fat, and keeping users in flow. Every contribution is weighed against these tenets:

- **Progressive disclosure**: advanced options stay hidden until they matter.
- **Less by default**: fewer fields, fewer knobs, fewer distractions.
- **Avoid feature creep**: we prioritize clarity over clutter.
- **Automatic beats manual**: if the right outcome can be inferred or predicted — from the platform, the install channel, existing data, or context — the app should just do it. That applies everywhere, not only to settings: no knob to configure, no prompt asking what the app can answer itself, no extra tap or manual step in a workflow, no UI the user must operate to get the obvious result. Every manual step moves cognitive load from us (once) onto every user (forever). The update checker is the model: instead of a "disable update checks" toggle, the app detects how it was installed and behaves correctly per channel — package-manager installs go quiet on their own, with no setting shipped. When the right behavior genuinely can't be inferred and demand is real, gate the feature behind an existing switch or affordance before minting a new one.
- **Forgiving when life gets messy.** Never shame the user for capacity they did not have: coming back after time away must be easy, big backlogs get bounded sessions, stale items invite reconsideration, and there are no streaks or productivity scores.

_Don't show me a cockpit when I just want to ride a bike._

See [Engineering Principles](/developers/engineering-principles) for the data-safety and sync guardrails that sit underneath these.

---

## Quick Start

```bash
# Clone repository
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr

# Install dependencies
bun install

# Run desktop app (dev mode)
bun desktop:dev

# Build and check native iOS (macOS with Xcode)
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh

# Build native Android debug APK
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

---

## Prerequisites

### All Platforms

- [Bun](https://bun.sh/) — Package manager and runtime. Use the version pinned in `.bun-version` (currently 1.4.4) or newer
- [Node.js](https://nodejs.org/) — JavaScript runtime (for some tools). Version 20 or newer; `apps/mcp-server` is published to npm and declares that floor
- [Git](https://git-scm.com/) — Version control

### Desktop Development

- [Rust](https://rustup.rs/) — Required for Tauri

**Linux (Arch):**
```bash
sudo pacman -S rust webkit2gtk-4.1 base-devel cmake alsa-lib libayatana-appindicator
```

**Linux (Debian/Ubuntu):**
```bash
sudo apt install libwebkit2gtk-4.1-dev build-essential libssl-dev libgtk-3-dev \
  cmake perl libasound2-dev libayatana-appindicator3-dev
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

For minimal build environments (containers, Nix) the full native set beyond the WebKitGTK/GTK3 stack is: `cmake` plus a C/C++ toolchain with `bindgen` support (local Whisper transcription), `perl` (OpenSSL's build), ALSA headers (audio), and `libayatana-appindicator` (tray icon).

A community-maintained Nix flake packaging the desktop app, sync server, and web app is available at [TheRealGramdalf/mindwtr-flake](https://github.com/TheRealGramdalf/mindwtr-flake). It is maintained outside this repository and is not part of the official release pipeline.

**macOS:**
```bash
xcode-select --install
brew install rust
```

**Windows:**
Install [Rust](https://rustup.rs/), [Visual Studio 2022 Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with the C++ **MSVC v143** toolset, [CMake](https://cmake.org/), and [LLVM](https://releases.llvm.org/) (`libclang` is needed by `whisper-rs` `bindgen`). Pin MSVC v143 instead of the Visual Studio 2026 C++ toolset, which currently fails to link `whisper-rs` (`LNK1120` unresolved C-runtime externals). Windows 10 and 11 normally include WebView2.

### Mobile Development

**iOS (`apps/ios-native`):**
- macOS with Xcode installed
- Python 3 (stages the local Whisper package from `node_modules/whisper.rn`)
- No Expo prebuild or CocoaPods step is needed

**Android (`apps/android-native`):**
- Android Studio or Android SDK command-line tools and a JDK
- Android NDK `27.1.12297006` (`ndk;27.1.12297006`) and CMake `3.22.1` (`cmake;3.22.1`) to compile the shared C++ file-sync lock in `apps/mobile/modules/sync-file-lock/android/src/main/cpp`

---

## Project Structure

```
Mindwtr/
├── apps/
│   ├── ios-native/        # Native iOS app (Swift + SwiftUI)
│   │   ├── MindwtrNative.xcodeproj
│   │   ├── Resources/     # Generated core-host.js and label-keys.json
│   │   └── scripts/       # build-bundle.mjs, validate.sh
│   │
│   ├── android-native/    # Native Android app (Kotlin + Jetpack Compose)
│   │   ├── android/       # Gradle project (:app, :widget)
│   │   ├── bundle/        # QuickJS host entry and bridges
│   │   └── scripts/       # build-bundle.mjs and device checks
│   │
│   ├── desktop/           # Tauri v2 + React + Vite
│   │   ├── src/           # React source
│   │   │   ├── components/
│   │   │   ├── contexts/
│   │   │   ├── lib/
│   │   │   └── App.tsx
│   │   ├── src-tauri/     # Rust backend
│   │   └── package.json
│   │
│   ├── cloud/             # Sync server (Bun)
│   ├── mcp-server/        # MCP server for AI tools
│   └── mobile/            # Legacy React Native app (1.3.x, frozen) and shared modules
│
├── packages/
│   └── core/              # Shared business logic
│       └── src/
│           ├── store.ts   # Zustand store
│           ├── types.ts   # TypeScript types
│           ├── i18n/      # Translation loader and locales
│           └── ...
│
├── scripts/               # Utility scripts (CLI, API, release)
├── docs/                  # Repository-local docs: ADRs, release notes, contribution docs
├── wiki/                  # Retired GitHub Wiki landing page (points to the docs site)
├── .github/               # CI/CD workflows
└── package.json           # Monorepo root
```

The [`mindwtr-web/docs` tree](https://github.com/dongdongbh/mindwtr-web/tree/main/docs) is the canonical source for public user and developer documentation and publishes to https://docs.mindwtr.app/. The app repository's `docs/` directory contains engineering and release artifacts such as ADRs, contribution/process guides, and release notes.

---

## Available Scripts

### Root Level (`package.json`)

| Command                        | Description                                              |
| ------------------------------ | -------------------------------------------------------- |
| `bun install`                  | Install all workspace dependencies                       |
| `bun desktop:dev`              | Run desktop app in dev mode                              |
| `bun desktop:build`            | Build desktop app for production                         |
| `bun desktop:web`              | Run web app (PWA) dev server                             |
| `bun desktop:web:build`        | Build web app (PWA)                                      |
| `bun run test`                 | Run workspace unit tests                                 |
| `bun run test:native-bundle`   | Run shared core-bundle tests for native mobile hosts     |
| `bun run typecheck`            | Typecheck all workspaces and native host contracts       |
| `bun run typecheck:native-host`| Typecheck native mobile host TypeScript (`tsconfig.host.json`) |
| `bun run lint:all`             | Lint core, cloud, desktop, mobile, and MCP packages      |
| `bun run native:test`          | Run Tauri desktop Rust tests                             |
| `bun run verify`               | Run typecheck, lint, tests, Rust tests, governance, and schema checks |
| `bun mindwtr:cli`              | Run CLI tool                                             |
| `bun mindwtr:api`              | Run local API server                                     |
| `bun mindwtr:mcp`              | Run MCP server                                           |

### Native iOS (`apps/ios-native`)

Run from the repository root on a Mac with Xcode installed:

| Command | Description |
| --- | --- |
| `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` | Copy and verify the locked local Whisper vendor package |
| `bun apps/ios-native/scripts/build-bundle.mjs` | Build the JavaScriptCore host bundle (`Resources/core-host.js`) |
| `bash apps/ios-native/scripts/validate.sh` | Build the core bundle, run Swift JavaScriptCore/SQLite tests, and compile the simulator app |

### Native Android (`apps/android-native`)

| Command | Description |
| --- | --- |
| `node apps/android-native/scripts/build-bundle.mjs` | Build the QuickJS host bundle (`core-host.js`) from the repo root |
| `./gradlew :app:assembleDebug` | Build debug APK (run inside `apps/android-native/android`) |
| `./gradlew :app:testDebugUnitTest` | Run Android JVM unit tests (run inside `apps/android-native/android`) |
| `./gradlew :app:checkVariantIdentity` | Verify merged manifest, shortcuts, and storage identity (run inside `apps/android-native/android`) |

### Desktop (`apps/desktop`)

| Command     | Description              |
| ----------- | ------------------------ |
| `bun dev`   | Dev mode with hot reload |
| `bun run build` | Build for production     |
| `bun run test` | Run tests                |

### Cloud (`apps/cloud`)

| Command   | Description     |
| --------- | --------------- |
| `bun dev` | Run sync server |

### Core (`packages/core`)

| Command     | Description    |
| ----------- | -------------- |
| `bun run test` | Run unit tests |
| `bun run build` | Build package  |

### Legacy React Native app (1.3.x, frozen)

`apps/mobile` (and the root `mobile:*` scripts in `package.json`) is the legacy React Native and Expo app. It is frozen at `1.3.x` (last release `1.3.9`), never ships `1.4.x`, and gets no new feature work. All new mobile changes go to `apps/ios-native` and `apps/android-native`. `apps/mobile` remains in the repository for now because the native apps still compile shared modules from `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) and iOS widget and Watch sources under `apps/mobile` (`widgets-ios`, `targets/watch`), the F-Droid and IzzyOnDroid build recipes still point to it until they switch to native, and parity test fixtures were captured from it. It will be removed once native mobile has been rolled out in full for at least 30 days and two native maintenance releases have shipped.

---

## Tech Stack

| Layer            | Desktop              | iOS (`apps/ios-native`)            | Android (`apps/android-native`)    | Cloud              |
| ---------------- | -------------------- | ---------------------------------- | ---------------------------------- | ------------------ |
| **UI**           | React + Vite + Tailwind CSS | SwiftUI                     | Jetpack Compose                    | N/A                |
| **Core runtime** | WebView JS (`@mindwtr/core`) | JavaScriptCore (`core-host.js`) | QuickJS (`core-host.js`)      | Bun (Native HTTP)  |
| **State**        | Zustand (shared)     | Shared core via host contract      | Shared core via host contract      | N/A                |
| **Platform**     | Tauri v2 (Rust)      | iOS / iPadOS / watchOS             | Android SDK + NDK                  | Bun                |
| **Language**     | TypeScript + Rust    | Swift + TypeScript                 | Kotlin + TypeScript                | TypeScript         |

---

## Architecture Decisions

We track key technical decisions as ADRs under `docs/adr/`. See:
- `docs/adr/README.md`

Current sync ADRs to know before changing merge or transport behavior:
- ADR 0003 defines revision-aware sync metadata (`rev`, `revBy`) and deterministic tombstone-aware merge.
- ADR 0007 defines the shipped live-wins rule for ambiguous delete-vs-live conflicts.
- ADR 0008 records that Mindwtr intentionally stays on snapshot-based sync for now instead of adding a delta log.
- ADR 0029 defines how the native iOS and Android apps embed the shared TypeScript core inside JavaScriptCore and QuickJS behind a versioned host contract.

Contributors should treat the snapshot transport as a deliberate product choice, not missing infrastructure. Revisit ADR 0008 only if snapshot files regularly exceed 5 MB, sync round-trips exceed 5 seconds on typical networks, or Mindwtr needs real-time multi-device streaming.

---

## Development Workflow

### Making Changes

1. Create a feature branch
2. Make changes in the relevant package
3. Run tests: `bun run test` and `bun run test:native-bundle`
4. Test on desktop: `bun desktop:dev`
5. Test on native mobile: `bash apps/ios-native/scripts/validate.sh` (macOS) or `./gradlew :app:testDebugUnitTest` in `apps/android-native/android`
6. Commit with a descriptive message
7. Open a pull request

When adding a new top-level entity type, update the full persistence and sync surface in the same change: core `AppData` types and normalization, desktop SQLite schema/storage round-trip tests, native mobile host contract and SQLite/backup restore tests, cloud validation/normalization, MCP tools if exposed, and the Core API docs source at https://github.com/dongdongbh/mindwtr-web/tree/main/docs.

### Code Style

- TypeScript for shared core, desktop UI, cloud, and MCP packages
- Swift and SwiftUI for `apps/ios-native`; Kotlin and Jetpack Compose for `apps/android-native`
- Functional React components on desktop and web
- Named exports preferred in TypeScript
- JSDoc comments for public APIs

### Testing

```bash
# Run workspace tests and native core-bundle tests
bun run test
bun run test:native-bundle

# Run desktop tests
cd apps/desktop && bun run test

# Run core tests
cd packages/core && bun run test

# Run native Android JVM unit tests
cd apps/android-native/android && ./gradlew :app:testDebugUnitTest

# Run native iOS JavaScriptCore/SQLite tests and simulator compile (macOS)
bash apps/ios-native/scripts/validate.sh
```

---

## Building for Production

### Desktop

```bash
cd apps/desktop
bun run build
# Output: src-tauri/target/release/
```

### Desktop (Windows)

On Windows, disable Bun's automatic `query-string` patch step before installing dependencies (the mobile postinstall applies the same patch):

```powershell
node scripts/ci/prepare-windows-bun-install.js
bun install --frozen-lockfile --backend copyfile
```

`prepare-windows-bun-install.js` edits `package.json` and `bun.lock` locally. Revert those two files before committing changes.

Build the Windows executable from `apps/desktop`:

```powershell
cd apps/desktop
bunx tauri build --no-bundle
```

That writes `apps/desktop/src-tauri/target/release/mindwtr.exe`. Run `bun run build` instead to also build the NSIS installer, or run `bun desktop:dev` from the repository root for a dev build.

Local builds run unpackaged and store data under `%APPDATA%\mindwtr\`, not in the Microsoft Store's redirected `LocalCache\Roaming` package folder. To test Microsoft Store (MSIX) behavior locally, pack `apps/desktop/src-tauri/target/release` with `scripts/ci/build-msstore-package.ps1` (requires `makeappx.exe` from the Windows SDK), sign the `.msix` with a local self-signed certificate whose subject matches `-Publisher`, and sideload it. Because the publisher differs, Windows installs it beside the Store app with its own package data directory.

### Desktop (diagnostics build)

Release builds disable devtools by default. To enable diagnostics/devtools, build with the
`diagnostics` feature and opt-in at runtime:

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Native Mobile Development Builds

Since `1.4.0`, the mobile clients are native apps in `apps/ios-native` and `apps/android-native`. Release builds keep the `tech.dongdongbh.mindwtr` app identity so updates over `1.3.x` preserve local data and settings. Local development builds use isolated identities and separate databases so they never overwrite an installed store build. `1.4.0` is currently in release candidates (TestFlight on iOS; Google Play testing tracks and GitHub prerelease APKs on Android).

**iOS (`apps/ios-native`, macOS with Xcode):**

```bash
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

`validate.sh` builds `Resources/core-host.js` and `Resources/label-keys.json`, runs the Swift package JavaScriptCore and SQLite tests, and compiles `apps/ios-native/MindwtrNative.xcodeproj` for the simulator. Build artifacts stay under `apps/ios-native/.build/`. Native iOS builds and tests run on macOS machines, not on Linux CI runners.

**Android (`apps/android-native`):**

```bash
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

This generates `core-host.js` from `packages/core` and writes the debug APK under `apps/android-native/android/app/build/outputs/apk/play/debug/app-play-debug.apk` (or `apk/foss/debug/app-foss-debug.apk` for the FOSS flavor), using the isolated `tech.dongdongbh.mindwtr.nativeclient.dev` package and `mindwtr-native-dev.db` database. CI builds native Android and runs its JVM and core-bundle tests.

See [Mobile Installation](/start/mobile-installation) for end-user install channels.

---

## Architecture Overview

See [Architecture](/developers/architecture) for detailed technical design.

### Key Concepts

- **Monorepo:** Single repo with shared dependencies
- **Shared Core:** Business logic in `@mindwtr/core`
- **Platform Apps:** Desktop and Mobile use the shared core
- **Local Storage:** Data persisted locally
- **Multiple Sync:** File, WebDAV, or Cloud sync

---

## CLI Tool

Command-line interface for scripting and automation:

```bash
# Add a task
bun mindwtr:cli -- add "Call mom @phone #family"

# List active tasks
bun mindwtr:cli -- list

# List with filters
bun mindwtr:cli -- list --status next --query "due:<=7d"

# Read or update a task
bun mindwtr:cli -- get <taskId>
bun mindwtr:cli -- update <taskId> '{"status":"next"}'

# Complete a task
bun mindwtr:cli -- complete <taskId>

# Archive, delete, or restore
bun mindwtr:cli -- archive <taskId>
bun mindwtr:cli -- delete <taskId>
bun mindwtr:cli -- restore <taskId>

# Search
bun mindwtr:cli -- search "@work"

# List projects
bun mindwtr:cli -- projects
```

**Options:**
- `--data <path>` — Override data.json location
- `--db <path>` — Override mindwtr.db location
- `MINDWTR_DATA` — Environment variable for data path
- `MINDWTR_DB_PATH` — Environment variable for DB path

On desktop-compatible paths, the CLI keeps `mindwtr.db` and `data.json` aligned so changes remain visible before and after the app starts.

---

## Local REST API

Run a local API server for scripting and integrations:

```bash
# Start API server (MINDWTR_API_TOKEN is required)
MINDWTR_API_TOKEN=replace-with-a-strong-local-token bun mindwtr:api -- --port 4317

# Without auth - unsafe, isolated compatibility testing only
bun mindwtr:api -- --port 4317 --dangerously-disable-auth
```

The local API uses the same storage contract as the CLI, keeping `mindwtr.db` and `data.json` in sync on desktop-compatible paths.

The helper exits at startup when neither is supplied. Set `MINDWTR_API_CORS_ORIGIN` to one exact http(s) origin if a browser page has to call it; no CORS headers are sent when it is unset.

### Endpoints

| Method   | Endpoint              | Description           |
| -------- | --------------------- | --------------------- |
| `GET`    | `/health`             | Health check          |
| `GET`    | `/tasks`              | List tasks            |
| `GET`    | `/tasks?status=next`  | Filter by status      |
| `GET`    | `/tasks?query=@work`  | Search tasks          |
| `POST`   | `/tasks`              | Create task           |
| `PATCH`  | `/tasks/:id`          | Update task           |
| `DELETE` | `/tasks/:id`          | Soft delete task      |
| `POST`   | `/tasks/:id/complete` | Mark task done        |
| `POST`   | `/tasks/:id/archive`  | Mark task archived    |
| `POST`   | `/tasks/:id/restore`  | Restore deleted task  |
| `GET`    | `/projects`           | List projects         |
| `GET`    | `/search?query=...`   | Search tasks+projects |

**Example:**
```bash
# Add task via API
curl -X POST http://localhost:4317/tasks \
  -H "Authorization: Bearer replace-with-a-strong-local-token" \
  -H "Content-Type: application/json" \
  -d '{"input": "Review PR @work /due:tomorrow"}'

# Complete task
curl -X POST "http://localhost:4317/tasks/<id>/complete" \
  -H "Authorization: Bearer replace-with-a-strong-local-token"
```

Replace the local token placeholder in both the startup command and requests with the same strong token. Replace `<id>` with the task ID returned when you create a task.

---

## Cloud Server

Self-hosted cloud sync backend:

```bash
# From monorepo root
MINDWTR_CLOUD_AUTH_TOKENS=replace-with-a-strong-cloud-token bun run --filter mindwtr-cloud dev -- --port 8787
```

Replace the Cloud token placeholder with a strong token and use that token in your clients.

### Endpoints

| Method | Endpoint   | Description    |
| ------ | ---------- | -------------- |
| `GET`  | `/health`  | Health check   |
| `HEAD` | `/v1/data` | Get snapshot metadata |
| `GET`  | `/v1/data` | Get user data  |
| `PUT`  | `/v1/data` | Merge and save user data; returns merge stats |
| `GET`, `POST` | `/v1/tasks` | List or create tasks |
| `GET`, `PATCH`, `DELETE` | `/v1/tasks/:id` | Read, update, or soft-delete a task |
| `POST` | `/v1/tasks/:id/complete` | Mark a task done |
| `POST` | `/v1/tasks/:id/archive` | Archive a task |
| `GET`, `POST` | `/v1/projects` | List or create projects |
| `GET`, `PATCH`, `DELETE` | `/v1/projects/:id` | Read, update, or soft-delete a project |
| `GET`, `POST` | `/v1/sections` | List or create sections |
| `GET`, `PATCH`, `DELETE` | `/v1/sections/:id` | Read, update, or soft-delete a section |
| `GET`, `POST` | `/v1/areas` | List or create areas |
| `GET`, `PATCH`, `DELETE` | `/v1/areas/:id` | Read, update, or soft-delete an area |
| `GET` | `/v1/search` | Search tasks and projects |
| `GET`, `PUT`, `DELETE` | `/v1/attachments/*` | Download, upload, or delete attachment files |
| `POST`, `DELETE` | `/v1/attachments/orphans` | Scan or remove orphan attachment files |

**Authentication:** `Authorization: Bearer <token>`

Each token gets its own data file (SHA-256 hashed filename).

**Environment:**
- `PORT` — Server port (default 8787)
- `HOST` — Bind address (default 0.0.0.0)
- `MINDWTR_CLOUD_DATA_DIR` — Data directory
- `MINDWTR_CLOUD_AUTH_TOKENS` — Comma-separated bearer-token allowlist
- `MINDWTR_CLOUD_CORS_ORIGIN` — Allowed browser origin; a production boot throws without it

[Cloud Deployment](/data-sync/cloud-deployment) lists every cloud environment variable with its default.

---

## Web App (PWA)

Run the desktop UI in a browser with PWA support:

```bash
# Development
bun desktop:web

# Production build
bun desktop:web:build
```

Uses localStorage for data storage and includes offline support via service worker.

---

## See Also

- [Architecture](/developers/architecture)
- [Core API](/developers/core-api)
- [Contributing (Repository Guide)](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
