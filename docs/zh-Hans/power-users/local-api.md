# 本地 API 服务器

Mindwtr 提供可选的本地 REST API 服务器，用于脚本和集成。在桌面端，它运行于应用二进制文件内部，并使用与应用相同的本地存储路径。仓库还包含一个 Bun 辅助程序，可用于开发和高级脚本编写。

---

## 桌面端开关

桌面端构建无需运行源代码即可启动本地 REST API：

- 打开**设置 -> 高级**。
- 启用**本地 API 服务器**。
- 保留默认端口 `3456`，或选择其他 localhost 端口。
- 从同一张设置卡片中复制生成的 bearer token。

应用仅绑定至 `127.0.0.1`，并要求每个请求都包含 `Authorization: Bearer <token>`。移动端二进制文件不公开本地 REST API 接口。

### 开发辅助程序

当你希望在桌面端应用之外运行 API，或令其指向明确指定的文件时，仍可使用仓库中的辅助程序。

---

## 快速开始

从桌面端应用启动：

```text
Settings -> Advanced -> Enable local API server
```

默认 URL：

```text
http://127.0.0.1:3456
```

从仓库根目录使用 Bun 启动：

```bash
bun install
MINDWTR_API_TOKEN=replace-with-a-strong-token bun run mindwtr:api -- --port 4317 --host 127.0.0.1
```

### 选项

| 选项            | 默认值       | 说明                       |
| --------------- | ------------ | -------------------------- |
| `--port <n>`    | `4317`       | 服务器端口                 |
| `--host <host>` | `127.0.0.1`  | 绑定地址                   |
| `--data <path>` | 平台默认值   | 覆盖 data.json 的位置      |
| `--db <path>`   | 平台默认值   | 覆盖 mindwtr.db 的位置     |
| `--dangerously-disable-auth` | 关闭 | 完全不使用令牌运行——不安全，即便只监听回环地址对浏览器也不安全 |

### 环境变量

| 变量                | 说明                                                   |
| ------------------- | ------------------------------------------------------ |
| `MINDWTR_DATA`      | 覆盖 data.json 的位置（如果省略 `--data`）             |
| `MINDWTR_DB_PATH`   | 覆盖 mindwtr.db 的位置（如果省略 `--db`）              |
| `MINDWTR_API_TOKEN` | **必需。** 辅助程序对每个请求都要求的 bearer token；未设置时将拒绝启动，除非传入 `--dangerously-disable-auth` |
| `MINDWTR_API_CORS_ORIGIN` | 可选。允许调用该 API 的一个精确 http(s) 来源；未设置时不发送 CORS 响应头 |

默认情况下，API 会使用 Mindwtr 的平台路径解析 `data.json` 和 `mindwtr.db`（在 Linux 上优先使用 XDG 数据路径）。

---

## 认证

桌面端本地 API 请求始终需要**设置 -> 高级**中显示的 bearer token：

```
Authorization: Bearer <token>
```

Bun 辅助程序同样要求令牌：未设置 `MINDWTR_API_TOKEN` 时会立即退出，除非你显式传入 `--dangerously-disable-auth`（仅用于隔离环境下的兼容性测试）。

---

## 端点 {#endpoints}

