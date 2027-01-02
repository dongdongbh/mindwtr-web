# Principi tecnici

Principi di progettazione, vincoli e protezioni ricavati da tutta la storia delle issue e delle discussioni di questo repository (569 issue, 89 discussioni, fino alla v0.9.10). Ogni principio cita gli incidenti da cui è nato. Le nuove funzioni e le correzioni vanno confrontate con questa pagina prima di essere realizzate.

La lezione più importante di tutta la storia: **quasi ogni bug critico (P0/P1) è stato un bug di integrità dei dati in un percorso con più scrittori**: sincronizzazione contro interfaccia, sincronizzazione contro sé stessa, app contro MCP/CLI, salvataggio completo contro salvataggio incrementale. I bug dell’interfaccia sono stati tanti ma costavano poco; i bug nei percorsi di scrittura sono costati dati e fiducia degli utenti.

---

## 0. Filosofia del prodotto (da controllare prima di ogni decisione tecnica)

Mindwtr è **semplice in partenza, potente quando serve e comprensivo quando la vita si complica**: rivelazione progressiva (le opzioni avanzate restano nascoste finché non servono), meno in partenza (meno campi, meno regolazioni, meno distrazioni), e niente accumulo di funzioni (la chiarezza prima del disordine). *Non mostrarmi una cabina di pilotaggio quando voglio solo andare in bicicletta.*

Comprensivo quando la vita si complica: il sistema continua a funzionare quando tu non ci riesci. Torni dopo due settimane di assenza e trovi un prossimo passo gestibile, non un senso di colpa. Una Inbox enorme diventa una sessione di gestione che puoi finire, non una sentenza. Adesso ti aiuta a scegliere meno, non ti dice mai di fare tutto. Un’attività ferma da tempo è un invito a riconsiderarla, non un fallimento. Una revisione settimanale si può mettere in pausa e riprendere. Se ti senti sopraffatto, ignora i campi avanzati e l’app funziona lo stesso. Non ci sono serie di giorni consecutivi né punteggi di produttività.

### Automatico è meglio di manuale: dedurre, non chiedere
Se il risultato giusto si può stabilire in automatico (dalla piattaforma, dal canale di installazione, dai dati esistenti o dal contesto), l’app deve semplicemente farlo. Vale per tutto, non solo per le impostazioni: una regolazione, una richiesta di conferma, un tocco in più in un flusso di lavoro o un comando dell’interfaccia che l’utente deve usare sono tutti lo stesso errore, cioè l’app che fa una domanda a cui potrebbe rispondere da sola. Ogni passaggio manuale sposta il carico mentale da noi (una volta) su ogni utente (per sempre).

- **Controllo degli aggiornamenti:** un utente aveva chiesto un interruttore «disattiva il controllo degli aggiornamenti» perché l’app continuava a proporre i download da GitHub a un’installazione fatta con un gestore di pacchetti. La soluzione non è stata l’interruttore: ora l’app riconosce il suo canale di installazione e si comporta correttamente per ognuno, con gli avvisi limitati ai canali che hanno un feed di riferimento e silenzio totale per i canali che gestiscono da soli i propri aggiornamenti. Nessuna impostazione aggiunta.
- **#832:** l’impostazione predefinita della scorciatoia globale per la cattura rapida segue le convenzioni di ogni piattaforma (attiva con una combinazione sicura su macOS/Linux, spenta su Windows, dove le scorciatoie globali rubano i tasti senza avvisare) invece di chiedere agli utenti di capirlo da soli.
- **#833:** le sessioni di concentrazione completate accreditano in automatico i minuti all’attività collegata; l’inserimento manuale esiste come strada per correggere, non come flusso di lavoro. E quando un comportamento davvero non si può dedurre e la richiesta è reale, lo si lega a un interruttore *già esistente* prima di crearne uno nuovo: il tracciamento del tempo delle attività compare solo quando sono attivi il timer Pomodoro e il suo collegamento alle attività; nessuna nuova impostazione è stata aggiunta.

**Protezioni:** prima di aggiungere un’impostazione, una richiesta o un passaggio manuale in un flusso di lavoro, dimostra che il risultato non si può dedurre o prevedere. Prima di creare una nuova impostazione o un nuovo comando, dimostra che nessuno di quelli esistenti esprime già la stessa intenzione. Le impostazioni predefinite seguono le buone pratiche della piattaforma, non la neutralità. I comandi manuali sono il ripiego per correggere, mai la strada principale quando l’automazione è possibile.

---

