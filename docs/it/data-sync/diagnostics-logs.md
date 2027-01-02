# Diagnostica e log

Mindwtr ha un registro diagnostico integrato che aiuta a risolvere problemi di sincronizzazione e chiusure improvvise. I log restano **solo in locale** e i valori sensibili vengono **oscurati** prima della scrittura.

---

## Registrare con dati di esempio {#record-with-sample-data}

Scegli **Impostazioni → Dati → Apri la sandbox** per provare Mindwtr con attività e progetti fittizi. Resta visibile un avviso della sandbox, con le azioni per azzerare i dati di esempio o uscire. Su dispositivo mobile l’avviso compatto mostra **Sandbox**, **Ripristina** ed **Esci**.

L’opzione si trova vicino a Diagnostica. Prima di entrare, una conferma spiega la sandbox; scegli **Annulla** per restare nel tuo spazio di lavoro personale.

Lo spazio di lavoro di esempio contiene attività in stati diversi, ambiti, progetti e sezioni, attività ricorrenti, checklist, note, tag, contesti, persone ed esempi di date e priorità. Puoi modificare gli esempi mentre registri. Le modifiche sono temporanee; azzerare ricarica l’insieme di esempio originale.

Nelle versioni successive alla v1.3.2, le Impostazioni della sandbox permettono anche di cambiare temporaneamente le preferenze dell’editor delle attività, della visualizzazione e di data e ora. Su computer c’è anche la modalità di apertura dell’editor; su dispositivo mobile i layout predefiniti dell’editor. Queste impostazioni vengono scartate quando esci. Nella sandbox non sono disponibili la sincronizzazione, le integrazioni e i comandi del dispositivo.

Il contenuto di esempio è disponibile in inglese, tedesco, francese, spagnolo, russo e cinese semplificato. Segue la lingua dell’app; per le altre lingue si usa l’inglese.

Il tuo database personale resta separato. Uscire dalla sandbox ti riporta lì, e anche riavviare dopo aver aperto la sandbox ti riporta nel tuo spazio di lavoro personale. L’ingresso aspetta che la sincronizzazione attiva e le scritture locali finiscano, e blocca i nuovi tentativi di sincronizzazione in primo piano durante il passaggio. Se l’attesa scade o un salvataggio non riesce, resti nel tuo spazio di lavoro personale. Le modifiche nella sandbox non si sincronizzano e non aggiornano widget, Watch, promemoria, calendari esterni o integrazioni di cattura.

I dati di esempio potrebbero non riprodurre un bug causato dalle tue particolari attività, dai tuoi allegati o dalla tua cronologia di sincronizzazione. Controlla una registrazione prima di condividerla: la sandbox non nasconde le notifiche del sistema operativo né le altre app.

---

## Attivare il log di debug

### Computer
1. Apri **Impostazioni → Dati**
2. Attiva **Log di debug**
3. Riproduci il problema

**Versioni di rilascio con diagnostica:** gli strumenti per sviluppatori e il log aggiuntivo sono disponibili solo se
l’app per computer è stata compilata con la funzione `diagnostics`.

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Dispositivi mobili
1. Apri **Impostazioni → Dati**
2. Attiva **Log di debug**
3. Riproduci il problema

---

## Condividere o cancellare i log

### Computer
- Usa **Salva log** in **Impostazioni → Dati → Diagnostica** per salvare una copia del log, poi allega quel file (v1.3.2 e successive)
- Il percorso del file di log è mostrato nella stessa schermata; nelle versioni precedenti allega il file che si trova in quel percorso
- Dalla stessa schermata puoi cancellare i log

### Dispositivi mobili
- Usa **Condividi log** per esportare un file di log
- Usa **Cancella log** per eliminare le voci vecchie

---

## Posizioni predefinite dei log (computer)

| Piattaforma | File di log |
| --- | --- |
| Linux | `~/.local/share/mindwtr/logs/mindwtr.log` |
| Windows | `%APPDATA%/mindwtr/data/logs/mindwtr.log` |
| Windows (Microsoft Store) | `%LOCALAPPDATA%/Packages/<package>/LocalCache/Roaming/mindwtr/data/logs/mindwtr.log` |
| macOS | `~/Library/Application Support/mindwtr/data/logs/mindwtr.log` |

Le righe di Windows e macOS valgono per la v1.3.2 e successive. Prima della v1.3.2 la cartella `logs` stava direttamente nella cartella `mindwtr`, per esempio `%APPDATA%/mindwtr/logs/mindwtr.log`. Su Linux non è cambiato nulla.

---

## Che cosa viene registrato

- Errori e passaggi della sincronizzazione
- Riepiloghi dei conflitti: le unioni che hanno risolto conflitti vengono sempre scritte in `mindwtr.log`, anche con il log di debug spento, così le risoluzioni restano verificabili in seguito. Queste voci sempre attive contengono gli ID degli elementi, i nomi dei campi cambiati e quale parte ha vinto; il contenuto degli elementi (titoli, note) non viene mai scritto.
- Errori imprevisti durante l’esecuzione

Su dispositivo mobile, un errore JavaScript fatale può lasciare una registrazione locale dell’arresto (fino a 16 KiB), anche con il log di debug spento. Conserva l’ora, la versione dell’app e della build, la piattaforma, i dettagli tecnici dell’errore riconosciuti e un numero limitato di righe dello stack; i messaggi non riconosciuti vengono omessi per la privacy. Al successivo avvio riuscito, la registrazione viene aggiunta al log. Usa **Condividi log**, oppure includi esplicitamente la diagnostica con il feedback, per condividerla; nulla viene caricato in automatico. **Cancella log** elimina anche la registrazione dell’arresto conservata. La registrazione è fatta al meglio delle possibilità e non copre gli arresti nativi, le chiusure forzate dal sistema o gli errori che avvengono prima che parta il gestore degli errori.

I valori sensibili (chiavi API, token, password, URL con credenziali) vengono oscurati in automatico.

---

## Pagine collegate

- [Domande frequenti](/it/start/faq)
- [Dati e sincronizzazione](/it/data-sync/)
