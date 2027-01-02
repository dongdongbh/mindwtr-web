# Server API locale

Mindwtr include un server REST API locale facoltativo per script e integrazioni. Sul computer gira dentro l’eseguibile dell’app e usa gli stessi percorsi di archiviazione locale dell’app. Il repository include anche un aiutante Bun per lo sviluppo e per gli script avanzati.

---

## Interruttore sul computer

Le versioni per computer possono avviare la REST API locale senza eseguire il codice sorgente:

- Apri **Impostazioni -> Avanzate**.
- Attiva **Abilita server API locale**.
- Tieni la porta predefinita `3456` o scegli un’altra porta di localhost.
- Copia il token bearer generato dalla stessa scheda delle impostazioni.

L’app si collega solo a `127.0.0.1` e richiede `Authorization: Bearer <token>` in ogni richiesta. Le app per dispositivi mobili non offrono una REST API locale.

### Aiutante per lo sviluppo

L’aiutante del repository resta disponibile quando vuoi eseguire l’API fuori dall’app per computer o farla puntare a file precisi.

---

## Avvio rapido

Dall’app per computer:

```text
Settings -> Advanced -> Enable local API server
```

URL predefinito:

```text
http://127.0.0.1:3456
```

Dalla radice del repository, con Bun:

```bash
bun install
MINDWTR_API_TOKEN=replace-with-a-strong-token bun run mindwtr:api -- --port 4317 --host 127.0.0.1
```

### Opzioni

| Opzione         | Predefinito      | Descrizione                 |
| --------------- | ---------------- | --------------------------- |
| `--port <n>`    | `4317`           | Porta del server            |
| `--host <host>` | `127.0.0.1`      | Indirizzo di ascolto        |
| `--data <path>` | Predefinito della piattaforma | Sostituisce la posizione di data.json |
| `--db <path>`   | Predefinito della piattaforma | Sostituisce la posizione di mindwtr.db |
| `--dangerously-disable-auth` | disattivato | Esegue senza alcun token: non sicuro, e non sicuro per i browser nemmeno su loopback |

### Variabili d’ambiente

| Variabile           | Descrizione                                          |
| ------------------- | ---------------------------------------------------- |
| `MINDWTR_DATA`      | Sostituisce la posizione di data.json (se manca `--data`) |
| `MINDWTR_DB_PATH`   | Sostituisce la posizione di mindwtr.db (se manca `--db`)  |
| `MINDWTR_API_TOKEN` | **Obbligatoria.** Il token bearer che l’aiutante chiede in ogni richiesta; senza, l’aiutante non parte, a meno che non si passi `--dangerously-disable-auth` |
| `MINDWTR_API_CORS_ORIGIN` | Facoltativa. Un’unica origine http(s) esatta a cui è permesso chiamare l’API; se non è impostata, non viene inviata nessuna intestazione CORS |

Per impostazione predefinita, l’API trova sia `data.json` sia `mindwtr.db` con i percorsi di piattaforma di Mindwtr (su Linux preferisce la cartella dati XDG).

---

## Autenticazione

Le richieste all’API locale del computer richiedono sempre il token bearer mostrato in **Impostazioni -> Avanzate**:

```
Authorization: Bearer <token>
```

Anche l’aiutante Bun richiede un token: si chiude subito se `MINDWTR_API_TOKEN` non è impostata, a meno che tu non passi esplicitamente `--dangerously-disable-auth` (pensato solo per prove di compatibilità isolate).

---

## Endpoint {#endpoints}