| 方法     | 端点                  | 说明                          |
| -------- | --------------------- | ----------------------------- |
| `GET`    | `/health`             | 健康检查 → `{ ok: true }`     |
| `GET`    | `/tasks`              | 列出任务                      |
| `GET`    | `/tasks?status=next`  | 按状态筛选                    |
| `GET`    | `/tasks?query=@work`  | 搜索任务                      |
| `GET`    | `/tasks?isFocusedToday=true` | 桌面端：筛选加星任务，包括排队的未来开始任务 |
| `GET`    | `/tasks?all=1`        | 包含已完成/已归档任务         |
| `GET`    | `/tasks?deleted=1`    | 包含软删除任务                |
| `POST`   | `/tasks`              | 创建任务                      |
| `GET`    | `/tasks/:id`          | 获取单个任务                  |
| `PATCH`  | `/tasks/:id`          | 更新任务                      |
| `DELETE` | `/tasks/:id`          | 软删除任务                    |
| `POST`   | `/tasks/:id/complete` | 标记为已完成                  |
| `POST`   | `/tasks/:id/archive`  | 标记为已归档                  |
| `POST`   | `/tasks/:id/restore`  | 恢复软删除任务                |
| `POST` | `/tasks/:id/reopen` | 桌面端：重新打开普通的已结束任务 |
| `GET`    | `/projects`           | 列出项目                      |
| `POST` | `/projects` | 桌面端：创建项目 |
| `GET` | `/projects/:id` | 桌面端：获取单个项目 |
| `PATCH` | `/projects/:id` | 桌面端：更新项目 |
| `DELETE` | `/projects/:id` | 桌面端：软删除项目 |
| `POST` | `/projects/:id/restore` | 桌面端：恢复项目 |
| `GET`    | `/areas`              | 列出领域                      |
| `POST` | `/areas` | 桌面端：查找、创建或恢复领域 |
| `GET` | `/areas/:id` | 桌面端：获取单个领域 |
| `PATCH` | `/areas/:id` | 桌面端：更新领域 |
| `GET`    | `/v1/areas`           | 领域端点的兼容别名            |
| `GET` | `/sections` | 列出分区，可加 `?projectId=`；桌面版支持 |
| `GET` | `/people` | 桌面端：列出受管理的人员 |
| `POST` | `/sections` | 创建分区 |
| `GET`    | `/sections/:id`       | 辅助程序：获取单个分区        |
| `PATCH` | `/sections/:id` | 桌面端：重命名分区；辅助程序：更新分区 |
| `DELETE` | `/sections/:id`       | 辅助程序：删除分区            |
| `GET`    | `/search?query=...`   | 搜索任务和项目                |

**桌面端重复任务的完成操作。** 桌面 API 识别 `daily`、`weekly`、`monthly` 和 `yearly` 基础规则，以及 `strict`（固定计划）或 `fluid`（完成后计算）策略。完成使用这些规则的活动任务时，如果 `relativeStartOffset` 非 null、`byDay` 或 `byMonthDay` 非空，或存在非空的 `rrule` 字符串（包括 `FREQ=DAILY`），则返回 `409` / `recurrence_requires_app`。达到重复次数上限也不会绕过这些限制。

当 API 无法安全计算后续日期时，也会返回 `409` / `recurrence_requires_app`：重复次数或锚点日不是整数、日期无法读取，或夏令时调整跳过或重复了该本地时间。带有开始日期的逾期任务会像在应用中一样完成并执行补算。拒绝操作时，任务及其后续任务均保持不变；请在应用中完成该次任务。

操作获准后，如果 count 或 until 已使系列结束，则不会创建后续任务。再次完成已经完成的任务不会产生变化；将已归档任务改为已完成属于更正，不会创建后续任务。归档操作从不创建后续任务。无法识别的已存储重复规则不会生成后续任务。

标注**桌面端**的行只存在于桌面应用的本地 API。标注**辅助程序**的行只存在于 Bun 辅助程序，它同时也在 `/v1/` 前缀下响应这些请求（`/v1/sections`）。

桌面端本地 API 接受 `isFocusedToday=true`/`1` 和 `isFocusedToday=false`/`0`。`true` 或 `1` 返回加星任务，包括排队等待进入专注的未来开始任务；`false` 或 `0` 返回未标记的任务，包括没有该字段的旧记录。省略该参数时，API 不按此字段筛选。其他值会返回 `400`。

这里的 `query` 是纯文本匹配：该值会转为小写，并作为子串与任务的标题、描述、状态、标签、上下文、项目与领域 ID 以及支持备注进行比较。它不是操作符语言。`status:`、`context:`、`tag:`、`due:<=7d`、引号短语和 `-取反` 属于应用内的搜索框、CLI 的 `--query` 以及 MCP 服务器的任务列表；在这里发送时会按字面字符匹配，通常什么也返回不了。

### 响应结构

