# AI 助理（BYOK）

Mindwtr 內建選用的 AI 助理，可協助釐清任務、拆解任務，並檢視過時項目。此功能**預設關閉**，採用<strong>自備金鑰（BYOK）</strong>模式。

## 開始使用 AI 輔助 GTD

先選擇使用方式：

- **在 Mindwtr 內取得協助：**使用內建助理釐清任務、拆解任務或分析回顧。在下方設定供應商和 API 金鑰即可，無需 MCP。
- **圍繞任務展開對話：**將 AI 用戶端連線至 [MCP 伺服器](./mcp)。MCP 是連接資料和工具的橋樑，本身不是 AI 模型。用戶端使用自己的模型和帳號，與 Mindwtr 的 AI 設定分開。Claude Desktop 是一種對話選項，無需 IDE 或程式設計代理。依照 MCP 頁面的 Claude Desktop 說明設定，先省略 `--write`，以唯讀模式開始。

沒有一種模型適合所有 GTD 流程。先使用你已經熟悉並信任的供應商，比較它對幾個普通任務的建議，再考慮更換供應商或自行部署。

### 先嘗試一個小流程

使用內建助理時，可以對幾個收件匣項目嘗試**釐清任務**，修改建議後再套用。使用 MCP 對話時，保持寫入權限關閉，嘗試以下提示之一：

> 讀取最多五個收件匣項目。針對每個項目提出一個釐清問題，並建議一個具體的下一步行動。不要修改任何內容。

> 檢查我的等待中任務。建議哪些可能需要跟進，並說明原因。不要修改任何內容。

將輸出作為回顧材料，自己核對姓名、日期和承諾。截止日期只用於真正的期限，不要讓模型為每個建議的下一步行動都安排截止日期。只有在希望用戶端套用變更時才啟用寫入，並要求它先展示擬議的修改。

### 電腦需要一直開機嗎？

內建助理使用託管供應商時，無需另一台全天開機的電腦。使用本機模型時，模型伺服器需要在你請求協助時執行。

使用本機 MCP 時，承載連線的電腦需要在使用期間保持喚醒。桌面版內建 MCP 伺服器還需要 Mindwtr 保持執行。[Claude Desktop 的本機連線](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop)與[其遠端連接器](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)分開，不會讓 Claude 網頁版或手機版存取你的本機伺服器。

Proxmox 虛擬機是選用項目。以後需要伺服器存取時，可參閱 MCP 指南中的自架 Cloud 模式和容器設定。本機 MCP 不代表雲端推論是私密的：雲端 AI 用戶端讀取的任務資料仍可能傳送給其供應商。連接敏感任務之前，請查看該供應商的資料政策。

## 隱私權模式

- **本機優先儲存**：任務資料庫儲存在你的裝置上。使用選用的 AI 供應商時，該要求所需的任務內容會傳送給你選擇的供應商。
- **隨選執行**：只有在你點選 AI 動作或啟用 Copilot 建議時，才會送出要求。在已設定金鑰的情況下開啟 AI 設定時，也會向你的服務商查詢最新的模型清單，讓模型選擇器保持最新——該要求不包含任何任務資料。
- **要求可能包含的內容**：你的任務的標題、備註和日期，其他任務和專案的標題、狀態、日期和 ID，你所有情境和標籤的名稱，以及領域的名稱和 ID。每個要求只包含它需要的部分。例如，「回顧分析」最多會傳送 16 個超過 14 天沒有變更的任務和專案。

## 支援的服務供應商

- **OpenAI**：僅限官方 OpenAI API。
- **Google Gemini**
- **Anthropic (Claude)**
- **OpenAI 相容**：任何提供 OpenAI Chat Completions API 的伺服器，例如 llama.cpp、Ollama、LM Studio、OpenRouter、vLLM 或 GLM。只有這個服務供應商有基礎 URL。

請在桌面版的**設定 → AI 助理**或行動版的**選單 → 設定 → 進階 → AI 助理**中設定：

- 啟用／停用 AI
- 服務供應商
- 模型
- **自定義 OpenAI 相容基礎 URL**（僅在選擇 OpenAI 相容時顯示）
- API key（僅儲存在本機）
- 推理強度／思考額度（依服務供應商而定）
- Claude／Gemini 選用的<strong>「啟用思考」</strong>開關（加入延伸推理）

F-Droid 和其他 FOSS 版本只提供 **OpenAI 相容**。

AI 助理和 Copilot 產生的文字將使用現有的應用程式語言；若不支援該語言，則改用英文。不會新增獨立的 AI 語言設定，現有的情境和標籤名稱維持不變。語音轉錄仍使用獨立的**音訊語言**設定。

## OpenAI 相容伺服器（本機或託管）

選擇 **OpenAI 相容**服務供應商，即可使用你自己的基礎 URL。基礎 URL 是伺服器的網址。OpenAI 相容伺服器是指提供 OpenAI Chat Completions API 的任何服務，包括本機伺服器及部分託管服務供應商。

以下情況可使用這項設定：

