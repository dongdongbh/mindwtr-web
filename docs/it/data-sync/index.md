# Dati e sincronizzazione

Mindwtr salva i dati in locale e offre diverse possibilità di sincronizzazione tra i dispositivi.

Mindwtr **non** gestisce un servizio cloud ospitato. La sincronizzazione parte dai dati in locale ed è configurata da te: scegli tu come il file `data.json` (e `attachments/`) passa da un dispositivo all’altro. Nulla si sposta finché non configuri una delle opzioni qui sotto. Una volta configurata, funziona da sola.

Le versioni attuali per computer e dispositivi mobili dividono le impostazioni in due pagine:
- **Impostazioni → Sincronizzazione** per configurare il backend, le opzioni di sincronizzazione, la cronologia e gli snapshot di ripristino
- **Impostazioni → Dati** per backup, ripristino, importazioni, pulizia degli allegati e diagnostica

Questa pagina è la guida per chi usa l’app: configurazione e recupero. Le regole di unione e i campi diagnostici per i manutentori sono in [Algoritmo di sincronizzazione](/it/data-sync/sync-algorithm).

Per l’importazione di un vault su computer e i link alle note, vedi [Integrazione con Obsidian](/it/power-users/obsidian).

---

## Dove sono salvati i dati

### Computer

I dati sono salvati in un database SQLite locale, con un file JSON per sincronizzazione e backup:

| Piattaforma | Database (SQLite)                                  | JSON (sincronizzazione/backup)                         |
| ----------- | -------------------------------------------------- | ------------------------------------------------------ |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`                 | `~/.local/share/mindwtr/data.json`                     |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                      | `%APPDATA%/mindwtr/data/data.json`                          |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db`  | `~/Library/Application Support/mindwtr/data/data.json`      |

La configurazione è salvata a parte:

| Piattaforma | Percorso                                      |
| ----------- | --------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`               |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`               |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

> Le vecchie versioni Tauri usavano su Linux `~/.config/tech.dongdongbh.mindwtr/` e `~/.local/share/tech.dongdongbh.mindwtr/`. Quando vengono trovate, sono migrate in automatico.

### Dispositivi mobili

I dati sono salvati in un database SQLite locale, con un file JSON per sincronizzazione e backup:

- **Database SQLite**: `mindwtr.db`
- **Backup JSON**: `data.json`

---

## Backend di sincronizzazione

Mindwtr supporta direttamente cinque backend di sincronizzazione:

- **Sincronizzazione nativa iCloud / CloudKit**: sincronizzazione nativa solo per Apple, per i dati principali e gli allegati, dove disponibile
- **Sincronizzazione con file**: una cartella o un file scelti da te (`data.json` + `attachments/`)
- **Sincronizzazione Dropbox con OAuth**: sincronizzazione diretta con una cartella App di Dropbox, nelle versioni compatibili
- **WebDAV**: qualsiasi endpoint WebDAV compatibile
- **Mindwtr Cloud (self-hosted)**: il tuo endpoint `apps/cloud`

![Configurare la sincronizzazione: scegli un backend nelle Impostazioni, inserisci la cartella, l’URL del server o l’accesso, poi premi Salva, che prova la destinazione. WebDAV richiede anche una prova di scrittura e la passphrase è facoltativa. Le diramazioni laterali mostrano una configurazione rifiutata, una sincronizzazione in pausa e un nuovo tentativo.](/assets/diagrams/sync-setup.svg)

[Apri il diagramma interattivo](/assets/diagrams/sync-setup.html){target="_self"}

### In breve

| Backend | Piattaforme | Impegno per configurarlo | Velocità relativa | Gestione dei conflitti | Ideale per |
| --- | --- | --- | --- | --- | --- |
| **Sincronizzazione con file** (cartella) | App native per computer e dispositivi mobili | Basso, scegli una cartella | La più veloce (semplice file system) | A livello di file; il servizio della cartella vede un solo file | Syncthing, client di cloud già installati, rete locale |
| **WebDAV** | App native; browser/PWA con CORS | Medio, URL del server + credenziali | Più lenta, un viaggio HTTP per ogni richiesta | Controllata dall’app, unione elemento per elemento | Nextcloud/ownCloud/Fastmail, spazio remoto tuo |
| **Mindwtr Cloud (self-hosted)** | App native + browser/PWA | Più alto, installare `apps/cloud` + token | Veloce, un solo endpoint, il server unisce in scrittura | Unione nell’app e sul server | Più dispositivi che modificano insieme |
| **Dropbox** | Versioni native compatibili | Basso, accesso con OAuth | Media, API del provider | Controllata dall’app, unione elemento per elemento | L’opzione cloud più semplice senza un server tuo |
| **iCloud / CloudKit** | Versioni Apple | Basso, un interruttore nelle Impostazioni | Veloce, sincronizzazione per record | Unione per record di CloudKit | Insiemi di soli dispositivi Apple |

Le differenze di velocità contano soprattutto con gli allegati grandi, che WebDAV e Dropbox trasferiscono uno per uno. In [Ciclo di vita dei dati](/it/data-sync/data-lifecycle) trovi che cosa si sposta davvero durante una sincronizzazione.

### Proprietà dei dati

| Modalità | Una copia lascia il dispositivo? | Che cosa controlli tu | Copia remota |
| --- | --- | --- | --- |
| **Sincronizzazione spenta** | No | Il dispositivo e i suoi backup | Nessuna |
| **Sincronizzazione con file** | Solo se un altro strumento replica la cartella scelta | La cartella e ogni provider o dispositivo che la sincronizza | `data.json` e i file allegati in quella cartella |
| **Dropbox** | Sì | L’account Dropbox collegato | `/Apps/Mindwtr/data.json` e gli allegati nella cartella dell’app |
| **iCloud / CloudKit** | Sì | L’ID Apple e l’account iCloud | Record di CloudKit e allegati |
| **WebDAV** | Sì | L’endpoint, l’account e le credenziali | `data.json` e gli allegati su quel server WebDAV |
| **Mindwtr Cloud (self-hosted)** | Sì | L’installazione, lo spazio di archiviazione e il token di accesso | Dati di sincronizzazione e allegati su quel server |

Le app native usano come fonte di verità un database SQLite locale. La versione per browser/PWA tiene invece i suoi dati locali nella memoria del browser legata all’origine del sito, quindi cancellare i dati del sito o cambiare l’origine del sito fa perdere l’accesso a quella copia locale. La sincronizzazione con file non è disponibile nel browser. WebDAV nel browser funziona solo quando le regole CORS del server consentono l’origine della PWA.

La sincronizzazione basata su file usa JSON leggibile da una persona e conserva gli allegati come file, quindi considera la cartella scelta, l’account del provider o il server come uno spazio di archiviazione di fiducia. Mindwtr non gestisce un servizio di sincronizzazione ospitato. Le richieste dirette a Dropbox non passano dallo sviluppatore di Mindwtr, e i token di Dropbox restano sul tuo dispositivo.

In **Impostazioni → Sincronizzazione**, le versioni compatibili li mostrano in un unico selettore del backend, poi spiegano come configurare quello scelto:

- **Sincronizzazione cloud**: **Dropbox** e **iCloud** sulle piattaforme Apple
- **Sincronizzazione cartella / file**: **File**
- **Avanzate / server personalizzato**: **WebDAV** e **Self-hosted**

Le configurazioni Dropbox esistenti continuano a funzionare; ora sono mostrate come backend **Dropbox** di primo livello sotto la spiegazione **Sincronizzazione cloud**, invece che dentro una scelta tra self-hosted e provider cloud.

### Provider supportati direttamente e indirettamente