**任务（部分字段）**
```json
{
  "id": "uuid",
  "title": "Task title",
  "status": "inbox",
  "projectId": "uuid",
  "dueDate": "2026-01-25T12:00:00.000Z",
  "tags": ["#work"],
  "contexts": ["@email"],
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**项目（部分字段）**
```json
{
  "id": "uuid",
  "title": "Project name",
  "status": "active",
  "color": "#94a3b8",
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**领域**
```json
{
  "id": "uuid",
  "name": "Area name",
  "color": "#94a3b8",
  "icon": "briefcase",
  "order": 0,
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z"
}
```

### 创建任务的请求体

```json
{
  "input": "Call Alice",
  "title": "Alternative title",
  "props": {
    "status": "next",
    "contexts": ["@phone"],
    "tags": ["#errands"]
  }
}
```

桌面端会在存在 `title` 时使用它，否则使用 `input`，并应用明确指定的 `props`。Bun 辅助程序还会对 `input` 运行 `parseQuickAdd`。

### 桌面端安全任务写入（v1.3.8） {#safe-writes}

桌面端内置 API 支持下述安全写入控制。更新后的 Bun 辅助程序也支持任务列表版本、条件式 PATCH/complete/archive、可安全重试的创建以及未变更 PATCH 检测。这些保证不扩展到 CLI 或 Cloud API。

**Bun 辅助程序。** 每个不透明版本标记都必须从接收写入的同一服务器和工作区获取；桌面端与辅助程序的标记不能互换。辅助程序采用此处相同的响应结构、受保护的 `/v1/tasks` 创建/PATCH 路由和 `/v2/tasks/:id/complete` 或 `/archive` 路由、冲突代码，以及七天/10,000 条有效回执限制。回执是独立的本地 SQLite 记录，不进入 JSON 镜像或设备同步。经过验证的健康检查增加 `implementation: "bun-helper"`、`apiVersion: 2` 和四项写入/版本能力；不声明 `conditionalTaskListGet` 或 `referenceLists`。旧服务器可能仅返回 `{ "ok": true }`，这不能证明支持上述能力。

**条件式更新。** 读取单个任务会返回 `{ "task": { ... }, "version": "sha256-..." }`，其中 `ETag` 响应头包含带引号的版本值。创建和 PATCH 响应也会返回版本。请将其视为不透明值；仅凭任务的数字 `rev` 不能用作验证标识。

更新时，在 `If-Match` 中发送你实际查看过的版本：

```bash
curl -s -X PATCH "http://127.0.0.1:3456/v1/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'If-Match: "<version-from-read>"' \
  -d '{"description":"Revised description"}'
```

如果任务已发生变化，服务器会返回 `412` 和 `code: "task_version_conflict"`，且不会应用补丁。请重新读取任务并协调这些变化，然后再尝试更新。省略 `If-Match` 会保留无条件写入行为。此头支持以逗号分隔的实体标签列表；弱标签永远无法满足强比较。`If-Match: *` 只检查任务是否存在，因此无法防止覆盖对现有任务的编辑。

`GET /tasks` 还会返回与任务列表同级的 `versions` 映射，以任务 ID 为键：`{ "tasks": [ ... ], "versions": { "task-id": "sha256-..." } }`。每个令牌与单独读取同一任务时的令牌一致，任务对象本身不变。准备编辑时，请使用你已查看的列表快照中的令牌。

**有条件地完成和归档。** 桌面版在 `POST /tasks/:id/complete` 和 `/archive` 上接受 `If-Match`。过期请求会返回 `412` / `task_version_conflict`，不会修改任务或生成下一次重复任务。成功响应包含同级的 `version` 和强 `ETag`。现有的重复规则限制仍然适用。

当桌面版本未知时，要确保此保护生效，请使用 `POST /v2/tasks/:id/complete` 或 `/v2/tasks/:id/archive`；这些路由要求提供有效的 `If-Match`。旧桌面版本会返回 `404`。收到该响应后，绝不要回退到无保护的操作。现有的 `/v1/tasks/:id/complete` 别名并不足够：桌面版 1.3.8 接受该路由，但不检查 `If-Match`。

**能力检测。** 桌面版中，经过身份验证的 `GET /health` 会返回 `apiVersion: 2` 和 `capabilities: { "taskListVersions": true, "conditionalTaskPatch": true, "idempotentTaskCreate": true, "conditionalTaskActions": true, "conditionalTaskListGet": true, "referenceLists": true, "ordinaryTaskReopen": true, "sectionCreate": true, "sectionRename": true, "areaCreate": true }`。这描述桌面 API 的接口约定，而不是应用的发布版本。旧服务器可能只返回 `{ "ok": true }`；不要据此推断写入保护可用。

**可安全重试的创建。** 创建任务时提供 `Idempotency-Key`：

```bash
curl -s -X POST 'http://127.0.0.1:3456/v1/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: capture-2026-11-04-001' \
  -d '{"title":"Call Alice","props":{"status":"next"}}'
```

每次有意创建新任务时都使用一个新键。如果响应丢失，请使用相同的键和相同的 JSON 载荷重试。对象字段顺序不影响匹配，但值或数组顺序的变化会影响匹配。服务器会返回原始创建结果，而不会再创建一个任务。将同一个键用于不同载荷时，会返回 `409` 和 `code: "idempotency_conflict"`。

键必须包含 1–128 个可见 ASCII 字符。回执在应用重启后仍会保留，并按工作区和 API 凭据划定作用域。轮换令牌或切换工作区会启用不同的作用域。回执的有效期为七天，每个工作区最多可有 10,000 条未过期回执；达到此上限后，新的带键创建请求会收到 `409` / `idempotency_capacity` 错误，而不是丢弃有效回执。过期后，重试可能创建新任务。这不是无限期的“恰好一次”保证。

回执在本地保存原始创建响应。它们会在七天后过期；过期记录会在后续成功的带键创建事务中删除。重放会返回原始响应，即使任务此后已被编辑、删除或彻底清除。它绝不会恢复旧任务或覆盖这些后续变化；请重新读取任务以查看其当前状态。

常规 `/tasks` 路由也接受这些请求头。创建任务的 `/v1/tasks` 别名和 PATCH 更新的 `/v1/tasks/:id` 别名让客户端可以要求使用此较新的桌面端实现：较旧的桌面版本会返回 `404`，而不会静默忽略请求头。收到此响应后，请勿回退为不受保护的写入。

**未发生变化的更新。** 如果有效 PATCH 经规范化后的最终状态未发生变化，则会成功返回，而不会重写任务或递增 `rev`、`revBy` 或 `updatedAt`。如果规范化确实修复或更改了字段，仍会视为一次编辑。

**条件式任务列表。** `GET /tasks` 和 `/v1/tasks` 返回以 `task-list-sha256-` 开头的强 `ETag`，以及 `Cache-Control: private, no-cache`。对相同查询，将带引号的标记放入 `If-None-Match`。结果未变时返回无响应体的 `304`；否则返回完整列表和新标记。支持弱标记、标记列表和 `*`。仍需身份验证；无效请求头或筛选条件返回 `400`。

标记涵盖实际筛选条件和完整响应快照，包括任务版本。使用 `?all=1&deleted=1` 可包含仍保留的删除标记。这减少传输量，但仍以 O(n) 读取快照并计算哈希；它不是增量变更流或 REST 分页。集合标记不能用作任务写入版本。

**引用列表。** `GET /sections` 返回 `{ "sections": [ ... ] }`，可按精确的 `projectId` 筛选；`GET /people` 返回 `{ "people": [ ... ] }`。两者默认排除已删除记录，传入 `deleted=1` 可包含它们；支持 `/v1/` 别名，在禁用写入时仍可使用。记录保留原有字段，不按父项目状态筛选。

**桌面端分区写入（1.4.0 及更高版本）。** 启用写入后，向 `POST /sections` 发送 `{"projectId":"p1","title":"计划"}`，或向 `PATCH /sections/:id` 发送 `{"title":"调研"}`。两者均返回 `{"section": ...}`。同一项目内比较名称时忽略首尾空白及大小写。重复创建会返回相同 ID，并标记 `existing: true`。若另一分区已使用目标名称，则返回 `409 section_name_conflict`，任务归属保持不变。通过已认证的 `/health` 响应查看 `sectionCreate` 和 `sectionRename`。

**重新打开任务。** `POST /tasks/:id/reopen` 接受可选请求体 `{ "status": "next" }`。目标状态默认为 `next`，也支持 `inbox`、`waiting` 和 `someday`。它会重新打开处于 `done` 或 `archived` 状态的普通任务，包括已取消任务，并保留任务的标识和内容。它会清除该任务的完成、取消和归档标记，并像普通状态变更一样重置看板排序。它不会恢复回收站内容，也不会恢复缺失或已删除的容器。

如有需要，重新打开任务会在同一事务中重新激活已归档的父项目，并恢复由该次归档删除且符合恢复条件的分区。其他已结束任务仍保持结束状态；它们与项目归档相关的标记会被移除。独立删除的分区或归档后又被修改的分区不会恢复。处于终态且带有重复元数据的任务会返回 `409` / `recurrence_requires_app`，不会修改其后续任务；此端点不是重复系列的撤销操作。

可使用 `If-Match` 防止并发编辑覆盖。成功时返回 `{ "task": { ... }, "version": "sha256-..." }` 和 ETag。重复请求同一个活动状态不会产生变化，但请求其他活动状态会发生冲突；普通分类调整请使用 PATCH。即使重试的是同一状态，版本过期仍会返回 `412`。旧服务器返回 `404`；切勿改用 PATCH 来重新打开任务。

**创建领域。** `POST /areas` 接受 `{ "name": "Work", "props": { "color": "#3b82f6", "icon": "Briefcase" } }`，其中 `props` 可省略。成功时返回 `200` 和 `{ "area": { ... } }`。名称会去除首尾空白，比较时不区分大小写。如果匹配到未删除的领域，会原样返回，并仅在响应中附加 `existing: true`，忽略传入的颜色和图标。否则，会使用原 ID 恢复匹配的已删除领域，或创建新领域。

恢复操作遵循应用现有规则：仅恢复由同一次旧版级联删除的子项；独立删除的子项仍保持删除状态，已解除关联的任务和项目不会被重新分配。请求的元数据更改会保留项目的自定义颜色设置。所有受影响的行会一并提交。

### 桌面端项目写入

桌面应用内置 API 支持创建、获取、更新、软删除和恢复项目。创建项目时必须提供 `title`；`areaId`、`color`、`status`、`isSequential` 和 `order` 为可选字段。更新时可使用相同的可编辑字段。创建、获取、更新和恢复都以 `{ "project": { ... } }` 返回已保存的项目；删除返回 `{ "ok": true }`。

创建选项放在 `props` 中，例如 `{ "title": "Plan the move", "props": { "isSequential": true } }`；PATCH 字段直接放在请求体中。`sequentialScope` 支持 `project` 或 `section`，项目 `status` 支持 `active`、`someday`、`waiting` 或 `archived`。将 `areaId` 设为 `null` 可移除领域。项目归档和重新激活遵循应用中对子任务和分区的处理规则。对于 PATCH，项目不存在时返回 `404`，已删除或已永久删除时返回 `409`。

`GET /projects/:id` 也会返回仍存储的软删除项目，便于脚本在恢复前检查。`DELETE /projects/:id` 会软删除项目及其活动分区，并解除活动任务的项目关联，而不会删除任务或更改任务状态。`POST /projects/:id/restore` 会恢复项目以及由同一次旧版级联删除的子项，但不会重新关联当前删除操作已解除关联的任务。重复删除或恢复是安全的，不会改变当前状态。对已永久删除项目执行生命周期变更会返回 `409`。

**创建顺序项目:**

```bash
curl -s -X POST "http://127.0.0.1:3456/projects" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Plan the move","props":{"isSequential":true}}' | jq .
```

**将现有项目改为并行:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/projects/$PROJECT_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"isSequential":false}' | jq .
```

### 在桌面端编辑领域

`GET /areas/:id` 和 `PATCH /areas/:id` 返回 `{ "area": { ... } }`。未知或已删除的领域均返回 `404`。这些端点属于桌面应用内置 API，不属于 Bun 辅助服务。

PATCH 接受仅包含 `name`、`color`、`icon` 和 `order` 的非空对象。`name` 必须是非空白字符串，首尾空白会被移除。`color` 和 `icon` 接受字符串，也可设为 `null` 以清除字段。`order` 必须是有限数值，允许小数和负数。未知字段、无效类型、空白名称及空对象均返回 `400`。

移除首尾空白并忽略大小写后，若名称与另一个未删除领域相同，则返回 `409`，不作任何更改。API 不会隐式合并领域。重命名和颜色更改会保留应用对关联项目元数据的处理行为，并一并保存。清除领域颜色也会将关联项目重置为默认颜色（`#94a3b8`）。设置 `order` 只更新此领域的数值排序位置，并非批量重排操作。不包含领域创建和删除。