- **本機伺服器**： llama.cpp, Ollama, LM Studio, LocalAI, vLLM 及類似服務。
- **OpenAI 相容託管服務供應商**： 例如 OpenRouter、xAI（Grok）、GLM，或其他提供 OpenAI 相容端點的供應商。
- **官方 OpenAI**： 請改選 **OpenAI** 服務供應商。它沒有基礎 URL 欄位。

1. 視需要啟動 OpenAI 相容端點，或取得其存取權。
2. 在桌面版的**設定 → AI 助理**或行動版的**選單 → 設定 → 進階 → AI 助理**中：
   - 將**服務供應商**設為 **OpenAI 相容**
   - 將**模型**設為該服務公開的模型名稱
   - 將**自定義 OpenAI 相容基礎 URL** 設為該服務的基礎 URL
   - 若服務要求 bearer auth，請輸入 **API key**
3. 只有端點允許未經驗證的要求時，才將 **API key** 留空。

Mindwtr 會自動附加 `/chat/completions`，因此除非服務要求完整路徑，否則請使用供應商的 base URL，而非完整的 chat-completions 路徑。

常見 base URL：

- **llama.cpp**： `http://localhost:8080/v1`
- **Ollama**： `http://localhost:11434/v1`
- **LM Studio**： `http://localhost:1234/v1`
- **LocalAI / vLLM**： `http://localhost:8080/v1`

**額外請求參數**一列（見下文）同樣只在選擇 **OpenAI 相容**時顯示。官方 **OpenAI** 服務供應商會忽略基礎 URL 和額外參數。

GLM 類託管端點範例：

- **服務供應商**： `OpenAI 相容`
- **模型**： 供應商公開的 GLM 模型 id，例如 `GLM-4.7`
- **自定義 OpenAI 相容基礎 URL**： 供應商的 OpenAI 相容 base URL
- **API key**： 供應商要求時使用其金鑰

xAI（Grok）範例：

- **服務供應商**： `OpenAI 相容`
- **模型**： xAI 模型清單中的 Grok 模型 id，例如 `grok-4.6`
- **自定義 OpenAI 相容基礎 URL**： `https://api.x.ai/v1`
- **API key**： 你的 xAI API key

**升級說明：**如果你以前使用 **OpenAI** 並設定了自訂基礎 URL，Mindwtr 會自動把該裝置切換為 **OpenAI 相容**。你的模型、基礎 URL 和額外請求參數都會保留。你的 API key 會移到新的服務供應商。只要語音轉文字仍使用 OpenAI，金鑰也會繼續保留在 OpenAI 下。同步時，服務供應商以「OpenAI」共享。每台裝置各自保留自己在官方 OpenAI 與 OpenAI 相容之間的選擇，以及自己的基礎 URL。

## 慢速模型與請求逾時

在桌面版或行動版的 AI 助理設定中開啟**進階 → 請求逾時**，可選擇 **30、60、120 或 300 秒**，預設仍為 30 秒。使用較慢的本機模型時，可先嘗試 120 秒。

此限制適用於 AI 助理與 Copilot 的回應，不影響語音轉錄或模型清單擷取。逾時或取消的請求不會自動重試；暫時的網路或伺服器錯誤仍可能進行有限次數的重試。逾時設定會遵循現有的 AI 設定同步選項。

### 讓本機模型產生更短的回應

延長逾時只會給模型更多時間，並不會減少產生的內容。有些模型會先消耗 token 進行思考，再輸出你看到的簡短答案。

選擇**供應商 → OpenAI 相容**，在 AI 助理設定中開啟**額外請求參數**，貼上 JSON 物件並儲存參數。Mindwtr 會將這些欄位直接合併到 AI 助理與 Copilot 的請求中，不要再用 `extra_body` 包住。`model`、`messages` 和 `response_format` 仍由 Mindwtr 控制。

對於**使用 llama.cpp，且聊天範本支援關閉思考的 Qwen 模型**，可以從以下設定開始嘗試：

```json
{
  "max_tokens": 512,
  "chat_template_kwargs": {
    "enable_thinking": false
  }
}
```

巢狀的思考參數遵循 [llama.cpp 伺服器文件](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)。其他伺服器可能需要不同欄位或伺服器端設定；頂層的 `enable_thinking` 與此物件不能互換。請核對伺服器版本和模型範本。

- **512 是初始上限，不是目標值。** 如果回應被截斷或 Mindwtr 無法解析，可以嘗試 1024 或移除上限。回顧分析可能比簡短的任務拆解需要更多空間。
- **每次只改一個設定。** 先針對同一任務比較關閉思考後的表現，再調整上限。降低 `temperature` 會改變取樣方式，並不限制長度。
- **如果仍然逾時**，可以嘗試更小的模型或 300 秒。清空額外參數並儲存，即可恢復 Mindwtr 的預設請求設定。

