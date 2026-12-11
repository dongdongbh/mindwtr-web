# 架構

Mindwtr 的技術架構與設計決策。

---

## 概覽

Mindwtr 是一款跨平台 GTD 應用程式，包含：

- **桌面應用程式**：Tauri v2（Rust + React）
- **iOS 應用程式**：Swift + SwiftUI（`apps/ios-native`），在 JavaScriptCore 中執行 `@mindwtr/core`
- **Android 應用程式**：Kotlin + Jetpack Compose（`apps/android-native`），在 QuickJS 中執行 `@mindwtr/core`
- **MCP 伺服器**：供 AI 工具使用的本機 Model Context Protocol 橋接器
- **雲端同步**：Node.js（Bun）同步伺服器
- **共用核心**：TypeScript 商業邏輯套件

桌面應用程式、原生 iOS 與 Android 應用程式，以及 MCP 伺服器共用同一個 core 套件，其中包含狀態、任務規則和同步合併邏輯。每台裝置都有自己的 SQLite 資料庫，同步會把它的快照寫到你選擇的目標：File Sync 資料夾、WebDAV 伺服器、Dropbox、自行託管的 Mindwtr Cloud 或 iCloud。在同步週期執行之前，任何資料都不會離開裝置；對於前三個目標，還可以先用可選的密語把它封裝起來。

## 設計取捨

- **雲端同步以檔案為基礎**，並針對單機自行託管最佳化。
- **強制執行 SQLite 外部索引鍵**以確保有效記錄完整性；軟刪除／墓碑修復仍在共用應用程式邏輯中進行。
- **永久刪除雖少見但確實存在**。`sections.projectId` 使用 `ON DELETE CASCADE`，任務／專案／領域參照則大多使用 `ON DELETE SET NULL`。

### 系統圖

[![Mindwtr 的組成方式：兩個應用程式和 MCP 伺服器都呼叫共用的 core 套件，core 套件寫入本機 SQLite 資料庫，同步週期再從這裡寫到你選擇的同步目標。](/assets/diagrams/mindwtr-architecture.svg)](/assets/diagrams/mindwtr-architecture.html){target="_self"}

[開啟互動式圖表](/assets/diagrams/mindwtr-architecture.html){target="_self"}

---

## Monorepo 結構

本專案採用含 Bun 工作區的 monorepo：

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

### 優點

- 跨平台共用程式碼
- 使用單一版本的相依套件
- 統一測試與 CI
- 更容易重構

---

## 核心套件（`@mindwtr/core`）

核心套件包含所有共用商業邏輯：

### 模組

| 模組 | 用途 |
| --- | --- |
| `store.ts` | 含所有動作的 Zustand 狀態儲存區 |
| `types.ts` | TypeScript 介面（Task、Project 等） |
| `i18n/i18n-loader.ts` | 延遲載入翻譯 |
| `i18n/i18n-locales.ts` | 每種語言一筆描述項：載入器與覆蓋率下限 |
| `i18n/locales/*.ts` | 英文基礎語系與各語言覆寫 |
| `i18n/starter-seed-strings.ts` | 自動產生的首次啟動種子文案（請勿手動編輯） |
| `contexts.ts` | 預設情境與標籤 |
| `quick-add.ts` | 自然語言任務解析器 |
| `recurrence.ts` | 重複任務邏輯（部分 RFC 5545） |
| `sync.ts` + `sync-*.ts` | 同步合併核心及共用同步輔助函式；請參閱下方模組清單 |
| `date.ts` | 安全的日期解析工具 |
| `ai/` | AI 整合（Gemini/OpenAI/Anthropic/OpenAI 相容） |
| `storage.ts` | 本機儲存配接器介面 |
| `sqlite-adapter.ts` | 共用 SQLite 儲存實作 |
| `webdav.ts` | WebDAV 同步用戶端 |

目前的同步子模組依職責拆分協定：`sync-run.ts` 是 `sync-run-ports.ts` 中連接埠背後的共用同步週期狀態機（階段排序、未變更略過檢查、附件階段、錯誤／重新排入處理）——桌面版與行動版提供傳輸、儲存及通知配接器（ADR 0014）；`sync-orchestrator.ts` 將週期序列化並將後續工作排入佇列，`sync-normalization.ts` 修復承載資料形狀，`sync-signatures.ts` 計算可比較的內容簽章，`sync-merge-settings.ts` 合併設定群組，`sync-tombstones.ts` 處理保留期限清理，`sync-revision.ts` 標記修訂版，而 `sync-client-helpers.ts`／`sync-service-utils.ts` 則提供平台服務輔助函式。

### 設計原則

1. **平台無關** — 不含平台特有程式碼
2. **儲存配接器模式** — 在執行階段注入儲存機制
3. **純函式** — 工具不保留狀態
4. **型別安全** — 完整的 TypeScript 涵蓋

### 狀態分層

- **核心儲存區**保存標準資料（`all tasks/projects`）。
- **介面儲存區**保存檢視專用的篩選條件與介面狀態。
- **可見清單**由核心資料與介面篩選條件衍生，避免將持久保存考量與呈現混在一起。

