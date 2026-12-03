# 發布流程

本頁從實務層面記錄 Mindwtr 的一般發布流程，供從儲存庫進行作業的維護者使用。

---

## 來源檔案

發布自動化與版本中繼資料主要位於：

- `scripts/bump-version.sh`
- `scripts/update-versions.js`
- `docs/release-notes/`
- `docs/release-notes/google-play/`
- `metadata/`
- `metadata/metadata.json`
- `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
- `https://github.com/dongdongbh/mindwtr-web/tree/main/docs`，用於公開文件變更
- `wiki/` 已停用——其中只保留一個指向文件網站的登陸頁；絕不要新增內容頁面
- `.github/workflows/`
- `.github/workflows/release-rc.yml`，用於候選版本自動化

---

## 雙週發布的 RC 列車

一般雙週次要版本應採用候選版本列車。這不是一般性的 Beta 測試計畫。除非測試人員發現阻擋問題，否則 RC 就是預定成為穩定版的建置。

使用 SemVer 預發布版本名稱：

- 第一個候選版本：`v1.1.0-rc.1`
- 後續阻擋問題修正：`v1.1.0-rc.2`
- 最終穩定版本：`v1.1.0`

不要取代已交付測試人員的 RC 成品。此情況應使用下一個 RC 編號向前修正。如果某次執行在 GitHub 發布預發布版本前失敗，請取消執行、修正 `main`、刪除同一個 RC 標籤並在修正後的提交上重新建立，然後再次推送該標籤。

針對 RC 執行 `./scripts/bump-version.sh vX.Y.Z-rc.N`。該指令碼會讓應用程式與套件版本檔案維持在穩定基礎版本（`X.Y.Z`），同時將完整 RC 版本寫入 `apps/mobile/release-version.json`，供不依賴環境變數的 FOSS 建置使用。RC 工作流程會在平台建置開始前檢查這兩個值。

### 何時使用 RC 列車

下列情況應使用完整 RC 列車：

- 排定的雙週次要版本
- 包含跨平台變更的版本
- 涉及同步、儲存、擷取、封裝、權利、更新程式中繼資料或商店中繼資料的版本
- 多個發行成品有所變更的版本

維護者可針對微小的修補版本略過 RC 列車，例如範圍明確的單行修正、純文件修正，或不影響已安裝應用程式行為的純中繼資料更新。略過列車時，應在版本資訊或發布檢查清單中明確說明。

### RC 管道矩陣

RC 建置只發布至能支援測試人員且不會帶來高額維護成本的管道。

| 平台 | RC 管道 | 穩定版行為 |
| --- | --- | --- |
| 所有直接下載 | GitHub 預發布版本 | 最終 GitHub 版本會成為穩定版下載來源。 |
| iOS | TestFlight（原生 `apps/ios-native`，自 `1.4.0` 起） | App Store 仍為穩定版管道（原生穩定版發布路徑仍在接通中）。 |
| Apple Watch | TestFlight 中包含 Watch 的原生 iOS 封存 | `1.4.0` 處於候選版本期間，原生 iOS 的 App Store 提交路徑仍在接通中。 |
| macOS App Store 建置 | TestFlight | Mac App Store 仍為穩定版管道。 |
| Android Play 建置 | 預設使用 Google Play 內部測試與公開測試（`beta`）（原生 `apps/android-native`，自 `1.4.0` 起）；設定後可使用封閉／自訂測試群組 | 正式環境會接收穩定版上傳；`1.4.0` 處於候選版本期間，原生穩定版發布路徑仍在接通中。 |
| Linux Flatpak | Flathub beta 分支 | 穩定版會同時發布至 stable 與 beta 分支，避免 Beta 使用者停留在舊版本。 |
| Arch Linux | AUR `mindwtr-beta-bin` | 穩定版發布會重新整理持續性的 Beta 套件。 |
| Debian/Fedora Linux | Beta APT/RPM 儲存庫 | 穩定版套件會保留在個別的穩定版儲存庫目錄中。 |
| Windows 直接下載 | GitHub 預發布安裝程式／可攜版 | GitHub 正式發行提供穩定版下載。 |
| Windows Microsoft Store | Mindwtr Beta 套件小眾測試版 | 穩定版會更新已設定的測試版與公開商店提交。 |

除非有明確需求且自動化已就緒，否則下列管道只應保留穩定版（在原生行動版進入穩定版之前，F-Droid 與 IzzyOnDroid 的建置配方仍指向已凍結在 `1.3.x` 的舊版 `apps/mobile` 用戶端）：

