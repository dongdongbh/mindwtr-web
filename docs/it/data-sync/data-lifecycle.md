# Ciclo di vita dei dati

Una domanda che torna spesso: che cosa fa crescere `data.json`, che cosa lo riduce, e serve una pulizia manuale? Risposta breve: non serve nessuna pulizia manuale. Ecco come funziona.

## Dove vivono i tuoi dati

La fonte di verità locale è un **database SQLite** nella cartella dei dati dell’app. Il file `data.json` che vedi nella cartella di sincronizzazione è un’**istantanea** che l’app riscrive a partire da quel database. È il contenuto della sincronizzazione e un backup leggibile da una persona, non un registro a cui si aggiungono righe.

Poiché viene riscritto, la sua dimensione può anche *diminuire* da un’esecuzione all’altra: le tracce di eliminazione scadute e gli elementi eliminati definitivamente semplicemente non vengono più scritti. Eliminare `data.json` non «compatta» nulla; l’app rigenera la stessa istantanea dal database.

## Che cosa lo fa crescere

- Attività attive, completate e archiviate (per impostazione predefinita la cronologia resta ricercabile)
- Progetti, sezioni, ambiti, persone e filtri salvati
- I **metadati** degli allegati (qualche centinaio di byte per allegato; il contenuto dei file sta a parte in `attachments/`)
- Le tracce degli elementi eliminati, conservate perché gli altri dispositivi vengano a sapere delle eliminazioni

## Che cosa lo riduce da solo

- **Scadenza delle tracce di eliminazione**: le registrazioni delle eliminazioni vengono tolte dopo il periodo di conservazione (90 giorni per impostazione predefinita).
- **Svuotamento del Cestino**: l’eliminazione definitiva (di un singolo elemento o di tutto il Cestino) toglie subito i dati e lascia solo una traccia di eliminazione fino alla fine del periodo di conservazione.
- **Pulizia degli allegati**: i metadati degli allegati orfani e i trasferimenti in sospeso ormai vecchi vengono tolti con un numero limitato di tentativi (in Impostazioni → Dati c’è anche una pulizia manuale).
- **Conservazione dell’archivio facoltativa**: Impostazioni → Dati → Conservazione dell’archivio è impostata per impostazione predefinita su **Mai**. Un numero intero positivo di giorni, confermato, elimina definitivamente dopo quel periodo le attività e i progetti archiviati idonei. Attivarla o accorciarla richiede una conferma; gli archivi più vecchi che ricevono una data ora hanno un periodo completo, e i progetti attivi, i contenuti più recenti e le modifiche contemporanee impediscono una pulizia anticipata. Questa impostazione e i segni di eliminazione si sincronizzano, ma i backup e la cronologia del provider sono un’altra cosa.

## Perché un solo file invece di un archivio separato

Le attività archiviate restano di proposito nello stesso documento sincronizzato. I backend basati su file (WebDAV, cartelle, Dropbox) caricano i file in modo indipendente. Dividere i dati attivi e quelli archiviati in più file renderebbe archiviare e togliere dall’archivio un’operazione su due file, che potrebbe applicarsi solo a metà e divergere tra i dispositivi. Un solo documento si unisce come un’unica unità indivisibile. L’ottimizzazione dei dati a lungo termine è prevista come sincronizzazione incrementale dei singoli elementi, sopra i metadati di revisione esistenti, non come più file. Le regole di unione sono in [Algoritmo di sincronizzazione](/it/data-sync/sync-algorithm).

## Che cosa aspettarsi in pratica

Anni di uso normale delle attività arrivano a qualche centinaio di kilobyte, fino a pochi megabyte: poca cosa rispetto alla cartella `attachments/`, se alleghi file o audio. Se l’istantanea ti sembra grande: svuota il Cestino, avvia la pulizia degli allegati in **Impostazioni → Dati** e controlla `attachments/` prima di preoccuparti del JSON.
