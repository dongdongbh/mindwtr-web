# 架构

Mindwtr 的技术架构和设计决策。

---

## 概览

Mindwtr 是一款跨平台 GTD 应用，包含：

- **桌面应用**：Tauri v2（Rust + React）
- **iOS 应用**：Swift + SwiftUI（`apps/ios-native`），在 JavaScriptCore 中运行 `@mindwtr/core`
- **Android 应用**：Kotlin + Jetpack Compose（`apps/android-native`），在 QuickJS 中运行 `@mindwtr/core`
- **MCP 服务器**：面向 AI 工具的本地模型上下文协议桥接服务
- **云同步**：Node.js（Bun）同步服务器
- **共享核心**：TypeScript 业务逻辑包

桌面应用、原生 iOS 和 Android 应用以及 MCP 服务器共用同一个 core 包，其中包含状态、任务规则和同步合并逻辑。每台设备都有自己的 SQLite 数据库，同步会把它的快照写到你选择的目标：File Sync 文件夹、WebDAV 服务器、Dropbox、自行托管的 Mindwtr Cloud 或 iCloud。在同步周期运行之前，任何数据都不会离开设备；对于前三个目标，还可以先用可选的口令把它封装起来。

## 设计权衡

- **云同步基于文件**，并针对单机自托管进行了优化。
- **SQLite 外键约束已启用**，以保证有效记录的完整性；软删除/墓碑记录的修复仍由共享应用逻辑处理。
- **硬删除很少见，但确实存在**。`sections.projectId` 使用 `ON DELETE CASCADE`，而任务、项目和领域的引用大多使用 `ON DELETE SET NULL`。

### 系统图

[![Mindwtr 的组成方式：两个应用和 MCP 服务器都调用共享的 core 包，core 包写入本地 SQLite 数据库，同步周期再从这里写到你选择的同步目标。](/assets/diagrams/mindwtr-architecture.svg)](/assets/diagrams/mindwtr-architecture.html){target="_self"}

[打开交互式图表](/assets/diagrams/mindwtr-architecture.html){target="_self"}

---

## Monorepo 结构

项目采用带有 Bun 工作区的 monorepo：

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

### 优点

- 跨平台共享代码
- 依赖版本统一
- 测试和 CI 统一
- 更容易重构

---

## 核心包（`@mindwtr/core`）

核心包包含所有共享业务逻辑：

### 模块

| 模块 | 用途 |
| --- | --- |
| `store.ts` | 包含所有操作的 Zustand 状态存储 |
| `types.ts` | TypeScript 接口（Task、Project 等） |
| `i18n/i18n-loader.ts` | 延迟加载翻译 |
| `i18n/i18n-locales.ts` | 每种语言一条描述项：加载器与覆盖率下限 |
| `i18n/locales/*.ts` | 英文基础语言包及各语言覆盖项 |
| `i18n/starter-seed-strings.ts` | 自动生成的首次启动种子文案（请勿手动编辑） |
| `contexts.ts` | 预设情境和标签 |
| `quick-add.ts` | 自然语言任务解析器 |
| `recurrence.ts` | 重复任务逻辑（部分支持 RFC 5545） |
| `sync.ts` + `sync-*.ts` | 同步合并核心及共享同步辅助函数；请参阅下方模块列表 |
| `date.ts` | 安全的日期解析工具 |
| `ai/` | AI 集成（Gemini/OpenAI/Anthropic/OpenAI 兼容） |
| `storage.ts` | 本地存储适配器接口 |
| `sqlite-adapter.ts` | 共享 SQLite 存储实现 |
| `webdav.ts` | WebDAV 同步客户端 |

当前的同步子模块按职责拆分协议：`sync-run.ts` 是 `sync-run-ports.ts` 中各端口背后的共享同步周期状态机（阶段排序、无变化跳过检查、附件阶段、错误/重新排队处理）——桌面端和移动端提供传输、存储及通知适配器（ADR 0014）；`sync-orchestrator.ts` 串行执行同步周期并将后续周期加入队列，`sync-normalization.ts` 修复载荷形状，`sync-signatures.ts` 计算可比较的内容签名，`sync-merge-settings.ts` 合并设置组，`sync-tombstones.ts` 处理保留期清理，`sync-revision.ts` 标记修订版本，而 `sync-client-helpers.ts` / `sync-service-utils.ts` 则包含平台服务辅助函数。

### 设计原则

1. **平台无关** — 不包含平台专用代码
2. **存储适配器模式** — 在运行时注入存储
3. **纯函数** — 工具函数无状态
4. **类型安全** — 完整的 TypeScript 覆盖

### 状态分层

- **核心存储**保存规范数据（`all tasks/projects`）。
- **UI 存储**保存视图专用的筛选条件和 UI 状态。
- **可见列表**由核心数据和 UI 筛选条件派生，以免将持久化关注点与呈现混在一起。

