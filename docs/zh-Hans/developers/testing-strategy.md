# 测试策略

Mindwtr 在 `core`、平台应用和集成接口之间采用分层测试策略。

## 目标

1. 保护数据完整性（同步、存储、合并规则）
2. 捕获关键用户工作流程中的回归
3. 保持 CI 测试快速且结果确定

## 测试层级

## 核心（`packages/core`）

- 覆盖主要逻辑（同步、重复规则、解析、存储辅助函数）
- 使用确定性 fixture 的快速单元测试
- 大多数数据完整性不变量应首先在此强制保证

## 桌面端（`apps/desktop`）

- 组件与视图行为测试（Vitest + Testing Library）
- 重点覆盖交互密集的视图和同步编排包装层

## 原生移动端（`apps/ios-native`、`apps/android-native`）

- 共享核心产包测试（`bun run test:native-bundle`）与宿主契约类型检查（`bun run typecheck:native-host`）
- 原生 Android JVM 单元测试（`./gradlew :app:testDebugUnitTest`，位于 `apps/android-native/android`），在 CI 中构建并运行，另加 `apps/android-native/scripts/` 下的真机检查脚本
- 原生 iOS Swift 包测试（JavaScriptCore 与 SQLite）与模拟器编译。当向 `main` 的推送或拉取请求更改了 iOS 代码或共享核心时，CI 会在托管的 macOS 运行器上运行这两项：`native-platform-ci.yml` 编译应用，`ios-unit.yml` 运行 Swift 测试。在 Mac 上，`bash apps/ios-native/scripts/validate.sh` 会运行这两项
- 旧版 React Native（`apps/mobile`，冻结在 `1.3.x`）保留其单元测试，但 `bun run test` 和 CI 不再运行整套测试。请使用 `bun run --filter mobile test` 运行

## 云端（`apps/cloud`）

- API 端点测试
- 认证/速率限制/路径验证
- CRUD 与附件端点行为
- 覆盖重点是核心请求处理，而非穷尽并发部署场景

## MCP 服务器（`apps/mcp-server`）

- 查询层正确性（搜索、添加/更新/删除/恢复）
- 输入验证与事务行为
- 覆盖重点是工具行为与验证，而非完整端到端编辑器/LLM 工作流程

## 当前覆盖限制

- `packages/core` 的自动化覆盖最强，应继续作为防止数据完整性回归的第一道防线。
- 桌面端对关键视图有良好的组件覆盖，但并非每条交互路径都有端到端测试。
- CI 会构建两个原生应用，并运行 Android JVM 测试、iOS Swift 测试和核心产包测试。iOS UI 测试（XCUITest）不在 CI 中运行。无障碍、手势、就地升级和操作系统集成路径仍需真机检查。
- 云端和 MCP 服务器测试覆盖核心处理程序与验证路径，但尚未模拟所有生产并发或部署边界情况。

## 优先测试什么

新增或更改行为时，请按以下顺序安排测试：

1. 数据正确性与合并语义
2. 错误路径和重试/超时行为
3. 面向用户的交互路径
4. 对性能敏感的逻辑（搜索/同步/列表转换）

## 回归检查清单

合并前：

1. 为更改的行为新增或更新测试
2. 在本地运行受影响软件包的测试
3. 跨软件包更改应运行更广泛的工作区测试
4. 确认测试之间不存在快照/状态耦合

## 实用规则

1. 优先使用确定性时间戳/fixture，不要使用实时值。
2. 单元测试应避免网络依赖。
3. 每个测试只聚焦一种行为。
4. 在工作流程边界使用集成测试，而非覆盖每个分支。
5. 将不稳定测试视为错误，尽快修复根本原因。
6. 如果平台专属错误修复无法建立可靠自动化，请在 PR 中记录所需的手动验证步骤。

## 相关文档

- [开发者指南](/zh-Hans/developers/developer-guide)
- [架构](/zh-Hans/developers/architecture)
- [同步算法](/zh-Hans/data-sync/sync-algorithm)
- [数据与同步](/zh-Hans/data-sync/)