| Metodo   | Endpoint              | Descrizione                   |
| -------- | --------------------- | ----------------------------- |
| `GET`    | `/health`             | Controllo di salute → `{ ok: true }` |
| `GET`    | `/tasks`              | Elenca le attività            |
| `GET`    | `/tasks?status=next`  | Filtra per stato              |
| `GET`    | `/tasks?query=@work`  | Cerca le attività             |
| `GET`    | `/tasks?isFocusedToday=true` | Computer: filtra le attività con la stella, comprese quelle in coda con inizio futuro |
| `GET`    | `/tasks?all=1`        | Include completate/archiviate |
| `GET`    | `/tasks?deleted=1`    | Include quelle eliminate in modo reversibile |
| `POST`   | `/tasks`              | Crea un’attività              |
| `GET`    | `/tasks/:id`          | Legge una sola attività       |
| `PATCH`  | `/tasks/:id`          | Aggiorna un’attività          |
| `DELETE` | `/tasks/:id`          | Elimina un’attività in modo reversibile |
| `POST`   | `/tasks/:id/complete` | Segna come completata         |
| `POST`   | `/tasks/:id/archive`  | Segna come archiviata         |
| `POST`   | `/tasks/:id/restore`  | Ripristina un’attività eliminata in modo reversibile |
| `POST` | `/tasks/:id/reopen` | Computer: riapre una normale attività conclusa |
| `GET`    | `/projects`           | Elenca i progetti             |
| `POST` | `/projects` | Computer: crea un progetto |
| `GET` | `/projects/:id` | Computer: legge un progetto |
| `PATCH` | `/projects/:id` | Computer: aggiorna un progetto |
| `DELETE` | `/projects/:id` | Computer: elimina un progetto in modo reversibile |
| `POST` | `/projects/:id/restore` | Computer: ripristina un progetto |
| `GET`    | `/areas`              | Elenca gli ambiti             |
| `POST` | `/areas` | Computer: trova, crea o ripristina un ambito |
| `GET` | `/areas/:id` | Computer: legge un ambito |
| `PATCH` | `/areas/:id` | Computer: aggiorna un ambito |
| `GET`    | `/v1/areas`           | Nome alternativo per gli ambiti, per compatibilità |
| `GET` | `/sections` | Elenca le sezioni, facoltativamente con `?projectId=`; supportato sul computer |
| `GET` | `/people` | Computer: elenca le persone gestite |
| `POST` | `/sections` | Crea una sezione |
| `GET`    | `/sections/:id`       | Aiutante: legge una sola sezione |
| `PATCH` | `/sections/:id` | Rinomina una sezione sul computer; aggiorna una sezione nell’aiutante |
| `DELETE` | `/sections/:id`       | Aiutante: elimina una sezione |
| `GET`    | `/search?query=...`   | Cerca attività e progetti     |

**Completamento delle ripetizioni sul computer.** L’API del computer riconosce le regole di base `daily`, `weekly`, `monthly` e `yearly`, con la strategia `strict` (calendario fisso) o `fluid` (dopo il completamento). Completare un’attività attiva con una di queste regole restituisce `409` / `recurrence_requires_app` se `relativeStartOffset` non è nullo, se `byDay` o `byMonthDay` non sono vuoti, o se c’è una stringa `rrule` non vuota, compreso `FREQ=DAILY`. L’esaurimento del conteggio non aggira queste limitazioni.

L’API restituisce `409` / `recurrence_requires_app` anche quando non può calcolare in sicurezza le date successive: un conteggio delle ripetizioni o un giorno di riferimento che non è un numero intero, una data che non riesce a leggere, o un’ora locale che il cambio dell’ora legale salta o ripete. Un’attività scaduta con una data di inizio si completa e recupera le occorrenze mancate come nell’app. Il rifiuto lascia invariate l’attività e quelle successive; completa quell’occorrenza nell’app.

Un completamento accettato non crea un’attività successiva quando il conteggio o la data di fine chiudono la serie. Completare un’attività già completata non fa nulla; completare un’attività archiviata è una correzione senza attività successiva. L’archiviazione non crea mai un’attività successiva. Le regole di ripetizione salvate e non riconosciute non generano un’attività successiva.

Le righe segnate **Computer** esistono solo nell’API locale dell’app per computer. Le righe segnate **Aiutante** esistono solo nell’aiutante Bun, che le serve anche con il prefisso `/v1/` (`/v1/sections`).

L’API locale del computer accetta `isFocusedToday=true`/`1` e `isFocusedToday=false`/`0`. Con `true` o `1`, restituisce le attività con la stella, compresi i prossimi passi con inizio futuro in coda per Adesso. Con `false` o `0`, restituisce le attività senza stella, compresi i record più vecchi che non hanno il campo. Ometti il parametro per non filtrare la lista. Gli altri valori restituiscono `400`.

