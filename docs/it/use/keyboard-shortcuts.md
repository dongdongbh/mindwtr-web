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
- In modalità Standard usa `e` per segnare come completata, `x` per selezionare le attività per le azioni in blocco, `S` per aggiungere o togliere l’attività selezionata dalle scelte di oggi, `F2` per rinominarla, `Shift+Enter` per modificarla, `#` per eliminarla e `z` per annullare.
- In modalità Vim usa `e` per modificare, `x` per segnare o togliere il completamento e `dd` per eliminare.
- `yy` copia il titolo dell’attività selezionata; `yi` copia titolo e descrizione come testo semplice. Senza descrizione, `yi` copia solo il titolo. Queste scorciatoie sono disponibili in modalità Vim, fuori dai campi di testo e dalle finestre di dialogo.
- Usa `Ctrl+Z` / `Cmd+Z` per annullare l’ultimo completamento o l’ultima eliminazione di un’attività, con qualsiasi combinazione.
- Usa `s` seguito da una lettera per impostare lo stato dell’attività selezionata, con qualsiasi combinazione: `si` Inbox, `sn` Prossimo passo, `sw` In attesa, `ss` Prima o poi, `sd` Completata, `sa` Archiviata. Un messaggio conferma il cambio, con un pulsante per annullarlo.
- Usa `Insert` per saltare al campo di aggiunta delle attività (nelle viste che non lo hanno apre la cattura rapida).
- Usa `Ctrl+Shift+L` / `Cmd+Shift+L` per bloccare Mindwtr quando il blocco dell’app è attivo (Windows e macOS, dalla v1.3.8). Funziona anche dentro i campi di testo.
- Premi `1`-`9` (fuori da qualsiasi campo di testo) per passare a un ambito secondo l’ordine della barra laterale, e `0` per azzerare il filtro per ambito; funziona ancora anche la combinazione `Shift+A` seguita dal numero. La semplice `a` aggiunge un’attività nel contesto attuale.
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