- F-Droid
- IzzyOnDroid
- winget
- Homebrew 穩定版 cask
- Chocolatey
- Scoop 穩定版 bucket
- 穩定版 APT/RPM 儲存庫

Microsoft Store 測試版使用儲存庫變數 `MSSTORE_FLIGHT_ID`，以及現有的 `MS_TENANT_ID`、`MS_CLIENT_ID`、`MS_CLIENT_SECRET` 和選用的 `MS_STORE_APP_ID` 密鑰。應用程式 ID 預設為 `9N0V5B0B6FRX`。執行 `.github/workflows/msstore-flight-id.yml` 可查詢測試版 ID。已加入的測試人員透過一般商店頁面接收更新。

RC 輸入 `run_msstore_flight` 預設啟用。Windows 工作流程對 RC 保持 `run_msstore=false`，僅呼叫測試版提交 API。它會拒絕不屬於本次上傳的待處理草稿，包括最初在 Partner Center 建立的草稿；重試前請檢查並發布或捨棄該測試版草稿。不要在 Partner Center 編輯 API 建立的提交。工作流程摘要會記錄提交 ID 與接收處理狀態；認證和測試人員安裝仍須分別確認。

版本發布後如需恢復 Store 測試版，`.github/workflows/release-msstore-flight.yml` 接受已發布的穩定版或 RC 標籤。它使用 GitHub 的 SHA256 摘要驗證現有 Windows 可攜版資源，並封裝未修改的執行檔。測試版提交要求發布的預發布狀態與標籤一致；它不會取代公開發布資源，也不會重新建置應用程式。

商店套件版本將 `X.Y.Z-rc.N` 對應為 `X.Y.(Z*100+N).0`，RC 編號範圍為 1–98；穩定版 `X.Y.Z` 對應為 `X.Y.(Z*100+99).0`。每一段必須在 0–65535 範圍內，第一段必須為正數。例如，`1.3.0-rc.2` 對應 `1.3.2.0`，穩定版 `1.3.0` 對應 `1.3.99.0`。第四段保留給商店，保持為零。穩定版也會更新已設定的測試版，因為加入的帳號仍分配給該測試版。請確認透過商店升級後任務與附件都能保留。

如需單獨建置 Windows 安裝程式與可攜版，請手動執行 **Release Windows**，並關閉 `run_msstore` 和 `run_msstore_flight`。選擇既有標籤不會啟用商店發布；這類建置接受 `1.3.0-rc.2a` 等自訂發布後綴，不套用商店套件版本規則。公開商店發布由穩定版標籤推送或明確的 `run_msstore` 請求啟用；Beta 測試版使用 `run_msstore_flight`。

請從 `main` 啟動工作流程，以使用最新的工作流程修正。發布標籤欄位用於選擇同一儲存庫中既有標籤的原始碼，不會建立或推送標籤。請先建立並推送標籤（從 fork 建置時，推送到你的 fork），再填寫完整的標籤名稱，包括可能存在的 `v` 前綴。

### 目前的 RC 自動化

RC 工作流程為 `.github/workflows/release-rc.yml`。

推送新的 `vX.Y.Z-rc.N` 標籤會啟動工作流程，並在平台建置開始前驗證標籤、穩定基礎版本、已提交的 FOSS 發布版本與標籤提交。若執行失敗且尚未發布 GitHub 預發布版本，請在修正後的提交上刪除並重新建立同一個標籤以進行復原。如果該標籤已有 GitHub 版本，工作流程只會進行驗證；請使用下一個 RC 編號發布變更。`workflow_dispatch` 只能用於受控的管道重試或非預設管道選擇。

工作流程會在可行情況下重用穩定版管道建置工作，然後從完全相同的 Linux、macOS、Windows、Android 與 Android FOSS 成品建立 GitHub 預發布版本。

它也會將測試人員建置發布至已接通的商店支援管道。自 `1.4.0` 起，行動版候選版本會建置原生應用程式（`apps/ios-native` 與 `apps/android-native`），而舊版 React Native 應用程式（`apps/mobile`）則凍結在 `1.3.x`（最後一個版本為 `1.3.9`），絕不會發布 `1.4.x`：