## 1. Scritture e salvataggio

### P1 — Ogni scrittura è protetta dalla revisione; l’ordine di arrivo non è mai affidabile
Un contenuto con `rev` più basso non deve poter sovrascrivere una riga con `rev` più alto, e la regola va imposta al livello più basso (l’upsert SQL), non nei chiamanti.

- **#693 (P1, critico):** `updateTask` salvava con un `saveTask` lanciato senza attenderne l’esito, mentre un `saveData` dell’istantanea completa, ritardato, poteva arrivare dopo e schiacciare la riga più recente: l’upsert delle attività non aveva una protezione sul rev. Nei processi MCP di breve durata la scrittura andava persa del tutto. Correzione: `WHERE tasks.rev IS NULL OR tasks.rev <= excluded.rev` sull’upsert, più il tracciamento del salvataggio in corso in `flushPendingSave()`.
- **#316:** le modifiche fatte *durante* una sincronizzazione (completare un’attività, cambiare ambito) venivano annullate quando arrivava l’aggiornamento della sincronizzazione in corso. Sono servite tre correzioni: scartare i risultati di lettura superati, far avanzare il segno di modifica locale anche per modifiche nello stesso millisecondo, poi diagnostica per trovare il resto.

**Protezione:** ogni nuovo percorso di salvataggio (nuova entità, nuova chiamata di salvataggio, nuovo processo) deve rispondere: *che cosa impedisce a un contenuto più vecchio di sovrascriverne uno più nuovo?* Se la risposta è «i tempi», è un bug.

### P2 — Le eliminazioni staccano, mai a cascata; i ripristini prevalgono sulle tracce di eliminazione
- **#609 (P0, critico):** eliminare un ambito eliminava tutte le sue attività e i suoi progetti. Peggio ancora, dopo che l’utente aveva ripristinato un backup, le tracce di eliminazione della sincronizzazione continuavano a rieliminare i dati ripristinati a ogni ciclo. Correzione: ora l’eliminazione di un ambito toglie solo `areaId`; il ripristino da backup marca i record recuperati come dati locali nuovi, così le vecchie tracce di eliminazione remote perdono.

**Protezione:** eliminare un contenitore (ambito/progetto/sezione/tag) stacca i figli. Ogni percorso di ripristino o importazione deve riscrivere i dati come nuovi (rev/updatedAt nuovi), così non possono perdere contro le tracce di eliminazione create proprio dal bug da cui l’utente si sta riprendendo.

### P3 — Un successo senza attendere l’esito è una bugia; rispondi solo dopo un salvataggio duraturo
- **#694:** gli strumenti di scrittura MCP restituivano l’attività modificata dallo store in memoria, ma `saveData` era fallito senza dirlo: le letture (da un’altra connessione al DB) e l’app per computer mostravano i dati vecchi. Lo strumento «riusciva» senza salvare nulla.
- **#693:** stessa radice: il processo usciva prima che la promise di salvataggio, non tracciata, si risolvesse.

**Protezione:** una risposta di API, strumento o IPC che dichiara riuscita una scrittura va inviata solo dopo che il livello di archiviazione lo conferma. Traccia ogni promise di salvataggio; `flushPendingSave()` deve coprire *tutto* il lavoro in sospeso.

---

## 2. Convergenza della sincronizzazione

### P4 — L’unione deve essere un punto fisso: riunire dati già sincronizzati non fa nulla
- **#698:** un campo vecchio *rimosso* (`showFutureRecurrence`) sopravviveva nei dati salvati di un lato. Le firme del contenuto venivano costruite con lo spread `{...task}`, quindi la chiave sconosciuta produceva **325 conflitti perpetui** a ogni sincronizzazione, con rev e date identici.
- **#418:** i campi facoltativi `null` e quelli *omessi* producevano hash diversi → infiniti falsi conflitti, più finti avvisi di «scarto degli orologi di 3 ore» causati da date vecchie delle entità, non dagli orologi.
- **#142:** un vecchio `revBy` non valido bloccava del tutto la validazione dell’unione finché non veniva ripulito.

**Protezioni:**
- Le firme del contenuto si calcolano da un **elenco esplicito di campi ammessi**, mai con lo spread di un oggetto. Le chiavi sconosciute o vecchie non entrano mai nel confronto.
- La normalizzazione è idempotente e convergente: `normalize(normalize(x)) === normalize(x)`, e per i campi facoltativi `null` ≡ mancante.
- Quando un campo viene tolto dallo schema, rilascia una migrazione o un passaggio che lo elimina: i vecchi dati restano sui server remoti per anni.
- Per ogni modifica delle firme, nella suite deve esserci un test «una sincronizzazione nuova su dati allineati produce zero conflitti».

