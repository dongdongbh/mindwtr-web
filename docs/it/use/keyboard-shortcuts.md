# Scorciatoie da tastiera su computer

Mindwtr per computer si può usare soprattutto da tastiera, con le combinazioni predefinite Standard (stile Gmail/Todoist), Vim ed Emacs. Premi `?` nell’app per aprire l’aiuto con le scorciatoie della combinazione che stai usando.

## Per cominciare

- Nella versione di sviluppo, usa `Alt+←` per tornare indietro e `Alt+→` per andare avanti nella finestra attiva di Mindwtr. I pulsanti Indietro e Avanti del mouse seguono la stessa cronologia.
- Usa **Copia titolo** nel menu **Altre opzioni** di un’attività, oppure premi `Ctrl+C` / `Cmd+C` con un’attività evidenziata. Quando sono selezionate più attività, la scorciatoia copia i loro titoli, uno per riga. Un messaggio conferma la copia; copiare un testo selezionato o il testo in un editor funziona come sempre.
- Scegli la combinazione in **Impostazioni -> Avanzate -> Tastiera e finestra -> Scorciatoie da tastiera**.
- Premi `?` nell’app per aprire la scheda delle scorciatoie della combinazione che stai usando. La scheda finisce con una tabella della sintassi della cattura rapida che elenca ogni comando (`/start:`, `/note:`, `@context`, `+Project`, …).
- Usa `/` per cercare.
- Usa `gi` per la Inbox, `gn` per Prossimi passi e `gf` per Adesso (modalità Standard e Vim).
- Usa `a` per aggiungere un’attività quando Mindwtr è in primo piano. Dipende dal contesto: dentro un progetto la finestra di aggiunta si apre con quel progetto già impostato, e le viste con un campo di aggiunta proprio portano il cursore lì.
- Usa `j` e `k` per spostare la selezione, e `Enter` per aprire l’attività selezionata.
- In Progetti, usa → dalla barra laterale principale per entrare nell’elenco dei progetti, ↑/↓ per scegliere un progetto e di nuovo → per entrare nelle sue attività. In modalità Vim usa `l`, `j`/`k` e `l`. Usa ← o `h` per tornare dalle attività all’elenco dei progetti, e di nuovo per tornare alla barra laterale principale. Anche Tab raggiunge le righe dei progetti, pure nelle finestre strette.
- In modalità Standard usa `e` per segnare come completata, `x` per selezionare le attività per le azioni in blocco, `F2` per rinominarla, `Shift+Enter` per modificarla, `#` per eliminarla e `z` per annullare.
- In tutte le modalità usa `S` (Shift+S) per aggiungere l’attività selezionata alle scelte di oggi o per toglierla.
- In modalità Vim usa `e` per modificare, `x` per segnare o togliere il completamento e `dd` per eliminare.
- `yy` copia il titolo dell’attività selezionata; `yi` copia titolo e descrizione come testo semplice. Senza descrizione, `yi` copia solo il titolo. Queste scorciatoie sono disponibili in modalità Vim, fuori dai campi di testo e dalle finestre di dialogo.
- Usa `Ctrl+Z` / `Cmd+Z` per annullare l’ultimo completamento o l’ultima eliminazione di un’attività, con qualsiasi combinazione.
- Usa `Ctrl+Shift+Z` / `Cmd+Shift+Z` per ripetere quello che hai appena annullato, con qualsiasi combinazione. In modalità Vim, anche `u` annulla e `Ctrl+R` ripete. Se l’attività è cambiata dopo l’annullamento, la ripetizione la lascia com’è e te lo dice.
- Usa `Shift+↑` / `Shift+↓` per estendere la selezione e `Ctrl+A` / `Cmd+A` per selezionare tutte le attività della lista, con qualsiasi combinazione. `Esc` toglie la selezione. In modalità Vim, `V` avvia una selezione di righe che `j`, `k`, `gg` e `G` estendono. Con attività selezionate, segnare come completata, eliminare e i tasti `s` agiscono su tutte, con la possibilità di annullare, e `.` passa alla barra della selezione. `Shift+J` / `Shift+K` (o `Alt+↑` / `Alt+↓`) spostano insieme le attività selezionate.
- Usa `Shift+K` / `Shift+J` (Standard e Vim) o `Alt+↑` / `Alt+↓` (qualsiasi combinazione; `Option` su Mac, dove funzionano anche `Ctrl+Cmd+↑` / `Ctrl+Cmd+↓`) per spostare in su o in giù l’attività selezionata. Funziona in un progetto ordinato per Predefinito, nelle Scelte di oggi, in una colonna della vista Kanban e nella lista dei progetti. Alla fine di una sezione del progetto, l’attività passa nella sezione successiva. Tieni premuto il tasto per continuare a spostarla, e premi `Ctrl+Z` / `Cmd+Z` per rimetterla al suo posto. In una lista ordinata non si sposta nulla, e un messaggio lo dice.
- Premi `o` per aggiungere un’attività sotto quella selezionata e `O` per aggiungerne una sopra (Standard e Vim). In modalità Emacs premi `Ctrl+O`. In un progetto ordinato per Predefinito si apre sul posto un campo per il titolo, nella stessa sezione, che accetta la sintassi della cattura rapida. `Enter` salva e apre il campo successivo sotto, e `Esc` chiude il campo. Altrove, i tasti aprono la cattura rapida con il progetto e la sezione dell’attività già compilati.
- Usa `s` seguito da una lettera per impostare lo stato dell’attività selezionata, con qualsiasi combinazione: `si` Inbox, `sn` Prossimo passo, `sw` In attesa, `ss` Prima o poi, `sd` Completata, `sa` Archiviata. Un messaggio conferma il cambio, con un pulsante per annullarlo.
- Usa `Insert` per saltare al campo di aggiunta delle attività (nelle viste che non lo hanno apre la cattura rapida).
- Usa `Ctrl+Shift+L` / `Cmd+Shift+L` per bloccare Mindwtr quando il blocco dell’app è attivo (Windows e macOS, dalla v1.3.8). Funziona anche dentro i campi di testo.
- Premi `1`-`9` (fuori da qualsiasi campo di testo) per passare a un ambito secondo l’ordine della barra laterale, e `0` per azzerare il filtro per ambito; funziona ancora anche la combinazione `Shift+A` seguita dal numero. La semplice `a` aggiunge un’attività nel contesto attuale.
- Usa `Ctrl+F` / `Cmd+F`, con qualsiasi combinazione, per portare il cursore nella casella del filtro della vista attuale. In Adesso apre prima il pannello dei filtri. `Esc` torna alla lista.
- Usa `gP` (Standard e Vim) o `Alt+Shift+P` (Emacs) per aprire il progetto dell’attività selezionata. Lì l’attività risulta selezionata ed evidenziata.
- Usa `g1`-`g9` (Standard e Vim) o `Alt+1`-`Alt+9` (Emacs) per aprire le ricerche salvate nell’ordine della barra laterale. Le sole cifre continuano a cambiare ambito.
- Usa `Ctrl+Shift+N` / `Cmd+Shift+N`, con qualsiasi combinazione, per iniziare un nuovo progetto.
- Comprimi la sezione o il gruppo che contiene l’attività selezionata. In modalità Vim, `za` la comprime o la espande, `zo` e `zc` la aprono e la chiudono, e `zR` e `zM` aprono e chiudono tutte le sezioni. Nelle modalità Standard ed Emacs, `[` e `]` la chiudono e la aprono, e `{` e `}` chiudono e aprono tutte. La compressione funziona sulle sezioni dei progetti e sui gruppi in Adesso, Prima o poi e Prossimi passi.
- Il menu dell’attività (`.`) contiene anche Tag… (`g`), Tempo stimato… (`i`), Ricorrenza… (`y`), Promemoria… (`b`), Descrizione… (`h`), Crea progetto da attività (`j`) e Data di completamento… (`l`). Le voci dell’editor aprono l’editor dell’attività su quel campo. Data di completamento… imposta quando è stata fatta un’attività aperta, o cambia l’orario di completamento di un’attività completata.
- Usa `Ctrl+Alt+S` per avviare una sincronizzazione manuale su computer.
- Nel menu contestuale (clic destro / Shift+F10): ↑/↓ si spostano tra le voci, → apre un sottomenu e ← torna indietro, Enter attiva la voce, e dentro un sottomenu Enter salva il valore e chiude il menu; Esc chiude il menu e riporta il focus all’attività.

Le scorciatoie vengono ignorate mentre scrivi in un campo modificabile, quando entrerebbero in conflitto con l’inserimento del testo.

La guida per computer resta il riferimento principale per le tabelle delle scorciatoie aggiornate, la personalizzazione della cattura rapida, le note sul comportamento della tastiera e i casi particolari.

## Cattura rapida globale

Cambia o disattiva la scorciatoia globale della cattura rapida in **Impostazioni -> Generali -> Tastiera e input**. Le scorciatoie globali dipendono dai permessi della piattaforma e dal tipo di pacchetto.

La scorciatoia globale della cattura rapida è diversa dalla scorciatoia `a`, che funziona dentro l’app. La scorciatoia globale funziona anche dalle altre app; `a` funziona solo quando Mindwtr è in primo piano e non stai scrivendo in un campo di testo.

## Vedi anche

- [Guida per computer](/it/use/desktop)
- [Primi passi](/it/start/getting-started)
