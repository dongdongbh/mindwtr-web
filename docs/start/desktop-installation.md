# Desktop Installation

Detailed installation instructions for all desktop platforms.

For release-candidate and beta builds, see [Join the Beta Channels](/start/beta-channels).

---

## Linux

From version 1.4.1, the AppImage, the `.deb` and `.rpm` files, and the APT and DNF repositories are available for two processor types: 64-bit Intel and AMD (`x86_64`, also called `amd64`) and 64-bit ARM (`arm64`, also called `aarch64`). The ARM files have `arm64` in their names. The Snap and the official AUR packages are for `x86_64` only.

### Arch Linux (AUR, Prebuilt)

[![AUR mindwtr-bin Version](https://img.shields.io/aur/version/mindwtr-bin?logo=arch-linux&logoColor=white&color=1793d1&label=mindwtr-bin)](https://aur.archlinux.org/packages/mindwtr-bin)

The easiest way to install on Arch-based distributions is the prebuilt AUR package:

```bash
# Using yay
yay -S mindwtr-bin

# Using paru
paru -S mindwtr-bin

# Using pamac (Manjaro)
pamac install mindwtr-bin
```

[AUR package: mindwtr-bin](https://aur.archlinux.org/packages/mindwtr-bin)

### Arch Linux (AUR, Build from Source)

A source-built package, `mindwtr`, also exists on the AUR. It is maintained by the community, not by the Mindwtr project, and it is not part of the Mindwtr release pipeline. Use `mindwtr-bin` unless you need to build locally.

#### Verify the official AUR packages

Mindwtr publishes two current AUR identities: `mindwtr-bin` (stable prebuilt) and [`mindwtr-beta-bin`](/start/beta-channels) (prerelease). A third name, `mindwtr-bin-beta`, is the previous beta identity; it is retired and no longer gets updates. Their package source must point to `github.com/dongdongbh/Mindwtr`, and the maintainer must be `dongdongbh`. Review every `PKGBUILD` and `.SRCINFO` change before building. New release checksum manifests are signed by key fingerprint `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`.

### Debian / Ubuntu

[![APT repo](https://img.shields.io/badge/APT_repo-Install-1f6feb?logo=debian&logoColor=white)](https://dongdongbh.github.io/Mindwtr/deb)

Add the APT repo (recommended):

```bash
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/mindwtr-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/mindwtr-archive-keyring.gpg] https://dongdongbh.github.io/Mindwtr/deb ./" | sudo tee /etc/apt/sources.list.d/mindwtr.list
sudo apt update
sudo apt install mindwtr
```

Manual install: download the `.deb` for your processor (`amd64` or `arm64`) from [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) and run `sudo dpkg -i mindwtr_*.deb`.

### Fedora / RHEL / openSUSE

[![RPM repo](https://img.shields.io/badge/RPM_repo-Install-ee0000?logo=redhat&logoColor=white)](https://dongdongbh.github.io/Mindwtr/rpm)

Add the DNF/YUM repo (recommended):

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

Manual install: download the `.rpm` for your processor (`x86_64` or `arm64`) from [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) and run `sudo rpm -i mindwtr-*.rpm`.

### Flatpak (Flathub)

[![Flathub](https://img.shields.io/badge/Flathub-Install-000000?logo=flathub&logoColor=white)](https://flathub.org/apps/tech.dongdongbh.mindwtr)

Install from Flathub:

```bash
flatpak install flathub tech.dongdongbh.mindwtr
```

Run it with:

```bash
flatpak run tech.dongdongbh.mindwtr
```

[Flathub listing](https://flathub.org/apps/tech.dongdongbh.mindwtr)

### Snap Store

[![Snap Store](https://img.shields.io/badge/Snap_Store-Install-82BEA0?logo=snapcraft&logoColor=white)](https://snapcraft.io/mindwtr)

Install from the Snap Store:

```bash
sudo snap install mindwtr
```

If `snap connections mindwtr` lists `audio-record`, run this command to allow microphone access.

```bash
sudo snap connect mindwtr:audio-record
```

[Snap Store listing](https://snapcraft.io/mindwtr)

### Nix / NixOS (community-maintained)

The [community-maintained Nix flake](https://github.com/TheRealGramdalf/mindwtr-flake) provides desktop, web and Cloud packages for `x86_64-linux`. It is maintained separately from official Mindwtr releases and is currently marked experimental by its maintainer.

With Nix flakes enabled, run the desktop app:

```bash
nix run github:therealgramdalf/mindwtr-flake
```

See the flake README for NixOS configuration and updates. Report packaging or build problems in the [flake repository](https://github.com/TheRealGramdalf/mindwtr-flake/issues).

### AppImage (Universal)

[![AppImage](https://img.shields.io/badge/AppImage-Download-2A6DB2?logo=appimage&logoColor=white)](https://appimage.github.io/Mindwtr/)

[AppImage catalog listing](https://appimage.github.io/Mindwtr/)

Works on most Linux distributions. Choose the file for your processor (`x86_64` or `arm64`):

```bash
# Download the versioned AppImage from:
# https://github.com/dongdongbh/Mindwtr/releases/latest

# Make executable
chmod +x Mindwtr-*.AppImage

# Run
./Mindwtr-*.AppImage
```

> **Tip:** Use [AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) for better desktop integration.

### Other Distributions

For other distributions, use the AppImage or build from source (see [Developer Guide](/developers/developer-guide)).

**Packaging Mindwtr?** From v1.3.8, a package that ships its own `mindwtr://` desktop entry can set `MINDWTR_SKIP_LINK_REGISTRATION=1` in its launcher. Mindwtr then does not write its own task-link handler to `~/.local/share/applications`. Without the variable, Mindwtr registers that handler at each launch so task links work for AppImage users.


---

## Windows

### Microsoft Store (Recommended)

[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-Install-0078D6?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare)

Install from the [Microsoft Store](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare).

### Microsoft Store Beta

You can test release candidates through the same Store installation. Email the Microsoft account address you use in the Store to [support@mindwtr.app](mailto:support@mindwtr.app), or share it in the [beta discussion](https://github.com/dongdongbh/Mindwtr/discussions/769), and I will add you to Mindwtr Beta. After enrollment and flight publication, check **Microsoft Store → Library** for updates. Keep your existing installation so your tasks and attachments stay in place. See [Join the Beta Channels](/start/beta-channels) for enrollment and leaving instructions.

### Winget

[![Winget Version](https://img.shields.io/winget/v/dongdongbh.Mindwtr?label=Winget&logo=windows&logoColor=white&color=00D2FF)](https://winstall.app/apps/dongdongbh.Mindwtr)

Winget is built into Windows 10 and 11. Install Mindwtr with:

```powershell
winget install dongdongbh.Mindwtr
```

### Chocolatey

[![Chocolatey Version](https://img.shields.io/chocolatey/v/mindwtr?label=Chocolatey&logo=chocolatey&logoColor=white&color=80B5E3)](https://community.chocolatey.org/packages/mindwtr)

If you use Chocolatey:

```powershell
choco install mindwtr
```

[Chocolatey package](https://community.chocolatey.org/packages/mindwtr)

### Scoop

[![Scoop Version](https://img.shields.io/scoop/v/mindwtr?bucket=extras&label=Scoop&logo=scoop&logoColor=white&color=E6E6E6)](https://github.com/ScoopInstaller/Extras/blob/master/bucket/mindwtr.json)

If you use Scoop:

```powershell
scoop bucket add extras
scoop install extras/mindwtr
```

### Installer (.exe)

1. Download the installer from [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Run the installer
3. Follow the installation wizard
4. Launch Mindwtr from the Start menu

### Portable

1. Download `mindwtr_<version>_windows_x64_portable.zip` from [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases).
2. Extract it to any writable folder.
3. Keep `portable.txt` next to `mindwtr.exe`.

Portable mode stores local state beside the executable:

- `profile/data/` for the SQLite DB, sync JSON, attachments, logs, snapshots, audio captures, and speech models
- `profile/config/` for `config.toml` and `secrets.toml`
- `profile/webview/` for the WebView2 browser profile (cache, local storage)

**Moving between portable and installed on Windows.** Since v1.3.2 the installed app uses the same `config\` and `data\` layout under `%APPDATA%\mindwtr`, so the two portable subfolders copy straight across; the WebView2 profile lives in `%LOCALAPPDATA%\tech.dongdongbh.mindwtr`. Close Mindwtr on both sides before copying.

| Portable | Installed |
| --- | --- |
| `profile\data\` (`mindwtr.db`, `data.json`, `attachments\`, logs, snapshots) | `%APPDATA%\mindwtr\data\` |
| `profile\config\config.toml` | `%APPDATA%\mindwtr\config\config.toml` |
| `profile\config\secrets.toml` | not a file: the installed app stores secrets in Windows Credential Manager, so re-enter the sync passphrase, Dropbox login, or API keys after moving |
| `profile\webview\` | `%LOCALAPPDATA%\tech.dongdongbh.mindwtr\` (cache only; safe to skip) |

Windows WebView2 is still required. Attachment files that a portable build older than v1.1.0 stored under `AppData\Roaming\mindwtr` are moved into the portable profile on first launch; when an installed Mindwtr shares the machine they are copied instead, so both installs keep working.

---

## macOS

### Mac App Store (Recommended)

[![Mac App Store](https://img.shields.io/badge/Mac_App_Store-Install-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

Install from the Mac App Store:

[Mindwtr on the Mac App Store](https://apps.apple.com/app/mindwtr/id6758597144)

Use this option if you want store-managed updates and the signed App Store build.

### TestFlight Beta

[![TestFlight beta](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

Join the macOS beta through TestFlight:

[Mindwtr TestFlight beta](https://testflight.apple.com/join/7SMJCTSR)

More beta channels and leave-beta instructions are covered in [Join the Beta Channels](/start/beta-channels).

### Homebrew

[![Homebrew Cask Version](https://img.shields.io/homebrew/cask/v/mindwtr?label=Homebrew&logo=homebrew&logoColor=white)](https://formulae.brew.sh/cask/mindwtr)

Install using [Homebrew](https://brew.sh/):

```bash
brew install --cask mindwtr
```

### Disk Image (.dmg)

1. Download the `.dmg` from [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Open the disk image
3. Drag Mindwtr to your Applications folder
4. Launch from Applications or Spotlight

---

## Verifying Downloads

Every GitHub release includes a `SHA256SUMS` checksum manifest and a detached PGP signature `SHA256SUMS.asc` covering it. They are signed with the same key that signs the APT and RPM repositories, published at `https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key`:

- Key: Mindwtr Bot (RSA 4096)
- Fingerprint: `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`

The same key is also published on the `keys.openpgp.org` keyserver, independent of GitHub's infrastructure — fetch it from both sources and confirm they show the identical fingerprint above.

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

`gpg --verify` must report a good signature from the fingerprint above. On macOS, use `shasum -a 256 --check --ignore-missing SHA256SUMS` for the checksum step.

---

## Data Location

After installation, your data is stored at:

| Platform    | SQLite DB                                     | Sync JSON                                    |
| ----------- | --------------------------------------------- | -------------------------------------------- |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`            | `~/.local/share/mindwtr/data.json`           |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                 | `%APPDATA%/mindwtr/data/data.json`                |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db` | `~/Library/Application Support/mindwtr/data/data.json` |

Flatpak installs use sandboxed XDG paths under `~/.var/app/tech.dongdongbh.mindwtr/`. The database is at `~/.var/app/tech.dongdongbh.mindwtr/data/mindwtr/mindwtr.db`.

Config is stored separately:

| Platform    | Location                                       |
| ----------- | ---------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`                |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`                |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

Before v1.3.2, Windows and macOS kept all of these files directly in the `mindwtr` folder. The first start of v1.3.2 moves them into `config/` and `data/` and leaves everything else in the folder alone. Going back to an older version after that is not supported: it only looks in the old place.

---

## Updating

Update checks are channel-aware: Mindwtr detects how it was installed, compares against the version published for that channel, and points you to that channel's update path.

- **Microsoft Store, Winget, Chocolatey, Homebrew, AUR**: the update reminder only appears once your channel has the new version; update with your package manager as usual (for example `winget upgrade dongdongbh.Mindwtr`, `choco upgrade mindwtr`, `brew upgrade --cask mindwtr`).
- **Scoop**: Mindwtr makes no automatic update checks at all, since any bucket can carry the manifest and Scoop owns updates (`scoop update mindwtr`). The manual check in Settings → About still works.
- **Flatpak, Snap, and the app stores' auto-update**: updates arrive automatically, so Mindwtr stays quiet.
- **Direct download, portable, AppImage, .deb/.rpm**: check in Settings → About → Check for Updates, then select **Download**. On Windows and Linux, Mindwtr downloads the file for your processor, checks it against the `SHA256SUMS` list of the release, and saves it in your Downloads folder. Install it over your existing installation. If the file does not match, Mindwtr saves nothing and tells you. If the check cannot run, Mindwtr says so, and a second press downloads the file in your browser without the check. On macOS, the button opens the Homebrew page. You can also download every version from [Releases](https://github.com/dongdongbh/Mindwtr/releases).

Your data is preserved between updates.

---

## Uninstalling

### Linux (Package Manager)
```bash
# AUR
yay -R mindwtr-bin

# Debian/Ubuntu
sudo dpkg -r mindwtr

# Flatpak
flatpak uninstall tech.dongdongbh.mindwtr
```

### Windows
Use "Add or Remove Programs" in Windows Settings.

### macOS
Drag Mindwtr from Applications to Trash.

### Data Cleanup
To remove all data, delete both the config and data directories:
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

## Troubleshooting

### App Won't Start (Linux)

Ensure WebKitGTK is installed:
```bash
# Arch
sudo pacman -S webkit2gtk-4.1

# Debian/Ubuntu
sudo apt install libwebkit2gtk-4.1-0
```

### WebView2 Missing (Windows)

Mindwtr on Windows draws its window with Microsoft's WebView2 runtime. Windows 10 and 11 usually include it. If it is missing, the installer tries to download it during setup, which fails without internet access or when Microsoft's download site is blocked. Install the **Evergreen Standalone Installer** (x64) from [Microsoft's WebView2 page](https://developer.microsoft.com/microsoft-edge/webview2/), then run the Mindwtr installer again. The portable ZIP never installs WebView2, so install it first for the portable build too.

### Missing Icons

Install a complete icon theme:
```bash
sudo pacman -S papirus-icon-theme
```

### Blank Window

Try running with GPU disabled:
```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 mindwtr
```

---

## See Also

- [Getting Started](/start/getting-started)
- [User Guide Desktop](/use/desktop)
- [Data and Sync](/data-sync/)
