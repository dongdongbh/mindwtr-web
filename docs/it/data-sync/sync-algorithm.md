# Algoritmo di sincronizzazione

Mindwtr usa una sincronizzazione basata sui dati in locale, con una gestione dei conflitti deterministica.

Questa pagina è il riferimento tecnico sull’unione, per i manutentori e per il debug. Per configurare i backend, recuperare i dati e le indicazioni operative per chi usa l’app, vedi [Dati e sincronizzazione](/it/data-sync/).

![Un ciclo di sincronizzazione in ordine: completa i salvataggi, prepara, controlla se ci sono cambiamenti, legge la copia remota, unisce, salva in locale, carica con un permesso di scrittura temporaneo, sposta i file allegati e riferisce. Le diramazioni laterali mostrano l’arresto anticipato quando non è cambiato nulla e il nuovo tentativo quando un altro dispositivo ha scritto prima.](/assets/diagrams/sync-cycle.svg)

[Apri il diagramma interattivo](/assets/diagrams/sync-cycle.html){target="_self"}

## Ingressi e uscite

- Ingresso A: istantanea locale (`tasks`, `projects`, `sections`, `areas`, `people`, `settings`)
- Ingresso B: istantanea remota (stessa forma)
- Uscita: istantanea unita + statistiche dell’unione (`conflicts`, `clockSkew`, `timestampAdjustments`, `futureTimestampClamps`, `conflictIds`, `conflictReasonCounts`, `conflictSamples`, `timestampAdjustmentIds`, `futureTimestampClampIds`) più log diagnostici della sincronizzazione di dimensione limitata.

![Che cosa sposta la sincronizzazione: l’archivio salva ogni modifica nel database SQLite locale, un passaggio toglie i campi propri del dispositivo, avviene l’eventuale cifratura con la passphrase, e il risultato esce come file dei dati più una copia per ogni file allegato. Le viste nascoste della barra laterale e la dimensione della finestra non entrano mai nel documento.](/assets/diagrams/sync-data-model.svg)

[Apri il diagramma interattivo](/assets/diagrams/sync-data-model.html){target="_self"}

## Trasporto basato su istantanee

Oggi Mindwtr sincronizza unendo istantanee complete. È la scelta voluta, non uno strato di differenze non ancora costruito.

- Le ADR 0003 e 0007 definiscono l’unione basata sulle revisioni che avviene sopra il contenuto dell’istantanea.
- La ADR 0008 registra la decisione di mantenere la sincronizzazione per istantanee e rimandare un eventuale registro delle differenze in sola aggiunta.
- La ADR 0009 registra il contratto del ponte tra SQLite e JSON: SQLite è l’archivio locale principale, mentre `data.json` è l’istantanea di sincronizzazione e backup.
- Con le dimensioni attuali, così la sincronizzazione resta indivisibile e più semplice da capire che riprodurre e compattare i registri di operazioni di ogni dispositivo.

Rivedi la ADR 0008 solo se i file delle istantanee superano spesso i 5 MB, se un giro di sincronizzazione supera i 5 secondi sulle reti tipiche, o se Mindwtr ha bisogno di uno scambio in tempo reale tra più dispositivi. In quel caso, il progetto delle differenze dovrebbe estendere i metadati esistenti `rev` e `revBy` invece di introdurre uno schema di sequenze parallelo.

## Regole di unione

1. Gli elementi vengono abbinati tramite `id`.
2. Se un elemento esiste solo da una parte, viene tenuto.
3. Se esiste da entrambe le parti, l’unione usa la regola «vince l’ultima modifica» (LWW) basata sulle revisioni:
   - Quando ci sono i metadati di revisione, si confronta prima `rev` (vince il più alto). `rev` è un contatore delle modifiche di ogni elemento, non un vector clock, quindi più modifiche fatte offline su un dispositivo possono battere una sola modifica più recente su un altro.
   - Se le revisioni sono pari, si confronta `updatedAt` (vince il più recente).
   - Se anche le date e ore sono pari, si confronta `revBy` in ordine lessicografico quando le due parti hanno ID di dispositivo diversi, poi si applica lo spareggio deterministico con la firma normalizzata del contenuto. Il passaggio su `revBy` non dà priorità a un dispositivo; serve a far convergere su ogni nodo allo stesso vincitore i conflitti con stessa revisione e stessa data e ora, prima di ripiegare sulla firma del contenuto.
   - Gli elementi più vecchi senza metadati di revisione considerano i valori di `updatedAt` entro la soglia di 5 minuti di sfasamento degli orologi come un pareggio ambiguo, e usano il vincitore deterministico della firma. Fuori da quella finestra vince l’`updatedAt` più recente.
