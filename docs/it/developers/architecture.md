# Architettura

Architettura tecnica e scelte di progettazione di Mindwtr.

---

## Panoramica

Mindwtr è un’applicazione GTD multipiattaforma con:

- **App per computer**: Tauri v2 (Rust + React)
- **App iOS**: Swift + SwiftUI (`apps/ios-native`), che esegue `@mindwtr/core` in JavaScriptCore
- **App Android**: Kotlin + Jetpack Compose (`apps/android-native`), che esegue `@mindwtr/core` in QuickJS
- **Server MCP**: ponte locale Model Context Protocol per gli strumenti IA
- **Sincronizzazione cloud**: server di sincronizzazione Node.js (Bun)
- **Core condiviso**: pacchetto TypeScript con la logica dell’applicazione

L’app per computer, le app native per iOS e Android e il server MCP condividono tutti un unico pacchetto core, che contiene lo stato, le regole delle attività e l’unione della sincronizzazione. Ogni dispositivo ha il suo database SQLite, e la sincronizzazione ne scrive un’istantanea nella destinazione che hai scelto: una cartella di sincronizzazione file, un server WebDAV, Dropbox, un Mindwtr Cloud self-hosted o iCloud. Niente lascia il dispositivo finché non parte un ciclo di sincronizzazione, e per le prime tre destinazioni una passphrase facoltativa lo cifra prima.

## Compromessi di progettazione

- **La sincronizzazione cloud è basata su file** ed è ottimizzata per il self-hosting su una sola macchina.
- **Le chiavi esterne di SQLite sono attive** per l’integrità dei record attivi, mentre la riparazione di eliminazioni reversibili e tracce di eliminazione avviene comunque nella logica condivisa dell’applicazione.
- **Le eliminazioni definitive sono rare ma esistono**. `sections.projectId` usa `ON DELETE CASCADE`, mentre i riferimenti di attività, progetti e ambiti usano per lo più `ON DELETE SET NULL`.

### Diagramma del sistema

[![Come si incastrano i pezzi di Mindwtr: le due app e il server MCP chiamano il pacchetto core condiviso, che salva in un database SQLite locale, e da lì il ciclo di sincronizzazione scrive nella destinazione che hai scelto.](/assets/diagrams/mindwtr-architecture.svg)](/assets/diagrams/mindwtr-architecture.html){target="_self"}

[Apri il diagramma interattivo](/assets/diagrams/mindwtr-architecture.html){target="_self"}

---

## Struttura del monorepo

Il progetto usa un monorepo con i workspace di Bun:

```
Mindwtr/
├── apps/
│   ├── android-native/  # Native Android app (Kotlin + Compose)
│   ├── cloud/           # Sync server (Bun)
│   ├── desktop/         # Tauri app
│   ├── ios-native/      # Native iOS app (Swift + SwiftUI)
│   ├── mcp-server/      # Local MCP server
│   └── mobile/          # Legacy React Native app (1.3.x, frozen) and shared modules
├── packages/
│   └── core/            # Shared business logic
└── package.json         # Workspace root
```

### Vantaggi

- Codice condiviso tra le piattaforme
- Un’unica versione delle dipendenze
- Test e CI unificati
- Ristrutturazioni più semplici

---

## Pacchetto core (`@mindwtr/core`)

Il pacchetto core contiene tutta la logica condivisa dell’applicazione:

### Moduli

