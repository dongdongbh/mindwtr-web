# Guida per sviluppatori

Questa guida spiega come preparare l’ambiente di sviluppo e come contribuire a Mindwtr.

---

## Filosofia del prodotto

Mindwtr è pensato per essere **semplice in partenza, potente quando serve e comprensivo quando la vita si complica**. Puntiamo a ridurre il carico mentale, togliere il superfluo e mantenere chi lo usa concentrato. Ogni contributo viene valutato su questi principi:

- **Rivelazione progressiva**: le opzioni avanzate restano nascoste finché non servono.
- **Meno, in partenza**: meno campi, meno regolazioni, meno distrazioni.
- **Niente accumulo di funzioni**: preferiamo la chiarezza al disordine.
- **Automatico è meglio di manuale**: se il risultato giusto si può dedurre o prevedere (dalla piattaforma, dal canale di installazione, dai dati esistenti o dal contesto), l’app deve semplicemente farlo. Vale ovunque, non solo per le impostazioni: nessuna regolazione da configurare, nessuna domanda a cui l’app può rispondere da sola, nessun tocco in più o passaggio manuale in un flusso di lavoro, nessuna interfaccia da usare per ottenere il risultato ovvio. Ogni passaggio manuale sposta il carico mentale da noi (una volta) su ogni utente (per sempre). Il controllo degli aggiornamenti è il modello: invece di un interruttore «disattiva il controllo degli aggiornamenti», l’app riconosce come è stata installata e si comporta correttamente per ogni canale; le installazioni tramite gestore di pacchetti tacciono da sole, senza nessuna impostazione. Quando il comportamento giusto davvero non si può dedurre e la richiesta è reale, lega la funzione a un interruttore o a un comando già esistente prima di crearne uno nuovo.
- **Comprensivo quando la vita si complica.** Non far mai sentire in colpa l’utente per le energie che non aveva: tornare dopo un periodo di assenza deve essere facile, gli arretrati grandi si affrontano in sessioni limitate, le voci ferme da tempo invitano a riconsiderarle, e non ci sono serie di giorni consecutivi né punteggi di produttività.

_Non mostrarmi una cabina di pilotaggio quando voglio solo andare in bicicletta._

Vedi [Principi tecnici](/it/developers/engineering-principles) per le protezioni su sicurezza dei dati e sincronizzazione che stanno sotto questi principi.

---

## Avvio rapido

```bash
# Clone repository
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr

# Install dependencies
bun install

# Run desktop app (dev mode)
bun desktop:dev

# Build and check native iOS (macOS with Xcode)
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh

# Build native Android debug APK
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

---

## Prerequisiti

### Tutte le piattaforme

- [Bun](https://bun.sh/): gestore di pacchetti e runtime. Usa la versione fissata in `.bun-version` (attualmente 1.4.4) o successiva
- [Node.js](https://nodejs.org/): runtime JavaScript (per alcuni strumenti). Versione 20 o successiva; `apps/mcp-server` è pubblicato su npm e dichiara questo minimo
- [Git](https://git-scm.com/): controllo di versione

### Sviluppo dell’app per computer

- [Rust](https://rustup.rs/): richiesto da Tauri

**Linux (Arch):**
```bash
sudo pacman -S rust webkit2gtk-4.1 base-devel cmake alsa-lib libayatana-appindicator
```

**Linux (Debian/Ubuntu):**
```bash
sudo apt install libwebkit2gtk-4.1-dev build-essential libssl-dev libgtk-3-dev \
  cmake perl libasound2-dev libayatana-appindicator3-dev
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

Per ambienti di build minimi (container, Nix), l’insieme completo delle dipendenze native oltre a WebKitGTK/GTK3 è: `cmake` più una toolchain C/C++ con supporto a `bindgen` (trascrizione locale con Whisper), `perl` (per la build di OpenSSL), gli header ALSA (audio) e `libayatana-appindicator` (icona nell’area di notifica).