4. Le eliminazioni logiche usano l’ora dell’operazione:
   - Ora dell’operazione = `max(updatedAt, deletedAt)` per le tracce di eliminazione.
   - Nei conflitti tra elemento attivo ed elemento eliminato vince l’ora dell’operazione più recente.
   - Se le ore delle operazioni di eliminazione e di modifica sono entro 30 secondi l’una dall’altra e i numeri di revisione sono pari, Mindwtr conserva l’elemento attivo invece di dare subito ragione alla traccia di eliminazione. È la regola voluta della finestra ambigua, che può far ricomparire un’attività appena eliminata dopo una modifica contemporanea su un altro dispositivo.
   - Se dentro quella finestra di 30 secondi le revisioni sono diverse, vince comunque la revisione più alta.
   - Gli elementi più vecchi senza metadati di revisione preferiscono la traccia di eliminazione dentro la stessa finestra.
   - Il ripristino da backup è l’unica eccezione voluta fuori dalla finestra ambigua: se la parte attiva ha `revBy = "backup-restore"` e la sua ora dell’operazione è almeno pari a quella della traccia di eliminazione, vince l’elemento ripristinato.
   - Quando un’eliminazione vince su una modifica, Mindwtr scrive una voce diagnostica limitata `syncConflictDiscarded` con tipo di elemento, ID, tempi dell’operazione e metadati di revisione.
   - Quando l’elemento attivo viene conservato nella finestra ambigua, Mindwtr scrive una voce diagnostica limitata `Preserved live item during ambiguous delete-vs-live merge` e salva i metadati del conflitto nella cronologia o nelle impostazioni di sincronizzazione.
5. Un `deletedAt` non valido ripiega su `updatedAt`, per una valutazione prudente dell’ora dell’operazione.
6. Gli allegati vengono uniti per `id` dell’allegato, con le stesse regole LWW.
7. I metadati di ripristino dell’archiviazione di un progetto sono metadati di sincronizzazione opachi:
   - Archiviare un progetto registra metadati temporanei di ripristino sulle attività e sulle sezioni cambiate dall’archiviazione.
   - Questi metadati vengono ignorati dalle firme di confronto e da quelle deterministiche della sincronizzazione, quindi le sole registrazioni dell’archiviazione non creano un conflitto di contenuto né un vincitore deterministico.
   - Togliere dall’archivio ripristina solo gli elementi che corrispondono ancora alla modifica generata dall’archiviazione. Le attività eliminate, modificate a mano o spostate in un altro progetto restano come sono e possono conservare i metadati opachi finché l’elemento non viene riscritto da una vera modifica dell’utente o della sincronizzazione.
8. Gli ambiti usano le tracce di eliminazione:
   - Eliminare un ambito crea una traccia di eliminazione solo per l’ambito stesso. I progetti e le attività attivi in quell’ambito vengono staccati (il loro `areaId` viene tolto con una nuova revisione) e restano attivi. L’eliminazione di un ambito non elimina mai i suoi figli.
   - Ripristinare un ambito non ricollega i figli staccati in precedenza; restano attivi senza ambito.
   - Se un’istantanea in arrivo fa riferimento a un ambito mancante o eliminato, la riparazione della sincronizzazione toglie il riferimento `areaId` superato e registra una revisione di riparazione.
   - La riparazione avviene anche sulle tracce di eliminazione, così progetti e attività eliminati non conservano collegamenti superati agli ambiti se poi vengono ripristinati.
   - I valori di ordine degli ambiti mancanti vengono ricostruiti durante l’unione e segnati con `revBy: "sync-repair"`, così la riparazione non viene sovrascritta di continuo dagli altri nodi.
