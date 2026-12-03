# 開發者指南

本指南說明 Mindwtr 的開發環境設定與貢獻規範。

---

## 產品理念

Mindwtr 的設計是**預設簡單，需要時強大，生活忙亂時也寬容**。我們著重降低認知負擔、去除贅餘，並讓使用者保持專注。每項貢獻都會依下列原則衡量：

- **漸進式揭露**：進階選項在真正需要前保持隱藏。
- **預設精簡**：更少欄位、更少旋鈕、更少干擾。
- **避免功能蔓延**：清晰優先於繁雜。
- **自動優於手動**：若可從平台、安裝管道、既有資料或情境推斷或預測正確結果，應用程式就應直接處理。這適用於所有地方，不只設定：不要提供需要設定的旋鈕、不要詢問應用程式能自行回答的問題、不要在工作流程中增加額外點按或手動步驟，也不要要求使用者操作介面才能得到顯而易見的結果。每個手動步驟都把原本由我們承擔一次的認知負擔，轉嫁給每位使用者長期承擔。更新檢查器就是典範：應用程式不提供「停用更新檢查」開關，而是偵測安裝方式，依管道採取正確行為——套件管理員安裝會自行保持安靜，不必新增設定。只有在確實無法推斷正確行為且需求真實存在時，才考慮新增設定；在此之前，先將功能置於既有開關或操作介面之後。
- **生活忙亂時也寬容**：絕不因為使用者當時力有未逮而讓他們愧疚。離開一段時間後回來必須輕鬆，大量積壓交給一次有邊界、做得完的處理，長期沒有動靜的項目是重新考慮的邀請，而且沒有連續打卡，也沒有生產力評分。

_只想騎腳踏車時，別讓我面對駕駛艙。_

這些原則底層的資料安全與同步防護規則，請參閱[工程原則](/zh-Hant/developers/engineering-principles)。

---

## 快速開始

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

## 先決條件

### 所有平台