---

## 桌面端架构（Tauri）

### 为什么选择 Tauri？

| 特性 | Tauri | Electron |
| --- | --- | --- |
| 二进制文件大小 | ~5 MB | ~150 MB |
| 内存占用 | ~50 MB | ~300 MB |
| 后端 | Rust | Node.js |
| Webview | 系统自带 | 捆绑 Chromium |

### 结构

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

### 数据流

```
User Action → React Component → Zustand Store (@mindwtr/core) → Storage Adapter → SQLite + data.json
```

### Tauri 命令

Rust 后端提供以下命令：
- 打开许可列表中的文件，以及执行附件/存储操作
- 原生对话框
- 系统通知

---

## 移动端架构（原生 iOS 与 Android）

### 嵌入式核心与宿主契约（ADR 0029）

自 `1.4.0` 起，iPhone/iPad 和 Android 应用均已改为围绕共享 `@mindwtr/core` TypeScript 包构建的原生客户端（见应用仓库中的 `docs/adr/0029-native-clients-host-the-typescript-core.md`）：

- **iOS（`apps/ios-native`）**：采用 Swift 和 SwiftUI 界面。`@mindwtr/core` 通过 `apps/ios-native/scripts/build-bundle.mjs` 构建的产包（`Resources/core-host.js`）在 Apple 的 JavaScriptCore 框架内进程内运行，并在主线程之外串行执行。
- **Android（`apps/android-native`）**：采用 Kotlin 和 Jetpack Compose 界面。`@mindwtr/core` 通过 `apps/android-native/scripts/build-bundle.mjs` 构建的产包（`core-host.js`）在 QuickJS 内进程内运行，并配合 AndroidX 捆绑的 SQLite 提供 FTS5 支持。
- **应用标识**：发布构建保留原有的 `tech.dongdongbh.mindwtr` Bundle 与包 ID，因此可直接在 `1.3.x` 之上就地升级，并保留本地 SQLite 数据、设置和凭据。

### 边界规则

1. **单一核心**：GTD 领域规则、视图筛选、排序、快速添加解析、重复规则、翻译和同步合并均保留在 `@mindwtr/core` 中。Swift 和 Kotlin 不承载任何任务策略。
2. **每进程单一长生命周期引擎**：每个应用启动一个嵌入式 JS 运行时，在预检通过后打开 SQLite，重放未完成的写入日志，并在整个进程生命周期内保持宿主存活。
3. **通过宿主契约交互，而非直接访问存储**：Swift 和 Kotlin 绝不直接读取 Zustand 存储或写入 Mindwtr 领域表。界面调用版本化的窗口查询（返回纯文本行摘要、分区计数和结果修订号）以及映射到核心操作的命令。仅在打开任务编辑器或预览时才加载完整任务模型。
4. **先失效，再查询**：写入操作会发出粗粒度的修订和领域变更通知。可见界面重新运行各自的窗口查询，而不是跨语言边界镜像整个存储。
5. **原生宿主端口**：Swift 和 Kotlin 提供 SQLite 执行、文件系统与附件 IO、HTTP `fetch`、Keychain / Android Keystore 机密存储、计时器、区域格式化（JavaScriptCore 使用原生 `Intl`；QuickJS 使用 Android ICU 桥接）、通知、小组件、快捷指令/Intent 以及 Apple Watch 连接能力。

### 数据流

```
User Action -> SwiftUI / Compose Screen -> Host Contract Command -> @mindwtr/core (JavaScriptCore / QuickJS) -> Native SQLite Port -> Change Notice -> Windowed Query
```

### 导航

两个原生客户端均保留移动端导航布局：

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

### 旧版 React Native 应用（`apps/mobile`）

`apps/mobile`（React Native + Expo）已冻结在 `1.3.x`（最后一个版本为 `1.3.9`）。它不会发布 `1.4.x`，也不再接收新功能开发；所有新的移动端开发均转向 `apps/ios-native` 和 `apps/android-native`。`apps/mobile` 目前仍保留在仓库中，原因是原生应用仍需编译 `apps/mobile/modules` 中的共享模块（`sync-file-lock`、`attachment-file-installer`、`cloudkit-sync`、`watch-connectivity`、`whisper-engine`、`android-widget`）以及 `apps/mobile` 下的 iOS 小组件和 Watch 源码（`widgets-ios`、`targets/watch`），F-Droid 与 IzzyOnDroid 的构建配方在切换到原生版本前仍指向该目录，且一致性测试夹具也采集自该版本。待原生移动端全面推送满至少 30 天且发布两个原生维护版本后，该目录将被移除。

---

## 状态管理

### Zustand 存储

中央存储（`@mindwtr/core/src/store.ts`）管理所有应用状态：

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

### 存储适配器模式

存储使用注入的存储适配器：