Un flake Nix mantenuto dalla comunità, che impacchetta l’app per computer, il server di sincronizzazione e l’app web, è disponibile su [TheRealGramdalf/mindwtr-flake](https://github.com/TheRealGramdalf/mindwtr-flake). È mantenuto fuori da questo repository e non fa parte del processo di rilascio ufficiale.

**macOS:**
```bash
xcode-select --install
brew install rust
```

**Windows:**
Installa [Rust](https://rustup.rs/), [Visual Studio 2022 Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) con il set di strumenti C++ **MSVC v143**, [CMake](https://cmake.org/) e [LLVM](https://releases.llvm.org/) (`libclang` serve a `bindgen` di `whisper-rs`). Fissa MSVC v143 invece del set di strumenti C++ di Visual Studio 2026, che al momento non riesce a collegare `whisper-rs` (`LNK1120`, simboli esterni del runtime C non risolti). Windows 10 e 11 di solito includono WebView2.

### Sviluppo per dispositivi mobili

**iOS (`apps/ios-native`):**
- macOS con Xcode installato
- Python 3 (prepara il pacchetto locale di Whisper da `node_modules/whisper.rn`)
- Non servono il prebuild di Expo né CocoaPods

**Android (`apps/android-native`):**
- Android Studio o gli strumenti a riga di comando dell’Android SDK, e un JDK
- Android NDK `27.1.12297006` (`ndk;27.1.12297006`) e CMake `3.22.1` (`cmake;3.22.1`) per compilare il blocco condiviso in C++ per la sincronizzazione dei file in `apps/mobile/modules/sync-file-lock/android/src/main/cpp`

---

## Struttura del progetto

```
Mindwtr/
├── apps/
│   ├── ios-native/        # Native iOS app (Swift + SwiftUI)
│   │   ├── MindwtrNative.xcodeproj
│   │   ├── Resources/     # Generated core-host.js and label-keys.json
│   │   └── scripts/       # build-bundle.mjs, validate.sh
│   │
│   ├── android-native/    # Native Android app (Kotlin + Jetpack Compose)
│   │   ├── android/       # Gradle project (:app, :widget)
│   │   ├── bundle/        # QuickJS host entry and bridges
│   │   └── scripts/       # build-bundle.mjs and device checks
│   │
│   ├── desktop/           # Tauri v2 + React + Vite
│   │   ├── src/           # React source
│   │   │   ├── components/
│   │   │   ├── contexts/
│   │   │   ├── lib/
│   │   │   └── App.tsx
│   │   ├── src-tauri/     # Rust backend
│   │   └── package.json
│   │
│   ├── cloud/             # Sync server (Bun)
│   ├── mcp-server/        # MCP server for AI tools
│   └── mobile/            # Legacy React Native app (1.3.x, frozen) and shared modules
│
├── packages/
│   └── core/              # Shared business logic
│       └── src/
│           ├── store.ts   # Zustand store
│           ├── types.ts   # TypeScript types
│           ├── i18n/      # Translation loader and locales
│           └── ...
│
├── scripts/               # Utility scripts (CLI, API, release)
├── docs/                  # Repository-local docs: ADRs, release notes, contribution docs
├── wiki/                  # Retired GitHub Wiki landing page (points to the docs site)
├── .github/               # CI/CD workflows
└── package.json           # Monorepo root
```

L’[albero `mindwtr-web/docs`](https://github.com/dongdongbh/mindwtr-web/tree/main/docs) è la fonte di riferimento della documentazione pubblica per utenti e sviluppatori e viene pubblicato su https://docs.mindwtr.app/. La cartella `docs/` del repository dell’app contiene i documenti tecnici e di rilascio, come gli ADR, le guide per contribuire e sui processi, e le note di rilascio.

---

## Script disponibili

### Radice (`package.json`)

| Comando                        | Descrizione                                              |
| ------------------------------ | -------------------------------------------------------- |
| `bun install`                  | Installa le dipendenze di tutti i workspace              |
| `bun desktop:dev`              | Avvia l’app per computer in modalità di sviluppo         |
| `bun desktop:build`            | Costruisce l’app per computer per la produzione          |
| `bun desktop:web`              | Avvia il server di sviluppo dell’app web (PWA)           |
| `bun desktop:web:build`        | Costruisce l’app web (PWA)                               |
| `bun run test`                 | Esegue i test unitari del workspace                      |
| `bun run test:native-bundle`   | Esegue i test del bundle core condiviso per gli host mobili nativi |
| `bun run typecheck`            | Controlla i tipi di tutti i workspace e dei contratti con gli host nativi |
| `bun run typecheck:native-host`| Controlla i tipi del TypeScript degli host mobili nativi (`tsconfig.host.json`) |
| `bun run lint:all`             | Esegue il lint dei pacchetti core, cloud, desktop, mobile e MCP |
| `bun run native:test`          | Esegue i test Rust dell’app Tauri per computer           |
| `bun run verify`               | Esegue controllo dei tipi, lint, test, test Rust, controlli di governance e degli schemi |
| `bun mindwtr:cli`              | Avvia lo strumento CLI                                   |
| `bun mindwtr:api`              | Avvia il server API locale                               |
| `bun mindwtr:mcp`              | Avvia il server MCP                                      |

### iOS nativa (`apps/ios-native`)

Da eseguire dalla radice del repository su un Mac con Xcode installato:

| Comando | Descrizione |
| --- | --- |
| `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` | Copia e verifica il pacchetto locale di Whisper alla versione bloccata |
| `bun apps/ios-native/scripts/build-bundle.mjs` | Costruisce il bundle dell’host JavaScriptCore (`Resources/core-host.js`) |
| `bash apps/ios-native/scripts/validate.sh` | Costruisce il bundle core, esegue i test Swift di JavaScriptCore/SQLite e compila l’app per il simulatore |

### Android nativa (`apps/android-native`)

| Comando | Descrizione |
| --- | --- |
| `node apps/android-native/scripts/build-bundle.mjs` | Costruisce il bundle dell’host QuickJS (`core-host.js`) dalla radice del repository |
| `./gradlew :app:assembleDebug` | Costruisce l’APK di debug (da eseguire in `apps/android-native/android`) |
| `./gradlew :app:testDebugUnitTest` | Esegue i test unitari JVM di Android (da eseguire in `apps/android-native/android`) |
| `./gradlew :app:checkVariantIdentity` | Verifica manifest unito, scorciatoie e identità dell’archiviazione (da eseguire in `apps/android-native/android`) |

### Computer (`apps/desktop`)

| Comando     | Descrizione              |
| ----------- | ------------------------ |
| `bun dev`   | Modalità di sviluppo con ricaricamento a caldo |
| `bun run build` | Build per la produzione |
| `bun run test` | Esegue i test         |

### Cloud (`apps/cloud`)

| Comando   | Descrizione     |
| --------- | --------------- |
| `bun dev` | Avvia il server di sincronizzazione |

### Core (`packages/core`)

| Comando     | Descrizione    |
| ----------- | -------------- |
| `bun run test` | Esegue i test unitari |
| `bun run build` | Costruisce il pacchetto |

### Vecchia app React Native (1.3.x, congelata)

`apps/mobile` (con gli script `mobile:*` nel `package.json` della radice) è la vecchia app React Native ed Expo. È ferma alla `1.3.x` (ultima versione `1.3.9`), non avrà mai una `1.4.x` e non riceve nuove funzioni. Tutte le nuove modifiche per i dispositivi mobili vanno in `apps/ios-native` e `apps/android-native`. Per ora `apps/mobile` resta nel repository perché le app native compilano ancora moduli condivisi da `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) e i sorgenti del widget iOS e del Watch in `apps/mobile` (`widgets-ios`, `targets/watch`), le ricette di build di F-Droid e IzzyOnDroid puntano ancora lì finché non passeranno alle app native, e i dati di prova per i test di parità sono stati ricavati da lì. Verrà rimossa quando le app native per dispositivi mobili saranno state distribuite a tutti per almeno 30 giorni e saranno uscite due versioni di manutenzione native.

---

## Tecnologie

| Livello          | Computer             | iOS (`apps/ios-native`)            | Android (`apps/android-native`)    | Cloud              |
| ---------------- | -------------------- | ---------------------------------- | ---------------------------------- | ------------------ |
| **Interfaccia**  | React + Vite + Tailwind CSS | SwiftUI                     | Jetpack Compose                    | N/D                |
| **Runtime del core** | JS nella WebView (`@mindwtr/core`) | JavaScriptCore (`core-host.js`) | QuickJS (`core-host.js`) | Bun (HTTP nativo) |
| **Stato**        | Zustand (condiviso)  | Core condiviso tramite contratto con l’host | Core condiviso tramite contratto con l’host | N/D |
| **Piattaforma**  | Tauri v2 (Rust)      | iOS / iPadOS / watchOS             | Android SDK + NDK                  | Bun                |
| **Linguaggio**   | TypeScript + Rust    | Swift + TypeScript                 | Kotlin + TypeScript                | TypeScript         |

---

## Decisioni di architettura

Registriamo le decisioni tecniche principali come ADR in `docs/adr/`. Vedi:
- `docs/adr/README.md`

ADR attuali sulla sincronizzazione da conoscere prima di cambiare il comportamento di unione o di trasporto:
- L’ADR 0003 definisce i metadati di sincronizzazione basati sulle revisioni (`rev`, `revBy`) e l’unione deterministica che tiene conto delle tracce di eliminazione.
- L’ADR 0007 definisce la regola adottata per cui, nei conflitti ambigui tra eliminazione e versione attiva, vince quella attiva.
- L’ADR 0008 registra che per ora Mindwtr resta di proposito sulla sincronizzazione per istantanee, invece di aggiungere un registro delle differenze.
- L’ADR 0029 definisce come le app native per iOS e Android incorporano il core TypeScript condiviso dentro JavaScriptCore e QuickJS, dietro un contratto con l’host dotato di versione.

Chi contribuisce deve considerare il trasporto per istantanee una scelta voluta del prodotto, non un’infrastruttura mancante. Riprendi l’ADR 0008 solo se i file delle istantanee superano spesso i 5 MB, se un giro di sincronizzazione supera i 5 secondi su reti tipiche, o se Mindwtr ha bisogno di un flusso in tempo reale tra più dispositivi.

---

## Flusso di sviluppo

### Fare modifiche

1. Crea un ramo per la funzione
2. Fai le modifiche nel pacchetto interessato
3. Esegui i test: `bun run test` e `bun run test:native-bundle`
4. Prova sul computer: `bun desktop:dev`
5. Prova sulle app mobili native: `bash apps/ios-native/scripts/validate.sh` (macOS) o `./gradlew :app:testDebugUnitTest` in `apps/android-native/android`
6. Fai il commit con un messaggio descrittivo
7. Apri una pull request

Quando aggiungi un nuovo tipo di entità di primo livello, aggiorna nella stessa modifica tutta la parte di salvataggio e sincronizzazione: i tipi e la normalizzazione di `AppData` nel core, lo schema SQLite e i test di andata e ritorno dell’archiviazione sul computer, il contratto con l’host delle app mobili native e i test di SQLite e di ripristino dei backup, la validazione e la normalizzazione nel cloud, gli strumenti MCP se l’entità è esposta, e la sorgente della documentazione Core API su https://github.com/dongdongbh/mindwtr-web/tree/main/docs.

### Stile del codice

- TypeScript per il core condiviso, l’interfaccia del computer, il cloud e i pacchetti MCP
- Swift e SwiftUI per `apps/ios-native`; Kotlin e Jetpack Compose per `apps/android-native`
- Componenti React funzionali su computer e web
- In TypeScript sono preferiti gli export con nome
- Commenti JSDoc per le API pubbliche

### Test

```bash
# Run workspace tests and native core-bundle tests
bun run test
bun run test:native-bundle

# Run desktop tests
cd apps/desktop && bun run test

# Run core tests
cd packages/core && bun run test

# Run native Android JVM unit tests
cd apps/android-native/android && ./gradlew :app:testDebugUnitTest

# Run native iOS JavaScriptCore/SQLite tests and simulator compile (macOS)
bash apps/ios-native/scripts/validate.sh
```

---

## Build per la produzione

### Computer

```bash
cd apps/desktop
bun run build
# Output: src-tauri/target/release/
```

### Computer (Windows)

Su Windows, disattiva il passaggio automatico di Bun che corregge `query-string` prima di installare le dipendenze (il postinstall dell’app mobile applica la stessa correzione):

```powershell
node scripts/ci/prepare-windows-bun-install.js
bun install --frozen-lockfile --backend copyfile
```

`prepare-windows-bun-install.js` modifica in locale `package.json` e `bun.lock`. Riporta quei due file allo stato originale prima di fare il commit delle modifiche.

Costruisci l’eseguibile Windows da `apps/desktop`:

```powershell
cd apps/desktop
bunx tauri build --no-bundle
```

Questo scrive `apps/desktop/src-tauri/target/release/mindwtr.exe`. Esegui invece `bun run build` per costruire anche l’installer NSIS, oppure `bun desktop:dev` dalla radice del repository per una build di sviluppo.

Le build locali girano senza pacchetto e salvano i dati in `%APPDATA%\mindwtr\`, non nella cartella del pacchetto `LocalCache\Roaming` reindirizzata dal Microsoft Store. Per provare in locale il comportamento del Microsoft Store (MSIX), impacchetta `apps/desktop/src-tauri/target/release` con `scripts/ci/build-msstore-package.ps1` (richiede `makeappx.exe` dal Windows SDK), firma il `.msix` con un certificato locale autofirmato il cui soggetto corrisponde a `-Publisher`, e installalo manualmente. Poiché l’editore è diverso, Windows lo installa accanto all’app dello Store, con una sua cartella dei dati del pacchetto.

### Computer (build di diagnostica)

Le build di rilascio disattivano in partenza gli strumenti per sviluppatori. Per attivare diagnostica e devtools, costruisci con la feature
`diagnostics` e attivala durante l’esecuzione:

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Build di sviluppo delle app mobili native

Dalla `1.4.0`, i client per dispositivi mobili sono app native in `apps/ios-native` e `apps/android-native`. Le build di rilascio mantengono l’identità dell’app `tech.dongdongbh.mindwtr`, così gli aggiornamenti dalla `1.3.x` conservano dati e impostazioni locali. Le build di sviluppo locali usano identità isolate e database separati, così non sovrascrivono mai una versione installata dallo store. La `1.4.0` è attualmente in fase di versioni candidate al rilascio (TestFlight su iOS; canali di test di Google Play e APK di prerelease su GitHub per Android).

**iOS (`apps/ios-native`, macOS con Xcode):**

```bash
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

`validate.sh` costruisce `Resources/core-host.js` e `Resources/label-keys.json`, esegue i test JavaScriptCore e SQLite del pacchetto Swift e compila `apps/ios-native/MindwtrNative.xcodeproj` per il simulatore. I file della build restano in `apps/ios-native/.build/`. Le build e i test nativi iOS girano su macchine macOS, non sugli esecutori Linux della CI.

**Android (`apps/android-native`):**

```bash
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

Questo genera `core-host.js` da `packages/core` e scrive l’APK di debug in `apps/android-native/android/app/build/outputs/apk/play/debug/app-play-debug.apk` (o `apk/foss/debug/app-foss-debug.apk` per la variante FOSS), usando il pacchetto isolato `tech.dongdongbh.mindwtr.nativeclient.dev` e il database `mindwtr-native-dev.db`. La CI costruisce l’app nativa Android ed esegue i suoi test JVM e del bundle core.

Vedi [Installazione su dispositivi mobili](/it/start/mobile-installation) per i canali di installazione per gli utenti.

---

## Panoramica dell’architettura

Vedi [Architettura](/it/developers/architecture) per la progettazione tecnica nel dettaglio.

### Concetti chiave

- **Monorepo:** un solo repository con dipendenze condivise
- **Core condiviso:** la logica dell’applicazione sta in `@mindwtr/core`
- **App per le piattaforme:** computer e dispositivi mobili usano il core condiviso
- **Archiviazione locale:** i dati vengono salvati in locale
- **Più modi di sincronizzare:** sincronizzazione con file, WebDAV o cloud

---

## Strumento CLI

Interfaccia a riga di comando per script e automazioni:

```bash
# Add a task
bun mindwtr:cli -- add "Call mom @phone #family"

# List active tasks
bun mindwtr:cli -- list

# List with filters
bun mindwtr:cli -- list --status next --query "due:<=7d"

# Read or update a task
bun mindwtr:cli -- get <taskId>
bun mindwtr:cli -- update <taskId> '{"status":"next"}'

# Complete a task
bun mindwtr:cli -- complete <taskId>

# Archive, delete, or restore
bun mindwtr:cli -- archive <taskId>
bun mindwtr:cli -- delete <taskId>
bun mindwtr:cli -- restore <taskId>

# Search
bun mindwtr:cli -- search "@work"

# List projects
bun mindwtr:cli -- projects
```

**Opzioni:**
- `--data <path>`: sostituisce la posizione di data.json
- `--db <path>`: sostituisce la posizione di mindwtr.db
- `MINDWTR_DATA`: variabile d’ambiente per il percorso dei dati
- `MINDWTR_DB_PATH`: variabile d’ambiente per il percorso del DB

Con i percorsi compatibili con l’app per computer, la CLI mantiene allineati `mindwtr.db` e `data.json`, così le modifiche restano visibili prima e dopo l’avvio dell’app.

---

## REST API locale

Avvia un server API locale per script e integrazioni:

```bash
# Start API server (MINDWTR_API_TOKEN is required)
MINDWTR_API_TOKEN=replace-with-a-strong-local-token bun mindwtr:api -- --port 4317

# Without auth - unsafe, isolated compatibility testing only
bun mindwtr:api -- --port 4317 --dangerously-disable-auth
```

L’API locale usa lo stesso contratto di archiviazione della CLI, e mantiene sincronizzati `mindwtr.db` e `data.json` con i percorsi compatibili con l’app per computer.

Se non viene fornito nessuno dei due, l’aiutante si chiude all’avvio. Imposta `MINDWTR_API_CORS_ORIGIN` su un’unica origine http(s) esatta se una pagina nel browser deve chiamarla; se non è impostata, non viene inviata nessuna intestazione CORS.

### Endpoint

| Metodo   | Endpoint              | Descrizione           |
| -------- | --------------------- | --------------------- |
| `GET`    | `/health`             | Controllo di salute   |
| `GET`    | `/tasks`              | Elenca le attività    |
| `GET`    | `/tasks?status=next`  | Filtra per stato      |
| `GET`    | `/tasks?query=@work`  | Cerca le attività     |
| `POST`   | `/tasks`              | Crea un’attività      |
| `PATCH`  | `/tasks/:id`          | Aggiorna un’attività  |
| `DELETE` | `/tasks/:id`          | Elimina un’attività in modo reversibile |
| `POST`   | `/tasks/:id/complete` | Segna l’attività come completata |
| `POST`   | `/tasks/:id/archive`  | Segna l’attività come archiviata |
| `POST`   | `/tasks/:id/restore`  | Ripristina un’attività eliminata |
| `GET`    | `/projects`           | Elenca i progetti     |
| `GET`    | `/search?query=...`   | Cerca attività e progetti |

**Esempio:**
```bash
# Add task via API
curl -X POST http://localhost:4317/tasks \
  -H "Authorization: Bearer replace-with-a-strong-local-token" \
  -H "Content-Type: application/json" \
  -d '{"input": "Review PR @work /due:tomorrow"}'

# Complete task
curl -X POST "http://localhost:4317/tasks/<id>/complete" \
  -H "Authorization: Bearer replace-with-a-strong-local-token"
```

Sostituisci il segnaposto del token locale, sia nel comando di avvio sia nelle richieste, con lo stesso token robusto. Sostituisci `<id>` con l’ID dell’attività restituito quando ne crei una.

---

## Server cloud

Backend self-hosted per la sincronizzazione cloud:

```bash
# From monorepo root
MINDWTR_CLOUD_AUTH_TOKENS=replace-with-a-strong-cloud-token bun run --filter mindwtr-cloud dev -- --port 8787
```

Sostituisci il segnaposto del token del Cloud con un token robusto e usa quel token nei tuoi client.

### Endpoint

| Metodo | Endpoint   | Descrizione    |
| ------ | ---------- | -------------- |
| `GET`  | `/health`  | Controllo di salute |
| `HEAD` | `/v1/data` | Legge i metadati dell’istantanea |
| `GET`  | `/v1/data` | Legge i dati dell’utente |
| `PUT`  | `/v1/data` | Unisce e salva i dati dell’utente; restituisce le statistiche dell’unione |
| `GET`, `POST` | `/v1/tasks` | Elenca o crea attività |
| `GET`, `PATCH`, `DELETE` | `/v1/tasks/:id` | Legge, aggiorna o elimina in modo reversibile un’attività |
| `POST` | `/v1/tasks/:id/complete` | Segna un’attività come completata |
| `POST` | `/v1/tasks/:id/archive` | Archivia un’attività |
| `GET`, `POST` | `/v1/projects` | Elenca o crea progetti |
| `GET`, `PATCH`, `DELETE` | `/v1/projects/:id` | Legge, aggiorna o elimina in modo reversibile un progetto |
| `GET`, `POST` | `/v1/sections` | Elenca o crea sezioni |
| `GET`, `PATCH`, `DELETE` | `/v1/sections/:id` | Legge, aggiorna o elimina in modo reversibile una sezione |
| `GET`, `POST` | `/v1/areas` | Elenca o crea ambiti |
| `GET`, `PATCH`, `DELETE` | `/v1/areas/:id` | Legge, aggiorna o elimina in modo reversibile un ambito |
| `GET` | `/v1/search` | Cerca attività e progetti |
| `GET`, `PUT`, `DELETE` | `/v1/attachments/*` | Scarica, carica o elimina file allegati |
| `POST`, `DELETE` | `/v1/attachments/orphans` | Cerca o rimuove file allegati orfani |

**Autenticazione:** `Authorization: Bearer <token>`

Ogni token ha il suo file di dati (nome del file ricavato con hash SHA-256).

**Ambiente:**
- `PORT`: porta del server (predefinita 8787)
- `HOST`: indirizzo di ascolto (predefinito 0.0.0.0)
- `MINDWTR_CLOUD_DATA_DIR`: cartella dei dati
- `MINDWTR_CLOUD_AUTH_TOKENS`: elenco dei token bearer ammessi, separati da virgole
- `MINDWTR_CLOUD_CORS_ORIGIN`: origine del browser ammessa; senza, un avvio in produzione dà errore

[Installazione del cloud](/it/data-sync/cloud-deployment) elenca tutte le variabili d’ambiente del cloud con i loro valori predefiniti.

---

## App web (PWA)

Esegui l’interfaccia del computer in un browser, con il supporto PWA:

```bash
# Development
bun desktop:web

# Production build
bun desktop:web:build
```

Usa localStorage per salvare i dati e include il funzionamento offline tramite service worker.

---

## Vedi anche

- [Architettura](/it/developers/architecture)
- [Core API](/it/developers/core-api)
- [Contribuire (guida del repository)](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