- [Bun](https://bun.sh/) — 套件管理員與執行階段。請使用 `.bun-version` 中固定的版本（目前為 1.4.4）或更新版本
- [Node.js](https://nodejs.org/) — JavaScript 執行階段（部分工具使用）。需要 20 或更新版本；`apps/mcp-server` 會發布至 npm 並宣告了該下限
- [Git](https://git-scm.com/) — 版本控制

### 桌面版開發

- [Rust](https://rustup.rs/) — Tauri 必備

**Linux（Arch）：**
```bash
sudo pacman -S rust webkit2gtk-4.1 base-devel cmake alsa-lib libayatana-appindicator
```

**Linux（Debian/Ubuntu）：**
```bash
sudo apt install libwebkit2gtk-4.1-dev build-essential libssl-dev libgtk-3-dev \
  cmake perl libasound2-dev libayatana-appindicator3-dev
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

在最小化建置環境（容器、Nix）中，除 WebKitGTK/GTK3 相關元件外，還需要的完整原生相依套件為：`cmake` 以及支援 `bindgen` 的 C/C++ 工具鏈（本機 Whisper 轉錄）、`perl`（OpenSSL 的建置）、ALSA 標頭檔（音訊）與 `libayatana-appindicator`（系統匣圖示）。

社群維護的 Nix flake（打包桌面應用程式、同步伺服器與 Web 應用程式）可在 [TheRealGramdalf/mindwtr-flake](https://github.com/TheRealGramdalf/mindwtr-flake) 取得。它在本儲存庫之外維護，不屬於官方發布流程。

**macOS：**
```bash
xcode-select --install
brew install rust
```

**Windows：**
安裝 [Rust](https://rustup.rs/)、含 C++ **MSVC v143** 工具組的 [Visual Studio 2022 Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)、[CMake](https://cmake.org/) 與 [LLVM](https://releases.llvm.org/)（`whisper-rs` 的 `bindgen` 需要 `libclang`）。請固定使用 MSVC v143，而非 Visual Studio 2026 的 C++ 工具組，後者目前在連結 `whisper-rs` 時會失敗（`LNK1120` 未解析的 C 執行階段外部符號）。Windows 10 與 11 通常已內建 WebView2。

### 行動版開發

**iOS（`apps/ios-native`）：**
- 已安裝 Xcode 的 macOS
- Python 3（用於從 `node_modules/whisper.rn` 準備本機 Whisper 套件）
- 不需要 Expo prebuild 或 CocoaPods 步驟

**Android（`apps/android-native`）：**
- Android Studio 或 Android SDK 命令列工具與 JDK
- Android NDK `27.1.12297006`（`ndk;27.1.12297006`）與 CMake `3.22.1`（`cmake;3.22.1`），用於編譯 `apps/mobile/modules/sync-file-lock/android/src/main/cpp` 中的共用 C++ 檔案同步鎖定模組

---

## 專案結構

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
│           ├── i18n/      # 翻譯載入器與語系
│           └── ...
│
├── scripts/               # Utility scripts (CLI, API, release)
├── docs/                  # Repository-local docs: ADRs, release notes, contribution docs
├── wiki/                  # Retired GitHub Wiki landing page (points to the docs site)
├── .github/               # CI/CD workflows
└── package.json           # Monorepo root
```

[`mindwtr-web/docs` 目錄樹](https://github.com/dongdongbh/mindwtr-web/tree/main/docs)是公開使用者與開發者文件的權威來源，並發布至 [docs.mindwtr.app](https://docs.mindwtr.app/)。應用程式儲存庫中的 `docs/` 目錄包含 ADR、貢獻與流程指南、版本資訊等工程與發行產物。

---

## 可用指令碼

### 根目錄層級（`package.json`）

| 命令 | 說明 |
| --- | --- |
| `bun install` | 安裝所有工作區相依套件 |
| `bun desktop:dev` | 以開發模式執行桌面應用程式 |
| `bun desktop:build` | 建置桌面應用程式正式版本 |
| `bun desktop:web` | 執行網頁應用程式（PWA）開發伺服器 |
| `bun desktop:web:build` | 建置網頁應用程式（PWA） |
| `bun run test` | 執行工作區單元測試 |
| `bun run test:native-bundle` | 執行原生行動端宿主的共用 core-bundle 測試 |
| `bun run typecheck` | 對所有工作區與原生宿主合約執行型別檢查 |
| `bun run typecheck:native-host` | 對原生行動端宿主 TypeScript（`tsconfig.host.json`）執行型別檢查 |
| `bun run lint:all` | 對 core、cloud、desktop、mobile 與 MCP 套件執行程式碼檢查 |
| `bun run native:test` | 執行 Tauri 桌面版 Rust 測試 |
| `bun run verify` | 執行型別檢查、程式碼檢查、測試、Rust 測試、治理與結構描述檢查 |
| `bun mindwtr:cli` | 執行 CLI 工具 |
| `bun mindwtr:api` | 執行本機 API 伺服器 |
| `bun mindwtr:mcp` | 執行 MCP 伺服器 |

### 原生 iOS（`apps/ios-native`）

在已安裝 Xcode 的 Mac 上從儲存庫根目錄執行：

| 命令 | 說明 |
| --- | --- |
| `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` | 複製並驗證鎖定的本機 Whisper 第三方套件 |
| `bun apps/ios-native/scripts/build-bundle.mjs` | 建置 JavaScriptCore 宿主套件（`Resources/core-host.js`） |
| `bash apps/ios-native/scripts/validate.sh` | 建置核心套件、執行 Swift JavaScriptCore/SQLite 測試，並編譯模擬器應用程式 |

### 原生 Android（`apps/android-native`）

| 命令 | 說明 |
| --- | --- |
| `node apps/android-native/scripts/build-bundle.mjs` | 從儲存庫根目錄建置 QuickJS 宿主套件（`core-host.js`） |
| `./gradlew :app:assembleDebug` | 建置偵錯版 APK（於 `apps/android-native/android` 內執行） |
| `./gradlew :app:testDebugUnitTest` | 執行 Android JVM 單元測試（於 `apps/android-native/android` 內執行） |
| `./gradlew :app:checkVariantIdentity` | 驗證合併後的資訊清單、捷徑與儲存識別資訊（於 `apps/android-native/android` 內執行） |

### 桌面版（`apps/desktop`）

| 命令 | 說明 |
| --- | --- |
| `bun dev` | 以熱重新載入執行開發模式 |
| `bun run build` | 建置正式版本 |
| `bun run test` | 執行測試 |

### 雲端（`apps/cloud`）

| 命令 | 說明 |
| --- | --- |
| `bun dev` | 執行同步伺服器 |

### 核心（`packages/core`）

| 命令 | 說明 |
| --- | --- |
| `bun run test` | 執行單元測試 |
| `bun run build` | 建置套件 |

### 舊版 React Native 應用程式（1.3.x，已凍結）

`apps/mobile`（以及根目錄的 `mobile:*` 指令碼，位於 `package.json`）是舊版 React Native 與 Expo 應用程式。它已凍結在 `1.3.x`（最後一個版本為 `1.3.9`），不會發布 `1.4.x`，也不再加入新功能。所有新的行動版變更都移至 `apps/ios-native` 與 `apps/android-native`。`apps/mobile` 目前仍保留在儲存庫中，因為原生應用程式仍會編譯來自 `apps/mobile/modules`（`sync-file-lock`、`attachment-file-installer`、`cloudkit-sync`、`watch-connectivity`、`whisper-engine`、`android-widget`）的共用模組，以及 `apps/mobile` 下的 iOS 小工具與 Watch 原始碼（`widgets-ios`、`targets/watch`）。此外，F-Droid 與 IzzyOnDroid 建置配方在切換至原生版前仍指向它，一致性測試資料也擷取自該版本。待原生行動版完整推出至少 30 天並發布兩個原生維護版本後，就會將它移除。

---

## 技術堆疊

| 層級 | 桌面版 | iOS（`apps/ios-native`） | Android（`apps/android-native`） | 雲端 |
| --- | --- | --- | --- | --- |
| **介面** | React + Vite + Tailwind CSS | SwiftUI | Jetpack Compose | N/A |
| **核心執行階段** | WebView JS（`@mindwtr/core`） | JavaScriptCore（`core-host.js`） | QuickJS（`core-host.js`） | Bun (Native HTTP) |
| **狀態** | Zustand（共用） | 透過宿主合約使用共用核心 | 透過宿主合約使用共用核心 | N/A |
| **平台** | Tauri v2 (Rust) | iOS / iPadOS / watchOS | Android SDK + NDK | Bun |
| **語言** | TypeScript + Rust | Swift + TypeScript | Kotlin + TypeScript | TypeScript |

---

## 架構決策

我們在 `docs/adr/` 下以 ADR 追蹤重要技術決策。請參閱：
- `docs/adr/README.md`

變更合併或傳輸行為前應瞭解的現行同步 ADR：
- ADR 0003 定義可識別修訂版的同步中繼資料（`rev`、`revBy`），以及具決定性且可識別墓碑的合併。
- ADR 0007 定義已發布的模糊刪除與有效記錄衝突中「有效記錄優先」規則。
- ADR 0008 記錄 Mindwtr 目前刻意維持快照式同步，而不加入差異日誌。
- ADR 0029 定義原生 iOS 與 Android 應用程式如何透過版本化宿主合約，將共用 TypeScript 核心內嵌於 JavaScriptCore 與 QuickJS。

貢獻者應將快照傳輸視為刻意的產品選擇，而非缺少的基礎設施。只有在快照檔案經常超過 5 MB、一般網路的同步往返時間超過 5 秒，或 Mindwtr 需要即時多裝置串流時，才應重新評估 ADR 0008。

---

## 開發工作流程

### 進行變更

1. 建立功能分支
2. 在相關套件中進行變更
3. 執行測試：`bun run test` 與 `bun run test:native-bundle`
4. 測試桌面版：`bun desktop:dev`
5. 測試原生行動版：`bash apps/ios-native/scripts/validate.sh`（macOS），或執行 `./gradlew :app:testDebugUnitTest`（位於 `apps/android-native/android`）
6. 使用具體的訊息提交
7. 建立 pull request

新增頂層實體類型時，請在同一項變更中更新完整的持久保存與同步介面：核心 `AppData` 型別與正規化、桌面版 SQLite 結構描述／儲存往返測試、原生行動版宿主合約與 SQLite／備份還原測試、雲端驗證／正規化、公開時的 MCP 工具，以及位於 https://github.com/dongdongbh/mindwtr-web/tree/main/docs 的核心 API 文件來源。

### 程式碼風格

- 共用核心、桌面介面、雲端與 MCP 套件使用 TypeScript
- `apps/ios-native` 使用 Swift 與 SwiftUI；`apps/android-native` 使用 Kotlin 與 Jetpack Compose
- 桌面版與網頁版使用函式式 React 元件
- TypeScript 優先使用具名匯出
- 公開 API 使用 JSDoc 註解

### 測試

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

## 建置正式版本

### 桌面版

```bash
cd apps/desktop
bun run build
# Output: src-tauri/target/release/
```

### 桌面版（Windows）

在 Windows 上安裝相依套件前，請先停用 Bun 自動套用的 `query-string` 修補步驟（行動版的 postinstall 指令碼會套用相同修補）：

```powershell
node scripts/ci/prepare-windows-bun-install.js
bun install --frozen-lockfile --backend copyfile
```

`prepare-windows-bun-install.js` 會在本機修改 `package.json` 與 `bun.lock`。提交變更前請還原這兩個檔案。

於 `apps/desktop` 目錄中建置 Windows 執行檔：

```powershell
cd apps/desktop
bunx tauri build --no-bundle
```

這會輸出 `apps/desktop/src-tauri/target/release/mindwtr.exe`。若要同時打包 NSIS 安裝程式，請改執行 `bun run build`；若要啟動開發組建，請在儲存庫根目錄執行 `bun desktop:dev`。

本機組建以未封裝模式執行，資料儲存在 `%APPDATA%\mindwtr\`，而非 Microsoft Store 重新導向的 `LocalCache\Roaming` 套件資料夾。若要在本機測試 Microsoft Store（MSIX）行為，請使用 `scripts/ci/build-msstore-package.ps1`（需要 Windows SDK 中的 `makeappx.exe`）封裝 `apps/desktop/src-tauri/target/release`，以主體符合 `-Publisher` 的本機自我簽署憑證簽署 `.msix` 後側載安裝。由於發行者不同，Windows 會將它與商店版並存安裝，並配置獨立的套件資料目錄。

### 桌面版（診斷組建）

發行組建預設停用開發者工具。若要啟用診斷／開發者工具，請以 `diagnostics` 功能建置，並在執行階段選擇啟用：

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### 原生行動版開發組建

自 `1.4.0` 起，行動版用戶端為位於 `apps/ios-native` 與 `apps/android-native` 的原生應用程式。正式發行組建保留 `tech.dongdongbh.mindwtr` 應用程式識別碼，因此在 `1.3.x` 之上覆蓋更新時會保留本機資料與設定。本機開發組建使用隔離的識別碼與獨立資料庫，絕不會覆寫已安裝的商店版本。`1.4.0` 目前處於候選發行階段（iOS 透過 TestFlight；Android 透過 Google Play 測試軌道與 GitHub 預發布 APK）。

**iOS（`apps/ios-native`，已安裝 Xcode 的 macOS）：**

```bash
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

`validate.sh` 會建置 `Resources/core-host.js` 與 `Resources/label-keys.json`、執行 Swift 套件的 JavaScriptCore 與 SQLite 測試，並為模擬器編譯 `apps/ios-native/MindwtrNative.xcodeproj`。建置產物保存在 `apps/ios-native/.build/` 下。原生 iOS 組建與測試在 macOS 機器上執行，不在 Linux CI 執行器上執行。

**Android（`apps/android-native`）：**

```bash
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

這會產生 `core-host.js`（取自 `packages/core`），並將偵錯版 APK 寫入 `apps/android-native/android/app/build/outputs/apk/play/debug/app-play-debug.apk`（FOSS 版本則為 `apk/foss/debug/app-foss-debug.apk`），同時使用隔離的 `tech.dongdongbh.mindwtr.nativeclient.dev` 套件名稱與 `mindwtr-native-dev.db` 資料庫。CI 會建置原生 Android 並執行其 JVM 與 core-bundle 測試。

一般使用者的安裝管道請參閱[行動版安裝](/zh-Hant/start/mobile-installation)。

---

## 架構概覽

詳細技術設計請參閱[架構](/zh-Hant/developers/architecture)。

### 關鍵概念

- **Monorepo**：含共用相依套件的單一儲存庫
- **共用核心：**`@mindwtr/core` 中的商業邏輯
- **平台應用程式**：桌面版與行動版使用共用核心
- **本機儲存**：資料持久保存在本機
- **多種同步方式**：檔案、WebDAV 或雲端同步

---

## CLI 工具

供指令碼與自動化使用的命令列介面：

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

**選項：**
- `--data <path>` — 覆寫 data.json 位置
- `--db <path>` — 覆寫 mindwtr.db 位置
- `MINDWTR_DATA` — 資料路徑環境變數
- `MINDWTR_DB_PATH` — DB 路徑環境變數

在桌面版相容路徑上，CLI 會維持 `mindwtr.db` 與 `data.json` 一致，使變更在應用程式啟動前後都保持可見。

---

## 本機 REST API

執行供指令碼與整合使用的本機 API 伺服器：

```bash
# Start API server (MINDWTR_API_TOKEN is required)
MINDWTR_API_TOKEN=replace-with-a-strong-local-token bun mindwtr:api -- --port 4317

# Without auth - unsafe, isolated compatibility testing only
bun mindwtr:api -- --port 4317 --dangerously-disable-auth
```

本機 API 使用與 CLI 相同的儲存合約，在桌面版相容路徑上維持 `mindwtr.db` 與 `data.json` 同步。

兩者都未提供時，輔助工具會在啟動階段結束。若需要瀏覽器頁面呼叫它，請將 `MINDWTR_API_CORS_ORIGIN` 設為一個精確的 http(s) 來源；未設定時不會送出 CORS 標頭。

### 端點

| 方法 | 端點 | 說明 |
| --- | --- | --- |
| `GET` | `/health` | 健康狀態檢查 |
| `GET` | `/tasks` | 列出任務 |
| `GET` | `/tasks?status=next` | 依狀態篩選 |
| `GET` | `/tasks?query=@work` | 搜尋任務 |
| `POST` | `/tasks` | 建立任務 |
| `PATCH` | `/tasks/:id` | 更新任務 |
| `DELETE` | `/tasks/:id` | 軟刪除任務 |
| `POST` | `/tasks/:id/complete` | 將任務標示為完成 |
| `POST` | `/tasks/:id/archive` | 將任務標示為封存 |
| `POST` | `/tasks/:id/restore` | 還原已刪除任務 |
| `GET` | `/projects` | 列出專案 |
| `GET` | `/search?query=...` | 搜尋任務與專案 |

**範例：**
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

將啟動命令和請求中的本機權杖佔位符替換為同一個高強度權杖。將 `<id>` 替換為建立任務時回傳的任務 ID。

---

## 雲端伺服器

自行託管的雲端同步後端：

```bash
# From monorepo root
MINDWTR_CLOUD_AUTH_TOKENS=replace-with-a-strong-cloud-token bun run --filter mindwtr-cloud dev -- --port 8787
```

將 Cloud 權杖佔位符替換為高強度權杖，並在用戶端中使用該權杖。

### 端點

| 方法 | 端點 | 說明 |
| --- | --- | --- |
| `GET` | `/health` | 健康狀態檢查 |
| `HEAD` | `/v1/data` | 取得快照中繼資料 |
| `GET` | `/v1/data` | 取得使用者資料 |
| `PUT` | `/v1/data` | 合併並儲存使用者資料；回傳合併統計 |
| `GET`, `POST` | `/v1/tasks` | 列出或建立任務 |
| `GET`, `PATCH`, `DELETE` | `/v1/tasks/:id` | 讀取、更新或軟刪除任務 |
| `POST` | `/v1/tasks/:id/complete` | 將任務標示為完成 |
| `POST` | `/v1/tasks/:id/archive` | 封存任務 |
| `GET`, `POST` | `/v1/projects` | 列出或建立專案 |
| `GET`, `PATCH`, `DELETE` | `/v1/projects/:id` | 讀取、更新或軟刪除專案 |
| `GET`, `POST` | `/v1/sections` | 列出或建立區段 |
| `GET`, `PATCH`, `DELETE` | `/v1/sections/:id` | 讀取、更新或軟刪除區段 |
| `GET`, `POST` | `/v1/areas` | 列出或建立領域 |
| `GET`, `PATCH`, `DELETE` | `/v1/areas/:id` | 讀取、更新或軟刪除領域 |
| `GET` | `/v1/search` | 搜尋任務與專案 |
| `GET`, `PUT`, `DELETE` | `/v1/attachments/*` | 下載、上傳或刪除附件檔案 |
| `POST`, `DELETE` | `/v1/attachments/orphans` | 掃描或移除孤立附件檔案 |

**驗證身分：**`Authorization: Bearer <token>`

每個 token 都有各自的資料檔案（檔名經 SHA-256 雜湊）。

**環境：**
- `PORT` — 伺服器連接埠（預設 8787）
- `HOST` — 繫結位址（預設 0.0.0.0）
- `MINDWTR_CLOUD_DATA_DIR` — 資料目錄
- `MINDWTR_CLOUD_AUTH_TOKENS` — 以逗號分隔的 bearer token 允許清單
- `MINDWTR_CLOUD_CORS_ORIGIN` — 允許的瀏覽器來源；未設定時正式環境啟動會直接失敗

[雲端部署](/zh-Hant/data-sync/cloud-deployment)列出了所有雲端環境變數及其預設值。

---

## 網頁應用程式（PWA）

在瀏覽器中執行支援 PWA 的桌面介面：

```bash
# Development
bun desktop:web

# Production build
bun desktop:web:build
```

使用 localStorage 儲存資料，並透過 service worker 支援離線使用。

---

## 另請參閱

- [架構](/zh-Hant/developers/architecture)
- [核心 API](/zh-Hant/developers/core-api)
- [貢獻指南（儲存庫指南）](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