- 原生 Android（`apps/android-native`）：預設建置 `mindwtr-<version>.aab` 供 Google Play `internal` 與公開測試（`beta`）使用，另建置 `mindwtr-<version>.apk` 與 `mindwtr-<version>-foss.apk` 供 GitHub 預發布版本使用。手動執行 RC 時，`play_track` 選擇以逗號分隔的額外測試群組；`none` 表示僅內部測試。設定 `run_play_testing=false` 可完全略過 Play 上傳。
- 原生 iOS（`apps/ios-native`）：從 `apps/ios-native/MindwtrNative.xcodeproj` 建置包含 Watch 的封存供 TestFlight 使用，同時停用 App Store 審查提交，等待處理完成後將該建置發布給已設定的外部測試群組。
- 將 macOS App Store 建置發布至 TestFlight，且停用 App Store 審查提交。
- 將 Windows MSIX 提交至 Microsoft Store 的 Mindwtr Beta 測試版；手動執行時可停用此管道。
- 透過共用 Flathub 工作流程建立 Flathub beta 分支更新 PR；若管道尚未設定完成，手動執行可停用此項。
- GitHub 預發布成品存在後，工作流程會建置並驗證 AUR `mindwtr-beta-bin`、將確切的 `PKGBUILD` 與 `.SRCINFO` 發布至 AUR，並驗證遠端 Git 提交。
- GitHub 預發布版本存在後更新 Beta APT/RPM 儲存庫；手動執行可停用此項。

穩定版 `release.yml` 仍是穩定版發布工作流程。其防護會阻止預發布標籤發布至僅限穩定版的管道，例如 Google Play 正式環境、Microsoft Store、Snap stable、Linux APT/RPM 儲存庫、Flathub stable、AUR stable、Scoop、winget、Homebrew 或 Chocolatey。`1.4.0` 處於候選版本期間，原生行動版（iOS 與 Android）的穩定版發布步驟仍在接通中，且 `scripts/ci/rn-release-allowed.sh` 會阻擋 `1.4.0` 及更新版本的 React Native 發布。

對於 `1.4.0` 及之後的 RC 標籤，`release-rc.yml` 會在 `release-ios-appstore.yml` 中選擇原生 iOS 路徑，僅發布至 TestFlight（略過舊版 Expo prebuild 與 CocoaPods）。先前的 `1.3.x` 舊版 React Native 工作流程使用 `include_watch` 與 `testflight_only` 輸入（針對 `apps/mobile`）；不再有獨立的 Watch 上傳工作。

Flathub beta 需要 `flathub/tech.dongdongbh.mindwtr` 中的 beta 分支與權限。穩定版在完成乾淨容器驗證與擁有權檢查後，由 `release.yml` 發布 AUR `mindwtr-bin` 套件。從原始碼建置的 `mindwtr` 套件由社群維護，不屬於發行流程。RC 建置透過 `update-aur-beta.yml` 發布 `mindwtr-beta-bin`，並執行相同的安全檢查。如果 AUR 在維護期間停用推送，請在恢復推送後重新執行該管道。

由於上傳至 Play 測試會耗用一個 Android `versionCode`，每個上傳至 Play 的 RC 都需要新的 `versionCode`。`scripts/ci/android-version-code-policy.js` 會在 Android 建置開始前解析一次該代碼，讓原生 `1.4.0` RC 比舊版 `1.3.x` React Native 軌道至少領先 15 個代碼，使 Beta 測試人員維持在原生建置上。Play 建置與 Android FOSS 建置會使用相同的預檢輸出並平行執行，在 Play AAB、GitHub APK 與 FOSS APK 之間共用同一個 `versionCode`。

內部測試與開放測試使用同一個未啟用效能分析的標準 AAB，以及相同的 `versionCode`。RC 預設將這一次上傳指派至 `internal` 和 `beta`。在 `1.3.9` 之後，舊版 React Native 穩定版只發布至 `production`，以免在測試軌道上取代原生 `1.4.0` RC。標準 APK 和 AAB 仍維持獨立建置。過去已上傳的效能分析建置所占用的版本代碼，仍須計入 Play 目前的最高版本代碼。


### 時程

審查延遲較長的管道需要提前開始。請採用以下預設時程：