### P5 — Le scritture della sincronizzazione devono essere invisibili ai suoi stessi inneschi
La saga #718/#725 della «sincronizzazione che non finisce mai» ha richiesto **sei correzioni**, ognuna per un diverso ciclo che si autoalimentava:
1. il salvataggio della sincronizzazione non segnava la finestra di esclusione dell’osservatore SQLite → la propria scrittura veniva vista come un cambiamento esterno;
2. le scritture dello stato e dello storico della sincronizzazione segnavano di nuovo i dati come modificati;
3. le scritture dello stato salvavano un’**istantanea in memoria superata** che annullava le entità appena unite (rimettendo in coda la stessa unione);
4. l’eliminazione dei doppioni al caricamento, per un nome di ambito duplicato, riscriveva i dati a *ogni caricamento*;
5. l’elenco delle persone non era salvato in SQLite → veniva ricostruito e segnato come modificato a ogni caricamento;
6. il rumore del file `mindwtr.db-shm` veniva trattato come una scrittura esterna.

Bug precedenti della stessa classe: **#309** (l’osservatore riuniva il `data.json` scritto dall’app stessa come cambiamento esterno: serviva una *finestra* di hash delle scritture recenti, non solo l’ultimo), **#502** (attività di sincronizzazione continua nell’interfaccia).

