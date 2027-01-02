# Server MCP

Mindwtr offre un server **MCP (Model Context Protocol)** facoltativo. Ti permette di collegare agenti IA (come **Claude Desktop**, **Claude Code**, **OpenAI Codex** o **Gemini CLI**) al tuo database locale di Mindwtr, all’API locale dell’app per computer o a un endpoint Mindwtr Cloud self-hosted.

L’aiutante autonomo usa in partenza **stdio**.

> Riferimento per l’implementazione: [apps/mcp-server/README.md](https://github.com/dongdongbh/Mindwtr/blob/main/apps/mcp-server/README.md). Se quel README non coincide con il codice attuale del server o con gli schemi generati degli strumenti MCP, fanno fede il codice e gli schemi.

---

## App installate e aiutante MCP

L’aiutante MCP autonomo resta disponibile come [`mindwtr-mcp`](https://www.npmjs.com/package/mindwtr-mcp) ed è elencato nel [MCP Registry](https://registry.modelcontextprotocol.io/) pubblico.

[![npm](https://img.shields.io/npm/v/mindwtr-mcp?logo=npm&color=cb3837)](https://www.npmjs.com/package/mindwtr-mcp)

**Non** serve eseguire tutta l’app dal codice sorgente per usare MCP. Usa la normale app per computer installata per le tue attività, poi lascia che il tuo client MCP avvii `mindwtr-mcp` con `npx`, o installalo globalmente con npm. Indica all’aiutante il `mindwtr.db` locale dell’app per computer, oppure usa il backend dell’API locale descritto sotto.

Sul computer, i percorsi predefiniti del database sono elencati più sotto in [Posizioni predefinite del database](#default-database-locations). Le app per dispositivi mobili non offrono un server MCP locale.

## MCP integrato nell’app per computer

L’app per computer include un server MCP in **Impostazioni → Integrazioni → Server MCP locale (avanzato)**. Gira dentro l’app e condivide le operazioni interne con l’API locale. Non servono Node, npm, Bun né un aiutante separato, e l’interruttore dell’API locale può restare spento. In partenza MCP è disattivato e in sola lettura.

Attiva il server e tieni Mindwtr aperto. Se chiudi l’app nell’area di notifica, il server resta disponibile; disattivare MCP o uscire dall’app lo ferma. I client devono supportare lo Streamable HTTP con autenticazione. L’endpoint predefinito è:

```text
http://127.0.0.1:8722/mcp
```

I controlli descritti sotto aggiungono la copia della configurazione per Codex, una porta configurabile e permessi di scrittura separati. Le versioni precedenti usano una porta fissa e un unico interruttore **Allow changes**.

### Collegare Codex

Scegli **Copia per Codex** e aggiungi il TOML copiato a `~/.codex/config.toml`. Se quel file contiene già `mcp_servers.mindwtr`, sostituisci quella voce invece di aggiungerne un doppione. Conserva il resto della configurazione. Mindwtr copia il testo; non modifica i file di Codex.

La configurazione copiata ha questa forma, con il tuo endpoint e il tuo token attuali:

```toml
[mcp_servers.mindwtr]
url = "http://127.0.0.1:8722/mcp"

[mcp_servers.mindwtr.http_headers]
Authorization = "Bearer <token from Mindwtr>"
```

Dopo aver cambiato la configurazione, riavvia o ricollega il client Codex. **Copia dettagli di connessione** fornisce il JSON per i client che usano `mcpServers`; i client che supportano solo stdio hanno comunque bisogno dell’aiutante autonomo.

### Permessi e porta

**Consenti modifiche ad attività e progetti** permette di creare, modificare, completare e ripristinare attività, e di creare o modificare progetti. In **Avanzate**, attiva separatamente **Consenti archiviazione** e **Consenti eliminazione**, se servono. Ogni permesso è indipendente, e in una nuova installazione partono tutti spenti. Le installazioni esistenti che avevano attivato **Allow changes** mantengono il permesso di eliminazione che avevano; puoi spegnerlo senza disattivare le modifiche. L’archiviazione richiede un nuovo permesso esplicito.

Lo strumento integrato `mindwtr_archive_task` archivia con l’operazione già presente nell’app. Non completa l’attività e non genera la sua ripetizione successiva. Un aggiornamento che unisce modifiche normali e cambi di archiviazione o annullamento richiede entrambi i permessi. L’eliminazione è reversibile. Queste impostazioni valgono per il server integrato, non per l’aiutante autonomo né per l’API locale separata.

In **Avanzate** puoi anche scegliere una porta da 1024 a 65535. Salvala e copia i dettagli di connessione aggiornati per il tuo client. Se un altro processo occupa la porta, scegline una libera o risolvi il conflitto e usa **Riprova**. Il server si collega sempre a `127.0.0.1`.

I client IA collegati possono leggere i dati esposti da questi strumenti e possono inviarli al loro provider. Tieni riservato il token copiato. Rigenerarlo scollega i client esistenti, che avranno bisogno del nuovo token.

Questo endpoint è per i client sullo stesso computer. Non offre l’accesso remoto da ChatGPT, un tunnel o un servizio ospitato. Le app per dispositivi mobili non lo ospitano.

---

## Requisiti

Questi requisiti valgono per l’aiutante autonomo.

- **Node.js 22+** per installare senza compilatore: la dipendenza SQLite include binari già compilati per Node 22 e successivi. Node 20 esegue ancora il server, ma per installarlo servono gli strumenti di compilazione C++
- Le installazioni che usano solo l’API possono escludere il modulo SQLite facoltativo con `--omit=optional`.
- **npm** o un altro esecutore di pacchetti Node per il pacchetto pubblicato `mindwtr-mcp`
- Un database locale di Mindwtr (`mindwtr.db`) per la modalità SQLite, l’API locale dell’app per computer in esecuzione con il suo token bearer per la modalità API, oppure l’URL di un Mindwtr Cloud self-hosted e il suo token bearer per la modalità Cloud
- **Bun** solo se esegui l’aiutante dal codice sorgente

Per la **modalità SQLite con npm 12**, approva lo script di installazione della dipendenza SQLite; altrimenti un’installazione riuscita può comunque fallire all’avvio per un collegamento nativo mancante. Per `npx` o le installazioni globali, consenti solo `better-sqlite3`:

```bash
npx --allow-scripts=better-sqlite3 -y mindwtr-mcp --db "/path/to/mindwtr.db"
npm install -g --allow-scripts=better-sqlite3 mindwtr-mcp
```

Nelle configurazioni dei client MCP che usano `npx`, aggiungi `"--allow-scripts=better-sqlite3"` prima di `"mindwtr-mcp"` in `args`. Per un’installazione locale a un progetto già esistente, esegui `npm install-scripts approve better-sqlite3`, poi `npm rebuild better-sqlite3` da quel progetto. Esamina la dipendenza prima di approvarla; non attivare gli script di tutte le dipendenze.

### Posizioni predefinite del database {#default-database-locations}

- **Linux:** `~/.local/share/mindwtr/mindwtr.db`
- **Linux (Snap):** `~/snap/mindwtr/current/.local/share/mindwtr/mindwtr.db`
- **macOS:** `~/Library/Application Support/mindwtr/data/mindwtr.db`
- **Windows:** `%APPDATA%\mindwtr\data\mindwtr.db`

Percorso macOS in più per le versioni in sandbox:

- `~/Library/Containers/tech.dongdongbh.mindwtr/Data/Library/Application Support/mindwtr/data/mindwtr.db`

I percorsi macOS e Windows qui sopra valgono dalla v1.3.2. Prima della v1.3.2 il database stava direttamente nella cartella `mindwtr`, per esempio `%APPDATA%\mindwtr\mindwtr.db`. Su Linux non è cambiato nulla.

Spazi di lavoro dell’app per computer: quando l’app ha aperto un altro spazio di lavoro, il server apre il database di quello spazio (`workspaces/<id>/mindwtr.db` dentro la cartella dei dati) e ne riporta il percorso su stderr. Il server legge lo spazio di lavoro aperto quando parte, quindi riavvialo dopo aver cambiato spazio di lavoro nell’app.

Puoi sostituire la posizione del database locale con:

- `--db /path/to/mindwtr.db`
- Variabile d’ambiente: `MINDWTR_DB_PATH` o `MINDWTR_DB`

Per la modalità Cloud self-hosted, usa:

- `--cloud-url https://mindwtr.example.com` o `MINDWTR_MCP_CLOUD_URL`
- `--cloud-token <token>` o `MINDWTR_MCP_CLOUD_TOKEN`
- facoltativo, `--cloud-allow-insecure-http=true` per installazioni HTTP private di cui ti fidi

---

## Installazione e configurazione

Con l’aiutante autonomo, i client MCP eseguono il server come sottoprocesso. Indichi loro **il comando** e passi gli argomenti.

Comando consigliato per i client MCP, senza installazione:

```json
{
  "command": "npx",
  "args": [
    "-y",
    "mindwtr-mcp",
    "--db",
    "/path/to/mindwtr.db"
  ]
}
```

In partenza il pacchetto è in sola lettura. Aggiungi `--write` solo quando vuoi esplicitamente che un client IA aggiunga, aggiorni, completi o elimini dati di Mindwtr. Da MCP 1.1.17, anche `MINDWTR_MCP_WRITE=true` attiva la scrittura. Se sono impostate tutte e due, vince l’opzione `--write`, quindi `--write=false` mantiene il server in sola lettura.

### Scritture sicure delle attività (v1.3.8)

Il server MCP integrato nell’app per computer e la **modalità API locale** dell’aiutante autonomo supportano:

- `mindwtr_get_task` restituisce, accanto a `task`, una `version`. La includono anche le risposte di creazione e aggiornamento delle attività.
- `mindwtr_update_task` accetta un `expectedVersion` facoltativo. Passa la versione della lettura su cui hai preparato la modifica. Se non coincide, restituisce `task_version_conflict`: rileggi e concilia, invece di riprovare in automatico con una versione appena letta.
- `mindwtr_list_tasks` restituisce accanto una mappa `versions` indicizzata per ID dell’attività, con gli oggetti attività invariati. `mindwtr_complete_task` accetta un `expectedVersion` facoltativo sia nel MCP del computer sia nella modalità API locale autonoma; lo accetta anche `mindwtr_archive_task` integrato nell’app per computer. Se non coincide, l’attività e le ripetizioni successive restano invariate. Il completamento protetto dell’aiutante autonomo usa una nuova route `/v2` e non ripiega mai sulle app per computer più vecchie.
- `mindwtr_add_task` accetta una `idempotencyKey` facoltativa. Dopo una risposta persa, riusa la stessa chiave e gli stessi argomenti per ottenere il risultato della creazione originale senza duplicare l’attività. Dati diversi con quella chiave restituiscono `idempotency_conflict`.
- Un aggiornamento che davvero non cambia nulla lascia invariate la revisione e l’ora di modifica dell’attività.

Le ricevute di creazione durano sette giorni, valgono per lo spazio di lavoro e la credenziale e sopravvivono ai riavvii. C’è un limite di 10.000 ricevute non scadute per spazio di lavoro. Una ripetizione non annulla le modifiche successive e non ripristina un’attività eliminata. Vedi [scritture sicure delle attività](/it/power-users/local-api#safe-writes) per conservazione, capacità e dettagli HTTP.

Questi argomenti non sono supportati dalle modalità SQLite diretta e Cloud dell’aiutante. L’aiutante usa route con versione per le scritture protette tramite API locale, così una versione più vecchia dell’app per computer fallisce invece di eseguire di nascosto una scrittura non protetta. Senza questi argomenti facoltativi, le scritture mantengono il comportamento di prima; l’aiutante non ripete mai da solo una scrittura.

### Modalità API locale dell’app per computer

In modalità API locale, anche l’aiutante API Bun aggiornato fornisce scritture protette delle attività e versioni delle liste. Usa i token solo con il server e lo spazio di lavoro da cui provengono; le ricevute sono record locali separati, con la stessa conservazione di sette giorni e lo stesso limite di 10.000 ricevute valide. Controlla le capacità del server collegato.

> Richiede mindwtr-mcp 1.1.11 o successivo.

Attiva l’**API locale** dell’app per computer nelle Impostazioni e copia il suo token bearer. Tieni aperti l’app e l’API. Questo backend usa gli endpoint REST dell’app e non apre mai un database né ripiega su SQLite.

Per un’installazione che usa solo l’API, escludi il modulo nativo SQLite facoltativo:

```bash
npm install -g --omit=optional mindwtr-mcp
```

Configura il client MCP perché passi il token attraverso il suo ambiente, invece di metterlo negli argomenti della riga di comando:

```json
{
  "command": "mindwtr-mcp",
  "args": ["--api-url", "http://127.0.0.1:3456"],
  "env": {
    "MINDWTR_MCP_API_TOKEN": "<token from desktop settings>"
  }
}
```

Usa la porta mostrata nelle Impostazioni. `MINDWTR_MCP_API_URL` può sostituire `--api-url`. Gli URL devono usare letteralmente `127.0.0.1` (l’API locale del computer ascolta solo lì), senza credenziali, percorso, query o frammento; i reindirizzamenti vengono rifiutati. Non combinare le opzioni API con quelle Cloud o con `--db`. In modalità API le variabili d’ambiente del percorso del database vengono ignorate.

La scrittura resta disattivata finché non la attivi esplicitamente con `--write` (o, da MCP 1.1.17, con `MINDWTR_MCP_WRITE=true`). Se l’app è chiusa o il token non è valido, l’aiutante restituisce un errore. Una scrittura scaduta per tempo può essere arrivata all’app: controlla l’attività prima di riprovare, perché l’aiutante non ripete da solo le scritture.

| Capacità MCP | Supporto nell’API locale del computer |
| --- | --- |
| Elencare/leggere attività | Supportato, compresi gli operatori di ricerca avanzati, i filtri per data, l’ordinamento e la paginazione |
| Creare attività | Titolo e campi espliciti; `quickAdd` non è disponibile |
| Aggiornare/completare/eliminare/ripristinare attività | Supportato tramite gli endpoint corrispondenti dell’API; i cambi verso stati conclusivi non si possono inviare come modifiche normali |
| Riaprire normali attività concluse | `mindwtr_reopen_task`; le attività ripetute concluse richiedono l’app |
| Elencare/leggere/creare/aggiornare/eliminare progetti | Supportato per i campi di base dei progetti nell’API: titolo, colore, stato, ambito e comportamento sequenziale |
| Elencare/creare ambiti | Supportato; `mindwtr_add_area` accetta `name`, e facoltativi `color` e `icon` |
| Elencare le sezioni dei progetti e le persone gestite | Supportato: `mindwtr_list_sections` accetta `projectId` e `includeDeleted`; `mindwtr_list_people` accetta `includeDeleted` |
| Lettura singola e scrittura di sezioni/persone, aggiornamento/eliminazione degli ambiti | Non disponibile; in modalità API questi strumenti restano nascosti |
| `view` per la disponibilità GTD | Non disponibile in questo backend |
| Sostituire i link allegati | Non disponibile, perché l’API non offre aggiornamenti condizionali degli allegati |

Gli altri campi non supportati vengono rifiutati prima di una scrittura. La modalità API locale del computer usa i [limiti sul completamento delle ripetizioni](/it/power-users/local-api#endpoints): scarti relativi della data di inizio, calendari per giorno della settimana o del mese e stringhe RRULE salvate richiedono l’app. Questo backend non promette di offrire tutti gli strumenti delle modalità SQLite e Cloud.

`--api-url` sceglie la **fonte dei dati** dell’aiutante. `--http` invece sceglie come un client MCP si collega **all’aiutante**; si può usare con qualsiasi backend e ha un suo token di autenticazione separato.

### Modalità Cloud self-hosted

Usa la modalità Cloud quando hai un tuo server Mindwtr Cloud e vuoi gli strumenti MCP senza esporre un file SQLite locale:

```bash
export MINDWTR_MCP_CLOUD_URL="https://mindwtr.example.com"
export MINDWTR_MCP_CLOUD_TOKEN="$MINDWTR_TOKEN"
npx -y mindwtr-mcp
```

Oppure usa le variabili d’ambiente nella configurazione di un client MCP:

```json
{
  "command": "npx",
  "args": ["-y", "mindwtr-mcp"],
  "env": {
    "MINDWTR_MCP_CLOUD_URL": "https://mindwtr.example.com",
    "MINDWTR_MCP_CLOUD_TOKEN": "your-token"
  }
}
```

La modalità Cloud legge l’istantanea attuale di `/v1/data` dal tuo server Cloud self-hosted e offre strumenti di lettura per attività, progetti, sezioni, ambiti e persone. Con `--write`, le scritture di attività, progetti, sezioni e ambiti passano dagli [endpoint REST](/it/developers/cloud-api) per singola risorsa del server Cloud (`POST /v1/tasks`, `PATCH /v1/tasks/:id` e così via), così ogni modifica riceve la stessa validazione e lo stesso tracciamento delle revisioni delle modifiche fatte dalle tue app. Senza `--write`, gli strumenti di scrittura restituiscono `read_only`. Le modifiche alle persone e il ripristino delle attività eliminate non sono ancora disponibili in modalità Cloud: per quelle usa il backend del database locale. Da MCP 1.1.17, la modalità Cloud non elenca questi strumenti.

Aggiornare i link allegati tramite MCP con backend Cloud richiede Mindwtr Cloud 1.2.8 o successivo. L’aiutante usa scritture condizionali per preservare i file allegati cambiati da un altro client e ripete fino a tre tentativi in caso di modifiche contemporanee. Se il tuo server non fornisce un `ETag` per entità, aggiornalo prima di modificare i link: l’aiutante rifiuta l’aggiornamento senza scrivere nulla. Le modifiche ai soli campi semplici e la creazione di attività o progetti mantengono il comportamento di prima.

Non è il connettore ospitato multi-utente, che resta bloccato. Il server Cloud e l’aiutante MCP li fai girare comunque tu; Mindwtr non gestisce un servizio che conserva i dati delle attività di tutti.

Per un’installazione globale, invece:

```bash
npm install -g mindwtr-mcp
mindwtr-mcp --db "/path/to/mindwtr.db"
```

### Argomenti principali

- `--db "/path/to/mindwtr.db"`: percorso del database SQLite per la modalità locale.
- `--write`: attiva le operazioni di scrittura (aggiungere, aggiornare, completare, eliminare) in modalità locale o Cloud. **Senza questa opzione, il server è in sola lettura.** Puoi anche impostare la variabile d’ambiente `MINDWTR_MCP_WRITE=true`. Se sono impostate tutte e due, vince l’opzione.
- `--write=inbox`: da MCP 1.1.17, permette al client IA di aggiungere attività alla Inbox e nient’altro. `MINDWTR_MCP_WRITE=inbox` fa lo stesso. Vedi [Scritture solo nella Inbox](#inbox-only-writes).
- `--cloud-url "https://mindwtr.example.com"`: usa un endpoint Mindwtr Cloud self-hosted invece di un database locale.
- `--cloud-token "<token>"`: token bearer per l’endpoint Cloud self-hosted.
- `--cloud-allow-insecure-http=true`: permette URL Cloud HTTP privati e fidati, quando scegli di proposito di non usare HTTPS.
- `--debug`: da MCP 1.1.17, registra su stderr ogni richiesta al Cloud o all’API locale e ogni chiamata a uno strumento. `MINDWTR_MCP_DEBUG=1` fa lo stesso; se sono impostate tutte e due, vince l’opzione. Queste righe non contengono mai token, testo delle attività o argomenti degli strumenti.

### 1. Claude Desktop

Aggiungi una voce server al file di configurazione di Claude Desktop.

- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "~/.local/share/mindwtr/mindwtr.db",
        "--write"
      ]
    }
  }
}
```

_Nota: sostituisci il percorso del DB con il percorso reale del tuo database locale di Mindwtr._

### 2. Claude Code (CLI)

Puoi aggiungere il server dalla CLI:

```bash
claude mcp add mindwtr -- \
  npx -y mindwtr-mcp --db "/path/to/mindwtr.db" --write
```

### 3. OpenAI Codex (CLI / estensione per IDE)

Codex legge la configurazione dei server MCP da `~/.codex/config.toml`. In un progetto di cui ti fidi puoi usare anche un `.codex/config.toml` del progetto. La CLI di Codex e l’estensione per IDE condividono questa configurazione.

**Riga di comando:**

```bash
codex mcp add mindwtr -- \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db"
```

Aggiungi `--write` solo se vuoi che Codex modifichi i dati locali di Mindwtr:

```bash
codex mcp add mindwtr -- \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db" --write
```

Nell’interfaccia testuale di Codex, esegui `/mcp` per verificare che il server sia attivo.

**Configurazione manuale:**

```toml
[mcp_servers.mindwtr]
command = "npx"
args = [
  "-y",
  "mindwtr-mcp",
  "--db",
  "/path/to/mindwtr.db"
]
```

Con accesso in scrittura:

```toml
[mcp_servers.mindwtr]
command = "npx"
args = [
  "-y",
  "mindwtr-mcp",
  "--db",
  "/path/to/mindwtr.db",
  "--write"
]
```

### 4. Gemini CLI

Gemini CLI usa `settings.json` (utente: `~/.gemini/settings.json`, progetto: `.gemini/settings.json`).

**Riga di comando:**

```bash
gemini mcp add mindwtr \
  npx -y mindwtr-mcp \
  --db "/path/to/mindwtr.db" --write
```

**Configurazione manuale:**

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "/path/to/mindwtr.db",
        "--write"
      ]
    }
  }
}
```

### 5. App Gemini (app personalizzate)

Le app Gemini per il web e per i dispositivi mobili possono collegarsi a un server MCP remoto tramite URL («custom apps» su gemini.google.com). Funziona con `mindwtr-mcp` in [modalità HTTP](#remote-access-http): ospitalo in un posto raggiungibile dai server di Google (un URL HTTPS pubblico dietro un reverse proxy; Gemini si collega dal lato di Google, quindi `localhost` non funziona), poi aggiungi quell’URL come app personalizzata insieme al tuo token bearer. Al momento Google offre le app personalizzate di Gemini solo a chi si trova negli Stati Uniti (dai 18 anni in su, in inglese); leggi la [pagina di assistenza di Google](https://support.google.com/gemini/answer/17209137).

### 6. Google Antigravity

Antigravity (l’IDE ad agenti di Google) legge i server MCP locali da un file di configurazione JSON; non c’è un comando CLI per aggiungerne uno. Apri il file dal pannello laterale dell’agente con **MCP Servers** -> **Manage MCP Servers** -> **View raw config**, o modificalo direttamente:

- **Versioni attuali:** `~/.gemini/config/mcp_config.json` (per spazio di lavoro: `.agents/mcp_config.json`)
- **Versioni precedenti:** `~/.gemini/antigravity/mcp_config.json` (Windows: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`)

```json
{
  "mcpServers": {
    "mindwtr": {
      "command": "npx",
      "args": [
        "-y",
        "mindwtr-mcp",
        "--db",
        "C:\\Users\\YOUR_USERNAME\\AppData\\Roaming\\mindwtr\\data\\mindwtr.db",
        "--write"
      ]
    }
  }
}
```

Sostituisci il percorso con quello del database locale della tua piattaforma (in JSON i percorsi Windows richiedono le barre rovesciate doppie). Ometti `--write` per l’accesso in sola lettura. Riavvia Antigravity e controlla che `mindwtr` compaia nelle sue impostazioni dei server MCP. La configurazione MCP locale di Antigravity è separata dal `settings.json` di Gemini CLI e dalle app personalizzate dell’app Gemini.

---

## Accesso remoto (HTTP) {#remote-access-http}

> Richiede una versione di `mindwtr-mcp` successiva alla 1.1.1 (o l’esecuzione dal codice sorgente).

In partenza il server parla stdio. Passa `--http` per servire invece un endpoint MCP streamable-HTTP, così i client MCP remoti possono collegarsi tramite URL. La modalità HTTP funziona con tutti e tre i backend (SQLite locale, API locale del computer o Cloud self-hosted).

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"
mindwtr-mcp --http --db "/path/to/mindwtr.db"
```

Usa le variabili d’ambiente per i segreti, così non compaiono negli argomenti del processo. Genera un token casuale invece di sceglierne uno facile da ricordare. Le risposte ai fallimenti di autenticazione possono diventare `429`, ma i token validi continuano a funzionare e ogni richiesta viene controllata: non è un blocco contro i tentativi di indovinare il token.

Opzioni (tutte hanno una variabile d’ambiente `MINDWTR_MCP_HTTP*` equivalente):

| Opzione | Variabile d’ambiente | Significato |
| --- | --- | --- |
| `--http` | `MINDWTR_MCP_HTTP` | Attiva la modalità HTTP. È implicita anche con una qualsiasi delle opzioni sotto. |
| `--http-token <token>` | `MINDWTR_MCP_HTTP_TOKEN` | **Obbligatorio** quando la modalità HTTP è attiva, di almeno 16 caratteri. Generane uno con `openssl rand -hex 32`. Senza, il server non parte. |
| `--http-host <host>` | `MINDWTR_MCP_HTTP_HOST` | Indirizzo di ascolto, predefinito `127.0.0.1`. |
| `--http-port <port>` | `MINDWTR_MCP_HTTP_PORT` | Porta di ascolto, predefinita `8722`. |

Anche il server MCP integrato nell’app per computer usa la porta `8722`. Se è attivo, passa un’altra porta con `--http-port`, per esempio `--http-port 8723`.

L’endpoint MCP è `POST /mcp` e richiede `Authorization: Bearer <token>` in ogni richiesta. `GET /healthz` restituisce `200 ok` senza autenticazione, per i controlli di salute dei reverse proxy. Le richieste senza un token valido ricevono `401`; i fallimenti di autenticazione ripetuti ricevono `429` con un’intestazione `Retry-After`. I corpi oltre 1 MiB ricevono `413`. In modalità HTTP il server resta attivo finché è in ascolto (stdio non è collegato), e il comportamento `--write`/sola lettura non cambia.

Non ci sono TLS integrato né limiti di frequenza per le richieste autenticate. Per esporre il server oltre localhost, mettici davanti un reverse proxy (Caddy, nginx) per HTTPS e dai al client MCP remoto l’URL `https://` risultante insieme al tuo token.

### Aggiungere un’attività a voce dal telefono {#mobile-voice-capture}

Il computer può restare spento se l’aiutante MCP autonomo e Mindwtr Cloud girano tutti e due su un server sempre acceso. Prima sincronizza Mindwtr sul telefono con quello stesso account Cloud self-hosted. Un telefono che usa solo l’archiviazione locale, Dropbox o WebDAV non riceverà le attività da questa configurazione.

Sul server, imposta URL e token del Cloud come mostrato sopra. Genera una volta un token HTTP separato, tienilo nell’ambiente del servizio e avvia l’aiutante con la scrittura attiva.

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"
npx -y mindwtr-mcp --http --write
```

Fai puntare un reverse proxy HTTPS sulla porta 443 all’aiutante su `127.0.0.1:8722`. Nelle impostazioni dei connettori di Claude, aggiungi il tuo URL pubblico (per esempio `https://mcp.example.com/mcp`). In **Request headers**, imposta `Authorization` su `Bearer <your MCP HTTP token>`. Tieni il token del Cloud sul tuo server. [Claude MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

Attiva il connettore in Claude. Prova a chiedere prima per scritto, poi a voce: «Aggiungi ‘Comprare il caffè’ alla mia Inbox di Mindwtr». Se ti viene chiesto, approva l’azione, sincronizza Mindwtr sul telefono e controlla la Inbox. Anthropic documenta l’uso degli strumenti collegati nella modalità vocale da mobile. Questo specifico flusso vocale con Mindwtr non è stato provato dall’inizio alla fine. [Claude Voice](https://support.claude.com/en/articles/11101966-use-voice-mode)

La configurazione di un MCP personalizzato in ChatGPT si fa sul web e dipende dal tuo piano e dai permessi del tuo spazio di lavoro. [ChatGPT MCP](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

---

## Container (Docker / Podman)

L’immagine `ghcr.io/dongdongbh/mindwtr-mcp:1.1.17` usa il numero di versione del pacchetto MCP, indipendente da quello dell’app. Supporta solo i backend API e Cloud e non contiene il modulo nativo SQLite. Non serve un volume per i dati; non montare il database dell’app per computer. Per la rete del container, usa un endpoint Cloud self-hosted raggiungibile.

Il tag `latest` punta all’immagine stabile più recente. Quando ti serve una versione fissa, indica il tag della versione, come negli esempi di questa pagina.

Imposta `MINDWTR_MCP_CLOUD_TOKEN` nell’ambiente che avvia il client MCP, poi configura il client perché avvii questo comando. Se preferisci, sostituisci `docker` con `podman`:

```bash
export MINDWTR_MCP_CLOUD_URL="https://mindwtr.example.com"

docker run --rm -i --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -e MINDWTR_MCP_CLOUD_URL -e MINDWTR_MCP_CLOUD_TOKEN \
  ghcr.io/dongdongbh/mindwtr-mcp:1.1.17
```

Stdio è il trasporto predefinito: tieni `-i`, ometti `-t` e non pubblicare nessuna porta. La lettura è attiva in partenza; aggiungi `--write` dopo l’immagine solo per attivare le modifiche. Usa HTTPS per l’URL del Cloud. Per un endpoint HTTP interno e fidato, aggiungi `--cloud-allow-insecure-http=true`.

### Trasporto HTTP facoltativo

Per i client che si collegano tramite URL, usa la modalità HTTP già descritta, con un token separato per le connessioni in arrivo:

```bash
export MINDWTR_MCP_HTTP_TOKEN="$(openssl rand -hex 32)"

docker run --rm --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges \
  -p 127.0.0.1:8722:8722 \
  -e MINDWTR_MCP_CLOUD_URL -e MINDWTR_MCP_CLOUD_TOKEN \
  -e MINDWTR_MCP_HTTP_TOKEN \
  ghcr.io/dongdongbh/mindwtr-mcp:1.1.17 \
  --http --http-host 0.0.0.0 --http-port 8722
```

Collegati a `http://127.0.0.1:8722/mcp` con `Authorization: Bearer <MINDWTR_MCP_HTTP_TOKEN>`. Il token del Cloud autentica le richieste in uscita verso il backend dei dati; il token HTTP autentica i client MCP in arrivo. Il processo ascolta su tutte le interfacce del container, mentre la porta pubblicata sull’host resta su loopback. Per l’accesso remoto usa un reverse proxy HTTPS.

### ToolHive su Kubernetes

Con un [operatore ToolHive](https://github.com/stacklok/toolhive/blob/main/cmd/thv-operator/README.md) già presente, adatta l’[esempio MCPServer di Mindwtr](https://github.com/dongdongbh/Mindwtr/blob/main/docker/mcp/toolhive.yaml). Usa `transport: stdio`, voci `env` con `name`/`value` e voci `secrets` con `name`/`key`/`targetEnvName`. Fornisci il token del Cloud tramite un Secret di Kubernetes. Mindwtr non ha bisogno di un operatore o di un chart Helm separati.

### Log e risoluzione dei problemi

Questi log richiedono MCP 1.1.17 o successivo. Il server scrive i log su stderr, mai su stdout, perché stdout trasporta il protocollo MCP. In un container li leggi con `docker logs <container>` o `kubectl logs <pod>`. All’avvio il server scrive una riga con la versione, il backend, il trasporto e se le scritture sono attive. Per il Cloud e l’API locale mostra solo l’origine dell’URL (schema, host e porta), mai il token.

Aggiungi `--debug` dopo il nome dell’immagine, o imposta `MINDWTR_MCP_DEBUG=1`, per registrare anche ogni richiesta al Cloud o all’API locale (metodo, percorso, stato HTTP o tipo di errore, durata) e ogni chiamata a uno strumento (nome dello strumento, `ok` o il codice di errore, durata). I log non contengono mai token, testo delle attività o argomenti degli strumenti.

Se gli strumenti non restituiscono attività ma le tue app mostrano dei dati, cerca l’avviso `The Cloud server returned no data for this token`. Ogni token apre un solo account, e il server tiene separati i dati di ogni account. Usa un token dello stesso account con cui si sincronizzano le tue app.

---

## Esecuzione manuale

Di solito non serve eseguirlo a mano (lo fa il client MCP), ma è utile per le prove.

### Da npm

```bash
# Read-only
npx -y mindwtr-mcp --db "/path/to/mindwtr.db"

# With write access
npx -y mindwtr-mcp --db "/path/to/mindwtr.db" --write
```

### Dal codice sorgente (Bun)

```bash
# Read-only
bun run mindwtr:mcp -- --db "/path/to/mindwtr.db"

# With write access
bun run mindwtr:mcp -- --db "/path/to/mindwtr.db" --write
```

### Build ed esecuzione (Node)

```bash
# Build
bun run --filter mindwtr-mcp build

# Run
node apps/mcp-server/dist/cli.js --db "/path/to/mindwtr.db"
```

---

## Migrazione: strumenti rinominati (`mindwtr.*` → `mindwtr_*`)

I nomi degli strumenti ora usano il trattino basso, come `mindwtr_list_tasks`; i vecchi nomi con il punto non sono più documentati.

---

## Strumenti disponibili

Una volta collegato, l’agente IA ha accesso a questi strumenti. In partenza il server è in **sola lettura**; passa `--write` per attivare qualsiasi strumento di scrittura.
L’accesso in scrittura richiede `--write` o, da MCP 1.1.17, `MINDWTR_MCP_WRITE=true`. Non ci sono altri nomi alternativi. Da MCP 1.1.17, `--readonly=false` non attiva la scrittura.

| Strumento               | Operazione           | Richiede `--write` |
| ----------------------- | -------------------- | ------------------ |
| `mindwtr_list_tasks`    | Elenca le attività   | No                 |
| `mindwtr_list_projects` | Elenca i progetti    | No                 |
| `mindwtr_get_project`   | Legge un progetto    | No                 |
| `mindwtr_list_view_sections` | Elenca le sezioni delle viste | No |
| `mindwtr_list_sections` | Elenca le sezioni    | No                 |
| `mindwtr_get_section`   | Legge una sezione    | No                 |
| `mindwtr_list_areas`    | Elenca gli ambiti    | No                 |
| `mindwtr_list_people`   | Elenca le persone    | No                 |
| `mindwtr_get_person`    | Legge una persona    | No                 |
| `mindwtr_get_task`      | Legge un’attività per ID | No             |
| `mindwtr_get_review_summary` | Riepilogo per la revisione settimanale | No |
| `mindwtr_add_task`      | Crea un’attività     | Sì, o `--write=inbox` |
| `mindwtr_update_task`   | Aggiorna un’attività | Sì                 |
| `mindwtr_complete_task` | Segna come completata | Sì                |
| `mindwtr_reopen_task` | Riapre una normale attività (modalità API locale) | Sì |
| `mindwtr_delete_task`   | Elimina un’attività in modo reversibile | Sì |
| `mindwtr_restore_task`  | Ripristina un’attività | Sì               |
| `mindwtr_add_project`   | Crea un progetto     | Sì                 |
| `mindwtr_update_project`| Aggiorna un progetto | Sì                 |
| `mindwtr_delete_project`| Elimina un progetto in modo reversibile | Sì |
| `mindwtr_add_section`   | Crea una sezione     | Sì                 |
| `mindwtr_update_section`| Aggiorna una sezione | Sì                 |
| `mindwtr_delete_section`| Elimina una sezione in modo reversibile | Sì |
| `mindwtr_add_area`      | Crea un ambito       | Sì                 |
| `mindwtr_update_area`   | Aggiorna un ambito   | Sì                 |
| `mindwtr_delete_area`   | Elimina un ambito in modo reversibile | Sì |
| `mindwtr_add_person`    | Crea una persona     | Sì                 |
| `mindwtr_update_person` | Aggiorna una persona | Sì                 |
| `mindwtr_rename_person` | Rinomina una persona | Sì                 |
| `mindwtr_delete_person` | Elimina una persona in modo reversibile | Sì |

### Scritture solo nella Inbox {#inbox-only-writes}

Da MCP 1.1.17, avvia il server con `--write=inbox` o `MINDWTR_MCP_WRITE=inbox` quando un client IA deve solo catturare attività che elaborerai più tardi.

- Il server elenca solo gli strumenti di lettura e `mindwtr_add_task`. Rifiuta ogni altro strumento di scrittura.
- `mindwtr_add_task` accetta `title`, `dueDate`, `startTime`, `reviewAt`, `recurrence`, `contexts`, `tags`, `description`, `priority`, `energyLevel`, `assignedTo`, `timeEstimate`, `attachments`, `taskMode`, `relativeStartOffset`, `checklist`, `textDirection`, `location` e i campi dei promemoria. La modalità API locale accetta anche `idempotencyKey`.
- Il server rifiuta una chiamata con `status`, `projectId`, `sectionId`, `areaId`, `viewSectionIds`, `cancelledAt`, `isFocusedToday` o `quickAdd` e non scrive nulla.
- L’attività riceve sempre lo stato `inbox`.

Funziona allo stesso modo con il database locale, l’API locale e il Cloud. Il token del backend mantiene l’accesso completo in scrittura, quindi tienilo privato. `--readonly` disattiva questa opzione.

### Strumenti di lettura

- **`mindwtr_list_tasks`**: elenca le attività con filtri (stato, progetto, intervallo di date, ricerca, `isFocusedToday` per le scelte di oggi, `view` per la disponibilità GTD).
- **`mindwtr_list_projects`**: elenca tutti i progetti.
- **`mindwtr_get_project`**: legge i dettagli di un progetto preciso, per ID.
- **`mindwtr_list_sections`**: elenca le sezioni dei progetti, facoltativamente filtrate per progetto.
- **`mindwtr_get_section`**: legge i dettagli di una sezione precisa, per ID.
- **`mindwtr_list_areas`**: elenca tutti gli ambiti.
- **`mindwtr_list_people`**: elenca i record delle persone gestite.
- **`mindwtr_get_person`**: legge i dettagli di una persona precisa, per ID.
- **`mindwtr_get_task`**: legge i dettagli di un’attività precisa, per ID.
- **`mindwtr_get_review_summary`**: da MCP 1.1.17, legge un riepilogo per la revisione settimanale: attività completate questa settimana, attività scadute, attività In attesa che non cambiano da più di 14 giorni, progetti attivi senza un prossimo passo né un’attività in attesa, e date di inizio e di scadenza da oggi ai prossimi 6 giorni. `limit` limita gli elementi per lista (da 1 a 1000, in partenza 200).

### Strumenti di scrittura (richiedono `--write`)

Gli strumenti di scrittura funzionano sia con il database locale sia con un backend Cloud self-hosted, con due eccezioni in modalità Cloud: gli strumenti di scrittura delle persone e `mindwtr_restore_task` restituiscono un errore chiaro, perché la Cloud API non ha ancora endpoint per loro. Da MCP 1.1.17, la modalità Cloud non elenca questi strumenti.

mindwtr-mcp permette di mantenere o rinominare un link esistente a una condivisione di rete quando aggiorni un’attività o un progetto. Lascia l’URI esattamente invariato e riusa l’ID dell’allegato, oppure ometti l’ID per far corrispondere l’URI. Il link deve essere ancora attivo su quello stesso elemento. MCP continua a rifiutare nuovi link a condivisioni di rete, URI di condivisioni di rete cambiati e il ripristino di link a condivisioni di rete eliminati.

- **`mindwtr_add_task`**: crea una nuova attività. Supporta il linguaggio naturale con `quickAdd` (per esempio "Buy milk @errands /due:tomorrow"). Si possono allegare link con `attachments`.
- **`mindwtr_update_task`**: aggiorna un’attività esistente, compresi i campi di pianificazione come `dueDate`, `startTime`, `reviewAt` e `isFocusedToday` (si possono svuotare con `null`). `attachments` imposta i link allegati: la lista che passi è l’insieme completo dei link, i link che lasci fuori vengono rimossi, i file allegati non vengono mai toccati, e `null` toglie tutti i link.
- **`mindwtr_complete_task`**: segna un’attività come completata.
- **`mindwtr_reopen_task`**: riapre una normale attività completata o archiviata (API locale e MCP integrato nell’app per computer; le attività ripetute concluse richiedono l’app).
- **`mindwtr_delete_task`**: elimina un’attività in modo reversibile.
- **`mindwtr_restore_task`**: ripristina un’attività eliminata in modo reversibile.
- **`mindwtr_add_project`**: crea un nuovo progetto, con `startDate`, `dueDate` e `reviewAt` facoltativi. Accetta anche link allegati tramite `attachments`.
- **`mindwtr_update_project`**: aggiorna un progetto, con `startDate`, `dueDate` e `reviewAt` facoltativi. I link allegati in `attachments` seguono la stessa regola della lista completa usata per aggiornare un’attività.
- **`mindwtr_delete_project`**: elimina un progetto in modo reversibile.
- **`mindwtr_add_section`**: crea una sezione dentro un progetto.
- **`mindwtr_update_section`**: aggiorna una sezione di un progetto.
- **`mindwtr_delete_section`**: elimina in modo reversibile una sezione di un progetto. Le attività di quella sezione vengono mantenute e il core le sposta fuori da ogni sezione.
- **`mindwtr_add_area`**: crea un nuovo ambito.
- **`mindwtr_update_area`**: aggiorna un ambito.
- **`mindwtr_delete_area`**: elimina un ambito in modo reversibile.
- **`mindwtr_add_person`**: crea una persona gestita, per gli assegnatari e le attività in attesa.
- **`mindwtr_update_person`**: aggiorna i metadati di una persona gestita.
- **`mindwtr_rename_person`**: rinomina una persona gestita e, se vuoi, aggiorna le assegnazioni delle attività che corrispondono esattamente.
- **`mindwtr_delete_person`**: elimina una persona gestita in modo reversibile, senza togliere le assegnazioni delle attività.

Nota sugli schemi:
- Gli strumenti di scrittura delle attività coprono `dueDate`, `startTime` e `reviewAt` (in aggiornamento).
- Gli strumenti di scrittura dei progetti coprono sia `dueDate` sia `reviewAt`.
- Gli strumenti di scrittura delle persone coprono `name`, `note`, `referenceLink` e, alla rinomina, l’aggiornamento facoltativo delle assegnazioni.
- Per gli input canonici esatti, usa [apps/mcp-server/README.md](https://github.com/dongdongbh/Mindwtr/blob/main/apps/mcp-server/README.md).

## Tabella dei permessi

Usa questa tabella per decidere se eseguire il server in sola lettura o con `--write`.

| Strumento               | Dati letti           | Tipo di modifica    | Sola lettura   | Con `--write`  |
| ----------------------- | -------------------- | ------------------- | -------------- | -------------- |
| `mindwtr_list_tasks`    | Righe delle attività (filtrate) | Nessuna  | Permesso       | Permesso       |
| `mindwtr_list_projects` | Righe dei progetti   | Nessuna             | Permesso       | Permesso       |
| `mindwtr_get_project`   | Un progetto per ID   | Nessuna             | Permesso       | Permesso       |
| `mindwtr_list_view_sections` | Definizioni delle sezioni delle viste | Nessuna | Permesso | Permesso |
| `mindwtr_list_sections` | Righe delle sezioni  | Nessuna             | Permesso       | Permesso       |
| `mindwtr_get_section`   | Una sezione per ID   | Nessuna             | Permesso       | Permesso       |
| `mindwtr_list_areas`    | Righe degli ambiti   | Nessuna             | Permesso       | Permesso       |
| `mindwtr_list_people`   | Righe delle persone  | Nessuna             | Permesso       | Permesso       |
| `mindwtr_get_person`    | Una persona per ID   | Nessuna             | Permesso       | Permesso       |
| `mindwtr_get_task`      | Un’attività per ID   | Nessuna             | Permesso       | Permesso       |
| `mindwtr_get_review_summary` | Attività e progetti | Nessuna | Permesso | Permesso |
| `mindwtr_add_task`      | Tabella delle attività | Inserimento       | Negato         | Permesso       |
| `mindwtr_update_task`   | Tabella delle attività | Aggiornamento     | Negato         | Permesso       |
| `mindwtr_complete_task` | Tabella delle attività | Cambio di stato   | Negato         | Permesso       |
| `mindwtr_reopen_task`   | Tabella delle attività (API locale / MCP del computer) | Riapertura | Negato | Permesso |
| `mindwtr_delete_task`   | Tabella delle attività | Eliminazione reversibile | Negato  | Permesso       |
| `mindwtr_restore_task`  | Tabella delle attività | Ripristino di un’eliminazione reversibile | Negato | Permesso |
| `mindwtr_add_project`   | Tabella dei progetti | Inserimento         | Negato         | Permesso       |
| `mindwtr_update_project`| Tabella dei progetti | Aggiornamento       | Negato         | Permesso       |
| `mindwtr_delete_project`| Tabella dei progetti | Eliminazione reversibile | Negato    | Permesso       |
| `mindwtr_add_section`   | Tabella delle sezioni | Inserimento        | Negato         | Permesso       |
| `mindwtr_update_section`| Tabella delle sezioni | Aggiornamento      | Negato         | Permesso       |
| `mindwtr_delete_section`| Tabella delle sezioni | Eliminazione reversibile | Negato   | Permesso       |
| `mindwtr_add_area`      | Tabella degli ambiti | Inserimento         | Negato         | Permesso       |
| `mindwtr_update_area`   | Tabella degli ambiti | Aggiornamento       | Negato         | Permesso       |
| `mindwtr_delete_area`   | Tabella degli ambiti | Eliminazione reversibile | Negato    | Permesso       |
| `mindwtr_add_person`    | Tabella delle persone | Inserimento        | Negato         | Permesso       |
| `mindwtr_update_person` | Tabella delle persone | Aggiornamento      | Negato         | Permesso       |
| `mindwtr_rename_person` | Tabella delle persone/attività | Rinomina e aggiornamento dei riferimenti | Negato | Permesso |
| `mindwtr_delete_person` | Tabella delle persone | Eliminazione reversibile | Negato   | Permesso       |

Indicazioni pratiche:

- Usa in partenza la sola lettura per esplorare e fare resoconti.
- Attiva `--write` solo per i backend che ti fidi a far modificare al client IA: un database locale o il tuo server Cloud.
- Nei flussi con agenti, preferisci una conferma esplicita prima delle operazioni di eliminazione o completamento.

## Esempi d’uso avanzati

### 1) Revisione settimanale guidata

1. `mindwtr_get_review_summary` per il riepilogo settimanale (MCP 1.1.17 e successivi).
2. `mindwtr_list_tasks` con `status: "waiting"` e `status: "someday"`.
3. Riassumi per progetto le voci ferme.
4. Per le voci scelte, chiama `mindwtr_update_task` per impostare `reviewAt`.

### 2) Sessione di smistamento della Inbox

1. `mindwtr_list_tasks` con `status: "inbox"` e `sortBy: "createdAt"`.
2. Classifica ogni attività con `mindwtr_update_task` (`next`, `waiting`, `reference` e così via).
3. In un secondo passaggio, aggiungi i metadati mancanti (progetto, contesti, tag).

### 3) Schema per chiudere molte attività in sicurezza

Per un’automazione che potrebbe fare danni:

1. Esegui la fase di lettura: elenca solo gli ID candidati.
2. Presenta un riepilogo da confermare (numero e titoli).
3. Esegui le scritture (`complete_task` / `delete_task`) solo dopo l’approvazione esplicita dell’utente.
4. Conserva gli ID per tornare indietro con `restore_task`.

### 4) Cattura rapida in linguaggio naturale

Usa `mindwtr_add_task` + `quickAdd`:

```json
{
  "quickAdd": "Follow up with Alex +Hiring @work #ops /due:tomorrow 10am"
}
```

Usalo nei flussi di cattura rapida, dove interpretare dei comandi è più efficiente che impostare a mano ogni campo.

Un’attività aggiunta con una data di inizio e senza `status` va in `next`, come nell’app. Uno stato esplicito, in `status` o come token del tipo `/inbox`, viene mantenuto. Una sola scadenza o data di revisione lascia l’attività in `inbox`.

---

## Riferimento degli strumenti

Tutti gli strumenti restituiscono JSON nel campo `content.text`. Interpreta il JSON per ottenere il contenuto vero e proprio.

## Limiti operativi

Questi limiti sono utili quando colleghi Mindwtr ai flussi con agenti:

- `mindwtr_list_tasks` usa in partenza `limit: 200` e limita `limit` a `500`.
- Nella validazione di creazione e aggiornamento delle attività via MCP, i titoli hanno un massimo di `500` caratteri.
- Gli input di cattura rapida hanno un massimo di `2000` caratteri nella creazione delle attività via MCP, come il limite della cattura rapida nell’API cloud delle attività.
- Il livello SQLite usa un `busy_timeout` di 5 secondi, così un database bloccato fallisce invece di restare in attesa all’infinito.

Se ti servono più di 500 attività, procedi a pagine con `limit` + `offset` invece di aspettarti un’unica risposta senza limiti.

### `mindwtr_list_tasks`

**Campi di input**

- `status`: `inbox | next | waiting | someday | reference | done | archived | all`
- `projectId`: string
- `includeDeleted`: boolean
- `limit`: number
- `offset`: number
- `search`: string
- `dueDateFrom`: data o data e ora ISO (confrontata per giorno di calendario)
- `dueDateTo`: data o data e ora ISO (confrontata per giorno di calendario)
- `isFocusedToday`: boolean
- `view`: `available | deferred | blocked`, la disponibilità GTD. `available` = si può fare adesso (un prossimo passo, o un’attività la cui data di revisione è arrivata, in un progetto attivo, oltre l’eventuale data di inizio, e non in attesa dietro un passo precedente di un progetto sequenziale). `deferred` = la data di inizio è ancora nel futuro. `blocked` = un passo precedente di un progetto sequenziale occupa il posto.
- `sortBy`: `updatedAt | createdAt | dueDate | title | priority`
- `sortOrder`: `asc | desc`

**Esempio**

```json
{
  "status": "next",
  "limit": 20,
  "offset": 0,
  "sortBy": "updatedAt",
  "sortOrder": "desc"
}
```

**Risposta**

```json
{
  "tasks": [
    {
      "id": "task-uuid",
      "title": "Follow up with design",
      "status": "next",
      "updatedAt": "2026-01-25T03:45:57.246Z"
    }
  ]
}
```

### `mindwtr_list_projects`

**Campi di input**

- nessuno

**Risposta**

```json
{
  "projects": [
    {
      "id": "project-uuid",
      "title": "Mindwtr",
      "status": "active"
    }
  ]
}
```

### `mindwtr_get_project`

**Campi di input**

- `id`: string (UUID del progetto)
- `includeDeleted`: boolean (facoltativo)

**Esempio**

```json
{ "id": "project-uuid" }
```

### `mindwtr_list_view_sections`

MCP 1.1.13 non include questo supporto; usa una versione che contenga [la correzione della #1439](https://github.com/dongdongbh/Mindwtr/issues/1439).

Legge gli ID e i nomi delle sezioni usate da Prima o poi, In attesa e Adesso. Disponibile nelle modalità database locale e Cloud, anche in sola lettura; nascosto in modalità API locale. Restituisce solo le definizioni delle sezioni, non tutte le impostazioni. `mindwtr_list_sections` continua a elencare le sezioni dei progetti.

Input facoltativo: `view` (`someday`, `waiting` o `focus`); omettilo per elencare tutte e tre le viste. Le righe seguono l’ordine delle sezioni dell’app.

Gli strumenti di creazione e aggiornamento di attività e progetti accettano `viewSectionIds`, per esempio `{"someday":"section-uuid"}`. Assegna una sezione senza cambiare lo stato. Gli aggiornamenti sostituiscono tutta la mappa: includi le altre assegnazioni che vuoi mantenere. Omettere il campo lo conserva; `{}` o `null` lo svuotano in aggiornamento. La modalità API locale supporta le assegnazioni delle attività, ma rifiuta quelle dei progetti e non può elencare le definizioni delle sezioni delle viste.

```json
{ "view": "someday" }
```

```json
{
  "viewSections": [
    { "view": "someday", "id": "section-uuid", "title": "Ideas", "order": 0 }
  ]
}
```

### `mindwtr_list_sections`

**Campi di input**

- `projectId`: string (facoltativo)
- `includeDeleted`: boolean (facoltativo)

**Risposta**

```json
{
  "sections": [
    {
      "id": "section-uuid",
      "projectId": "project-uuid",
      "title": "Planning"
    }
  ]
}
```

### `mindwtr_get_section`

**Campi di input**

- `id`: string (UUID della sezione)
- `includeDeleted`: boolean (facoltativo)

**Esempio**

```json
{ "id": "section-uuid" }
```

### `mindwtr_list_areas`

**Campi di input**

- nessuno

**Risposta**

```json
{
  "areas": [
    {
      "id": "area-uuid",
      "name": "Work"
    }
  ]
}
```

### `mindwtr_list_people`

**Campi di input**

- `includeDeleted`: boolean (facoltativo)

**Risposta**

```json
{
  "people": [
    {
      "id": "person-uuid",
      "name": "Alex"
    }
  ]
}
```

### `mindwtr_get_person`

**Campi di input**

- `id`: string (UUID della persona)
- `includeDeleted`: boolean (facoltativo)

**Esempio**

```json
{ "id": "person-uuid" }
```

### `mindwtr_get_task`

**Campi di input**

- `id`: string (UUID dell’attività)
- `includeDeleted`: boolean (facoltativo)

**Esempio**

```json
{ "id": "task-uuid" }
```

### `mindwtr_add_task` (scrittura)

**Campi di input**

- `title`: string (obbligatorio se manca `quickAdd`)
- `quickAdd`: string (obbligatorio se manca `title`)
- `status`: `inbox | next | waiting | someday | reference | done | archived`
- `projectId`: string
- `sectionId`: string
- `dueDate`: stringa ISO
- `startTime`: stringa ISO
- `recurrence`: oggetto di ripetizione o stringa RRULE RFC 5545
- `contexts`: string[]
- `tags`: string[]
- `description`: string
- `priority`: `low | medium | high | urgent`
- `energyLevel`: `low | medium | high`
- `assignedTo`: string
- `timeEstimate`: `5min | 10min | 15min | 30min | 1hr | 2hr | 3hr | 4hr | 4hr+`
- Altri campi scrivibili: `areaId`, `reviewAt`, `cancelledAt`, `taskMode`, `relativeStartOffset`, `showFutureRecurrence`, `pushCount`, `checklist`, `textDirection`, `location`, `isFocusedToday`, `timeSpentMinutes`, `suppressMindwtrReminders`, `reminderPolicy` (`inherit | send | skip | start | due`), `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `viewSectionIds`, `attachments`

**Esempio**

```json
{
  "quickAdd": "Send invoice +Acme /due:tomorrow 9am #finance"
}
```

### `mindwtr_update_task` (scrittura)

**Campi di input**

- `id`: string (UUID dell’attività)
- `title`, `status`, `projectId`, `sectionId`, `areaId`, `dueDate`, `startTime`, `cancelledAt`, `contexts`, `tags`, `description`, `priority`, `energyLevel`, `assignedTo`, `timeEstimate`, `reviewAt`, `taskMode`, `relativeStartOffset`, `showFutureRecurrence`, `pushCount`, `checklist`, `textDirection`, `location`, `isFocusedToday`, `timeSpentMinutes`, `suppressMindwtrReminders`, `reminderPolicy` (`inherit | send | skip | start | due`), `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `order`, `boardOrder`, `focusOrder`, `viewSectionIds`, `attachments`
- `recurrence`: oggetto di ripetizione, stringa RRULE RFC 5545, o `null` per toglierla

**Note**

- Usa `null` per svuotare i campi che lo ammettono. Vale per i campi delle attività come `projectId`, `dueDate`, `startTime`, `contexts` e `tags`; per i campi dei progetti come `areaId`, `startDate`, `dueDate`, `reviewAt` e `supportNotes`; per la `description` delle sezioni; per `color` e `icon` degli ambiti; e per `note` e `referenceLink` delle persone.

**Esempio**

```json
{
  "id": "task-uuid",
  "status": "waiting",
  "reviewAt": "2026-01-27T09:00:00.000Z"
}
```

### `mindwtr_complete_task` (scrittura)

**Campi di input**

- `id`: string (UUID dell’attività)

### `mindwtr_reopen_task` (scrittura)

Disponibile nel MCP integrato nell’app per computer e nella modalità API locale autonoma. Input: `id` (obbligatorio), `status` (facoltativo: `inbox`, `next`, `waiting`, `someday`; predefinito `next`) ed `expectedVersion` (facoltativo). Riapre le normali attività completate o archiviate; rifiuta quelle concluse con dati di ripetizione. Un progetto genitore archiviato e le sezioni idonee eliminate dall’archiviazione si riattivano in un’unica operazione, mentre le altre attività concluse restano concluse. Non ripristina il Cestino. I server vecchi falliscono senza ripiegare su PATCH. Vedi le [regole del ciclo di vita nell’API locale](/it/power-users/local-api#safe-writes).

### `mindwtr_delete_task` (scrittura)

**Campi di input**

- `id`: string (UUID dell’attività)

### `mindwtr_restore_task` (scrittura)

**Campi di input**

- `id`: string (UUID dell’attività)

### `mindwtr_add_project` (scrittura)

**Campi di input**

- `title`: string
- `color`: string (facoltativo)
- `colorOverride`: stringa esadecimale `#RRGGBB` o `null` per seguire il colore dell’ambito (facoltativo; modalità SQLite e Cloud)
- `status`: `active | someday | waiting | archived` (facoltativo)
- `areaId`: string o `null`
- `isSequential`: boolean (facoltativo)
- `isFocused`: boolean (facoltativo)
- `startDate`: stringa ISO o `null`
- `dueDate`: stringa ISO o `null`
- `reviewAt`: stringa ISO o `null`
- `supportNotes`: string o `null`
- `viewSectionIds`: `{ "someday": "section-uuid" }`

### `mindwtr_update_project` (scrittura)

**Campi di input**

- `id`: string (UUID del progetto)
- `title`, `color`, `colorOverride`, `status`, `areaId`, `isSequential`, `isFocused`, `startDate`, `dueDate`, `reviewAt`, `supportNotes`, `viewSectionIds`, `attachments`

### `mindwtr_delete_project` (scrittura)

**Campi di input**

- `id`: string (UUID del progetto)

### `mindwtr_add_section` (scrittura)

**Campi di input**

- `projectId`: string
- `title`: string
- `description`: string o `null` (facoltativo)
- `order`: number (facoltativo)
- `isCollapsed`: boolean (facoltativo)

### `mindwtr_update_section` (scrittura)

**Campi di input**

- `id`: string (UUID della sezione)
- `title`, `description`, `order`, `isCollapsed`

### `mindwtr_delete_section` (scrittura)

**Campi di input**

- `id`: string (UUID della sezione)

### `mindwtr_add_area` (scrittura)

**Campi di input**

- `name`: string
- `color`: string (facoltativo)
- `icon`: string (facoltativo)

### `mindwtr_update_area` (scrittura)

**Campi di input**

- `id`: string (UUID dell’ambito)
- `name`, `color`, `icon`

### `mindwtr_delete_area` (scrittura)

**Campi di input**

- `id`: string (UUID dell’ambito)

### `mindwtr_add_person` (scrittura)

**Campi di input**

- `name`: string
- `note`: string o `null` (facoltativo)
- `referenceLink`: string o `null` (facoltativo)

### `mindwtr_update_person` (scrittura)

**Campi di input**

- `id`: string (UUID della persona)
- `name`, `note`, `referenceLink`

### `mindwtr_rename_person` (scrittura)

**Campi di input**

- `id`: string (UUID della persona)
- `name`: string
- `updateTasks`: boolean (facoltativo)

### `mindwtr_delete_person` (scrittura)

**Campi di input**

- `id`: string (UUID della persona)

---

## Note sul formato di uscita

- I risultati degli strumenti sono stringhe JSON, non valori MCP strutturati. Il tuo client deve interpretare `content[0].text`.
- Gli ID di attività e progetti sono UUID del database SQLite locale.
- Le date sono stringhe ISO 8601 (UTC).

---

## Sicurezza e note

- **Concorrenza (modalità SQLite locale):** il server usa la modalità WAL di SQLite e, in caso di blocchi temporanei, ripete la scrittura sui dati attuali. Riprova dal client solo se quei tentativi sono finiti.
- **Logica condivisa:** le operazioni di scrittura usano la libreria condivisa `@mindwtr/core`, per garantire che le regole dell’app siano rispettate.
- **Restare attivo:** in modalità stdio il server resta attivo finché stdin è aperto. In modalità HTTP resta attivo finché il listener è in esecuzione.

## `cancelledAt`

`cancelledAt` è una data e ora ISO facoltativa, con fuso orario, su attività e progetti. Impostarla archivia l’impegno senza segnarlo come completato. Un’attività annullata non ha `completedAt` e non genera la ripetizione successiva. L’annullamento di un progetto conserva i passi completati e annulla le azioni rimaste. Aggiorna tutti i programmi che scrivono i dati prima di usare questo campo con la sincronizzazione. Vedi [Annullare un impegno](/it/use/gtd-workflow#cancelling-a-commitment).

Gli strumenti di aggiunta e aggiornamento di attività e progetti accettano questo campo. Per esempio, chiama `mindwtr_update_task` con l’`id` dell’attività e `cancelledAt`. Per riattivare, indica esplicitamente uno stato attivo. Il solo `cancelledAt: null` toglie il segno dell’esito senza riattivare l’elemento.

## Risoluzione dei problemi

- **"Command not found"**: usa `npx -y mindwtr-mcp` nelle configurazioni dei client MCP, o installa il pacchetto globalmente con `npm install -g mindwtr-mcp`.
- **Problemi di connessione del client**: assicurati di NON usare `bun run` come comando nella configurazione del client MCP, perché può stampare testo in più. Preferisci `npx -y mindwtr-mcp`; per le copie del codice sorgente, esegui `bun` direttamente sul file sorgente o `node` sul file compilato.