9. Le impostazioni si uniscono secondo le preferenze di sincronizzazione:
   - Aspetto, lingua, pianificazione GTD, calendari esterni, IA e filtri salvati si possono unire in modo indipendente.
   - La risoluzione dei conflitti usa date e ore a livello di gruppo (`appearance`, `language`, `gtd`, `externalCalendars`, `ai`, `savedFilters`).
   - Modifiche contemporanee a campi diversi dello stesso gruppo possono comunque ridursi all’aggiornamento più recente del gruppo.
   - I filtri salvati si uniscono per `id` del filtro. I conflitti tra due filtri salvati attivi usano rigorosamente l’`updatedAt` del filtro; lo spareggio deterministico vale solo quando le date e ore sono pari o inutilizzabili.
   - Una rinuncia locale in `syncPreferences` vale nei due sensi per quel gruppo: Mindwtr non invia quel gruppo al server e non accetta le sue modifiche in arrivo.
   - I segreti non si sincronizzano mai: chiavi API, URL personalizzati degli endpoint IA (compreso quello del riconoscimento vocale), parametri aggiuntivi delle richieste e percorsi dei modelli locali. Un endpoint personalizzato si inserisce una volta su ogni dispositivo.
10. Il recupero delle scritture remote è esplicito:
   - I dati locali vengono scritti prima con `pendingRemoteWriteAt`.
   - La scrittura remota toglie il segno se riesce.
   - Le scritture remote non riuscite pianificano nuovi tentativi con un’attesa esponenziale da 5 secondi fino a 5 minuti.
   - Dopo 12 tentativi di scrittura remota non riusciti, Mindwtr segna la sincronizzazione come `error` e mostra l’errore del backend invece di riprovare all’infinito.
   - La diagnostica di sincronizzazione locale al dispositivo resta locale e viene tolta prima delle scritture remote.
11. Misure dello sfasamento degli orologi:
   - Le statistiche dell’unione registrano lo sfasamento più grande osservato.
   - Compaiono avvisi quando lo sfasamento supera i 5 minuti.
   - I valori futuri di `updatedAt` più avanti di 5 minuti rispetto all’orologio al momento dell’unione vengono limitati per il confronto e contati in `futureTimestampClamps`.
   - Se entrambe le parti dello stesso elemento vengono limitate nel futuro, Mindwtr scrive una voce diagnostica limitata `Both merge candidates had future updatedAt timestamps clamped` con l’ID dell’elemento e l’ora della limitazione.
12. Le modifiche locali durante la sincronizzazione non usano un blocco rigido:
   - Su computer e dispositivi mobili l’app rileva quando lo stato locale è cambiato durante la fase di scrittura della sincronizzazione.
   - Quando succede, il ciclo attuale si interrompe e viene messa in coda una nuova sincronizzazione, invece di sovrascrivere l’istantanea locale più recente.

## Pseudocodice

```text
read local
read remote
validate payload shape
normalize entities (timestamps, revision metadata)

for each entity type in [tasks, projects, sections, areas, people]:
  index local by id
  index remote by id
  for each id in union(localIds, remoteIds):
    if only one side exists: keep it
    else:
      winner = resolveWinner(localItem, remoteItem)
      mergedItem = mergeConflict(localItem, remoteItem, winner) // attachments/settings-specific logic
      push mergedItem

merge settings by sync preferences
validate merged payload
write local
write remote
record sync history and diagnostics
```

## Esempi di conflitti

### Esempio 1: elemento attivo contro eliminato

- Locale: attività `t1` aggiornata alle `10:01`, non eliminata
- Remoto: attività `t1` eliminata alle `10:03`
- Risultato: vince la versione eliminata (l’ora dell’operazione `10:03` è più recente)

### Esempio 1b: eliminazione contro modifica, caso ambiguo

- Locale: attività `t1` modificata alle `10:00:05`, ancora attiva
- Remoto: attività `t1` eliminata alle `10:00:20`
- Entrambi gli elementi hanno lo stesso numero di revisione
- Risultato: vince l’elemento attivo, perché le operazioni sono a soli 15 secondi di distanza e i metadati di revisione sono pari dentro la finestra di ambiguità

