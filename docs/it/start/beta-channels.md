# Partecipa ai canali beta

Mindwtr pubblica versioni beta e candidate al rilascio prima della versione stabile definitiva. Le beta ricevono prima le nuove funzioni e le correzioni, e aiutano a scoprire i problemi specifici di una piattaforma prima che la stessa versione arrivi a tutti sul canale stabile.

Puoi restare su un canale beta anche a lungo. Le versioni stabili vengono pubblicate anche sui canali beta, quindi chi prova le beta non deve tornare indietro alla fine di un ciclo di test solo per restare aggiornato.

Se ti serve la versione con il minor rischio possibile, usa invece le pagine di installazione stabile:

- [Installazione su computer](/it/start/desktop-installation)
- [Installazione su dispositivi mobili](/it/start/mobile-installation)

## Android - test aperto su Google Play

Iscriviti al programma di test aperto su Google Play, poi aggiorna come al solito dal Play Store:

- [Iscriviti da Android](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr)
- [Iscriviti dal web](https://play.google.com/apps/testing/tech.dongdongbh.mindwtr)

Per uscire dalla beta in seguito, torna allo stesso link del test e scegli **Abbandona il test**. La versione di prova resta sul telefono finché non esce una versione stabile più recente.

## iOS, iPadOS e macOS - TestFlight

Installa TestFlight, poi partecipa alla beta di Mindwtr:

- [Beta TestFlight di Mindwtr](https://testflight.apple.com/join/7SMJCTSR)

Per uscire da TestFlight su un Mac, rimuovi Mindwtr da TestFlight e reinstalla la versione stabile dal Mac App Store.

Su iPhone e iPad, dalla versione 1.4.0 in poi Mindwtr è l’app nativa, e il passaggio dalla 1.3.x è senza ritorno. Non installare mai una versione più vecchia sopra una più recente. Prima di passare da TestFlight all’App Store, controlla che la versione dell’App Store non sia più vecchia della tua build di TestFlight.

## Windows - beta del Microsoft Store

Per partecipare a Mindwtr Beta, invia l’indirizzo email dell’account Microsoft che usi nel Microsoft Store a [support@mindwtr.app](mailto:support@mindwtr.app), oppure scrivilo nella [discussione sulla beta](https://github.com/dongdongbh/Mindwtr/discussions/769) se ti va bene pubblicarlo. Lo sviluppatore aggiungerà quell’account al gruppo di test.

Dopo l’aggiunta e la pubblicazione della versione di prova da parte di Microsoft, apri il Microsoft Store, cerca gli aggiornamenti in **Raccolta** e aggiorna Mindwtr dalla sua [solita pagina nello Store](https://apps.microsoft.com/detail/9n0v5b0b6frx?ocid=webpdpshare). Le modifiche al gruppo possono richiedere fino a 30 minuti. Microsoft lo chiama *package flight*: usi la normale app dello Store, senza un’app separata come TestFlight.

Aggiorna l’installazione esistente dallo Store, così attività e allegati restano al loro posto. Non devi disinstallare Mindwtr né spostare i dati su una versione scaricata da GitHub. Anche le versioni stabili arrivano a questo gruppo beta.

Per uscire, scrivi allo stesso indirizzo di supporto e chiedi di essere rimosso. Lo Store non torna indietro da una beta installata: ricevi la versione stabile appena è disponibile un pacchetto idoneo più recente.


## Linux - beta su AUR

Chi usa Arch Linux o una derivata può installare il pacchetto beta dedicato:

```bash
yay -S mindwtr-beta-bin
```

Pagina del pacchetto:

- [mindwtr-beta-bin su AUR](https://aur.archlinux.org/packages/mindwtr-beta-bin)

Se hai installato la beta prima del cambio di nome, hai il vecchio pacchetto `mindwtr-bin-beta`. Quel pacchetto è stato ritirato e non riceve più aggiornamenti. Passa al nome attuale:

```bash
sudo pacman -R mindwtr-bin-beta
paru -S mindwtr-beta-bin
```

Rimuovere il pacchetto non elimina i tuoi dati di Mindwtr.

Per tornare alla versione stabile, installa invece `mindwtr-bin`.

## Linux - beta su Flathub

Aggiungi una volta il repository remoto beta di Flathub, poi installa il ramo beta:

```bash
flatpak remote-add --if-not-exists flathub-beta https://flathub.org/beta-repo/flathub-beta.flatpakrepo
flatpak install flathub-beta tech.dongdongbh.mindwtr//beta
```

Avvia esplicitamente la versione beta:

```bash
flatpak run --branch=beta tech.dongdongbh.mindwtr
```

Puoi tenere installate insieme la versione stabile e la beta. Per fare in modo che l’icona sul desktop apra il ramo beta:

```bash
flatpak make-current tech.dongdongbh.mindwtr beta
```

Per riportare in seguito l’icona alla versione stabile:

```bash
flatpak make-current tech.dongdongbh.mindwtr stable
```

## Linux - repository beta APT e RPM

Chi usa Debian o Ubuntu può aggiungere il repository APT beta (la chiave di firma è la stessa del repository stabile):

```bash
curl -fsSL https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key | sudo gpg --dearmor -o /usr/share/keyrings/mindwtr-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/mindwtr-archive-keyring.gpg] https://dongdongbh.github.io/Mindwtr/deb-beta ./" | sudo tee /etc/apt/sources.list.d/mindwtr-beta.list
sudo apt update
sudo apt install mindwtr
```

Chi usa Fedora, RHEL o openSUSE può aggiungere il repository DNF/YUM beta:

```bash
cat <<'EOF' | sudo tee /etc/yum.repos.d/mindwtr-beta.repo
[mindwtr-beta]
name=Mindwtr Beta Repository
baseurl=https://dongdongbh.github.io/Mindwtr/rpm-beta
enabled=1
gpgcheck=0
repo_gpgcheck=1
gpgkey=https://dongdongbh.github.io/Mindwtr/mindwtr.gpg.key
EOF

sudo dnf install mindwtr
```

Anche le versioni stabili vengono pubblicate nei repository beta. Nei metadati dei pacchetti le candidate al rilascio hanno versioni come `1.2.0~rc.3`, che sia APT sia DNF ordinano prima della `1.2.0` definitiva: così i normali aggiornamenti ti portano da sole da una candidata al rilascio alla versione stabile corrispondente.

Per lasciare il repository beta, rimuovi `/etc/apt/sources.list.d/mindwtr-beta.list` (oppure `/etc/yum.repos.d/mindwtr-beta.repo`) e reinstalla dal repository stabile.

## Docker - tag beta

Ogni versione arriva su GHCR con il suo tag di versione, e il tag mobile `beta` punta sempre alla versione più recente (candidata al rilascio o stabile), quindi chi usa `beta` non deve mai cambiare tag. `latest` resta sull’ultima versione stabile:

```bash
docker pull ghcr.io/dongdongbh/mindwtr-app:beta
docker pull ghcr.io/dongdongbh/mindwtr-cloud:beta
```

Puoi fissare una specifica versione di prova indicandone il numero, per esempio `ghcr.io/dongdongbh/mindwtr-app:1.2.0-rc.1`. Per la configurazione con compose vedi [Installazione con Docker](/it/power-users/docker-deployment).

## Windows, AppImage, APK FOSS e altri download diretti

Le versioni di prova vengono pubblicate su GitHub Releases e segnate come pre-release:

- [Versioni di Mindwtr](https://github.com/dongdongbh/Mindwtr/releases)

Cerca le versioni con un suffisso di pre-release come `-rc` o `-beta`. Le versioni stabili sono sempre disponibili nella stessa pagina.

## Segnalare problemi delle beta

Se trovi un bug, [apri una issue](https://github.com/dongdongbh/Mindwtr/issues/new/choose) e indica:

- la tua piattaforma
- la versione indicata in **Impostazioni -> Informazioni**
- che cosa ti aspettavi
- che cosa è successo invece

Le segnalazioni sulle beta sono più utili quando indicano la piattaforma e la versione esatta, perché le correzioni delle candidate al rilascio spesso cambiano da un canale all’altro.