Qui `query` è una ricerca di testo semplice: il valore viene messo in minuscolo e cercato come sottostringa nel titolo, nella descrizione, nello stato, nei tag, nei contesti, negli id di progetto e di ambito e nelle note di supporto dell’attività. Non è il linguaggio degli operatori. `status:`, `context:`, `tag:`, `due:<=7d`, le frasi tra virgolette e la `-negazione` appartengono alla casella di ricerca dell’app, a `--query` della CLI e all’elenco delle attività del server MCP; inviati qui vengono cercati come caratteri letterali e di solito non restituiscono nulla.

### Forma delle risposte

**Attività (parziale)**
```json
{
  "id": "uuid",
  "title": "Task title",
  "status": "inbox",
  "projectId": "uuid",
  "dueDate": "2026-01-25T12:00:00.000Z",
  "tags": ["#work"],
  "contexts": ["@email"],
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Progetto (parziale)**
```json
{
  "id": "uuid",
  "title": "Project name",
  "status": "active",
  "color": "#94a3b8",
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Ambito**
```json
{
  "id": "uuid",
  "name": "Area name",
  "color": "#94a3b8",
  "icon": "briefcase",
  "order": 0,
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z"
}
```

### Corpo per creare un’attività

```json
{
  "input": "Call Alice",
  "title": "Alternative title",
  "props": {
    "status": "next",
    "contexts": ["@phone"],
    "tags": ["#errands"]
  }
}
```

Il computer usa `title` se c’è, altrimenti `input`, e applica i `props` espliciti. L’aiutante Bun in più esegue `parseQuickAdd` su `input`.

### Scritture sicure delle attività sul computer (v1.3.8) {#safe-writes}

L’API integrata nell’app per computer supporta i controlli di scrittura sicura descritti sotto. Anche l’aiutante Bun aggiornato supporta le versioni della lista attività, PATCH/complete/archive condizionali, la creazione sicura in caso di nuovo tentativo e il riconoscimento delle PATCH che non cambiano nulla. Queste garanzie non valgono per la CLI né per la Cloud API.

**Aiutante Bun.** Prendi ogni versione opaca dal server e dallo spazio di lavoro che riceveranno la scrittura; i token del computer e dell’aiutante non sono intercambiabili. L’aiutante usa le stesse forme di risposta, le route protette `/v1/tasks` di creazione/PATCH e `/v2/tasks/:id/complete` o `/archive`, gli stessi codici di conflitto e gli stessi limiti di sette giorni e 10.000 ricevute valide descritti qui. Le sue ricevute sono record SQLite locali separati, esclusi dalla copia JSON e dalla sincronizzazione tra dispositivi. Il controllo di salute autenticato aggiunge `implementation: "bun-helper"`, `apiVersion: 2` e le quattro capacità di scrittura/versione; non dichiara `conditionalTaskListGet` né `referenceLists`. I server più vecchi possono restituire solo `{ "ok": true }`; questo non dimostra il supporto.

**Aggiornamenti condizionali.** La lettura di una singola attività restituisce `{ "task": { ... }, "version": "sha256-..." }` con un’intestazione `ETag` che contiene la versione tra virgolette. Anche le risposte di creazione e PATCH restituiscono una versione. Trattala come opaca: il solo `rev` numerico di un’attività non è il validatore.

Quando aggiorni, invia in `If-Match` la versione che hai effettivamente esaminato:

```bash
curl -s -X PATCH "http://127.0.0.1:3456/v1/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'If-Match: "<version-from-read>"' \
  -d '{"description":"Revised description"}'
```

Se l’attività è cambiata, il server restituisce `412` con `code: "task_version_conflict"` e non applica la modifica. Rileggila e concilia le modifiche prima di tentare un altro aggiornamento. Senza `If-Match` resta il comportamento incondizionato. È accettato un elenco di entity tag separati da virgole; i tag deboli non soddisfano mai il confronto forte. `If-Match: *` verifica solo l’esistenza, quindi non protegge dalle modifiche a un’attività esistente.

`GET /tasks` restituisce anche, accanto, una mappa `versions` indicizzata per ID dell’attività: `{ "tasks": [ ... ], "versions": { "task-id": "sha256-..." } }`. Ogni token coincide con quello della lettura singola della stessa attività; gli oggetti attività non cambiano. Usa il token dell’istantanea della lista che hai esaminato prima di preparare una modifica.

**Completamento e archiviazione condizionali.** Il computer accetta `If-Match` su `POST /tasks/:id/complete` e `/archive`. Una richiesta non aggiornata restituisce `412` / `task_version_conflict` senza cambiare l’attività e senza creare un’attività successiva della ripetizione. Le risposte riuscite includono accanto `version` e un `ETag` forte. Le limitazioni esistenti sulle ripetizioni restano valide.

Per pretendere questa protezione quando non conosci la versione dell’app per computer, usa `POST /v2/tasks/:id/complete` o `/v2/tasks/:id/archive`; queste route richiedono un `If-Match` valido. Le versioni più vecchie dell’app per computer restituiscono `404`. Dopo quella risposta non ripiegare mai sull’azione non protetta. Il nome alternativo esistente `/v1/tasks/:id/complete` non basta: l’app per computer 1.3.8 lo accetta senza controllare `If-Match`.

**Riconoscere le capacità.** Nella prossima versione per computer, `GET /health` autenticato riporta `apiVersion: 2` e `capabilities: { "taskListVersions": true, "conditionalTaskPatch": true, "idempotentTaskCreate": true, "conditionalTaskActions": true, "conditionalTaskListGet": true, "referenceLists": true, "ordinaryTaskReopen": true, "sectionCreate": true, "sectionRename": true, "areaCreate": true }`. Descrive il contratto dell’API del computer, non il numero di versione dell’app. I server più vecchi possono restituire solo `{ "ok": true }`; da quella risposta non dedurre la protezione.

**Creazione sicura in caso di nuovo tentativo.** Fornisci una `Idempotency-Key` quando crei un’attività:

```bash
curl -s -X POST 'http://127.0.0.1:3456/v1/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: capture-2026-11-04-001' \
  -d '{"title":"Call Alice","props":{"status":"next"}}'
```

Usa una chiave nuova per ogni creazione voluta. Se la risposta va persa, riprova con la stessa chiave e lo stesso contenuto JSON. L’ordine dei campi degli oggetti non conta; contano i valori cambiati o l’ordine degli array. Il server restituisce il risultato della creazione originale senza creare un’altra attività. Riusare una chiave con un contenuto diverso restituisce `409` con `code: "idempotency_conflict"`.

Le chiavi devono contenere da 1 a 128 caratteri ASCII visibili. Le ricevute sopravvivono al riavvio dell’applicazione e valgono per lo spazio di lavoro e la credenziale API. Cambiare il token o lo spazio di lavoro apre un ambito diverso. Le ricevute restano valide per sette giorni, con al massimo 10.000 ricevute non scadute per spazio di lavoro; raggiunto quel limite, le nuove creazioni con chiave vengono rifiutate con `409` / `idempotency_capacity` invece di scartare ricevute valide. Dopo la scadenza, un nuovo tentativo può creare una nuova attività. Non è una garanzia illimitata di esecuzione unica.

Le ricevute conservano in locale la risposta della creazione originale. Scadono dopo sette giorni; le righe scadute vengono rimosse durante le successive transazioni riuscite di creazione con chiave. Una ripetizione restituisce la risposta originale anche se nel frattempo l’attività è stata modificata, eliminata o cancellata definitivamente. Non ripristina mai la vecchia attività e non sovrascrive quelle modifiche successive; per vederne lo stato attuale, fai una nuova lettura.

Anche le normali route `/tasks` accettano queste intestazioni. I nomi alternativi `/v1/tasks` per la creazione e `/v1/tasks/:id` per la PATCH permettono ai client di pretendere questa implementazione più recente: le versioni più vecchie dell’app per computer restituiscono `404` invece di ignorare le intestazioni senza dire nulla. Dopo quella risposta non ripiegare su una scrittura non protetta.

**Aggiornamenti che non cambiano nulla.** Una PATCH valida il cui stato finale normalizzato non cambia va a buon fine senza riscrivere l’attività e senza far avanzare `rev`, `revBy` o `updatedAt`. Una normalizzazione che ripara o cambia davvero un campo resta una modifica.

**Liste di attività condizionali.** `GET /tasks` e `/v1/tasks` restituiscono un `ETag` forte che comincia con `task-list-sha256-` e `Cache-Control: private, no-cache`. Invia quel tag tra virgolette in `If-None-Match` con la stessa query. Una risposta senza cambiamenti è un `304` senza corpo; altrimenti il server restituisce la lista completa e un nuovo tag. Sono accettati tag deboli, elenchi di tag e `*`. L’autenticazione resta obbligatoria; intestazioni o filtri non validi restituiscono `400`.

Il tag copre i filtri effettivi e l’intera istantanea restituita, comprese le versioni delle attività. Usa `?all=1&deleted=1` per includere le tracce di eliminazione conservate. Così si risparmia trasferimento, ma l’istantanea viene comunque letta e sottoposta ad hash in O(n): non è un flusso di modifiche incrementale né una paginazione REST. I tag delle collezioni non si possono usare come versioni per scrivere le attività.

**Liste di riferimento.** `GET /sections` restituisce `{ "sections": [ ... ] }`, facoltativamente filtrato con un `projectId` esatto; `GET /people` restituisce `{ "people": [ ... ] }`. Tutti e due escludono i record eliminati a meno che non si passi `deleted=1`, accettano i nomi alternativi `/v1/` e funzionano anche con la scrittura disattivata. I record mantengono i loro campi; questi endpoint non filtrano in base allo stato del progetto genitore.

**Scrittura delle sezioni sul computer (1.4.0 e successive).** Con le modifiche attive, invia `POST /sections` con `{"projectId":"p1","title":"Planning"}` o `PATCH /sections/:id` con `{"title":"Research"}`. Tutti e due restituiscono `{"section": ...}`. I titoli vengono ripuliti dagli spazi e confrontati senza distinguere maiuscole e minuscole all’interno del progetto. Ripetere la creazione restituisce l’ID esistente con `existing: true`. Rinominare con il titolo di un’altra sezione attiva restituisce `409 section_name_conflict` senza spostare attività. Controlla `sectionCreate` e `sectionRename` nella risposta autenticata di `/health`.

**Riaprire le attività.** `POST /tasks/:id/reopen` accetta un corpo facoltativo `{ "status": "next" }`. La destinazione predefinita è `next`; sono supportati anche `inbox`, `waiting` e `someday`. Riapre una normale attività `done` o `archived`, anche annullata, mantenendone identità e contenuto. Toglie dall’attività i segni di completamento, annullamento e archiviazione e azzera la sua posizione nella bacheca, come fa un normale cambio di stato. Non ripristina il Cestino né contenitori mancanti o eliminati.

Se serve, la riapertura riattiva un progetto genitore archiviato e ripristina le sezioni idonee eliminate da quell’archiviazione, in un’unica transazione. Le altre attività concluse restano concluse; le loro registrazioni di archiviazione vengono ritirate. Le sezioni eliminate o cambiate in modo indipendente dopo l’archiviazione non vengono ripristinate. Un’attività conclusa con dati di ripetizione restituisce `409` / `recurrence_requires_app` senza toccare l’attività successiva: questo endpoint non è un modo per annullare una serie ripetuta.

Usa `If-Match`, facoltativo, per proteggerti dalle modifiche contemporanee. In caso di successo restituisce `{ "task": { ... }, "version": "sha256-..." }` e un ETag. Ripetere lo stesso stato attivo richiesto non fa nulla, ma uno stato attivo diverso va in conflitto; per lo smistamento normale usa PATCH. Una versione non aggiornata restituisce comunque `412`, anche se si riprova con lo stesso stato. I server più vecchi restituiscono `404`; non ripiegare mai su PATCH per riaprire.

**Creare ambiti.** `POST /areas` accetta `{ "name": "Work", "props": { "color": "#3b82f6", "icon": "Briefcase" } }`; `props` è facoltativo. In caso di successo restituisce `200` con `{ "area": { ... } }`. I nomi vengono ripuliti dagli spazi e confrontati senza distinguere maiuscole e minuscole. Una corrispondenza attiva viene restituita invariata con `existing: true`, presente solo nella risposta, ignorando colore e icona forniti. Altrimenti una corrispondenza eliminata viene ripristinata con lo stesso ID, oppure viene creato un nuovo ambito.

Il ripristino segue le regole già presenti nell’app: vengono ripristinati solo i figli eliminati dalla stessa eliminazione a cascata del vecchio tipo; i figli eliminati in modo indipendente restano eliminati, e attività e progetti staccati non vengono riassegnati. Le modifiche richieste ai metadati rispettano i colori impostati sui singoli progetti. Tutte le righe interessate vengono salvate insieme.

### Scrittura dei progetti sul computer

L’API integrata nell’app per computer permette di creare, leggere, aggiornare, eliminare in modo reversibile e ripristinare i progetti. Per creare un progetto serve `title`; `areaId`, `color`, `status`, `isSequential` e `order` sono facoltativi. Gli aggiornamenti accettano gli stessi campi modificabili. Le risposte di creazione, lettura, aggiornamento e ripristino contengono il progetto salvato come `{ "project": { ... } }`; l’eliminazione restituisce `{ "ok": true }`.

Le opzioni di creazione vanno dentro `props`, per esempio `{ "title": "Plan the move", "props": { "isSequential": true } }`; i campi della PATCH vanno direttamente nel corpo della richiesta. `sequentialScope` accetta `project` o `section`. Lo `status` del progetto accetta `active`, `someday`, `waiting` o `archived`. Imposta `areaId` su `null` per togliere l’ambito. Archiviare e riattivare un progetto segue le regole dell’app per le attività figlie e le sezioni. Per la PATCH, i progetti mancanti restituiscono `404`, mentre quelli eliminati o cancellati definitivamente restituiscono `409`.

`GET /projects/:id` restituisce anche un progetto salvato ed eliminato in modo reversibile, così uno script può esaminarlo prima di ripristinarlo. `DELETE /projects/:id` elimina in modo reversibile il progetto e le sue sezioni attive, e stacca le attività attive invece di eliminarle o di cambiarne lo stato. `POST /projects/:id/restore` ripristina il progetto e gli eventuali figli eliminati dalla stessa eliminazione a cascata del vecchio tipo, ma non ricollega le attività staccate da un’eliminazione attuale. Ripetere l’eliminazione o il ripristino è sicuro e lascia invariato lo stato attuale. I cambi di ciclo di vita di un progetto cancellato definitivamente restituiscono `409`.

**Creare un progetto sequenziale:**

```bash
curl -s -X POST "http://127.0.0.1:3456/projects" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Plan the move","props":{"isSequential":true}}' | jq .
```

**Rendere parallelo un progetto esistente:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/projects/$PROJECT_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"isSequential":false}' | jq .
```

### Modificare gli ambiti sul computer

`GET /areas/:id` e `PATCH /areas/:id` restituiscono `{ "area": { ... } }`. Tutti e due restituiscono `404` per ambiti sconosciuti o eliminati. Questi endpoint fanno parte dell’API integrata nell’app per computer, non dell’aiutante Bun.

La PATCH accetta un oggetto non vuoto che contenga solo `name`, `color`, `icon` e `order`. `name` deve essere una stringa non vuota e viene ripulita dagli spazi. `color` e `icon` accettano stringhe o `null` per svuotare il campo. `order` deve essere un numero finito; sono ammessi valori frazionari e negativi. Campi sconosciuti, tipi non validi, nomi vuoti e una PATCH vuota restituiscono `400`.

Un nome uguale a quello di un altro ambito attivo, dopo la pulizia degli spazi e il confronto senza maiuscole, restituisce `409` senza cambiare nulla. L’API non unisce mai gli ambiti in modo implicito. Le rinomine e i cambi di colore rispettano il comportamento dell’app sui metadati dei progetti collegati e vengono salvati insieme. Togliere il colore a un ambito riporta anche i progetti collegati al colore predefinito (`#94a3b8`). Impostare `order` aggiorna la posizione numerica di questo ambito; non è un riordino di più ambiti insieme. Creazione ed eliminazione degli ambiti non sono incluse.

