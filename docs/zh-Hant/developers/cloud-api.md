# 雲端 API

Mindwtr Cloud 提供一套精簡的 bearer token API，用於同步、任務自動化與附件傳輸。它是為自行託管部署而設計，並使用與自行託管雲端後端相同的 token 命名空間。

![存取 Mindwtr 資料的兩條通道：AI 助理呼叫 MCP 伺服器，由它執行共用的 core 套件；應用程式則帶著 bearer token 存取自行託管的雲端伺服器，雲端伺服器提供同步文件、記錄端點、附件和行事曆訂閱。只有健康檢查不需要 token。](/assets/diagrams/api-surface.svg)

[開啟互動式圖表](/assets/diagrams/api-surface.html){target="_self"}

## 驗證身分

每個 `/v1/*` 請求都要傳送 bearer token：

```http
Authorization: Bearer <token>
```

正式環境請使用 `MINDWTR_CLOUD_AUTH_TOKENS` 或 `MINDWTR_CLOUD_AUTH_TOKENS_FILE`。`MINDWTR_CLOUD_ALLOW_ANY_TOKEN=true` 僅適用於受控的自動化流程，並透過 `MINDWTR_CLOUD_ANY_TOKEN_MAX_NAMESPACES` 限制新命名空間數量。

多個 token 可以開啟同一個帳戶。把允許清單中的項目寫成 `TOKEN@ACCOUNTKEY`，其中 `ACCOUNTKEY` 是該帳戶第一個 token 的 sha256。同一帳戶的所有 token 看到相同的資料，並擁有完整權限。不在清單中的 token 會收到 `401`。輪替與撤銷方式請見[雲端部署](/zh-Hant/data-sync/cloud-deployment)。

## 健康狀態

```text
GET /health
GET /ready
```

`GET /health` 無需驗證身分即可回傳伺服器存活狀態。

`GET /ready` 無需驗證身分（受未驗證速率限制）檢查資料目錄是否完好且可寫入。就緒時回傳 `200` 與 `{ "ok": true }`，儲存不可用時回傳 `503` 與 `{ "ok": false }`。

## 快照同步

```text
GET /v1/data
PUT /v1/data
```

`GET /v1/data` 回傳已驗證命名空間的快照。若命名空間不存在且允許寫入，伺服器會建立空白快照。

`PUT /v1/data` 會驗證上傳的 `AppData`，以核心同步演算法和現有命名空間合併、驗證合併結果，再將結果寫回。這不是強制覆寫。成功的回應會回傳 `{ ok: true, stats, clockSkewWarning }`，其中 `stats` 的合併統計資料結構與本機同步診斷所用者相同。上傳大小上限為 `MINDWTR_CLOUD_MAX_DATA_BODY_BYTES`（預設 50 MB）；超出時回傳 `413` 與 `{ error, limitBytes }`。

## 任務

```text
GET /v1/tasks
POST /v1/tasks
GET /v1/tasks/:id
PATCH /v1/tasks/:id
DELETE /v1/tasks/:id
POST /v1/tasks/:id/complete
POST /v1/tasks/:id/archive
```

清單查詢參數：

| 參數 | 用途 |
| --- | --- |
| `query` | 對任務標題與中繼資料進行不區分大小寫的文字搜尋。 |
| `status` | 一種任務狀態：`inbox`、`next`、`waiting`、`someday`、`reference`、`done` 或 `archived`。 |
| `all=1` | 納入已完成任務。 |
| `deleted=1` | 納入軟刪除任務。 |
| `isFocusedToday` | `true`/`1` 回傳加星號任務，包括排隊等待進入專注的未來開始任務；`false`/`0` 回傳其餘任務。省略則不篩選。 |
| `limit`, `offset` | 頁面大小與起始位移。 |

`GET /v1/tasks` 會先依狀態順序（`inbox`、`next`、`waiting`、`someday`、`reference`、`done`、`archived`），再依截止日期與建立時間排序，最後才套用 `limit` 與 `offset` 分頁。

建立時可接受 `title` 或快速新增的 `input`，以及選用的 `props`。修補操作接受雲端驗證層支援的任務欄位，並提高同步修訂版中繼資料。