- **Provider e protocolli supportati direttamente**: iCloud / CloudKit nativo nelle versioni Apple compatibili, server WebDAV, l’endpoint self-hosted di Mindwtr e Dropbox con OAuth (nelle versioni compatibili).
- **Provider supportati indirettamente**: iCloud Drive, Google Drive, OneDrive, Syncthing, cartelle di rete e Dropbox tramite la sincronizzazione con file.
- **Importante**: la sincronizzazione nativa iCloud è **solo per Apple**. Android, Windows e Linux devono usare la sincronizzazione con file, WebDAV, Mindwtr Cloud o Dropbox.

**Indicazioni rapide:**
- **Dropbox**: l’opzione cloud multipiattaforma più semplice nelle versioni compatibili; ti colleghi con OAuth e Mindwtr usa la sua cartella App di Dropbox.
- **Syncthing**: sincronizzazione di file da dispositivo a dispositivo. Funziona meglio nella stessa rete locale o sottorete. Per la sincronizzazione a distanza usa un relay di Syncthing o una VPN mesh (Nebula/Tailscale).
- **WebDAV**: usa un provider che supporta WebDAV (per esempio Nextcloud, ownCloud, Fastmail, self-hosted).
- **iCloud**: usa la sincronizzazione nativa iCloud nelle versioni Apple compatibili, compresi gli allegati, oppure iCloud Drive tramite la sincronizzazione con file.
- **Google Drive/OneDrive**: usa la sincronizzazione con file (e, quando serve, app ponte su Android).

## Consigli sulla sincronizzazione

- **La sincronizzazione cloud più semplice, pronta all’uso:** Dropbox con OAuth nelle versioni compatibili.
- **La configurazione migliore per soli dispositivi Apple:** iCloud / CloudKit nativo nelle versioni Apple compatibili.
- **La migliore sincronizzazione remota con uno spazio tuo:** WebDAV o Mindwtr Cloud (self-hosted). L’app controlla il ciclo di sincronizzazione e unisce elemento per elemento.
- **Android + Windows senza un account cloud:** sincronizzazione con file tramite Syncthing sulla tua rete Wi-Fi. Segui l’ordine di configurazione di Syncthing descritto più sotto, e lascia che entrambi i dispositivi completino il primo scambio con Syncthing prima di aprire Mindwtr sul secondo.
- **Sincronizzazione con file (Syncthing/Dropbox/ecc.):** funziona, e Mindwtr unisce comunque elemento per elemento ogni volta che legge il file; ma lo strumento della cartella replica `data.json` con i suoi tempi, e quando due dispositivi scrivono prima che le copie si allineino, **è quello strumento a risolvere la collisione a livello di file intero** (vince il file più recente, oppure si crea una copia `sync-conflict`), quindi la versione di una delle due parti può essere messa da parte prima che Mindwtr possa unirla.
- **Buone pratiche per la sincronizzazione con file:** evita di modificare su due dispositivi contemporaneamente, e aspetta che la sincronizzazione finisca prima di aprire l’app su un altro dispositivo. Se compaiono conflitti, tieni il `data.json` più recente ed elimina le copie `data.json.sync-conflict-*`.

### Proxy su computer

Su computer Mindwtr può usare un proxy HTTP(S) facoltativo per le richieste di rete come WebDAV, Dropbox, la sincronizzazione Cloud self-hosted e gli abbonamenti ai calendari esterni.

Impostalo in **Impostazioni → Avanzate → Rete → URL del proxy**. Usa un URL completo come `http://proxy-host:port` o `https://proxy-host:port`. Lascialo vuoto per usare il comportamento di rete predefinito, comprese le variabili d’ambiente `HTTP_PROXY` / `HTTPS_PROXY` supportate.

Il campo nell’app è volutamente minimo: è un solo URL del proxy, non un gestore completo dei proxy. SOCKS, file PAC e regole di proxy per singolo backend non si configurano lì. L’impostazione non si sincronizza tra i dispositivi.

## Recuperare i conflitti

Di solito Mindwtr risolve da solo i conflitti tra elementi. Se un’attività che avevi eliminato ricompare dopo una sincronizzazione, la causa più comune è una modifica contemporanea su un altro dispositivo, dentro la finestra di ambiguità tra eliminazione e modifica. Quando i numeri di revisione sono pari e gli orari delle operazioni sono entro 30 secondi, Mindwtr conserva la modifica, per non scartare lavoro senza avvisarti.

Che cosa fare:
1. Apri **Impostazioni → Sincronizzazione** e controlla nello stato o nella cronologia dell’ultima sincronizzazione se ci sono conflitti.
2. Se l’attività ricomparsa continua a non servirti, eliminala di nuovo dopo che tutti i dispositivi hanno finito di sincronizzare.
3. Se i due dispositivi non sono ancora d’accordo, sincronizza a mano un dispositivo alla volta, poi tieni la versione che vuoi ed elimina o ripristina ancora una volta.
4. Se devi recuperare dati più vecchi, usa **Impostazioni → Dati** o **Impostazioni → Sincronizzazione → Snapshot di ripristino** prima di fare altre modifiche. Su iPhone e iPad con la v1.4.0 o successive, gli snapshot di ripristino sono in **Impostazioni → Dati → Backup**.

### 1. Sincronizzazione nativa iCloud / CloudKit (solo Apple)

Mindwtr ha un backend **iCloud** nativo nelle versioni Apple compatibili.

- **Guida**: [Sincronizzazione iCloud](/it/data-sync/icloud)
- **Ideale per**: configurazioni con soli dispositivi Apple, quando vuoi qualcosa di più semplice che gestire una cartella condivisa
- **Non adatta a**: dispositivi Android, Windows o Linux nella stessa sincronizzazione

Questo backend è disponibile su iPhone, iPad e macOS. Se su macOS preferisci una configurazione basata su una cartella, puoi comunque usare **iCloud Drive + sincronizzazione con file**.

### 2. Sincronizzazione con file

Sincronizza tramite un file JSON condiviso con qualsiasi servizio di sincronizzazione basato su cartelle:

- Dropbox
- Google Drive
- Syncthing
- OneDrive
- iCloud Drive
- Qualsiasi cartella di rete

#### iCloud Drive come sincronizzazione con file (macOS + iOS)

iCloud Drive funziona con Mindwtr anche tramite la **sincronizzazione con file**, se vuoi sincronizzare tramite una cartella condivisa invece che con il backend nativo CloudKit.

Configurazione consigliata:
1. Su macOS crea una cartella come `iCloud Drive/Mindwtr`.
2. In Mindwtr per computer imposta **Backend di sincronizzazione = File** e scegli quella cartella.
3. Esporta una volta per creare `data.json` e `attachments/`.
4. Aspetta che iCloud Drive finisca il caricamento.
5. Su iOS, in **Impostazioni → Sincronizzazione → Seleziona cartella** di Mindwtr per dispositivi mobili, scegli la stessa cartella di iCloud Drive in File.
   - Se un provider è disattivato nella scelta delle cartelle di iOS, scegli un qualsiasi file JSON dentro la cartella di destinazione. Mindwtr userà comunque quella cartella per `data.json` e `attachments/`.

Importante:
- Sincronizza sia `data.json` **sia** `attachments/`. Gli allegati fanno parte dei dati sincronizzati.
- Non spostare solo `data.json` senza `attachments/`, altrimenti metadati e file degli allegati possono disallinearsi.
- Se «Ottimizza spazio» di iCloud toglie i file dal dispositivo, lascia che File li scarichi di nuovo prima di avviare una sincronizzazione manuale.

#### Segnalibri di file su iOS per Google Drive, OneDrive e altri provider di File

Su iOS, Google Drive, OneDrive e provider simili si possono usare tramite la **sincronizzazione con file** quando rendono disponibile un file nella scelta di File. Se la scelta della cartella non è disponibile, scegli un file JSON esistente nella cartella di destinazione; Mindwtr salva un segnalibro con accesso limitato e lo usa per le letture e le scritture successive.

Questa modalità basata su un file sincronizza `data.json`. Le cartelle degli allegati non sono disponibili con tutti i segnalibri dei provider di File, quindi usa iCloud/CloudKit nativo, Dropbox, WebDAV o il Cloud self-hosted quando gli allegati devono sincronizzarsi in modo affidabile. Se iOS segnala che l’accesso del segnalibro è scaduto, scegli di nuovo il file di sincronizzazione in **Impostazioni → Sincronizzazione**.

