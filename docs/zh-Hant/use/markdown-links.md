# Markdown 連結

Mindwtr 支援內部 Markdown 連結，可在筆記中交互參照任務與專案。

## 支援的語法

請使用穩定的 Mindwtr ID，而不是純文字標題：

```md
[[task:task-id|Quarterly review]]
[[project:project-id|Website launch]]
```

- `task:` 連結以 ID 指向任務。
- `project:` 連結以 ID 指向專案。
- `|` 後的文字是編輯器與預覽中顯示的標籤。

呈現內容時，Mindwtr 也會將這些符記正規化為一般 Markdown 連結：

```md
[Quarterly review](mindwtr://task/task-id)
[Website launch](mindwtr://project/project-id)
```

## 複製任務連結或 ID

在行動端，從任意清單（包括 Focus）開啟既有任務，點擊任務詳情頂部的 **…**，即可找到這兩個複製選項。唯讀任務的詳情中也可使用。

可在桌面或行動端的任務選單中選擇 **複製任務連結** 或 **複製任務 ID**。複製操作唯讀，不會儲存編輯器中尚未提交的變更。開啟應用程式的連結採用以下格式：

```text
mindwtr://open?task=task-id
```

從其他應用程式開啟連結，即可在 Mindwtr 中定位這個確切的任務，即使 Mindwtr 原本未執行。目前資料庫必須已經包含該任務。這是參照，不是公開分享連結：不會上傳任務內容，也不會授予他人資料存取權限。**複製任務 ID** 提供純識別碼，供指令碼或已授權的 API/MCP 連線使用。上面的內部 Markdown 參照仍使用另一種格式。

## 建立連結

編輯支援的 Markdown 欄位時，輸入 `[[` 並開始搜尋。

- 搜尋會比對任務與專案標題。
- 桌面版會在游標附近顯示浮動建議；下方空間不足時會翻至插入點上方。
- 行動版會在鍵盤上方的底部面板顯示相同建議。
- 任務編輯器會排除目前正在編輯的任務，避免意外連回自身。
- 插入的連結一律使用穩定的 `[[task:...|label]]` 或 `[[project:...|label]]` 符記。
- 行內程式碼與程式碼圍欄不受影響。

## 適用位置

- 桌面版與行動版的任務描述
- 桌面版與行動版的專案筆記
- 桌面版唯讀預覽、展開的任務詳情，以及「專注／清單」中開啟「詳情」後的內容
- 行動版任務與專案編輯器內的預覽

## 不會執行的功能

- Markdown 連結只是導覽參照。
- 它不會建立相依關係圖、自動完成已連結任務，也不會讓不同任務的檢查清單狀態互相連動。

## 導覽行為

- 有效的任務連結會開啟 Mindwtr 中正確的檢視並標示該任務。
- 有效的專案連結會開啟「專案」檢視並選取該專案。
- 外部連結仍支援 `http`、`https`、`mailto`、`tel`、`upnote`、`obsidian`、`message` 與 `x-devonthink-item`。

## 已刪除項目

若連結指向的任務或專案已刪除：

- Mindwtr 會以刪除線顯示標籤。
- 若已刪除項目的刪除標記仍存在本機資料中，桌面版會顯示**還原**動作。
- 若刪除標記也已消失，連結會保留為無法互動的已刪除標籤。

## 範例

```md
Prepare launch notes for [[project:project-123|Website launch]]

- [ ] Draft intro copy
- [ ] Review [[task:task-456|homepage checklist]]
```

## 相關文件

- [Obsidian 整合](/zh-Hant/power-users/obsidian)
- [核心 API](/zh-Hant/developers/core-api)

## UpNote 連結

你可以透過**新增連結**儲存 UpNote 筆記連結，也可以在任務描述或專案筆記中使用明確的 Markdown 連結：

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr 僅在你點擊連結時開啟它。該裝置需要安裝 UpNote。如果無法開啟，Mindwtr 會提供**複製連結**操作，讓你繼續使用原始位址。Mindwtr 儲存連結；筆記及其同步由 UpNote 管理。

## 桌面快捷操作

從 v1.3.8 起，將滑鼠停留在桌面任務列上，或用鍵盤聚焦其操作按鈕，即可找到**複製任務連結**。鏈條圖示會複製現有的應用程式連結，不會開啟或選取任務。任務選單仍提供複製連結和原始 ID 兩項操作。

## Obsidian 連結

從 v1.3.8 起，任務描述和專案筆記也支援明確的 Obsidian 連結。裝置上需要安裝 Obsidian；點選連結即可開啟筆記。

```markdown
[Note](obsidian://open?vault=Obsidian%20Vault&file=Folder%2FNote)
```

## Apple Mail 與 DEVONthink 連結

從 v1.4.1 起，任務描述和專案筆記也可以開啟指向 Apple Mail 郵件（`message://`）和 DEVONthink 項目（`x-devonthink-item://`）的連結。裝置上需要有能開啟該連結的應用程式；如果沒有，Mindwtr 會提供**複製連結**。**新增連結**也接受這些連結。

```markdown
[Email](message://%3CMESSAGE_ID%3E)
[Document](x-devonthink-item://ITEM_ID)
```