建立時，`props` 接受以下任務欄位：`status`, `projectId`, `sectionId`, `areaId`, `description`, `priority`, `dueDate`, `startTime`, `relativeStartOffset`, `reviewAt`, `cancelledAt`, `recurrence`, `showFutureRecurrence`, `contexts`, `tags`, `checklist`, `attachments`, `assignedTo`, `location`, `energyLevel`, `timeEstimate`, `timeSpentMinutes`, `taskMode`, `textDirection`, `isFocusedToday`, `pushCount`, `reminderPolicy`, `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `suppressMindwtrReminders` 和 `viewSectionIds`。`title` 是頂層欄位，不是 prop。修補操作接受相同欄位，另加 `title`, `order`, `orderNum`, `boardOrder` 和 `focusOrder`。由伺服器管理的欄位（如 `id`, `createdAt`, `updatedAt`, `completedAt`, `deletedAt` 和 `rev`）用戶端永遠無法寫入。這些清單來自 `packages/core/src/task-sync-schema.ts` 中的 `cloudWrite` 旗標，因此該檔案是目前的參考依據。

`assignedTo` 是單一人員姓名的字串，例如 `"Alex"`，不是人員 ID 陣列。使用 `null` 或 `""` 清除指派。透過 REST 建立或更新任務時，陣列、物件、數字和布林值會被拒絕，並傳回 HTTP 400。搜尋會忽略已儲存的非字串指派值，不會改寫原始資料。

`GET /v1/tasks/:id`、`GET /v1/projects/:id`、`GET /v1/sections/:id` 與 `GET /v1/areas/:id` 會傳回強 `ETag`（任務與專案自 1.2.8 起，分區與領域自 1.4.0 起）。若要更新剛讀取的版本，請在對應的 `PATCH` 請求中透過 `If-Match` 傳送該標籤。伺服器會在寫入鎖內檢查目前記錄；如果記錄已變更，即使只變更了附件，也會傳回 `412 Precondition Failed`，不執行寫入。請重新讀取記錄並重新建立更新後再試。省略 `If-Match` 時，仍使用原有的無條件更新行為。

自動化建立任務時，請把 `status` 放在 `props` 內；沒有截止日期時省略 `dueDate`。`attachments` 必須是附件物件陣列，不能直接傳入 URL 字串。連結附件需要提供 ID、`kind: "link"`、標題、URI 和建立/更新時間，格式如下。為每個新附件產生唯一 ID；編輯同一連結時保留該 ID。如果只需在任務備註中儲存網址，也可以使用 `props.description`。

```json
{
  "title": "JIRA-123 - Follow up",
  "props": {
    "status": "next",
    "attachments": [
      {
        "id": "890b7cda-e1ec-43de-a0d1-60b5385b7f8d",
        "kind": "link",
        "title": "JIRA-123",
        "uri": "https://jira.example.com/browse/JIRA-123",
        "createdAt": "2026-09-13T12:00:00.000Z",
        "updatedAt": "2026-09-13T12:00:00.000Z"
      }
    ]
  }
}
```

## 收集

```text
POST /v1/capture
```

收集端點可以用轉錄文字、錄音或兩者一起建立一筆收集箱任務。請求內容可以是多部分表單資料、JSON 或純文字，但只有多部分表單資料能夾帶音訊。欄位、回應以及 Pebble Index 01 的設定方式，請見[收集 Webhook](/zh-Hant/power-users/capture-webhook)。

```text
POST /v1/capture-tokens
GET /v1/capture-tokens
DELETE /v1/capture-tokens/:id
```

- `POST /v1/capture-tokens` 為帳號建立一個只能收集的權杖。請求內容是 `{ "label": "Pebble ring" }`，label 可以不填。回傳 `201`，帶有 `id`、`token`、`label` 和 `createdAt`。權杖只顯示一次。
- `GET /v1/capture-tokens` 列出帳號的只能收集的權杖，包含 `id`、`label` 和 `createdAt`。不含密鑰。
- `DELETE /v1/capture-tokens/:id` 撤銷一個權杖。

這三個端點都需要完整的 bearer 權杖。只能收集的權杖只在 `POST /v1/capture` 上被接受，在其他任何路由上都會被拒絕並回傳 `403`。

## 專案、領域與區段

```text
GET /v1/projects
POST /v1/projects
GET /v1/projects/:id
PATCH /v1/projects/:id
DELETE /v1/projects/:id

GET /v1/areas
POST /v1/areas
GET /v1/areas/:id
PATCH /v1/areas/:id
DELETE /v1/areas/:id