#### Note su Syncthing (configurazione consigliata)

Syncthing funziona bene con Mindwtr, ma l’ordine della prima configurazione conta.
I dispositivi devono potersi raggiungere: meglio nella stessa sottorete o rete locale, oppure tramite un relay o una VPN mesh (per esempio Nebula o Tailscale) se vuoi sincronizzare a distanza.

**Procedura consigliata:**
1. Crea una sola cartella Syncthing (per esempio `Mindwtr/`) e lasciala sincronizzare del tutto.
2. Su computer scegli quella cartella in **Impostazioni → Sincronizzazione**, con il backend **File** selezionato.
3. Usa **Esporta backup** in quella cartella per creare `data.json` e `attachments/`.
4. Aspetta che Syncthing finisca di sincronizzare con il telefono.
5. Sul dispositivo mobile scegli la stessa cartella in **Impostazioni → Sincronizzazione**.

**Perché vedi `attachments (1)` / `attachments (2)`**
Syncthing crea cartelle doppie quando entrambi i dispositivi creano o modificano la stessa cartella nello stesso momento. Succede spesso se entrambi aprono Mindwtr prima che la prima sincronizzazione sia finita.

**Come sistemare i doppioni:**
1. Scegli la cartella `attachments/` «vera» (di solito quella con più file).
2. Sposta i file da `attachments (1)`/`attachments (2)` in `attachments/`.
3. Elimina le cartelle doppie e lascia che Syncthing allinei le copie.

**Importante:** non sincronizzare direttamente `~/.local/share/mindwtr`. Sui dispositivi mobili l’archivio è isolato. Usa invece la cartella di sincronizzazione + `data.json`.
Se hai già sincronizzato la cartella dei dati dell’app, passa a una cartella di sincronizzazione dedicata e sceglila di nuovo nelle Impostazioni.

#### Google Drive su Android (sincronizzazione con file) e Dropbox come alternativa con file

Google Drive **non** offre WebDAV. Se vuoi usare Google Drive con la sincronizzazione con file su Android, ti serve un’app ponte che tenga sincronizzata una cartella locale (così Mindwtr può leggere e scrivere direttamente `data.json`).

Chi usa Dropbox su Android può usare la sincronizzazione nativa con Dropbox nelle versioni compatibili. Se preferisci la sincronizzazione con file, lo stesso metodo con un’app ponte funziona anche per Dropbox.

Esempi:
- **Dropsync** (Dropbox)
- **Autosync** (Google Drive)
- **FolderSync** (generico)

Poi indica a Mindwtr la cartella locale sincronizzata in **Impostazioni → Sincronizzazione**.

#### OneDrive su Android (configurazione consigliata)

L’app ufficiale di OneDrive per Android **non** tiene una cartella locale in sincronizzazione bidirezionale continua.
Per usare OneDrive in modo affidabile con Mindwtr su Android, installa un’app «ponte»:

- **OneSync (Autosync for OneDrive)**
- **FolderSync**

Poi:
1. Crea una cartella di OneDrive per Mindwtr (da computer).
2. Usa l’app ponte per sincronizzare quella cartella con una cartella locale su Android.
3. In Mindwtr scegli quella cartella locale in **Impostazioni → Sincronizzazione** (Mindwtr userà il file `data.json` al suo interno).

#### Flatpak (Linux)

La versione Flatpak funziona in una sandbox e non chiede un accesso proprio al file system. Quando scegli una cartella di sincronizzazione, il portale dei file del desktop dà accesso solo a quella cartella, e Mindwtr può mostrare il percorso come qualcosa del tipo `/run/user/1000/doc/abcd/Mindwtr`.

- Quel percorso è la mappatura del portale verso la cartella che hai scelto, non una cartella di dati separata di Mindwtr.
- Indica a Syncthing e agli altri strumenti di sincronizzazione la cartella che hai scelto all’inizio. Non possono vedere il percorso del portale, che esiste solo dentro la sandbox di Mindwtr.

Controlla che `data.json` compaia nella cartella che hai scelto. Se non c’è, l’accesso tramite il portale non funziona sulla tua configurazione, e come ripiego puoi dare a Mindwtr l’accesso diretto a una cartella:

```bash
flatpak override --user --filesystem="$HOME/Mindwtr" tech.dongdongbh.mindwtr
```

Poi riavvia Mindwtr. È un passaggio per risolvere un problema, non la configurazione normale: la strada prevista è il portale, quindi segnalalo se ti serve.

### 3. Sincronizzazione WebDAV

Sincronizza direttamente con un server WebDAV:

- Nextcloud
- ownCloud
- Fastmail
- Qualsiasi server compatibile con WebDAV

Ora Mindwtr crea da solo le cartelle superiori mancanti prima del primo `PUT`, così puoi indicargli una nuova cartella vuota senza creare a mano ogni livello.

WebDAV usa HTTPS per gli URL pubblici. L’HTTP semplice è consentito in automatico per le destinazioni locali o private riconosciute, come `localhost`, `127.0.0.1`, `10.x.x.x`, da `172.16.x.x` a `172.31.x.x`, `192.168.x.x`, gli indirizzi IPv6 di loopback o privati, `*.local` e `*.home.arpa`. Per DNS personalizzati, nomi host di VPN, Tailscale, ZeroTier e qualsiasi nome non riconosciuto come locale o privato, usa HTTPS oppure attiva **Consenti connessioni non sicure (HTTP)** nelle impostazioni di sincronizzazione. I dati viaggiano allora senza cifratura, quindi usa questa eccezione solo su una rete di cui ti fidi. Su iOS l’interruttore non può superare la regola di Apple: iOS blocca l’HTTP semplice verso un nome di dominio completo, come un nome Tailscale `*.ts.net`, anche con l’interruttore attivo. Su iPhone e iPad usa HTTPS per quei nomi; con Tailscale, `tailscale serve` dà al server un indirizzo HTTPS.

### 4. Mindwtr Cloud (self-hosted)

Per gli utenti esperti, Mindwtr include un semplice server di sincronizzazione (`apps/cloud`) da gestire in proprio.

- **Protocollo**: semplice API REST (GET/PUT)
- **Autenticazione**: token Bearer (associato a uno specifico file di dati sul server)
- **Installazione**: Node.js/Bun
- **Configurazione con Docker**: [Installazione con Docker](/it/power-users/docker-deployment)
- **Guida operativa**: [Installazione del cloud](/it/data-sync/cloud-deployment)

Nota importante per i client:

- **HTTPS è obbligatorio per gli URL pubblici di Mindwtr Cloud.** L’HTTP semplice è consentito in automatico per le destinazioni locali o private, come `localhost`, `127.0.0.1`, `10.x.x.x`, da `172.16.x.x` a `172.31.x.x`, `192.168.x.x`, gli indirizzi IPv6 di loopback o privati, `*.local` e `*.home.arpa`.
- Se esponi il Cloud fuori da una rete locale di fiducia, metti il server dietro HTTPS con un reverse proxy come `caddy`, `nginx` o `traefik`.
- Usa HTTPS per DNS personalizzati, nomi host di VPN, Tailscale, ZeroTier e qualsiasi nome non riconosciuto come locale o privato, oppure attiva **Consenti connessioni non sicure (HTTP)** nelle impostazioni di sincronizzazione per accettare quel nome host in HTTP semplice. I dati viaggiano allora senza cifratura, quindi usalo solo su una rete di cui ti fidi. Su iOS l’interruttore non può superare la regola di Apple: iOS blocca l’HTTP semplice verso un nome di dominio completo, come un nome Tailscale `*.ts.net`, anche con l’interruttore attivo. Su iPhone e iPad usa HTTPS per quei nomi; con Tailscale, `tailscale serve` dà al server un indirizzo HTTPS.