| Modulo              | Scopo                                         |
| ------------------- | --------------------------------------------- |
| `store.ts`          | Store di stato Zustand con tutte le azioni    |
| `types.ts`          | Interfacce TypeScript (Task, Project, ecc.)   |
| `i18n/i18n-loader.ts` | Caricamento delle traduzioni quando servono |
| `i18n/i18n-locales.ts` | Un descrittore per lingua: caricatori, soglia minima di copertura |
| `i18n/locales/*.ts` | Lingua di base inglese più le sostituzioni di ogni lingua |
| `i18n/starter-seed-strings.ts` | Stringhe generate per i dati iniziali al primo avvio (non modificarle a mano) |
| `contexts.ts`       | Contesti e tag predefiniti                    |
| `quick-add.ts`      | Interprete delle attività in linguaggio naturale |
| `recurrence.ts`     | Logica delle attività ripetute (RFC 5545 parziale) |
| `sync.ts` + `sync-*.ts` | Nucleo dell’unione della sincronizzazione più funzioni di sincronizzazione condivise; vedi l’elenco dei moduli sotto |
| `date.ts`           | Funzioni sicure per interpretare le date      |
| `ai/`               | Integrazione IA (Gemini/OpenAI/Anthropic/compatibile con OpenAI) |
| `storage.ts`        | Interfaccia dell’adattatore di archiviazione locale |
| `sqlite-adapter.ts` | Implementazione condivisa dell’archiviazione SQLite |
| `webdav.ts`         | Client di sincronizzazione WebDAV             |

I sottomoduli attuali della sincronizzazione dividono il protocollo per responsabilità: `sync-run.ts` è la macchina a stati condivisa del ciclo di sincronizzazione (sequenza delle fasi, controlli per saltare ciò che non è cambiato, fasi degli allegati, gestione di errori e rimesse in coda) dietro le porte di `sync-run-ports.ts`, mentre computer e dispositivi mobili forniscono gli adattatori per trasporto, archiviazione e notifiche (ADR 0014); `sync-orchestrator.ts` mette in fila i cicli e accoda quelli successivi, `sync-normalization.ts` ripara la forma dei dati, `sync-signatures.ts` calcola firme del contenuto confrontabili, `sync-merge-settings.ts` unisce i gruppi di impostazioni, `sync-tombstones.ts` gestisce la pulizia per scadenza, `sync-revision.ts` timbra le revisioni, e `sync-client-helpers.ts` / `sync-service-utils.ts` contengono le funzioni di servizio per le piattaforme.

### Principi di progettazione

1. **Indipendente dalla piattaforma**: nessun codice specifico di una piattaforma
2. **Adattatore di archiviazione**: l’archiviazione si inietta durante l’esecuzione
3. **Funzioni pure**: le funzioni di utilità non hanno stato
4. **Sicurezza dei tipi**: copertura TypeScript completa

### Livelli dello stato

- Lo **store del core** contiene i dati canonici (`tutte le attività/tutti i progetti`).
- Gli **store dell’interfaccia** contengono i filtri e lo stato specifici delle viste.
- Le **liste visibili** sono ricavate dai dati del core più i filtri dell’interfaccia, per non mescolare il salvataggio dei dati con la presentazione.

---

## Architettura dell’app per computer (Tauri)

### Perché Tauri?

| Caratteristica | Tauri  | Electron         |
| -------------- | ------ | ---------------- |
| Dimensione dell’eseguibile | ~5 MB  | ~150 MB |
| Uso di memoria | ~50 MB | ~300 MB          |
| Backend        | Rust   | Node.js          |
| Webview        | Di sistema | Chromium incluso |

### Struttura

```
apps/desktop/
├── src/                         # React frontend
│   ├── App.tsx                  # Root component and app shell wiring
│   ├── main.tsx                 # Vite/Tauri webview entry
│   ├── components/
│   │   ├── Task/                # Task form, field, and editor components
│   │   ├── ui/                  # Shared primitive UI components
│   │   └── views/               # Feature views
│   │       ├── agenda/
│   │       ├── calendar/
│   │       ├── inbox/
│   │       ├── list/
│   │       ├── projects/
│   │       ├── review/
│   │       └── settings/
│   ├── config/                  # Desktop app constants/config
│   ├── contexts/                # React contexts
│   ├── hooks/                   # Shared React hooks
│   ├── lib/                     # Desktop services and Tauri bridges
│   ├── store/                   # UI-specific state
│   ├── test/                    # Desktop test utilities
│   └── utils/                   # Small shared utilities
│
├── src-tauri/                  # Rust backend
│   ├── src/main.rs             # Entry point
│   ├── src/platform.rs         # Native commands and path validation
│   ├── capabilities/           # Tauri command/plugin permissions
│   ├── Cargo.toml              # Rust dependencies
│   └── tauri.conf.json         # Tauri config
│
└── package.json
```

