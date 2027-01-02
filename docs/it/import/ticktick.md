# Importazione da TickTick

Mindwtr può importare i backup di TickTick, così puoi passare a Mindwtr senza ricostruire a mano il tuo sistema.

Origini supportate:

- un backup **CSV** di TickTick
- un backup **ZIP** di TickTick che contiene l’esportazione CSV

L’importazione è disponibile su computer e dispositivi mobili da **Impostazioni -> Dati -> Importa da TickTick**.

## Esportare da TickTick

TickTick crea i backup dall’app web (i nomi dei menu qui sotto sono quelli dell’interfaccia inglese di TickTick):

1. Apri TickTick in un browser e accedi.
2. Fai clic sul tuo avatar nell’angolo in alto a sinistra.
3. Apri **Settings -> Account -> Backup & Import**.
4. Scegli **Generate Backup**.
5. Salva il file CSV o ZIP scaricato da TickTick.

Poi apri **Importa da TickTick** in Mindwtr e scegli quel file.

## Che cosa viene importato

Mindwtr converte i backup di TickTick nel proprio modello, dando la precedenza a GTD:

- le cartelle di TickTick diventano **ambiti di Mindwtr**
- le liste di TickTick diventano **progetti di Mindwtr**
- le attività madri e le righe figlie possono diventare **attività con checklist**
- il contenuto delle checklist viene conservato come voci di checklist
- i tag di TickTick diventano **tag di Mindwtr**
- le priorità vengono convertite quando ci sono
- scadenze, date di inizio, date di tutto il giorno e fusi orari vengono conservati quando si possono leggere in modo sicuro
- le regole di ripetizione supportate vengono importate come ricorrenze di Mindwtr
- lo stato completato e archiviato viene conservato quando c’è
- le note e il contenuto delle attività vengono conservati nella descrizione

Le attività attive importate restano disponibili per l’elaborazione GTD, invece di essere forzate in uno stato che Mindwtr non può ricavare dal backup.

## Come si importa

1. Apri **Importa da TickTick**
2. Scegli un backup CSV o ZIP di TickTick
3. Controlla il riepilogo dell’anteprima
4. Conferma l’importazione

Prima dell’importazione, quando è supportato, Mindwtr salva uno snapshot di ripristino dei tuoi dati locali attuali.

Dopo l’importazione:

- vengono creati ambiti e progetti nuovi quando serve
- attività, checklist, tag, date e ricorrenze vengono aggiunti dal backup
- compaiono avvisi per le righe saltate, le voci dell’archivio non supportate o i campi che Mindwtr non ha potuto convertire in sicurezza

## Note sui backup di TickTick

I backup di TickTick contengono righe di metadati prima della vera intestazione del CSV. Mindwtr riconosce da solo l’intestazione vera, quindi non dovresti dover modificare prima il file.

Mindwtr salta:

- i file ZIP annidati
- i file che non sono CSV dentro l’archivio
- le righe malformate che non può interpretare in sicurezza

I backup di TickTick non contengono tutto lo stato dell’app. Allegati e alcuni dettagli di presentazione propri dell’app potrebbero dover essere spostati a mano.

## Suggerimenti

- Conserva il backup originale di TickTick finché non hai verificato l’importazione
- Parti dal backup completo, ma usa l’anteprima per controllare che la conversione sembri giusta
- Se importi due volte lo stesso backup, potresti duplicare le attività
- Usa [Importare dati da altre app](/it/import/) se ti serve una strada alternativa per un’altra app

Vedi anche [Dati e sincronizzazione](/it/data-sync/) e [Backup e ripristino](/it/data-sync/backup-restore).