### 5. Sincronizzazione Dropbox con OAuth

Mindwtr supporta anche la sincronizzazione diretta con Dropbox nelle versioni per computer e dispositivi mobili compatibili.

- **Ambito di accesso**: cartella App di Dropbox (`/Apps/Mindwtr/`)
- **Dati sincronizzati**: `data.json` e `attachments/*`
- **Autenticazione**: OAuth 2.0 + PKCE
- **Configurazione**: scegli **Dropbox** in **Impostazioni → Sincronizzazione**, collega il tuo account, poi esegui **Testa connessione**
- **Guida**: [Sincronizzazione Dropbox](/it/data-sync/dropbox)

---

## Come funziona la sincronizzazione

### Sincronizzazione automatica

Mindwtr sincronizza da solo in queste situazioni:

- **All’avvio**: poco dopo l’apertura dell’app.
- **Quando i dati cambiano**: poco dopo le modifiche ad attività e progetti, con una breve attesa così le modifiche rapide si sincronizzano insieme.
- **Quando l’app torna in primo piano**: quando l’app per computer torna attiva, al massimo ogni 30 secondi; avviene anche senza modifiche locali, così i cambiamenti remoti arrivano in fretta.
- **Quando lasci l’app o la mandi in background**: quando passi a un’altra finestra sul computer, ma solo se ci sono modifiche locali da inviare.
- **Controllo periodico su computer**: ogni 15 minuti mentre Mindwtr è in esecuzione.

I tentativi automatici dopo un errore del backend partono dopo circa un minuto e salgono fino a dieci minuti dopo errori ripetuti. Un ritardo indicato dal provider può sostituire questi tempi. La sincronizzazione manuale resta disponibile.

### Sincronizzazione su telefono e batteria

Su Android e iOS valgono le situazioni descritte sopra, con due differenze. Mindwtr sincronizza quando lasci l’app e di nuovo quando ci torni, se l’ultima sincronizzazione è più vecchia di 30 secondi. Per WebDAV, cloud self-hosted, Dropbox e iCloud registra anche un’attività pianificata in background con un intervallo minimo di 15 minuti, anche ad app chiusa; quando possa davvero avvenire lo decide il sistema operativo; la sincronizzazione con file non registra mai questa attività e sincronizza solo mentre l’app è aperta. Dopo ogni ciclo automatico l’app aspetta almeno nove volte la durata di quel ciclo prima di avviare il successivo (minimo 5 secondi, massimo 5 minuti), così una libreria grande si sincronizza meno spesso invece che di continuo.

Il costo di un ciclo cresce con la dimensione della libreria e con la quantità di cambiamenti. La crittografia della sincronizzazione non pesa sulla batteria: cifrare o decifrare il documento richiede pochi millisecondi per ciclo, e la derivazione della chiave, volutamente lenta, avviene solo quando imposti, cambi o inserisci la passphrase.

Se la sincronizzazione consuma comunque più batteria di quanto vorresti:

- **Limita l’uso in background** di Mindwtr nelle impostazioni della batteria di Android. Così si ferma solo l’attività pianificata; la sincronizzazione ad app aperta non cambia. È sicuro per i tuoi dati: ogni ciclo è una lettura, un’unione e una scrittura complete, e un ciclo interrotto dal sistema riparte semplicemente dall’inizio la volta successiva che l’app è aperta.
- **Usa la sincronizzazione con file** con un’app di sincronizzazione a tua scelta, se non ti serve che sia Mindwtr a sincronizzare in background.

La pianificazione in background è automatica e la scelta dell’intervallo è stata tolta. La prossima volta che apri l’app, gli intervalli salvati in precedenza, compreso Disattivato, passano alla stessa pianificazione automatica. Spegnere del tutto la sincronizzazione disattiva comunque quella in background. Il sistema operativo può ritardare o saltare le attività pianificate; la sincronizzazione manuale e quella ad app aperta restano disponibili.

### Opzioni di sincronizzazione delle impostazioni

Mindwtr può sincronizzare alcune preferenze tra i dispositivi. Configurale in **Impostazioni → Sincronizzazione → Opzioni di sincronizzazione impostazioni**.

Le opzioni disponibili comprendono:
- **Aspetto** (tema)
- **Lingua e formato della data**
- **Preferenze GTD** (orario di pianificazione predefinito, limite delle scelte di oggi, layout dell’editor delle attività)
- **URL calendari esterni** (abbonamenti ICS)
- **Impostazioni dell’IA** (modelli e provider)
- **Filtri salvati** (filtri predefiniti di Adesso)

> Chiavi API, URL personalizzati degli endpoint IA (compreso quello del riconoscimento vocale), parametri aggiuntivi delle richieste e percorsi dei modelli locali non vengono mai sincronizzati. Inserisci un endpoint personalizzato una volta su ogni dispositivo.
> I conflitti tra impostazioni si risolvono per gruppo. Se due dispositivi modificano quasi nello stesso momento campi diversi dello stesso gruppo di impostazioni, l’aggiornamento più recente del gruppo può sovrascrivere quello più vecchio.

### Strategia di unione

Mindwtr usa per ogni elemento la regola **«vince l’ultima modifica» (Last-Write-Wins, LWW) con le revisioni**:
- Ogni attività, progetto, sezione e ambito ha una data e ora `updatedAt`.
- Quando ci sono, i metadati di revisione (`rev` e `revBy`) vengono usati prima di ripiegare sulla semplice data e ora.
- Gli elementi eliminati in modo logico (tracce di eliminazione) vengono conservati, così le eliminazioni si propagano correttamente tra i dispositivi.

I conflitti tra eliminazione e modifica usano l’**ora dell’ultima operazione**, non solo il valore grezzo di `updatedAt`:
- Per gli elementi eliminati, Mindwtr confronta `deletedAt` con l’ultimo aggiornamento dell’elemento ancora attivo.
- Se l’eliminazione e la modifica sono a più di 30 secondi di distanza, vince l’operazione più recente.
- Dentro quella finestra di ambiguità di 30 secondi, vince comunque il numero di revisione più alto, quando c’è. Altrimenti Mindwtr conserva l’elemento attivo invece di dare subito ragione alla traccia di eliminazione.
- In pratica: se elimini un’attività su un dispositivo entro circa 30 secondi da una modifica fatta su un altro, l’attività modificata può ricomparire dopo la sincronizzazione. Se volevi davvero eliminarla, eliminala di nuovo dopo che i dispositivi si sono sincronizzati.

Le date e ore future dovute a orologi sballati, più avanti di 5 minuti rispetto all’orologio dell’unione, vengono limitate durante i controlli di sicurezza dell’unione, così un orologio sbagliato non prevale per sempre. Se entrambe le parti vengono limitate nel futuro, Mindwtr mantiene comunque il loro ordine relativo invece di considerarle un falso pareggio.

Gli spareggi dettagliati dell’unione, i nuovi tentativi e gli esempi di conflitto sono in [Algoritmo di sincronizzazione](/it/data-sync/sync-algorithm). Questa pagina tiene solo la panoramica sull’archiviazione e sul funzionamento.

La conservazione dell’archivio (disponibile dalla v1.3.4, spenta per impostazione predefinita) è separata dalla conservazione delle tracce di eliminazione. La scadenza elimina i contenuti archiviati dalla libreria attuale e crea segni di eliminazione con la data effettiva dell’eliminazione. Il periodo predefinito di conservazione delle tracce di eliminazione resta di **90 giorni**; un segno di un elemento genitore può restare più a lungo finché ci sono figli che lo usano. La conservazione dell’archivio non cancella backup, snapshot di ripristino, esportazioni o cronologia delle versioni gestita dal provider già esistenti. Quali elementi sono idonei e come funziona la conferma è spiegato in [Archiviate su computer](/it/use/desktop) e in [Cronologia su dispositivi mobili](/it/use/mobile).

### Conflitti visibili e orologi sfasati

