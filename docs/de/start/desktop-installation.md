# Desktop-Installation

Ausführliche Installationsanweisungen für alle Desktop-Plattformen.

Informationen zu Release-Candidate- und Beta-Builds finden Sie unter [An den Beta-Kanälen teilnehmen](/de/start/beta-channels).

---

## Linux

Ab Version 1.4.1 stehen das AppImage, die `.deb`- und `.rpm`-Dateien sowie die APT- und DNF-Repositories für zwei Prozessortypen bereit: 64-Bit-Intel und -AMD (`x86_64`, auch `amd64` genannt) sowie 64-Bit-ARM (`arm64`, auch `aarch64` genannt). Die ARM-Dateien tragen `arm64` im Dateinamen. Das Snap-Paket und die offiziellen AUR-Pakete gibt es nur für `x86_64`.

### Arch Linux (AUR, vorgefertigt)

[![AUR mindwtr-bin Version](https://img.shields.io/aur/version/mindwtr-bin?logo=arch-linux&logoColor=white&color=1793d1&label=mindwtr-bin)](https://aur.archlinux.org/packages/mindwtr-bin)

Am einfachsten installieren Sie Mindwtr auf Arch-basierten Distributionen über das vorgefertigte AUR-Paket:

```bash
# Using yay
yay -S mindwtr-bin

# Using paru
paru -S mindwtr-bin

# Using pamac (Manjaro)
pamac install mindwtr-bin
```

[AUR-Paket: mindwtr-bin](https://aur.archlinux.org/packages/mindwtr-bin)

### Arch Linux (AUR, aus dem Quellcode bauen)

Im AUR gibt es außerdem ein aus dem Quellcode gebautes Paket namens `mindwtr`. Es wird von der Community gepflegt, nicht vom Mindwtr-Projekt, und ist nicht Teil des Mindwtr-Release-Prozesses. Verwenden Sie `mindwtr-bin`, sofern Sie nicht lokal bauen müssen.

#### Offizielle AUR-Pakete prüfen

Mindwtr veröffentlicht zwei aktuelle AUR-Paketnamen: `mindwtr-bin` (vorgefertigte stabile Version) und [`mindwtr-beta-bin`](/de/start/beta-channels) (Vorabversion). Ein dritter Name, `mindwtr-bin-beta`, ist die frühere Beta-Kennung; er wird nicht mehr gepflegt und erhält keine Updates mehr. Die Paketquelle muss auf `github.com/dongdongbh/Mindwtr` verweisen, und der Maintainer muss `dongdongbh` sein. Prüfen Sie jede Änderung an `PKGBUILD` und `.SRCINFO` vor dem Build. Neue Prüfsummen-Manifeste werden mit dem Schlüssel `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D` signiert.

### Debian / Ubuntu

[![APT repo](https://img.shields.io/badge/APT_repo-Install-1f6feb?logo=debian&logoColor=white)](https://dongdongbh.github.io/Mindwtr/deb)

APT-Repository hinzufügen (empfohlen):

```bash
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/mindwtr-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/mindwtr-archive-keyring.gpg] https://dongdongbh.github.io/Mindwtr/deb ./" | sudo tee /etc/apt/sources.list.d/mindwtr.list
sudo apt update
sudo apt install mindwtr
```

Manuelle Installation: Laden Sie die `.deb`-Datei für Ihren Prozessor (`amd64` oder `arm64`) von [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) herunter und führen Sie `sudo dpkg -i mindwtr_*.deb` aus.

### Fedora / RHEL / openSUSE

[![RPM repo](https://img.shields.io/badge/RPM_repo-Install-ee0000?logo=redhat&logoColor=white)](https://dongdongbh.github.io/Mindwtr/rpm)

DNF-/YUM-Repository hinzufügen (empfohlen):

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

Manuelle Installation: Laden Sie die `.rpm`-Datei für Ihren Prozessor (`x86_64` oder `arm64`) von [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) herunter und führen Sie `sudo rpm -i mindwtr-*.rpm` aus.

### Flatpak (Flathub)

[![Flathub](https://img.shields.io/badge/Flathub-Install-000000?logo=flathub&logoColor=white)](https://flathub.org/apps/tech.dongdongbh.mindwtr)

Von Flathub installieren:

```bash
flatpak install flathub tech.dongdongbh.mindwtr
```

Starten mit:

```bash
flatpak run tech.dongdongbh.mindwtr
```

[Flathub-Eintrag](https://flathub.org/apps/tech.dongdongbh.mindwtr)

### Snap Store

[![Snap Store](https://img.shields.io/badge/Snap_Store-Install-82BEA0?logo=snapcraft&logoColor=white)](https://snapcraft.io/mindwtr)

Aus dem Snap Store installieren:

```bash
sudo snap install mindwtr
```

Wenn `snap connections mindwtr` den Anschluss `audio-record` anzeigt, erlaube mit diesem Befehl den Zugriff auf das Mikrofon.

```bash
sudo snap connect mindwtr:audio-record
```

[Snap-Store-Eintrag](https://snapcraft.io/mindwtr)

### Nix / NixOS (Community-Paket)

Das [von der Community gepflegte Nix-Flake](https://github.com/TheRealGramdalf/mindwtr-flake) bietet Desktop-, Web- und Cloud-Pakete für `x86_64-linux`. Es wird unabhängig von den offiziellen Mindwtr-Releases gepflegt und vom Maintainer derzeit als experimentell bezeichnet.

Mit aktivierten Nix-Flakes starten Sie die Desktop-App so:

```bash
nix run github:therealgramdalf/mindwtr-flake
```

Die README des Flakes beschreibt die NixOS-Konfiguration und Updates. Melden Sie Paketierungs- oder Build-Probleme im [Flake-Repository](https://github.com/TheRealGramdalf/mindwtr-flake/issues).

### AppImage (universell)

[![AppImage](https://img.shields.io/badge/AppImage-Download-2A6DB2?logo=appimage&logoColor=white)](https://appimage.github.io/Mindwtr/)

[Eintrag im AppImage-Katalog](https://appimage.github.io/Mindwtr/)

Funktioniert auf den meisten Linux-Distributionen. Wählen Sie die Datei für Ihren Prozessor (`x86_64` oder `arm64`):

```bash
# Download the versioned AppImage from:
# https://github.com/dongdongbh/Mindwtr/releases/latest

# Make executable
chmod +x Mindwtr-*.AppImage

# Run
./Mindwtr-*.AppImage
```

> **Tipp:** Verwenden Sie [AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) für eine bessere Desktop-Integration.

### Andere Distributionen

Verwenden Sie für andere Distributionen das AppImage oder bauen Sie Mindwtr aus dem Quellcode (siehe [Entwicklerhandbuch](/de/developers/developer-guide)).

**Mindwtr paketieren?** Ab v1.3.8 kann ein Paket, das einen eigenen Desktop-Eintrag für `mindwtr://` mitliefert, im Starter `MINDWTR_SKIP_LINK_REGISTRATION=1` setzen. Mindwtr schreibt dann keinen eigenen Handler für Aufgabenlinks nach `~/.local/share/applications`. Ohne die Variable registriert Mindwtr diesen Handler bei jedem Start, damit Aufgabenlinks auch mit dem AppImage funktionieren.


---

## Windows

### Microsoft Store (empfohlen)

[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-Install-0078D6?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare)

Installieren Sie Mindwtr aus dem [Microsoft Store](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare).

### Microsoft-Store-Beta

Sie können Release Candidates mit derselben Store-Installation testen. Senden Sie die E-Mail-Adresse Ihres Store-Microsoft-Kontos an [support@mindwtr.app](mailto:support@mindwtr.app) oder teilen Sie sie in der [Beta-Diskussion](https://github.com/dongdongbh/Mindwtr/discussions/769), damit ich Sie zu Mindwtr Beta hinzufügen kann. Nach Aufnahme und Veröffentlichung des Flights suchen Sie unter **Microsoft Store → Bibliothek** nach Updates. Behalten Sie Ihre Installation, damit Aufgaben und Anhänge erhalten bleiben. Hinweise zum Beitritt und Austritt finden Sie unter [Beta-Kanälen beitreten](/de/start/beta-channels).

### Winget

[![Winget Version](https://img.shields.io/winget/v/dongdongbh.Mindwtr?label=Winget&logo=windows&logoColor=white&color=00D2FF)](https://winstall.app/apps/dongdongbh.Mindwtr)

Winget ist in Windows 10 und 11 integriert. Installieren Sie Mindwtr mit:

```powershell
winget install dongdongbh.Mindwtr
```

### Chocolatey

[![Chocolatey Version](https://img.shields.io/chocolatey/v/mindwtr?label=Chocolatey&logo=chocolatey&logoColor=white&color=80B5E3)](https://community.chocolatey.org/packages/mindwtr)

Wenn Sie Chocolatey verwenden:

```powershell
choco install mindwtr
```

[Chocolatey-Paket](https://community.chocolatey.org/packages/mindwtr)

### Scoop

[![Scoop Version](https://img.shields.io/scoop/v/mindwtr?bucket=extras&label=Scoop&logo=scoop&logoColor=white&color=E6E6E6)](https://github.com/ScoopInstaller/Extras/blob/master/bucket/mindwtr.json)

Wenn Sie Scoop verwenden:

```powershell
scoop bucket add extras
scoop install extras/mindwtr
```

### Installationsprogramm (.exe)

1. Laden Sie das Installationsprogramm von [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) herunter.
2. Führen Sie das Installationsprogramm aus.
3. Folgen Sie dem Installationsassistenten.
4. Starten Sie Mindwtr über das Startmenü.

### Portable Version

1. Laden Sie `mindwtr_<version>_windows_x64_portable.zip` von [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) herunter.
2. Entpacken Sie die Datei in einen beliebigen beschreibbaren Ordner.
3. Lassen Sie `portable.txt` neben `mindwtr.exe` liegen.

Der portable Modus speichert den lokalen Zustand neben der ausführbaren Datei:

- `profile/data/` für SQLite-Datenbank, Synchronisierungs-JSON, Anhänge, Protokolle, Momentaufnahmen, Audioaufnahmen und Sprachmodelle
- `profile/config/` für `config.toml` und `secrets.toml`
- `profile/webview/` für das WebView2-Browserprofil (Cache, lokaler Speicher)

**Wechsel zwischen portabler und installierter Version unter Windows.** Seit v1.3.2 verwendet die installierte App dieselbe Aufteilung in `config\` und `data\` unter `%APPDATA%\mindwtr`, daher lassen sich die zwei portablen Unterordner direkt hinüberkopieren; das WebView2-Profil liegt unter `%LOCALAPPDATA%\tech.dongdongbh.mindwtr`. Schließen Sie Mindwtr auf beiden Seiten, bevor Sie kopieren.

| Portabel | Installiert |
| --- | --- |
| `profile\data\` (`mindwtr.db`, `data.json`, `attachments\`, Protokolle, Snapshots) | `%APPDATA%\mindwtr\data\` |
| `profile\config\config.toml` | `%APPDATA%\mindwtr\config\config.toml` |
| `profile\config\secrets.toml` | keine Datei: die installierte App speichert Geheimnisse in der Windows-Anmeldeinformationsverwaltung; Sync-Passphrase, Dropbox-Anmeldung oder API-Schlüssel nach dem Umzug erneut eingeben |
| `profile\webview\` | `%LOCALAPPDATA%\tech.dongdongbh.mindwtr\` (nur Cache; kann entfallen) |

Windows WebView2 ist weiterhin erforderlich. Anhangsdateien, die ein portabler Build vor v1.1.0 unter `AppData\Roaming\mindwtr` gespeichert hat, werden beim ersten Start in das portable Profil verschoben. Wenn auf demselben Rechner eine installierte Mindwtr-Version vorhanden ist, werden sie stattdessen kopiert, damit beide Installationen weiter funktionieren.

---

## macOS

### Mac App Store (empfohlen)

[![Mac App Store](https://img.shields.io/badge/Mac_App_Store-Install-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

Aus dem Mac App Store installieren:

[Mindwtr im Mac App Store](https://apps.apple.com/app/mindwtr/id6758597144)

Verwenden Sie diese Option, wenn Sie vom Store verwaltete Aktualisierungen und den signierten App-Store-Build wünschen.

### TestFlight-Beta

[![TestFlight beta](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

Nehmen Sie über TestFlight an der macOS-Beta teil:

[Mindwtr-TestFlight-Beta](https://testflight.apple.com/join/7SMJCTSR)

Weitere Beta-Kanäle und Anweisungen zum Verlassen der Beta finden Sie unter [An den Beta-Kanälen teilnehmen](/de/start/beta-channels).

### Homebrew

[![Homebrew Cask Version](https://img.shields.io/homebrew/cask/v/mindwtr?label=Homebrew&logo=homebrew&logoColor=white)](https://formulae.brew.sh/cask/mindwtr)

Mit [Homebrew](https://brew.sh/) installieren:

```bash
brew install --cask mindwtr
```

### Disk-Image (.dmg)

1. Laden Sie die `.dmg`-Datei von [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) herunter.
2. Öffnen Sie das Disk-Image.
3. Ziehen Sie Mindwtr in Ihren Programme-Ordner.
4. Starten Sie die App aus „Programme“ oder über Spotlight.

---

## Downloads überprüfen

Jedes GitHub-Release enthält ein `SHA256SUMS`-Prüfsummen-Manifest und eine separate PGP-Signatur `SHA256SUMS.asc` dafür. Signiert wird mit demselben Schlüssel wie die APT- und RPM-Repositories, veröffentlicht unter `https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key`:

- Schlüssel: Mindwtr Bot (RSA 4096)
- Fingerabdruck: `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`

Derselbe Schlüssel ist zusätzlich auf dem Schlüsselserver `keys.openpgp.org` veröffentlicht, unabhängig von GitHubs Infrastruktur — beziehen Sie ihn aus beiden Quellen und prüfen Sie, dass beide den oben genannten Fingerabdruck zeigen.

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

`gpg --verify` muss eine gültige Signatur mit dem obigen Fingerabdruck melden. Unter macOS verwenden Sie für den Prüfsummen-Schritt `shasum -a 256 --check --ignore-missing SHA256SUMS`.

---

## Speicherort der Daten

Nach der Installation werden Ihre Daten hier gespeichert:

| Plattform | SQLite-Datenbank | Synchronisierungs-JSON |
| ----------- | --------------------------------------------- | -------------------------------------------- |
| **Linux** | `~/.local/share/mindwtr/mindwtr.db` | `~/.local/share/mindwtr/data.json` |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db` | `%APPDATA%/mindwtr/data/data.json` |
| **macOS** | `~/Library/Application Support/mindwtr/data/mindwtr.db` | `~/Library/Application Support/mindwtr/data/data.json` |

Flatpak-Installationen verwenden abgeschottete XDG-Pfade unter `~/.var/app/tech.dongdongbh.mindwtr/`. Die Datenbank liegt unter `~/.var/app/tech.dongdongbh.mindwtr/data/mindwtr/mindwtr.db`.

Die Konfiguration wird separat gespeichert:

| Plattform | Speicherort |
| ----------- | ---------------------------------------------- |
| **Linux** | `~/.config/mindwtr/config.toml` |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml` |
| **macOS** | `~/Library/Application Support/mindwtr/config/config.toml` |

Vor v1.3.2 lagen unter Windows und macOS alle diese Dateien direkt im Ordner `mindwtr`. Der erste Start von v1.3.2 verschiebt sie nach `config/` und `data/` und lässt alles andere im Ordner unangetastet. Ein Wechsel zurück zu einer älteren Version wird danach nicht unterstützt: sie sucht nur am alten Ort.

---

## Aktualisieren

Aktualisierungsprüfungen berücksichtigen den Kanal: Mindwtr erkennt die Installationsart, vergleicht sie mit der für diesen Kanal veröffentlichten Version und verweist auf den entsprechenden Aktualisierungsweg.

- **Microsoft Store, Winget, Chocolatey, Homebrew, AUR**: Die Aktualisierungserinnerung erscheint erst, wenn Ihr Kanal die neue Version anbietet. Aktualisieren Sie wie gewohnt mit Ihrem Paketmanager (zum Beispiel `winget upgrade dongdongbh.Mindwtr`, `choco upgrade mindwtr`, `brew upgrade --cask mindwtr`).
- **Scoop**: Mindwtr führt überhaupt keine automatische Aktualisierungsprüfung aus, da jeder Bucket das Manifest enthalten kann und Scoop Aktualisierungen verwaltet (`scoop update mindwtr`). Die manuelle Prüfung unter Einstellungen → Über funktioniert weiterhin.
- **Flatpak, Snap und automatische Aktualisierung der App-Stores**: Aktualisierungen werden automatisch bereitgestellt, daher zeigt Mindwtr keine Meldung.
- **Direkter Download, portable Version, AppImage, .deb/.rpm**: Prüfen Sie unter Einstellungen → Über → Nach Aktualisierungen suchen und wählen Sie dann **Herunterladen**. Unter Windows und Linux lädt Mindwtr die Datei für Ihren Prozessor herunter, prüft sie anhand der `SHA256SUMS`-Liste des Releases und speichert sie in Ihrem Ordner „Downloads“. Installieren Sie sie über Ihre vorhandene Installation. Stimmt die Datei nicht überein, speichert Mindwtr nichts und informiert Sie. Kann die Prüfung nicht ausgeführt werden, meldet Mindwtr dies, und ein zweites Drücken lädt die Datei ohne Prüfung in Ihrem Browser herunter. Unter macOS öffnet die Schaltfläche die Homebrew-Seite. Sie können außerdem jede Version von [Releases](https://github.com/dongdongbh/Mindwtr/releases) herunterladen.

Ihre Daten bleiben bei Aktualisierungen erhalten.

---

## Deinstallieren

### Linux (Paketmanager)
```bash
# AUR
yay -R mindwtr-bin

# Debian/Ubuntu
sudo dpkg -r mindwtr

# Flatpak
flatpak uninstall tech.dongdongbh.mindwtr
```

### Windows
Verwenden Sie in den Windows-Einstellungen „Apps hinzufügen oder entfernen“.

### macOS
Ziehen Sie Mindwtr aus „Programme“ in den Papierkorb.

### Datenbereinigung
Löschen Sie sowohl das Konfigurations- als auch das Datenverzeichnis, um alle Daten zu entfernen:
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

## Fehlerbehebung

### App startet unter Linux nicht

Stellen Sie sicher, dass WebKitGTK installiert ist:
```bash
# Arch
sudo pacman -S webkit2gtk-4.1

# Debian/Ubuntu
sudo apt install libwebkit2gtk-4.1-0
```

### WebView2 fehlt (Windows)

Mindwtr zeichnet sein Fenster unter Windows mit Microsofts WebView2-Laufzeit. Windows 10 und 11 enthalten sie meist bereits. Fehlt sie, versucht das Installationsprogramm, sie während der Einrichtung herunterzuladen. Das scheitert ohne Internetzugang oder wenn Microsofts Downloadseite gesperrt ist. Installieren Sie den **Evergreen Standalone Installer** (x64) von [Microsofts WebView2-Seite](https://developer.microsoft.com/microsoft-edge/webview2/) und starten Sie danach das Mindwtr-Installationsprogramm erneut. Die portable ZIP-Version installiert WebView2 nie; installieren Sie es auch dafür vorher.

### Fehlende Symbole

Installieren Sie ein vollständiges Symbolthema:
```bash
sudo pacman -S papirus-icon-theme
```

### Leeres Fenster

Versuchen Sie den Start mit deaktivierter GPU:
```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 mindwtr
```

---

## Siehe auch

- [Erste Schritte](/de/start/getting-started)
- [Desktop-Benutzerhandbuch](/de/use/desktop)
- [Daten und Synchronisierung](/de/data-sync/)
