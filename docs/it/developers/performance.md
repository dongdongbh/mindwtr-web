# Guida alle prestazioni

Questa pagina documenta schemi pratici per le prestazioni di Mindwtr (computer, dispositivi mobili e core).

## Aree a impatto elevato

- Filtri e ordinamenti di liste grandi
- Aggiornamenti dell’ordine di progetti e attività
- Unione della sincronizzazione e riconciliazione degli allegati
- Rendering ripetuti causati da sottoscrizioni allo store troppo ampie
- Schemi delle interrogazioni SQLite (ricerca, filtri per data, viste per progetto e per stato)

## Indicazioni sul rendering dell’interfaccia

1. Preferisci selettori dello store ristretti ed evita di selezionare interi oggetti dello store.
2. Raggruppa i selettori collegati e memorizza le collezioni derivate.
3. Mantieni puri i componenti degli elementi; sposta le trasformazioni costose nella memorizzazione a livello di lista.
4. Usa la virtualizzazione per le liste grandi ed evita di ricalcolare altezze dinamiche nei percorsi più usati.
5. Evita di creare nuove callback od oggetti inline nelle liste grandi generate con map.

Le righe delle liste attuali sul computer si basano sul rendering memorizzato di `TaskItem`, quindi mantieni stabili le props delle righe delle attività quando cambi le viste lista, progetto, agenda, calendario o revisione. Se una vista ha bisogno di metadati in più per ogni riga, ricavali una volta a livello di lista invece di costruire nuovi oggetti a ogni rendering di riga. I passaggi qui sotto su selettori React e memorizzazione valgono per l’interfaccia del computer e del web (l’app React Native `1.3.x` in `apps/mobile` è vecchia e congelata).

### Manuale per ottimizzare il rendering

Quando una schermata sembra lenta, segui questo ordine:

1. Verifica prima quante volte vengono disegnati gli elementi della lista (profiler di React DevTools).
2. Porta costanti e stili statici fuori dalle funzioni di rendering.
3. Memorizza i componenti figli pesanti (`React.memo`), con un confronto esplicito delle props dove serve.
4. Dividi i componenti grandi per responsabilità (intestazione/modulo/lista/finestre), così gli aggiornamenti di stato restano localizzati.
5. Sostituisci gli array di dipendenze ampi con selettori o funzioni memorizzati più piccoli.

### Virtualizzazione della lista dei progetti sul computer
- Usa `@tanstack/react-virtual` per le liste di attività grandi sul computer che condividono il contenitore di scorrimento principale dello spazio di lavoro.
- Basa le chiavi delle righe sull’ID dell’attività; non usare mai gli indici per righe di attività che si possono modificare, selezionare, spostare o riordinare.
- Misura le righe virtuali quando l’altezza della scheda dell’attività può cambiare, e tieni una stima prudente dell’altezza delle righe, così lo scorrimento non salta.
- Preserva il comportamento di trascinamento e riordino virtualizzando il componente di riga ordinabile esistente, invece di sostituirlo con un’interfaccia di riga separata.
- Evita contenitori di scorrimento annidati dentro le sezioni dei progetti. Se una lista virtuale sta sotto i metadati del progetto o l’intestazione di una sezione, tieni conto della sua distanza con lo scroll margin.
- Aggiungi test con un numero limitato di rendering per le regressioni sulle liste grandi. Un test deve dimostrare che le righe montate restano vicine alla finestra visibile più l’overscan, non al numero totale di attività.

### Finestre e liste nelle app native per dispositivi mobili

Dalla `1.4.0`, le app iOS (`apps/ios-native`, SwiftUI) e Android (`apps/android-native`, Jetpack Compose) ospitano `@mindwtr/core` in JavaScriptCore e QuickJS dietro un contratto con l’host a finestre (ADR 0029):

- Restituisci finestre di righe limitate (come le prime 50 righe, il numero di elementi per sezione e una revisione del risultato) invece di serializzare tutto lo store delle attività attraverso il confine nativo.
- Carica il modello completo dell’attività solo quando si apre l’editor o l’anteprima dell’attività.
- Mantieni stabili le identità delle righe in base all’ID dell’attività, così la `List` di SwiftUI e la `LazyColumn` di Compose evitano ricomposizioni inutili e conservano lo stato di apertura e di selezione.
- Esegui in serie il lavoro di JavaScriptCore / QuickJS e di SQLite fuori dal thread principale dell’interfaccia, e assicurati che gli aggiornamenti periodici non scartino finestre già caricate né interrompano modifiche in corso.

L’ottimizzazione di `FlatList` di React Native valeva solo per la vecchia app congelata `1.3.x` in `apps/mobile`.

## Indicazioni sulle prestazioni della sincronizzazione

