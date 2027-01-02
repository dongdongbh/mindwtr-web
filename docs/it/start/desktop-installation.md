# Installazione su computer

Istruzioni dettagliate di installazione per tutti i sistemi desktop.

Per le versioni candidate al rilascio e le beta, vedi [Partecipa ai canali beta](/it/start/beta-channels).

---

## Linux

Dalla versione 1.4.1, l’AppImage, i file `.deb` e `.rpm` e i repository APT e DNF sono disponibili per due tipi di processore: Intel e AMD a 64 bit (`x86_64`, detto anche `amd64`) e ARM a 64 bit (`arm64`, detto anche `aarch64`). I file per ARM hanno `arm64` nel nome. Lo Snap e i pacchetti AUR ufficiali sono solo per `x86_64`.

### Arch Linux (AUR, precompilato)

[![AUR mindwtr-bin Version](https://img.shields.io/aur/version/mindwtr-bin?logo=arch-linux&logoColor=white&color=1793d1&label=mindwtr-bin)](https://aur.archlinux.org/packages/mindwtr-bin)

Il modo più semplice per installare Mindwtr sulle distribuzioni basate su Arch è il pacchetto AUR precompilato:

```bash
# Con yay
yay -S mindwtr-bin

# Con paru
paru -S mindwtr-bin

# Con pamac (Manjaro)
pamac install mindwtr-bin
```

[Pacchetto AUR: mindwtr-bin](https://aur.archlinux.org/packages/mindwtr-bin)

### Arch Linux (AUR, compilato dai sorgenti)

Sull’AUR esiste anche un pacchetto compilato dai sorgenti, `mindwtr`. È mantenuto dalla comunità, non dal progetto Mindwtr, e non fa parte del processo di rilascio di Mindwtr. Usa `mindwtr-bin`, a meno che tu non debba compilare in locale.

#### Verifica i pacchetti AUR ufficiali

Mindwtr pubblica due pacchetti AUR attuali: `mindwtr-bin` (stabile, precompilato) e [`mindwtr-beta-bin`](/it/start/beta-channels) (versioni di prova). Un terzo nome, `mindwtr-bin-beta`, è il precedente pacchetto beta; è stato ritirato e non riceve più aggiornamenti. Il sorgente del pacchetto deve puntare a `github.com/dongdongbh/Mindwtr` e il manutentore deve essere `dongdongbh`. Controlla ogni modifica a `PKGBUILD` e `.SRCINFO` prima di compilare. I nuovi elenchi dei checksum di rilascio sono firmati con la chiave con impronta `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`.

### Debian / Ubuntu

[![APT repo](https://img.shields.io/badge/APT_repo-Install-1f6feb?logo=debian&logoColor=white)](https://dongdongbh.github.io/Mindwtr/deb)

Aggiungi il repository APT (consigliato):

```bash
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/mindwtr-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/mindwtr-archive-keyring.gpg] https://dongdongbh.github.io/Mindwtr/deb ./" | sudo tee /etc/apt/sources.list.d/mindwtr.list
sudo apt update
sudo apt install mindwtr
```

Installazione manuale: scarica il `.deb` per il tuo processore (`amd64` o `arm64`) da [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) ed esegui `sudo dpkg -i mindwtr_*.deb`.

### Fedora / RHEL / openSUSE

[![RPM repo](https://img.shields.io/badge/RPM_repo-Install-ee0000?logo=redhat&logoColor=white)](https://dongdongbh.github.io/Mindwtr/rpm)

Aggiungi il repository DNF/YUM (consigliato):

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

Installazione manuale: scarica l’`.rpm` per il tuo processore (`x86_64` o `arm64`) da [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases) ed esegui `sudo rpm -i mindwtr-*.rpm`.

### Flatpak (Flathub)

[![Flathub](https://img.shields.io/badge/Flathub-Install-000000?logo=flathub&logoColor=white)](https://flathub.org/apps/tech.dongdongbh.mindwtr)

Installa da Flathub:

```bash
flatpak install flathub tech.dongdongbh.mindwtr
```

Avvialo con:

```bash
flatpak run tech.dongdongbh.mindwtr
```

[Pagina su Flathub](https://flathub.org/apps/tech.dongdongbh.mindwtr)

### Snap Store

[![Snap Store](https://img.shields.io/badge/Snap_Store-Install-82BEA0?logo=snapcraft&logoColor=white)](https://snapcraft.io/mindwtr)

Installa dallo Snap Store:

```bash
sudo snap install mindwtr
```

Se `snap connections mindwtr` elenca `audio-record`, esegui questo comando per consentire l’accesso al microfono.

```bash
sudo snap connect mindwtr:audio-record
```

[Pagina sullo Snap Store](https://snapcraft.io/mindwtr)

### Nix / NixOS (mantenuto dalla comunità)

Il [flake Nix mantenuto dalla comunità](https://github.com/TheRealGramdalf/mindwtr-flake) fornisce i pacchetti per computer, web e Cloud per `x86_64-linux`. È mantenuto separatamente dalle versioni ufficiali di Mindwtr e al momento il suo manutentore lo indica come sperimentale.

Con i flake Nix attivi, avvia l’app per computer:

```bash
nix run github:therealgramdalf/mindwtr-flake
```

Per la configurazione di NixOS e gli aggiornamenti consulta il README del flake. Segnala i problemi di pacchettizzazione o di compilazione nel [repository del flake](https://github.com/TheRealGramdalf/mindwtr-flake/issues).

### AppImage (universale)

[![AppImage](https://img.shields.io/badge/AppImage-Download-2A6DB2?logo=appimage&logoColor=white)](https://appimage.github.io/Mindwtr/)

[Pagina nel catalogo AppImage](https://appimage.github.io/Mindwtr/)

Funziona sulla maggior parte delle distribuzioni Linux. Scegli il file per il tuo processore (`x86_64` o `arm64`):

```bash
# Scarica l'AppImage con il numero di versione da:
# https://github.com/dongdongbh/Mindwtr/releases/latest

# Rendilo eseguibile
chmod +x Mindwtr-*.AppImage

# Avvialo
./Mindwtr-*.AppImage
```

> **Suggerimento:** usa [AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) per una migliore integrazione con il desktop.

### Altre distribuzioni

Per le altre distribuzioni usa l’AppImage o compila dai sorgenti (vedi la [Guida per sviluppatori](/it/developers/developer-guide)).

**Prepari un pacchetto di Mindwtr?** Dalla v1.3.8 un pacchetto che installa una propria voce desktop per `mindwtr://` può impostare `MINDWTR_SKIP_LINK_REGISTRATION=1` nel suo avviatore. In questo caso Mindwtr non scrive il proprio gestore dei link alle attività in `~/.local/share/applications`. Senza la variabile, Mindwtr registra quel gestore a ogni avvio, così i link alle attività funzionano per chi usa l’AppImage.


---

## Windows

### Microsoft Store (consigliato)

[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-Install-0078D6?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare)

Installa dal [Microsoft Store](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare).

### Beta del Microsoft Store

Puoi provare le versioni candidate al rilascio con la stessa installazione dello Store. Invia l’indirizzo dell’account Microsoft che usi nello Store a [support@mindwtr.app](mailto:support@mindwtr.app), oppure scrivilo nella [discussione sulla beta](https://github.com/dongdongbh/Mindwtr/discussions/769), e lo sviluppatore ti aggiungerà a Mindwtr Beta. Dopo l’iscrizione e la pubblicazione della versione di prova, cerca gli aggiornamenti in **Microsoft Store → Raccolta**. Mantieni l’installazione esistente, così attività e allegati restano al loro posto. Per iscriverti e per uscire dalla beta vedi [Partecipa ai canali beta](/it/start/beta-channels).

### Winget

[![Winget Version](https://img.shields.io/winget/v/dongdongbh.Mindwtr?label=Winget&logo=windows&logoColor=white&color=00D2FF)](https://winstall.app/apps/dongdongbh.Mindwtr)

Winget è integrato in Windows 10 e 11. Installa Mindwtr con:

```powershell
winget install dongdongbh.Mindwtr
```

### Chocolatey

[![Chocolatey Version](https://img.shields.io/chocolatey/v/mindwtr?label=Chocolatey&logo=chocolatey&logoColor=white&color=80B5E3)](https://community.chocolatey.org/packages/mindwtr)

Se usi Chocolatey:

```powershell
choco install mindwtr
```

[Pacchetto Chocolatey](https://community.chocolatey.org/packages/mindwtr)

### Scoop

[![Scoop Version](https://img.shields.io/scoop/v/mindwtr?bucket=extras&label=Scoop&logo=scoop&logoColor=white&color=E6E6E6)](https://github.com/ScoopInstaller/Extras/blob/master/bucket/mindwtr.json)

Se usi Scoop:

```powershell
scoop bucket add extras
scoop install extras/mindwtr
```

### Programma di installazione (.exe)

1. Scarica il programma di installazione da [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Avvia il programma di installazione
3. Segui la procedura guidata
4. Avvia Mindwtr dal menu Start

### Versione portatile

1. Scarica `mindwtr_<version>_windows_x64_portable.zip` da [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases).
2. Estrailo in una cartella qualsiasi in cui puoi scrivere.
3. Lascia `portable.txt` accanto a `mindwtr.exe`.

La modalità portatile salva lo stato locale accanto all’eseguibile:

- `profile/data/` per il database SQLite, il JSON di sincronizzazione, gli allegati, i log, gli snapshot, le catture audio e i modelli vocali
- `profile/config/` per `config.toml` e `secrets.toml`
- `profile/webview/` per il profilo del browser WebView2 (cache, archiviazione locale)

**Passare dalla versione portatile a quella installata su Windows.** Dalla v1.3.2 l’app installata usa la stessa struttura `config\` e `data\` sotto `%APPDATA%\mindwtr`, quindi le due sottocartelle della versione portatile si copiano così come sono; il profilo WebView2 si trova in `%LOCALAPPDATA%\tech.dongdongbh.mindwtr`. Chiudi Mindwtr da entrambe le parti prima di copiare.

| Portatile | Installata |
| --- | --- |
| `profile\data\` (`mindwtr.db`, `data.json`, `attachments\`, log, snapshot) | `%APPDATA%\mindwtr\data\` |
| `profile\config\config.toml` | `%APPDATA%\mindwtr\config\config.toml` |
| `profile\config\secrets.toml` | non è un file: l’app installata salva i segreti in Gestione credenziali di Windows, quindi dopo lo spostamento inserisci di nuovo la passphrase di sincronizzazione, l’accesso a Dropbox o le chiavi API |
| `profile\webview\` | `%LOCALAPPDATA%\tech.dongdongbh.mindwtr\` (solo cache; puoi non copiarla) |

WebView2 di Windows resta necessario. I file allegati che una versione portatile precedente alla v1.1.0 salvava in `AppData\Roaming\mindwtr` vengono spostati nel profilo portatile al primo avvio; se sullo stesso computer c’è anche un Mindwtr installato vengono invece copiati, così entrambe le installazioni continuano a funzionare.

---

## macOS

### Mac App Store (consigliato)

[![Mac App Store](https://img.shields.io/badge/Mac_App_Store-Install-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

Installa dal Mac App Store:

[Mindwtr sul Mac App Store](https://apps.apple.com/app/mindwtr/id6758597144)

Scegli questa opzione se vuoi gli aggiornamenti gestiti dallo store e la versione firmata dell’App Store.

### Beta TestFlight

[![TestFlight beta](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

Partecipa alla beta per macOS tramite TestFlight:

[Beta TestFlight di Mindwtr](https://testflight.apple.com/join/7SMJCTSR)

Gli altri canali beta e le istruzioni per uscire dalla beta sono in [Partecipa ai canali beta](/it/start/beta-channels).

### Homebrew

[![Homebrew Cask Version](https://img.shields.io/homebrew/cask/v/mindwtr?label=Homebrew&logo=homebrew&logoColor=white)](https://formulae.brew.sh/cask/mindwtr)

Installa con [Homebrew](https://brew.sh/):

```bash
brew install --cask mindwtr
```

### Immagine disco (.dmg)

1. Scarica il `.dmg` da [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Apri l’immagine disco
3. Trascina Mindwtr nella cartella Applicazioni
4. Avvialo da Applicazioni o da Spotlight

---

## Verificare i file scaricati

Ogni release su GitHub contiene un elenco di checksum `SHA256SUMS` e una firma PGP separata `SHA256SUMS.asc` che lo copre. Sono firmati con la stessa chiave che firma i repository APT e RPM, pubblicata in `https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key`:

- Chiave: Mindwtr Bot (RSA 4096)
- Impronta: `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`

La stessa chiave è pubblicata anche sul keyserver `keys.openpgp.org`, indipendente dall’infrastruttura di GitHub: scaricala da entrambe le fonti e controlla che mostrino esattamente l’impronta indicata sopra.

```bash
# Importa la chiave di firma
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | gpg --import

# Oppure scaricala dal keyserver keys.openpgp.org (seconda fonte indipendente)
gpg --keyserver hkps://keys.openpgp.org --recv-keys 0358999BBE704F588B9094979E553245CB17047D

# Verifica la firma dell'elenco
gpg --verify SHA256SUMS.asc SHA256SUMS

# Controlla il file scaricato confrontandolo con l'elenco
sha256sum --check --ignore-missing SHA256SUMS
```

`gpg --verify` deve indicare una firma valida dall’impronta riportata sopra. Su macOS, per il controllo del checksum usa `shasum -a 256 --check --ignore-missing SHA256SUMS`.

---

## Dove sono i dati {#data-location}

Dopo l’installazione i tuoi dati si trovano qui:

| Piattaforma | Database SQLite                               | JSON di sincronizzazione                     |
| ----------- | --------------------------------------------- | -------------------------------------------- |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`            | `~/.local/share/mindwtr/data.json`           |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                 | `%APPDATA%/mindwtr/data/data.json`                |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db` | `~/Library/Application Support/mindwtr/data/data.json` |

Le installazioni Flatpak usano percorsi XDG isolati sotto `~/.var/app/tech.dongdongbh.mindwtr/`. Il database è in `~/.var/app/tech.dongdongbh.mindwtr/data/mindwtr/mindwtr.db`.

La configurazione è salvata a parte:

| Piattaforma | Percorso                                       |
| ----------- | ---------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`                |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`                |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

Prima della v1.3.2, su Windows e macOS tutti questi file stavano direttamente nella cartella `mindwtr`. Il primo avvio della v1.3.2 li sposta in `config/` e `data/` e lascia com’è tutto il resto della cartella. Tornare poi a una versione precedente non è supportato: le versioni vecchie cercano i file solo nella posizione di prima.

---

## Aggiornamenti

Il controllo degli aggiornamenti tiene conto del canale: Mindwtr riconosce come è stato installato, confronta la versione con quella pubblicata per quel canale e ti indica la strada di aggiornamento di quel canale.

- **Microsoft Store, Winget, Chocolatey, Homebrew, AUR**: il promemoria di aggiornamento compare solo quando il tuo canale ha la nuova versione; aggiorna come al solito con il tuo gestore di pacchetti (per esempio `winget upgrade dongdongbh.Mindwtr`, `choco upgrade mindwtr`, `brew upgrade --cask mindwtr`).
- **Scoop**: Mindwtr non fa nessun controllo automatico degli aggiornamenti, perché qualsiasi bucket può contenere il manifest e gli aggiornamenti li gestisce Scoop (`scoop update mindwtr`). Il controllo manuale in Impostazioni → Informazioni funziona comunque.
- **Flatpak, Snap e aggiornamento automatico degli store**: gli aggiornamenti arrivano da soli, quindi Mindwtr non dice nulla.
- **Download diretto, versione portatile, AppImage, .deb/.rpm**: controlla in Impostazioni → Informazioni → Controlla aggiornamenti, poi seleziona **Scarica**. Su Windows e Linux, Mindwtr scarica il file per il tuo processore, lo verifica con l’elenco `SHA256SUMS` della release e lo salva nella cartella Download. Installalo sopra la versione esistente. Se il file non corrisponde, Mindwtr non salva nulla e ti avvisa. Se la verifica non può essere eseguita, Mindwtr te lo dice, e premendo una seconda volta scarichi il file nel browser senza verifica. Su macOS, il pulsante apre la pagina di Homebrew. Puoi anche scaricare tutte le versioni da [Releases](https://github.com/dongdongbh/Mindwtr/releases).

I tuoi dati restano intatti tra un aggiornamento e l’altro.

---

## Disinstallazione

### Linux (gestore di pacchetti)
```bash
# AUR
yay -R mindwtr-bin

# Debian/Ubuntu
sudo dpkg -r mindwtr

# Flatpak
flatpak uninstall tech.dongdongbh.mindwtr
```

### Windows
Usa «App installate» (o «Installazione applicazioni») nelle Impostazioni di Windows.

### macOS
Trascina Mindwtr da Applicazioni al Cestino.

### Eliminare i dati
Per eliminare tutti i dati, cancella sia la cartella di configurazione sia quella dei dati:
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

## Risoluzione dei problemi

### L’app non si avvia (Linux)

Controlla che WebKitGTK sia installato:
```bash
# Arch
sudo pacman -S webkit2gtk-4.1

# Debian/Ubuntu
sudo apt install libwebkit2gtk-4.1-0
```

### Manca WebView2 (Windows)

Su Windows Mindwtr disegna la finestra con il runtime WebView2 di Microsoft. Di solito Windows 10 e 11 lo includono. Se manca, il programma di installazione prova a scaricarlo durante l’installazione, ma non ci riesce senza connessione a internet o se il sito di download di Microsoft è bloccato. Installa l’**Evergreen Standalone Installer** (x64) dalla [pagina di WebView2 di Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/), poi avvia di nuovo il programma di installazione di Mindwtr. Lo ZIP della versione portatile non installa mai WebView2: installalo prima anche per la versione portatile.

### Icone mancanti

Installa un tema di icone completo:
```bash
sudo pacman -S papirus-icon-theme
```

### Finestra vuota

Prova ad avviarlo con la GPU disattivata:
```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 mindwtr
```

---

## Vedi anche

- [Primi passi](/it/start/getting-started)
- [Guida per computer](/it/use/desktop)
- [Dati e sincronizzazione](/it/data-sync/)
