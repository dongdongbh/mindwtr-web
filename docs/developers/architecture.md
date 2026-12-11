# Architecture

Technical architecture and design decisions for Mindwtr.

---

## Overview

Mindwtr is a cross-platform GTD application with:

- **Desktop app**: Tauri v2 (Rust + React)
- **iOS app**: Swift + SwiftUI (`apps/ios-native`), running `@mindwtr/core` in JavaScriptCore
- **Android app**: Kotlin + Jetpack Compose (`apps/android-native`), running `@mindwtr/core` in QuickJS
- **MCP server**: local Model Context Protocol bridge for AI tooling
- **Cloud Sync**: Node.js (Bun) sync server
- **Shared core**: TypeScript business logic package

The desktop app, the native iOS and Android apps, and the MCP server all share one core package that holds the state, the task rules, and the sync merge. Each device keeps its own SQLite database, and sync writes a snapshot of it to the target you chose: a File Sync folder, a WebDAV server, Dropbox, a self-hosted Mindwtr Cloud, or iCloud. Nothing leaves the device until a sync cycle runs, and for the first three targets an optional passphrase seals it first.

## Design Trade-offs

- **Cloud sync is file-based** and optimized for single-machine self-hosting.
- **SQLite foreign keys are enforced** for live-record integrity, while soft-delete/tombstone repair still happens in shared application logic.
- **Hard deletes are rare but real**. `sections.projectId` uses `ON DELETE CASCADE`, while task/project/area references mostly use `ON DELETE SET NULL`.

### System Diagram

[![How Mindwtr fits together: the two apps and the MCP server call the shared core package, which saves to a local SQLite database, and the sync cycle writes from there to the sync target you chose.](/assets/diagrams/mindwtr-architecture.svg)](/assets/diagrams/mindwtr-architecture.html){target="_self"}

[Open the interactive diagram](/assets/diagrams/mindwtr-architecture.html){target="_self"}

---

## Monorepo Structure

The project uses a monorepo with Bun workspaces:

```
Mindwtr/
├── apps/
│   ├── android-native/  # Native Android app (Kotlin + Compose)
│   ├── cloud/           # Sync server (Bun)
│   ├── desktop/         # Tauri app
│   ├── ios-native/      # Native iOS app (Swift + SwiftUI)
│   ├── mcp-server/      # Local MCP server
│   └── mobile/          # Legacy React Native app (1.3.x, frozen) and shared modules
├── packages/
│   └── core/            # Shared business logic
└── package.json         # Workspace root
```

### Benefits

- Shared code between platforms
- Single version of dependencies
- Unified testing and CI
- Easier refactoring

---

## Core Package (`@mindwtr/core`)

The core package contains all shared business logic:

### Modules

| Module              | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `store.ts`          | Zustand state store with all actions          |
| `types.ts`          | TypeScript interfaces (Task, Project, etc.)   |
| `i18n/i18n-loader.ts` | Lazy translation loading                    |
| `i18n/i18n-locales.ts` | One descriptor per locale: loaders, coverage floor |
| `i18n/locales/*.ts` | English base locale plus per-language overrides |
| `i18n/starter-seed-strings.ts` | Generated first-run seed strings (do not hand-edit) |
| `contexts.ts`       | Preset contexts and tags                      |
| `quick-add.ts`      | Natural language task parser                  |
| `recurrence.ts`     | Recurring task logic (RFC 5545 partial)       |
| `sync.ts` + `sync-*.ts` | Sync merge core plus shared sync helpers; see module list below |
| `date.ts`           | Safe date parsing utilities                   |
| `ai/`               | AI integration (Gemini/OpenAI/Anthropic/OpenAI-compatible)      |
| `storage.ts`        | Local storage adapter interface               |
| `sqlite-adapter.ts` | Shared SQLite storage implementation          |
| `webdav.ts`         | WebDAV sync client                            |