1. Convalida la forma dei dati prima dell’unione, per fallire subito.
2. Mantieni l’unione deterministica e O(n) sul numero di entità (mappa per ID, evita scansioni annidate).
3. Riconcilia prima i metadati degli allegati; rimanda le operazioni su file e rete a una fase separata della sincronizzazione.
4. Limita i nuovi tentativi con un’attesa crescente e distingui gli errori che si possono ritentare da quelli definitivi.
5. Durante un ciclo di sincronizzazione, tieni in cache le letture della configurazione del backend, per ridurre gli accessi ripetuti all’archivio.

Durante l’unione il motore di sincronizzazione mantiene ricerche indicizzate per conflitti e revisioni. Quando aggiungi nuovi tipi di entità sincronizzate o nuovi resoconti dei conflitti, conserva quella struttura indicizzata invece di reintrodurre scansioni per ogni entità su collezioni intere.

### Consigli per regolare la sincronizzazione

1. Mantieni prudente la concorrenza di caricamento e scaricamento degli allegati sulle reti mobili.
2. Regola separatamente tempi di attesa e finestre dei nuovi tentativi per metadati e allegati.
3. Interrompi subito quando si passa offline; evita lunghe catene di nuovi tentativi dopo la perdita di connessione.
4. Usa strumenti di avanzamento per le fasi lunghe degli allegati.
5. Registra per ogni sincronizzazione il numero di conflitti, lo scarto massimo degli orologi e le correzioni delle date.
6. Tratta i campioni dei conflitti di sincronizzazione come diagnostica limitata. Tieni bassi il numero di campioni e i limiti delle chiavi di differenza, così il resoconto dei conflitti non domina le unioni grandi.

### Lista di controllo per il debug della sincronizzazione

Se la latenza della sincronizzazione peggiora:

1. Confronta separatamente le fasi di lettura locale, unione, scrittura remota e allegati.
2. Verifica che le risposte di limite di frequenza (`429`) non causino nuovi tentativi a cascata.
3. Controlla validazione degli hash e nuovi tentativi degli allegati, in cerca di errori ripetuti.
4. Verifica che la dimensione dei dati remoti e il numero di elementi delle collezioni restino nei limiti configurati.
5. Raccogli campioni di log con date e ID delle richieste intorno ai momenti lenti.

## Profilazione dei percorsi critici in modalità release

Prima di modifiche ampie alle prestazioni, profila versioni release/profile reali. Le versioni di sviluppo e gli esecutori di test sono utili come protezione, ma possono nascondere il livello che pesa davvero: derivazione dei dati, rendering e commit dell’interfaccia (React sul computer, SwiftUI su iOS, Compose su Android), finestre o virtualizzazione delle liste, salvataggio dei dati, oppure lavoro nativo o sul thread dell’interfaccia.

### Limiti per i percorsi critici

Usali come limiti per lo smistamento dei problemi, non come garanzie rigide del prodotto. Registra p50 e p95 quando puoi, e annota la forma dei dati accanto a ogni risultato.

| Percorso | Limite release su Android | Limite release sul computer | Segnale principale |
| --- | ---: | ---: | --- |
| La cattura rapida si apre e accetta il primo tasto | <= 500 ms apertura, <= 100 ms latenza di input | <= 300 ms apertura, <= 100 ms latenza di input | Tempo dal comando o tocco al campo modificabile e al primo carattere accettato |
| Completare/spuntare un’attività | <= 150 ms risposta visiva, <= 500 ms salvataggio in coda | <= 100 ms risposta visiva, <= 300 ms salvataggio in coda | Dall’input all’aggiornamento visivo, più la fase di salvataggio |
| Aprire/salvare/chiudere la modifica di un’attività | <= 300 ms apertura, <= 300 ms salvataggio/chiusura | <= 200 ms apertura, <= 200 ms salvataggio/chiusura | Tempo di commit della finestra o del pannello e scrittura del salvataggio |
| Si apre un progetto con oltre 100 attività | <= 2.000 ms | <= 1.000 ms | Dalla navigazione alla lista delle attività interattiva |
| Un selettore si apre o si chiude mentre Adesso/Inbox/Progetti è montato | <= 200 ms | <= 150 ms | Transizione del selettore e ricalcolo della vista genitore |
| Passaggio tra le viste Adesso, Inbox e Progetti | <= 500 ms | <= 300 ms | Dal cambio di vista allo stato interattivo |
| Ricerca mentre scrivi | <= 150 ms p95 per tasto | <= 100 ms p95 per tasto | Dal tasto ai risultati visibili aggiornati |

### Tabella delle registrazioni

Allega le registrazioni alla issue o a una issue successiva. Ogni registrazione deve indicare commit, versione dell’app, canale di installazione, dispositivo, sistema operativo, forma dei dati, percorso e link al file.

