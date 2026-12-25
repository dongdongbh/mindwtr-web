# Markdown 链接

Mindwtr 支持在笔记中使用内部 Markdown 链接交叉引用任务和项目。

## 支持的语法

请使用稳定的 Mindwtr ID，而不是纯文本标题：

```md
[[task:task-id|季度回顾]]
[[project:project-id|网站发布]]
```

- `task:` 链接通过 ID 指向任务。
- `project:` 链接通过 ID 指向项目。
- `|` 后的文字是编辑器和预览中显示的标签。

渲染时，Mindwtr 还会把这些标记规范化为普通 Markdown 链接：

```md
[季度回顾](mindwtr://task/task-id)
[网站发布](mindwtr://project/project-id)
```

## 复制任务链接或 ID

在移动端，从任意列表（包括 Focus）打开已有任务，点击任务详情顶部的 **…**，即可找到这两个复制选项。只读任务的详情中也可使用。

可在桌面或移动端的任务菜单中选择 **复制任务链接** 或 **复制任务 ID**。复制操作只读，不会保存编辑器中尚未提交的更改。打开应用的链接采用以下格式：

```text
mindwtr://open?task=task-id
```

从其他应用打开链接，即可在 Mindwtr 中定位这个确切的任务，即使 Mindwtr 原本未运行。当前资料库必须已经包含该任务。这是引用，不是公开分享链接：不会上传任务内容，也不会授予他人数据访问权限。**复制任务 ID** 提供纯标识符，供脚本或已授权的 API/MCP 连接使用。上面的内部 Markdown 引用仍使用另一种格式。

## 创建链接

编辑受支持的 Markdown 字段时，输入 `[[` 并开始搜索。

- 搜索会匹配任务和项目标题。
- 桌面端在光标附近显示浮动建议弹窗；下方空间不足时会翻到插入点上方。
- 移动端在键盘上方的底部面板中显示相同建议。
- 任务编辑器会排除当前编辑的任务，避免意外链接到自身。
- 插入的链接始终使用稳定的 `[[task:...|label]]` 或 `[[project:...|label]]` 标记。
- 行内代码和围栏代码块不会被改动。

## 可用位置

- 桌面端和移动端的任务描述
- 桌面端和移动端的项目备注
- 桌面端的只读预览、展开的任务详情，以及专注/列表中的“详情开启”渲染
- 移动端任务/项目编辑器内的预览渲染

## 不会执行的操作

- Markdown 链接只是导航引用。
- 它们不会创建依赖关系图、自动完成所链接的任务，也不会跨任务绑定检查清单状态。

## 导航行为

- 有效的任务链接会打开正确的 Mindwtr 视图并高亮该任务。
- 有效的项目链接会打开“项目”视图并选中该项目。
- 外部链接仍支持 `http`、`https`、`mailto`、`tel`、`upnote`、`obsidian`、`message` 和 `x-devonthink-item`。

## 已删除项目

如果所链接的任务或项目已删除：

- Mindwtr 会为标签显示删除线样式。
- 如果已删除项目仍以删除标记形式存在于本地数据中，桌面端会显示**恢复**操作。
- 如果删除标记也已消失，链接会保留为不可交互的已删除标签。

## 示例

```md
为 [[project:project-123|网站发布]] 准备发布说明

- [ ] 起草简介文案
- [ ] 检查 [[task:task-456|首页检查清单]]
```

## 相关文档

- [Obsidian 集成](/zh-Hans/power-users/obsidian)
- [核心 API](/zh-Hans/developers/core-api)

## UpNote 链接

你可以通过**添加链接**保存 UpNote 笔记链接，也可以在任务描述或项目笔记中使用明确的 Markdown 链接：

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr 仅在你点击链接时打开它。该设备需要安装 UpNote。如果无法打开，Mindwtr 会提供**复制链接**操作，让你继续使用原始地址。Mindwtr 保存链接；笔记及其同步由 UpNote 管理。

## 桌面快捷操作

从 v1.3.8 起，将鼠标悬停在桌面任务行上，或用键盘聚焦其操作按钮，即可找到**复制任务链接**。链条图标会复制现有的应用链接，不会打开或选中任务。任务菜单仍提供复制链接和原始 ID 两项操作。

## Obsidian 链接

从 v1.3.8 起，任务描述和项目笔记也支持显式的 Obsidian 链接。设备上需要安装 Obsidian；点击链接即可打开笔记。

```markdown
[Note](obsidian://open?vault=Obsidian%20Vault&file=Folder%2FNote)
```

## Apple Mail 和 DEVONthink 链接

从 v1.4.1 起，任务描述和项目笔记也可以打开指向 Apple Mail 邮件（`message://`）和 DEVONthink 条目（`x-devonthink-item://`）的链接。设备上需要有能打开该链接的应用；如果没有，Mindwtr 会提供**复制链接**。**添加链接**也接受这些链接。

```markdown
[Email](message://%3CMESSAGE_ID%3E)
[Document](x-devonthink-item://ITEM_ID)
```
