# Risoluzione dei problemi per sviluppatori

Questa pagina raccoglie i problemi più comuni dello sviluppo in locale e la strada più breve per diagnosticarli.

---

## Problemi di dipendenze e workspace

### `bun install` fallisce o i pacchetti sembrano non allineati

- Esegui `bun install` dalla radice del repository, non dalla sottocartella di un’app.
- Prima di cercare errori nel codice, togli di mezzo le ipotesi superate sul lockfile.
- Se le versioni sono appena state aumentate, assicurati che `bun install` sia stato completato dopo lo script di aumento.

### TypeScript non trova i pacchetti del workspace

- Controlla di eseguire i comandi dalla radice del repository, a meno che la documentazione del pacchetto non dica altrimenti.
- Esegui di nuovo `bun install`.
- Verifica che il filtro del pacchetto corrisponda al nome nel workspace (`@mindwtr/core`, `mindwtr`, `mindwtr-cloud`, `mindwtr-mcp`).

---

## Problemi di build dell’app per computer

### La build di Tauri fallisce su Linux

Prerequisiti che mancano spesso:

- Toolchain di Rust
- Pacchetti di sviluppo di WebKitGTK
- Pacchetti di sviluppo di OpenSSL
- Pacchetti di sviluppo di GTK

Vedi la [Guida per sviluppatori](/it/developers/developer-guide) per i comandi di installazione di ogni piattaforma.

### L’app per computer parte ma manca la diagnostica

La diagnostica nelle versioni di rilascio è disponibile solo quando l’app viene compilata con la feature `diagnostics`:

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Confusione sui percorsi di dati o configurazione dell’app per computer

Vedi [Dati e sincronizzazione](/it/data-sync/) per i percorsi del database, del JSON e della configurazione in ogni sistema operativo, e per le schermate delle Impostazioni nell’app.

---

## Problemi di sviluppo per dispositivi mobili

### Il bundle core dell’host manca o non è aggiornato

Tutte e due le app native per dispositivi mobili caricano un bundle JavaScript generato (`core-host.js`), costruito da `packages/core`:

- **Android (`apps/android-native`):** esegui `node apps/android-native/scripts/build-bundle.mjs` dalla radice del repository prima di avviare Gradle, se `core-host.js` manca o se il codice del core è cambiato.
- **iOS (`apps/ios-native`):** su macOS, esegui `bun apps/ios-native/scripts/build-bundle.mjs` o `bash apps/ios-native/scripts/validate.sh` dalla radice del repository per rigenerare `Resources/core-host.js` e `Resources/label-keys.json`.

### La build nativa Android fallisce su NDK o CMake

- `apps/android-native` compila il blocco condiviso in C++ per la sincronizzazione dei file (`apps/mobile/modules/sync-file-lock/android/src/main/cpp`) in `libsync-file-lock.so`.
- Installa nell’Android SDK l’Android NDK `27.1.12297006` (`ndk;27.1.12297006`) e CMake `3.22.1` (`cmake;3.22.1`), e verifica che il percorso dell’SDK sia configurato prima di eseguire `./gradlew :app:assembleDebug` in `apps/android-native/android`.

### Falliscono la build nativa iOS o la preparazione dei file di Whisper

- Le build native iOS richiedono macOS con Xcode installato. La CI compila l’app iOS su esecutori macOS ospitati quando cambia il codice iOS o il core condiviso.
- Esegui prima `bun install` dalla radice del repository, poi `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` prima di `bash apps/ios-native/scripts/validate.sh` o di aprire `apps/ios-native/MindwtrNative.xcodeproj`.
- `prepare_vendor.py` non scarica nulla dalla rete e rifiuta i file di terze parti già presenti se sono cambiati, quindi `node_modules/whisper.rn` deve corrispondere alle dipendenze bloccate.

### Un bug che si presenta solo sul dispositivo o nel codice nativo non si riproduce nei test

- Aggiungi il test unitario o di integrazione più piccolo possibile per la logica condivisa
- Documenta nella PR i passaggi manuali sul dispositivo
- Raccogli i log prima di cambiare il comportamento

---

## Debug di sincronizzazione e archiviazione

### Servono più dettagli sugli errori di sincronizzazione

Usa la diagnostica integrata descritta in [Diagnostica e log](/it/data-sync/diagnostics-logs).

### Sospetti un bug di unione o di integrità dei dati

Comincia in questo ordine:

1. i test di `packages/core` per la funzione di sincronizzazione, ricerca o archiviazione interessata
2. i test dei livelli di piattaforma (computer/dispositivi mobili)
3. i log della diagnostica locale

Non passare subito a modifiche dell’interfaccia se il problema sta in realtà nella logica condivisa del core.

---

## Problemi con i test

### Il test di un pacchetto fallisce ma l’app completa funziona ancora

- Tratta il test fallito come una vera regressione finché non è dimostrato il contrario.
- Esegui di nuovo per primo il test più ristretto, a livello di pacchetto.
- Controlla se l’errore è nel codice dell’app o nell’ambiente di test.

---

## Quando aggiungere altra diagnostica

Aggiungi log o strumentazione quando:

- l’errore non si riproduce in modo costante
- il bug attraversa i confini tra pacchetti
- contano i tempi della sincronizzazione o lo stato dell’archiviazione
- un provider o un’API nativa si comporta in modo diverso a seconda della piattaforma

Tieni i log in locale e oscura segreti e token.

---

## Collegati

- [Guida per sviluppatori](/it/developers/developer-guide)
- [Strategia dei test](/it/developers/testing-strategy)
- [Diagnostica e log](/it/data-sync/diagnostics-logs)
- [Architettura](/it/developers/architecture)
