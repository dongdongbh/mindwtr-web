# Cloud API

Mindwtr Cloud offre una piccola API con token bearer per la sincronizzazione, l’automazione delle attività e il trasferimento degli allegati. È pensata per le installazioni self-hosted e usa lo stesso spazio dei nomi dei token del backend cloud self-hosted.

![Le due strade verso i dati di Mindwtr: un assistente IA chiama il server MCP, che esegue il pacchetto core condiviso; le app inviano un token bearer al server cloud self-hosted, che serve il documento di sincronizzazione, gli endpoint dei record, gli allegati e un feed del calendario. Solo il controllo di salute non richiede un token.](/assets/diagrams/api-surface.svg)

[Apri il diagramma interattivo](/assets/diagrams/api-surface.html){target="_self"}

## Autenticazione

Invia un token bearer in ogni richiesta `/v1/*`:

```http
Authorization: Bearer <token>
```

In produzione usa `MINDWTR_CLOUD_AUTH_TOKENS` o `MINDWTR_CLOUD_AUTH_TOKENS_FILE`. `MINDWTR_CLOUD_ALLOW_ANY_TOKEN=true` serve solo per automazioni controllate e limita i nuovi spazi dei nomi con `MINDWTR_CLOUD_ANY_TOKEN_MAX_NAMESPACES`.

Più token possono aprire lo stesso account. Scrivi una voce dell’elenco dei token ammessi come `TOKEN@ACCOUNTKEY`, dove `ACCOUNTKEY` è lo sha256 del primo token dell’account. Tutti i token di un account vedono gli stessi dati e hanno accesso completo. Un token che non è nell’elenco riceve `401`. Per la rotazione e la revoca leggi [Installazione del cloud](/it/data-sync/cloud-deployment).

## Salute

```text
GET /health
GET /ready
```

`GET /health` indica, senza autenticazione, se il server è attivo.

`GET /ready` controlla, senza autenticazione, che la cartella dei dati configurata sia integra e scrivibile, con un limite di frequenza per indirizzo IP sulle richieste non autenticate. Restituisce `200` con `{ "ok": true }` quando l’archiviazione è pronta, o `503` con `{ "ok": false }` quando non è disponibile.

## Sincronizzazione dell’istantanea

```text
GET /v1/data
PUT /v1/data
```

`GET /v1/data` restituisce l’istantanea dello spazio dei nomi autenticato. Se lo spazio dei nomi non esiste e la scrittura è permessa, il server crea un’istantanea vuota.

`PUT /v1/data` convalida l’`AppData` caricato, lo unisce allo spazio dei nomi esistente con l’algoritmo di sincronizzazione del core, convalida il risultato dell’unione e lo riscrive. Non è una sovrascrittura forzata. Una risposta riuscita restituisce `{ ok: true, stats, clockSkewWarning }`, dove `stats` ha la stessa forma delle statistiche di unione usate dalla diagnostica della sincronizzazione locale. Il caricamento può arrivare fino a `MINDWTR_CLOUD_MAX_DATA_BODY_BYTES` (predefinito 50 MB); uno più grande riceve `413` con `{ error, limitBytes }`.

## Attività

```text
GET /v1/tasks
POST /v1/tasks
GET /v1/tasks/:id
PATCH /v1/tasks/:id
DELETE /v1/tasks/:id
POST /v1/tasks/:id/complete
POST /v1/tasks/:id/archive
```

Parametri dell’elenco:

| Parametro | Scopo |
| --- | --- |
| `query` | Ricerca di testo, senza distinguere maiuscole e minuscole, nel titolo e nei metadati delle attività. |
| `status` | Uno stato dell’attività: `inbox`, `next`, `waiting`, `someday`, `reference`, `done` o `archived`. |
| `all=1` | Include le attività completate. |
| `deleted=1` | Include le attività eliminate in modo reversibile. |
| `isFocusedToday` | `true`/`1` restituisce le attività con la stella, compresi i prossimi passi con inizio futuro in coda per Adesso; `false`/`0` restituisce le altre. Omettilo per non filtrare. |
| `limit`, `offset` | Dimensione della pagina e posizione di partenza. |

`GET /v1/tasks` ordina le attività trovate per stato (`inbox`, `next`, `waiting`, `someday`, `reference`, `done`, `archived`), poi per scadenza e data di creazione, prima di applicare `limit` e `offset`.

La creazione accetta `title` oppure un `input` di cattura rapida, più `props` facoltativi. La PATCH accetta i campi delle attività supportati dal livello di validazione del cloud e aggiorna i metadati di revisione per la sincronizzazione.