### Esempio 2: revisione e data e ora uguali

- Locale e remoto hanno entrambi `rev=4`, `updatedAt=10:00`
- Il contenuto è diverso (`title`, `tags`, ecc.)
- Risultato: il confronto deterministico delle firme sceglie lo stesso vincitore su tutti i dispositivi

### Esempio 3: deletedAt non valido

- La traccia di eliminazione locale ha `deletedAt="invalid-date"` e `updatedAt=09:30`
- L’elemento remoto attivo ha `updatedAt=10:00`
- Risultato: vince l’elemento attivo, perché l’eliminazione non valida ripiega su `updatedAt` (`09:30`)

## Allegati

- L’unione dei metadati avviene prima dell’allineamento dei trasferimenti dei file.
- L’URI e lo stato locale dell’allegato vincente vengono conservati quando sono utilizzabili.
- Se il vincitore non ha un URI locale utilizzabile, l’unione può ripiegare sull’URI e sullo stato dell’altra parte.
- `contentRev` e `fileHash` sono l’identità sincronizzata del contenuto del file allegato. Un dispositivo incrementa `contentRev` solo dopo che un hash conferma che i byte sono davvero cambiati, quindi un `contentRev` più alto vince i campi del contenuto anche quando l’altra parte vince l’unione a livello di allegato; a parità decide il vincitore di quell’unione. Un `contentRev` mancante conta come `0`, così i client che precedono il controllo del contenuto si uniscono senza problemi.
- La data di modifica e la dimensione registrate del file restano locali al dispositivo e vengono tolte prima di ogni scrittura remota. Descrivono la copia dei byte di quel dispositivo, e ogni dispositivo le ricalcola dopo il proprio caricamento o scaricamento. Tenerle fuori dall’elemento sincronizzato permette a un ciclo di sincronizzazione di rilevare un file modificato in locale confrontando i dati del file, senza scrivere una modifica remota a ogni ciclo.
- I conflitti tra eliminazione e modifica di un allegato usano la stessa unione e la stessa diagnostica `syncConflictDiscarded` di attività e progetti, quindi un allegato eliminato che vince su una modifica contemporanea dei metadati è visibile nella diagnostica.
- I file locali mancanti vengono gestiti più tardi dalla sincronizzazione o dallo scaricamento degli allegati.
- `settings.attachments.pendingRemoteDeletes` registra i file remoti che vanno ancora eliminati dopo l’eliminazione locale di un allegato.
- Le eliminazioni remote in sospeso vengono conservate finché l’eliminazione remota non riesce. Non vengono tolte per anzianità, perché toglierle prima di un esito positivo può lasciare sul backend file eliminati e orfani.
- Mindwtr Cloud offre anche un endpoint autenticato di pulizia degli orfani, che elimina i file allegati non usati dall’istantanea attuale.

## Unione sul server cloud

Mindwtr Cloud non è un semplice archivio di oggetti per `/v1/data`. Su un `PUT /v1/data` autenticato, il server legge l’istantanea esistente dello spazio dati, esegue lo stesso algoritmo di unione con l’istantanea in arrivo, valida il risultato unito e lo riscrive.

Conseguenze pratiche:

- Inviare un’istantanea completa non è una sovrascrittura forzata. Gli elementi remoti esistenti con revisioni più alte, ore dell’operazione più recenti o tracce di eliminazione vincenti possono sopravvivere al PUT.
- La riparazione dei riferimenti sul server può creare aggiornamenti a cascata, come tracce di eliminazione per le sezioni dei progetti eliminati.
- Le date e ore delle riparazioni generate dal server usano l’orologio del server. Così un orologio del client avanti non può spostare in avanti i metadati di riparazione del server.
- Le risposte riuscite a `PUT /v1/data` contengono `{ ok: true, stats, clockSkewWarning }`, così client e test possono controllare l’esito dell’unione usato dal server.

## Controllo veloce dei dati invariati

