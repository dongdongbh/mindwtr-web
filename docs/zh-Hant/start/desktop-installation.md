# 桌面版安裝

各桌面平台的詳細安裝說明。

若要使用候選發行版與測試版組建，請參閱[加入測試版管道](/zh-Hant/start/beta-channels)。

---

## Linux

從 1.4.1 版起，AppImage、`.deb` 與 `.rpm` 檔案，以及 APT 與 DNF 儲存庫皆提供兩種處理器版本：64 位元 Intel 與 AMD（`x86_64`，亦稱 `amd64`）以及 64 位元 ARM（`arm64`，亦稱 `aarch64`）。ARM 檔案的名稱中會帶有 `arm64`。Snap 與官方 AUR 套件僅適用於 `x86_64`。

### Arch Linux（AUR，預先建置）

[![AUR mindwtr-bin Version](https://img.shields.io/aur/version/mindwtr-bin?logo=arch-linux&logoColor=white&color=1793d1&label=mindwtr-bin)](https://aur.archlinux.org/packages/mindwtr-bin)

在 Arch 系列發行版上，最簡單的安裝方式是使用預先建置的 AUR 套件：

```bash
# Using yay
yay -S mindwtr-bin

# Using paru
paru -S mindwtr-bin

# Using pamac (Manjaro)
pamac install mindwtr-bin
```

[AUR 套件：mindwtr-bin](https://aur.archlinux.org/packages/mindwtr-bin)

### Arch Linux（AUR，從原始碼建置）

AUR 上另有一個從原始碼建置的套件 `mindwtr`。它由社群維護，並非由 Mindwtr 專案維護，也不屬於 Mindwtr 的發行流程。除非你需要在本機建置，否則請使用 `mindwtr-bin`。

#### 驗證官方 AUR 套件

Mindwtr 目前發行兩個 AUR 套件識別：`mindwtr-bin`（穩定版預先建置套件）與 [`mindwtr-beta-bin`](/zh-Hant/start/beta-channels)（預發行版）。第三個名稱 `mindwtr-bin-beta` 是舊的測試版識別，現已停用，不再收到更新。套件來源必須指向 `github.com/dongdongbh/Mindwtr`，維護者必須是 `dongdongbh`。建置前請檢查 `PKGBUILD` 與 `.SRCINFO` 的每項變更。新的發行校驗和資訊清單使用指紋為 `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D` 的金鑰簽署。

### Debian / Ubuntu

[![APT repo](https://img.shields.io/badge/APT_repo-Install-1f6feb?logo=debian&logoColor=white)](https://dongdongbh.github.io/Mindwtr/deb)

加入 APT 儲存庫（建議）：

```bash
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/mindwtr-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/mindwtr-archive-keyring.gpg] https://dongdongbh.github.io/Mindwtr/deb ./" | sudo tee /etc/apt/sources.list.d/mindwtr.list
sudo apt update
sudo apt install mindwtr
```

手動安裝：從 [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) 下載適用於你的處理器（`amd64` 或 `arm64`）的 `.deb`，再執行 `sudo dpkg -i mindwtr_*.deb`。

### Fedora / RHEL / openSUSE

[![RPM repo](https://img.shields.io/badge/RPM_repo-Install-ee0000?logo=redhat&logoColor=white)](https://dongdongbh.github.io/Mindwtr/rpm)

加入 DNF/YUM 儲存庫（建議）：

```bash
cat <<'EOF' | sudo tee /etc/yum.repos.d/mindwtr.repo
[mindwtr]
name=Mindwtr Repository
baseurl=https://dongdongbh.github.io/Mindwtr/rpm
enabled=1
gpgcheck=0
repo_gpgcheck=1
gpgkey=https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key
EOF

sudo dnf install mindwtr
```

手動安裝：從 [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) 下載適用於你的處理器（`x86_64` 或 `arm64`）的 `.rpm`，再執行 `sudo rpm -i mindwtr-*.rpm`。

### Flatpak（Flathub）

[![Flathub](https://img.shields.io/badge/Flathub-Install-000000?logo=flathub&logoColor=white)](https://flathub.org/apps/tech.dongdongbh.mindwtr)

從 Flathub 安裝：

```bash
flatpak install flathub tech.dongdongbh.mindwtr
```

啟動方式：

```bash
flatpak run tech.dongdongbh.mindwtr
```

[Flathub 頁面](https://flathub.org/apps/tech.dongdongbh.mindwtr)

### Snap Store

[![Snap Store](https://img.shields.io/badge/Snap_Store-Install-82BEA0?logo=snapcraft&logoColor=white)](https://snapcraft.io/mindwtr)

從 Snap Store 安裝：

```bash
sudo snap install mindwtr
```

如果 `snap connections mindwtr` 列出 `audio-record`，請執行以下指令以允許存取麥克風。

```bash
sudo snap connect mindwtr:audio-record
```

[Snap Store 頁面](https://snapcraft.io/mindwtr)

### Nix / NixOS（社群維護）

[社群維護的 Nix flake](https://github.com/TheRealGramdalf/mindwtr-flake) 提供適用於 `x86_64-linux` 的桌面、Web 和 Cloud 套件。它獨立於 Mindwtr 官方發布維護，目前維護者將其標記為實驗性。

啟用 Nix flakes 後，可執行桌面應用程式：

```bash
nix run github:therealgramdalf/mindwtr-flake
```

NixOS 設定和更新方法請參閱 flake 的 README。套件或建置問題請提交到 [flake 儲存庫](https://github.com/TheRealGramdalf/mindwtr-flake/issues)。

### AppImage（通用）

[![AppImage](https://img.shields.io/badge/AppImage-Download-2A6DB2?logo=appimage&logoColor=white)](https://appimage.github.io/Mindwtr/)

[AppImage 應用程式目錄](https://appimage.github.io/Mindwtr/)

可在大多數 Linux 發行版上運作。請選擇適用於你的處理器（`x86_64` 或 `arm64`）的檔案：

```bash
# Download the versioned AppImage from:
# https://github.com/dongdongbh/Mindwtr/releases/latest

# Make executable
chmod +x Mindwtr-*.AppImage

# Run
./Mindwtr-*.AppImage
```

> **提示**：使用 [AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) 可獲得更好的桌面整合。

### 其他發行版

其他發行版請使用 AppImage，或從原始碼建置（請參閱[開發者指南](/zh-Hant/developers/developer-guide)）。

**要打包 Mindwtr？** 從 v1.3.8 起，自帶 `mindwtr://` 桌面項目的套件可以在啟動器中設定 `MINDWTR_SKIP_LINK_REGISTRATION=1`。這樣 Mindwtr 不會再向 `~/.local/share/applications` 寫入自己的任務連結處理程式。未設定該變數時，Mindwtr 每次啟動都會註冊這個處理程式，讓 AppImage 使用者也能開啟任務連結。


---

## Windows

### Microsoft Store（建議）

[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-Install-0078D6?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare)

從 [Microsoft Store](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare) 安裝。

### Microsoft Store 測試版

你可以在現有商店安裝上測試候選版本。請將商店中使用的 Microsoft 帳號信箱寄至 [support@mindwtr.app](mailto:support@mindwtr.app)，或在[測試版討論](https://github.com/dongdongbh/Mindwtr/discussions/769)中留言，我會將你加入 Mindwtr Beta。加入群組且測試套件發布後，在 **Microsoft Store → 媒體櫃**中檢查更新。請保留現有安裝，以保留任務與附件。加入和退出的說明請參閱[加入 Beta 管道](/zh-Hant/start/beta-channels)。

### Winget

[![Winget Version](https://img.shields.io/winget/v/dongdongbh.Mindwtr?label=Winget&logo=windows&logoColor=white&color=00D2FF)](https://winstall.app/apps/dongdongbh.Mindwtr)

Windows 10 與 11 已內建 Winget。使用以下命令安裝 Mindwtr：

```powershell
winget install dongdongbh.Mindwtr
```

### Chocolatey

[![Chocolatey Version](https://img.shields.io/chocolatey/v/mindwtr?label=Chocolatey&logo=chocolatey&logoColor=white&color=80B5E3)](https://community.chocolatey.org/packages/mindwtr)

若使用 Chocolatey：

```powershell
choco install mindwtr
```

[Chocolatey 套件](https://community.chocolatey.org/packages/mindwtr)

### Scoop

[![Scoop Version](https://img.shields.io/scoop/v/mindwtr?bucket=extras&label=Scoop&logo=scoop&logoColor=white&color=E6E6E6)](https://github.com/ScoopInstaller/Extras/blob/master/bucket/mindwtr.json)

若使用 Scoop：

```powershell
scoop bucket add extras
scoop install extras/mindwtr
```

### 安裝程式（.exe）

1. 從 [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) 下載安裝程式
2. 執行安裝程式
3. 依照安裝精靈操作
4. 從「開始」功能表啟動 Mindwtr

### 可攜式版本

1. 從 [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) 下載 `mindwtr_<version>_windows_x64_portable.zip`。
2. 解壓縮至任何可寫入的資料夾。
3. 將 `portable.txt` 保留在 `mindwtr.exe` 旁。

可攜式模式會將本機狀態儲存在執行檔旁：

- `profile/data/`：SQLite DB、同步 JSON、附件、日誌、快照、音訊收集內容與語音模型
- `profile/config/`：`config.toml` 與 `secrets.toml`
- `profile/webview/`：WebView2 瀏覽器設定檔（快取、本機儲存空間）

**在 Windows 上於可攜版與安裝版之間搬移。** 從 v1.3.2 起，安裝版在 `%APPDATA%\mindwtr` 下也使用同樣的 `config\` 和 `data\` 結構，所以可攜版的兩個子資料夾可以直接複製過去；WebView2 設定檔位於 `%LOCALAPPDATA%\tech.dongdongbh.mindwtr`。複製前請先關閉兩邊的 Mindwtr。

| 可攜版 | 安裝版 |
| --- | --- |
| `profile\data\`（`mindwtr.db`、`data.json`、`attachments\`、記錄、快照） | `%APPDATA%\mindwtr\data\` |
| `profile\config\config.toml` | `%APPDATA%\mindwtr\config\config.toml` |
| `profile\config\secrets.toml` | 沒有對應檔案：安裝版把密鑰存在 Windows 認證管理員中，搬移後需要重新輸入同步密語、Dropbox 登入或 API 金鑰 |
| `profile\webview\` | `%LOCALAPPDATA%\tech.dongdongbh.mindwtr\`（只是快取，可以不複製） |

仍須安裝 Windows WebView2。v1.1.0 以前的可攜式組建若曾將附件存於 `AppData\Roaming\mindwtr`，第一次啟動時會將附件移至可攜式設定檔；如果同一部電腦也安裝了 Mindwtr，附件則會改為複製，讓兩種安裝都能繼續運作。

---

## macOS

### Mac App Store（建議）

[![Mac App Store](https://img.shields.io/badge/Mac_App_Store-Install-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

從 Mac App Store 安裝：

[Mac App Store 上的 Mindwtr](https://apps.apple.com/app/mindwtr/id6758597144)

若想使用由商店管理的更新與經簽署的 App Store 組建，請選擇此方式。

### TestFlight 測試版

[![TestFlight beta](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

透過 TestFlight 加入 macOS 測試版：

[Mindwtr TestFlight 測試版](https://testflight.apple.com/join/7SMJCTSR)

其他測試版管道與退出方式，請參閱[加入測試版管道](/zh-Hant/start/beta-channels)。

### Homebrew

[![Homebrew Cask Version](https://img.shields.io/homebrew/cask/v/mindwtr?label=Homebrew&logo=homebrew&logoColor=white)](https://formulae.brew.sh/cask/mindwtr)

使用 [Homebrew](https://brew.sh/) 安裝：

```bash
brew install --cask mindwtr
```

### 磁碟映像檔（.dmg）

1. 從 [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) 下載 `.dmg`
2. 開啟磁碟映像檔
3. 將 Mindwtr 拖入「應用程式」資料夾
4. 從「應用程式」或 Spotlight 啟動

---

## 驗證下載檔案

每個 GitHub 發布版本都包含一份 `SHA256SUMS` 校驗和清單以及覆蓋它的分離式 PGP 簽章 `SHA256SUMS.asc`。它們與 APT 和 RPM 儲存庫使用同一把金鑰簽署，金鑰發布於 `https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key`：

- 金鑰：Mindwtr Bot（RSA 4096）
- 指紋：`0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`

同一金鑰也發佈在獨立於 GitHub 基礎設施的 `keys.openpgp.org` 金鑰伺服器上——請從兩個來源分別取得，並確認兩者顯示的指紋與上文一致。

```bash
# Import the signing key
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | gpg --import

# Or fetch it from the keys.openpgp.org keyserver (independent second source)
gpg --keyserver hkps://keys.openpgp.org --recv-keys 0358999BBE704F588B9094979E553245CB17047D

# Verify the manifest signature
gpg --verify SHA256SUMS.asc SHA256SUMS

# Check the file you downloaded against the manifest
sha256sum --check --ignore-missing SHA256SUMS
```

`gpg --verify` 必須回報來自上述指紋的有效簽章。在 macOS 上，校驗和步驟請使用 `shasum -a 256 --check --ignore-missing SHA256SUMS`。

---

## 資料位置

安裝後，資料會儲存於：

| 平台        | SQLite DB                                         | 同步 JSON                                        |
| ----------- | ------------------------------------------------- | ------------------------------------------------ |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`               | `~/.local/share/mindwtr/data.json`               |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                    | `%APPDATA%/mindwtr/data/data.json`                    |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db` | `~/Library/Application Support/mindwtr/data/data.json` |

Flatpak 安裝使用 `~/.var/app/tech.dongdongbh.mindwtr/` 下的沙盒 XDG 路徑。資料庫位於 `~/.var/app/tech.dongdongbh.mindwtr/data/mindwtr/mindwtr.db`。

設定另外儲存於：

| 平台        | 位置                                           |
| ----------- | ---------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`                |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`                |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

v1.3.2 之前，Windows 和 macOS 把這些檔案都直接放在 `mindwtr` 資料夾裡。v1.3.2 首次啟動時會把它們移到 `config/` 和 `data/` 中，資料夾裡的其他內容不會被更動。之後不支援退回舊版本：舊版本只會在原來的位置尋找。

---

## 更新

更新檢查會辨識發行管道：Mindwtr 會偵測安裝方式、比對該管道發布的版本，再引導你採用該管道的更新方式。

- **Microsoft Store、Winget、Chocolatey、Homebrew、AUR**：只有你的管道已有新版本時，才會顯示更新提醒；請照常使用套件管理器更新（例如 `winget upgrade dongdongbh.Mindwtr`、`choco upgrade mindwtr`、`brew upgrade --cask mindwtr`）。
- **Scoop**：Mindwtr 完全不會自動檢查更新，因為任何 bucket 都可能提供 manifest，且更新由 Scoop 負責（`scoop update mindwtr`）。仍可在「設定 → 關於」中手動檢查。
- **Flatpak、Snap 與應用程式商店的自動更新**：更新會自動送達，因此 Mindwtr 不會顯示提醒。
- **直接下載、可攜式版本、AppImage、.deb/.rpm**：請在「設定 → 關於 → 檢查更新」中檢查，然後選擇**下載**。在 Windows 與 Linux 上，Mindwtr 會下載適用於你的處理器的檔案，比對該發布版本的 `SHA256SUMS` 清單，並儲存在你的「下載」資料夾中。請覆蓋你的現有安裝進行安裝。若檔案不相符，Mindwtr 不會儲存任何內容，並會通知你。若無法執行檢查，Mindwtr 會告知此情況，再按一次會在你的瀏覽器中下載檔案，不進行檢查。在 macOS 上，此按鈕會開啟 Homebrew 頁面。你也可以從 [Releases](https://github.com/dongdongbh/Mindwtr/releases) 下載各個版本。

更新時會保留你的資料。

---

## 解除安裝

### Linux（套件管理器）
```bash
# AUR
yay -R mindwtr-bin

# Debian/Ubuntu
sudo dpkg -r mindwtr

# Flatpak
flatpak uninstall tech.dongdongbh.mindwtr
```

### Windows
使用 Windows 設定中的「新增或移除程式」。

### macOS
將「應用程式」中的 Mindwtr 拖入垃圾桶。

### 清除資料
若要移除所有資料，請刪除設定與資料目錄：
```bash
# Linux
rm -rf ~/.config/mindwtr
rm -rf ~/.local/share/mindwtr

# macOS
rm -rf ~/Library/Application\ Support/mindwtr

# Windows (PowerShell)
Remove-Item -Recurse -Force "$env:APPDATA\\mindwtr"
```

---

## 疑難排解

### 應用程式無法啟動（Linux）

請確認已安裝 WebKitGTK：
```bash
# Arch
sudo pacman -S webkit2gtk-4.1

# Debian/Ubuntu
sudo apt install libwebkit2gtk-4.1-0
```

### 缺少 WebView2（Windows）

Mindwtr 在 Windows 上使用 Microsoft 的 WebView2 執行階段繪製視窗。Windows 10 和 11 通常已內建。若缺少，安裝程式會在安裝時嘗試下載；沒有網路或 Microsoft 下載網站遭封鎖時會失敗。請從 [Microsoft 的 WebView2 頁面](https://developer.microsoft.com/microsoft-edge/webview2/) 安裝 **Evergreen Standalone Installer**（x64），然後重新執行 Mindwtr 安裝程式。可攜版 ZIP 從不安裝 WebView2，因此使用可攜版時也請先安裝。

### 圖示缺失

請安裝完整的圖示主題：
```bash
sudo pacman -S papirus-icon-theme
```

### 空白視窗

嘗試停用 GPU 後執行：
```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 mindwtr
```

---

## 另請參閱

- [開始使用](/zh-Hant/start/getting-started)
- [桌面版使用指南](/zh-Hant/use/desktop)
- [資料與同步](/zh-Hant/data-sync/)