```bash
curl -s -X PATCH "http://127.0.0.1:3456/areas/$AREA_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Work","color":"#94a3b8","order":2}' | jq .
```

### 桌面端任务分类

使用带有 `status` 的 `PATCH /tasks/:id`，可将活动任务在 `inbox`、`next`、`waiting`、`someday` 和 `reference` 之间移动。完成、归档和恢复仍使用对应的 `/complete`、`/archive` 和 `/restore` 操作。PATCH 不接受终结状态。

PATCH 无法重新打开已完成或已归档的任务（返回 `409`）；请先在应用中重新打开。已删除任务需先通过 `/restore` 恢复，再进行分类。已永久删除的任务无法分类。

设置 `relativeStartOffset`，或在已有该偏移的任务上更改 `dueDate`，会让 API 根据截止日期计算开始时间。如果 API 无法读取该截止日期（例如 `2026-12-25 09:00` 或 `soon`），则会返回带有 `error` 文本且不含 `code` 的 `409`。任务保持不变。请在应用中设置开始时间，或发送 `2026-12-25` 或 `2026-12-25T09:00` 这类截止日期。按分钟或小时计的偏移需要带时间的截止日期；如果只有日期，API 会清除该偏移。

将已归档项目中的任务改为 `inbox`、`next`、`waiting` 或 `someday` 会返回 `409`。请先通过 `PATCH /projects/:id` 和 `{"status":"active"}` 重新激活项目，或在同一次任务 PATCH 中将任务移出该项目。