| 日期 | 動作 |
| --- | --- |
| T-7 至 T-5 | 功能凍結。只允許錯誤修正、版本資訊、中繼資料與發布阻擋問題。 |
| T-5 | 建立發布分支、執行 `./scripts/bump-version.sh vX.Y.Z-rc.1`、產生 RC 特定版本資訊（例如 `docs/release-notes/X.Y.Z-rc.1.md`），並加上 `vX.Y.Z-rc.1` 標籤，讓 `release-rc.yml` 上傳已啟用的測試人員管道。 |
| T-4 | 經過審查的建置可供使用時，執行管道成品冒煙檢查。只修正阻擋問題。 |
| T-3 | 確認由 `release-rc.yml` 建立的 GitHub 預發布版本；當對應工作流程輸入已啟用時，驗證 Flathub beta PR 與 `mindwtr-beta-bin` 的 AUR 更新；並向測試人員公告 RC。 |
| T-2 至 T-1 | 分流意見回饋。只有阻擋問題才發布 `rc.2`。非阻擋問題移至下一個週期。 |
| 發布日 | 加上 `vX.Y.Z` 標籤，在所有管道發布穩定版，並將現有的持續性測試管道更新至穩定版本。 |
| T+1 至 T+2 | 監看當機、GitHub 問題、Discord、商店意見回饋與下游套件報告。如有需要，使用下一個修補標籤進行修補，例如發布 `v1.1.1` 作為 `v1.1.0` 的後續版本。 |

### rc.2 的阻擋標準

只有出現下列任一阻擋問題時，才發布另一個 RC：

- 啟動時當機
- 資料遺失或資料損毀
- 同步損毀或可重現的同步失敗
- 安裝、更新、簽署、權利或封裝失敗
- 擷取、任務建立、任務編輯或任務完成損壞
- 從前一個穩定版本遷移損壞
- 支援管道上的嚴重平台特定迴歸

其他所有事項都等到下一個排定版本或後續修補版本。這可避免雙週列車變成沒有終點的 Beta 迴圈。

### 必要的 RC 冒煙閘門

每個發行管道都是不同的執行環境。在 CI 或本機測試所允許的範圍內，從每個 RC 管道取得的成品必須在忠於該管道的環境中完成冒煙啟動，RC 才算就緒。

最低限度的冒煙檢查：

- 啟動使用者實際收到的成品
- 建立、編輯、完成及刪除任務
- 驗證擷取或快速新增能開啟並儲存
- 驗證應用程式能讀取前一個穩定版本的現有資料
- 驗證同步設定能開啟且不會當機
- 在適用情況下驗證更新程式、商店或沙箱特定的啟動行為
- 驗證記錄中沒有致命啟動錯誤

曾發生過失敗的管道應保留管道特定閘門：

- FOSS APK 與 Play APK/AAB 是不同的相依性集合
- Flatpak 必須在 Flatpak 執行環境內啟動
- AUR 套件在發布前必須於乾淨的 Arch 容器中建置
- MSIX/Microsoft Store 套件不得因系統匣、快捷鍵或受沙箱限制的能力而發生致命失敗
- App Store 與 TestFlight 建置必須保留必要權利

### 測試人員公告

RC 公告應簡短且可供採取行動：

- 版本與管道連結
- 主要的使用者可見變更
- 已知風險或需要測試的領域
- 確切的意見回饋管道：GitHub 問題、Discord 頻道或電子郵件
- 提醒這是候選版本，而不是功能預覽

---

## 穩定版發布流程

> **行動版說明（`1.4.0`）：** 原生 iOS（`apps/ios-native`）與原生 Android（`apps/android-native`）目前正在 TestFlight、Google Play 測試群組與 GitHub 預發布 APK 上進行 `1.4.0` 候選版本測試。`release.yml` 中的原生行動版穩定版發布自動化仍在接通中。下方的 `apps/mobile` 檢查僅適用於舊版 `1.3.x` React Native 發布線（已凍結在 `1.3.9`）。

1. 確認 `main` 處於預定的發布狀態，並先提交任何發布前工作。
   - 如果前一版本已經發布，請將後續修正放在 `docs/release-notes/unreleased.md` 下，並從 `CHANGELOG.md` 連結至該檔案，直到準備下一個修補版本為止，例如準備 `v0.9.1` 作為 `v0.9.0` 的後續版本。
2. 使用以下指令提升版本：

```bash
./scripts/bump-version.sh 0.x.y
```

這會更新工作區套件版本，並提升受追蹤的 Android `versionCode`。

對於舊版 `1.3.x` React Native 建置，若 Google Play 正式環境已有較高的 `versionCode`，請在加上標籤前將該正式環境最大值（絕不可傳入原生 RC 代碼）傳入版本提升指令碼：

```bash
ANDROID_REMOTE_MAX_VERSION_CODE=85 ./scripts/bump-version.sh 0.x.y
```

