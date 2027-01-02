# Installation sur ordinateur

Instructions d’installation détaillées pour toutes les plateformes de bureau.

Pour les versions candidates et bêta, consultez [Rejoindre les canaux bêta](/fr/start/beta-channels).

---

## Linux

À partir de la version 1.4.1, l’AppImage, les fichiers `.deb` et `.rpm`, ainsi que les dépôts APT et DNF sont disponibles pour deux types de processeurs : Intel et AMD 64 bits (`x86_64`, aussi appelé `amd64`) et ARM 64 bits (`arm64`, aussi appelé `aarch64`). Les fichiers ARM portent `arm64` dans leur nom. Le paquet Snap et les paquets AUR officiels sont uniquement destinés à `x86_64`.

### Arch Linux (AUR, paquet précompilé)

[![Version AUR de mindwtr-bin](https://img.shields.io/aur/version/mindwtr-bin?logo=arch-linux&logoColor=white&color=1793d1&label=mindwtr-bin)](https://aur.archlinux.org/packages/mindwtr-bin)

Le moyen le plus simple d’installer Mindwtr sur une distribution basée sur Arch est d’utiliser le paquet AUR précompilé :

```bash
# Using yay
yay -S mindwtr-bin

# Using paru
paru -S mindwtr-bin

# Using pamac (Manjaro)
pamac install mindwtr-bin
```

[Paquet AUR : mindwtr-bin](https://aur.archlinux.org/packages/mindwtr-bin)

### Arch Linux (AUR, compilation depuis les sources)

Un paquet compilé depuis les sources, `mindwtr`, existe également sur l’AUR. Il est maintenu par la communauté, pas par le projet Mindwtr, et il ne fait pas partie du processus de publication de Mindwtr. Utilisez `mindwtr-bin`, sauf si vous devez compiler localement.

#### Vérifier les paquets AUR officiels

Mindwtr publie deux identités AUR actuelles : `mindwtr-bin` (binaire stable) et [`mindwtr-beta-bin`](/fr/start/beta-channels) (préversion). Un troisième nom, `mindwtr-bin-beta`, correspond à l'ancienne identité bêta ; il est retiré et ne reçoit plus de mises à jour. La source du paquet doit pointer vers `github.com/dongdongbh/Mindwtr`, et le mainteneur doit être `dongdongbh`. Vérifiez chaque modification de `PKGBUILD` et `.SRCINFO` avant la compilation. Les nouveaux manifestes de sommes de contrôle sont signés avec la clé `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`.

### Debian / Ubuntu

[![Dépôt APT](https://img.shields.io/badge/APT_repo-Install-1f6feb?logo=debian&logoColor=white)](https://dongdongbh.github.io/Mindwtr/deb)

Ajoutez le dépôt APT (recommandé) :

```bash
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/mindwtr-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/mindwtr-archive-keyring.gpg] https://dongdongbh.github.io/Mindwtr/deb ./" | sudo tee /etc/apt/sources.list.d/mindwtr.list
sudo apt update
sudo apt install mindwtr
```

Installation manuelle : téléchargez le fichier `.deb` pour votre processeur (`amd64` ou `arm64`) depuis les [versions GitHub](https://github.com/dongdongbh/Mindwtr/releases), puis exécutez `sudo dpkg -i mindwtr_*.deb`.

### Fedora / RHEL / openSUSE

[![Dépôt RPM](https://img.shields.io/badge/RPM_repo-Install-ee0000?logo=redhat&logoColor=white)](https://dongdongbh.github.io/Mindwtr/rpm)

Ajoutez le dépôt DNF/YUM (recommandé) :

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

Installation manuelle : téléchargez le fichier `.rpm` pour votre processeur (`x86_64` ou `arm64`) depuis les [versions GitHub](https://github.com/dongdongbh/Mindwtr/releases), puis exécutez `sudo rpm -i mindwtr-*.rpm`.

### Flatpak (Flathub)

[![Flathub](https://img.shields.io/badge/Flathub-Install-000000?logo=flathub&logoColor=white)](https://flathub.org/apps/tech.dongdongbh.mindwtr)

Installez Mindwtr depuis Flathub :

```bash
flatpak install flathub tech.dongdongbh.mindwtr
```

Lancez-le avec :

```bash
flatpak run tech.dongdongbh.mindwtr
```

[Fiche Flathub](https://flathub.org/apps/tech.dongdongbh.mindwtr)

### Snap Store

[![Snap Store](https://img.shields.io/badge/Snap_Store-Install-82BEA0?logo=snapcraft&logoColor=white)](https://snapcraft.io/mindwtr)

Installez Mindwtr depuis le Snap Store :

```bash
sudo snap install mindwtr
```

Si `snap connections mindwtr` affiche `audio-record`, exécutez cette commande pour autoriser l’accès au microphone.

```bash
sudo snap connect mindwtr:audio-record
```

[Fiche Snap Store](https://snapcraft.io/mindwtr)

### Nix / NixOS (maintenu par la communauté)

Le [flake Nix maintenu par la communauté](https://github.com/TheRealGramdalf/mindwtr-flake) fournit les paquets de bureau, web et Cloud pour `x86_64-linux`. Il est maintenu séparément des versions officielles de Mindwtr et son mainteneur le considère actuellement comme expérimental.

Avec les flakes Nix activés, lancez l’application de bureau :

```bash
nix run github:therealgramdalf/mindwtr-flake
```

Consultez le README du flake pour la configuration NixOS et les mises à jour. Signalez les problèmes de paquet ou de compilation dans le [dépôt du flake](https://github.com/TheRealGramdalf/mindwtr-flake/issues).

### AppImage (universel)

[![AppImage](https://img.shields.io/badge/AppImage-Download-2A6DB2?logo=appimage&logoColor=white)](https://appimage.github.io/Mindwtr/)

[Fiche dans le catalogue AppImage](https://appimage.github.io/Mindwtr/)

Fonctionne sur la plupart des distributions Linux. Choisissez le fichier pour votre processeur (`x86_64` ou `arm64`) :

```bash
# Download the versioned AppImage from:
# https://github.com/dongdongbh/Mindwtr/releases/latest

# Make executable
chmod +x Mindwtr-*.AppImage

# Run
./Mindwtr-*.AppImage
```

> **Conseil :** utilisez [AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) pour une meilleure intégration au bureau.

### Autres distributions

Pour les autres distributions, utilisez l’AppImage ou compilez depuis les sources (consultez le [Guide du développeur](/fr/developers/developer-guide)).

**Vous empaquetez Mindwtr ?** Depuis la v1.3.8, un paquet qui fournit sa propre entrée de bureau pour `mindwtr://` peut définir `MINDWTR_SKIP_LINK_REGISTRATION=1` dans son lanceur. Mindwtr n'écrit alors pas son propre gestionnaire de liens de tâches dans `~/.local/share/applications`. Sans cette variable, Mindwtr enregistre ce gestionnaire à chaque lancement pour que les liens de tâches fonctionnent avec l'AppImage.


---

## Windows

### Microsoft Store (recommandé)

[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-Install-0078D6?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare)

Installez Mindwtr depuis le [Microsoft Store](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare).

### Bêta Microsoft Store

Vous pouvez tester les versions candidates avec la même installation du Store. Envoyez l’adresse de votre compte Microsoft du Store à [support@mindwtr.app](mailto:support@mindwtr.app), ou partagez-la dans la [discussion bêta](https://github.com/dongdongbh/Mindwtr/discussions/769), et je vous ajouterai à Mindwtr Beta. Après l’inscription et la publication du flight, recherchez les mises à jour dans **Microsoft Store → Bibliothèque**. Conservez votre installation pour garder vos tâches et pièces jointes. Consultez [Rejoindre les canaux bêta](/fr/start/beta-channels) pour les modalités d’inscription et de départ.

### Winget

[![Version Winget](https://img.shields.io/winget/v/dongdongbh.Mindwtr?label=Winget&logo=windows&logoColor=white&color=00D2FF)](https://winstall.app/apps/dongdongbh.Mindwtr)

Winget est intégré à Windows 10 et 11. Installez Mindwtr avec :

```powershell
winget install dongdongbh.Mindwtr
```

### Chocolatey

[![Version Chocolatey](https://img.shields.io/chocolatey/v/mindwtr?label=Chocolatey&logo=chocolatey&logoColor=white&color=80B5E3)](https://community.chocolatey.org/packages/mindwtr)

Si vous utilisez Chocolatey :

```powershell
choco install mindwtr
```

[Paquet Chocolatey](https://community.chocolatey.org/packages/mindwtr)

### Scoop

[![Version Scoop](https://img.shields.io/scoop/v/mindwtr?bucket=extras&label=Scoop&logo=scoop&logoColor=white&color=E6E6E6)](https://github.com/ScoopInstaller/Extras/blob/master/bucket/mindwtr.json)

Si vous utilisez Scoop :

```powershell
scoop bucket add extras
scoop install extras/mindwtr
```

### Programme d’installation (.exe)

1. Téléchargez le programme d’installation depuis les [versions GitHub](https://github.com/dongdongbh/Mindwtr/releases)
2. Exécutez le programme d’installation
3. Suivez les instructions de l’assistant d’installation
4. Lancez Mindwtr depuis le menu Démarrer

### Version portable

1. Téléchargez `mindwtr_<version>_windows_x64_portable.zip` depuis les [versions GitHub](https://github.com/dongdongbh/Mindwtr/releases).
2. Extrayez-le dans n’importe quel dossier accessible en écriture.
3. Conservez `portable.txt` à côté de `mindwtr.exe`.

Le mode portable stocke l’état local à côté de l’exécutable :

- `profile/data/` pour la base de données SQLite, le JSON de synchronisation, les pièces jointes, les journaux, les instantanés, les enregistrements audio et les modèles de reconnaissance vocale
- `profile/config/` pour `config.toml` et `secrets.toml`
- `profile/webview/` pour le profil du navigateur WebView2 (cache, stockage local)

**Passer de la version portable à la version installée sous Windows, et inversement.** Depuis la v1.3.2, l’app installée utilise la même organisation `config\` et `data\` sous `%APPDATA%\mindwtr`, si bien que les deux sous-dossiers portables se copient tels quels ; le profil WebView2 est dans `%LOCALAPPDATA%\tech.dongdongbh.mindwtr`. Fermez Mindwtr des deux côtés avant de copier.

| Portable | Installée |
| --- | --- |
| `profile\data\` (`mindwtr.db`, `data.json`, `attachments\`, journaux, instantanés) | `%APPDATA%\mindwtr\data\` |
| `profile\config\config.toml` | `%APPDATA%\mindwtr\config\config.toml` |
| `profile\config\secrets.toml` | pas un fichier : l’app installée range les secrets dans le Gestionnaire d’identification Windows ; ressaisissez la phrase secrète de synchronisation, la connexion Dropbox ou les clés API après le déplacement |
| `profile\webview\` | `%LOCALAPPDATA%\tech.dongdongbh.mindwtr\` (cache seulement ; peut être ignoré) |

Windows WebView2 reste nécessaire. Les pièces jointes qu’une version portable antérieure à v1.1.0 stockait sous `AppData\Roaming\mindwtr` sont déplacées vers le profil portable au premier lancement ; lorsqu’une version installée de Mindwtr est présente sur la même machine, elles sont copiées à la place, afin que les deux installations continuent de fonctionner.

---

## macOS

### Mac App Store (recommandé)

[![Mac App Store](https://img.shields.io/badge/Mac_App_Store-Install-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

Installez Mindwtr depuis le Mac App Store :

[Mindwtr sur le Mac App Store](https://apps.apple.com/app/mindwtr/id6758597144)

Choisissez cette option si vous souhaitez que les mises à jour soient gérées par le Store et utiliser la version signée de l’App Store.

### Bêta TestFlight

[![Bêta TestFlight](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

Rejoignez la bêta macOS via TestFlight :

[Bêta TestFlight de Mindwtr](https://testflight.apple.com/join/7SMJCTSR)

Les autres canaux bêta et les instructions pour les quitter sont présentés dans [Rejoindre les canaux bêta](/fr/start/beta-channels).

### Homebrew

[![Version du cask Homebrew](https://img.shields.io/homebrew/cask/v/mindwtr?label=Homebrew&logo=homebrew&logoColor=white)](https://formulae.brew.sh/cask/mindwtr)

Installez Mindwtr avec [Homebrew](https://brew.sh/) :

```bash
brew install --cask mindwtr
```

### Image disque (.dmg)

1. Téléchargez le fichier `.dmg` depuis les [versions GitHub](https://github.com/dongdongbh/Mindwtr/releases)
2. Ouvrez l’image disque
3. Faites glisser Mindwtr dans votre dossier Applications
4. Lancez-le depuis Applications ou Spotlight

---

## Vérifier les téléchargements

Chaque version publiée sur GitHub inclut un manifeste de sommes de contrôle `SHA256SUMS` et une signature PGP détachée `SHA256SUMS.asc` qui le couvre. Ils sont signés avec la même clé que les dépôts APT et RPM, publiée sur `https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key` :

- Clé : Mindwtr Bot (RSA 4096)
- Empreinte : `0358 999B BE70 4F58 8B90 9497 9E55 3245 CB17 047D`

La même clé est également publiée sur le serveur de clés `keys.openpgp.org`, indépendant de l'infrastructure de GitHub — récupérez-la depuis les deux sources et vérifiez qu'elles affichent l'empreinte ci-dessus.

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

`gpg --verify` doit signaler une signature valide avec l'empreinte ci-dessus. Sous macOS, utilisez `shasum -a 256 --check --ignore-missing SHA256SUMS` pour l'étape de la somme de contrôle.

---

## Emplacement des données

Après l’installation, vos données sont stockées aux emplacements suivants :

| Plateforme  | Base de données SQLite                        | JSON de synchronisation                      |
| ----------- | --------------------------------------------- | -------------------------------------------- |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`            | `~/.local/share/mindwtr/data.json`           |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                 | `%APPDATA%/mindwtr/data/data.json`                |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db` | `~/Library/Application Support/mindwtr/data/data.json` |

Les installations Flatpak utilisent des chemins XDG isolés sous `~/.var/app/tech.dongdongbh.mindwtr/`. La base de données se trouve dans `~/.var/app/tech.dongdongbh.mindwtr/data/mindwtr/mindwtr.db`.

La configuration est stockée séparément :

| Plateforme  | Emplacement                                    |
| ----------- | ---------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`                |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`                |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

Avant la v1.3.2, Windows et macOS gardaient tous ces fichiers directement dans le dossier `mindwtr`. Le premier démarrage de la v1.3.2 les déplace dans `config/` et `data/` et ne touche à rien d’autre dans le dossier. Revenir ensuite à une version antérieure n’est pas pris en charge : elle ne regarde qu’à l’ancien emplacement.

---

## Mise à jour

La recherche de mises à jour tient compte du canal : Mindwtr détecte son mode d’installation, compare la version installée à celle publiée sur ce canal et vous dirige vers la procédure de mise à jour correspondante.

- **Microsoft Store, Winget, Chocolatey, Homebrew, AUR** : le rappel de mise à jour n’apparaît que lorsque la nouvelle version est disponible sur votre canal ; effectuez la mise à jour avec votre gestionnaire de paquets comme d’habitude (par exemple `winget upgrade dongdongbh.Mindwtr`, `choco upgrade mindwtr`, `brew upgrade --cask mindwtr`).
- **Scoop** : Mindwtr ne recherche aucune mise à jour automatiquement, car n’importe quel bucket peut contenir le manifeste et Scoop gère les mises à jour (`scoop update mindwtr`). La recherche manuelle dans Paramètres → À propos reste disponible.
- **Flatpak, Snap et mise à jour automatique des boutiques d’applications** : les mises à jour arrivent automatiquement ; Mindwtr n’affiche donc aucun rappel.
- **Téléchargement direct, version portable, AppImage, .deb/.rpm** : dans Paramètres → À propos, sélectionnez Rechercher les mises à jour, puis sélectionnez **Télécharger**. Sous Windows et Linux, Mindwtr télécharge le fichier pour votre processeur, le vérifie par rapport à la liste `SHA256SUMS` de la version et l’enregistre dans votre dossier Téléchargements. Installez-le par-dessus votre installation existante. Si le fichier ne correspond pas, Mindwtr n’enregistre rien et vous en informe. Si la vérification ne peut pas s’exécuter, Mindwtr l’indique, et un second appui télécharge le fichier dans votre navigateur sans la vérification. Sous macOS, le bouton ouvre la page Homebrew. Vous pouvez aussi télécharger chaque version depuis [Releases](https://github.com/dongdongbh/Mindwtr/releases).

Vos données sont conservées entre les mises à jour.

---

## Désinstallation

### Linux (gestionnaire de paquets)
```bash
# AUR
yay -R mindwtr-bin

# Debian/Ubuntu
sudo dpkg -r mindwtr

# Flatpak
flatpak uninstall tech.dongdongbh.mindwtr
```

### Windows
Utilisez « Ajouter ou supprimer des programmes » dans les paramètres de Windows.

### macOS
Faites glisser Mindwtr du dossier Applications vers la corbeille.

### Suppression des données
Pour supprimer toutes les données, effacez les dossiers de configuration et de données :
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

## Dépannage

### L’application ne démarre pas (Linux)

Vérifiez que WebKitGTK est installé :
```bash
# Arch
sudo pacman -S webkit2gtk-4.1

# Debian/Ubuntu
sudo apt install libwebkit2gtk-4.1-0
```

### WebView2 manquant (Windows)

Sous Windows, Mindwtr affiche sa fenêtre avec le runtime WebView2 de Microsoft. Windows 10 et 11 l’incluent en général. S’il manque, le programme d’installation essaie de le télécharger pendant l’installation, ce qui échoue sans accès à Internet ou lorsque le site de téléchargement de Microsoft est bloqué. Installez l’**Evergreen Standalone Installer** (x64) depuis [la page WebView2 de Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/), puis relancez le programme d’installation de Mindwtr. Le ZIP portable n’installe jamais WebView2 : installez-le d’abord pour la version portable aussi.

### Icônes manquantes

Installez un thème d’icônes complet :
```bash
sudo pacman -S papirus-icon-theme
```

### Fenêtre vide

Essayez de lancer l’application en désactivant le GPU :
```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 mindwtr
```

---

## Voir aussi

- [Bien démarrer](/fr/start/getting-started)
- [Guide d’utilisation sur ordinateur](/fr/use/desktop)
- [Données et synchronisation](/fr/data-sync/)