Dopo ogni sincronizzazione Mindwtr salva nelle impostazioni alcune statistiche:

- **Conflitti**: il numero totale dei conflitti e un piccolo campione degli ID in conflitto
- **Sfasamento orologio**: lo sfasamento massimo osservato tra le date e ore dei dispositivi
- **Correzioni timestamp**: quando `updatedAt < createdAt`, le date e ore vengono corrette durante l’unione

Puoi vedere questi dettagli in **Impostazioni → Sincronizzazione** (su computer e dispositivi mobili). Valori di sfasamento alti di solito indicano che gli orologi dei dispositivi non sono allineati.
Su dispositivo mobile le voci della cronologia di sincronizzazione sono compresse per impostazione predefinita; tocca per espanderle.

### Sincronizzazione e pulizia degli allegati

- Gli allegati si sincronizzano **dopo** l’unione dei metadati.
- Gli allegati mancanti restano come segnaposto finché non vengono scaricati.
- Mindwtr ripulisce le copie locali e i metadati degli allegati orfani. Su computer puoi avviare la pulizia anche da **Impostazioni → Dati**.
- WebDAV e gli altri backend con eliminazione per versioni possono eliminare l’oggetto sul server. Questa pulizia usa i riferimenti noti al dispositivo attuale, non un conteggio globale. Lascia sincronizzare i dispositivi prima di eliminare allegati condivisi, e allega di nuovo il file se la pulizia elimina una copia remota che serve ancora a un altro dispositivo.
- La sincronizzazione con file cancella i metadati orfani e le registrazioni locali, ma conserva nella cartella condivisa le generazioni immutabili degli allegati. Un dispositivo rimasto indietro potrebbe ancora usare uno di quei file, quindi Mindwtr non può dimostrare che l’eliminazione automatica sia sicura. La cartella può crescere nel tempo.

Per recuperare spazio con la sincronizzazione con file, fai prima una copia a livello di file system dell’intera cartella condivisa, compresi `data.json` e `attachments/`, e conserva la copia fuori dal servizio di sincronizzazione. Poi lascia che tutti i dispositivi finiscano di sincronizzare. Elimina solo i file di generazione degli allegati che hai verificato non servire a nessun dispositivo. Eliminare il documento dei dati di Mindwtr, i file di blocco o una generazione che non sai riconoscere può far perdere dati.

---

## Configurare la sincronizzazione su computer

### Sincronizzazione con file

1. Apri **Impostazioni → Sincronizzazione**
2. Imposta **Backend di sincronizzazione** su **File**
3. Fai clic su **Sfoglia…** e scegli una cartella del tuo servizio di sincronizzazione
4. Fai clic su **Salva**

Mindwtr sincronizzerà da solo all’avvio e quando i dati cambiano.

### Sincronizzazione WebDAV

1. Apri **Impostazioni → Sincronizzazione**
2. Imposta **Backend di sincronizzazione** su **WebDAV**
3. Inserisci i dati del tuo server WebDAV:
   - **URL**: URL della cartella; Mindwtr salverà `data.json` al suo interno (per esempio `https://nextcloud.example.com/remote.php/dav/files/user/Mindwtr`)
   - **Nome utente**: il tuo nome utente WebDAV
   - **Password**: la tua password WebDAV
4. Fai clic su **Salva WebDAV**

Se il percorso della cartella di destinazione non esiste ancora, Mindwtr prova a creare da solo le raccolte superiori mancanti prima di caricare `data.json`.

Prima di iniziare a sincronizzare, Mindwtr verifica che il server scriva in modo sicuro. Il server deve restituire un ETag forte per `data.json` e rispettare le condizioni `If-None-Match` e `If-Match` per creazioni, sostituzioni ed eliminazioni. Le configurazioni WebDAV salvate senza una prova di sicurezza registrata fanno la stessa verifica prima di sincronizzare. Se la verifica non riesce, Mindwtr ferma la sincronizzazione e segnala che il server non è compatibile; prima di riprovare usa un server o una configurazione che supporti queste condizioni.

Su computer, svuota l’URL WebDAV e fai clic su **Salva WebDAV** per eliminare le impostazioni e la password WebDAV salvate. Se WebDAV è attivo, la sincronizzazione si spegne; un altro backend attivo resta selezionato. Cambiare soltanto backend conserva le impostazioni precedenti per riusarle. Non devi modificare a mano file di configurazione o di associazione delle credenziali.

> **Nota per Linux:** se la tua sessione desktop non offre un portachiavi Secret Service (per esempio non è disponibile `org.freedesktop.secrets`), Mindwtr salva i segreti in chiaro in `~/.config/mindwtr/secrets.toml`, con permessi di accesso riservati al proprietario. Queste credenziali sono separate dal database delle attività.

> **Flatpak (v1.3.3):** le credenziali usano il portale Secret e un archivio locale cifrato. Non serve l’accesso diretto al portachiavi del sistema. Le credenziali di ripiego in chiaro esistenti vengono eliminate solo dopo una scrittura cifrata verificata. Se in passato avevi abilitato l’accesso al portachiavi con Flatseal e avevi salvato le credenziali solo nel portachiavi del sistema, ricollega Dropbox o inserisci di nuovo una volta le password interessate; quelle voci del sistema non vengono eliminate. Se il portale non è disponibile o l’accesso viene negato, Mindwtr mantiene il ripiego locale in chiaro e mostra un avviso. Questa modifica non è inclusa nella v1.3.2.

> **Snap (v1.3.10 e successive):** Mindwtr usa il portale Secret del desktop per cifrare le credenziali salvate in locale. Se il portale non è disponibile o l’accesso viene negato, Mindwtr avvisa quando salva una credenziale in chiaro.

> **Suggerimento:** per Nextcloud il formato dell’URL è:
> `https://your-server.com/remote.php/dav/files/USERNAME/path/to/folder`
>
> Sono supportati gli URL con una porta esplicita (per esempio `https://example.com:5000/mindwtr`).

## Configurare la sincronizzazione su dispositivi mobili

Su dispositivo mobile la sincronizzazione richiede di scegliere a mano una cartella, per i limiti di archiviazione di Android e iOS.

Su iOS alcuni provider cloud potrebbero non consentire la scelta della cartella in File. In quel caso scegli un qualsiasi file JSON dentro la cartella di sincronizzazione di destinazione; Mindwtr ricaverà e userà il percorso della cartella.

Su Android scegli una cartella sul dispositivo per la sincronizzazione con file. Per usare Google Drive, fai duplicare la cartella cloud in quella cartella locale da un’app separata di sincronizzazione delle cartelle, poi scegli la cartella locale in Mindwtr. Non scegliere direttamente la posizione cloud di Google Drive. Vedi più sopra **Google Drive su Android (sincronizzazione con file) e Dropbox come alternativa con file**. Dropbox o WebDAV sono alternative dirette.

### 1. Prima esporta i tuoi dati

1. Vai in **Impostazioni → Dati**
2. Tocca **Esporta backup**
3. Salva il file nella tua cartella di sincronizzazione. Su Android usa la stessa cartella sul dispositivo che sceglierai in Mindwtr

### 2. Scegli la cartella di sincronizzazione

1. In **Impostazioni → Sincronizzazione**
2. Tocca **Seleziona cartella**
3. Vai alla tua cartella di sincronizzazione
4. Scegli la cartella che contiene (o conterrà) `data.json`

### 3. Sincronizzazione automatica

Ora i dispositivi mobili sincronizzano da soli:
- Quando l’app va in background
- Dopo le modifiche ai dati, con un’attesa che dipende dal backend (remoto: 2 secondi per la prima modifica e 5 secondi per quelle successive; file: 8 e 15 secondi) e un ritmo basato sulla durata delle sincronizzazioni recenti
- Quando torni nell’app dopo più di 30 secondi per i backend remoti o 45 secondi per la sincronizzazione con file

Puoi anche toccare **Sincronizza** a mano in qualsiasi momento nelle Impostazioni.

