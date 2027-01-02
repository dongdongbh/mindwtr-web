# Strategia dei test

Mindwtr usa una strategia di test a più livelli, che copre `core`, le app per le varie piattaforme e i punti di integrazione.

## Obiettivi

1. Proteggere l’integrità dei dati (sincronizzazione, archiviazione, regole di unione)
2. Intercettare le regressioni nei flussi di lavoro critici per l’utente
3. Mantenere i test veloci e deterministici nella CI

## Livelli di test

## Core (`packages/core`)

- Copertura principale della logica (sincronizzazione, ripetizioni, interpretazione del testo, funzioni di archiviazione)
- Test unitari veloci con dati di prova deterministici
- La maggior parte delle invarianti di integrità dei dati va garantita prima di tutto qui

## Computer (`apps/desktop`)

- Test del comportamento di componenti e viste (Vitest + Testing Library)
- Attenzione alle viste con molta interazione e ai livelli che coordinano la sincronizzazione

## App native per dispositivi mobili (`apps/ios-native`, `apps/android-native`)

- Test del bundle core condiviso (`bun run test:native-bundle`) e controlli dei tipi del contratto con l’host (`bun run typecheck:native-host`)
- Test unitari JVM dell’app nativa Android (`./gradlew :app:testDebugUnitTest` in `apps/android-native/android`), compilati ed eseguiti nella CI, più script di controllo su dispositivi fisici in `apps/android-native/scripts/`
- Test del pacchetto Swift dell’app nativa iOS (JavaScriptCore e SQLite) e compilazione per il simulatore. La CI esegue entrambi su esecutori macOS ospitati quando un push su `main` o una pull request cambia il codice iOS o il core condiviso: `native-platform-ci.yml` compila l’app e `ios-unit.yml` esegue i test Swift. Su un Mac, `bash apps/ios-native/scripts/validate.sh` esegue entrambi
- La vecchia app React Native (`apps/mobile`, ferma alla `1.3.x`) mantiene i suoi test unitari, ma `bun run test` e la CI non eseguono più l’intera suite. Eseguila con `bun run --filter mobile test`

## Cloud (`apps/cloud`)

- Test degli endpoint dell’API
- Validazione di autenticazione, limiti di frequenza e percorsi
- Comportamento degli endpoint CRUD e degli allegati
- La copertura è mirata sulla gestione delle richieste principali, non su tutti gli scenari di installazione con accessi contemporanei

## Server MCP (`apps/mcp-server`)

- Correttezza del livello di interrogazione (ricerca, aggiunta/aggiornamento/eliminazione/ripristino)
- Validazione degli input e comportamento delle transazioni
- La copertura si concentra sul comportamento e sulla validazione degli strumenti, non su flussi completi con editor o LLM

## Limiti attuali della copertura

- `packages/core` ha la copertura automatica più solida e deve restare la prima linea di difesa contro le regressioni nell’integrità dei dati.
- L’app per computer ha una buona copertura dei componenti nelle viste critiche, ma non tutti i percorsi di interazione sono coperti dall’inizio alla fine.
- La CI compila entrambe le app native ed esegue i test JVM di Android, i test Swift di iOS e i test del bundle core. I test dell’interfaccia iOS (XCUITest) non girano nella CI. Accessibilità, gesti, aggiornamenti sul posto e integrazioni con il sistema operativo richiedono ancora controlli su dispositivi fisici.
- I test del Cloud e del server MCP coprono le funzioni principali e i percorsi di validazione, ma non simulano ancora tutti i casi limite di accessi contemporanei o di installazione in produzione.

## Che cosa testare per primo

Quando aggiungi o cambi un comportamento, dai priorità ai test in questo ordine:

1. Correttezza dei dati e regole di unione
2. Percorsi di errore e comportamento di nuovi tentativi e tempi di attesa
3. Percorso di interazione dell’utente
4. Logica sensibile alle prestazioni (ricerca, sincronizzazione, trasformazioni delle liste)

## Lista di controllo contro le regressioni

Prima dell’unione:

1. Aggiungi o aggiorna i test per il comportamento cambiato
2. Esegui in locale i test dei pacchetti interessati
3. Per le modifiche che toccano più pacchetti, esegui test più ampi sul workspace
4. Verifica che i test non dipendano da snapshot o stati condivisi

## Regole pratiche

1. Preferisci date e dati di prova deterministici all’ora reale.
2. Evita di dipendere dalla rete nei test unitari.
3. Tieni ogni test concentrato su un solo comportamento.
4. Usa i test di integrazione per i confini dei flussi di lavoro, non per ogni ramo del codice.
5. Tratta i test instabili come bug e correggi in fretta la causa.
6. Quando un bug specifico di una piattaforma viene corretto senza un’automazione affidabile, documenta nella PR i passaggi di verifica manuale necessari.

## Documenti collegati

- [Guida per sviluppatori](/it/developers/developer-guide)
- [Architettura](/it/developers/architecture)
- [Algoritmo di sincronizzazione](/it/data-sync/sync-algorithm)
- [Dati e sincronizzazione](/it/data-sync/)