[HeikoMarkgraf 在討論 #1188 中分享了可用的 Qwen3.5-4B 設定](https://github.com/dongdongbh/Mindwtr/discussions/1188#discussioncomment-18448971)，回報建議功能約耗時 6.45 秒，任務拆解約耗時 37 秒。這是該環境下的社群回饋，並非對上方精簡範例的效能測試。討論中保留了完整設定；其中一些欄位可能只適用於該伺服器，或被其他伺服器忽略。

## 功能

### 釐清
將模糊任務轉為具體的下一步行動，並建議情境／標籤。

在開發版本中，如果任務尚未歸類，釐清任務時或在任務編輯器中可能會看到一個現有領域的建議。點選領域名稱即可將其加入草稿。供應商會收到候選領域的名稱及 ID。你自行選擇的專案或領域優先。

### 拆解
為大型任務產生簡短的後續步驟檢查清單，由你選擇要套用的內容。

### 回顧分析
每週回顧期間，助理可標示過時任務，並建議下列動作：
- 移至將來／也許
- 封存
- 拆解
- 保留

### Copilot 建議
（可在任務編輯器、桌面清單的快速新增列以及行動裝置的快速收集中使用）

輸入內容時，Mindwtr 可建議：
- 情境
- 標籤
- 預估時間

Copilot 絕不會在未經你核准的情況下套用變更。

### 語音轉文字

將語音筆記轉錄為任務。

- **離線（Whisper）**：下載模型（Tiny 約 75MB、Base 約 150MB），即可完全離線轉錄。
  模型從 Hugging Face（huggingface.co）下載。如果無法連上該網站（在中國大陸較常見），Mindwtr 會接著嘗試鏡像站 hf-mirror.com。無論從哪裡下載，檔案在使用前都會以已知的 SHA-256 校驗。如果兩者都失敗，請換一個網路，或改用雲端或自架的語音服務。
- **雲端（OpenAI/Gemini）**：使用你的 API key 進行高準確度轉錄。
- **自架伺服器（相容 OpenAI）**：在 OpenAI 語音提供者下設定自訂基礎 URL，即可在你自己的伺服器上轉錄，而不經過 api.openai.com。任何提供 OpenAI `/v1/audio/transcriptions` 介面的伺服器都可以（whisper.cpp、Speaches、LocalAI、vLLM）；此時 API 金鑰為選填，模型欄位也接受你伺服器自己的模型名稱。
- **模式**：
  - **智慧解析**：從自然口語中擷取截止日期、專案及優先順序（例如「Buy milk tomorrow priority high」）。
  - **僅轉錄**：只產生文字。

#### 自架伺服器轉錄

將語音提供者設為 OpenAI，然後填入 base URL：你伺服器的根目錄，以 `/v1` 結尾（例如 `http://localhost:8000/v1`）。Mindwtr 會像傳送給 OpenAI 一樣，將錄音傳送到該處的 `/v1/audio/transcriptions`。

- 如果你的伺服器不需要金鑰，可將 API key 留空。
- 模型選擇器會顯示你的伺服器在 `/v1/models` 回報的模型（如果它有回應）；否則會退回建議清單。你隨時可以輸入任何模型名稱——清單並非固定清單。
- **智慧解析**還需要語音伺服器提供語言模型。解析使用語音 base URL 進行解析及重試，並在 AI 助理的供應商為 OpenAI 或 OpenAI 相容時使用其中選擇的模型。僅支援轉錄的伺服器應使用**僅轉錄**。

在 v1.3.8 中，即使設定了自訂語音 URL，智慧解析仍會錯誤地向 OpenAI 傳送解析請求，其中可能包含轉錄文字及自訂伺服器的 API 金鑰。在更新到包含修復的版本之前，請為自訂伺服器選擇**僅轉錄**。

## 注意事項

- AI 是**選用功能**。Mindwtr 不使用 AI 也能運作。
- 回應會解析為結構化 JSON；若解析失敗，不會套用任何變更。
## Whisper 語言代碼

若使用 Whisper 離線模型，可在桌面版的**設定 → AI 助理 → 音訊語言**或行動版的**選單 → 設定 → 進階 → AI 助理 → 音訊語言**中指定語言代碼。
語言清單請參閱：[Whisper language list](https://whisper-api.com/docs/languages/)。

## Apple 模型評估（僅限開發版本）

Apple Foundation Models 尚未作為正式版 AI 供應商開放。iOS 開發原型可在符合條件的裝置上提供選用的裝置端 Inbox 釐清。建議始終可編輯，且需明確核准；模型無法使用時不會阻止手動處理，也不會悄悄切換到雲端推論。

單獨啟用的 Private Cloud Compute（PCC）評估工具使用固定的合成範例與裝置端模型進行比較。它不會讀取或上傳你的任務、套用建議或變更同步設定。每次 PCC 請求都需要明確同意，並可能使用網路和 Apple 的每日額度；出錯後不會自動重試雲端或本機推論。

PCC 評估需要 iOS 27 或更新版本、符合條件的裝置，以及正確設定佈建描述檔並簽署的開發版本。團隊獲得 entitlement 權限並不代表某個建置已能發出請求。正式版開放、模型品質和實機驗證仍待完成。請參閱[開發者評估清單](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/apple-pcc-evaluation.md)。