GET /v1/sections
POST /v1/sections
GET /v1/sections/:id
PATCH /v1/sections/:id
DELETE /v1/sections/:id
```

所有清單端點都接受 `limit`、`offset` 與 `deleted=1`。區段也接受 `projectId`。

參照欄位必須指向有效記錄。專案的 `areaId` 必須參照有效領域。使用 `areaId: null` 清除專案領域；`areaId: ""` 無效。區段的 `projectId` 必須參照有效專案。

刪除領域、專案與區段時會使用墓碑，並由伺服器端修復，以維持快照可用於同步。

## 搜尋

```text
GET /v1/search?query=<text>
```

搜尋會在個別陣列中回傳有效的任務與專案。它支援共用的 `limit` 與 `offset` 參數，以及個別游標：

| 參數 | 用途 |
| --- | --- |
| `taskLimit`, `taskOffset` | 對任務結果集分頁。 |
| `projectLimit`, `projectOffset` | 對專案結果集分頁。 |

回應包含 `taskTotal`、`projectTotal` 與實際採用的游標值。

## 附件

```text
GET /v1/attachments/:path
HEAD /v1/attachments/:path
PUT /v1/attachments/:path
DELETE /v1/attachments/:path

POST /v1/attachments/orphans
DELETE /v1/attachments/orphans
```

附件路徑會在已驗證 token 的命名空間內解析。上傳作業會強制執行設定的位元組限制與核心附件驗證規則。

孤立附件清理端點會掃描命名空間，尋找不再被 `data.json` 參照的檔案。它會略過最近五分鐘內修改的檔案，避免與後續快照寫入競爭的上傳遭到移除。

## 行事曆訂閱來源

```text
GET /v1/calendar/feed
POST /v1/calendar/feed
DELETE /v1/calendar/feed

GET /v1/calendar/:token.ics
```

前三個端點需要 bearer 權杖，分別用於讀取、輪換與撤銷該命名空間的訂閱權杖。它們回傳 `{ "feed": { "token", "path", "createdAt" } }`；若尚未發布則回傳 `{ "feed": null }`。對於從未同步過資料的命名空間，`POST` 回傳 `404`。

`GET /v1/calendar/:token.ics` 不需要 `Authorization` 標頭——網址中的權杖就是憑證——並回傳該命名空間的 `text/calendar` 內容。未知權杖回傳 `404`。

訂閱來源為每個已排程的任務（`startTime`）產生一個事件，為每個截止日期（`dueDate`）產生一個事件，與應用程式內行事曆檢視一致：已完成、已封存、參考資料、已刪除以及不在使用中專案的任務都會排除；同一天既已排程又到期的任務只出現一次。事件僅包含穩定的 `UID` 與任務標題，不含描述、清單、附件、標籤或專案資訊。

## MCP 配接器

已發布的 `mindwtr-mcp` 輔助工具可使用自行託管的雲端端點作為後端。請透過 `--cloud-url` 與 `--cloud-token`，或 `MINDWTR_MCP_CLOUD_URL`／`MINDWTR_MCP_CLOUD_TOKEN` 環境變數進行設定。

以雲端為後端的 MCP 模式會讀取 `/v1/data`，並提供任務、專案、區段、領域與人物的讀取工具。加上 `--write` 後，任務、專案、區段與領域的變更會經由上述各資源的 REST 端點；此模式預設維持唯讀，也不會將 Mindwtr Cloud 本身變成託管式 MCP 服務。

## `cancelledAt`

Task 和 Project 的 `cancelledAt` 是帶時區的可選 ISO 時間戳記。設定它會取消並封存該紀錄。取消的任務沒有 `completedAt`，也不會產生下一次重複任務；取消專案會保留已完成步驟，取消剩餘待辦。同步使用此欄位前，請升級所有會寫入資料的用戶端。詳見 [GTD 工作流程](/zh-Hant/use/gtd-workflow)。

單獨傳送 `cancelledAt: null` 只會清除取消標記，不會重新啟用。重新啟用請明確設定非封存的 `status`。

## 社群整合

[omarchy-mindwtr](https://github.com/ssalentin/omarchy-mindwtr) 是 ssalentin 開發並由社群維護的 [Omarchy](https://omarchy.org/) 狀態列外掛。它提供支援鍵盤導覽的任務面板，可透過 Cloud REST API 將任務收集到收件匣並標記任務完成。

使用此外掛需要配備 Quickshell 的 Omarchy，以及可存取的自架 Mindwtr Cloud 伺服器和 Bearer 權杖。安裝、設定及支援資訊請參閱外掛儲存庫，也可以參與[討論 #1308](https://github.com/dongdongbh/Mindwtr/discussions/1308)。

## 相關頁面

- [MCP 伺服器](/zh-Hant/power-users/mcp)
- [雲端部署](/zh-Hant/data-sync/cloud-deployment)
- [同步演算法](/zh-Hant/data-sync/sync-algorithm)