**Protezioni:**
- Ogni byte scritto dalla sincronizzazione (dati, stato, storico, istantanee) è segnato come scritto in proprio per ogni osservatore che potrebbe vederlo.
- I metadati della sincronizzazione (stato/storico) si scrivono sopra l’istantanea salvata, mai da uno stato dell’interfaccia forse superato; meglio ancora, tenerli separati dai dati dell’utente.
- **Caricare i dati non li modifica mai.** Migrazioni ed eliminazioni dei doppioni sono passaggi espliciti da fare una volta, non normalizzazioni al caricamento che sporcano lo stato.
- Ogni innesco automatico deve avere una ragione per terminare: niente da fare → non parte (#725), errore → pausa (#718 correzione 5, #133 modalità aereo), successo → inattivo.

### P6 — Le modifiche dell’utente durante la sincronizzazione sono sacre
- **#323:** un clic sul menu a tendina dello stato avviava una sincronizzazione su focus/blur che annullava tutte le modifiche non salvate nell’editor aperto. Correzione: la sincronizzazione automatica ignora gli inneschi di focus/blur mentre un editor è aperto.
- **#316 / #128:** «ogni azione viene annullata dopo qualche secondo», il sintomo che ha distrutto più fiducia in tutta la storia.

**Protezione:** ogni nuovo innesco della sincronizzazione va controllato con la domanda «e se l’utente sta modificando qualcosa?». Il lato con le modifiche locali si rimette in coda; non viene mai schiacciato. (È per questo che esiste il meccanismo dell’istantanea `lastDataChangeAt` + `LocalSyncAbort` + rimessa in coda: il nuovo lavoro sulla sincronizzazione deve passare da lì.)

### P7 — Il documento di sincronizzazione è un’unica unità di unione; non dividerlo senza una soluzione per le transazioni
- **#629 (discussione):** respinta la separazione in `archive.json`: archiviare e togliere dall’archivio diventerebbe una transazione su più file, e i backend a file caricano i file in modo indipendente → dati divisi e incoerenti. Direzione documentata: sincronizzazione incrementale a livello di record, non più file.
- **#113 (discussione):** i conflitti di Syncthing sono per natura a livello di file; la risposta consigliata sono i backend controllati dall’app (WebDAV/cloud), non nomi di file più furbi.

**Vincolo:** le funzioni non devono aggiungere un secondo documento sincronizzato (o file per entità) a meno che non portino un protocollo di salvataggio atomico su più file. Preferisci campi sulle entità a nuovi documenti di primo livello.

---

## 3. Allegati (regola delle due fasi: byte e metadati)

### P8 — Prima carica i byte, poi pubblica i metadati; un file remoto mancante non è un’eliminazione
- **#176:** la sincronizzazione ripuliva l’`uri` dell’allegato in `""` e pubblicava i metadati *prima* che il caricamento finisse → allegati senza `cloudKey`, senza file da nessuna parte, irrecuperabili. Poi la correzione «blocca finché non è caricato» ha fatto emergere caricamenti che non partivano mai (URI `content://` senza dimensione nei metadati) → sincronizzazione bloccata per sempre. Quattro correzioni in tutto.
- **#213 / #128:** vecchi `pendingRemoteDeletes` e metadati di file remoti mancanti causavano cicli infiniti di nuovi tentativi; eliminare i dati a mano non serviva, perché la sincronizzazione li ripristinava.
- **#399:** gli URI di documento SAF con la barra finale rendevano invisibile la cartella degli allegati esistente → *una nuova copia completa di tutti gli allegati a ogni sincronizzazione*.
- **#655:** un 404 remoto veniva ritentato o interrogato all’infinito; ne è seguito un `EISDIR` per una collisione di file temporanei.

**Protezioni:**
- L’ordine non cambia mai: byte caricati → `cloudKey` registrata → metadati pubblicati. Mai al contrario.
- Ogni errore su un file remoto ha un limite. La maggior parte degli errori si ritenta con un’attesa crescente. Dalla v1.3.8, un 404 durante la normale sincronizzazione mantiene la riga dell’allegato e imposta un’attesa limitata per lo scaricamento. La riga resta visibile, si recupera quando il file torna, e il 404 non diventa mai un’eliminazione sincronizzata. Solo il controllo di una nuova posizione di sincronizzazione, prima del cambio, segna un file mancante come irrecuperabile. Un 404 durante un’eliminazione remota conta come eseguita. In tutto il codice degli allegati non ci sono nuovi tentativi senza limite.
- I controlli di identità usano ID e chiavi canonici, mai le forme testuali degli URI dei provider (barre finali SAF, stranezze di `content://`).
- Le fasi degli allegati si saltano quando i metadati non mostrano lavoro in sospeso (per le prestazioni *e* per evitare cicli).
- I byte degli allegati condivisi si conservano finché un’attività o un progetto attivo o ripristinabile si riferisce al loro URI canonico o alla loro `cloudKey`. La pulizia controlla questi riferimenti prima di eliminare in locale o in remoto; mantieni questa protezione quando aggiungi percorsi che condividono file.

---

## 4. Accesso da più processi (MCP, CLI, API locale)

### P9 — Un solo archivio canonico, un solo percorso di scrittura in fila; ogni scrittore è un cittadino a pieno titolo o è in sola lettura
- **#179 / #285:** la CLI scriveva le attività in `data.json`, che è una **copia di esportazione**, letta una volta all’avvio e poi sovrascritta, e per di più senza `rev`/`revBy`/`taskMode`, quindi anche quando venivano importate, l’unione le scartava senza dire nulla.
- **#722:** l’app per computer e l’MCP locale scrivevano contemporaneamente sullo stesso SQLite → conflitti di blocco; il rimedio pericoloso (due scrittori tramite un archivio condiviso) è stato documentato come non supportato. Correzione: fallire subito se il blocco di scrittura è occupato, **ricaricare i dati attuali e ripetere tutta l’operazione**, senza mai ripartire da un’istantanea precedente al blocco.
- **#650:** l’istantanea di lettura WAL dell’app per computer, aperta a lungo, non vedeva le scritture MCP fino al riavvio.
- **#367:** la sandbox del Mac App Store spostava il DB; il risolutore dei percorsi di MCP conosceva solo i percorsi fuori dalla sandbox.

**Protezioni:**
- La creazione delle entità deve usare la factory del core che le possiede o l’endpoint REST del Cloud, così ogni campo richiesto dalla sincronizzazione (`rev`, `revBy`, `createdAt`, `updatedAt`, valori predefiniti) viene timbrato. Il server Cloud ora timbra revisioni e date alla creazione; mantieni questo contratto in ogni scrittore.
- Gli scrittori esterni o incorporano lo store e l’adattatore di archiviazione del core, o restano in sola lettura.
- Protocollo di scrittura tra processi: prendi il blocco → (in caso di conflitto) ricarica → riapplica → scrivi. Continuare da un’istantanea superata è vietato.
- La risoluzione dei percorsi deve elencare i canali di installazione in sandbox (container dell’App Store, Flatpak e così via).

---

## 5. Date, ripetizioni, significato degli stati

### P10 — Una sola funzione condivisa per l’«istanza successiva»; tutti i campi avanzano insieme; la rigenerazione è idempotente
Le ripetizioni sono l’area più volte ricorrotta di tutta la storia:
- **#140:** la ripetizione personalizzata faceva avanzare `dueDate` ma non `startTime` → l’attività completata ricompariva subito in Adesso.
- **#241:** l’istanza rigenerata perdeva `sectionId`/`areaId`.
- **#187 → #717:** le attività successive di «ripeti dopo il completamento» finivano subito in Prossimi passi (nessuno `startTime` differito); lo stesso sintomo è tornato un ciclo di versioni dopo per le date di inizio solo con la data e per i cambi di modalità.
- **#662:** il completamento creava un doppione quando esisteva già un’attività successiva aperta equivalente.
- **#557:** una piccola funzione di proiezione ha richiesto **più di 7 correzioni successive**: n-esimo giorno della settimana contro giorno del mese, ancoraggio senza data di inizio, metadati mensili persi nei passaggi di caricamento/salvataggio/modifica, proiezioni con etichette sbagliate.
- **#17:** le RRULE limitate con COUNT si espandevano «dal mese corrente», facendo resuscitare serie vecchie di 10 anni.

**Protezioni:**
- Una sola funzione del core calcola l’istanza successiva. Deve: far avanzare in modo coerente inizio, scadenza e revisione; conservare *tutti* i campi di contesto (progetto, sezione, ambito, contesti, tag, regole di azzeramento della checklist); mantenere solo data i valori solo data; ancorare l’espansione delle RRULE all’inizio della serie, non ad «adesso»; ed essere idempotente (saltare se esiste già un’attività successiva aperta equivalente).
- I metadati delle ripetizioni devono sopravvivere ai passaggi caricamento → salvataggio → modifica; aggiungi un test di andata e ritorno per ogni nuovo campo delle ripetizioni.
- La matrice di regressione per ogni modifica alle ripetizioni: `{strict, after-completion} × {start-only, due-only, both, neither} × {daily, weekly, monthly-day, monthly-nth-weekday, yearly, COUNT-limited} × {date-only, datetime}`.

### P11 — Lo stato prevale sulle date; le regole di visibilità vivono nel core, una volta sola
- **#341:** un’attività IN ATTESA compariva in PROSSIMI PASSI perché una regola sulla data di inizio ignorava lo stato.
- **#237:** computer e dispositivi mobili calcolavano «Oggi» in modo diverso; attività visibili su una piattaforma erano invisibili sull’altra. La correzione si è conclusa con entrambe le piattaforme che usano un’unica regola condivisa.
- **#144:** la promozione automatica da programmata a prossimo passo è stata realizzata nella manutenzione delle letture del core proprio perché entrambe le app la ereditassero.
- **#591:** la regola ricavata dal repository stesso: la coerenza delle date (per esempio `startTime` dopo `dueDate`) si rileva a livello centrale come **stato derivato**, nella normalizzazione del core, applicata a *tutti* i percorsi di scrittura; i dati sincronizzati in arrivo sono trattati come non affidabili e ricontrollati.

**Protezioni:**
- Ogni regola che decide dove compare un’attività (`isToday`, `isAvailable`, differita, revisione dovuta) è definita in `packages/core` e importata da entrambe le app. Una vista che ne reimplementa una è un bug, anche se al momento dà lo stesso risultato.
- Lo stato è l’asse principale; le date agiscono dentro uno stato, mai attraverso gli stati.
- Non modificare in automatico le date dell’utente per imporre la coerenza: mostra invece degli avvisi derivati (la soluzione della #591: un utente può voler tenere di proposito un’attività scaduta ma differita).

### P12 — Un’unica istanza attiva per ogni attività ripetuta è un’invariante del prodotto
- **#552 → #557:** creare in anticipo istanze future reali è stato respinto di proposito («rende più difficile ragionare su completamento, eliminazione, sincronizzazione e doppioni»); la soluzione accettata è stata una **proiezione in sola lettura**.

**Vincolo:** le funzioni che vogliono mostrare il futuro producono dati derivati o proiettati, non modificabili; mai record reali creati in anticipo.

### P13 — I valori solo data non acquistano mai un orario implicito
- **#298 (critico):** le date senza orario venivano programmate come *sveglie a mezzanotte*, svegliando gli utenti di notte; revocare il permesso per le notifiche non cancellava le sveglie già programmate, che continuavano a suonare senza nessuna interfaccia visibile.
- **#205:** gli anni scritti venivano forzati nei 19xx; date parziali saltavano di secolo.

**Protezioni:** un campo solo data non programma nulla finché l’utente non imposta un orario. La revoca dei permessi cancella tutto ciò che è già programmato. La programmazione di sveglie e notifiche è idempotente e silenziosa quando si registra di nuovo (la valanga di avvisi «sveglia già impostata» della #418).

---

## 6. Impostazioni e stato che non riguarda le attività

### P14 — Classifica ogni impostazione: sincronizzata / del dispositivo / della sessione dell’interfaccia, e i valori predefiniti non vincono mai le unioni
- **#120:** la sincronizzazione riportava le impostazioni ai valori predefiniti (un valore predefinito remoto schiacciava un valore locale esplicito).
- **#62:** impostazioni perse con un aggiornamento dell’app.
- **#316:** il *filtro per ambito dell’interfaccia* stava dove un aggiornamento della sincronizzazione poteva sovrascriverlo.
- **#488:** cambiare la densità azzerava la dimensione del testo (chi scriveva un’impostazione schiacciava quelle vicine).

**Protezioni:** le nuove impostazioni dichiarano la loro classe fin dalla nascita. Lo stato della sessione dell’interfaccia (filtro attuale, vista scelta) non sta mai nel documento sincronizzato delle impostazioni. Le impostazioni si uniscono campo per campo; un valore esplicito batte sempre un valore predefinito. Le scritture delle impostazioni passano da un unico aggiornatore che non può perdere le chiavi vicine.

---

## 7. Ingegneria dei rilasci e sandbox delle piattaforme

### P15 — Ogni canale di distribuzione è un ambiente diverso; convalida il file del canale, non il codice
- **#715/#674/#723:** l’APK FOSS della v0.9.9 si chiudeva all’avvio per tutti gli utenti di F-Droid/Obtainium (un errore di interoperabilità tra moduli presente solo nell’insieme di dipendenze FOSS). L’APK normale funzionava: provare un canale non dimostrava nulla sull’altro.
- **#583 (P0):** Flatpak non si avviava: la libreria condivisa di appindicator mancava solo nell’ambiente Flatpak.
- **#234:** AUR si è rotto più volte (configurazione di tauri iniettata dalla CI, stranezze degli `overrides` di bun, poi test instabili in `check()`); la soluzione è stata un **controllo nel processo di rilascio che costruisce il pacchetto AUR in un container Arch pulito**: il modello per i controlli dei canali.
- **#539:** il correttore del target JVM per F-Droid saltava i moduli Android locali.
- **#209:** blocco nel Windows Store: l’inizializzazione dell’area di notifica e della scorciatoia globale era fatale nella sandbox MSIX; anche un *conflitto* con una scorciatoia già registrata poteva bloccare l’avvio.
- **#198:** blocco di Hermes nella vecchia app React Native (`setTimeout` usato nel codice di primo livello del modulo prima che esistessero le variabili globali dei timer).

**Protezioni:**
- L’avvio non dipende mai in modo rigido da capacità facoltative (area di notifica, scorciatoie globali, portachiavi, notifiche, timer nel codice di primo livello). Rileva → riduci le funzioni → registra; mai chiudere.
- Ogni canale (APK FOSS, Play, F-Droid, Flatpak, AUR, MSIX/Store, winget, homebrew, App Store, TestFlight) riceve una prova di avvio del *suo* file prima della pubblicazione, in un ambiente il più fedele al canale che la CI permette.
- Gli insiemi di dipendenze specifici dei canali (FOSS e non FOSS, lockfile di Flatpak) sono trattati come target di build separati, con una loro CI.

### P16 — Un rilascio con tag è immutabile
- **#682/#674:** dopo aver corretto il blocco FOSS, l’APK corretto, costruito da un *commit successivo*, è stato caricato nel rilascio v0.9.9 già esistente. Il controllo di build riproducibile di IzzyOnDroid è fallito; il file è stato ritirato e il rilascio segnato come sostituito.

**Protezioni:** correzione → nuovo tag → nuovo rilascio (per esempio v0.9.9.1), mai sostituzione dei file. Tieni i passaggi di build in script con versione nel repository (non dentro lo YAML dei workflow), così chi ricostruisce in modo riproducibile segue i cambiamenti in automatico.

### P17 — Le sandbox negano ciò che dai per scontato; non salvare mai una configurazione che non ha funzionato almeno una volta
- **#335:** Flatpak non aveva portachiavi/DBus → l’archivio sicuro falliva; la correzione ha aggiunto un ripiego con segreti locali. Nella stessa segnalazione, uno scostamento tra ACL dei plugin Tauri e lockfile rompeva HTTP.
- **#343:** il permesso per la cartella su iOS spariva al riavvio → servivano i security-scoped bookmark.
- **#617:** le build per Homebrew non avevano i permessi (entitlement) di CloudKit; ora il workflow di rilascio *verifica i permessi nel file firmato*.
- **#338:** schema CloudKit pubblicato in Development ma non in Production: tutti gli utenti dell’App Store bloccati. In più, il backend scelto veniva salvato nella configurazione *prima* della prima sincronizzazione riuscita, causando un ciclo di blocchi. Correzione: tenere in sospeso il backend fino al primo successo.
- **#727:** l’aggiunta dell’entità Persone ha dimenticato un indice interrogabile di CloudKit → sincronizzazione rotta dopo un azzeramento dei dati iCloud.

**Protezioni:**
- Una tabella delle capacità per piattaforma e canale: portachiavi, persistenza nel file system, trasporto di rete, notifiche push, CloudKit, ognuna con un modo per rilevarla e un ripiego.
- La configurazione del backend di sincronizzazione si salva solo dopo un giro completo riuscito.
- Lo schema lato server (tipi di record e indici di CloudKit, pubblicazione in produzione; validazione del server cloud) fa parte della lista di controllo delle entità e di quella del rilascio.

### P18 — «Aggiungere un tipo di entità» è una lista di controllo, non una definizione di tipo
Ricavato da #727 (indice CloudKit mancante per le Persone), #718 correzione 6 (Persone non salvate nel SQLite del computer → ciclo infinito di modifiche), #322 (l’ordine di salvataggio in SQLite che violava l’ordine delle chiavi esterne cancellava i dati al riavvio di Android FOSS) e dalla mancata timbratura del rev in `POST /v1/tasks` del cloud.

Una nuova entità (o un nuovo campo) deve toccare: tipo nel core + timbratura nella factory; elenco dei campi ammessi per normalizzazione e firme; schema SQLite **e ordine di salvataggio sicuro per le chiavi esterne**; esportazione in data.json; unione della sincronizzazione + tracce di eliminazione; tipo di record CloudKit + indici + pubblicazione in produzione; validazione e timbratura del server cloud; interfaccia del computer e contratti con l’host delle app mobili native; etichette i18n; test di andata e ritorno e di convergenza dell’unione.

---

## 8. Prestazioni su larga scala

### P19 — Il costo di un’interazione è O(visibile), non O(store); lo garantiscono limiti su store grandi di prova
- **#594 (discussione) + #643–#649, #195, #224:** il DB di un utente di dimensioni normali (186 kB di JSON!) bloccava ogni tocco fino a un secondo. Cause trovate: ogni riga di progetto scorreva tutta la lista delle attività; l’apertura dell’editor riesaminava più volte tutte le attività; salvataggio dell’istantanea completa a ogni modifica; sottoscrizioni ampie allo store che risvegliavano intere schermate per cambiamenti non collegati; cartella SAF rielencata per ogni allegato; fasi di sincronizzazione degli allegati avviate senza lavoro in sospeso; gestori dei tocchi non idempotenti che si accumulavano (15 voci vuote nella checklist da tocchi in coda).

**Protezioni:**
- Le nuove viste a lista usano finestre limitate o la virtualizzazione: selettori ristretti nelle viste React del computer (nessuna sottoscrizione `useTaskStore()` a interi array nelle schermate) e interrogazioni a pagine del contratto con l’host nelle app mobili native.
- Il salvataggio delle modifiche è incrementale; i salvataggi dell’istantanea completa servono solo ai confini del ciclo di vita e della sincronizzazione.
- Ogni fase periodica o di sincronizzazione esce subito se non c’è niente da fare.
- I gestori dei tocchi sono idempotenti (i tocchi doppi in coda non fanno danni).
- La suite di prestazioni su store grandi (`bun run test:perf`, limiti in `docs/performance/budgets.md`) riceve un nuovo caso ogni volta che si rilascia un nuovo percorso critico.

---

## 9. Interfaccia, i18n, parità

### P20 — Nessun testo per l’utente scritto direttamente nel codice; le chiavi arrivano in tutte le lingue insieme alla funzione
Undici issue diverse (#244, #245, #246, #256, #257, #261, #287, #292, #215, #23, #593) erano «testo inglese scritto nel codice» o «chiave mancante», ognuna facilmente evitabile in fase di revisione. La formattazione di date e giorni della settimana passa da API che tengono conto della lingua (#375, #287).

### P21 — La parità tra computer e dispositivi mobili fa parte della funzione, non è un lavoro successivo
- **#237** (la stessa attività visibile sul telefono e invisibile sul computer), **#99**, **#149**, **#559**, **#314**: le differenze tra piattaforme sono emerse come bug, più volte.

**Protezione:** ogni modifica al significato o alla visibilità delle attività arriva nel core ed è usata da entrambe le app nello stesso rilascio, oppure la differenza è documentata esplicitamente come voluta (come la decisione della #725 di mantenere di proposito la sincronizzazione legata al ciclo di vita sui dispositivi mobili).

---

## 10. Recupero, diagnostica e flusso delle correzioni

### P22 — Il recupero deve sconfiggere proprio il guasto per cui esiste
- **#236:** le «5 istantanee al massimo» venivano tutte dagli stessi 4 minuti: inutili per qualsiasi incidente reale. Correzione: distribuire la conservazione nel tempo + saltare le istantanee quando i dati non sono cambiati.
- **#609:** i backup ripristinati venivano rieliminati dallo stesso bug di sincronizzazione che aveva distrutto i dati, finché il ripristino non ha imparato a riscrivere i record come nuovi.

**Protezione:** prova i percorsi di ripristino contro gli scenari di perdita reali (eliminazione a cascata + tracce di eliminazione, dati remoti corrotti, unione sbagliata), non solo «il file esiste».

### P23 — Rendi diagnosticabili le decisioni invisibili prima di correggere cause plausibili
- La **#698** si è risolta in un colpo solo *perché* la diagnostica mostrava le `diffKeys` di ogni conflitto.
- La **#718** ha bruciato tre correzioni basate su ipotesi prima che la diagnostica aggiunta rivelasse le due cause reali (ricostruzione delle persone + rumore di `-shm`).
- L’ultima azione sulla **#316** è stata aggiungere diagnostica sulla risoluzione dell’unione (lato vincente, rev, date) invece di un’altra ipotesi.

**Protezioni:** i percorsi di unione e di conflitto registrano il motivo e un campione delle chiavi dei campi (oscurate); per i bug a ciclo si aggiunge *prima* la diagnostica sulla fonte dell’innesco, poi la correzione. Per i bug di significato (ripetizioni, logica delle date), elenca la matrice degli input come test prima di correggere: le saghe #187/#717 e #557 sono state correzioni ripetute di singoli casi su uno spazio di input a più dimensioni.

### P24 — Ciclo riprodurre-confermare
Ciò che in questa storia ha funzionato in modo dimostrabile e deve restare: etichette di gravità e priorità con `status:needs-confirmation`; correzioni pubblicate con l’hash completo del commit; chiedere a chi segnala informazioni strutturate sull’ambiente e i log (il canale di installazione conta: la #322 riguardava solo la build FOSS, la #617 solo homebrew); ritirare in fretta i file difettosi e dirlo apertamente (#674/#682).

---

## Lista di controllo rapida per le nuove funzioni

Prima di realizzare, rispondi:

1. **Scrittori:** chi altro scrive questi dati (sincronizzazione, MCP, CLI, un altro dispositivo, una versione più vecchia dell’app)? Che cosa protegge l’ordine? (P1, P9)
2. **Convergenza:** dopo che la modifica si è sincronizzata una volta, una seconda sincronizzazione produce zero differenze, anche con un dispositivo che usa la versione precedente? (P4)
3. **Inneschi:** il mio codice scrive qualcosa che un osservatore o un innesco può vedere? È segnato come scritto in proprio? Ogni ciclo termina? (P5)
4. **Modifiche in corso:** che cosa succede se l’utente sta modificando qualcosa mentre questo codice gira? (P6)
5. **Entità e campi:** ho percorso la lista di controllo delle entità (SQLite + ordine delle chiavi esterne, firme, CloudKit + indici + pubblicazione in produzione, validazione nel cloud, factory)? (P18)
6. **Date:** prima lo stato? Il solo data resta solo data? La regola del core è condivisa da entrambe le app? La matrice delle ripetizioni è coperta? (P10–P13)
7. **Impostazioni:** sincronizzata, del dispositivo o della sessione? Un valore predefinito può mai battere un valore esplicito? (P14)
8. **Canali:** la modifica tocca l’avvio, capacità native o dipendenze? Quali canali hanno bisogno di una prova di avvio? (P15–P17)
9. **Scala:** quanto costa con 5.000 attività? C’è un’uscita immediata quando non c’è niente da fare? (P19)
10. **Errori:** ogni nuovo tentativo ha un limite, ogni 404 mantiene la riga invece di eliminarla, ogni ripristino riscrive i dati come nuovi? (P8, P22)