| Piattaforma | Versione richiesta | Strumenti | File della registrazione | Livello dominante da annotare |
| --- | --- | --- | --- | --- |
| Android (`apps/android-native`) | APK/AAB release o profile con dati locali rappresentativi | Android Studio Profiler e system trace | Traccia CPU/di sistema più registrazione dello schermo con i tempi | Derivazione nel core QuickJS, serializzazione del contratto con l’host, layout/composizione Compose, SQLite/salvataggio, thread principale |
| iOS (`apps/ios-native`) | Versione release o profile su un iPhone fisico (macOS + Xcode) | Xcode Instruments (Time Profiler, Core Animation) | Traccia di Instruments più registrazione dello schermo con i tempi | Derivazione in JavaScriptCore, serializzazione del contratto con l’host, layout SwiftUI, SQLite/salvataggio, thread principale |
| Computer | Versione release di Tauri con dati locali rappresentativi | Profiler Performance dei DevTools della WebView e log di diagnostica dell’app | Traccia delle prestazioni più tempi della diagnostica | Derivazione dei dati, rendering/commit di React, virtualizzazione web, SQLite/salvataggio, WebView/guscio nativo |

La profilazione con Hermes e Flipper valeva solo per la vecchia app congelata `1.3.x` in `apps/mobile`.

### Modello per le note di registrazione

```markdown
Commit:
Version/channel:
Platform/device/OS:
Dataset:
- tasks:
- projects:
- largest project task count:
- contexts/tags:
Journey:
Tool/artifact:
Observed p50/p95:
Dominant layer:
Notes:
Follow-up issue:
```

### Classificazione per livello

- Derivazione dei dati: il profilo mostra scansioni ripetute di tutto lo store, ordinamenti o filtri, conteggi aggregati o selettori che cambiano di continuo prima che inizi il rendering. Preferisci selettori limitati alla query e indici derivati. Si segue nella #647.
- Rendering/commit dell’interfaccia: il profilo mostra tempi di commit o di layout lunghi, righe disegnate più volte, props instabili o sottoscrizioni ampie (React sul computer, SwiftUI su iOS, Compose su Android). Memorizza le righe, stabilizza gli ID delle righe e restringi le sottoscrizioni prima di cambiare i modelli dei dati.
- Virtualizzazione: il profilo mostra migliaia di componenti di riga montati per una lista visibile. Usa i virtualizzatori della piattaforma e test con un numero limitato di rendering. Si segue nella #648.
- Salvataggio: i blocchi dell’interfaccia coincidono con le scritture dei salvataggi, il lavoro di SQLite, importazioni ed esportazioni, scritture della sincronizzazione o serializzazione JSON. Separa gli aggiornamenti visivi urgenti dal lavoro sull’archivio.
- Thread nativo/dell’interfaccia: la traccia Android o della WebView sul computer mostra blocchi di animazione, layout o input fuori da JavaScript. Riduci i ricalcoli di layout, gli scorrimenti annidati o il traffico sul ponte nativo.

Per il rallentamento all’apertura dei progetti segnalato nella #643, raccogli prima le registrazioni su Android e sul computer. Se domina la derivazione, usa la #647. Se domina il numero di righe montate, usa la #648. Se dominano il salvataggio o i blocchi del thread nativo o dell’interfaccia, apri una issue successiva più piccola con il file della registrazione e il percorso esatto.

## Indicazioni sul database

1. Usa gli indici FTS per la ricerca di testo libero, dove disponibili.
2. Mantieni indicizzati i filtri comuni per stato, progetto e data.
3. Raggruppa le scritture in transazioni per le importazioni grandi e i percorsi di salvataggio della sincronizzazione.
4. Normalizza le colonne JSON al momento della lettura ed evita cicli ripetuti di parse/stringify.

## Lista di controllo per la profilazione

1. Riproduci con un insieme di dati realistico (migliaia di attività, progetti grandi).
2. Misura prima e dopo (numero di rendering, tempi delle interrogazioni, durata della sincronizzazione).
3. Controlla la crescita della memoria nelle sessioni lunghe.
4. Verifica che non ci siano regressioni su dispositivi e simulatori di fascia bassa.

## Limiti di prestazione suggeriti

- Le interazioni con le liste devono restare reattive (budget di 16 ms per frame, dove possibile).
- Le ricerche devono restare sotto i 100 ms con insiemi di dati locali tipici.
- L’unione della sincronizzazione deve crescere in modo lineare con il numero di entità.
- Non bloccare i thread dell’interfaccia con operazioni su file o rete.

## Cura costante delle prestazioni

1. Quando correggi una regressione, aggiungi test mirati (rendering ripetuti, complessità dell’unione, comportamento dei nuovi tentativi).
2. Mantieni nella CI i controlli dei limiti per le viste critiche e i percorsi di sincronizzazione.
3. Preferisci piccoli miglioramenti misurabili a grandi ristrutturazioni basate su ipotesi.
4. Rifai la profilazione dopo ogni ottimizzazione per verificarne l’effetto reale.

## Documenti collegati

- [Architettura](/it/developers/architecture)
- [Core API](/it/developers/core-api)
- [Dati e sincronizzazione](/it/data-sync/)
- [Diagnostica e log](/it/data-sync/diagnostics-logs)
