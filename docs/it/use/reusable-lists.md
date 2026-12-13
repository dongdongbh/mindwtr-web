# Liste riutilizzabili (modelli)

Mindwtr supporta checklist riutilizzabili per le cose che ripeti senza un calendario fisso (valigia, spesa, preparativi per un viaggio).

## Tre modi di farlo

### Duplicare (modelli)
Usalo quando ogni volta vuoi una copia nuova.

Esempio: **Lista per la valigia**

1. Tieni un’attività principale in Prima o poi
2. Duplicala quando prepari un viaggio
3. Modifica la copia senza toccare l’originale

Che cosa azzera la duplicazione:

- il completamento viene tolto, e la copia di un’attività completata o archiviata finisce nella **Inbox** per essere elaborata di nuovo
- la copia viene tolta dalle Scelte di oggi
- i file allegati restano indietro; i link vengono copiati
- la copia diventa un’attività nuova, con nuovi ID per checklist e allegati

Che cosa conserva: titolo, descrizione, progetto, sezione, ambito, contesti, tag, date di inizio, scadenza e revisione. Un’attività ricorrente mantiene la sua regola ma avvia una propria serie indipendente, quindi completare una copia non fa più avanzare l’altra.

Dalla v1.3.8, duplicare una singola attività o un riferimento conserva le voci spuntate della checklist. Per partire con tutto da spuntare, usa **Reimposta checklist** sulla copia. Le versioni precedenti azzeravano la checklist durante la duplicazione.

### Reimpostare la checklist
Usalo quando vuoi di nuovo la stessa lista.

Esempio: **Spesa**

1. Spunta le voci mentre fai la spesa
2. Tocca **Reimposta checklist**
3. Riusala la volta successiva

Che cosa fa la reimpostazione:

- toglie la spunta a tutte le voci della checklist
- aggiorna l’attività stessa invece di crearne una seconda copia
- riapre l’attività se era già stata segnata come completata

### Duplicare un progetto (modelli con più attività)
Usalo quando il modello è un intero progetto e non una singola checklist.

Esempio: **Avvio di un nuovo cliente**

1. Tieni un progetto principale con le sue sezioni e attività
2. Duplica il progetto quando arriva un nuovo cliente
3. Lavora sulla copia; l’originale resta intatto

Che cosa azzera la duplicazione di un progetto:

- la copia si chiama `<Project> (Copy)` e finisce in fondo allo stesso ambito, senza essere selezionata
- ogni attività copiata torna a **Prossimo passo** (i riferimenti restano riferimenti), con le date di inizio, scadenza, revisione e completamento cancellate
- le voci delle checklist nelle attività copiate partono senza spunta, e nulla finisce nelle Scelte di oggi
- gli allegati vengono copiati sia nel progetto sia nelle sue attività, e vengono caricati di nuovo alla sincronizzazione successiva

Che cosa conserva: note, ambito, tag, colore e stato del progetto, più tutta la struttura delle sezioni, con ogni attività che torna nella sezione da cui proviene. La scadenza e la data di revisione del progetto vengono riportate così come sono: a differenza delle date delle attività non vengono cancellate, quindi controllale nella copia. Le attività e le sezioni eliminate non vengono copiate.

## Dove trovarli

- **Dispositivi mobili:** editor dell’attività → **Duplica attività** o **Reimposta checklist**
- **Computer:** menu delle azioni dell’attività. Anche le righe completate in **Completate** e **Archiviate** hanno un pulsante di copia che compare quando ci passi sopra.
- **Progetti:** su computer, clic destro su un progetto nella barra laterale, oppure **Duplica** nel menu **...** dell’intestazione del progetto. Su dispositivo mobile, scorri verso destra la riga di un progetto, oppure usa **Duplica** nella scheda dei dettagli del progetto.

## Quale scegliere

- Usa **Duplica attività** per i preparativi di un viaggio, le checklist di avvio o tutto ciò in cui ogni volta servono note e tempi propri.
- Usa **Reimposta checklist** per la spesa, le manutenzioni periodiche o altre liste in cui la stessa attività resta utile nel tempo.
- Se la lista ha anche date, ricorrenze o note specifiche di un progetto, di solito duplicare è la scelta più sicura.

## Suggerimenti

- Tieni la versione principale in **Prima o poi** o in un progetto poco affollato, così non ingombra le liste di ogni giorno.
- Dai alle attività che usi come modello nomi evidenti, come `Packing List (Template)`, se le duplichi spesso.
- Se una checklist comincia a richiedere scadenze o ricorrenze per ogni voce, dividila in attività separate invece di sovraccaricare una sola lista riutilizzabile.

## Riordinare una checklist su dispositivo mobile

Dalla v1.3.8, l’editor delle checklist su dispositivo mobile ha una maniglia accanto a ogni voce. Tieni premuta la maniglia e trascinala per spostare una voce; avvicinandoti al bordo, una lista lunga scorre. Le azioni della voce offrono anche **Sposta in cima**, **Sposta in fondo** e **Aggiungi elemento sotto**. Testo e spunte si spostano con la voce. Usa **Salva** per tenere le modifiche o **Scarta** per tenere la versione salvata.

## Ripetere un progetto dopo il completamento (in arrivo)

Nei dettagli del progetto scegli quanto aspettare dopo il completamento. Inserisci un numero, scegli **Giorni**, **Settimane**, **Mesi** o **Anni**, poi salva. Per una routine ogni quattro mesi, scegli **4 mesi**. Completa i passi, poi scegli **Completa progetto**. Mindwtr tiene nella cronologia il ciclo concluso e prepara il successivo con le stesse sezioni, lo stesso ordine delle attività e la stessa sequenza. Le sue attività diventano disponibili alla nuova data di inizio.

Disattiva le ripetizioni delle singole attività prima di attivare la ripetizione del progetto. Il nuovo ciclo parte con le checklist senza spunte e date nuove. Riaprire il ciclo concluso mantiene il ciclo successivo, comprese le modifiche che gli hai fatto.