Alla creazione, `props` accetta questi campi dell’attività: `status`, `projectId`, `sectionId`, `areaId`, `description`, `priority`, `dueDate`, `startTime`, `relativeStartOffset`, `reviewAt`, `cancelledAt`, `recurrence`, `showFutureRecurrence`, `contexts`, `tags`, `checklist`, `attachments`, `assignedTo`, `location`, `energyLevel`, `timeEstimate`, `timeSpentMinutes`, `taskMode`, `textDirection`, `isFocusedToday`, `pushCount`, `reminderPolicy`, `repeatReminderMinutes`, `dueReminderLeadMinutes`, `startReminderLeadMinutes`, `suppressMindwtrReminders` e `viewSectionIds`. `title` è un campo di primo livello, non una prop. La PATCH accetta gli stessi campi più `title`, `order`, `orderNum`, `boardOrder` e `focusOrder`. I campi gestiti dal server, come `id`, `createdAt`, `updatedAt`, `completedAt`, `deletedAt` e `rev`, non sono mai scrivibili dal client. Gli elenchi vengono dal flag `cloudWrite` in `packages/core/src/task-sync-schema.ts`, che è quindi il riferimento aggiornato.

`assignedTo` è il nome di una sola persona, come stringa, per esempio `"Alex"`, non un array di ID di persone. Usa `null` o `""` per toglierlo. La creazione e l’aggiornamento delle attività tramite REST rifiutano array, oggetti, numeri e booleani con HTTP 400. La ricerca ignora le assegnazioni malformate non testuali già salvate, senza riscriverle.

`GET /v1/tasks/:id`, `GET /v1/projects/:id`, `GET /v1/sections/:id` e `GET /v1/areas/:id` restituiscono un’intestazione `ETag` forte (attività e progetti dalla 1.2.8, sezioni e ambiti dalla 1.4.0). Per aggiornare la versione che hai letto, invia quel tag in `If-Match` nella `PATCH` corrispondente. Il server controlla il record attuale dentro il suo blocco di scrittura e, se il record è cambiato, anche solo negli allegati, restituisce `412 Precondition Failed` senza scrivere. Rileggi il record e ricostruisci l’aggiornamento prima di riprovare. Senza `If-Match` resta il comportamento incondizionato della PATCH.

Per le automazioni, metti `status` dentro `props` e ometti `dueDate` quando non c’è una scadenza. `attachments` deve essere un array di oggetti allegato, non una stringa con un URL. Per un link allegato, fornisci un ID, `kind: "link"`, un titolo, l’URI e le date di creazione e aggiornamento come nell’esempio sotto. Genera un ID unico per ogni nuovo allegato e mantienilo quando modifichi quel link. Se ti serve solo nelle note dell’attività, puoi anche mettere un URL in `props.description`.

```json
{
  "title": "JIRA-123 - Follow up",
  "props": {
    "status": "next",
    "attachments": [
      {
        "id": "890b7cda-e1ec-43de-a0d1-60b5385b7f8d",
        "kind": "link",
        "title": "JIRA-123",
        "uri": "https://jira.example.com/browse/JIRA-123",
        "createdAt": "2026-09-13T12:00:00.000Z",
        "updatedAt": "2026-09-13T12:00:00.000Z"
      }
    ]
  }
}
```

## Cattura

```text
POST /v1/capture
```

La cattura crea un’attività nella Inbox da una trascrizione, da una registrazione audio o da entrambe. Il corpo può essere multipart form data, JSON o testo semplice, ma solo il multipart form data può contenere audio. Vedi [Webhook di cattura](/it/power-users/capture-webhook) per i campi, le risposte e la configurazione del Pebble Index 01.

```text
POST /v1/capture-tokens
GET /v1/capture-tokens
DELETE /v1/capture-tokens/:id
```

- `POST /v1/capture-tokens` crea un token solo per la cattura per l’account. Il corpo è `{ "label": "Pebble ring" }`, e l’etichetta è facoltativa. Restituisce `201` con `id`, `token`, `label` e `createdAt`. Il token viene mostrato una sola volta.
- `GET /v1/capture-tokens` elenca i token solo per la cattura dell’account, con `id`, `label` e `createdAt`. Nessun segreto.
- `DELETE /v1/capture-tokens/:id` ne revoca uno.

Tutti e tre richiedono il token bearer completo. Un token solo per la cattura è accettato solo su `POST /v1/capture` e viene rifiutato con `403` su ogni altra route.

## Progetti, ambiti e sezioni

```text
GET /v1/projects
POST /v1/projects
GET /v1/projects/:id
PATCH /v1/projects/:id
DELETE /v1/projects/:id

GET /v1/areas
POST /v1/areas
GET /v1/areas/:id
PATCH /v1/areas/:id
DELETE /v1/areas/:id

GET /v1/sections
POST /v1/sections
GET /v1/sections/:id
PATCH /v1/sections/:id
DELETE /v1/sections/:id
```

Tutti gli endpoint di elenco accettano `limit`, `offset` e `deleted=1`. Le sezioni accettano anche `projectId`.

I campi di riferimento devono puntare a record attivi. L’`areaId` di un progetto deve riferirsi a un ambito attivo. Usa `areaId: null` per togliere l’ambito a un progetto; `areaId: ""` non è valido. Il `projectId` di una sezione deve riferirsi a un progetto attivo.

