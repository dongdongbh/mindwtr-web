# 开发者指南

本指南介绍 Mindwtr 的开发环境设置和贡献准则。

---

## 产品理念

Mindwtr 致力于做到**默认简洁，需要时强大，生活忙乱时也宽容**。我们专注于减轻认知负担、删繁就简，并让用户保持心流。每一项贡献都会根据以下原则进行权衡：

- **渐进式披露**：高级选项在真正需要时才会出现。
- **默认做减法**：更少的字段、更少的开关、更少的干扰。
- **避免功能蔓延**：我们优先追求清晰，而不是堆砌功能。
- **自动优于手动**：如果可以根据平台、安装渠道、现有数据或上下文推断或预测出正确结果，应用就应该直接完成。这个原则适用于所有地方，不只限于设置：不提供需要配置的开关，不询问应用自己就能回答的问题，不在工作流中增加额外点击或手动步骤，也不添加用户必须操作才能得到显而易见结果的界面。每一个手动步骤，都是把本可由我们承担一次的认知负担转移给每一位用户并让其永久承担。更新检查器就是典范：应用不会提供“禁用更新检查”开关，而是检测自己的安装方式，并针对不同渠道采取正确行为——通过包管理器安装的版本会自动保持安静，无需提供任何设置。只有当正确行为确实无法推断且需求真实存在时，才应优先将功能置于现有开关或交互入口之后，而不是再造一个新开关。
- **生活忙乱时也宽容**：绝不因为用户当时力不从心而让他们内疚。离开一段时间后回来必须轻松，大量积压交给一次有边界、做得完的处理，长期没动的事项是重新考虑的邀请，并且没有连续打卡，也没有效率评分。

_我只是想骑自行车，别给我摆出一整套驾驶舱。_

有关这些原则背后的数据安全与同步护栏，请参阅[工程原则](/zh-Hans/developers/engineering-principles)。

---

## 快速开始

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

## 前置要求

### 所有平台