Current sync sub-modules split the protocol by responsibility: `sync-run.ts` is the shared sync cycle state machine (phase sequencing, unchanged-skip checks, attachment phases, error/requeue handling) behind the ports in `sync-run-ports.ts` — desktop and mobile provide transport, storage, and notification adapters (ADR 0014); `sync-orchestrator.ts` serializes cycles and queues follow-ups, `sync-normalization.ts` repairs payload shape, `sync-signatures.ts` computes comparable content signatures, `sync-merge-settings.ts` merges settings groups, `sync-tombstones.ts` handles retention cleanup, `sync-revision.ts` stamps revisions, and `sync-client-helpers.ts` / `sync-service-utils.ts` hold platform service helpers.

### Design Principles

1. **Platform agnostic** — No platform-specific code
2. **Storage adapter pattern** — Inject storage at runtime
3. **Pure functions** — Utilities are stateless
4. **Type safety** — Full TypeScript coverage

### State Layering

- **Core store** keeps canonical data (`all tasks/projects`).
- **UI stores** hold view-specific filters and UI state.
- **Visible lists** are derived from core data + UI filters to avoid mixing persistence concerns with presentation.

---

## Desktop Architecture (Tauri)

### Why Tauri?

| Feature      | Tauri  | Electron         |
| ------------ | ------ | ---------------- |
| Binary size  | ~5 MB  | ~150 MB          |
| Memory usage | ~50 MB | ~300 MB          |
| Backend      | Rust   | Node.js          |
| Webview      | System | Bundled Chromium |

### Structure

```
apps/desktop/
├── src/                         # React frontend
│   ├── App.tsx                  # Root component and app shell wiring
│   ├── main.tsx                 # Vite/Tauri webview entry
│   ├── components/
│   │   ├── Task/                # Task form, field, and editor components
│   │   ├── ui/                  # Shared primitive UI components
│   │   └── views/               # Feature views
│   │       ├── agenda/
│   │       ├── calendar/
│   │       ├── inbox/
│   │       ├── list/
│   │       ├── projects/
│   │       ├── review/
│   │       └── settings/
│   ├── config/                  # Desktop app constants/config
│   ├── contexts/                # React contexts
│   ├── hooks/                   # Shared React hooks
│   ├── lib/                     # Desktop services and Tauri bridges
│   ├── store/                   # UI-specific state
│   ├── test/                    # Desktop test utilities
│   └── utils/                   # Small shared utilities
│
├── src-tauri/                  # Rust backend
│   ├── src/main.rs             # Entry point
│   ├── src/platform.rs         # Native commands and path validation
│   ├── capabilities/           # Tauri command/plugin permissions
│   ├── Cargo.toml              # Rust dependencies
│   └── tauri.conf.json         # Tauri config
│
└── package.json
```

### Data Flow

```
User Action → React Component → Zustand Store (@mindwtr/core) → Storage Adapter → SQLite + data.json
```

### Tauri Commands

The Rust backend exposes commands for:
- Allowlisted file opening and attachment/storage operations
- Native dialogs
- System notifications

---

## Mobile Architecture (Native iOS and Android)

### Embedded Core and Host Contract (ADR 0029)

Since `1.4.0`, the iPhone/iPad and Android apps are native clients built around the shared `@mindwtr/core` TypeScript package (see `docs/adr/0029-native-clients-host-the-typescript-core.md` in the app repository):

- **iOS (`apps/ios-native`)**: Swift and SwiftUI UI. `@mindwtr/core` runs in-process inside Apple's JavaScriptCore framework from a bundle built by `apps/ios-native/scripts/build-bundle.mjs` (`Resources/core-host.js`), serialized off the main thread.
- **Android (`apps/android-native`)**: Kotlin and Jetpack Compose UI. `@mindwtr/core` runs in-process inside QuickJS from a bundle built by `apps/android-native/scripts/build-bundle.mjs` (`core-host.js`), paired with AndroidX bundled SQLite for FTS5 support.
- **App identity**: Release builds keep the existing `tech.dongdongbh.mindwtr` bundle and package ID, so they install as an in-place update over `1.3.x` with local SQLite data, settings, and credentials preserved.