### Flusso dei dati

```
User Action → React Component → Zustand Store (@mindwtr/core) → Storage Adapter → SQLite + data.json
```

### Comandi Tauri

Il backend in Rust offre comandi per:
- Apertura di file consentiti e operazioni su allegati e archiviazione
- Finestre di dialogo native
- Notifiche di sistema

---

## Architettura delle app per dispositivi mobili (iOS e Android native)

### Core incorporato e contratto con l’host (ADR 0029)

Dalla `1.4.0`, le app per iPhone/iPad e Android sono client nativi costruiti intorno al pacchetto TypeScript condiviso `@mindwtr/core` (vedi `docs/adr/0029-native-clients-host-the-typescript-core.md` nel repository dell’app):

- **iOS (`apps/ios-native`)**: interfaccia in Swift e SwiftUI. `@mindwtr/core` gira nello stesso processo, dentro il framework JavaScriptCore di Apple, da un bundle costruito da `apps/ios-native/scripts/build-bundle.mjs` (`Resources/core-host.js`), con il lavoro messo in fila fuori dal thread principale.
- **Android (`apps/android-native`)**: interfaccia in Kotlin e Jetpack Compose. `@mindwtr/core` gira nello stesso processo, dentro QuickJS, da un bundle costruito da `apps/android-native/scripts/build-bundle.mjs` (`core-host.js`), insieme al SQLite incluso in AndroidX per il supporto a FTS5.
- **Identità dell’app**: le versioni di rilascio mantengono il bundle e l’ID pacchetto esistenti `tech.dongdongbh.mindwtr`, quindi si installano come aggiornamento sul posto della `1.3.x`, conservando dati SQLite locali, impostazioni e credenziali.

### Regole di confine

1. **Un solo core**: le regole GTD, il filtro delle viste, l’ordinamento, l’interpretazione della cattura rapida, le ripetizioni, le traduzioni e l’unione della sincronizzazione restano in `@mindwtr/core`. Swift e Kotlin non contengono regole sulle attività.
2. **Un motore a lunga vita per processo**: ogni app avvia un runtime JS incorporato, apre SQLite dopo i controlli preliminari, riapplica l’eventuale registro di scritture interrotte e tiene attivo l’host per tutta la vita del processo.
3. **Contratto con l’host, non accesso diretto allo store**: Swift e Kotlin non leggono mai lo store Zustand e non scrivono direttamente nelle tabelle dei dati di Mindwtr. Le schermate chiamano interrogazioni a finestre con versione (che restituiscono semplici riepiloghi delle righe, il numero di elementi per sezione e una revisione del risultato) e comandi che corrispondono alle azioni del core. I modelli completi delle attività si caricano solo quando si apre l’editor o l’anteprima dell’attività.
4. **Invalidare, poi interrogare**: le scritture emettono avvisi generici di revisione e di cambiamento dei dati. Le schermate visibili rieseguono la loro interrogazione a finestre invece di copiare lo store oltre il confine tra i linguaggi.
5. **Porte dell’host nativo**: Swift e Kotlin forniscono l’esecuzione di SQLite, le operazioni su file system e allegati, il `fetch` HTTP, i segreti in Keychain / Android Keystore, i timer, la formattazione locale (`Intl` nativo in JavaScriptCore; ponte ICU di Android per QuickJS), le notifiche, i widget, Comandi Rapidi e intent, e la connessione con Apple Watch.

### Flusso dei dati

```
User Action -> SwiftUI / Compose Screen -> Host Contract Command -> @mindwtr/core (JavaScriptCore / QuickJS) -> Native SQLite Port -> Change Notice -> Windowed Query
```

### Navigazione

Tutti e due i client nativi mantengono la struttura di navigazione per dispositivi mobili:

```
Root Tabs + Stack Screens
├── Bottom Tab Bar
│   ├── Focus
│   ├── Inbox
│   ├── Capture
│   ├── Quick Access (Review, Projects, Calendar, or Contexts)
│   └── Menu (More sheet)
└── Stack Screens
    ├── Projects
    ├── Board
    ├── Calendar
    ├── Review (Daily and Weekly)
    ├── Contexts
    ├── Waiting For
    ├── Someday/Maybe
    ├── Reference
    ├── History (Done and Archived)
    ├── Trash
    ├── Saved Searches
    └── Settings
```

### Vecchia app React Native (`apps/mobile`)

`apps/mobile` (React Native + Expo) è ferma alla `1.3.x` (ultima versione `1.3.9`). Non avrà mai una `1.4.x` e non riceve nuove funzioni; tutto il nuovo lavoro per i dispositivi mobili va in `apps/ios-native` e `apps/android-native`. Per ora `apps/mobile` resta nel repository perché le app native compilano ancora moduli condivisi da `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) e i sorgenti del widget iOS e del Watch in `apps/mobile` (`widgets-ios`, `targets/watch`), le ricette di build di F-Droid e IzzyOnDroid puntano ancora lì finché non passeranno alle app native, e i dati di prova per i test di parità sono stati ricavati da lì. Verrà rimossa quando le app native per dispositivi mobili saranno state distribuite a tutti per almeno 30 giorni e saranno uscite due versioni di manutenzione native.

---

## Gestione dello stato

### Store Zustand

Lo store centrale (`@mindwtr/core/src/store.ts`) gestisce tutto lo stato dell’applicazione:

```typescript
interface TaskStore {
    tasks: Task[];
    projects: Project[];
    areas: Area[];
    settings: AppData['settings'];
    
    // Actions
    fetchData: () => Promise<void>;
    addTask: (title: string, props?: Partial<Task>) => Promise<StoreActionResult>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<StoreActionResult>;
    deleteTask: (id: string) => Promise<StoreActionResult>;
    // ... projects, areas, and settings actions
}
```

### Adattatori di archiviazione

Lo store usa adattatori di archiviazione iniettati:

```typescript
// Desktop: Tauri-backed SQLite
setStorageAdapter(tauriStorage);

