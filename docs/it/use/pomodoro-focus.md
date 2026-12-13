# Timer Pomodoro

Mindwtr comprende un pannello facoltativo con il timer Pomodoro nella vista **Adesso**, su computer e dispositivi mobili. Su computer il timer continua il conto alla rovescia e ti avvisa ovunque tu sia nell’app, così una sessione avviata e poi lasciata lì arriva comunque alla fine.

Per impostazione predefinita questa funzione è **disattivata**, per mantenere Adesso essenziale e senza distrazioni.

---

## Attivare il Pomodoro

### Computer
1. Apri **Impostazioni**.
2. Vai in **GTD**.
3. Attiva **Timer Pomodoro** sotto **Funzionalità**.
4. Apri la vista **Adesso**.

### Dispositivi mobili
1. Apri **Menù → Impostazioni**.
2. Vai in **GTD**.
3. Attiva **Timer Pomodoro** sotto **Funzionalità**.
4. Apri la scheda **Adesso**.

---

## Come funziona

- Se vuoi, scegli un’**attività del timer** tra le candidate attuali di Adesso, oppure lascia **Solo timer**.
- Scegli un’impostazione predefinita: `15/3`, `25/5`, `50/10` oppure una personalizzata facoltativa da **Impostazioni → GTD**
- Avvia la sessione di focus.
- Quando una sessione di focus finisce, Mindwtr passa alla pausa e si ferma, così sei tu a decidere quando ripartire.
- Quando una pausa finisce, torna al focus.

Quando una fase finisce mentre la finestra sul computer è in background, Mindwtr fa lampeggiare la sua voce nella barra delle applicazioni su Windows e sulla maggior parte dei desktop Linux; su macOS l’icona nel Dock rimbalza.

Quando una sessione di focus o una pausa finisce, Mindwtr riproduce un suono e mostra una notifica. Non dipende dai promemoria delle attività. Per lavorare in silenzio, disattiva **Impostazioni → GTD → Timer Pomodoro → Avviso a fine timer**.

Questo interruttore si chiama **Avviso a fine timer**. Su Android, se manca un permesso per i tempi, la spiegazione compare subito sotto, con **Apri impostazioni Android**. È un aiuto per i permessi, non un secondo interruttore per l’avviso. Il suono della notifica segue comunque le impostazioni di suono e notifiche del dispositivo.

Il collegamento a un’attività è facoltativo e disattivato in partenza. Attiva **Impostazioni → GTD → Timer Pomodoro → Collega il timer a un’attività** quando vuoi in Adesso la scelta dell’attività del timer e l’azione **Segna attività come completata**.

Su computer e dispositivi mobili il pannello si può ridurre: la freccia nell’intestazione lo comprime in una riga sottile con il tempo rimasto e la fase; su dispositivo mobile mostra anche **In corso** o **In pausa**. Il timer continua a funzionare. Lo stato compresso viene ricordato su ogni dispositivo, senza sincronizzazione, e all’inizio il pannello è espanso. Su computer, premere il pulsante play di un’attività riapre il pannello.

Comandi:
- **Timer**: avvia/metti in pausa, azzera e cambia fase
- **Aggiornamento dell’attività**: Segna attività come completata, che completa l’attività del timer selezionata

La scelta dell’attività decide a quale attività, se c’è, è collegato il pannello del Pomodoro. I comandi del timer agiscono sul timer. **Segna attività come completata** è disponibile solo quando c’è un’attività del timer collegata, e modifica quell’attività spostandola in Completate e togliendola dalle scelte di oggi.

## Tempo impiegato

Le attività hanno un valore facoltativo **Tempo impiegato** accanto a Tempo stimato nell’editor dell’attività. Il tempo impiegato richiede la v1.1.0 o successiva; le versioni precedenti, come la v1.0.5, non lo hanno.

Il tempo impiegato va attivato ed è spento in partenza: compare solo quando sono attivi sia la funzione **Timer Pomodoro** sia **Collega il timer a un’attività**. Compare nel campo dell’editor e nel simbolo sulla riga dell’attività, su computer e dispositivi mobili, nella finestra dell’ora di completamento su computer e dispositivi mobili, e nel pulsante di avvio rapido su computer. Se le disattivi, non compare nulla che riguardi il tempo (i valori registrati vengono conservati e ricompaiono se le riattivi). Nascondere il campo Tempo stimato nel layout dell’editor nasconde anche il tempo impiegato.