---

## 桌面版架構（Tauri）

### 為何使用 Tauri？

| 功能 | Tauri | Electron |
| --- | --- | --- |
| 二進位檔大小 | ~5 MB | ~150 MB |
| 記憶體用量 | ~50 MB | ~300 MB |
| 後端 | Rust | Node.js |
| Webview | 系統提供 | 內含 Chromium |

### 結構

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

### 資料流

```
User Action → React Component → Zustand Store (@mindwtr/core) → Storage Adapter → SQLite + data.json
```

### Tauri 命令

Rust 後端公開下列命令：

- 白名單允許的檔案開啟及附件／儲存操作
- 原生對話方塊
- 系統通知

---

## 行動版架構（原生 iOS 與 Android）

### 內嵌核心與宿主合約（ADR 0029）

自 `1.4.0` 起，iPhone/iPad 與 Android 應用程式為圍繞共用 `@mindwtr/core` TypeScript 套件建置的原生用戶端（請參閱應用程式儲存庫中的 `docs/adr/0029-native-clients-host-the-typescript-core.md`）：

- **iOS（`apps/ios-native`）**：使用 Swift 與 SwiftUI 介面。`@mindwtr/core` 由 `apps/ios-native/scripts/build-bundle.mjs` 建置為套件（`Resources/core-host.js`），在 Apple 的 JavaScriptCore 框架內於同一程序中執行，並在主執行緒之外序列化。
- **Android（`apps/android-native`）**：使用 Kotlin 與 Jetpack Compose 介面。`@mindwtr/core` 由 `apps/android-native/scripts/build-bundle.mjs` 建置為套件（`core-host.js`），在 QuickJS 內於同一程序中執行，並搭配 AndroidX 內建的 SQLite 以支援 FTS5。
- **應用程式識別碼**：正式發行組建保留既有的 `tech.dongdongbh.mindwtr` bundle 與套件 ID，因此可在 `1.3.x` 之上原地更新，完整保留本機 SQLite 資料、設定與憑證。

### 邊界規則

1. **單一核心**：GTD 領域規則、檢視篩選、排序、快速新增解析、重複規則、翻譯與同步合併皆保留在 `@mindwtr/core` 中。Swift 與 Kotlin 不保存任務規則。
2. **每個程序一個長駐引擎**：每個應用程式啟動一個內嵌 JS 執行階段，在預檢通過後開啟 SQLite、重播中斷的寫入日誌，並在整個程序生命週期中維持宿主運作。
3. **透過宿主合約，而非直接存取儲存區**：Swift 與 Kotlin 絕不直接讀取 Zustand 儲存區或寫入 Mindwtr 領域資料表。畫面會呼叫具版本控制的視窗化查詢（回傳純資料列摘要、區段數量與結果修訂版），以及對應核心動作的命令。只有在開啟任務編輯器或預覽時，才會載入完整任務模型。
4. **先失效，再查詢**：寫入會發出粗略的修訂版與領域變更通知。可見畫面會重新執行自身的視窗化查詢，而不是跨語言邊界鏡像複製儲存區。
5. **原生宿主連接埠**：Swift 與 Kotlin 提供 SQLite 執行、檔案系統與附件 IO、HTTP `fetch`、Keychain／Android Keystore 機密儲存、計時器、語系格式化（JavaScriptCore 使用原生 `Intl`；QuickJS 使用 Android ICU 橋接）、通知、小工具、捷徑／Intent，以及 Apple Watch 連線功能。

### 資料流

```
User Action -> SwiftUI / Compose Screen -> Host Contract Command -> @mindwtr/core (JavaScriptCore / QuickJS) -> Native SQLite Port -> Change Notice -> Windowed Query
```

### 導覽

兩個原生用戶端皆維持行動版導覽配置：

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

### 舊版 React Native 應用程式（`apps/mobile`）

`apps/mobile`（React Native + Expo）已凍結在 `1.3.x`（最後一個版本為 `1.3.9`）。它不會發布 `1.4.x`，也不再加入新功能；所有新的行動版工作都移至 `apps/ios-native` 與 `apps/android-native`。`apps/mobile` 目前仍保留在儲存庫中，因為原生應用程式仍會編譯來自 `apps/mobile/modules`（`sync-file-lock`、`attachment-file-installer`、`cloudkit-sync`、`watch-connectivity`、`whisper-engine`、`android-widget`）的共用模組，以及 `apps/mobile` 下的 iOS 小工具與 Watch 原始碼（`widgets-ios`、`targets/watch`）。此外，F-Droid 與 IzzyOnDroid 建置配方在切換至原生版前仍指向它，一致性測試資料也擷取自該版本。待原生行動版完整推出至少 30 天並發布兩個原生維護版本後，就會將它移除。

---

## 狀態管理

### Zustand 儲存區

中央儲存區（`@mindwtr/core/src/store.ts`）管理所有應用程式狀態：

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

