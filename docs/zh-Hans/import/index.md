# 从其他应用导入数据

本指南介绍如何把任务从其他任务管理器迁移到 Mindwtr，适用于完整迁移，而非临时快速记录。

## 导入之前

迁移正是丢下旧杂物的好机会。如果原应用中有几百项过期任务，可以考虑只迁移当前项目、活跃的下一步行动和仍可信的参考资料。

Mindwtr 可以从受支持的应用导入完整导出，但相比把所有旧任务复制进新系统，小而有意的迁移通常更符合 GTD。

## 可用导入器

对于导出格式足够结构化、能够安全映射的少量应用，Mindwtr 提供一等导入器：

- [从 TickTick 导入](/zh-Hans/import/ticktick) - TickTick 的 CSV 或 ZIP 备份
- [从 Todoist 导入](/zh-Hans/import/todoist) - CSV 导出或 ZIP 备份
- [从 DGT GTD 导入](/zh-Hans/import/dgt-gtd) - JSON 导出或 ZIP 备份
- [从 OmniFocus 导入](/zh-Hans/import/omnifocus) - CSV、JSON 或 ZIP 导出
- [从 Microsoft To Do 导入](/zh-Hans/import/microsoft-to-do)，使用 Windows 经典 Outlook 导出的任务 CSV
- [从 Apple 提醒事项导入](/zh-Hans/data-sync/#apple-提醒事项导入-ios) - 仅限 iOS，从所选提醒事项列表导入未完成事项，可手动导入或在每次打开应用时自动导入
- [从 Mindwtr CSV 导入](/zh-Hans/import/mindwtr-csv) - 一套有文档说明的 CSV 列格式，适用于所有没有专属导入器的应用

打开**设置 → 数据**，选择适合该文件的导入操作。Mindwtr 会在添加文件中的数据前显示预览。

如果旧应用在列表中，原生导入器是最佳路径。相比纯文本，它们能保留更多结构，并处理文件夹、清单、标签、日期、检查清单和重复规则等应用专属细节（前提是源导出提供这些内容）。

## 导入保真度概览

此前的导入器已于 2026 年 8 月 9 日根据 Mindwtr 提交 [e787c2e](https://github.com/dongdongbh/Mindwtr/commit/e787c2e8cbe1ac93330a55d89fe5edc677f0eefe) 的导入代码核对。导入测试数据涵盖 Todoist CSV 和 ZIP、TickTick 7.1 CSV 和 ZIP、DGT 第 3 版模式的 JSON 和 ZIP、OmniFocus CSV、UTF-16 CSV、JSON 和 ZIP，以及作为单个文件和压缩包内文件的 Mindwtr CSV。导出格式可能变化，请在确认前查看预览和对应应用指南。

| 来源 | 最佳输入 | Mindwtr 会保留 | 导入后检查 |
| --- | --- | --- | --- |
| [TickTick](/zh-Hans/import/ticktick) | CSV 或 ZIP 备份 | 文件夹转为领域、清单转为项目，以及标签、优先级、日期、检查清单、完成状态和受支持的重复规则 | 附件、显示细节、警告，以及父子任务映射 |
| [Todoist](/zh-Hans/import/todoist) | CSV 或 ZIP 备份 | 项目、分区、活跃任务、描述和评论、优先级、截止日期、标签，以及转为检查项的子任务 | 重复规则会连同原文只导入一次；还应检查跳过或损坏的行 |
| [DGT GTD](/zh-Hans/import/dgt-gtd) | JSON 或 ZIP 备份 | 文件夹转为领域，以及项目、情境、标签、检查清单、优先级、截止日期、完成状态和受支持的重复规则 | 不受支持的重复规则和被跳过的压缩包条目 |
| [OmniFocus](/zh-Hans/import/omnifocus) | Omni Automation JSON 或 ZIP 保真度最佳；也支持 CSV | 文件夹转为领域，以及项目、标签、情境、笔记、日期、完成状态、简单嵌套和受支持的重复规则 | 深层嵌套、计划日期和时长文本、原样保留为备注的重复规则，以及 CSV 特有的损失 |
| [Microsoft To Do](/zh-Hans/import/microsoft-to-do) | Windows 经典 Outlook 的任务 CSV | 以文件名命名的项目中的任务、备注、转为标签的类别、优先级、状态和日期 | 跳过的日期和导出文件夹之外的列表中的任务 |
| [Apple 提醒事项](/zh-Hans/data-sync/#apple-提醒事项导入-ios) | iOS 上选定的列表 | 未完成提醒事项的标题和备注 | 日期和其他字段、跳过的条目，以及是否删除来源的选项 |
| [Mindwtr CSV](/zh-Hans/import/mindwtr-csv) | 使用文档所列列名的 CSV 文件，或包含多个 CSV 的 ZIP | 领域、项目、分区、状态、情境、标签、负责人、优先级、精力、开始日期、截止日期、复查日期、完成时间、检查清单、地点、手动排序和受支持的重复规则 | Mindwtr 无法表达并连同所在行提示的重复规则、无法解析的日期、重复的 ID，以及因没有标题而跳过的行 |

## 验证或回退

1. 保留原始导出，并在导入前新建一份 [Mindwtr 备份](/zh-Hans/data-sync/backup-restore)。
2. 检查预览中的数量和警告。如果项目或任务总数不对，请取消导入。
3. 导入后，将一个项目和几项有代表性的任务与来源进行比较。检查标题、项目或状态、日期、标签或情境、笔记、检查清单和重复规则。
4. 如果映射不正确，请在结果提示中点按**撤销导入**，或稍后从**设置 → 同步 → 恢复快照**恢复（在 v1.4.0 及更高版本的 iPhone 和 iPad 上为**设置 → 数据 → 备份 → 恢复快照**），调整源导出后重试。部分导入器重复导入同一个文件时可能产生重复任务。

## 其他迁移方式

如果应用不在列表中，请使用以下备用路径。它们有意比原生导入器简单，适用于能够导出纯文本、CSV 或 JSON 的众多其他应用。

### 复制与粘贴

最快的备用方式是复制任务列表，再粘贴到快速添加/快速记录中。

Mindwtr 根据空行判断整段文字是一项任务还是一批任务：

- 只要粘贴内容包含空行，Mindwtr 就会将整段内容保留为一项任务，并把所有非空行合并为一个标题。
- 如果没有空行，每个非空行会分别创建为一项任务。

从 v1.4.1 起，“创建 N 个任务？”的询问还提供**创建为一个任务**。它会把粘贴的内容保留为一项任务：第一行作为标题，这一行上的快速添加语法照常生效；其余各行连同换行一起成为描述。如果文本包含 `/note:`，它前面的文字作为标题，后面的全部内容（跨所有行）成为描述。已经输入的文字也算在内，所以你可以先输入 `会议记录 /note:`，再粘贴记录内容。

桌面端：

1. 打开快速添加。
2. 将多行文字粘贴到任务字段。
3. 如果 Mindwtr 检测到多项任务，请确认**创建任务**。

移动端：

1. 打开快速记录。
2. 将多行文字粘贴到任务字段。
3. 点按保存；如果 Mindwtr 检测到多项任务，再确认批量创建。

批量创建时，每行都会按 Mindwtr 的快速添加语法解析，因此可以在行内包含元数据：

```text
Email Bob about Q3 report +Work @computer #followup /due:friday
Book dentist appointment @phone
Outline conference talk +Speaking #ideas /note:Draft the rough structure first
```

这种方式不会重建深层层级或重复规则，但通常最适合只迁移仍然重要的任务。

### 纯文本

如果旧应用能导出 `.txt` 文件，请从记录界面使用 Mindwtr 的文本导入。

桌面端：

1. 打开快速添加。
2. 点击**导入 .txt**。
3. 选择纯文本文件。
4. 确认批量创建提示。

移动端：

1. 打开快速记录。
2. 点按**更多**。
3. 点按**导入 .txt**。
4. 选择纯文本文件。
5. 确认批量创建提示。

每行只放一项任务。如果希望 Mindwtr 在导入时设置元数据，请在同一行加入快速添加标记：

```text
Pay water bill +Home /due:2026-07-01
Renew passport +Personal @errands #admin
Send slides to Ana +Work /note:Use the final deck from the shared folder
```

Mindwtr 使用 `/note:` 等明确的快速添加命令，而不是隐藏的制表符备注格式。这样导入前仍可直接阅读文本文件，并与正常记录共用同一个解析器。

### CSV 转快速添加文本脚本

对于能导出 CSV、但没有原生 Mindwtr 导入器的应用，可以先把 CSV 转换为纯文本快速添加文件，再导入该 `.txt` 文件。

Mindwtr 提供一个不含依赖的小型辅助脚本：

```bash
node scripts/migration/csv-to-quickadd-text.mjs export.csv \
  --output mindwtr-import.txt \
  --title "Title" \
  --project "Project" \
  --tags "Tags" \
  --contexts "Contexts" \
  --due "Due" \
  --note "Note"
```

脚本为每个 CSV 行写出一行快速添加文字，可以映射：

- 标题列到任务标题
- 项目/清单列到 `+Project`
- 以逗号或分号分隔的标签到 `#tag`
- 以逗号或分号分隔的情境到 `@context`
- 截止日期列到 `/due:...`
- 备注列到 `/note:...`

如果 CSV 使用其他列名，请通过上述选项传入。例如：

```bash
node scripts/migration/csv-to-quickadd-text.mjs tasks.csv \
  --output mindwtr-import.txt \
  --title "Task" \
  --project "List" \
  --tags "Categories" \
  --due "Due Date" \
  --note "Notes"
```

该脚本只是起点，并非受支持的应用专属导入器。除非自行改造，否则不会保留嵌套任务、附件、重复规则或应用专属字段。原生的 [Mindwtr CSV 导入](/zh-Hans/import/mindwtr-csv)如今已能覆盖当初编写该脚本的大部分场景，并且能保留快速添加文本无法表达的分区、状态、检查清单和领域，因此只有在确实需要它输出的快速添加文本时才使用该脚本。

### CLI、本地 API 与 MCP

技术用户可以针对 Mindwtr 的自动化接口自行编写导入器：

- [本地 API](/zh-Hans/power-users/local-api)
- [MCP 服务器](/zh-Hans/power-users/mcp)
- 在仓库检出中运行 `bun run mindwtr:cli -- --help`

如果旧应用导出结构化 JSON 或 CSV，而你需要比纯文本更强的控制，请使用这条路径。这些工具都通过 Mindwtr 的正常数据模型工作，但自定义迁移脚本需自行维护。

### AI 辅助迁移(MCP)

如果你已经在使用 AI 代理(Claude Desktop、Claude Code、Codex、Gemini CLI),那么 [MCP 服务器](/zh-Hans/power-users/mcp)就是最灵活的导入器。把代理连接到 Mindwtr,将旧应用的数据以任意形式交给它(CSV、JSON 导出,甚至应用原始的 SQLite 数据库文件),再描述你想要的迁移方式:

```text
这是我旧应用的 SQLite 数据库。请读取其中的项目和任务,并在 Mindwtr 中
重建:列表作为项目,保留截止日期和备注,跳过已完成的任务。
```

代理会自行识别源格式,把字段映射到 Mindwtr 的数据模型,并通过与普通捕获相同的工具创建领域、项目和任务。不需要转换脚本,也不需要重命名列:即使应用没有导入器、也没有规范的导出,这条路径同样适用。

三点实用提示:

- 先做好[备份](/zh-Hans/data-sync/backup-restore)。MCP 写入遵循 Mindwtr 的正常数据模型,但这条路径没有导入预览,也没有一键撤销;恢复需要还原快照。
- 先迁移一个小项目并检查结果,再交出完整数据库。
- 导出内容会经过你所使用的 AI 模型;在提交私人任务之前,请确认你能接受服务商的数据政策。

## 如果应用不在列表中

请按以下顺序尝试：

1. 检查应用能否导出为 Mindwtr 已经支持的格式。
2. 导出 CSV，把列名改成 [Mindwtr CSV](/zh-Hans/import/mindwtr-csv) 所用的名称，然后以原生方式导入。这是保真度最高的备选方案。
3. 对仍需保留的活跃任务尝试复制/粘贴或纯文本。
4. 如果你想得到可在导入前手工修改的快速添加文本，使用 CSV 辅助脚本。
5. 如果需要自定义结构化迁移，使用本地 API、CLI 或 MCP。

如果希望为特定应用增加原生导入器，请提交 GitHub Discussion 或 issue，并附上：

- 应用名称
- 它提供的导出格式
- 一份经过脱敏的小型导出示例
- 最需要保留的字段

原生导入器会根据需求量，以及源格式能否清晰映射到 Mindwtr 的 GTD 模型来确定优先级。