- Il lavoro attivo con un’attività del timer collegata viene registrato quando metti in pausa, completi l’attività, cambi attività, azzeri il timer, cambi l’impostazione o passi a una pausa.
- Il tempo in pausa e le pause non contano. Completare un’attività mette in pausa il suo timer; annullare il completamento mantiene il tempo registrato. Il numero di Pomodori completati aumenta solo quando finisce un intero blocco di focus.
- Il tempo impiegato si mostra in minuti interi. Gli intervalli brevi si sommano per ogni attività tra pause e riavvii: tre intervalli di 20 secondi aggiungono un minuto, senza contare due volte nessun intervallo.
- Puoi anche impostare o correggere il totale a mano nell’editor.
- Le attività con tempo registrato mostrano un piccolo simbolo nelle liste, su computer e dispositivi mobili, e il totale si sincronizza tra i dispositivi come ogni altro campo dell’attività.

Per scelta non esiste un registro delle singole sessioni, una schermata di report o un cronometro libero. Il totale è un solo numero per attività. Per i report esterni, leggi `timeSpentMinutes` tramite l’API Cloud o il server MCP.

## Avviare una sessione da un’attività (computer)

Quando sono attive sia la funzione Pomodoro sia **Collega il timer a un’attività**, passando sopra la riga di un’attività compare un pulsante play:

- Fai clic per collegare quell’attività e avviare subito una sessione di focus, senza cercarla nell’elenco delle attività del timer.
- Il pulsante mostra anche quante sessioni di focus hai completato su quell’attività.

Il pulsante play è disponibile ovunque compaia un’attività. Un’attività collegata resta selezionata anche fuori da Adesso e resta nell’elenco finché non la scolleghi o la elimini.

---

## Adesso e Prossimi passi

La vista **Adesso** non è una copia esatta di tutta la lista Prossimi passi. È un pannello per agire:

- **Scelte di oggi**: le attività che hai segnato esplicitamente per oggi, fino al limite delle scelte di oggi che hai impostato
- **Oggi**: i prossimi passi in scadenza oggi, scaduti o che iniziano oggi
- **Prossimi passi**: i prossimi passi disponibili in questo momento
- **Revisione in scadenza**: elementi in attesa o di scadenzario che richiedono attenzione

Adesso nasconde volutamente le attività con data di inizio futura e quelle successive nei progetti sequenziali. Così la vista resta limitata al lavoro su cui puoi agire ora. Usa **Contesti**, **Progetti** o **Cerca** quando vuoi vedere un elenco più ampio, comprese le attività con inizio futuro.

---

## Quando usarlo

- Usalo quando vuoi un timer leggero senza uscire dal flusso di lavoro di Adesso.
- Tienilo spento se preferisci che Adesso resti solo una lista, senza l’interfaccia del timer.
- Consideralo un aiuto per fare il prossimo passo, non un sistema di pianificazione separato.

## Modi pratici di usarlo

- Usa `15/3` per svuotare la Inbox, per piccoli lavori amministrativi o per sbloccarti.
- Usa `25/5` come ritmo quotidiano predefinito per i normali prossimi passi.
- Usa `50/10` per il lavoro di progetto concentrato, quando l’attività è già abbastanza chiara per cominciare.
- Usa un’impostazione personalizzata se ti serve un ritmo diverso, ma resta semplice.
- Usa **Segna attività come completata** solo quando l’attività del timer collegata è davvero finita; altrimenti metti in pausa o cambia fase e lascia l’attività aperta.

---

## Note

- Il Pomodoro può funzionare come semplice timer, oppure puoi collegarlo a un’attività del timer quando vuoi completare l’attività dal pannello.
- Il pannello va attivato di proposito, così chi preferisce una pagina Adesso pulita può tenerlo nascosto.
- Le impostazioni integrate restano fisse e semplici. Mindwtr aggiunge solo un’impostazione personalizzata facoltativa, così Adesso non diventa una schermata di configurazione del timer.