```bash
curl -s -X PATCH "http://127.0.0.1:3456/areas/$AREA_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Work","color":"#94a3b8","order":2}' | jq .
```

### Smistare le attività sul computer

Usa `PATCH /tasks/:id` con `status` per spostare un’attività attiva tra `inbox`, `next`, `waiting`, `someday` e `reference`. Per completare, archiviare e ripristinare continua a usare le azioni dedicate `/complete`, `/archive` e `/restore`. La PATCH non accetta gli stati conclusivi.

La PATCH non può riaprire un’attività completata o archiviata (`409`): riaprila prima nell’app. Ripristina con `/restore` un’attività eliminata in modo reversibile prima di smistarla. Le attività cancellate definitivamente non si possono smistare.

Se imposti `relativeStartOffset`, o cambi `dueDate` in un’attività che ha già questo scarto, l’API calcola l’inizio dalla data di scadenza. Se non riesce a leggere quella data di scadenza, per esempio `2026-12-25 09:00` o `soon`, restituisce `409` con un testo in `error` e senza `code`. L’attività resta invariata. Imposta l’inizio nell’app, oppure invia una data di scadenza come `2026-12-25` o `2026-12-25T09:00`. Uno scarto in minuti o in ore richiede una data di scadenza con un orario; se c’è solo la data, l’API svuota lo scarto.