L’eliminazione di ambiti, progetti e sezioni usa tracce di eliminazione e una riparazione lato server, per mantenere l’istantanea valida per la sincronizzazione.

## Ricerca

```text
GET /v1/search?query=<text>
```

La ricerca restituisce attività e progetti attivi in array separati. Supporta i parametri comuni `limit` e `offset`, più cursori indipendenti:

| Parametro | Scopo |
| --- | --- |
| `taskLimit`, `taskOffset` | Pagine dei risultati delle attività. |
| `projectLimit`, `projectOffset` | Pagine dei risultati dei progetti. |

La risposta include `taskTotal`, `projectTotal` e i valori effettivi dei cursori.

## Allegati

```text
GET /v1/attachments/:path
HEAD /v1/attachments/:path
PUT /v1/attachments/:path
DELETE /v1/attachments/:path

POST /v1/attachments/orphans
DELETE /v1/attachments/orphans
```

I percorsi degli allegati vengono risolti dentro lo spazio dei nomi del token autenticato. I caricamenti rispettano il limite di byte configurato e le regole di validazione degli allegati del core.

L’endpoint di pulizia degli orfani cerca nello spazio dei nomi i file non più citati da `data.json`. Salta i file modificati negli ultimi cinque minuti, così un caricamento in corsa con una successiva scrittura dell’istantanea non viene rimosso.

## Feed del calendario

```text
GET /v1/calendar/feed
POST /v1/calendar/feed
DELETE /v1/calendar/feed

GET /v1/calendar/:token.ics
```

I primi tre richiedono il token bearer e servono a leggere, rinnovare e revocare il token del feed dello spazio dei nomi. Restituiscono `{ "feed": { "token", "path", "createdAt" } }`, o `{ "feed": null }` quando non è pubblicato nulla. `POST` restituisce `404` per uno spazio dei nomi che non ha mai sincronizzato dati.

`GET /v1/calendar/:token.ics` non richiede l’intestazione `Authorization` (la credenziale è il token nell’URL) e restituisce `text/calendar` per quello spazio dei nomi. Un token sconosciuto dà `404`.

Il feed contiene un evento per ogni attività programmata (`startTime`) e uno per ogni scadenza (`dueDate`), come mostra la vista Calendario dell’app: sono escluse le attività completate, archiviate, di riferimento, eliminate e quelle di progetti non attivi, e un’attività programmata e in scadenza nello stesso giorno compare una volta sola. Gli eventi contengono un `UID` stabile e solo il titolo dell’attività: niente descrizione, checklist, allegati, tag o metadati del progetto.

## Adattatore MCP

L’aiutante pubblicato `mindwtr-mcp` può usare un endpoint Cloud self-hosted come backend. Configuralo con `--cloud-url` e `--cloud-token` o con le variabili d’ambiente `MINDWTR_MCP_CLOUD_URL` / `MINDWTR_MCP_CLOUD_TOKEN`.

La modalità MCP con backend Cloud legge `/v1/data` e offre strumenti di lettura per attività, progetti, sezioni, ambiti e persone. Con `--write`, manda le modifiche di attività, progetti, sezioni e ambiti attraverso gli endpoint REST per singola risorsa descritti sopra; in partenza resta in sola lettura e non trasforma Mindwtr Cloud in un servizio MCP ospitato.

## `cancelledAt`

`cancelledAt` è una data e ora ISO facoltativa, con fuso orario, su attività e progetti. Impostarla archivia l’impegno senza segnarlo come completato. Un’attività annullata non ha `completedAt` e non genera la ripetizione successiva. L’annullamento di un progetto conserva i passi completati e annulla le azioni rimaste. Aggiorna tutti i programmi che scrivono i dati prima di usare questo campo con la sincronizzazione. Vedi [Annullare un impegno](/it/use/gtd-workflow#cancelling-a-commitment).

Usa `PATCH /v1/tasks/:id` o `PATCH /v1/projects/:id` con `{ "cancelledAt": "2026-09-07T12:00:00.000Z" }`. Uno `status` attivo esplicito toglie l’annullamento e riattiva il record; inviare solo `cancelledAt: null` toglie soltanto il segno dell’esito. La creazione accetta il campo in `props`.

## Integrazioni della comunità

[omarchy-mindwtr](https://github.com/ssalentin/omarchy-mindwtr), creato da ssalentin, è un plugin per la barra di [Omarchy](https://omarchy.org/) mantenuto dalla comunità. Offre un pannello delle attività con navigazione da tastiera, cattura nella Inbox e completamento delle attività attraverso la Cloud REST API.

Richiede Omarchy con Quickshell e un server Mindwtr Cloud self-hosted raggiungibile, con un token bearer. Per installazione, configurazione e supporto vedi il repository del plugin, o partecipa alla [discussione #1308](https://github.com/dongdongbh/Mindwtr/discussions/1308).

## Pagine collegate

- [Server MCP](/it/power-users/mcp)
- [Installazione del cloud](/it/data-sync/cloud-deployment)
- [Algoritmo di sincronizzazione](/it/data-sync/sync-algorithm)