```typescript
// Desktop: Tauri-backed SQLite
setStorageAdapter(tauriStorage);

// Native mobile host bundle: SQLite port provided by Swift (iOS) or Kotlin (Android)
setStorageAdapter(mobileStorage);
```

### 持久化

- **写入合并** — 更改会立即加入队列，重叠的写入会合并到下一次刷新中
- **退出时刷新** — 应用进入后台时刷新待处理的保存操作
- **软删除** — 条目会通过 `deletedAt` 标记，以便同步

---

## 数据模型

规范类型接口位于[核心 API](/zh-Hans/developers/core-api) 和 `packages/core/src/types.ts`。

- 请使用[核心 API](/zh-Hans/developers/core-api) 查看 `Task`、`Project`、`Section`、`Area`、`Person`、`Attachment` 和 `AppData` 当前的字段级文档。
- `rev`、`revBy`、`purgedAt`、`orderNum`、`mimeType`、`size`、`cloudKey` 和 `localStatus` 等同步敏感字段的演进通常比本架构概览更频繁。
- 将详细类型清单集中在一个页面中，可以避免架构文档与代码发生偏差。

---

## 同步策略

### 支持修订版本的 LWW 与墓碑记录

数据同步依赖支持修订版本、并具有确定性平局决胜规则的最后写入胜出机制。

### 合并逻辑

1. **冲突解决**：
    - 如果两端都有修订版本，则先以较高的 `rev` 胜出，再以时间戳决胜。
    - `rev` 是每个实体的编辑计数器，而非向量时钟，因此一端进行较多次离线编辑后，可能胜过另一设备上时间更新但只有一次的编辑。
    - 如果修订版本相同，则比较 `updatedAt`。
    - 如果时间戳仍相同，则比较确定性的规范化内容签名，确保每台设备选择同一胜者。
    - 对于没有修订元数据的旧版实体，在 5 分钟时钟偏差阈值内的 `updatedAt` 值会被视为确定性平局；超出该窗口时，较新的 `updatedAt` 胜出。
2. **墓碑记录**：
    - 已删除条目会保留其记录，并设置 `deletedAt`。
    - 防止条目在同步时复活。
    - 支持在设备间正确合并。
    - 删除与有效记录的冲突使用操作时间（墓碑记录采用 `max(updatedAt, deletedAt)`）。
    - 如果删除操作与有效记录操作发生在 30 秒的歧义窗口内，Mindwtr 会保留有效条目，而不是急于删除它。
3. **冲突**：
    - 元数据级冲突会自动解决。
    - 设置按同步组（`appearance`、`language`、`gtd`、`externalCalendars`、`ai`、`savedFilters`）合并，而不是使用一个庞大对象的时间戳。
    - 已保存筛选条件之间的有效记录冲突严格使用各筛选条件自身的 `updatedAt`；仅当时间戳相同或不可用时，才使用确定性回退规则。
    - 当合并偏差超过当前的 5 分钟阈值时，会触发较大时钟偏差警告。

### 同步周期

```
1. Read Local Data
2. Read Remote Data (Cloud/WebDAV/File)
3. Merge (Memory) -> Generate Stats (conflicts, updates)
4. Write Local with pending-remote-write marker
5. Write Remote
6. Clear pending-remote-write marker locally
```

如果在本地持久化后远程写入失败，Mindwtr 会存储重试元数据，并以从 5 秒到 5 分钟的退避间隔重试。

### 快照传输

Mindwtr 的同步机制目前有意传输完整快照。这并不是尚未实现增量系统的临时替代方案。

- ADR 0003 和 ADR 0007 定义了在这些快照上运行的、支持修订版本的合并规则。
- ADR 0008 记录了当前的传输决策：保留快照合并，暂不添加增量日志。
- 对于当前的个人 GTD 工作负载，快照同步使实现更简单，保留完整文件的原子性，并避免额外的重放和压缩状态。
- 如果未来改变这一点，增量设计应扩展现有的 `rev` 和 `revBy` 模型，而不是用新的序列系统取代它。

仅当快照文件经常超过 5 MB、典型网络上的同步往返时间超过 5 秒，或产品需要实时多设备流式同步时，才应重新评估增量日志决策。

测试覆盖和发布门禁在[测试策略](/zh-Hans/developers/testing-strategy)中单独跟踪，以便本页面专注于运行时架构。

---

## 国际化

### 结构

翻译分布在 `packages/core/src/i18n/` 文件夹中：

```typescript
// packages/core/src/i18n/i18n-loader.ts
// packages/core/src/i18n/i18n-locales.ts
// packages/core/src/i18n/locales/*.ts
```

### 用法

桌面端提供带有 `t()` 函数的 React 语言上下文。原生 iOS 和 Android 应用从 `@mindwtr/core` 加载翻译标签映射（`setLanguage` 和 `getStrings`），使所有界面文案均来自共享语言包。