I client del cloud possono inviare `HEAD /v1/data` prima di scaricare un’istantanea completa. Il server restituisce i metadati `ETag`, `Last-Modified` e `Content-Length` senza corpo della risposta. I client confrontano quei metadati con l’ultima sincronizzazione riuscita e saltano il `GET /v1/data` completo quando lo spazio dati remoto non è cambiato.

Il server conserva l’ETag SHA-256 in base ai metadati del file, così i controlli `HEAD` ripetuti su dati invariati non ricalcolano l’hash dell’intera istantanea.

## Sincronizzazione pianificata in background

Su dispositivo mobile la sincronizzazione in background è pianificata con un intervallo minimo prudente di 15 minuti. L’attività in background carica il codice di importazione e sincronizzazione solo quando serve, poi esegue la stessa unione delle istantanee e la stessa logica dei nuovi tentativi di scrittura remota descritte sopra.

La sincronizzazione in background avviene quando capita: il sistema operativo può ritardare o saltare un’esecuzione, quindi la sincronizzazione manuale e quella in primo piano restano le strade affidabili per recuperare quando cambiano la connessione o le credenziali.

## Recupero con i nuovi tentativi

- Una scrittura remota non riuscita non scarta in silenzio lo stato locale appena unito.
- `pendingRemoteWriteAt`, `pendingRemoteWriteRetryAt` e `pendingRemoteWriteAttempts` vengono salvati in locale.
- La sincronizzazione successiva aspetta che scada la finestra del nuovo tentativo, poi riprova usando l’istantanea locale conservata più eventuali modifiche locali più recenti.
- Dopo 12 tentativi lo stato della sincronizzazione passa a `error`. L’istantanea locale conservata resta in locale e l’interfaccia dello stato dovrebbe invitare a controllare la connessione al backend o le credenziali.

## Limite della pulizia delle tracce di eliminazione

Le tracce di eliminazione proteggono le eliminazioni solo finché vengono conservate. La regola di conservazione attuale è limitata da `tombstoneRetentionDays`.

In pratica, un dispositivo rimasto offline più a lungo del periodo di conservazione può reintrodurre elementi le cui tracce di eliminazione sono già state tolte sugli altri dispositivi. Mindwtr considera questo il limite di coerenza documentato della sincronizzazione per istantanee. Chi usa l’app dovrebbe sincronizzare i dispositivi rimasti a lungo offline prima di fidarsi dei vecchi dati locali, e un lavoro futuro sul protocollo dovrebbe rifiutare le istantanee la cui ultima sincronizzazione riuscita è precedente alla soglia di pulizia, se servono garanzie più rigide.

## Diagnostica che puoi consultare

- Numero e ID dei conflitti
- Conteggio dei motivi dei conflitti e campioni limitati di conflitti
- Sfasamento massimo degli orologi osservato
- Correzioni di normalizzazione delle date e ore
- ID degli elementi le cui date e ore sono state normalizzate
- Numero e ID delle limitazioni di date e ore future
- Voci `syncConflictDiscarded` per i conflitti tra eliminazione e modifica in cui la parte attiva è stata scartata
- Stato e cronologia dell’ultima sincronizzazione nelle Impostazioni
- Dettaglio di ogni conflitto in Impostazioni → Sincronizzazione: il nome dell’elemento coinvolto, quali campi erano diversi e la versione di quale dispositivo ha vinto (limitato ai campioni più recenti)
- Riepiloghi dei conflitti in `mindwtr.log`, scritti anche con il log di debug spento (solo ID e nomi dei campi, mai il contenuto degli elementi)

## Documenti collegati

- [Dati e sincronizzazione](/it/data-sync/)
- [API cloud](/it/developers/cloud-api)
- [Installazione del cloud](/it/data-sync/cloud-deployment)
- [Diagnostica e log](/it/data-sync/diagnostics-logs)
- [API core](/it/developers/core-api)

## Risoluzione dei problemi

Se vedi conflitti ripetuti o avvisi di sfasamento:

1. Controlla gli orologi dei dispositivi (ora di rete automatica attiva).
2. Controlla la connessione e l’autenticazione del backend di sincronizzazione.
3. Esamina la diagnostica della sincronizzazione nelle impostazioni dell’app e nei log.
