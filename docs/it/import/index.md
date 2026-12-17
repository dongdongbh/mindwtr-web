# Importare dati da altre app

Questa guida spiega come portare in Mindwtr le attività di un altro gestore di attività. È pensata per i trasferimenti completi, non per catture veloci una tantum.

## Prima di importare

Un trasferimento è un buon momento per lasciarsi alle spalle il disordine. Se la tua app precedente ha centinaia di attività ferme da tempo, valuta di portare solo i progetti in corso, i prossimi passi attivi e gli elementi di riferimento di cui ti fidi.

Mindwtr può importare le esportazioni complete delle app supportate, ma di solito un trasferimento più piccolo e ragionato si adatta meglio a GTD che copiare ogni vecchia attività in un sistema nuovo.

## Importazioni disponibili

Mindwtr ha importazioni dedicate per un piccolo gruppo di app, il cui formato di esportazione è abbastanza strutturato da poter essere convertito in sicurezza:

- [Importazione da TickTick](/it/import/ticktick) - backup CSV o ZIP di TickTick
- [Importazione da Todoist](/it/import/todoist) - esportazioni CSV o backup ZIP
- [Importazione da DGT GTD](/it/import/dgt-gtd) - esportazioni JSON o backup ZIP
- [Importazione da OmniFocus](/it/import/omnifocus) - esportazioni CSV, JSON o ZIP
- [Importazione da Microsoft To Do](/it/import/microsoft-to-do) per un CSV delle attività della versione classica di Outlook per Windows
- [Importazione da Promemoria di Apple](/it/data-sync/#apple-reminders-import-ios) - importazione solo per iOS dei promemoria non completati di una lista scelta, a mano o in automatico ogni volta che l’app si apre
- [Importazione CSV di Mindwtr](/it/import/mindwtr-csv) - un formato CSV documentato per tutte le app che non hanno un’importazione propria

Apri **Impostazioni → Dati** e scegli l’azione di importazione adatta al tuo file. Le importazioni da file mostrano un’anteprima prima di aggiungere qualsiasi cosa.

Le importazioni dedicate sono la strada migliore quando la tua vecchia app è nell’elenco. Conservano più struttura del testo semplice e gestiscono i dettagli specifici di ogni app, come cartelle, liste, tag, date, checklist e ricorrenze, quando l’esportazione di origine li contiene.

## Fedeltà delle importazioni in breve

Le importazioni precedenti sono state verificate il 9 agosto 2026 sul codice delle importazioni al commit di Mindwtr [e787c2e](https://github.com/dongdongbh/Mindwtr/commit/e787c2e8cbe1ac93330a55d89fe5edc677f0eefe). I file di prova delle importazioni coprono CSV e ZIP di Todoist, CSV e ZIP di TickTick 7.1, JSON e ZIP di DGT con lo schema versione 3, CSV, CSV in UTF-16, JSON e ZIP di OmniFocus, e il CSV di Mindwtr come file singolo e dentro uno ZIP. I formati di esportazione possono cambiare, quindi prima di confermare usa l’anteprima e la guida specifica dell’app.

| Origine | Formato migliore | Che cosa conserva Mindwtr | Che cosa controllare dopo l’importazione |
| --- | --- | --- | --- |
| [TickTick](/it/import/ticktick) | Backup CSV o ZIP | Cartelle come ambiti, liste come progetti, tag, priorità, date, checklist, stato di completamento e ricorrenze supportate | Allegati, dettagli di presentazione, avvisi e corrispondenza tra attività madri e figlie |
| [Todoist](/it/import/todoist) | Backup CSV o ZIP | Progetti, sezioni, attività attive, descrizioni e commenti, priorità, scadenze, etichette e sottoattività come voci di checklist | Ricorrenze, che vengono importate una volta sola con il testo originale; righe saltate o malformate |
| [DGT GTD](/it/import/dgt-gtd) | Backup JSON o ZIP | Cartelle come ambiti, progetti, contesti, tag, checklist, priorità, scadenze, stato di completamento e ricorrenze supportate | Ricorrenze non supportate e voci dell’archivio saltate |
| [OmniFocus](/it/import/omnifocus) | JSON o ZIP di Omni Automation per la massima fedeltà; il CSV è supportato | Cartelle come ambiti, progetti, tag, contesti, note, date, stato di completamento, annidamenti semplici e ricorrenze supportate | Annidamenti profondi, date pianificate e testo della durata, regole di ripetizione conservate parola per parola in una nota, e perdite tipiche del CSV |
| [Microsoft To Do](/it/import/microsoft-to-do) | CSV delle attività della versione classica di Outlook per Windows | Attività in un progetto con il nome del file, note, categorie come tag, priorità, stato e date | Date saltate ed eventuali attività di liste fuori dalla cartella esportata |
| [Promemoria di Apple](/it/data-sync/#apple-reminders-import-ios) | Una lista scelta su iOS | Titoli e note dei promemoria non completati | Date e altri campi, elementi saltati e la scelta facoltativa di eliminare dall’origine |
| [CSV di Mindwtr](/it/import/mindwtr-csv) | Un file CSV, o uno ZIP di file CSV, con i nomi di colonna documentati | Ambiti, progetti, sezioni, stati, contesti, tag, persone assegnate, priorità, energia, date di inizio, scadenza, revisione e completamento, checklist, luogo, ordine manuale e ricorrenze supportate | Regole di ripetizione che Mindwtr non può esprimere, segnalate con la loro riga; date non interpretate; ID doppi; righe saltate perché senza titolo |

## Verificare o tornare indietro

1. Conserva l’esportazione originale e fai un nuovo [backup di Mindwtr](/it/data-sync/backup-restore) prima di importare.
2. Controlla i conteggi e gli avvisi dell’anteprima. Annulla se i totali di progetti o attività non ti tornano.
3. Dopo l’importazione, confronta con l’origine un progetto e qualche attività rappresentativa. Controlla titoli, progetto o stato, date, tag o contesti, note, checklist e ricorrenze.
4. Se la conversione è sbagliata, tocca **Undo import** nel messaggio del risultato, oppure ripristina in seguito lo snapshot da **Impostazioni → Sincronizzazione → Snapshot di ripristino** (su iPhone e iPad con la v1.4.0 o successive, **Impostazioni → Dati → Backup → Snapshot di ripristino**), sistema l’esportazione di origine e riprova. Con alcune importazioni, importare due volte la stessa esportazione può duplicare le attività.

## Altri modi per trasferire

Se la tua app non è nell’elenco, usa una delle strade alternative qui sotto. Sono volutamente più semplici delle importazioni dedicate e servono per le tante app che esportano testo semplice, CSV o JSON.

### Copia e incolla

L’alternativa più rapida è copiare un elenco di attività e incollarlo nella cattura rapida.

Mindwtr usa le righe vuote per decidere tra un’attività sola e un gruppo:

- Se il testo incollato contiene almeno una riga vuota, Mindwtr tiene tutto come un’unica attività e unisce le righe non vuote in un solo titolo.
- Se il testo incollato non ha righe vuote, ogni riga non vuota diventa un’attività separata.

Dalla v1.4.1, la domanda **Creare N attività?** offre anche **Crea come un'unica attività**. Tiene il testo incollato come un’attività sola: la prima riga diventa il titolo, e la sintassi della cattura rapida su quella riga funziona ancora. Le altre righe diventano la descrizione, con i loro a capo. Se il testo contiene `/note:`, quello che sta prima è il titolo, e tutto quello che viene dopo, su ogni riga, diventa la descrizione. Conta anche il testo che hai già scritto, quindi puoi scrivere `Meeting notes /note:` e poi incollare gli appunti.

Computer:

1. Apri la cattura rapida.
2. Incolla più righe nel campo dell’attività.
3. Se Mindwtr riconosce un gruppo, conferma **Crea attività**.

Dispositivi mobili:

1. Apri la cattura rapida.
2. Incolla più righe nel campo dell’attività.
3. Tocca Salva e conferma la creazione in blocco se Mindwtr riconosce un gruppo.

In un gruppo, ogni riga viene interpretata con la sintassi della cattura rapida di Mindwtr, quindi puoi aggiungere i dati nella riga stessa:

```text
Email Bob about Q3 report +Work @computer #followup /due:friday
Book dentist appointment @phone
Outline conference talk +Speaking #ideas /note:Draft the rough structure first
```

Così non si ricostruiscono gerarchie profonde né ricorrenze, ma spesso è il modo più pulito per portare le attività che contano ancora.

### Testo semplice

Se la tua vecchia app può esportare un file `.txt`, usa l’importazione di testo di Mindwtr dall’interfaccia di cattura.

Computer:

1. Apri la cattura rapida.
2. Fai clic su **Importa .txt**.
3. Scegli un file di testo semplice.
4. Conferma la creazione in blocco.

Dispositivi mobili:

1. Apri la cattura rapida.
2. Tocca **Altro**.
3. Tocca **Importa .txt**.
4. Scegli un file di testo semplice.
5. Conferma la creazione in blocco.

Usa un’attività per riga. Aggiungi i comandi della cattura rapida sulla stessa riga quando vuoi che Mindwtr imposti dei dati durante l’importazione:

```text
Pay water bill +Home /due:2026-07-01
Renew passport +Personal @errands #admin
Send slides to Ana +Work /note:Use the final deck from the shared folder
```

Mindwtr usa comandi espliciti della cattura rapida come `/note:` invece di un formato nascosto con note separate da tabulazioni. Così il file di testo resta leggibile prima dell’importazione e usa lo stesso interprete della normale cattura.

### Script da CSV a testo per la cattura rapida

Per le app che esportano in CSV ma non hanno un’importazione dedicata in Mindwtr, trasforma il CSV in un file di testo per la cattura rapida, poi importa quel file `.txt`.

Mindwtr include un piccolo script di aiuto senza dipendenze:

```bash
node scripts/migration/csv-to-quickadd-text.mjs export.csv \
  --output mindwtr-import.txt \
  --title "Title" \
  --project "Project" \
  --tags "Tags" \
  --contexts "Contexts" \
  --due "Due" \
  --note "Note"
```

Lo script scrive una riga di cattura rapida per ogni riga del CSV. Può convertire:

- una colonna del titolo nel titolo dell’attività
- una colonna di progetto o lista in `+Project`
- tag separati da virgole o punti e virgola in `#tag`
- contesti separati da virgole o punti e virgola in `@context`
- una colonna della scadenza in `/due:...`
- una colonna di note in `/note:...`

Se il tuo CSV usa nomi di colonna diversi, passa quei nomi con le opzioni indicate sopra. Per esempio:

```bash
node scripts/migration/csv-to-quickadd-text.mjs tasks.csv \
  --output mindwtr-import.txt \
  --title "Task" \
  --project "List" \
  --tags "Categories" \
  --due "Due Date" \
  --note "Notes"
```

Questo script è un punto di partenza, non un’importazione supportata per un’app specifica. Non conserva attività annidate, allegati, ricorrenze o campi propri di un’app, a meno che tu non lo adatti. L’[importazione CSV di Mindwtr](/it/import/mindwtr-csv) dedicata copre ormai quasi tutto ciò per cui era stato scritto questo script, e conserva sezioni, stati, checklist e ambiti che il testo della cattura rapida non può esprimere: usa lo script solo quando ti serve proprio il suo risultato in formato cattura rapida.

### CLI, API locale e MCP

Chi ha competenze tecniche può scrivere una propria importazione usando gli strumenti di automazione di Mindwtr:

- [API locale](/it/power-users/local-api)
- [Server MCP](/it/power-users/mcp)
- `bun run mindwtr:cli -- --help` da una copia del repository

Usa questa strada quando la tua vecchia app esporta JSON o CSV strutturati e vuoi più controllo di quanto ne dia il testo semplice. Questi strumenti passano dal normale modello di dati di Mindwtr, ma gli script di trasferimento personalizzati sono a cura tua.

### Trasferimento con l’aiuto dell’IA (MCP)

Se usi già un agente IA (Claude Desktop, Claude Code, Codex, Gemini CLI), il [server MCP](/it/power-users/mcp) lo trasforma nell’importazione più flessibile di tutte. Collega l’agente a Mindwtr, dagli i dati della tua vecchia app nella forma in cui esistono (un CSV, un’esportazione JSON o perfino il file grezzo del database SQLite dell’app) e descrivi il trasferimento che vuoi:

```text
Here is my old app's SQLite database. Read its projects and tasks and
recreate them in Mindwtr: lists as projects, keep due dates and notes,
skip completed tasks.
```

L’agente capisce da solo il formato di origine, converte i campi nel modello di dati di Mindwtr e crea ambiti, progetti e attività con gli stessi strumenti usati dalle normali catture. Nessuno script di conversione e nessuna colonna da rinominare: questa strada copre le app che non hanno né un’importazione né un’esportazione pulita.

Tre note pratiche:

- Fai prima un [backup](/it/data-sync/backup-restore). Le scritture tramite MCP passano dal normale modello di dati di Mindwtr, ma su questa strada non c’è un’anteprima dell’importazione né un annullamento con un tocco; si recupera ripristinando uno snapshot.
- Trasferisci prima un piccolo progetto e controlla il risultato, prima di consegnare tutto il database.
- Il contenuto dell’esportazione passa dal modello di IA che usi, quindi verifica che il modo in cui il tuo provider tratta i dati ti vada bene prima di dargli attività private.

## Se la tua app non è nell’elenco

Segui questo ordine:

1. Controlla se la tua app può esportare in un formato che Mindwtr importa già.
2. Esporta un CSV, rinomina le colonne con i nomi del [CSV di Mindwtr](/it/import/mindwtr-csv) e importalo con l’importazione dedicata. È l’alternativa più fedele.
3. Prova il copia e incolla o il testo semplice per le attività attive che ti servono ancora.
4. Usa lo script di aiuto per il CSV se vuoi un testo per la cattura rapida da modificare a mano prima di importarlo.
5. Usa l’API locale, la CLI o MCP se ti serve un trasferimento strutturato su misura.

Se vuoi un’importazione dedicata per un’app specifica, apri una discussione o una issue su GitHub con:

- il nome dell’app
- il formato di esportazione che offre
- un piccolo esempio di esportazione con i dati personali oscurati
- quali campi ti interessa di più conservare

Le importazioni dedicate vengono decise in base a quante persone le chiedono e a quanto chiaramente il formato di origine corrisponde al modello GTD di Mindwtr.
