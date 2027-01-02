# Guida per computer

L’app di Mindwtr per computer è costruita con [Tauri v2](https://tauri.app/) e offre un’esperienza leggera e veloce su Windows, macOS e Linux.

## Panoramica

L’app per computer ha una barra laterale di navigazione con tutte le viste GTD e un’area principale per i contenuti.

Nelle finestre larghe, Progetti e Contesti hanno un pannello di navigazione separato accanto alla barra laterale principale, così i loro elenchi possono usare tutta l’altezza disponibile. Comprimi il pannello quando vuoi più spazio per le attività, e riaprilo per cambiare progetto o contesto. Le finestre strette usano una navigazione compatta.

---

## Come si interagisce

- Su macOS, apri **Mindwtr → Impostazioni…** o premi **⌘,** mentre Mindwtr è attivo.
- Usa **Copia… → Copia titolo** nel menu **Altre opzioni** di un’attività, oppure premi `Ctrl+C` / `Cmd+C` con un’attività evidenziata. Quando sono selezionate più attività, la scorciatoia copia i loro titoli, uno per riga. Un messaggio conferma la copia; copiare un testo selezionato o il testo in un editor funziona come sempre.
- Scegli **Copia… → Copia descrizione** per copiare solo la descrizione dell’attività, compresi il Markdown e gli a capo.
- Scegli **Copia… → Copia dettagli attività** nello stesso sottomenu per copiare come testo semplice titolo, progetto, date di inizio e di scadenza, descrizione e checklist. I campi vuoti vengono omessi e sono inclusi i segni di completamento della checklist.
- **Un clic** apre o chiude i dettagli dell’attività.
- `Ctrl+click` (Windows/Linux) o `Cmd+click` (macOS) sul titolo di un’attività o su uno spazio vuoto della riga la seleziona o la deseleziona, senza dover premere prima **Seleziona**. Dopo aver selezionato un’attività, `Shift+click` seleziona l’intervallo fino a un’altra attività. I clic semplici continuano ad aprire e chiudere i dettagli.
- **Doppio clic** su un’attività apre la modifica completa. Per rinominare solo il titolo sul posto, scegli **Rinomina attività** dal menu `⋯` dell’attività (Invio salva, Esc annulla).
- **Fai clic fuori** da un editor di attività aperto per chiuderlo, se non hai cambiato nulla; dopo aver modificato un campo, per chiudere servono Salva, Annulla o Esc.
- **Il clic destro** apre i menu contestuali (progetti, attività).
- **Prima di tutto la tastiera**: le scorciatoie globali e le modalità Vim/Emacs sono pensate per lavorare al computer.

Se continui a spostare in avanti la scadenza di un’attività, la sua riga mostra accanto alla scadenza un piccolo simbolo a clessidra con il numero di rinvii (dopo il terzo). Il simbolo è un invito a pensare che l’attività forse va elaborata di nuovo, delegata o lasciata perdere, invece di rimandarla ancora.

Quasi tutte le liste di attività hanno la stessa riga di comandi per selezionare, filtrare, ordinare, raggruppare e mostrare i dettagli. La densità delle liste (Comoda, Compatta o Condensata) si imposta in **Impostazioni → Generali → Densità**, oppure si cambia a rotazione con `Ctrl+Shift+C` / `Cmd+Shift+C`. Usa **Raggruppa** per organizzare Inbox, Prossimi passi, In attesa, Prima o poi, Riferimenti, Completate, Archiviate e le altre viste a lista in base a dati come contesto, ambito, progetto o tag. Completate e Archiviate aggiungono un raggruppamento per **Data di completamento**: Oggi, Ieri, Ultimi 7 giorni, poi un’intestazione per ogni mese per tutto ciò che è più vecchio (gennaio 2026, dicembre 2025, …) e Non completate. Usa i giorni del tuo calendario locale, così ogni lista si legge come un registro di ciò che hai finito e quando. I gruppi vuoti sono nascosti, il gruppo di ciò che non rientra altrove (Nessun progetto, Nessun contesto, Generale e così via) viene per ultimo, e ogni intestazione di gruppo si può comprimere: ogni lista ricorda su quel dispositivo quali gruppi sono compressi, per ogni modo di raggruppare.

**Adesso**, **Inbox**, **Prossimi passi**, **In attesa** e **Prima o poi** ricordano ciascuna la propria scelta di **Raggruppa**, così raggruppare Adesso per progetto lascia la Inbox com’era. Al primo avvio dopo l’aggiornamento, il raggruppamento che queste liste avevano in comune passa a tutte e cinque; da lì in poi sono indipendenti.

Trascina un’attività su **Inbox**, **Prima o poi**, **In attesa**, **Riferimenti** o **Cronologia** nella barra laterale per cambiarne lo stato; rilasciarla su **Cronologia** la segna come completata, e il messaggio offre **Annulla**. Trascina l’attività sull’intestazione di un gruppo compresso della barra laterale, come **Altro**, per aprire quel gruppo mentre trascini. Il **Cestino** non accetta rilasci. Rilascia l’attività su **Calendario**, o fermati sopra Calendario mentre trascini, per aprire la giornata di oggi con l’attività ancora in mano. La vista Programma passa a Settimana, così puoi rilasciarla su un giorno e un orario.

Passando un attimo con il mouse su Data di inizio, Scadenza, Data di revisione, Sposta in, Contesti, Priorità o Copia nel menu di un’attività si apre il relativo pannello. Clic e navigazione da tastiera funzionano comunque, e i tasti a una lettera attivano le voci del menu e del sottomenu Copia (sottolineate quando li apri o li percorri con la tastiera). Aprire una data mostra il suo calendario dentro il pannello; per cambiare data e ora serve comunque **Salva**. Passare con il mouse non applica modifiche e non sostituisce una bozza modificata.

## Riferimenti

Riferimenti serve per le note e il materiale che vuoi conservare. Le sue righe e il suo editor mettono in evidenza titolo, descrizione, progetto o ambito, persone, tag, allegati e link. I comandi di pianificazione e completamento delle attività restano in disparte. Usa **Stato** nell’editor per passare da Riferimento a uno stato di attività e viceversa. Puoi aggiungere voci di checklist anche quando il riferimento non ha ancora una checklist. I riferimenti non hanno la stella delle scelte di oggi. La lista di un riferimento ha le caselle: spunta una voce per registrarla, per esempio un film che hai visto. Spuntare tutte le voci lascia l’elemento in Riferimenti; non viene mai segnato come completato e non entra mai in Adesso. Le spunte restano se trasformi il riferimento in un’azione.

La ricerca in Riferimenti trova ogni termine separato da spazi in qualsiasi punto del titolo o della descrizione, senza contare le maiuscole. Per esempio, `ke 1 2` trova `key1 key2 key3`. I termini sono testo letterale; questo campo non interpreta la sintassi della cattura rapida né quella della ricerca avanzata.

Attiva **Includi progetti archiviati** nei filtri di Riferimenti per trovare il materiale dei progetti completati o archiviati. In partenza è spento e vale solo per questa vista su questo dispositivo; il materiale eliminato resta escluso.

## Modalità concentrazione

Scegli **Seleziona** in Adesso per organizzare più attività senza lasciare la vista. I comandi per le azioni in blocco compaiono solo durante la selezione. **Seleziona tutto** comprende le attività delle sezioni e dei gruppi espansi che corrispondono ai tuoi filtri, comprese le righe fuori dalla parte visibile. Le sezioni compresse e le schede dei progetti da rivedere sono escluse. Durante la selezione non si può riordinare.

Usa la modalità concentrazione per nascondere la barra laterale e tenere la lista al centro (larghezza massima 800 px).

- Attivala o disattivala con **Ctrl+\\** (Windows/Linux) o **Cmd+\\** (macOS)
- Ottima per il lavoro concentrato o per le revisioni

### Area di notifica (tray)

Mindwtr resta attivo in background per gestire la sincronizzazione automatica.

- Su macOS l’icona nella barra dei menu è monocromatica e segue da sola l’aspetto del sistema.
- **Chiudere la finestra** riduce l’app nell’area di notifica invece di chiuderla.
- **Fai clic sull’icona nella tray** per mostrare o nascondere la finestra.
- **Passa sopra l’icona nella tray** per vedere il numero delle scelte di oggi e tutti i titoli delle attività che ci stanno, sui sistemi supportati.
- **Fai clic destro sull’icona nella tray** per chiudere del tutto l’applicazione.
- **L’avvio all’accesso** apre la finestra nascosta nella tray, purché l’icona nella tray sia attiva; se apri l’app tu, la finestra si mostra sempre. Le versioni del Microsoft Store mostrano la finestra anche all’avvio all’accesso, perché il loro avvio automatico non può passare il segnale di avvio nella tray.

### Widget per macOS

Su macOS 14 e successivi, l’app per computer ha un proprio widget.

- **Aggiungilo dalla galleria dei widget**: fai clic sulla data nella barra dei menu, poi su **Modifica widget**, e scegli **Mindwtr** in formato piccolo, medio o grande. Mostra le scelte di oggi e si aggiorna quando quella lista cambia.
- **Fai clic sulla lista delle attività** per aprire l’app per computer. Il widget ha anche un pulsante **Cattura rapida** che apre solo il pannello mobile della cattura rapida, non la finestra principale. Se Mindwtr non è già in esecuzione, macOS può avviarlo in background per mostrare il pannello. Il widget per Mac ha anche la precedenza sul widget per iPhone che la galleria proponeva tramite Continuità, e che apriva l’app sul telefono.
- Il widget è incluso nella versione firmata con Developer ID (il DMG) e nella versione del Mac App Store.

## Viste

### 📥 Inbox

La tua zona di cattura. Tutte le nuove attività arrivano qui prima di essere elaborate.

- Usa **Cerca**, sotto l’intestazione della Inbox, per filtrare le attività per titolo. Funziona insieme ai filtri per data e per contesto. **Elabora Inbox** copre comunque tutta la coda.
- **Aggiungi attività** con il campo di inserimento in basso
- La **sintassi della cattura rapida** è supportata (vedi [Primi passi](/it/start/getting-started))
- Usa la stella accanto al campo della cattura rapida quando una nuova attività deve finire direttamente nelle **Scelte di oggi**. La stessa stella si trova anche nell’intestazione dell’editor dell’attività. Mettere la stella vale come elaborare: una cattura con la stella viene creata come **prossimo passo** invece che come elemento della Inbox, e riportare nella Inbox un’attività con la stella le toglie la stella.
- **Elabora la Inbox** con la procedura di elaborazione
- **Svuotacervello** ti guida attraverso gli ambiti più comuni della vita e del lavoro, quando vuoi una sessione di cattura guidata invece di un campo vuoto.

### 🎯 Adesso

Nelle righe delle attività di Adesso una freccia indica l’inizio e un calendario la scadenza. Le date mostrano **Oggi**, **Domani** oppure il giorno della settimana per le date tra due e sei giorni di calendario locali, cioè la prossima volta in cui cade quel giorno. Le date passate e quelle ad almeno sette giorni restano esatte. Gli orari espliciti restano visibili. Questa visualizzazione vale automaticamente in Adesso. Passa sopra una data per vedere la data esatta e l’eventuale orario.

Il tuo pannello unico per agire ogni giorno. Adesso non è l’elenco completo di tutte le attività con stato `next`: restringe la lista al lavoro disponibile ora.

Le sezioni di Adesso compaiono in questo ordine: **Scelte di oggi → Oggi → Prossimi passi → Revisione in scadenza → In arrivo**.

- **Scelte di oggi**: le attività prioritarie con la stella il cui giorno di inizio è arrivato. Il limite impostato vale per le stelle aggiunte per oggi; le stelle in coda con inizio futuro non occupano posti. I prossimi passi tra le scelte di oggi mostrano anche una piccola stella piena accanto al titolo nelle liste e nel Kanban.
- **Oggi**: gli elementi scaduti; le attività in scadenza oggi o che iniziano oggi, comprese quelle che iniziano più tardi nella giornata, ordinate per orario, con l’orario di inizio mostrato sulla riga finché non arriva.
- **Prossimi passi**: le altre azioni disponibili, comprese quelle con scadenza, filtrate per contesto.
- **Revisione in scadenza**: gli impegni aperti la cui data di revisione è arrivata; questa coda di promemoria è separata dalla revisione settimanale.
- **In arrivo**: i prossimi passi che iniziano, o si ripetono, in un altro giorno entro i prossimi 7 giorni, ciascuno con la data in cui comparirà. Metti qui la stella a un prossimo passo con inizio futuro per metterlo in coda nelle Scelte di oggi del suo giorno di inizio. Le attività ricorrenti senza data di inizio restano solo anteprime.

Adesso tiene fuori dalle liste di ciò che si può fare le attività con inizio futuro e quelle successive nei progetti sequenziali; le attività rimandate che arriveranno entro la prossima settimana compaiono comunque nell’anteprima **In arrivo**. Usa **Contesti**, **Progetti** o **Cerca** quando devi vedere un elenco più ampio.

Dalla v1.3.4, **Impostazioni → GTD → Includi in Oggi le attività che iniziano oggi** decide se una data di inizio, da sola, mette un’attività in Oggi. È attivo per impostazione predefinita e si sincronizza tra i dispositivi. Disattivalo per lasciare i prossimi passi disponibili in Prossimi passi, a meno che un’altra regola non li metta in Oggi o in Revisione in scadenza. Date e orari di inizio decidono comunque la disponibilità; scadenze, anteprime In arrivo e Scelte di oggi con la stella messa a mano si comportano come sempre.

**Ordine predefinito di Prossimi passi:** Adesso mette prima le azioni in scadenza a breve, poi quelle senza data e per ultime quelle con una scadenza lontana. A parità di gruppo usa la priorità quando è attiva, poi orario di inizio, data di creazione, titolo e id. La logica completa è in [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow#how-focus-sorts-available-actions).

**Funzioni:**
- **Filtri per contesto**: filtra Prossimi passi per contesto (per esempio @home, @work) o per tag. La scelta del filtro raggruppa contesti e tag, così gli elenchi lunghi restano facili da scorrere.
- **Raggruppa i prossimi passi per**: raggruppa per contesto solo Prossimi passi; le attività senza contesto compaiono sotto **Nessun contesto**.
- **Filtri salvati**: salva criteri riutilizzabili per Adesso, come progetti, contesti, tag, priorità, livello di energia e stime di tempo. Fai clic su un filtro salvato per applicarlo; fai di nuovo clic, o fai clic su **Tutti**, per toglierlo. Per eliminarne uno apri il suo menu **…**, scegli **Elimina** e conferma. Apri **Filtri** per vedere o modificare i criteri del filtro attivo.
- **Modalità Zen**: nasconde tutto tranne le Scelte di oggi.
- **Pomodoro (facoltativo)**: attivalo in **Impostazioni → GTD → Funzionalità → Timer Pomodoro** per mostrare un pannello con il timer di focus e pausa (15/3, 25/5, 50/10, più un’impostazione personalizzata facoltativa). Lascialo come **Solo timer**, oppure attiva **Collega il timer a un’attività** per mostrare la scelta dell’attività del timer e l’azione **Segna attività come completata**.

**Date delle attività.** In **Filtri → Date delle attività** scegli **Scadute**, **Oggi**, **Prossimi 7 giorni**, **Scadute + prossimi 7 giorni**, **Prossimi 14 giorni**, **Prossimi 30 giorni** o **Tutte le date future**. Un’attività corrisponde se la sua data di inizio, di scadenza o di revisione cade nel periodo. I periodi mobili comprendono oggi e usano i giorni del calendario locale; Tutte le date future comprende oggi e le date successive. Scegli **Qualsiasi data** per togliere questa condizione. Gli altri filtri e le normali regole di visibilità della vista valgono comunque; non cambia la sezione In arrivo di Adesso e non include gli eventi del calendario.

**Scadute** trova le attività con la scadenza superata. **Scadute + prossimi 7 giorni** unisce le scadenze superate alle date di inizio, scadenza o revisione da oggi ai sei giorni successivi, compreso più tardi oggi. Una data di inizio o di revisione passata, da sola, non rende scaduta un’attività. Salva questo filtro e sceglilo nel widget Attività per avere una lista di sole attività con data.

### 📁 Progetti

Risultati in più passi che contengono attività collegate.

- **Modalità sequenziale**: in Adesso compare solo la prima attività disponibile del progetto; nella vista del progetto l’azione disponibile è evidenziata e le attività in coda sono attenuate
- **Modalità parallela**: in Adesso possono comparire tutte le attività disponibili del progetto
- **Sequenza**: i progetti sequenziali possono avanzare **Su tutto il progetto** o **In ogni sezione**; con **In ogni sezione** compare la prima attività disponibile di ogni sezione.
- **Modalità per sezione**: imposta la **Modalità di flusso** del progetto su **Per sezione** per rendere ogni sezione Parallela o Sequenziale. Apri il menu **⋯** di una sezione e scegli **Modalità di flusso → Parallelo** o **Sequenziale**. Una piccola etichetta accanto al nome della sezione mostra la scelta, solo in modalità Per sezione. Una sezione sequenziale offre solo la sua prima attività disponibile, con le stesse regole dei progetti sequenziali: un primo passo In attesa occupa il posto, e Adesso può comunque mostrare un’attività con la stella o in scadenza. Puoi sempre mettere la stella alla prima attività dell’elenco, anche quando un’attività successiva ha la stella o è in scadenza. Una sezione parallela, e le attività senza sezione, offrono tutte le loro attività. Le sezioni non si aspettano mai a vicenda, e l’ordine delle sezioni non crea dipendenze. Passare da **Sequenziale → In ogni sezione** fa partire ogni sezione come sequenziale; passare da Parallelo o da **Sequenziale → Su tutto il progetto** le fa partire come parallele. Le scelte delle sezioni vengono conservate se passi a un’altra modalità e poi torni indietro. Le versioni precedenti dell’app (1.3.6 e precedenti) mostrano un progetto Per sezione come Parallelo.
- **Stato**: Attivo, In attesa, Prima o poi, Archiviato
- **Ambiti di responsabilità**: raggruppa i progetti in ambiti di livello più alto (per esempio Lavoro, Salute) per tenere ordinata la barra laterale. Trascina un progetto su un ambito per spostarlo lì; mentre trascini, anche gli ambiti compressi o vuoti (e **Nessun ambito**) diventano punti di rilascio.
- **Spostare attività trascinandole**: usa la maniglia di un’attività nella lista del progetto aperto per trascinarla su un altro progetto nella barra laterale e spostarla lì (finisce dopo le attività già presenti), oppure sull’intestazione di un ambito per farne un’attività diretta dell’ambito. Funziona con ogni ordinamento; un messaggio **Spostata in …** offre l’annullamento con un clic, e i progetti archiviati non accettano rilasci.
- **Tag dei progetti**: assegna tag ai progetti e filtrali per tag
- **Riferimenti nei progetti**: le attività di riferimento compaiono in una sezione Riferimenti sotto la lista delle attività del progetto, compresi i riferimenti i cui tag corrispondono a quelli del progetto, così un riferimento può comparire in più progetti
- **Note di supporto**: aggiungi note di pianificazione e materiale di riferimento
- **Sezioni**: raggruppamenti facoltativi di attività dentro un progetto (fasi, tappe, filoni di lavoro). Le sezioni sono intestazioni dentro un progetto, non sottoattività né progetti separati. Un progetto con sezioni può anche mostrarle come colonne affiancate, con l’interruttore **Colonne** accanto a Ordina: trascina tra le colonne per cambiare sezione e tieni premuto il tasto centrale del mouse per scorrere; la scelta viene ricordata per ogni progetto su questo dispositivo.
- **Data di inizio e scadenza**: un progetto può avere date di inizio e di scadenza proprie, oltre alla data di revisione nei dettagli del progetto. Insieme danno al progetto un’estensione nella Timeline
- **Data di revisione**: imposta date di scadenzario per la revisione del progetto
- **Completa**: usa **Completa** nel menu **...** dell’intestazione del progetto quando il risultato è raggiunto: le attività rimaste vengono completate insieme, il progetto passa nella sezione **Completati** in fondo alla barra laterale, e **Riattiva** annulla l’operazione
- **Duplica**: fai clic destro su un progetto nella barra laterale, oppure usa **Duplica** nel menu **...** dell’intestazione del progetto, per copiare l’intero progetto con le sue sezioni e attività. La copia riparte da zero: vedi [Liste riutilizzabili](/it/use/reusable-lists)

Dalla v1.3.4, **Converti in sezione…** nel menu delle azioni del progetto sposta un progetto semplice dentro un altro progetto. Scegli la destinazione e il nome della sezione, poi controlla il numero di attività prima di confermare. Le note del progetto diventano note della sezione; tutte le attività non eliminate si spostano con il loro contenuto, stato e ordine relativo, comprese quelle completate e archiviate. Il progetto di origine va nel Cestino. Le attività spostate usano l’ambito della destinazione; il colore del progetto di origine non viene riportato. **Annulla** ripristina i contenitori originali senza sostituire le modifiche fatte nel frattempo al contenuto delle attività.

La conversione richiede progetti attivi. I progetti paralleli si possono convertire in destinazioni parallele. Un progetto sequenziale si può convertire anche in una destinazione già impostata su **Sequenziale → In ogni sezione**: la nuova sezione mantiene la sua sequenza di attività, mentre le altre sezioni proseguono in modo indipendente. Un progetto sequenziale convertito in una destinazione **Per sezione** diventa una sezione sequenziale. La conversione non cambia mai la modalità di flusso della destinazione. Il progetto di origine non può avere sezioni né dati che una sezione non può conservare, come allegati, date, tag, la stella di priorità o un ordinamento personalizzato delle attività. Allegati e date delle attività non bloccano la conversione. **Annulla** ripristina anche la modalità sequenziale e l’ordine delle attività del progetto di origine.

Dalla v1.4.1, **Impostazioni → GTD → Stato iniziale delle nuove attività di progetto** imposta lo stato di un’attività che aggiungi dentro un progetto: **Prossimo passo** (predefinito) o **Prima o poi**. Uno stato che scrivi tu, come `/waiting`, ha sempre la precedenza. Se scegli Prima o poi, un’attività con una stella, una data di inizio o una scadenza parte comunque come Prossimo passo, anche quando Mindwtr ricava la data dal tuo testo. La sola data di revisione la lascia in Prima o poi. Le attività esistenti non cambiano, e la scelta si sincronizza con gli altri dispositivi.

Dalla v1.4.0, **Converti in progetto** nel menu **⋯** di una sezione trasforma quella sezione in un progetto a sé. Il nuovo progetto prende il nome e le note della sezione, più l’ambito e lo stato del progetto di origine. È sequenziale se la sezione era sequenziale, altrimenti parallelo. Tutte le attività non eliminate della sezione vi si spostano nello stesso ordine, e la sezione viene tolta. Un messaggio mostra il nome del nuovo progetto e il numero di attività, con **Annulla**. Il progetto di origine deve essere attivo.

Dalla v1.4.0, **Sposta in un progetto…** nel menu **⋯** di una sezione sposta quella sezione e tutte le sue attività non eliminate in un altro progetto attivo, nello stesso ordine, conservando le note della sezione e offrendo **Annulla**.

Il campo **Sezione** nell’editor dell’attività la assegna a una delle sezioni del suo progetto. Ha un valore utile solo dopo che l’attività appartiene a un progetto con delle sezioni.

Trascina la maniglia sull’intestazione di una sezione per riordinare le sezioni dello stesso progetto, sia nella vista a lista sia in quella a colonne. Le azioni Sposta su/giù (o a sinistra/a destra) del menu della sezione restano disponibili. Il trascinamento usa lo stesso ordine salvato di quelle azioni. Per creare un’attività direttamente in una sezione, usa il pulsante **+** della sua intestazione: progetto e sezione vengono compilati per te.

### 🏷️ Contesti

Filtra le attività per contesto di luogo o di strumento:

- `@home`, `@work`, `@errands`, `@agendas`
- `@computer`, `@phone`, `@anywhere`

Fai clic su un contesto o un tag per vedere solo le sue attività. Fai Ctrl-clic su un altro (Cmd-clic su macOS) per aggiungerlo alla selezione. Con due o più selezionati, scegli **Tutti** o **Qualsiasi**. Fai di nuovo clic sull’unico selezionato per azzerare la selezione.

Trascina un’attività su un contesto nella barra laterale di questa vista per **aggiungere** quel contesto. I contesti già assegnati restano, così l’attività può restare nel filtro di partenza. Rilasciarla su un contesto che ha già non fa nulla. Il messaggio **Aggiunto …** offre **Annulla**; i tag, **Nessun contesto** e il filtro combinato di contesti e tag restano comandi di navigazione. L’ordinamento non cambia.

### 🏷️ Tag

Filtra le attività per livello di energia, modalità o argomento:

- Energia: `#focused`, `#lowenergy`, `#creative`
- Argomento: `#health`, `#finance`

### ⏳ In attesa

Le attività con una persona assegnata mostrano il suo nome direttamente nella lista In attesa, anche quando i dettagli aggiuntivi sono nascosti.

Tieni traccia degli elementi delegati o delle attività che aspettano eventi esterni.

### 💭 Prima o poi

Organizza le attività nelle sezioni di Prima o poi direttamente da questa lista.

- Fai clic destro su un’attività e scegli **Sposta nella sezione…**.
- Seleziona più attività per spostarle insieme con la stessa azione. La scelta comprende le sezioni vuote, **Nessuna sezione** e **Nuova sezione…**.
- Usa **Nuova sezione…** nella lista per creare un’intestazione. Quando la lista è raggruppata per sezione di Prima o poi, usa **Aggiungi attività** su un’intestazione per creare un’attività in quella sezione.
- Uno spostamento salvato offre **Annulla**. Cambiare sezione mantiene lo stato, il progetto, la sezione di progetto e le date dell’attività. Gestisci i nomi e l’ordine delle sezioni in **Impostazioni → Gestisci**.
- Anche i progetti Prima o poi possono andare nelle stesse sezioni. Quando la lista è raggruppata per sezione di Prima o poi, usa **Sposta nella sezione…** sulla riga di un progetto. Il progetto conserva le sue attività, le sue sezioni e il suo ambito. I progetti senza sezione compaiono sotto **Nessuna sezione**.

Metti da parte le idee che potresti voler portare avanti in futuro.

### 🗓️ Calendario

Nelle viste Giorno e Settimana, le scadenze con un orario compaiono come segni **Scadenza** a quell’orario; le scadenze con la sola data restano nella fascia di tutto il giorno. Un’attività può mostrare sia il blocco di lavoro pianificato sia la scadenza. I segni di scadenza non occupano tempo e non richiedono una stima. Seleziona un segno per modificare l’attività; i segni non si possono trascinare né ridimensionare. Le celle della vista Mese mantengono una riga compatta con l’orario di scadenza.

Vista nel tempo delle attività con scadenza o orario di inizio.

Nei layout larghi il Calendario comprende un pannello **Pianifica i prossimi passi** per il giorno selezionato. Mostra i prossimi passi non pianificati e le attività in scadenza ma senza orario, così puoi metterli nel tempo libero senza lasciare il Calendario. Comprimi il pannello quando vuoi più spazio per la griglia del giorno o della settimana.

Fai clic destro su un’attività nel Calendario per le normali azioni sulle attività, compresa **Rimuovi dal calendario**.

### 📋 Vista Kanban

Tabellone in stile Kanban, con trascinamento, diviso in colonne:

- **Inbox**: elementi non elaborati
- **Prossimi passi**: pronti per lavorarci
- **In attesa**: elementi delegati
- **Prima o poi**: elementi rimandati
- **Completate**: attività completate

Trascina le schede dentro una colonna per impostare l’ordine manuale del Kanban. Spostare un’attività in un altro stato cancella il suo ordine nella colonna di prima, così può essere ordinata nella nuova colonna. Usa le frecce nell’intestazione di una colonna per ridurla a una striscia sottile con il numero di attività; **Completate** parte ridotta. Puoi comunque rilasciare una scheda su una striscia ridotta.

Usa il campo di ricerca del Kanban per restringere le schede visibili per titolo, note, progetto, contesto o tag. Il pulsante dei filtri apre filtri rapidi per contesti, tag, scadenze e progetti; le etichette di contesti e tag passano per includi, escludi (barrata) e disattivata, e **Cancella filtri** toglie sia il testo di ricerca sia i filtri attivi.

### 📊 Timeline

La Timeline è disattivata per impostazione predefinita: attivala in **Impostazioni → GTD → Funzionalità → Vista Timeline** per aggiungerla alla barra laterale.

Panoramica nel tempo del lavoro con una data. Ogni attività con date è disegnata come una barra orizzontale che va dalla data di inizio alla scadenza, colorata secondo il suo progetto, o secondo il suo ambito quando il progetto non ha un colore proprio. Accanto ai titoli delle attività compaiono icone di stato. Le barre mostrano le date registrate in questo momento, non un piano originale, il tempo impiegato o una stima.

Usa il filtro **Stato** per scegliere più stati. Parte con Inbox, Prossimo passo, In attesa e Prima o poi. **Completate** comprende anche le attività completate e archiviate, ma esclude il lavoro annullato; il contesto dei loro progetti completati o archiviati resta visibile.

- Le attività con la sola scadenza compaiono come un rombo in quel giorno, con il titolo accanto. Le attività con la sola data di inizio mostrano un piccolo segno rotondo
- Le attività senza date non compaiono qui. Attiva **Mostra progetti senza date** nella barra degli strumenti per elencare anche i progetti attivi senza date; fai clic sul nome di un progetto per aprirlo e impostarne le date
- Un progetto con una data di inizio o una scadenza ha una propria barra piena, più spessa di quelle delle attività, sopra le sue attività, anche prima che queste abbiano date proprie; quando è impostata solo una delle due, la barra arriva al primo inizio o all’ultima scadenza tra quelle attività; un progetto con la sola scadenza e senza attività con date compare come un rombo
- Fai clic sulla freccia prima del nome di un progetto per raccogliere le sue attività in un’unica barra. **Comprimi tutto** ed **Espandi tutto** nella barra degli strumenti comprimono o aprono tutti i progetti. Ogni dispositivo ricorda i progetti compressi e **Mostra progetti senza date**
- Una linea verticale indica oggi; la vista si apre centrata su oggi, si ricentra quando cambi lo zoom, e il pulsante **Oggi** ci riporta lì
- Tre livelli di zoom (giorno, settimana e mese) scambiano dettaglio con ampiezza

Fai clic su una barra per aprire l’attività, o sul nome di un progetto per aprire il progetto. Per modificare direttamente le date:

- Trascina la barra di un’attività per spostare di giorni di calendario la sua data di inizio e la sua scadenza. Trascinare un segno con una sola data sposta solo quella data. Gli orari già presenti restano uguali nell’ora locale.
- Trascina il bordo sinistro o destro per cambiare rispettivamente la data di inizio o la scadenza già presenti; non crea una data che manca.
- Un inizio relativo segue la sua scadenza con le normali regole dell’editor delle attività, quindi ridimensionare la scadenza può spostare anche l’inizio collegato. Ridimensionare direttamente l’inizio sostituisce quel collegamento relativo con una data esplicita. Le regole di ricorrenza esistenti valgono comunque.
- La barra di un progetto si può spostare o ridimensionare solo quando il progetto è attivo e ha sia una data di inizio sia una scadenza proprie e valide. Spostarla cambia solo le date del progetto, mai quelle delle sue attività. Un’estensione ricavata da una data del progetto e dalle sue attività è in sola lettura; modifica le date del progetto nei suoi dettagli.
- Le attività completate, annullate e di riferimento, e quelle nei progetti non attivi, non si possono trascinare.

Le modifiche si vedono in anteprima mentre trascini e vengono salvate al rilascio. **Esc** annulla un trascinamento; una modifica salvata offre **Annulla**. Se le stesse date cambiano altrove durante un trascinamento, il rilascio non le sovrascrive. La Timeline non ripianifica dipendenze o festività.

La Timeline usa lo stesso ordine di progetti e attività di **Progetti**. I gruppi di progetti seguono l’ordine degli ambiti e dei progetti; le attività seguono l’ordine delle sezioni del loro progetto e l’ordinamento scelto. Con l’ordinamento del progetto su **Predefinito**, usa la maniglia di riordino della riga per spostare un’attività dentro la sua sezione o un progetto dentro il suo ambito. Con il focus sulla maniglia, premi **Spazio** per prendere l’elemento, usa i tasti freccia per spostarlo e premi **Spazio** per rilasciarlo o **Esc** per annullare.

Il riordino verticale cambia l’ordine condiviso, compresa la sequenza di esecuzione dei progetti sequenziali, senza cambiare le date e senza spostare attività in un altro progetto o sezione. Le attività e i progetti nascosti dai filtri della Timeline mantengono il loro ordine relativo. La scelta esplicita di ordinamento di un progetto viene rispettata; portala su Predefinito in Progetti per poter riordinare a mano le attività. Le attività senza progetto non hanno un ordine di progetto condiviso da modificare.

**Completate** e **Archiviate** sono le due schede di **Cronologia**, nel gruppo **Altro** della barra laterale.

### ✅ Completate

Le attività completate di recente. Usala come registro a breve termine delle cose finite, per la revisione giornaliera o settimanale.

Se hai finito un’attività prima di segnarla come completata, fai clic sulla sua data in **Completata** per correggerla. Puoi anche fare clic destro sul pulsante di completamento di qualsiasi attività aperta per segnarla come completata in un momento precedente. È utile quando l’ora del completamento conta per le tue registrazioni o per la pianificazione delle ripetizioni dopo il completamento.

Scegli **Seleziona** per scegliere le attività, oppure **Seleziona tutto**, poi usa **Sposta → Archiviate** per mettere via in anticipo la selezione.

### 📦 Archiviate

Le attività completate e messe via. Le attività archiviate sono nascoste dalle normali liste, ma qui puoi cercarle o ripristinarle. Fai clic sul titolo di un’attività per aprire in sola lettura le sue note, sottoattività e allegati, senza ripristinarla. Fai clic sulla data in **Completata** per correggerla, oppure usa l’azione di ripristino della riga per rimandare l’attività nella Inbox. Un selettore Attività | Progetti in alto mostra invece i progetti archiviati: ripristinarne uno lo riattiva (riportando le attività completate insieme a lui), ed eliminarlo lo sposta nel Cestino. Fai clic sul nome di un progetto archiviato per aprirlo in Progetti, in sola lettura, con le attività completate insieme a lui.

Dalla v1.3.4, **Impostazioni → Dati → Conservazione dell’archivio** può eliminare in automatico le attività e i progetti archiviati scaduti. Il valore predefinito è **Mai**. Scegli un numero intero positivo di giorni; attivare o accorciare il periodo chiede una conferma e mostra gli elementi che al momento verrebbero eliminati. La regola e le eliminazioni che ne derivano si sincronizzano con gli altri dispositivi.

Il periodo comincia quando un elemento entra nell’Archivio, compresi gli elementi annullati. Gli elementi più vecchi senza una data di archiviazione nota ricevono un periodo completo nuovo quando la regola attiva li vede per la prima volta. Ripristinare un elemento chiude il suo periodo di archiviazione; archiviarlo di nuovo ne apre uno nuovo. Le attività archiviate nei progetti in corso vengono conservate. Un progetto archiviato viene eliminato insieme al suo contenuto solo quando l’intero gruppo è idoneo; il lavoro più recente o riattivato e le modifiche recenti rimandano la pulizia. La pulizia avviene mentre l’app è attiva e si ferma durante le modifiche.

In questo modo i contenuti vengono eliminati definitivamente dalla libreria attuale. Disattivare l’impostazione non può ripristinare gli elementi eliminati. Per la sicurezza della sincronizzazione restano dei segni minimi di eliminazione; backup, snapshot di ripristino, esportazioni e cronologia delle versioni del provider già esistenti non vengono cancellati.

Archiviate usa la stessa riga di comandi delle altre liste di attività: **Filtri** restringe per contesto, tag, priorità e tempo stimato, mentre **Ordina** e **Raggruppa** offrono entrambi **Data di completamento**, perché qui è tutto lavoro finito. Per impostazione predefinita il completamento più recente viene per primo. Le scelte dei filtri sono condivise tra le liste di attività, quindi un contesto scelto altrove restringe anche questa lista.

Scegli **Seleziona** per scegliere le attività, oppure **Seleziona tutto**. Puoi riportare la selezione in Completate senza cambiarne l’ora di completamento, ripristinarla nella Inbox o spostarla nel Cestino. Mindwtr elimina definitivamente le attività solo dal Cestino.

### 🗑️ Cestino

Attività e progetti eliminati, dai più recenti. Ripristina gli elementi, eliminali definitivamente oppure usa **Svuota cestino** per svuotarlo tutto insieme. Scegli **Seleziona** per scegliere più attività e progetti (o **Seleziona tutto**) e ripristinarli o eliminarli definitivamente in un solo passaggio. L’eliminazione definitiva chiede sempre una conferma. Gli elementi lasciati nel Cestino vengono eliminati per sempre dopo 90 giorni.

### 📝 Revisione settimanale

Procedura guidata di revisione GTD, con questi passi:

1. Elabora Inbox
2. Rivedi il calendario
3. Sollecita gli elementi In attesa
4. Rivedi progetti
5. Rivedi Prima o poi

Usa l’azione **Elabora Inbox** nella revisione per svuotare gli elementi catturati prima di proseguire con la revisione di calendario, In attesa, progetti e Prima o poi.

Le indicazioni dettagliate sono in [Revisione settimanale](/it/use/weekly-review).

Nella revisione giornaliera, le schede delle scelte di oggi mostrano le date di inizio e di scadenza, tenendo la stella come azione principale. Nel passo dei progetti della revisione settimanale puoi completare un progetto senza lasciare la revisione. Se restano attività non finite, la conferma spiega che completare il progetto completa anche quelle attività; la sola mancanza di un prossimo passo non completa mai un progetto.



---

## Assistente IA (facoltativo)

Attivalo in **Impostazioni → Assistente IA**:

- **Chiarisci**: trasforma attività vaghe in prossimi passi concreti
- **Dividi in passi**: genera i passi di una checklist per le attività grandi
- **Analisi della revisione**: mette in evidenza le attività ferme durante la revisione
- **Copilot**: suggerimenti di contesti, tag e tempi mentre scrivi

L’IA è facoltativa e si attiva solo quando la richiedi.

---

## Liste riutilizzabili

Usa le checklist come modelli:

- **Duplica attività**: copia una lista principale (valigia, preparativi per un viaggio)
- **Reimposta checklist**: togli tutte le spunte per riusarla (spesa)

---

## Editor dell’attività (visualizzazione e modifica)

- Fai clic su un’attività per aprire una **vista in sola lettura** con tutti i dettagli.
- Premi **Modifica** (o `e`) per passare alla modifica.
- Le sezioni che contengono valori si aprono da sole quando inizi a modificare; quelle vuote seguono le impostazioni del layout. Puoi comprimere qualsiasi sezione per il resto di quella modifica. Espandere una sezione la porta in vista quando serve, mantenendo visibile la sua intestazione se la sezione è più alta dello spazio disponibile.
- **Sezione** è un campo organizzativo per le attività dentro un progetto con sezioni. Lascialo vuoto per le attività della Inbox, per quelle senza assegnazione o per i progetti senza sezioni.
- La **descrizione** sta subito sotto il titolo, come una riga **Aggiungi note...** che cresce mentre scrivi. I campi con un solo valore (Stato, Destinazione, Sezione, le date, Ripetizione, Priorità, Energia, Stima, Persona) mostrano etichetta e valore su una sola riga; fai clic su una riga, o premi `Enter` o `Space` su di essa, per cambiare il valore in un piccolo menu o selettore. L’editor nella riga scorre con la lista, così c’è una sola barra di scorrimento.
- Apri il calendario di un campo data per scegliere i suggerimenti rapidi accanto alla griglia del mese: **Oggi**, **Domani**, **+2 giorni**, **+3 giorni**, **Prossima settimana**, **Prossimo mese** e **Nessuna data**.
- Anche il campo del **titolo** capisce i comandi della cattura rapida. Scrivi `@`, `#`, `+`, `!`, `%` o `/` per aprire i suggerimenti, poi premi `Enter` o `Tab`: la scelta va nel suo campo (contesto, tag, progetto, ambito, persona, data, stato) e il comando esce dal titolo. Il testo che scrivi senza accettare un suggerimento resta nel titolo così com’è, quindi un titolo come `Review 100% target` non viene toccato.
- In **Impostazioni → GTD → Layout editor attività**, scegli **Nella lista** per modificare l’attività al posto della sua riga (o accanto alla lista in una finestra larga), oppure **In una finestra** per aprire un editor centrato senza spostare la lista.

L’editor **In una finestra**, nelle finestre larghe, dà più spazio ai **Dettagli** a sinistra e mette le proprietà dell’attività a destra. Nelle finestre strette titolo, Dettagli e proprietà sono uno sotto l’altro. Le proprietà mantengono le sezioni che hai configurato e il loro comportamento di espansione e compressione, mentre **Salva** e **Annulla** restano visibili. L’editor nella riga e la finestra delle attività del Calendario mantengono i loro layout.

In una finestra larga, **Nella lista** apre l’editor in un pannello accanto alla lista invece che nella riga. Il pannello ha in alto una barra con **Salva** a sinistra e **Chiudi** a destra, e salvare lascia il pannello aperto. La lista e il pannello scorrono separatamente. Trascina il bordo sinistro del pannello per cambiarne la larghezza, oppure porta lo stato attivo sul bordo e usa i tasti freccia; Mindwtr ricorda la larghezza su questo computer. Premi `Esc` nel pannello per chiuderlo; nella lista, `Esc` prima toglie la selezione delle attività. Mentre è aperto, `j` e `k` continuano a muoversi nella lista, ed `e` apre l’attività selezionata nel pannello. Se la sincronizzazione, il [server MCP](/it/power-users/mcp) o l’[API locale](/it/power-users/local-api) cambiano l’attività mentre il pannello è aperto, i campi che non hai toccato mostrano il nuovo valore. Un campo che stai modificando e che è cambiato anche altrove riceve un segno e una nota con il nuovo valore: scegli **Usa il nuovo valore** o **Tieni il mio**. **Salva** resta disattivato finché non scegli. Kanban, Calendario e Timeline mantengono i loro editor, e in una finestra stretta l’editor resta nella riga. Se l’attività viene segnata come completata o eliminata altrove mentre hai modifiche non salvate, Mindwtr ti chiede se salvarle, scartarle o continuare a modificare. Se la finestra diventa troppo stretta, un pannello con modifiche non salvate resta sospeso sopra la lista finché non le salvi o le scarti.

---

## Integrazione con il calendario

Mindwtr può sovrapporre i calendari esterni nella vista Calendario. Su macOS può leggere il Calendario di Apple tramite EventKit; su tutti i sistemi desktop può leggere URL di abbonamento ICS diretti.
Aggiungi un **URL ICS** in **Impostazioni → Integrazioni → Calendario** quando ti serve un abbonamento ICS.
Gli eventi esterni sono in sola lettura, ma dal Calendario puoi creare un’attività di Mindwtr separata a partire da un evento; Mindwtr copia titolo, data e ora, luogo, descrizione e nome del calendario dell’evento, quando ci sono.
Usa **Pianifica i prossimi passi** nel Calendario per trasformare il giorno selezionato in uno spazio di pianificazione: rivedi il lavoro non pianificato, scegli un’attività e mettila in una fascia libera, tenendo le scadenze come termini da rispettare.
Su macOS, **Invia attività al calendario** può anche scrivere le attività di Mindwtr pianificate o con scadenza in un calendario di Apple scrivibile che scegli tu. I dettagli della configurazione sono in [Integrazione con il calendario](/it/use/calendar-integration).

### 🔍 Ricerca globale

Una ricerca potente, con operatori, per trovare qualsiasi cosa all’istante.

**Per aprirla:** premi `/` o `Ctrl/Cmd + K`, oppure fai clic sull’icona della ricerca.

La ricerca nasconde per impostazione predefinita gli elementi completati e archiviati. Quando degli elementi nascosti corrispondono alla ricerca, sopra i risultati compare un pulsante «altri N in Completate e Archiviate»; fai clic per includerli. Il testo di ricerca è facoltativo: apri **Filtri** per restringere i risultati per stato, portata, ambito, scadenza, luogo, contesto o tag.

#### Operatori di ricerca

| Operatore   | Esempio            | Descrizione                   |
| ----------- | ------------------ | ----------------------------- |
| `status:`   | `status:next`      | Filtra per stato dell’attività |
| `-status:`  | `-status:done`     | Esclude uno stato             |
| `context:`  | `context:@home`    | Filtra per contesto           |
| `tag:`      | `tag:#focused`     | Filtra per tag                |
| `@` `#` `%` | `@home #focused %Tom` | Abbreviazioni di `context:`, `tag:` e `person:` |
| `assigned:` | `assigned:Tom`     | Filtra per persona            |
| `project:`  | `project:HomeReno` | Filtra per nome o ID del progetto (anche `project:none`) |
| `location:` | `location:office`  | Filtra per luogo dell’attività |
| `where:`    | `where:office`     | Sinonimo per il luogo dell’attività |
| `id:`       | `id:abc123`        | Trova un ID di attività esatto |
| `-id:`      | `-id:abc123`       | Esclude un ID di attività esatto |
| `due:`      | `due:today`        | Attività in scadenza in quella data |
| `due:<=`    | `due:<=7d`         | Attività in scadenza entro 7 giorni |
| `start:`    | `start:>=tomorrow` | Attività che iniziano da quella data |
| `created:`  | `created:>=30d`    | Attività create negli ultimi 30 giorni |
| `date:none` | `date:none`        | Attività senza scadenza, data di inizio o data di revisione (anche `due:none`, `start:none`, `review:none`) |
| `OR`        | `@home OR @work`   | Corrisponde a una delle due condizioni |

Un `-` all’inizio nega qualsiasi operatore, non solo i due mostrati: `-context:@computer` elenca solo le attività che non richiedono `@computer`, `-tag:#deep` nasconde un tag, `-project:HomeReno` esclude un progetto.

**Formati delle date:** `today`, `tomorrow`, `7d` (7 giorni), `2w` (2 settimane), `1m` (1 mese), `2025-01-15`

#### Ricerche salvate

Le ricerche salvate sono scorciatoie per ricerche che riusi:

1. Scrivi la ricerca con gli operatori
2. Fai clic sul pulsante **«Salva ricerca»**
3. Dai un nome alla ricerca (per esempio «Lavoro in scadenza a breve»)
4. Ritrovala nella sezione **Ricerche salvate** della barra laterale

**Per eliminare una ricerca salvata:** apri la ricerca salvata, poi fai clic sull’icona del cestino.

**Ordinamento:** ogni ricerca salvata ha il proprio comando **Ordina** e ricorda il suo ordinamento. La prima opzione, **Usa l’impostazione globale**, segue l’ordinamento generale delle attività. Le ricerche salvate per cui non hai mai scelto un ordinamento continuano a seguirlo. L’ordinamento cambia solo l’ordine, non quali attività corrispondono.

Le ricerche salvate sono diverse dai **filtri salvati** di Adesso. I filtri salvati di Adesso si sincronizzano come criteri di filtro e si modificano dai comandi dei filtri di Adesso.

---

## Cattura rapida

Prima del salvataggio, la cattura rapida mostra una **Destinazione** modificabile: il progetto o la sezione applicabile, il tuo ambito predefinito, oppure nessuna destinazione. Puoi salvare anche dopo aver scritto solo un titolo. Scegliere un ambito non cambia lo stato dell’attività. Scegli **Nessuno** per togliere esplicitamente la destinazione; non verrà sostituita dal tuo ambito predefinito. Una scelta esplicita nel selettore ha la precedenza sulla sintassi di destinazione scritta nel titolo.

La destinazione mostrata al salvataggio resta legata alle catture di testo e audio, comprese quelle su Android in attesa di essere elaborate. Cambi successivi dell’impostazione predefinita o la trascrizione non le reindirizzano. Se la destinazione scelta non è più disponibile, la cattura viene conservata invece di essere spostata altrove senza avvisarti.


### Scorciatoia globale

Cattura attività da qualsiasi punto del computer senza cambiare finestra:

1. Premi la scorciatoia globale (`Ctrl+Alt+M`)
2. Scrivi l’attività con la sintassi della cattura rapida
3. Premi Invio per aggiungerla alla Inbox
4. Continua quello che stavi facendo

Puoi cambiare o disattivare questa scorciatoia in **Impostazioni → Generali → Tastiera e input → Scorciatoia globale di cattura rapida**.
Le impostazioni predefinite seguono le convenzioni di ogni piattaforma:
- macOS: `Ctrl+Option+M` (predefinita), `Ctrl+Option+N`, `Ctrl+Option+Q` o la vecchia `Cmd+Shift+A`
- Linux: `Ctrl+Alt+M` (predefinita), `Ctrl+Alt+N`, `Ctrl+Alt+Q` o la vecchia `Ctrl+Shift+A`
- Windows: disattivata per impostazione predefinita, così Mindwtr non toglie mai di nascosto una combinazione di tasti alle altre app; `Ctrl+Alt+M` è la scelta consigliata quando ne attivi una
- Evita la vecchia opzione `Ctrl+Shift+A`: la usano Chrome, Word ed Excel, e una scorciatoia globale prende il sopravvento su tutto il sistema

Per usare una combinazione tua, fai clic su **Registra** accanto all’impostazione e premi i tasti. Mindwtr rifiuta una combinazione che scrive un carattere, una lettera o una cifra con un solo modificatore (come `Ctrl+C`), e `Cmd+Space`, `Ctrl+Space` e `Cmd+Tab` su macOS. Su Windows e Linux, se un’altra app usa già la combinazione, la tua scorciatoia precedente continua a funzionare e Mindwtr te lo segnala.

**Nota per Flatpak/Wayland:** alcuni compositor non permettono alle app di registrare scorciatoie globali. In quel caso associa invece la scorciatoia del desktop a `mindwtr --quick-add` (con Flatpak: `flatpak run tech.dongdongbh.mindwtr --quick-add`).

### Icona nella tray

Fai clic sull’icona nell’area di notifica per catturare all’istante:

- Compare il campo della cattura rapida
- Usa la sintassi in linguaggio naturale
- L’attività va direttamente nella Inbox

### Scorciatoie della finestra Aggiungi attività

La finestra Aggiungi attività si usa tutta da tastiera:

- `Enter`: salva e chiude
- `Shift+Enter`: salva e tiene aperta la finestra per l’attività successiva (cattura in serie)
- `Ctrl+Enter` (`⌘Enter` su macOS): salva e apre l’attività nell’editor completo
- `Esc`: chiude senza salvare
- Mentre è aperto un riquadro di suggerimenti (`@`, `#`, `+`, `%`, `!`, `/`), `↑`/`↓` scorrono i suggerimenti e `Enter` o `Tab` inseriscono quello evidenziato

### Sintassi della cattura rapida {#quick-add-syntax}

Mindwtr interpreta il linguaggio naturale quando aggiungi attività:

| Sintassi     | Esempio           | Risultato           |
| ------------ | ----------------- | ------------------- |
| `@context`   | `@home`           | Aggiunge un contesto; `@person/todd` ne aggiunge uno annidato |
| `#tag`       | `#focused`        | Aggiunge un tag     |
| `+Project`   | `+HomeReno`       | Assegna al progetto |
| `+Multi Word` | `+New Project`    | Assegna a «New Project» |
| `+"Quoted Name"` | `+"New Project" call Bob` | Le virgolette delimitano un nome di più parole a metà frase (anche `!"Area Name"`, `@"Two words"` e `#"two words"`) |
| `!Area`       | `Plan roadmap !Work` | Assegna all’ambito  |
| `%Person`     | `Ask %Jim for budget` | Imposta «Assegnata a» (la persona coinvolta nell’attività; lo stato non cambia); `%"Full Name"` per i nomi nuovi di più parole |
| `/area:<name>` | `/area:Personal` | Assegna all’ambito (senza spazi) |
| `/due:date`  | `/due:friday`     | Imposta la scadenza |
| `/remind-due:<duration>` | `/remind-due:1d` | Anticipo del promemoria di scadenza |
| `/remind-start:<duration>` | `/remind-start:30m` | Anticipo del promemoria di inizio |
| `/energy:<level>` | `/energy:medium` | Imposta il livello di energia (`low`, `medium`, `high`) |
| `/priority:<level>` | `/priority:high` | Imposta la priorità (`low`, `medium`, `high`, `urgent`) |
| `/estimate:<duration>` | `/estimate:45m` | Imposta il tempo stimato |
| `/note:text` | `/note:call back` | Aggiunge una descrizione |
| `/status`    | `/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox` | Imposta lo stato |

Aggiungi un promemoria in anticipo mentre catturi un’attività: `Call dentist /due:tomorrow 3pm /remind-due:1d` oppure `Meeting /start:tomorrow 10am /remind-start:30m`. Il relativo `/due:` o `/start:` deve contenere un orario. Usa un numero intero seguito da `m`, `h`, `d` o `w`; i promemoria di scadenza arrivano fino a 7 giorni, quelli di inizio accettano 5, 15, 30 o 60 minuti. Usa `0m` per disattivare un promemoria in anticipo. I valori non validi restano visibili e vanno corretti prima di salvare. Questi comandi usano le impostazioni dei promemoria esistenti e non attivano le notifiche disattivate. Non sono supportate più date di promemoria indipendenti.

`/estimate:5m`, `/estimate:45m` e `/estimate:1h30m` impostano l’impegno stimato; `/duration:` è un sinonimo. I valori personalizzati mantengono esattamente i loro minuti. I comandi interpretati correttamente vengono tolti dal titolo; quelli non validi o incompleti restano visibili. Una frase normale come «Guardare una lezione di 30 minuti» non imposta una stima. Una stima scelta esplicitamente in un modulo di cattura ha la precedenza; la finestra di creazione del calendario mantiene la durata scelta. Quando **Stime di tempo** è disattivato nelle Impostazioni, `/estimate:` e `/duration:` non vengono interpretati e restano nel titolo, e l’aiuto sulla sintassi non li elenca.

**Formati delle date:** today, tomorrow, friday, next week, in 3 days, 2025-01-15, 26.06., 26.06.2026

Un’espressione di data o di ora alla fine di ciò che scrivi diventa la scadenza: `Grab a coffee with Marta Jun 23 6pm` crea un’attività in scadenza il 23 giugno alle 18. Il riconoscimento legge solo la fine del testo, quindi un titolo come «Rivedere il report di giugno» resta intatto. Per impostazione predefinita le parole riconosciute restano nel titolo; attiva **Ripulisci testo di cattura rapida** (Impostazioni → GTD) per toglierle, lasciando «Grab a coffee with Marta». L’impostazione riguarda solo questo caso ambiguo: la sintassi che il sistema riconosce e applica esce sempre dal titolo. Disattiva **Rileva date in linguaggio naturale** (Impostazioni → GTD, attivo per impostazione predefinita) per lasciare le espressioni di data come testo, senza impostare nessuna data. I comandi espliciti come `/due:friday` funzionano comunque e hanno la precedenza sul riconoscimento. Entrambe le impostazioni si sincronizzano tra i tuoi dispositivi. Quando l’app è in tedesco, spagnolo, francese, italiano, giapponese, olandese, portoghese, russo, svedese o cinese, vengono riconosciute anche le espressioni di data in quella lingua; quelle in inglese funzionano in tutte le lingue.

---

## Cattura audio e trascrizione

Cattura le attività con la voce, con la trascrizione basata sull’IA.

### Configurazione

1. Vai in **Impostazioni → Assistente IA**.
2. Attiva **Riconoscimento vocale**.
3. Scegli un **Provider**:
   - **OpenAI / Gemini**: richiede una chiave API (nel cloud).
   - **Offline (Whisper)**: funziona in locale sul tuo dispositivo. Fai clic su **Scarica** per scaricare il modello una volta sola.
4. Configura la **Modalità di elaborazione**:
   - **Analisi intelligente**: ricava dalla voce date (`tomorrow`), priorità e progetti.
   - **Solo trascrizione**: trascrive il testo parola per parola nell’attività.

### Usare la cattura audio

- **Cattura rapida**: passa la modalità di cattura ad **Audio** (icona del microfono) nella barra della cattura rapida.
- **Registra**: fai clic sul microfono per iniziare a registrare. Detta l’attività in modo naturale. Nella modalità audio della cattura rapida, premi Invio per iniziare a registrare, poi di nuovo Invio, una volta partita la registrazione, per fermarla e salvare. Il pulsante di registrazione mantiene il focus della tastiera durante l’avvio.
- **Fine**: fai clic su stop per trascrivere. Il testo riempie il campo di inserimento.
- **Editor dell’attività**: il campo della descrizione ha un proprio pulsante del microfono. Registra e trascrive nella descrizione con lo stesso provider e la stessa modalità di elaborazione.
- **Allegati**: attiva «Salva allegati audio» in **Impostazioni → Generali** per conservare la nota vocale originale.

---

## Notifiche e promemoria

Mindwtr invia notifiche sul computer per aiutarti a restare in carreggiata:

### Tipi di notifiche

- **Promemoria scadenza**: avvisi quando le attività scadono
- **Avvisi dell’ora di inizio**: ti ricordano quando è ora di cominciare
- **Promemoria delle attività ricorrenti**: notifiche per gli elementi ricorrenti

**Promemoria per le date senza orario:** in Impostazioni → Notifiche scegli orari locali separati per i promemoria di inizio e di scadenza delle date senza orario. Entrambi sono disattivati per impostazione predefinita e restano su questo dispositivo. Per esempio, una scadenza di giovedì può avvisarti alle 09:00 restando una scadenza di tutto il giorno. Gli orari espliciti delle attività hanno la precedenza; valgono comunque gli interruttori delle notifiche e la scelta dell’attività tra Invia/Salta o Solo inizio/Solo scadenza. L’editor mostra l’orario predefinito e ti permette di scegliere Salta. I promemoria in anticipo e quelli ripetuti già esistenti usano lo stesso orario effettivo. Cambiare o disattivare un orario predefinito sostituisce gli avvisi in sospeso senza riproporre quelli passati. Non cambiano date delle attività, disponibilità, regole delle scadenze superate né promemoria di revisione. Dopo un viaggio, i promemoria usano l’ora locale del dispositivo quando i calendari si aggiornano. Durante il salto dell’ora legale l’orario va avanti della differenza; durante un’ora ripetuta si usa la prima occorrenza. Con queste opzioni disattivate resta valido il requisito dell’orario esplicito descritto sotto.

**Prima dell’inizio** aggiunge un avviso facoltativo 5, 15 o 30 minuti, oppure 1 ora, prima di un orario di inizio esplicito. È disattivato per impostazione predefinita. Imposta un orario di inizio, poi scegli l’anticipo nei comandi dei promemoria dell’editor dell’attività. Un inizio alle 15:00 con un anticipo di 30 minuti avvisa alle 14:30; l’inizio vero e la disponibilità dell’attività non cambiano. Cambiare l’inizio ripianifica l’avviso. Togliere l’orario ferma l’avviso ma conserva l’anticipo scelto. Gli inizi senza orario non inviano mai avvisi, e gli avvisi in anticipo già passati non vengono recuperati. Segue la scelta Invia/Salta, le impostazioni dei promemoria di inizio e il permesso per le notifiche. Le notifiche nel browser o nella PWA richiedono comunque che l’app sia in esecuzione; questa opzione non aggiunge la consegna a browser chiuso. Le versioni precedenti non pianificano questo avviso.

**Promemoria in anticipo** aggiunge un avviso prima dell’orario di scadenza di un’attività. Nella sezione Promemoria dell’editor scegli 5, 15 o 30 minuti, 1 ora, 1 giorno, 2 giorni o 1 settimana prima (anche 120 minuti). È disattivato per impostazione predefinita e richiede una scadenza con un orario esplicito; il normale avviso all’orario di scadenza resta attivo. Spostare la scadenza sposta anche l’avviso in anticipo. Le scelte in giorni e settimane mantengono lo stesso orario locale anche con i cambi dell’ora legale. Se al momento in cui lo imposti l’orario dell’anticipo è già passato, non viene inviato un avviso di recupero.

Gli avvisi in anticipo seguono la scelta Invia/Salta dell’attività, le impostazioni dei promemoria di scadenza e il permesso per le notifiche. Togliere l’orario di scadenza smette di pianificarli senza cancellare l’anticipo scelto. Aggiorna tutti i dispositivi per usare questa opzione; le versioni precedenti non pianificano gli avvisi in anticipo.

Le attività con un orario di scadenza possono impostare **Ripeti promemoria** a 5, 10, 15, 30 o 60 minuti dopo il promemoria di scadenza. Con **Ripeti promemoria** disattivato il primo promemoria di scadenza arriva comunque.

**Impostazioni → Notifiche → Promemoria predefiniti delle attività** sceglie **Invia** o **Salta** per le nuove attività. Ogni attività ha **Promemoria di inizio e scadenza**: **Usa predefinito** (che mostra l’effetto attuale), **Invia** o **Salta**. Le attività esistenti mantengono il comportamento precedente finché non scegli di proposito **Usa predefinito**. Il valore predefinito iniziale è Invia.

Scegli **Solo inizio** o **Solo scadenza** per avere un solo promemoria legato a quella data. Con un anticipo scelto, il promemoria anticipato sostituisce l’avviso all’orario della data; i promemoria ripetuti non sono attivi. Per esempio, tieni lunedì alle 16 come inizio e martedì alle 8 come scadenza, scegli **Solo scadenza**, poi **120 min prima**, per avere un solo avviso martedì alle 6. Completare l’attività prima lo annulla. La data scelta deve avere un orario, e valgono comunque i permessi per le notifiche del dispositivo e gli interruttori delle notifiche di inizio e scadenza. I promemoria di revisione restano separati.

**Invia** mantiene il comportamento esistente, compresi i promemoria aggiuntivi in anticipo e ripetuti. Cambiare modalità conserva queste scelte. Aggiorna tutti i dispositivi sincronizzati prima di usare i promemoria selettivi: i client precedenti li saltano e potrebbero perdere la scelta quando modificano l’attività.


Salta ritira i promemoria di inizio e scadenza in sospeso e le loro ripetizioni senza cancellare l’intervallo di ripetizione. I promemoria di revisione, i riepiloghi giornalieri e gli avvisi del Pomodoro sono separati. Invia richiede comunque un orario di inizio o di scadenza esplicito, le notifiche di attività, inizio e scadenza attive e il permesso del dispositivo; non attiva quegli interruttori al posto tuo.

Il valore predefinito segue il gruppo **GTD** della sincronizzazione delle impostazioni; la scelta di ogni attività si sincronizza con l’attività. Gli interruttori delle notifiche del dispositivo restano locali. Aggiorna tutti i dispositivi che sincronizzano per usare l’impostazione predefinita: le versioni precedenti usano l’ultimo valore Invia/Salta salvato, non seguono i cambi successivi del valore predefinito e possono perdere **Usa predefinito** quando salvano un’attività.

### Provare il promemoria di un’attività

1. Modifica un’attività e imposta la sua **scadenza** a qualche minuto da ora. **Solo data** non pianifica un avviso con orario.
2. In **Promemoria di inizio e scadenza** scegli **Invia**. Nella 1.3.6 e nelle precedenti, disattiva **Salta promemoria**.
3. Salva l’attività. In **Impostazioni → Notifiche** attiva le notifiche delle attività e i promemoria di scadenza. Su macOS consenti Mindwtr anche in **Impostazioni di Sistema → Notifiche**.
4. Aspetta l’orario di scadenza. Se hai modificato l’attività su un altro dispositivo, lascia prima che questo computer sincronizzi il nuovo orario.

### Impostazioni

Configura le notifiche nelle Impostazioni:
- Attiva o disattiva le notifiche

**Note sulle piattaforme:**
- **macOS** chiede il permesso per le notifiche la prima volta che le attivi.
- **Linux** richiede un servizio di notifica in esecuzione (GNOME/KDE, ecc.). I pacchetti nativi, compresi `.deb` e AppImage, contattano direttamente quel servizio e non richiedono un portale per le notifiche; Flatpak usa il portale. Se manca un avviso, esporta **Impostazioni → Diagnostica**: `Linux desktop notification submitted` significa che il servizio o il portale ha ricevuto la richiesta, non che sia comparsa una notifica. `Linux desktop notification delivery failed` registra il mancato recapito senza il contenuto dell’attività.

---

## Gestire le attività

### Creare attività

1. Usa il campo di inserimento in fondo a qualsiasi vista a lista
2. Usa la scorciatoia globale da qualsiasi punto
3. Fai clic sull’icona nella tray per la cattura rapida
4. Su Flatpak/Wayland, se la scorciatoia integrata non è disponibile, associa `flatpak run tech.dongdongbh.mindwtr --quick-add` a una scorciatoia personalizzata
5. Scrivi il titolo dell’attività con la sintassi della cattura rapida
6. Premi Invio per aggiungerla

### Modificare attività

- Fai clic su un’attività per aprire il pannello di modifica
- Modifica: titolo, stato, contesti, tag, descrizione, luogo
- Imposta: scadenza, data di inizio, data di revisione, tempo stimato, ricorrenza
- Gestisci le voci della checklist
- Il Markdown della descrizione supporta elenchi puntati e caselle (`- item`, `[ ] item`, `[x] item`)
- Con l’interruttore **Dettagli** della lista attivo, le righe delle attività mostrano la prima riga della descrizione resa in Markdown; espandi una riga per leggere tutta la descrizione
- Scrivi `[[` nelle descrizioni delle attività o nelle note dei progetti per collegare un’altra attività o un altro progetto da un riquadro di scelta
- Questi link servono solo a spostarsi; non sincronizzano lo stato di completamento tra le attività
- Le caselle Markdown nella descrizione sono solo note; non influiscono sulla checklist dell’attività
- Incolla un testo di più righe in una voce della checklist per creare una voce per ogni riga (puntini, numeri e segni `[x]` vengono riconosciuti)
- Assegna un progetto dall’editor, oppure dal menu `⋯` della riga di un’attività: scegli **Progetto…** per spostare l’attività in un progetto o toglierla da quello in cui si trova
- In quella scelta **Progetto…**, scrivi un nome nuovo e scegli **Crea**. Il nuovo progetto viene salvato subito; l’attività si sposta solo quando scegli **Salva**. **Annulla** lascia l’attività invariata e conserva il progetto che hai creato.

### Proprietà delle attività

| Proprietà         | Descrizione                                         |
| ----------------- | --------------------------------------------------- |
| **Stato**         | inbox, next, waiting, someday, done, archived       |
| **Priorità**      | bassa, media, alta, urgente                         |
| **Contesti**      | Etichette di luogo o strumento (per esempio @home, @work) |
| **Tag**           | Etichette di energia o modalità (per esempio #focused, #lowenergy) |
| **Scadenza**      | Quando scade l’attività                             |
| **Data di inizio** | Quando cominciare a lavorarci                      |
| **Data di revisione** | Data di scadenzario per la revisione            |
| **Tempo stimato** | 5 min, 10 min, 15 min, 30 min, 1 h, 2 h, 3 h, 4 h, oltre 4 h |
| **Ricorrenza**    | giornaliera, settimanale, mensile, annuale + strategia |
| **Checklist**     | Voci interne per le attività in più passaggi        |
| **Descrizione**   | Note in Markdown con anteprima                      |
| **Allegati**      | File e link allegati all’attività                   |
| **Luogo**         | Luogo fisico                                        |
| **Assegnatario / Persona** | La persona coinvolta in un’attività (a cui è delegata, che stai aspettando o con cui parlarne); usata dalla vista Persone e dalla ricerca `assigned:` |
| **Progetto**      | Progetto a cui appartiene                           |
| **Sezione**       | Gruppo facoltativo dentro un progetto               |

**Allegati:** il campo **Aggiungi link** accetta sia URL sia percorsi di file locali (per esempio `/home/user/doc.pdf`, `C:\Users\you\file.txt` o `file://...`).

**Collega cartella…** apre una finestra per scegliere una cartella e la collega al progetto o all’attività. Fai clic per aprire la cartella nel Finder o in Esplora file. Il link funziona sul computer in cui hai scelto la cartella.
Per sincronizzazione, pulizia e note audio vedi [Allegati](/it/use/attachments).

### Attività ricorrenti

Quando completi un’attività ricorrente, Mindwtr crea da solo l’istanza successiva con le date aggiornate.

- **Rigida** (predefinita): mantiene un ritmo di calendario fisso.
  Esempio: ogni 5 giorni resta legato al ciclo previsto.
- **Ripeti dopo il completamento**: sposta la scadenza successiva a partire dal momento del completamento.
  Esempio: completi ora, la successiva scade 5 giorni dopo.
- **Termina: Mai / Alla data / Dopo N occorrenze**: scegli se la serie continua per sempre, si ferma in una data precisa o dopo un numero fisso di occorrenze.
  `After N occurrences` conta anche l’attività attuale nel totale della serie.

Nelle liste delle attività l’icona della ricorrenza resta visibile anche quando i dettagli sono nascosti; la descrizione completa del calendario di ripetizione compare nei dettagli dell’attività.

Mindwtr tiene una sola istanza attiva di un’attività ricorrente. Il Calendario mostra quell’istanza quando ha una scadenza o un orario di inizio; le occorrenze future non vengono create in anticipo finché quella attuale non è completata, a meno che non sia attivo **Mostra occorrenze future nel calendario** per un’anteprima solo per pianificare.

Puoi attivarlo nel campo della ricorrenza dell’editor con **Ripeti dopo il completamento**.
Usa la stessa scheda della ricorrenza per impostare una data di fine o un numero di occorrenze quando vuoi che la serie si fermi da sola.


---

## Azioni in blocco

Nella versione di sviluppo, «Organizza in blocco» ti permette di impostare o togliere in modo indipendente la persona e la priorità. «Mantieni il valore attuale» conserva il valore su ogni attività selezionata. Per cambiare anche lo stato delle attività, sceglilo a parte. La priorità compare quando le priorità sono attive.

In **Organizza in blocco**, inizia a scrivere in **Contesti** o **Tag** per scegliere un valore esistente tra i suggerimenti. Separa più valori con le virgole; puoi comunque scrivere un contesto o un tag nuovo. Questi valori vengono aggiunti quando scegli **Applica alle selezionate**.

Scegli **Inbox** come stato in **Organizza in blocco** per rimandare le attività selezionate all’elaborazione. Progetto, note, tag e date restano invariati, a meno che non modifichi anche quei campi.

In **Organizza in blocco**, cerca un progetto o un ambito, oppure scrivi un nome nuovo e scegli **Crea**, senza perdere la selezione delle attività né gli altri campi del modulo. La creazione salva e seleziona la destinazione; le attività si spostano solo dopo **Applica alle selezionate**. Annullare la modifica in blocco lascia invariate le attività e conserva la destinazione che hai creato. Se la creazione non riesce, la selezione e il modulo restano disponibili per riprovare.

Seleziona più attività per eseguire operazioni in blocco:

1. Fai clic su **«Seleziona»** nell’intestazione della lista, oppure usa la selezione con un tasto modificatore
2. Fai clic sulle attività per selezionarle o deselezionarle
3. Usa la barra delle azioni per:
   - **Stato**: cambiare lo stato di tutte le selezionate
   - **Destinazione**: scegliere per tutte le attività selezionate un progetto esistente, direttamente un ambito oppure nessuna destinazione. Scegliere un ambito toglie le attività dai loro progetti; scegliere nessuna destinazione toglie progetto, sezione e ambito senza cambiare lo stato. Spostarle nello stesso progetto mantiene la sezione di ogni attività; spostarle altrove toglie la vecchia sezione.
   - **Aggiungi tag**: aggiungere un tag a tutte le selezionate
   - **Rimuovi tag**: togliere uno o più tag da tutte le attività selezionate
   - **Aggiungi contesto**: aggiungere un contesto a tutte le attività selezionate
   - **Rimuovi contesto**: togliere un contesto da tutte le attività selezionate
   - **Elimina**: eliminare tutte le selezionate
4. Fai clic su **«Fatto»** per uscire dalla selezione

### Ordinamento

Usa il menu dell’ordinamento per ordinare le attività per:
- Predefinito (in base allo stato)
- Scadenza
- Data di inizio
- Data di revisione
- Priorità (dalla più alta, le attività senza priorità per ultime; visibile quando le Priorità sono attive; disponibile anche nei progetti, non in Completate o nell’Archivio)
- Tempo stimato (dal più breve, le attività senza stima per ultime; visibile quando le Stime di tempo sono attive)
- Titolo (in ordine alfabetico)
- Creazione (dalla più vecchia o dalla più recente)
- Data di completamento (solo Completate): dalla più recente, con ciò che non è mai stato completato per ultimo

Dentro un progetto, l’ordinamento scelto viene ricordato per ogni progetto e si sincronizza con gli altri dispositivi. I progetti senza un ordinamento scelto usano l’ordine manuale, e il riordino con il trascinamento resta disponibile finché un progetto è su Predefinito.

---

## Contesti e tag gerarchici

Organizza con contesti e tag annidati:

| Esempio          | Corrisponde a                   |
| ---------------- | ------------------------------- |
| `@work`          | `@work`, `@work/meetings`, ecc. |
| `@work/meetings` | Solo `@work/meetings`           |
| `#health`        | `#health`, `#health/diet`, ecc. |

Filtrare per un contesto genitore include tutti i figli.

---

## Scorciatoie da tastiera

Mindwtr offre le combinazioni di tasti predefinite **Standard** (stile Gmail/Todoist), **Vim** ed **Emacs**. Cambiale in **Impostazioni → Avanzate → Tastiera e finestra**.

L’elenco completo è in [Scorciatoie da tastiera](/it/use/keyboard-shortcuts).

**Riepilogo (Standard):**
- `/`: apre la ricerca
- `?`: mostra l’aiuto sulle scorciatoie
- `gi`: va alla Inbox
- `gn`: va a Prossimi passi
- `gf`: va ad Adesso
- `j/k`: sposta la selezione in basso/in alto
- `Enter`: apre l’attività selezionata
- `Shift+Enter`: modifica l’attività selezionata
- `e`: segna come completata / non completata
- `x`: seleziona / deseleziona l’attività per le azioni in blocco
- `#`: elimina l’attività
- `z`: annulla l’ultimo completamento o eliminazione

**Riepilogo (Vim):**
- `j/k`: sposta la selezione in basso/in alto
- `Enter`: apre l’attività selezionata
- `e`: modifica l’attività selezionata
- `x`: segna o toglie il completamento
- `dd`: elimina l’attività
- `yy` copia il titolo dell’attività selezionata; `yi` copia titolo e descrizione come testo semplice. Senza descrizione, `yi` copia solo il titolo. Queste scorciatoie sono disponibili in modalità Vim, fuori dai campi di testo e dalle finestre di dialogo.

`Ctrl+Z` / `Cmd+Z` annulla l’ultimo completamento o l’ultima eliminazione di un’attività con ogni combinazione.

Con ogni combinazione, `s` seguito da una lettera imposta direttamente lo stato dell’attività selezionata (`si` Inbox, `sn` Prossimo passo, `sw` In attesa, `ss` Prima o poi, `sd` Completata, `sa` Archiviata) e mostra un messaggio con l’annullamento. `Insert` salta al campo di aggiunta delle attività (o apre la cattura rapida dove una lista non lo ha).

---

## Impostazioni

Apri le Impostazioni dalla barra laterale.

### Generali
- **Aspetto**: Sistema, Chiaro, Scuro, E-Ink, Nord, Catppuccin Macchiato, Dracula, Gruvbox Light, Gruvbox Dark, Seppia o OLED / Mezzanotte. Scegli **Sistema (chiaro / OLED scuro)** per avere la normale tavolozza chiara in modalità chiara e OLED in modalità scura. **OLED / Mezzanotte** resta nero in entrambe le modalità.
- **Carattere**: scegli un qualsiasi carattere installato su questo computer, oppure tieni quello predefinito dell’app. Fai clic sul campo per scorrere l’elenco o inizia a scrivere per restringerlo. L’elenco viene dal sistema operativo, e un carattere scelto e poi disinstallato torna a quello predefinito.
- **Densità**: righe delle liste Comode, Compatte o Condensate
- **Lingua**: 24 lingue: inglese, cinese (semplificato), cinese (tradizionale), hindi, spagnolo, arabo, francese, portoghese (Brasile), russo, tedesco, giapponese, persiano, vietnamita, turco, coreano, italiano, polacco, olandese, ceco, svedese, danese, ungherese, ucraino e indonesiano
- **Viste della barra laterale**: nascondi le voci della barra laterale che non usi, come Prima o poi, Calendario o Kanban, oppure attiva **Prossimi passi** come voce a sé sotto Elenchi (spenta per impostazione predefinita). Inbox e Progetti restano sempre visibili. La scelta vale solo per questo dispositivo, e le viste nascoste conservano i loro dati e si raggiungono comunque dalla ricerca. Un avvio normale apre la Inbox se la vista che Mindwtr aprirebbe è nascosta. Un link esplicito a una vista apre comunque la sua destinazione.

### Notifiche

**Promemoria attività:**
- Attiva o disattiva le notifiche delle attività per scadenze e orari di inizio

**Riepilogo giornaliero:**

I riepiloghi del mattino e della sera hanno interruttori propri. Funzionano anche quando **Promemoria attività** è disattivato; il permesso per le notifiche resta necessario.

- **Briefing mattutino**: riepilogo di ciò che scade oggi, delle attività scadute e delle scelte di oggi
- **Revisione serale**: invito a rivedere e chiudere la giornata
- Imposta gli orari (per esempio 9:00 e 20:00)

**Revisione settimanale:**
- **Promemoria**: ricevi ogni settimana una notifica per iniziare la revisione
- **Giorno e ora della revisione**: scegli quando ricevere il promemoria

### GTD
- **Archivia automaticamente le attività completate**: sposta da sole le attività da Completate ad Archiviate dopo un certo numero di giorni (predefinito: 7 giorni), oppure scegli **Mai** per tenere le attività finite in Completate. Ridurre il ritardo archivia subito le attività completate già più vecchie del nuovo limite. Altrimenti il controllo avviene a ogni avvio dell’app, e correggere l’ora di completamento di un’attività con una più vecchia del limite la archivia subito.
- **Limite delle scelte di oggi**: scegli quante attività si possono segnare tra le scelte di oggi
- **Funzionalità**: segnali facoltativi da attivare quando servono:
  - **Priorità**: mostra un indicatore di priorità sulle attività
  - **Matrice di Eisenhower**: mostra le priorità come i quattro quadranti di Eisenhower e aggiunge ad Adesso il raggruppamento a matrice (compare quando Priorità è attiva). Leggi [Matrice di Eisenhower](/it/use/eisenhower-matrix).
  - **Stime di tempo**: aggiunge un campo durata per organizzare il tempo a blocchi. L’editor elenca le durate standard più la scelta **Personalizzata**, in cui scrivi la tua, per esempio `2h30`. Non c’è un’impostazione per scegliere quali durate elencare.
- **Elaborazione Inbox**: mantieni l’elaborazione guidata della Inbox, utile per insegnare GTD, oppure passa per impostazione predefinita alla modalità **Rapida**, un flusso compatto in una sola schermata
  - Scegli se mostrare la scorciatoia dei 2 minuti, chiedere subito il progetto, includere contesti e tag, permettere la pianificazione e offrire Riferimento durante l’elaborazione
- **Layout editor attività**: scegli quali campi mostrare per impostazione predefinita, sposta i campi tra le sezioni e riordinali
  - Scegli come si apre l’editor: **Nella lista** sostituisce la riga dell’attività durante la modifica, oppure apre un pannello accanto alla lista in una finestra larga; **In una finestra** lascia la lista al suo posto
  - Puoi spostare campi come **Scadenza** in **Pianificazione** e scegliere quali sezioni sono espanse in partenza
- **Gestisci**: mantieni da un unico punto i dati riutilizzabili
  - Modifica **Ambiti**, **Persone**, **Contesti** e **Tag** senza doverli cercare nelle singole attività
  - Le persone conservano nomi riutilizzabili, note e link di riferimento per il lavoro delegato e i suggerimenti
  - Dove creare ambiti e persone mentre li assegni è spiegato in [Ambiti e persone](/it/use/areas-people)

### Dati e sincronizzazione

**Backend di sincronizzazione:**
- **Sincronizzazione cloud**: Dropbox nelle versioni compatibili, più iCloud su macOS dove disponibile
- **Sincronizzazione cartella / file**: sincronizzazione tramite un file JSON o una cartella condivisi (Google Drive, Syncthing, OneDrive, ecc.)
- **Avanzate / server personalizzato**: WebDAV o Mindwtr Cloud self-hosted

**Opzioni di sincronizzazione impostazioni:**
- Scegli quali preferenze sincronizzare tra i dispositivi (tema, lingua e formato della data, impostazioni GTD predefinite, URL dei calendari esterni, impostazioni dell’IA, filtri salvati)
- Chiavi API, URL personalizzati degli endpoint IA (compreso quello del riconoscimento vocale), parametri aggiuntivi delle richieste e percorsi dei modelli locali non vengono mai sincronizzati; inserisci un endpoint personalizzato una volta su ogni dispositivo

**Stato della sincronizzazione:**
- In fondo alla barra laterale compaiono l’ora dell’ultima sincronizzazione e lo stato online/offline

Per WebDAV configura:
- URL del server (URL della cartella; Mindwtr salva `data.json` al suo interno)
- Nome utente e password

La configurazione dettagliata è in [Dati e sincronizzazione](/it/data-sync/).

**Spazi di lavoro**: tieni liste di attività separate sullo stesso computer, per esempio Personale e Lavoro. Ogni spazio di lavoro ha attività, allegati, server di sincronizzazione, credenziali e impostazioni propri, quindi nulla di uno arriva al server dell’altro. Aggiungine uno in **Impostazioni → Dati → Spazi di lavoro**. Con due o più spazi, sopra il filtro per ambito della barra laterale compare un selettore degli spazi di lavoro, e il titolo della finestra mostra il nome dello spazio aperto. Si apre uno spazio di lavoro alla volta. Cambiare spazio salva le modifiche e riavvia Mindwtr; non aspetta una sincronizzazione. Solo lo spazio aperto sincronizza e invia promemoria. Eliminare uno spazio di lavoro cancella da questo computer le sue attività, i suoi allegati e le sue impostazioni e lascia invariato il suo server di sincronizzazione. Il server MCP e la riga di comando aprono lo spazio di lavoro predefinito; per un altro, passa il suo `mindwtr.db` (mostrato come **Cartella dei dati** nella sua riga) con `--db`. La sincronizzazione iCloud è disponibile solo nello spazio di lavoro predefinito.

L’avviso sulla sincronizzazione HTTP si può chiudere per quella destinazione su questo dispositivo. Una destinazione diversa mostra di nuovo l’avviso, e le impostazioni di sincronizzazione indicano comunque l’uso di HTTP. Chiudere l’avviso non abilita connessioni non sicure e non cifra la connessione.

### Avanzate
- **Tastiera e finestra**: combinazione di scorciatoie (Standard, Vim o Emacs), decorazioni della finestra, comportamento alla chiusura, icona nella tray e **Avvia all’accesso**. Fai clic sulla scheda per aprirla.
- **Riservatezza** (Windows e macOS): **Blocco app** chiede Windows Hello, oppure Touch ID o la password del Mac, quando Mindwtr si apre. Attivarlo lo chiede prima una volta. **Richiedi lo sblocco** stabilisce quanto tempo Mindwtr può restare in background, o aperto senza input da tastiera o mouse, prima di bloccarsi: **Subito**, **Dopo 1 minuto**, **Dopo 5 minuti** o **Dopo 15 minuti**. Bloccalo tu con `Ctrl+Shift+L` (`Cmd+Shift+L` su macOS) o con **Blocca Mindwtr** nel menu della tray. Mentre è bloccato, il suggerimento della tray e i promemoria non mostrano titoli di attività, la cattura rapida apre la schermata di blocco, e le modifiche non salvate restano come erano. Il blocco nasconde solo la finestra dell’app: il widget di macOS, l’[API locale](/it/power-users/local-api) e il [server MCP](/it/power-users/mcp) possono comunque leggere i tuoi dati. Se Windows Hello o Touch ID non sono più disponibili sul computer, la schermata di blocco offre **Disattiva il blocco dell’app**. L’impostazione appartiene a questo computer e vale per tutti gli spazi di lavoro. Linux non la ha.

### Informazioni
- Informazioni sulla versione
- Controllo degli aggiornamenti
- **Invia feedback** per segnalare bug, chiedere funzioni o mandare altre note, quando la versione ha il feedback attivo. Puoi indicare un’email per la risposta, se vuoi essere ricontattato.
- Link al sito web e a GitHub

---

## Vedi anche

- [Installazione su computer](/it/start/desktop-installation)
- [Scorciatoie da tastiera](/it/use/keyboard-shortcuts)
- [Dati e sincronizzazione](/it/data-sync/)

## Creare un progetto da una checklist {#checklist-project-conversion}

**Crea progetto da attività** offre **Trasforma gli elementi della checklist in attività del progetto** quando l’attività ha una checklist. Parte ogni volta senza spunta. Lascialo spento per tenere l’attività originale e la sua checklist dentro il progetto.

Se lo scegli, ogni voce della checklist diventa un’attività in un nuovo progetto, mantenendo l’ordine e la spunta. Le voci spuntate restano completate, senza una data di completamento inventata. Note, allegati, date di inizio, scadenza e revisione e tag passano al progetto; le nuove attività conservano tag, contesti, priorità ed energia. La presenza tra le scelte di oggi non viene copiata. L’attività originale va nel Cestino. Scegli un nome di progetto diverso se quel nome esiste già nell’ambito.

La trasformazione è disponibile per le attività nella Inbox, in Prossimo passo e completate, con l’eventuale progetto di appartenenza attivo. Ricorrenza, date relative, promemoria ripetuti, date con orario e promemoria, persone assegnate, luoghi, stime di tempo e tempo registrato vanno prima tolti, oppure tenuti sull’attività originale lasciando spenta la trasformazione. La finestra spiega perché la trasformazione non è disponibile.

**Annulla** ripristina l’attività originale ed elimina il progetto e le attività generati solo finché restano invariati. Modifiche successive o attività aggiunte impediscono all’annullamento di sovrascrivere il lavoro. Un salvataggio non riuscito può riprovare la stessa trasformazione senza creare doppioni. L’estrazione di singole voci della checklist non è compresa.

## Aggiungere un elemento della Inbox a una checklist {#inbox-to-checklist}

Fai clic destro su un elemento della Inbox, scegli **Aggiungi alla checklist…** e poi un’attività. L’elemento diventa una voce non spuntata nella checklist di quell’attività, e l’elemento della Inbox va nel Cestino. **Annulla** nel messaggio rimette tutto com’era. L’azione compare solo per un elemento della Inbox che è soltanto un titolo. Se ha note, allegati, date, tag, contesti, un progetto, un promemoria o altri dettagli, l’azione resta nascosta, così non si perde nulla. Un ambito che Mindwtr ha compilato come ambito predefinito di cattura non conta. Le attività che hanno già una checklist sono elencate per prime.

Le scelte del progetto elencano prima i progetti attivi, poi quelli Prima o poi e In attesa sotto l’intestazione **Prima o poi / In attesa**.

## Riepilogo della sessione nella Inbox

Dopo aver completato attività dalla Inbox su computer, espandi **Completate in questa sessione**, sotto gli elementi rimasti, per vedere che cosa hai appena sistemato. Il gruppo parte compresso. Mostra solo i completamenti riusciti fatti dalla Inbox nello spazio di lavoro attuale; gli altri completamenti non compaiono.

Queste attività restano completate, non contano nella Inbox e non tornano all’elaborazione. Annullare il completamento, riaprire o eliminare un’attività la toglie dal riepilogo. Il riepilogo è temporaneo: si azzera quando ricarichi o cambi spazio di lavoro e non è una cronologia sincronizzata.