Spostare un’attività su `inbox`, `next`, `waiting` o `someday` dentro un progetto archiviato restituisce `409`. Prima riattiva il progetto con `PATCH /projects/:id` e `{"status":"active"}`, oppure sposta l’attività fuori da quel progetto nella stessa PATCH dell’attività.

**Spostare un’attività dalla Inbox a Prossimi passi:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"status":"next"}' | jq .
```

---

## Esempi

**Elencare i prossimi passi:**

```bash
curl -s 'http://127.0.0.1:3456/tasks?status=next' \
  -H 'Authorization: Bearer <token>' | jq .
```

**Creare con props espliciti:**

```bash
curl -s -X POST 'http://127.0.0.1:3456/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Call Alice","props":{"status":"next","contexts":["@phone"],"tags":["#errands"]}}' | jq .
```

**Completare un’attività:**

```bash
curl -s -X POST "http://127.0.0.1:3456/tasks/$TASK_ID/complete" \
  -H 'Authorization: Bearer <token>' | jq .
```

---

## Strumento CLI

È disponibile anche un’interfaccia a riga di comando più semplice:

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

### Riferimento della CLI

| Comando      | Esempio                                      | Note                                 |
| ------------ | -------------------------------------------- | ------------------------------------ |
| `add`        | `mindwtr:cli -- add "Call mom @phone"`       | Usa l’interpretazione della cattura rapida |
| `list`       | `mindwtr:cli -- list --status next`          | Supporta `--all`, `--deleted`, `--query` |
| `get`        | `mindwtr:cli -- get <taskId>`                | Stampa il JSON completo dell’attività |
| `update`     | `mindwtr:cli -- update <taskId> '{"status":"next"}'` | Applica una modifica JSON    |
| `search`     | `mindwtr:cli -- search "@work due:<=7d"`     | Cerca attività e progetti            |
| `complete`   | `mindwtr:cli -- complete <taskId>`           | Segna l’attività come completata     |
| `archive`    | `mindwtr:cli -- archive <taskId>`            | Segna l’attività come archiviata     |
| `delete`     | `mindwtr:cli -- delete <taskId>`             | Elimina l’attività in modo reversibile |
| `restore`    | `mindwtr:cli -- restore <taskId>`            | Ripristina un’attività eliminata     |
| `projects`   | `mindwtr:cli -- projects`                    | Elenca i progetti attivi             |

---

## Note sulla sicurezza

- Il server è pensato per girare su `127.0.0.1` (localhost). Non esporlo pubblicamente se non conosci i rischi.
- L’accesso all’API del computer richiede il token bearer generato nelle Impostazioni. Tieni riservato quel token.
- Se ti serve l’accesso remoto all’aiutante Bun, imposta `MINDWTR_API_TOKEN` e metti il server dietro un reverse proxy con autenticazione.

---

## Vedi anche

- [Guida per sviluppatori](/it/developers/developer-guide)
- [Cloud API](/it/developers/cloud-api)