指令碼會寫入高於該正式環境最大值且納入追蹤的 `apps/mobile/app.json` 值。穩定版發布 CI 會拒絕只存在於 CI 的 `versionCode` 覆寫。

3. 加上標籤前，先執行發布硬性閘門：
   - 型別／測試閘門：
     - `bun run test`
     - `bun run test:native-bundle`
     - `bun run typecheck`
     - `bun run native:test`
   - FOSS／靜態閘門：
     - 檢查 `python3 scripts/ci/repair-package-lock.py --check apps/desktop/package-lock.json`
     - 僅針對舊版 `1.3.x` `apps/mobile` 建置，檢查 `git diff vPREV..HEAD -- apps/mobile/package.json` 與 F-Droid/FOSS 設定檔（`apps/mobile/plugins/android-manifest-fixes.js`、`apps/mobile/scripts/`、`.github/workflows/release-android-foss.yml`、`config/izzyonandroid.yml`）
   - CloudKit 結構描述閘門：
     - 將同步的結構描述檔案與前一個標籤比較
     - 如果加入了新的 CloudKit 支援欄位或記錄型別，請在發布前更新／部署正式環境結構描述
4. 準備或更新版本資訊與中繼資料：
   - `docs/release-notes/<version>.md`
   - `docs/release-notes/google-play/<version>.txt`
   - `metadata/*/release_notes.txt`
   - `metadata/*/changelogs/<androidVersionCode>.txt`
   - `metadata/metadata.json`
   - `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
5. 當發布／文件流程細節有所變更時，更新 [Mindwtr Web 文件來源](https://github.com/dongdongbh/mindwtr-web/tree/main/docs)中的公開文件。GitHub Wiki 已停用；不要新增或更新 `wiki/` 內容頁面，也不要在個別 `.wiki` 簽出中執行 git。
6. 仔細檢查產生的版本與中繼資料變更。
7. 提交發布準備：

```bash
git add -A
git commit -m "chore(release): v0.x.y"
```

8. 加上發布標籤：

```bash
git tag v0.x.y
```

9. 推送 `main` 與標籤：

```bash
git push origin main --tags
```

10. 讓 GitHub Actions 發布平台成品與任何下游封裝工作。

---

## 分階段商店發布

穩定版會以分階段發布的方式進入 Google Play 與 Microsoft Store：先 5%，再 20%、50%、100%。**Manage Store Rollout** 工作流程（`rollout.yml`）每天執行一次，每次最多推進一個階段，因此一次發布會持續數天。每個商店同時只允許一個進行中的正式發布，所以在推送下一個穩定版標籤之前，必須先完成或停止上一次發布；否則 Play 與 Microsoft Store 的發布工作會失敗，也不會建立 GitHub Release。時程、手動操作與停止方式請見[商店分階段發布](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/store-rollouts.md)。

---

## Windows 程式碼簽署

發布工作流程已準備好透過 SignPath Foundation 對 Windows 建置進行 Authenticode 簽署，但目前尚無已發布的下載被確認帶有簽署。待發布憑證與 SignPath 成品設定就緒後，`.github/workflows/release-windows.yml` 中的簽署區塊每次發布會執行兩輪簽署，而且順序很重要：

1. `tauri build --no-bundle` 只產生獨立的 `mindwtr.exe`，並先對它簽署。NSIS 安裝程式會內嵌這個二進位檔的副本，因此在簽署前就打包的安裝程式，會把未簽署的 exe 裝到每台機器上。已簽署的 exe 同時供可攜版 ZIP 與 MSIX 版面配置使用。
2. 接著 `tauri bundle` 會圍繞已簽署的 exe 建置安裝程式，再於第二輪對 `mindwtr-setup.exe` 簽署。

每一輪都是獨立的 SignPath 提交，壓縮檔中恰好只有一個檔案，因此 `release-signing` 原則每次發布需要兩次人工核准，每次在建置失敗前有 30 分鐘逾時。兩輪無法合併：exe 簽署完成之前，安裝程式根本不存在。穩定版與 RC 工作流程都會呼叫這個作業，因此一個 RC 標籤同樣需要這兩次核准。

整個區塊的前提是儲存庫為 `dongdongbh/Mindwtr`、儲存庫變數 `SIGNPATH_SIGNING_ENABLED` 設為 `true`、兩個 SignPath 祕密都已設定，且存在標籤。分支儲存庫、提取請求以及沒有標籤的手動執行，依設計會建置為未簽署版本。該變數是總開關：未設定時簽署步驟會被靜默略過，發佈將以未簽署版本發出，且沒有任何失敗檢查予以提示。

在下一個已簽署版本發布之前，必須在 SignPath 介面更新成品設定，使其符合這兩次單一檔案的提交。這是本儲存庫之外的維護者作業——僅有工作流程變更並不足夠——而且會使先前採用舊的單次雙檔案提交所做的測試簽署驗證失效。

---

## 加上標籤前

至少應驗證：

- 版本資訊存在且符合實際變更
- 整個 monorepo 的套件版本一致
- 對於 RC 標籤，`apps/mobile/release-version.json` 包含完整 RC 版本
- Android `versionCode` 已提升
- 桌面套件鎖定檔通過 `repair-package-lock.py --check`
- FOSS 設定仍會移除遭封鎖的權限，並只保留刻意啟用的權限
- CloudKit 支援的結構描述沒有變更，或正式環境結構描述已先更新
- 商店／版本中繼資料變更是刻意且依平台限定範圍
- 主控台中的行動版商店分類仍然正確：Google Play `Productivity > Task Management`，App Store 主要分類為 `Productivity`
- Google Play 語系內文符合 API 500 字元限制
- SignPath 成品設定與目前 Windows 兩次提交的簽署流程一致
- Google Play 與 Microsoft Store 上沒有上一個穩定版留下、仍在進行的正式發布；請先完成或停止它

對於較大的版本，還應驗證：

- 桌面版更新程式中繼資料
- 行動版商店中繼資料／Fastlane 輸入
- [Mindwtr Web 文件來源](https://github.com/dongdongbh/mindwtr-web/tree/main/docs)中針對使用者可見功能的文件網站變更
- 使用小型種子資料集進行跨後端同步冒煙測試：新增、更新、刪除與附件傳輸應在雲端、WebDAV／檔案同步，以及發布測試人員可用的任何平台原生後端之間收斂；第二次同步應不再回報新衝突

---

## 版本資訊

版本化的版本資訊位於 `docs/release-notes/`。

準則：

- 最上方摘要應面向使用者
- 重要的修正／功能優先列出
- 有助理解時列出重要提交
- RC 應使用 `docs/release-notes/X.Y.Z-rc.N.md` 或 `docs/release-notes/vX.Y.Z-rc.N.md`，並在第一個標題中包含完整 RC 版本；`docs/release-notes/X.Y.Z.md` 保留給最終穩定版本
- 穩定版本的第一行必須嚴格寫成 `# Mindwtr X.Y.Z` 或 `# Mindwtr vX.Y.Z`；`release.yml` 會拒絕其他標題
- 需要時，讓 `docs/release-notes/google-play/` 中的 Google Play 摘要保持一致
- 更新 `metadata/*/release_notes.txt` 中的 App Store 版本資訊
- 在 `metadata/*/changelogs/<versionCode>.txt` 下新增 Android 變更記錄檔案
- 讓 `metadata/metadata.json` 中的 Microsoft Store 版本資訊與同一版本保持一致
- 在 `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml` 中新增或更新最上方的 AppStream 項目