### 儲存配接器模式

儲存區使用注入的儲存配接器：

```typescript
// 桌面版：透過 Tauri 使用 SQLite
setStorageAdapter(tauriStorage);

// Native mobile host bundle: SQLite port provided by Swift (iOS) or Kotlin (Android)
setStorageAdapter(mobileStorage);
```

### 持久保存

- **寫入合併** — 變更會立即排入佇列，重疊的寫入則合併到下一次排清
- **結束時排清** — 應用程式進入背景時排清待處理的儲存
- **軟刪除** — 項目以 `deletedAt` 標記，以供同步

---

## 資料模型

標準型別介面位於[核心 API](/zh-Hant/developers/core-api) 與 `packages/core/src/types.ts`。

- 使用[核心 API](/zh-Hant/developers/core-api)查看 `Task`、`Project`、`Section`、`Area`、`Person`、`Attachment` 與 `AppData` 目前的欄位層級文件。
- `rev`、`revBy`、`purgedAt`、`orderNum`、`mimeType`、`size`、`cloudKey` 與 `localStatus` 等同步敏感欄位，比本架構概覽更常變動。
- 將詳細型別列表集中在單一頁面，可避免架構文件與程式碼脫節。

---

## 同步策略

### 可識別修訂版且使用墓碑的 LWW

資料同步採用可識別修訂版的後寫入者優先策略，並使用具決定性的同值判定規則。

### 合併邏輯

1. **解決方式**：
    - 若兩端都有修訂版，先由較高的 `rev` 勝出，再以時間戳記判定同值。
    - `rev` 是各實體的編輯計數器，不是向量時鐘，因此一端較多次的離線編輯可能勝過另一部裝置較新的一次編輯。
    - 若修訂版相同，比較 `updatedAt`。
    - 若時間戳記仍相同，比較具決定性的正規化內容簽章，確保每部裝置選出相同結果。
    - 沒有修訂版中繼資料的舊版實體，若 `updatedAt` 值在 5 分鐘時鐘偏移門檻內，視為具決定性的同值；超出該範圍則由較新的 `updatedAt` 勝出。
2. **墓碑**：
    - 已刪除項目保留記錄，並設定 `deletedAt`。
    - 防止同步時復活。
    - 讓裝置間能正確合併。
    - 刪除與有效記錄的衝突使用操作時間（墓碑使用 `max(updatedAt, deletedAt)`）。
    - 若刪除與有效記錄操作落在 30 秒模糊時間範圍內，Mindwtr 會保留有效項目，而不會立即刪除。
3. **衝突**：
    - 中繼資料層級的衝突會自動解決。
    - 設定依同步群組（`appearance`、`language`、`gtd`、`externalCalendars`、`ai`、`savedFilters`）合併，不採用整個大型物件的單一時間戳記。
    - 已儲存篩選條件的有效／有效衝突嚴格使用各篩選條件的 `updatedAt`，只有時間戳記相同或無法使用時才採用具決定性的備援方式。
    - 合併偏移超出目前 5 分鐘門檻時，會發出大幅時鐘偏移警告。

### 同步週期

```
1. Read Local Data
2. Read Remote Data (Cloud/WebDAV/File)
3. Merge (Memory) -> Generate Stats (conflicts, updates)
4. Write Local with pending-remote-write marker
5. Write Remote
6. Clear pending-remote-write marker locally
```

若本機持久保存後遠端寫入失敗，Mindwtr 會儲存重試中繼資料，並以從 5 秒到最多 5 分鐘的退避時間重試。

### 快照傳輸

Mindwtr 目前刻意以完整快照進行同步傳輸。這不是缺少差異系統的暫時替代品。

- ADR 0003 與 ADR 0007 定義在這些快照上運作、可識別修訂版的合併規則。
- ADR 0008 記錄目前的傳輸決策：維持快照合併，暫不加入差異日誌。
- 對目前的個人 GTD 工作負載而言，快照同步可使實作更簡單、保留完整檔案不可分割性，並避免額外的重播與壓縮狀態。
- 若日後變更，差異設計應延伸既有 `rev` 與 `revBy` 模型，而不是以新的序列系統取代。

只有在快照檔案經常超過 5 MB、一般網路的同步往返時間超過 5 秒，或產品需要即時多裝置串流時，才應重新評估差異日誌決策。

測試涵蓋與發行關卡另於[測試策略](/zh-Hant/developers/testing-strategy)追蹤，讓本頁能聚焦於執行階段架構。

---

## 國際化

### 結構

翻譯分布於 `packages/core/src/i18n/` 資料夾：

```typescript
// packages/core/src/i18n/i18n-loader.ts
// packages/core/src/i18n/i18n-locales.ts
// packages/core/src/i18n/locales/*.ts
```

### 使用方式

桌面版提供含 `t()` 函式的 React 語言 context。原生 iOS 與 Android 應用程式從 `@mindwtr/core`（`setLanguage` 與 `getStrings`）載入翻譯標籤對應表，讓所有介面字串都來自共用語系檔。
