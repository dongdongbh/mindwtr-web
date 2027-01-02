# Link Markdown

Mindwtr supporta link Markdown interni per collegare attività e progetti all’interno delle note.

## Sintassi supportata

Usa gli ID stabili di Mindwtr invece dei semplici titoli:

```md
[[task:task-id|Revisione trimestrale]]
[[project:project-id|Lancio del sito]]
```

- I link `task:` puntano a un’attività tramite il suo ID.
- I link `project:` puntano a un progetto tramite il suo ID.
- Il testo dopo `|` è l’etichetta mostrata nell’editor e nell’anteprima.

Mindwtr trasforma anche questi riferimenti in normali link Markdown quando li mostra:

```md
[Revisione trimestrale](mindwtr://task/task-id)
[Lancio del sito](mindwtr://project/project-id)
```

## Copiare il link o l’ID di un’attività

Su dispositivo mobile apri un’attività esistente da qualsiasi lista, compresa Adesso, e tocca **…** nell’intestazione dei dettagli dell’attività: trovi lì entrambe le azioni di copia. Sono disponibili anche quando guardi un’attività in sola lettura.

Scegli **Copia link Mindwtr** o **Copia ID dell’attività** dal menu dell’attività su computer o dispositivo mobile. La copia è in sola lettura e non salva le modifiche in sospeso nell’editor. Il link che apre l’app ha questo formato:

```text
mindwtr://open?task=task-id
```

Aprilo da un’altra app per trovare proprio quell’attività in Mindwtr, anche quando Mindwtr è chiuso. L’attività deve essere già presente nella libreria attuale. È un riferimento, non un link di condivisione pubblico: non carica nessun contenuto dell’attività e non dà a nessuno l’accesso ai tuoi dati. **Copia ID dell’attività** fornisce l’identificativo semplice per gli script o per una connessione API/MCP già autorizzata. I riferimenti Markdown interni descritti sopra restano un formato a parte.

## Creare i link

Mentre modifichi un campo Markdown supportato, scrivi `[[` e inizia a cercare.

- La ricerca trova i titoli di attività e progetti.
- Su computer compare un riquadro di suggerimenti vicino al cursore, che si sposta sopra il cursore quando manca spazio.
- Su dispositivo mobile gli stessi suggerimenti compaiono in un pannello in basso, sopra la tastiera.
- Gli editor delle attività escludono l’attività che stai modificando, così non colleghi per sbaglio un’attività a se stessa.
- I link inseriti usano sempre il riferimento stabile `[[task:...|label]]` o `[[project:...|label]]`.
- Il codice in linea e i blocchi di codice restano intatti.

## Dove funziona

- Descrizioni delle attività su computer e dispositivi mobili
- Note dei progetti su computer e dispositivi mobili
- Anteprime in sola lettura, dettagli espansi delle attività e visualizzazione con i dettagli attivi in Adesso e nelle liste, su computer
- Anteprima negli editor di attività e progetti su dispositivo mobile

## Che cosa non fa

- I link Markdown servono solo a spostarsi da un elemento all’altro.
- Non creano dipendenze, non completano le attività collegate e non legano tra loro le checklist di attività diverse.

## Come si comportano

- I link ad attività esistenti aprono la vista giusta di Mindwtr ed evidenziano l’attività.
- I link a progetti esistenti aprono la vista Progetti e selezionano il progetto.
- I link esterni supportano sempre `http`, `https`, `mailto`, `tel`, `upnote`, `obsidian`, `message` e `x-devonthink-item`.

## Elementi eliminati

Se l’attività o il progetto collegato è stato eliminato:

- Mindwtr mostra l’etichetta barrata.
- Su computer compare l’azione **Ripristina** quando l’elemento eliminato esiste ancora come traccia di eliminazione nei dati locali.
- Se la traccia non c’è più, il link resta come etichetta di elemento eliminato, non cliccabile.

## Esempio

```md
Preparare le note per il lancio di [[project:project-123|Lancio del sito]]

- [ ] Scrivere il testo introduttivo
- [ ] Rivedere [[task:task-456|checklist della home page]]
```

## Documenti collegati

- [Integrazione con Obsidian](/it/power-users/obsidian)
- [API core](/it/developers/core-api)

## Link a UpNote

Puoi aggiungere il link a una nota di UpNote con **Aggiungi link**, oppure usare un link Markdown esplicito nella descrizione di un’attività o nelle note di un progetto:

```md
[Note della riunione](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr apre il link solo quando fai clic o tocchi. UpNote deve essere installato su quel dispositivo. Se l’apertura non riesce, Mindwtr offre **Copia link**, così puoi continuare a usare l’indirizzo originale. Mindwtr salva il link; la nota e la sua sincronizzazione le gestisce UpNote.

## Scorciatoia su computer

Dalla v1.3.8, passa con il mouse su una riga di attività su computer, oppure porta il focus sulle sue azioni con la tastiera, per far comparire **Copia link Mindwtr**. L’icona a catena copia il link che apre l’app senza aprire né selezionare l’attività. Il menu dell’attività offre comunque sia il link sia l’ID.

## Link a Obsidian

Dalla v1.3.8, le descrizioni delle attività e le note dei progetti supportano anche link espliciti a Obsidian. Obsidian deve essere installato sul dispositivo; fai clic o tocca il link per aprire la nota.

```markdown
[Nota](obsidian://open?vault=Obsidian%20Vault&file=Folder%2FNote)
```

## Link ad Apple Mail e DEVONthink

Dalla v1.4.1, le descrizioni delle attività e le note dei progetti aprono anche i link a un’email in Apple Mail (`message://`) e a un elemento in DEVONthink (`x-devonthink-item://`). Sul dispositivo deve esserci un’app in grado di aprire il link. Se non c’è, Mindwtr offre **Copia link**. Anche **Aggiungi link** accetta questi link.

```markdown
[Email](message://%3CMESSAGE_ID%3E)
[Documento](x-devonthink-item://ITEM_ID)
```