---

## 發布後檢查

推送標籤後：

- 驗證 GitHub 版本已建立
- 驗證已附加預期的桌面版／行動版成品
- 在適用時驗證商店特定工作流程成功
- 針對新版本抽查更新程式／下載介面
- 驗證穩定版也已發布至現有的持續性測試管道，讓測試人員維持在最新建置

---

## 復原思維

如果偵測到不良版本：

- 在了解失敗模式前，停止新增後續標籤
- 優先快速向前發布修正版，而非重寫已發布歷史
- 在版本資訊中明確說明修正補丁

---

## 相關內容

- [開發者指南](/zh-Hant/developers/developer-guide)
- [Docker 部署](/zh-Hant/power-users/docker-deployment)
- [雲端部署](/zh-Hant/data-sync/cloud-deployment)
- [儲存庫版本資訊](https://github.com/dongdongbh/Mindwtr/tree/main/docs/release-notes)
- [語意化版本](https://semver.org/)
- [GitHub 預發布版本](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [Google Play 測試群組](https://support.google.com/googleplay/android-developer/answer/9845334)
- [Apple TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/)
- [Flathub beta 儲存庫](https://docs.flathub.org/docs/for-app-authors/maintenance)
- [Microsoft Store 套件發行小眾測試版](https://learn.microsoft.com/en-us/windows/apps/publish/package-flights)