---

## Il ponte tra SQLite e la sincronizzazione JSON

Mindwtr usa SQLite come archivio locale principale. `data.json` è l’istantanea per la sincronizzazione e il backup, non una seconda fonte di verità alla pari.

- **Avvio e letture normali**: l’app legge l’archivio locale basato su SQLite.
- **Sincronizzazione in uscita**: prima vengono completati i salvataggi locali in sospeso, poi l’istantanea attuale viene esportata in `data.json` o nell’archivio remoto.
- **Sincronizzazione in entrata**: il JSON esterno viene validato, normalizzato, unito ai dati locali e salvato di nuovo nell’archivio basato su SQLite.
- **Diagnostica di sincronizzazione locale al dispositivo**: campi come `lastSyncStats`, `lastSyncHistory` e i metadati di recupero delle scritture remote in sospeso restano locali e vengono tolti dai dati inviati.

Su computer e dispositivi mobili la modifica **non** si blocca durante la sincronizzazione. Invece, se i dati locali cambiano mentre è in corso una scrittura di sincronizzazione, l’app interrompe quel ciclo e ne mette in coda uno nuovo, così l’istantanea locale più recente non viene sovrascritta.

Il contratto completo è in [ADR 0009](https://github.com/dongdongbh/Mindwtr/blob/main/docs/adr/0009-sqlite-json-sync-bridge.md).

---

## Come lavorare con la sincronizzazione

### Due dispositivi

**Prima configurazione:**
1. Configura il computer con la cartella di sincronizzazione
2. Esporta il backup e salvalo nella cartella di sincronizzazione
3. Sul dispositivo mobile scegli quella cartella

**Uso quotidiano:**
1. Fai le modifiche sul dispositivo A
2. Aspetta che il servizio di sincronizzazione replichi i file
3. Sul dispositivo B avvia la sincronizzazione (Impostazioni → Sincronizzazione)

### Più dispositivi

Vale lo stesso flusso. Evita di modificare su più dispositivi contemporaneamente, per prevenire i conflitti.

---

## Controlli per risolvere i problemi

- **Controlla che `data.json` esista** nella tua cartella di sincronizzazione e venga aggiornato.
- **Leggi il messaggio della configurazione.** Quando configuri WebDAV, il cloud self-hosted, Dropbox o la sincronizzazione tramite file e la posizione non contiene ancora dati, Mindwtr dice «Qui non sono stati trovati dati di Mindwtr». Sul primo dispositivo è normale. Su un secondo dispositivo, controlla che l’indirizzo, la cartella o l’account siano gli stessi del primo. Il messaggio non blocca la configurazione.
- **Aspetta che Syncthing abbia sincronizzato del tutto** prima di aprire Mindwtr sul secondo dispositivo.
- **Usa «Sincronizza» a mano** nelle Impostazioni se vuoi ricevere o inviare subito.
- **Cerca cartelle di allegati doppie** (`attachments (1)`, ecc.) e uniscile.
- **Controlla che gli orologi dei dispositivi siano giusti** (uno sfasamento grande provoca conflitti).
- **Verifica i permessi delle cartelle** (su Android lo Storage Access Framework può bloccare la scrittura in alcune cartelle).

---

## Backup ed esportazione

### Esportare i dati

**Computer:**
- Usa **Impostazioni → Dati → Esporta backup**
- Con la sincronizzazione attiva, anche i backend di sincronizzazione tengono aggiornato `data.json` in automatico

**Dispositivi mobili:**
1. Vai in **Impostazioni → Dati**
2. Tocca **Esporta backup**
3. Salvalo dove preferisci

Per un’esportazione delle attività leggibile o portabile, apri il gruppo **Backup** in **Impostazioni → Dati** e scegli:

- **Esporta CSV** per un file di attività adatto ai fogli di calcolo, che Mindwtr può reimportare in sicurezza senza duplicare gli ID delle attività esistenti.
- **Esporta come TaskNotes** per un file ZIP con un file Markdown per ogni attività, con frontmatter YAML, pronto per il plugin TaskNotes di Obsidian e compatibile con l’importazione da Obsidian di Mindwtr.

Esportazioni, ripristini e importazioni creano uno snapshot di ripristino dove è supportato. Dopo un’importazione, un ripristino o un’unione, usa **Annulla** nel messaggio del risultato per tornare subito indietro.

### Ripristinare da un backup

Mindwtr può ripristinare i dati locali direttamente da un file JSON di backup, su computer e dispositivi mobili.

Procedura:
1. Apri **Impostazioni → Dati**
2. Scegli **Ripristina backup**
3. Scegli un file JSON di backup di Mindwtr
4. Controlla il riepilogo del backup e conferma

Prima del ripristino, Mindwtr valida il file e crea uno snapshot di ripristino quando la piattaforma lo supporta. Il ripristino sostituisce completamente i dati locali, non li unisce.

- **Computer**: prima del ripristino viene creato uno snapshot di ripristino nella cartella degli snapshot dei dati dell’app
- **Dispositivi mobili**: prima del ripristino viene creato uno snapshot di ripristino locale nell’archivio dell’app
- **Se il file non è valido**: il ripristino viene bloccato e i dati attuali restano intatti

La procedura dettagliata è in [Backup e ripristino](/it/data-sync/backup-restore).

## Importazioni e migrazioni

Usa queste guide quando porti in Mindwtr i dati delle attività da un’altra app. Le importazioni aggiungono dati a Mindwtr; non configurano la sincronizzazione.

### Importazione CSV / ZIP di Mindwtr

Usa **Impostazioni → Dati → Importa dati → Importa da Mindwtr CSV** per importare un foglio di calcolo di attività documentato o uno ZIP che contiene file CSV. Il formato comprende stato, progetti, sezioni, ambiti, contesti, tag, persone assegnate, priorità, energia, date di inizio, scadenza e revisione, completamento, checklist, regole di ripetizione e ordine manuale. Reimportare un’esportazione di Mindwtr salta gli ID di attività già esistenti invece di duplicarli o sovrascriverli.

### Importazione CSV / ZIP da TickTick

Mindwtr può importare i backup di TickTick da **Impostazioni → Dati → Importa da TickTick**.

- Supporta i backup **CSV** di TickTick e i backup **ZIP** che contengono l’esportazione CSV
- Crea ambiti di Mindwtr dalle cartelle di TickTick
- Crea progetti di Mindwtr dalle liste di TickTick
- Conserva stato, date, priorità, tag, note e ricorrenze supportati
- Trasforma i dati supportati di checklist e sottoattività in voci di checklist di Mindwtr

Dettagli e corrispondenze supportate sono in [Importazione da TickTick](/it/import/ticktick).

### Importazione CSV / ZIP da Todoist

Mindwtr può importare le esportazioni di Todoist da **Impostazioni → Dati → Importa da Todoist**.

- Supporta una singola esportazione CSV di Todoist o un backup ZIP con più CSV di progetti
- Crea progetti di Mindwtr dai progetti di Todoist
- Conserva le sezioni di Todoist come sezioni di Mindwtr
- Trasforma le sottoattività di Todoist in voci di checklist
- Mette ogni attività attiva importata nel suo progetto generato come **prossimo passo**

Le ricorrenze di Todoist non vengono ricreate in automatico. Mindwtr importa l’attività una volta sola e conserva nella descrizione il testo originale della ricorrenza.

Dettagli e corrispondenze supportate sono in [Importazione da Todoist](/it/import/todoist).

### Importazione JSON / ZIP da DGT GTD

Mindwtr può importare le esportazioni di DGT GTD da **Impostazioni → Dati → Importa da DGT GTD**.

- Supporta un’esportazione JSON di DGT GTD o un archivio ZIP che contiene il file JSON esportato
- Crea ambiti di Mindwtr dalle cartelle di DGT
- Crea progetti di Mindwtr dai progetti di DGT
- Conserva le checklist di DGT come attività con checklist di Mindwtr
- Conserva contesti e tag di DGT sulle attività importate
- Mantiene le regole di ripetizione supportate e avvisa quando uno schema di ripetizione di DGT va importato una volta sola, conservando il testo originale

Le attività singole di DGT restano in Mindwtr senza essere forzate in nuovi progetti, così puoi organizzarle dopo, se serve.

Dettagli e corrispondenze supportate sono in [Importazione da DGT GTD](/it/import/dgt-gtd).

### Importazione CSV / JSON / ZIP da OmniFocus

Mindwtr può importare le esportazioni di OmniFocus da **Impostazioni → Dati → Importa da OmniFocus**.

- Supporta le esportazioni **CSV** di OmniFocus, compresi i file CSV in UTF-8 e UTF-16
- Supporta le esportazioni **JSON** di Omni Automation / Comandi Rapidi e gli archivi **ZIP**
- Crea ambiti di Mindwtr dalle cartelle di OmniFocus, quando i metadati sono disponibili
- Crea progetti di Mindwtr dai progetti di OmniFocus o dai nomi di progetto indicati
- Tiene fuori dai progetti le azioni singole di OmniFocus, così puoi organizzarle dopo
- Dal percorso JSON conserva note, tag, date di rinvio, scadenze, stato di completamento e ricorrenze supportati di OmniFocus
- Trasforma, quando possibile, le attività annidate semplici in voci di checklist e appiattisce le gerarchie più profonde conservando il percorso originale

Se ti interessa la fedeltà di ricorrenze o gerarchie, preferisci il percorso JSON / ZIP di Omni Automation al CSV. Le date pianificate e il testo della durata vengono conservati nella descrizione importata quando Mindwtr non ha un campo apposito.

Dettagli e corrispondenze supportate sono in [Importazione da OmniFocus](/it/import/omnifocus).

### Importazione CSV da Microsoft To Do

In Mindwtr per computer importa un CSV delle attività esportato dalla versione classica di Outlook per Windows. Controlla i campi supportati e i passaggi dell’esportazione. [Importazione da Microsoft To Do](/it/import/microsoft-to-do)

### Importazione da Promemoria di Apple (iOS) {#apple-reminders-import-ios}

Su iPhone e iPad, Mindwtr può importare i promemoria non completati di Promemoria di Apple. Dalla v1.4.0 apri **Impostazioni → Sincronizzazione → Promemoria Apple**. Nelle versioni precedenti apri **Impostazioni → Dati → Importa da Promemoria Apple**.

- Scegli la lista di Promemoria di Apple da usare come fonte di cattura
- Aggiunge alla **Inbox** di Mindwtr i nuovi promemoria non completati
- Conserva titoli e note dei promemoria come titoli e descrizioni delle attività
- Salta i promemoria completati, senza titolo e già importati
- Se vuoi, può eliminare da Promemoria di Apple i promemoria importati dopo che Mindwtr li ha aggiunti alla Inbox
- **Importa automaticamente**: dopo aver scelto una lista, questo interruttore esegue la stessa importazione ogni volta che Mindwtr si apre o torna in primo piano, così i promemoria catturati in giro arrivano nella Inbox senza toccare nulla. iOS non permette alle app di leggere i Promemoria in background, quindi il controllo avviene solo ad app aperta. Quando è stato importato qualcosa compare un breve avviso.

L’importazione da Promemoria di Apple va in una sola direzione: non è un backend di sincronizzazione.

### Strategia di backup

- Esportazioni regolari nella cartella di sincronizzazione
- Tieni un backup anche della cartella di configurazione locale
- Il file di sincronizzazione fa anche da backup
- Gli snapshot di ripristino vengono salvati in automatico prima di ripristini e importazioni

---

## Risoluzione dei problemi

### La sincronizzazione non funziona

1. **Controlla il percorso della cartella di sincronizzazione**
   - Verifica che il percorso esista e sia accessibile
   - Verifica i permessi

2. **Controlla il servizio di sincronizzazione**
   - Dropbox o Google Drive sono in esecuzione?
   - Il file è sincronizzato tra i dispositivi?

3. **Errori dovuti a file temporanei**
   - Se un servizio di sincronizzazione sta scrivendo (per esempio Syncthing), il JSON può essere temporaneamente non valido.
   - Aspetta un momento e sincronizza di nuovo.

4. **Sincronizzazione manuale**
   - Fai clic su Sincronizza ora (computer) o tocca Sincronizza (dispositivi mobili)
   - Controlla se ci sono messaggi di errore

### Conflitti tra i dati

Se vedi dati inattesi:
1. Esporta un backup dei dati attuali
2. Cerca il file più recente nella cartella di sincronizzazione
3. Se serve, controlla e unisci a mano

### Su dispositivo mobile non si trova il file di sincronizzazione

1. Controlla che il file esista nella tua cartella cloud
2. Scegli di nuovo il file in Impostazioni → Sincronizzazione
3. Controlla i permessi del file

### Ricominciare da capo con la sincronizzazione

Segui questi passaggi quando una cartella di sincronizzazione danneggiata non si può riparare in altro modo. Valgono per una cartella senza crittografia della sincronizzazione. Ogni dispositivo conserva la propria libreria completa, quindi non devi importare nulla.

1. Se la sincronizzazione funziona ancora, sincronizza ogni dispositivo una volta.
2. Su ogni dispositivo usa **Esporta backup** e conserva il file fuori dalla cartella di sincronizzazione.
3. Chiudi Mindwtr su tutti i dispositivi.
4. Sposta `data.json` e `data.json.bak` dalla cartella di sincronizzazione in un posto sicuro. Lascia la cartella `attachments` dov’è, perché un backup non contiene i file allegati.
5. Apri Mindwtr sul dispositivo con i dati più completi e sincronizza. Quando ha finito, fai lo stesso sugli altri dispositivi, uno alla volta. Ogni dispositivo aggiunge ciò che ha solo lui.

Non usare **Ripristina backup** per questo. Sostituisce i dati di quel dispositivo, e la sincronizzazione successiva può eliminare attività più recenti sugli altri dispositivi.

---

## Formato dei dati

La struttura del file `data.json`:

```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "Task title",
      "status": "next",
      "contexts": ["@home"],
      "tags": ["#focused"],
      "dueDate": "2025-01-15T09:00:00Z",
      "recurrence": {
        "rule": "weekly",
        "strategy": "strict",
        "byDay": ["MO", "WE"]
      },
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z",
      "deletedAt": null
    }
  ],
  "projects": [
    {
      "id": "uuid",
      "title": "Project name",
      "status": "active",
      "color": "#3B82F6",
      "areaId": "area-uuid",
      "tagIds": ["#client", "#feature"],
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "sections": [
    {
      "id": "uuid",
      "projectId": "project-uuid",
      "title": "Section title",
      "order": 1,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "areas": [
    {
      "id": "uuid",
      "name": "Research",
      "color": "#3B82F6",
      "icon": "🔬",
      "order": 0,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "people": [
    {
      "id": "uuid",
      "name": "Alex",
      "note": "Design lead",
      "referenceLink": "https://example.com/alex",
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "settings": {
    "theme": "dark",
    "language": "en"
  }
}
```

---

## Privacy

- Tutti i dati sono salvati in locale sul tuo dispositivo
- La sincronizzazione passa dal tuo servizio cloud
- Dati di attività e progetti, note, allegati e contenuti della sincronizzazione non vengono inviati ai server di Mindwtr
- Le versioni configurate con le statistiche di funzionamento («heartbeat») possono inviare un piccolo evento sullo stato dell’app; non contiene attività, progetti, note, file, richieste all’IA o dati dell’account. Contiene un id casuale dell’installazione e un id casuale del profilo. L’id del profilo è salvato nei dati sincronizzati, così i tuoi dispositivi contano come un solo profilo invece che come più persone. Vedi l’[Informativa sulla privacy](https://mindwtr.app/privacy).
- Hai il pieno controllo dei tuoi dati

## Sicurezza e crittografia

### Crittografia della sincronizzazione

La sincronizzazione con file, WebDAV e Dropbox si possono proteggere con una passphrase scelta da te. Tutto ciò che Mindwtr scrive nella posizione di sincronizzazione (il file dei dati, i suoi backup e snapshot di ripristino, e gli allegati) viene crittografato sul tuo dispositivo prima di essere scritto o caricato, con AES-256-GCM e una chiave derivata dalla tua passphrase con Argon2id. I file crittografati hanno un segno `.enc` nel nome; gli allegati mantengono il loro nome e contengono byte crittografati. L’unione e ciò che ogni dispositivo mostra nell’app non cambiano.

Attivala in **Impostazioni → Sincronizzazione → Crittografia**, che compare quando è selezionato uno di questi tre backend. Dallo stesso punto puoi cambiare la passphrase o disattivare di nuovo la crittografia. Ognuna di queste operazioni riscrive i dati di sincronizzazione attivi e, se viene interrotta, riprende da dove si era fermata. Puoi anche impostare la passphrase prima di aver mai sincronizzato: la chiave resta sul dispositivo, e la prima sincronizzazione carica tutto già crittografato.

Leggi questi punti prima di attivarla:

- **WebDAV richiede un server che applichi le scritture condizionate.** Prima dell’attivazione, Mindwtr controlla che il server restituisca ETag forti e rifiuti una creazione o una sostituzione la cui condizione non è rispettata. I server che accettano comunque queste scritture non possono ospitare una sincronizzazione crittografata, e lì l’attivazione viene rifiutata; la sincronizzazione normale continua a funzionare. Non superano questo controllo, per quanto noto: Fastmail, Koofr, Jianguoyun, dufs. Nextcloud lo supera.
- **Aggiorna prima tutti i dispositivi.** Le versioni senza supporto per la crittografia non possono leggere una posizione di sincronizzazione crittografata. I loro dati locali sono al sicuro e si uniscono normalmente una volta aggiornati e sbloccati.
- **La passphrase non si può recuperare.** Annotala o conservala in un gestore di password. Se la perdi, le copie sincronizzate non si potranno più leggere; i dati già sui tuoi dispositivi restano leggibili.
- **Le versioni precedenti conservate dal provider restano com’erano.** La cronologia delle versioni che Dropbox, il tuo server WebDAV o il tuo strumento di sincronizzazione hanno conservato da prima della crittografia resta leggibile con la vecchia chiave o in chiaro.
- **Il provider vede comunque la forma della cartella**: quanti file contiene, quanto sono grandi più o meno e quando sono cambiati.

Un dispositivo che non ha la passphrase mette in pausa la sincronizzazione automatica e la chiede una volta; se rifiuti, la sincronizzazione resta in pausa finché non la inserisci. Una passphrase sbagliata viene richiesta di nuovo e non modifica mai i file salvati, e i file che non si possono leggere non vengono mai riparati né eliminati.

**Aggiornare una libreria già crittografata (v1.3.9).** Aggiorna Mindwtr su tutti i dispositivi prima di aggiornare la crittografia. In **Impostazioni → Sincronizzazione → Crittografia** scegli **Aggiorna la crittografia della sincronizzazione** su un dispositivo con una copia locale completa e salvata, e inserisci la passphrase attuale. Le versioni precedenti non possono leggere i file aggiornati. Prima di procedere, tieni un backup separato della tua libreria locale e degli allegati.

Un aggiornamento del formato interrotto può riprendere, ma un’attivazione della crittografia o un cambio di passphrase più vecchi e interrotti potrebbero richiedere un recupero assistito. Conserva tutte le copie locali e i file remoti; non eliminarli per forzare l’aggiornamento.

L’aggiornamento si ferma se la copia locale e quella sincronizzata sono diverse, se un allegato non si può verificare o se l’archivio locale principale non si può leggere. Confronta le copie di cui ti fidi e risolvi la differenza prima di riprovare; non eliminare la libreria remota per aggirare il controllo. Gli aggiornamenti interrotti si possono riprovare. I dispositivi nuovi senza una copia locale verificata devono aspettare che un altro dispositivo completi l’aggiornamento prima di sbloccarsi.

**Nella 1.4.0, non scegliere Aggiorna usando questa libreria locale per superare un aggiornamento bloccato.** Quell’opzione può rimuovere dalla posizione di sincronizzazione allegati che usa solo la libreria di un altro dispositivo. Completa l’aggiornamento sul dispositivo che l’ha avviato o su un altro dispositivo, oppure aspetta la 1.4.1, che completa un aggiornamento interrotto quando un altro dispositivo l’ha già portato a termine e conserva quegli allegati.

L’aggiornamento conserva archivi storici di recupero crittografati e un inventario di recupero, che occupano spazio in più. **Conserva la passphrase usata per l’aggiornamento:** cambiare la passphrase attiva o disattivare la crittografia non riscrive questi archivi. Tieni insieme i file d’archivio e l’inventario per il recupero; non trattarli come normali allegati inutilizzati.

La crittografia della sincronizzazione non copre Mindwtr Cloud self-hosted, iCloud/CloudKit e il database locale dell’app su ogni dispositivo.

Se gestisci un tuo server e non vuoi che possa leggere le tue attività, la scelta è tra Mindwtr Cloud self-hosted e un server WebDAV con la crittografia della sincronizzazione. Mindwtr Cloud legge i dati delle attività per unirli, catturare, pubblicare il feed del calendario e servire MCP; WebDAV crittografato tiene il server all’oscuro e rinuncia a queste funzioni in più.

| | Mindwtr Cloud self-hosted | WebDAV con crittografia della sincronizzazione |
| --- | :---: | :---: |
| Sincronizzazione tra dispositivi | Sì | Sì |
| Allegati | Sì | Sì |
| Il server non può leggere le attività | No | Sì |
| Endpoint di cattura | Sì | No |
| Feed del calendario dal server | Sì | No |
| MCP dal server | Sì | No |


### Protezione dell’archiviazione

Dove la crittografia della sincronizzazione non si applica, la protezione dei dati salvati dipende dal dispositivo, dal server o dal provider che li conserva:

- **Sul dispositivo**: i dati sono salvati in SQLite nello spazio privato dell’app. Usa la crittografia del sistema operativo (FileVault su macOS, BitLocker su Windows, LUKS su Linux, o la normale crittografia del dispositivo su iOS e Android) per proteggere la copia locale.
- **iCloud (CloudKit)**: i record sincronizzati sono crittografati durante il trasferimento e sui server di Apple con chiavi gestite da Apple. Mindwtr non usa le API di CloudKit per i campi crittografati, quindi i campi delle attività non sono crittografati end-to-end, nemmeno con la Protezione avanzata dei dati.
- **Dropbox e WebDAV senza crittografia della sincronizzazione**: i trasferimenti usano TLS e di solito i provider crittografano il loro archivio, ma è il provider ad avere le chiavi e tecnicamente può leggere il documento di sincronizzazione.
- **Cloud self-hosted**: la privacy dipende da come è gestito il server. Una VPN protegge l’accesso e il traffico; a proteggere la copia salvata è la crittografia del disco del server (per esempio con LUKS).

Per un backend non coperto dalla crittografia della sincronizzazione, o finché alcuni dispositivi usano ancora una versione precedente, indica alla sincronizzazione con file una cartella crittografata da qualcos’altro (un file system crittografato o un punto di montaggio gocryptfs/Cryptomator), oppure combinala con la modalità per dispositivi non fidati di Syncthing, così i relay contengono solo testo cifrato (una funzione beta di Syncthing; i dispositivi fidati conservano comunque copie leggibili).

---

## Vedi anche

- [Guida per computer](/it/use/desktop)
- [Guida per dispositivi mobili](/it/use/mobile)
- [Primi passi](/it/start/getting-started)
- [Allegati](/it/use/attachments)