**将收集箱任务移至下一步行动:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"status":"next"}' | jq .
```

---

## 示例

**列出下一步行动：**

```bash
curl -s 'http://127.0.0.1:3456/tasks?status=next' \
  -H 'Authorization: Bearer <token>' | jq .
```

**使用明确指定的 props 创建任务：**

```bash
curl -s -X POST 'http://127.0.0.1:3456/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Call Alice","props":{"status":"next","contexts":["@phone"],"tags":["#errands"]}}' | jq .
```

**完成任务：**

```bash
curl -s -X POST "http://127.0.0.1:3456/tasks/$TASK_ID/complete" \
  -H 'Authorization: Bearer <token>' | jq .
```

---

## CLI 工具

还可以使用一个更简单的命令行界面：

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

### CLI 参考

| 命令         | 示例                                              | 说明                              |
| ------------ | ------------------------------------------------- | --------------------------------- |
| `add`        | `mindwtr:cli -- add "Call mom @phone"`           | 使用快速添加解析                  |
| `list`       | `mindwtr:cli -- list --status next`               | 支持 `--all`、`--deleted`、`--query` |
| `get`        | `mindwtr:cli -- get <taskId>`                     | 输出完整任务 JSON                 |
| `update`     | `mindwtr:cli -- update <taskId> '{"status":"next"}'` | 应用 JSON patch               |
| `search`     | `mindwtr:cli -- search "@work due:<=7d"`         | 搜索任务/项目                     |
| `complete`   | `mindwtr:cli -- complete <taskId>`                | 将任务标记为已完成                |
| `archive`    | `mindwtr:cli -- archive <taskId>`                 | 将任务标记为已归档                |
| `delete`     | `mindwtr:cli -- delete <taskId>`                  | 软删除任务                        |
| `restore`    | `mindwtr:cli -- restore <taskId>`                 | 恢复已删除任务                    |
| `projects`   | `mindwtr:cli -- projects`                         | 列出现存项目                      |

---

## 安全说明

- 服务器适合在 `127.0.0.1`（localhost）上运行。除非你了解相关风险，否则不要将其公开。
- 桌面端 API 访问需要“设置”中生成的 bearer token。请妥善保管该令牌。
- 如果需要远程访问 Bun 辅助程序，请设置 `MINDWTR_API_TOKEN`，并将服务器置于经过认证的反向代理之后。

---

## 另请参阅

- [开发者指南](/zh-Hans/developers/developer-guide)
- [Cloud API](/zh-Hans/developers/cloud-api)