// Native mobile host bundle: SQLite port provided by Swift (iOS) or Kotlin (Android)
setStorageAdapter(mobileStorage);
```

### Salvataggio

- **Scritture raggruppate**: le modifiche vengono messe subito in coda e le scritture sovrapposte vengono raggruppate nel salvataggio successivo
- **Salvataggio all’uscita**: i salvataggi in sospeso vengono scritti quando l’app passa in background
- **Eliminazioni reversibili**: gli elementi vengono segnati con `deletedAt` per la sincronizzazione

---

## Modello dei dati

La definizione canonica dei tipi sta in [Core API](/it/developers/core-api) e in `packages/core/src/types.ts`.

- Usa [Core API](/it/developers/core-api) per la documentazione aggiornata, campo per campo, di `Task`, `Project`, `Section`, `Area`, `Person`, `Attachment` e `AppData`.
- I campi delicati per la sincronizzazione, come `rev`, `revBy`, `purgedAt`, `orderNum`, `mimeType`, `size`, `cloudKey` e `localStatus`, cambiano più spesso di questa panoramica dell’architettura.
- Tenere l’elenco dettagliato dei tipi in una sola pagina evita che la documentazione dell’architettura si allontani dal codice.

---

## Strategia di sincronizzazione

### LWW con revisioni e tracce di eliminazione

La sincronizzazione dei dati si basa su una regola «vince l’ultima scrittura» (LWW) che tiene conto delle revisioni, con spareggi deterministici.

### Logica di unione

1. **Risoluzione**:
    - Se tutti e due i lati hanno revisioni, vince il `rev` più alto, prima degli spareggi per data.
    - `rev` è un contatore di modifiche per entità, non un orologio vettoriale, quindi un lato con più modifiche offline può prevalere su una singola modifica più recente fatta da un altro dispositivo.
    - Se le revisioni sono pari, si confronta `updatedAt`.
    - Se anche le date sono pari, si confrontano firme normalizzate e deterministiche del contenuto, così ogni dispositivo sceglie lo stesso vincitore.
    - Le vecchie entità senza metadati di revisione trattano come pareggio deterministico i valori di `updatedAt` entro la soglia di 5 minuti di scarto degli orologi; fuori da quella finestra vince l’`updatedAt` più recente.
2. **Tracce di eliminazione**:
    - Gli elementi eliminati mantengono il loro record, con `deletedAt` impostato.
    - Impedisce che ricompaiano con la sincronizzazione.
    - Permette un’unione corretta tra i dispositivi.
    - I conflitti tra eliminazione e versione attiva usano il momento dell’operazione (`max(updatedAt, deletedAt)` per le tracce di eliminazione).
    - Se l’eliminazione e la modifica attiva cadono entro la finestra di ambiguità di 30 secondi, Mindwtr conserva l’elemento attivo invece di eliminarlo subito.
3. **Conflitti**:
    - I conflitti a livello di metadati vengono risolti in automatico.
    - Le impostazioni si uniscono per gruppi di sincronizzazione (`appearance`, `language`, `gtd`, `externalCalendars`, `ai`, `savedFilters`), non con un’unica data per un oggetto gigante.
    - I conflitti tra due versioni attive di un filtro salvato usano rigorosamente l’`updatedAt` del singolo filtro, con un ripiego deterministico solo per date uguali o inutilizzabili.
    - Gli avvisi di forte scarto degli orologi scattano quando lo scarto nell’unione supera l’attuale soglia di 5 minuti.

### Ciclo di sincronizzazione

```
1. Read Local Data
2. Read Remote Data (Cloud/WebDAV/File)
3. Merge (Memory) -> Generate Stats (conflicts, updates)
4. Write Local with pending-remote-write marker
5. Write Remote
6. Clear pending-remote-write marker locally
```

Se la scrittura remota fallisce dopo il salvataggio locale, Mindwtr registra i dati per ritentare e aspetta da 5 secondi fino a 5 minuti, aumentando l’attesa, prima di riprovare.

### Trasporto per istantanee

Per scelta, la sincronizzazione di Mindwtr oggi trasporta istantanee complete. Non è un ripiego in attesa di un sistema a differenze mancante.

- Gli ADR 0003 e 0007 definiscono le regole di unione basate sulle revisioni che lavorano su quelle istantanee.
- L’ADR 0008 registra la decisione attuale sul trasporto: mantenere l’unione per istantanee e non aggiungere per ora un registro delle differenze.
- Per gli attuali carichi di lavoro GTD personali, la sincronizzazione per istantanee mantiene più semplice l’implementazione, conserva l’atomicità del file intero ed evita stato aggiuntivo per la riesecuzione e la compattazione.
- Se in futuro cambierà, il progetto a differenze dovrà estendere il modello esistente di `rev` e `revBy` invece di sostituirlo con un nuovo sistema di sequenze.

La decisione sul registro delle differenze andrà ripresa solo se i file delle istantanee supereranno spesso i 5 MB, se un giro di sincronizzazione supererà i 5 secondi su reti tipiche, o se il prodotto avrà bisogno di un flusso in tempo reale tra più dispositivi.

La copertura dei test e i controlli per il rilascio sono descritti a parte in [Strategia dei test](/it/developers/testing-strategy), così questa pagina può restare concentrata sull’architettura in esecuzione.

---

## Internazionalizzazione

### Struttura

Le traduzioni sono divise nella cartella `packages/core/src/i18n/`:

```typescript
// packages/core/src/i18n/i18n-loader.ts
// packages/core/src/i18n/i18n-locales.ts
// packages/core/src/i18n/locales/*.ts
```

### Uso

L’app per computer fornisce un contesto React della lingua con una funzione `t()`. Le app native per iOS e Android caricano le mappe delle etichette tradotte da `@mindwtr/core` (`setLanguage` e `getStrings`), così ogni testo dell’interfaccia viene dalle lingue condivise.