### Boundary Rules

1. **One core**: GTD domain rules, view filtering, sorting, quick-add parsing, recurrence, translations, and sync merge stay in `@mindwtr/core`. Swift and Kotlin hold no task policy.
2. **One long-lived engine per process**: Each app boots one embedded JS runtime, opens SQLite after preflight checks, replays any interrupted write journal, and keeps the host alive for the process lifetime.
3. **Host contract, not direct store access**: Swift and Kotlin never read the Zustand store or write Mindwtr domain tables directly. Screens call versioned windowed queries (returning plain row summaries, section counts, and a result revision) and commands that map to core actions. Full task models are loaded only when opening the task editor or preview.
4. **Invalidate, then query**: Writes emit coarse revision and domain change notices. Visible screens rerun their windowed query instead of mirroring the store across the language boundary.
5. **Native host ports**: Swift and Kotlin supply SQLite execution, filesystem and attachment IO, HTTP `fetch`, Keychain / Android Keystore secrets, timers, locale formatting (native `Intl` in JavaScriptCore; Android ICU bridge for QuickJS), notifications, widgets, Shortcuts/intents, and Apple Watch connectivity.

### Data Flow

```
User Action -> SwiftUI / Compose Screen -> Host Contract Command -> @mindwtr/core (JavaScriptCore / QuickJS) -> Native SQLite Port -> Change Notice -> Windowed Query
```

### Navigation

Both native clients keep the mobile navigation layout:

```
Root Tabs + Stack Screens
├── Bottom Tab Bar
│   ├── Focus
│   ├── Inbox
│   ├── Capture
│   ├── Quick Access (Review, Projects, Calendar, or Contexts)
│   └── Menu (More sheet)
└── Stack Screens
    ├── Projects
    ├── Board
    ├── Calendar
    ├── Review (Daily and Weekly)
    ├── Contexts
    ├── Waiting For
    ├── Someday/Maybe
    ├── Reference
    ├── History (Done and Archived)
    ├── Trash
    ├── Saved Searches
    └── Settings
```

### Legacy React Native App (`apps/mobile`)

`apps/mobile` (React Native + Expo) is frozen at `1.3.x` (last release `1.3.9`). It never ships `1.4.x` and gets no new feature work; all new mobile work goes to `apps/ios-native` and `apps/android-native`. `apps/mobile` stays in the repository for now because the native apps still compile shared modules from `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) and the iOS widget and Watch sources under `apps/mobile` (`widgets-ios`, `targets/watch`), the F-Droid and IzzyOnDroid build recipes still point at it until they switch to native, and parity test fixtures were captured from it. It will be removed once native mobile has been rolled out in full for at least 30 days and two native maintenance releases have shipped.

---

## State Management

### Zustand Store

The central store (`@mindwtr/core/src/store.ts`) manages all application state:

```typescript
interface TaskStore {
    tasks: Task[];
    projects: Project[];
    areas: Area[];
    settings: AppData['settings'];
    
    // Actions
    fetchData: () => Promise<void>;
    addTask: (title: string, props?: Partial<Task>) => Promise<StoreActionResult>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<StoreActionResult>;
    deleteTask: (id: string) => Promise<StoreActionResult>;
    // ... projects, areas, and settings actions
}
```

### Storage Adapter Pattern

The store uses injected storage adapters:

```typescript
// Desktop: Tauri-backed SQLite
setStorageAdapter(tauriStorage);

