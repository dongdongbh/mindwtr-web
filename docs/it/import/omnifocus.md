# Importazione da OmniFocus

Mindwtr può importare le esportazioni di OmniFocus, così puoi passare a Mindwtr senza ricostruire a mano il tuo sistema.

## File di origine supportati

- un’esportazione **CSV** di OmniFocus
- un’esportazione **CSV UTF-16** di OmniFocus
- un archivio **ZIP** di Omni Automation / Comandi Rapidi che contiene `OmniFocus.json` e `metadata.json`
- un singolo file **JSON**, quando il tuo comando rapido unisce già in un solo documento i dati delle attività e i metadati

L’importazione è disponibile su computer e dispositivi mobili da **Impostazioni → Dati → Importa da OmniFocus**.

## Formato di origine consigliato

Se ti serve solo un trasferimento di base delle attività, il CSV di OmniFocus funziona ancora.

Se vuoi la massima fedeltà, preferisci al CSV l’esportazione JSON di Omni Automation. Il percorso JSON può conservare regole di ripetizione, metadati delle cartelle e più dettagli della gerarchia di quanti ne esponga il CSV di OmniFocus.

Per l’esportazione con i Comandi Rapidi, il formato migliore è un file ZIP che contiene:

- `OmniFocus.json`
- `metadata.json`

Mindwtr riconosce da solo file CSV, JSON e ZIP dalla stessa azione di importazione.

## Come Mindwtr converte i dati di OmniFocus

Mindwtr converte le esportazioni di OmniFocus nel proprio modello, dando la precedenza a GTD:

- le cartelle di OmniFocus diventano **ambiti di Mindwtr** quando i metadati sono disponibili
- i progetti di OmniFocus diventano **progetti di Mindwtr**
- le azioni singole di OmniFocus restano fuori dai progetti, così puoi elaborarle dopo
- i tag di OmniFocus diventano **tag di Mindwtr**
- i contesti di OmniFocus diventano **contesti di Mindwtr** quando il formato di origine li contiene
- le note di OmniFocus vengono conservate nella descrizione importata
- le date di rinvio di OmniFocus diventano **date di inizio**
- le scadenze e lo stato di completamento supportati vengono conservati
- i contrassegni di OmniFocus diventano un’**indicazione di priorità alta**
- le attività annidate semplici, di un solo livello, possono diventare **voci di checklist**
- le attività annidate più ricche o più profonde vengono appiattite in attività normali, conservando la gerarchia originale nel titolo e nella descrizione
- le regole di ripetizione di Omni Automation vengono convertite in **ricorrenze di Mindwtr** quando sono supportate; una regola che Mindwtr non può rappresentare esattamente viene conservata parola per parola come nota dell’attività, invece di essere trasformata in una regola diversa

Al momento Mindwtr non ha un campo separato per la data pianificata come quello di OmniFocus. Quando OmniFocus contiene una data pianificata o un testo di durata, Mindwtr conserva queste informazioni nella descrizione importata invece di scartarle.

## Dati di OmniFocus supportati

- nomi delle cartelle, quando i metadati sono disponibili
- nomi dei progetti
- titoli delle azioni
- note
- tag
- contesti, quando l’esportazione li contiene
- date di rinvio o di inizio
- scadenze
- stato e data di completamento, quando disponibili
- contrassegno come indicazione di priorità alta
- ricorrenze supportate dalle esportazioni JSON di Omni Automation
- conversione in checklist delle attività annidate semplici

## Passaggi dell’importazione

1. Apri **Importa da OmniFocus**
2. Esporta i tuoi dati da OmniFocus:
   - usa il **CSV** se ti basta l’esportazione integrata
   - usa il **JSON di Omni Automation / Comandi Rapidi** se vuoi ricorrenze, cartelle e una gerarchia più fedele
3. Se il tuo comando rapido produce `OmniFocus.json` e `metadata.json` separati, metti entrambi i file in un solo archivio ZIP
4. Scegli il file CSV, JSON o ZIP in Mindwtr
5. Controlla il riepilogo dell’anteprima
6. Conferma l’importazione

Mindwtr salva uno snapshot di ripristino prima dell’importazione, così puoi tornare indietro se serve.

## Limiti attuali

- I database nativi `.ofocus` di OmniFocus non vengono importati direttamente
- Le esportazioni HTML e di testo semplice non vengono importate
- Le esportazioni CSV perdono più informazioni rispetto all’esportazione JSON di Omni Automation, soprattutto per ricorrenze e annidamenti
- Date pianificate e durate vengono conservate come testo nella descrizione invece di essere convertite in campi appositi
- Le attività annidate con date, note, tag o ricorrenze proprie vengono appiattite invece di diventare voci di checklist
- Se importi solo `OmniFocus.json` senza i metadati corrispondenti, alcuni metadati di tag, cartelle o progetti potrebbero mancare

## Suggerimenti

- Parti da un’esportazione di OmniFocus più piccola se vuoi verificare prima la conversione
- Se usi l’esportazione con i Comandi Rapidi, tieni insieme `OmniFocus.json` e `metadata.json` in un solo ZIP per l’importazione più pulita
- Se hai sia azioni di progetto sia azioni singole nella Inbox, Mindwtr mantiene questa divisione
- Se ti interessano le ricorrenze, preferisci il percorso JSON / ZIP di Omni Automation al CSV
- Rivedi le attività importate con priorità alta se usavi molto i contrassegni di OmniFocus
- Conserva lo snapshot di ripristino finché non hai verificato che l’importazione sia giusta