- [Bun](https://bun.sh/) — 包管理器和运行时。请使用 `.bun-version` 中固定的版本（当前为 1.4.4）或更高版本
- [Node.js](https://nodejs.org/) — JavaScript 运行时（部分工具需要）。需要 20 或更高版本；`apps/mcp-server` 会发布到 npm 并声明了该下限
- [Git](https://git-scm.com/) — 版本控制

### 桌面端开发

- [Rust](https://rustup.rs/) — Tauri 所必需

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

在最小化构建环境（容器、Nix）中，除 WebKitGTK/GTK3 相关组件外，还需要的完整原生依赖是：`cmake` 以及支持 `bindgen` 的 C/C++ 工具链（本地 Whisper 转录）、`perl`（OpenSSL 的构建）、ALSA 头文件（音频）和 `libayatana-appindicator`（系统托盘图标）。

社区维护的 Nix flake（打包桌面应用、同步服务器和 Web 应用）可在 [TheRealGramdalf/mindwtr-flake](https://github.com/TheRealGramdalf/mindwtr-flake) 获取。它在本仓库之外维护，不属于官方发布流程。

**macOS：**
```bash
xcode-select --install
brew install rust
```

**Windows：**
安装 [Rust](https://rustup.rs/)、包含 C++ **MSVC v143** 工具集的 [Visual Studio 2022 Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)、[CMake](https://cmake.org/) 和 [LLVM](https://releases.llvm.org/)（`whisper-rs` 的 `bindgen` 需要 `libclang`）。请固定使用 MSVC v143，不要使用 Visual Studio 2026 的 C++ 工具集，后者目前在链接 `whisper-rs` 时会失败（`LNK1120` 未解析的 C 运行时外部符号）。Windows 10 和 11 通常已预装 WebView2。

### 移动端开发

**iOS（`apps/ios-native`）：**
- 安装了 Xcode 的 macOS
- Python 3（用于从 `node_modules/whisper.rn` 准备本地 Whisper 软件包）
- 无需 Expo prebuild 或 CocoaPods 步骤

**Android（`apps/android-native`）：**
- Android Studio 或 Android SDK 命令行工具，以及 JDK
- Android NDK `27.1.12297006`（`ndk;27.1.12297006`）和 CMake `3.22.1`（`cmake;3.22.1`），用于编译位于 `apps/mobile/modules/sync-file-lock/android/src/main/cpp` 的共享 C++ 文件同步锁

---

## 项目结构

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

[`mindwtr-web/docs` 目录树](https://github.com/dongdongbh/mindwtr-web/tree/main/docs)是面向公众的用户与开发者文档的权威来源，并发布到 <https://docs.mindwtr.app/>。应用仓库中的 `docs/` 目录包含 ADR、贡献与流程指南、发布说明等工程与发布产物。

---

## 可用脚本

### 根目录（`package.json`）

| 命令 | 说明 |
| --- | --- |
| `bun install` | 安装所有工作区依赖 |
| `bun desktop:dev` | 以开发模式运行桌面应用 |
| `bun desktop:build` | 构建桌面应用生产版本 |
| `bun desktop:web` | 运行 Web 应用（PWA）开发服务器 |
| `bun desktop:web:build` | 构建 Web 应用（PWA） |
| `bun run test` | 运行工作区单元测试 |
| `bun run test:native-bundle` | 运行面向原生移动端宿主的共享核心产包测试 |
| `bun run typecheck` | 对所有工作区和原生宿主契约执行类型检查 |
| `bun run typecheck:native-host` | 对原生移动端宿主 TypeScript（`tsconfig.host.json`）执行类型检查 |
| `bun run lint:all` | 对 core、cloud、desktop、mobile 和 MCP 软件包执行代码检查 |
| `bun run native:test` | 运行 Tauri 桌面端 Rust 测试 |
| `bun run verify` | 运行类型检查、代码检查、测试、Rust 测试、治理检查和结构检查 |
| `bun mindwtr:cli` | 运行 CLI 工具 |
| `bun mindwtr:api` | 运行本地 API 服务器 |
| `bun mindwtr:mcp` | 运行 MCP 服务器 |

### 原生 iOS（`apps/ios-native`）

在安装了 Xcode 的 Mac 上于仓库根目录运行：

| 命令 | 说明 |
| --- | --- |
| `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` | 复制并校验锁定的本地 Whisper 第三方依赖包 |
| `bun apps/ios-native/scripts/build-bundle.mjs` | 构建 JavaScriptCore 宿主产包（`Resources/core-host.js`） |
| `bash apps/ios-native/scripts/validate.sh` | 构建核心产包、运行 Swift JavaScriptCore/SQLite 测试并编译模拟器应用 |

### 原生 Android（`apps/android-native`）

| 命令 | 说明 |
| --- | --- |
| `node apps/android-native/scripts/build-bundle.mjs` | 在仓库根目录构建 QuickJS 宿主产包（`core-host.js`） |
| `./gradlew :app:assembleDebug` | 构建调试版 APK（在 `apps/android-native/android` 目录内运行） |
| `./gradlew :app:testDebugUnitTest` | 运行 Android JVM 单元测试（在 `apps/android-native/android` 目录内运行） |
| `./gradlew :app:checkVariantIdentity` | 校验合并后的清单、快捷方式和存储标识（在 `apps/android-native/android` 目录内运行） |

### 桌面端（`apps/desktop`）

| 命令        | 说明                   |
| ----------- | ---------------------- |
| `bun dev`   | 使用热重载的开发模式   |
| `bun run build` | 构建生产版本           |
| `bun run test` | 运行测试               |

### 云端（`apps/cloud`）

| 命令      | 说明           |
| --------- | -------------- |
| `bun dev` | 运行同步服务器 |

### 核心包（`packages/core`）

| 命令        | 说明         |
| ----------- | ------------ |
| `bun run test` | 运行单元测试 |
| `bun run build` | 构建软件包   |

### 旧版 React Native 应用（1.3.x，已冻结）

`apps/mobile`（以及根级 `mobile:*` 脚本，位于 `package.json` 中）是旧版 React Native 与 Expo 应用。它已冻结在 `1.3.x`（最后一个版本为 `1.3.9`），不会发布 `1.4.x`，也不再接收新功能开发。所有新的移动端改动均在 `apps/ios-native` 和 `apps/android-native` 中进行。`apps/mobile` 目前仍保留在仓库中，原因是原生应用仍需编译 `apps/mobile/modules` 中的共享模块（`sync-file-lock`、`attachment-file-installer`、`cloudkit-sync`、`watch-connectivity`、`whisper-engine`、`android-widget`）以及 `apps/mobile` 下的 iOS 小组件和 Watch 源码（`widgets-ios`、`targets/watch`），F-Droid 与 IzzyOnDroid 的构建配方在切换到原生版本前仍指向该目录，且一致性测试夹具也采集自该版本。待原生移动端全面推送满至少 30 天且发布两个原生维护版本后，该目录将被移除。

---

## 技术栈

| 层级 | 桌面端 | iOS（`apps/ios-native`） | Android（`apps/android-native`） | 云端 |
| --- | --- | --- | --- | --- |
| **UI** | React + Vite + Tailwind CSS | SwiftUI | Jetpack Compose | 不适用 |
| **核心运行时** | WebView JS（`@mindwtr/core`） | JavaScriptCore（`core-host.js`） | QuickJS（`core-host.js`） | Bun（原生 HTTP） |
| **状态** | Zustand（共享） | 通过宿主契约调用共享核心 | 通过宿主契约调用共享核心 | 不适用 |
| **平台** | Tauri v2 (Rust) | iOS / iPadOS / watchOS | Android SDK + NDK | Bun |
| **语言** | TypeScript + Rust | Swift + TypeScript | Kotlin + TypeScript | TypeScript |

---

## 架构决策

我们将关键技术决策以 ADR 的形式记录在 `docs/adr/` 下。请参阅：
- `docs/adr/README.md`

在更改合并或传输行为之前，需要了解当前的同步 ADR：
- ADR 0003 定义了可感知修订版本的同步元数据（`rev`、`revBy`）以及可确定处理墓碑记录的合并方式。
- ADR 0007 定义了已发布的“存活记录优先”规则，用于解决含义不明确的删除记录与存活记录冲突。
- ADR 0008 记录了 Mindwtr 目前有意继续采用基于快照的同步，而不添加增量日志。
- ADR 0029 定义了原生 iOS 和 Android 应用如何通过版本化宿主契约，在 JavaScriptCore 和 QuickJS 中嵌入共享 TypeScript 核心。

贡献者应将快照传输视为一项有意为之的产品选择，而不是缺失的基础设施。只有当快照文件经常超过 5 MB、典型网络上的同步往返时间超过 5 秒，或 Mindwtr 需要实时多设备流式同步时，才应重新审视 ADR 0008。

---

## 开发工作流

### 进行更改

1. 创建功能分支
2. 在相关软件包中进行更改
3. 运行测试：`bun run test` 和 `bun run test:native-bundle`
4. 在桌面端测试：`bun desktop:dev`
5. 在原生移动端测试：`bash apps/ios-native/scripts/validate.sh`（macOS），或运行 `./gradlew :app:testDebugUnitTest`（位于 `apps/android-native/android` 目录）
6. 使用描述清楚的消息提交更改
7. 创建拉取请求

添加新的顶层实体类型时，应在同一项更改中更新完整的持久化与同步表面：核心 `AppData` 类型和规范化、桌面端 SQLite 架构/存储往返测试、原生移动端宿主契约与 SQLite/备份恢复测试、云端验证/规范化、对外提供时的 MCP 工具，以及位于 <https://github.com/dongdongbh/mindwtr-web/tree/main/docs> 的 Core API 文档源。

### 代码风格

- 共享核心、桌面端 UI、云端和 MCP 软件包使用 TypeScript
- Swift 和 SwiftUI 用于 `apps/ios-native`；Kotlin 和 Jetpack Compose 用于 `apps/android-native`
- 桌面端和 Web 端使用函数式 React 组件
- TypeScript 中优先使用命名导出
- 公共 API 使用 JSDoc 注释

### 测试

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

## 构建生产版本

### 桌面端

```bash
cd apps/desktop
bun run build
# Output: src-tauri/target/release/
```

### 桌面端（Windows）

在 Windows 上安装依赖前，请先禁用 Bun 自动应用的 `query-string` 补丁步骤（移动端的 postinstall 脚本会应用相同的补丁）：

```powershell
node scripts/ci/prepare-windows-bun-install.js
bun install --frozen-lockfile --backend copyfile
```

`prepare-windows-bun-install.js` 会在本地修改 `package.json` 和 `bun.lock`。提交代码前请还原这两个文件。

在 `apps/desktop` 目录中构建 Windows 可执行文件：

```powershell
cd apps/desktop
bunx tauri build --no-bundle
```

该命令会生成 `apps/desktop/src-tauri/target/release/mindwtr.exe`。如需同时打包 NSIS 安装程序，请改用 `bun run build`；如需运行开发构建，请在仓库根目录运行 `bun desktop:dev`。

本地构建以非打包方式运行，数据保存在 `%APPDATA%\mindwtr\`，不会使用 Microsoft Store 重定向的 `LocalCache\Roaming` 应用包目录。如需在本地测试 Microsoft Store（MSIX）行为，请使用 `scripts/ci/build-msstore-package.ps1`（需要 Windows SDK 中的 `makeappx.exe`）打包 `apps/desktop/src-tauri/target/release`，用主题与 `-Publisher` 匹配的本地自签名证书为 `.msix` 签名后再侧载安装。由于发布者不同，Windows 会将其与商店版并排安装，并使用独立的应用包数据目录。

### 桌面端（诊断构建）

发布构建默认禁用开发者工具。要启用诊断/开发者工具，请使用
`diagnostics` 功能构建，并在运行时选择启用：

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### 原生移动端开发构建

自 `1.4.0` 起，移动端客户端改为位于 `apps/ios-native` 和 `apps/android-native` 的原生应用。发布构建保留 `tech.dongdongbh.mindwtr` 应用标识，因此在 `1.3.x` 之上更新时会保留本地数据和设置。本地开发构建使用隔离的应用标识和独立数据库，绝不会覆盖已安装的商店版本。`1.4.0` 目前处于候选发布阶段（iOS 提供 TestFlight；Android 提供 Google Play 测试轨道和 GitHub 预发布 APK）。

**iOS（`apps/ios-native`，安装了 Xcode 的 macOS）：**

```bash
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

`validate.sh` 会构建 `Resources/core-host.js` 和 `Resources/label-keys.json`，运行 Swift 包的 JavaScriptCore 与 SQLite 测试，并为模拟器编译 `apps/ios-native/MindwtrNative.xcodeproj`。构建产物保留在 `apps/ios-native/.build/` 下。原生 iOS 构建和测试在 macOS 机器上运行，不在 Linux CI 运行器上执行。

**Android（`apps/android-native`）：**

```bash
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

以上步骤会生成 `core-host.js`（源自 `packages/core`），并在 `apps/android-native/android/app/build/outputs/apk/play/debug/app-play-debug.apk`（FOSS 变体为 `apk/foss/debug/app-foss-debug.apk`）输出调试版 APK，使用隔离的 `tech.dongdongbh.mindwtr.nativeclient.dev` 包名和 `mindwtr-native-dev.db` 数据库。CI 会构建原生 Android 并运行其 JVM 测试和核心产包测试。

终端用户安装渠道请参阅[移动端安装](/zh-Hans/start/mobile-installation)。

---

## 架构概览

有关详细技术设计，请参阅[架构](/zh-Hans/developers/architecture)。

### 核心概念

- **Monorepo：** 使用共享依赖项的单一仓库
- **共享核心：** `@mindwtr/core` 中的业务逻辑
- **平台应用：** 桌面端和移动端使用共享核心
- **本地存储：** 数据在本地持久化
- **多种同步方式：** 文件、WebDAV 或云同步

---

## CLI 工具

用于脚本与自动化的命令行界面：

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

**选项：**
- `--data <path>` — 覆盖 data.json 位置
- `--db <path>` — 覆盖 mindwtr.db 位置
- `MINDWTR_DATA` — 数据路径的环境变量
- `MINDWTR_DB_PATH` — 数据库路径的环境变量

在与桌面端兼容的路径上，CLI 会保持 `mindwtr.db` 和 `data.json` 一致，让更改在应用启动前后都保持可见。

---

## 本地 REST API

运行本地 API 服务器，以用于脚本和集成：

```bash
# Start API server (MINDWTR_API_TOKEN is required)
MINDWTR_API_TOKEN=replace-with-a-strong-local-token bun mindwtr:api -- --port 4317

# Without auth - unsafe, isolated compatibility testing only
bun mindwtr:api -- --port 4317 --dangerously-disable-auth
```

本地 API 使用与 CLI 相同的存储约定，在与桌面端兼容的路径上保持 `mindwtr.db` 和 `data.json` 同步。

两者都未提供时，辅助程序会在启动阶段退出。如果需要浏览器页面调用它，请把 `MINDWTR_API_CORS_ORIGIN` 设为一个精确的 http(s) 来源；未设置时不会发送 CORS 响应头。

### 端点

| 方法     | 端点                  | 说明             |
| -------- | --------------------- | ---------------- |
| `GET`    | `/health`             | 健康检查         |
| `GET`    | `/tasks`              | 列出任务         |
| `GET`    | `/tasks?status=next`  | 按状态筛选       |
| `GET`    | `/tasks?query=@work`  | 搜索任务         |
| `POST`   | `/tasks`              | 创建任务         |
| `PATCH`  | `/tasks/:id`          | 更新任务         |
| `DELETE` | `/tasks/:id`          | 软删除任务       |
| `POST`   | `/tasks/:id/complete` | 将任务标记为完成 |
| `POST`   | `/tasks/:id/archive`  | 将任务标记为归档 |
| `POST`   | `/tasks/:id/restore`  | 恢复已删除的任务 |
| `GET`    | `/projects`           | 列出项目         |
| `GET`    | `/search?query=...`   | 搜索任务和项目   |

**示例：**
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

将启动命令和请求中的本地令牌占位符替换为同一个高强度令牌。将 `<id>` 替换为创建任务时返回的任务 ID。

---

## 云服务器

自托管云同步后端：

```bash
# From monorepo root
MINDWTR_CLOUD_AUTH_TOKENS=replace-with-a-strong-cloud-token bun run --filter mindwtr-cloud dev -- --port 8787
```

将 Cloud 令牌占位符替换为高强度令牌，并在客户端中使用该令牌。

### 端点

| 方法                     | 端点                       | 说明                         |
| ------------------------ | -------------------------- | ---------------------------- |
| `GET`                    | `/health`                  | 健康检查                     |
| `HEAD`                   | `/v1/data`                 | 获取快照元数据               |
| `GET`                    | `/v1/data`                 | 获取用户数据                 |
| `PUT`                    | `/v1/data`                 | 合并并保存用户数据；返回合并统计信息 |
| `GET`, `POST`            | `/v1/tasks`                | 列出或创建任务               |
| `GET`, `PATCH`, `DELETE` | `/v1/tasks/:id`            | 读取、更新或软删除任务       |
| `POST`                   | `/v1/tasks/:id/complete`   | 将任务标记为完成             |
| `POST`                   | `/v1/tasks/:id/archive`    | 归档任务                     |
| `GET`, `POST`            | `/v1/projects`             | 列出或创建项目               |
| `GET`, `PATCH`, `DELETE` | `/v1/projects/:id`         | 读取、更新或软删除项目       |
| `GET`, `POST`            | `/v1/sections`             | 列出或创建分区               |
| `GET`, `PATCH`, `DELETE` | `/v1/sections/:id`         | 读取、更新或软删除分区       |
| `GET`, `POST`            | `/v1/areas`                | 列出或创建领域               |
| `GET`, `PATCH`, `DELETE` | `/v1/areas/:id`            | 读取、更新或软删除领域       |
| `GET`                    | `/v1/search`               | 搜索任务和项目               |
| `GET`, `PUT`, `DELETE`   | `/v1/attachments/*`        | 下载、上传或删除附件文件     |
| `POST`, `DELETE`         | `/v1/attachments/orphans`  | 扫描或移除孤立附件文件       |

**身份验证：** `Authorization: Bearer <token>`

每个令牌都有自己的数据文件（文件名为 SHA-256 哈希值）。

**环境变量：**
- `PORT` — 服务器端口（默认值 8787）
- `HOST` — 绑定地址（默认值 0.0.0.0）
- `MINDWTR_CLOUD_DATA_DIR` — 数据目录
- `MINDWTR_CLOUD_AUTH_TOKENS` — 以逗号分隔的 bearer token 允许列表
- `MINDWTR_CLOUD_CORS_ORIGIN` — 允许的浏览器来源；未设置时生产环境启动会直接报错

[云端部署](/zh-Hans/data-sync/cloud-deployment)列出了全部云端环境变量及其默认值。

---

## Web 应用（PWA）

在浏览器中运行支持 PWA 的桌面端界面：

```bash
# Development
bun desktop:web

# Production build
bun desktop:web:build
```

使用 localStorage 存储数据，并通过 service worker 支持离线使用。

---

## 另请参阅

- [架构](/zh-Hans/developers/architecture)
- [Core API](/zh-Hans/developers/core-api)
- [贡献指南（仓库指南）](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
