# Schema del database

Mindwtr tiene di proposito il modello dei dati locale piccolo e adatto alla sincronizzazione. L’app per computer e le app native per iOS e Android usano tutte SQLite come archivio principale, con lo stesso schema di base (come la vecchia app React Native, ferma alla `1.3.x`).

La fonte di riferimento dello schema SQLite sta in:

- `packages/core/src/sqlite-schema.ts`
- `packages/core/src/sqlite-adapter.ts`

Questa pagina è una mappa pratica di quello schema per chi contribuisce.

---

## Tabelle principali

### `tasks`

I record delle attività, con lo stato GTD, i campi di pianificazione, i dati della checklist, gli allegati, l’ordinamento e i metadati di sincronizzazione.

Colonne da notare:

- `status`: corsia GTD (`inbox`, `next`, `waiting`, `someday`, `reference`, `done`, `archived`)
- `projectId`, `sectionId`, `areaId`: relazioni con i genitori
- `dueDate`, `startTime`, `reviewAt`, `completedAt`: campi del flusso di lavoro legati al tempo
- `relativeStartOffset`: regola di anticipo, salvata in JSON, che ricalcola `startTime` a partire da `dueDate`
- `repeatReminderMinutes`: intervallo del promemoria ripetuto alla scadenza, limitato ai valori in minuti previsti
- `location`: luogo fisico, per la ricerca, le attività create dal calendario e gli eventi inviati al calendario
- `checklist`, `attachments`, `tags`, `contexts`, `recurrence`: campi salvati in JSON
- `showFutureRecurrence`: flag booleano salvato come intero; attiva nel Calendario un’anteprima della prossima occorrenza, solo per pianificare
- `deletedAt`, `purgedAt`: campi delle tracce di eliminazione usati dalla sincronizzazione
- `rev`, `revBy`, `updatedAt`: metadati per l’unione e i conflitti

### `projects`

I contenitori dei progetti e i loro metadati di pianificazione.

Colonne da notare:

- `status`: `active`, `someday`, `waiting`, `archived`
- `areaId`: ambito genitore facoltativo
- `orderNum`: ordine del progetto all’interno di un ambito
- `tagIds`, `attachments`: campi salvati in JSON
- `supportNotes`, `reviewAt`: campi di pianificazione e revisione
- `deletedAt`, `rev`, `revBy`, `updatedAt`: metadati di sincronizzazione

### `sections`

Corsie di raggruppamento delle attività, interne a un progetto.

Colonne da notare:

- `projectId`: progetto a cui appartiene
- `orderNum`: ordine della sezione nel progetto
- `isCollapsed`: stato dell’interfaccia salvato
- `deletedAt`, `rev`, `revBy`, `updatedAt`: metadati di sincronizzazione

### `areas`

Gli ambiti GTD di livello superiore.

Colonne da notare:

- `name`, `color`, `icon`
- `orderNum`: ordine manuale
- `deletedAt`, `rev`, `revBy`, `updatedAt`: metadati di sincronizzazione

### `people`

Gli assegnatari gestiti, per il lavoro delegato o legato alle persone.

Colonne da notare:

- `name`: nome mostrato, usato dai suggerimenti dell’assegnatario e dalla ricerca `assigned:`
- `note`, `referenceLink`: note facoltative sulla persona e URL di riferimento
- `deletedAt`, `rev`, `revBy`, `updatedAt`: metadati di sincronizzazione

### `settings`

Archivio JSON a riga singola per le impostazioni dell’app.

- `id = 1`
- `data`: oggetto delle impostazioni serializzato

### `saved_filters`

Definizioni dei filtri salvati usati dalla vista Adesso.

Colonne da notare:

- `name`, `icon`, `view`: metadati di visualizzazione
- `criteria`: criteri del filtro serializzati
- `sortBy`, `sortOrder`, `groupBy`: ordinamento e raggruppamento salvati, facoltativi
- `createdAt`, `updatedAt`, `deletedAt`: date e metadati di eliminazione reversibile

### `calendar_sync`

Tabella di corrispondenza per l’invio delle attività al calendario del dispositivo.

Colonne da notare:

- `task_id`: ID dell’attività in Mindwtr
- `calendar_event_id`, `calendar_id`: identificatori del calendario nativo
- `platform`: spazio dei nomi della piattaforma per la corrispondenza
- `last_synced_at`: data e ora dell’ultimo invio riuscito

### `schema_migrations`

Registra le versioni dello schema applicate, per le migrazioni che aggiungono.

---

## Tabelle per la ricerca nel testo completo

SQLite FTS5 alimenta la ricerca locale su computer e dispositivi mobili.

### `tasks_fts`

Campi delle attività indicizzati per la ricerca:

- `title`
- `description`
- `tags`
- `contexts`
- `location`
- `checklist`
- `assignedTo`

### `projects_fts`

Campi dei progetti indicizzati per la ricerca:

- `title`
- `supportNotes`
- `tagIds`
- `areaTitle`

Le tabelle FTS sono mantenute da trigger in `packages/core/src/sqlite-schema.ts`.

---

## Indici

Lo schema include indici mirati per i percorsi più comuni dell’interfaccia e della sincronizzazione:

- filtri per stato ed eliminazione delle attività
- interrogazioni per data sulle attività (`dueDate`, `startTime`, `reviewAt`, `completedAt`)
- interrogazioni di raggruppamento delle attività (`projectId`, `areaId`, `sectionId`)
- interrogazioni per stato dei progetti e per ordine degli ambiti

Le definizioni attuali degli indici stanno in `SQLITE_INDEX_SCHEMA` dentro `packages/core/src/sqlite-schema.ts`.

---

## Regole di validazione

I trigger di SQLite rifiutano in scrittura i valori enumerati non validi e il JSON malformato.

I controlli attuali comprendono:

- valori di stato validi per attività e progetti
- validità del JSON per tag, contesti, checklist, allegati e ripetizione delle attività
- validità del JSON per gli ID dei tag e gli allegati dei progetti

Così il database su disco resta allineato al modello TypeScript, e una corruzione parziale non può aggirare il livello di archiviazione.

---

## Comportamento con la sincronizzazione

Per le entità principali Mindwtr **non** si affida alle eliminazioni relazionali a cascata. Il modello dei dati usa tracce di eliminazione reversibile, così le eliminazioni si sincronizzano in sicurezza tra i dispositivi.

Vedi anche:

- [Architettura](/it/developers/architecture)
- [Dati e sincronizzazione](/it/data-sync/)
- [Algoritmo di sincronizzazione](/it/data-sync/sync-algorithm)
- `docs/adr/0001-sqlite-constraints.md`

---

## Note per chi contribuisce

- Preferisci modifiche dello schema che aggiungono a riscritture distruttive.
- Quando aggiungi un campo, aggiorna sia lo schema sia la logica di corrispondenza dell’adattatore.
- Se un nuovo campo riguarda la ricerca, aggiorna con attenzione tabelle e trigger FTS.
- Quando cambi vincoli o comportamento delle eliminazioni, controlla prima le conseguenze su sincronizzazione e tracce di eliminazione.