// Native mobile host bundle: SQLite port provided by Swift (iOS) or Kotlin (Android)
setStorageAdapter(mobileStorage);
```

### Persistence

- **Write coalescing** — Changes are enqueued immediately and overlapping writes are coalesced into the next flush
- **Flush on exit** — Pending saves are flushed when app backgrounds
- **Soft deletes** — Items are marked with `deletedAt` for sync

---

## Data Model

The canonical type surface lives in [Core API](/developers/core-api) and `packages/core/src/types.ts`.

- Use [Core API](/developers/core-api) for current field-level docs for `Task`, `Project`, `Section`, `Area`, `Person`, `Attachment`, and `AppData`.
- Sync-sensitive fields such as `rev`, `revBy`, `purgedAt`, `orderNum`, `mimeType`, `size`, `cloudKey`, and `localStatus` evolve more often than this architecture overview.
- Keeping the detailed type dump in one page avoids architecture docs drifting from the code.

---

## Sync Strategy

### Revision-Aware LWW with Tombstones

Data synchronization relies on revision-aware last-write-wins with deterministic tie-breaks.

### Merge Logic

1. **Resolution**:
    - If both sides have revisions, higher `rev` wins before timestamp tie-breaks.
    - `rev` is a per-entity edit counter, not a vector clock, so a side with more offline edits can beat a newer single edit from another device.
    - If revisions tie, compare `updatedAt`.
    - If timestamps still tie, compare deterministic normalized content signatures so every device picks the same winner.
    - Legacy entities without revision metadata treat `updatedAt` values inside the 5-minute clock-skew threshold as a deterministic tie; outside that window, newer `updatedAt` wins.
2. **Tombstones**:
    - Deleted items retain their record with `deletedAt` set.
    - Prevents resurrection on sync.
    - Allows proper merge across devices.
    - Delete-vs-live conflicts use operation time (`max(updatedAt, deletedAt)` for tombstones).
    - If delete-vs-live operations land within the 30-second ambiguity window, Mindwtr preserves the live item instead of eagerly deleting it.
3. **Conflicts**:
    - Metadata-level conflicts are resolved automatically.
    - Settings merge by sync groups (`appearance`, `language`, `gtd`, `externalCalendars`, `ai`, `savedFilters`) rather than one giant object timestamp.
    - Saved-filter live/live conflicts use the individual filter `updatedAt` strictly, with deterministic fallback only for equal or unusable timestamps.
    - Large clock skew warnings fire when merge drift exceeds the current 5-minute threshold.

### Sync Cycle

```
1. Read Local Data
2. Read Remote Data (Cloud/WebDAV/File)
3. Merge (Memory) -> Generate Stats (conflicts, updates)
4. Write Local with pending-remote-write marker
5. Write Remote
6. Clear pending-remote-write marker locally
```

If remote write fails after local persistence, Mindwtr stores retry metadata and backs off from 5 seconds up to 5 minutes before retrying.

### Snapshot Transport

Mindwtr sync currently transports full snapshots on purpose. This is not a placeholder for a missing delta system.

- ADR 0003 and ADR 0007 define the revision-aware merge rules that operate on those snapshots.
- ADR 0008 records the current transport decision: keep snapshot merge and do not add a delta log yet.
- For current personal GTD workloads, snapshot sync keeps the implementation simpler, preserves full-file atomicity, and avoids extra replay and compaction state.
- If this changes later, the delta design should extend the existing `rev` and `revBy` model rather than replacing it with a new sequence system.

The delta-log decision should be revisited only if snapshot files regularly exceed 5 MB, sync round-trips exceed 5 seconds on typical networks, or the product needs real-time multi-device streaming.

Testing coverage and release gates are tracked separately in [Testing Strategy](/developers/testing-strategy) so this page can stay focused on runtime architecture.

---

## Internationalization

### Structure

Translations are split across the `packages/core/src/i18n/` folder:

```typescript
// packages/core/src/i18n/i18n-loader.ts
// packages/core/src/i18n/i18n-locales.ts
// packages/core/src/i18n/locales/*.ts
```

### Usage

Desktop provides a React language context with a `t()` function. The native iOS and Android apps load translated label maps from `@mindwtr/core` (`setLanguage` and `getStrings`) so every UI string comes from the shared locales.
