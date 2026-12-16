# Comandi Rapidi di Apple

Mindwtr supporta i Comandi Rapidi di Apple tramite gli App Intents nativi su iPhone, iPad e sull’app nativa per Apple Watch, con un obiettivo preciso: il ciclo di cattura GTD. Fai entrare velocemente in Mindwtr le questioni aperte, poi rivedile e gestiscile dentro l’app. La versione 2 aggiunge la cattura silenziosa con le date, la lettura delle attività nei comandi rapidi e la ricerca in Spotlight.

Di proposito è un sistema più piccolo di quello, maturo, di Things. Mindwtr amplia le azioni con cautela, perché restino affidabili e non scavalchino mai i percorsi normali di Mindwtr per creare le attività, registrarne le revisioni e sincronizzarle.

## Disponibilità

Il supporto ai Comandi Rapidi di Apple è disponibile nelle versioni iOS che includono l’integrazione App Intents di Mindwtr.

Dove si può usare:

| Dove | Supportato |
| --- | --- |
| App Comandi Rapidi | Sì |
| Siri | Sì |
| Spotlight / comandi rapidi suggeriti | Sì |
| Tasto Azione che avvia un comando rapido | Sì |
| Azioni dirette da Apple Watch | Sì nell’app nativa per Watch: apri la cattura e avvia il Pomodoro. Incluse |
| CarPlay | No, non nella v1 |

## Azioni

I nomi delle azioni e dei parametri compaiono in inglese, come nell’app Comandi Rapidi.

### Capture to Mindwtr

Usa **Capture to Mindwtr** per mandare un’attività alla schermata di conferma della cattura nella Inbox di Mindwtr.

Parametri:

| Parametro | Obbligatorio | Note |
| --- | --- | --- |
| Task | Sì | Il titolo dell’attività. I titoli vuoti vengono rifiutati. |
| Note | No | Aggiunta come descrizione dell’attività. |
| Tags | No | Tag separati da virgole. Al salvataggio Mindwtr le normalizza in `#tag`. |
| Project | No | Corrisponde a un progetto attivo per titolo, oppure crea il progetto quando la cattura viene salvata. |

Che cosa succede quando si avvia:

1. Comandi Rapidi apre Mindwtr.
2. Mindwtr mostra la schermata di cattura con il titolo e gli eventuali metadati già compilati.
3. Controlli la cattura e la salvi con il normale flusso di Mindwtr.

L’attività non viene scritta direttamente da Swift. Così la creazione delle attività resta dentro la logica di archiviazione, SQLite, revisioni e sincronizzazione che Mindwtr usa già.

### Open Mindwtr List

Usa **Open Mindwtr List** per passare a una vista GTD.

Destinazioni supportate:

| Lista | Apre |
| --- | --- |
| Inbox | Inbox |
| Focus | Adesso / Prossimi passi |
| Waiting | In attesa |
| Someday | Prima o poi |
| Projects | Progetti |
| Review | Revisione |
| Calendar | Calendario |

Se non è impostata nessuna lista, il comando rapido apre la Inbox.

### Add to Mindwtr

Usa **Add to Mindwtr** (prima della v2 si chiamava **Add to Mindwtr Inbox**) per creare un’attività in silenzio, senza aprire Mindwtr. È l’azione da usare nelle automazioni di Comandi Rapidi. Un orario, un evento del calendario o un luogo possono aggiungere un’attività senza che nessuno tocchi il telefono.

Parametri:

| Parametro | Obbligatorio | Note |
| --- | --- | --- |
| Task | Sì | Il titolo dell’attività. Con un titolo vuoto il comando rapido fallisce. |
| Note | No | Aggiunta come descrizione dell’attività. |
| Tags | No | Tag separati da virgole. Mindwtr le normalizza in `#tag`. |
| Project | No | Corrisponde a un progetto attivo per titolo. I progetti sconosciuti o archiviati vengono ignorati, e l’attività arriva comunque nella Inbox. |
| Due date | No | La scadenza dell’attività. Viene salvata come data senza orario, quindi da sola non programma mai un promemoria. |
| Start date | No | La data di inizio dell’attività, solo data come la scadenza. |

Il testo di **Task** supporta tutta la [sintassi della cattura rapida](/it/use/mobile#quick-add-syntax) (`/due:`, `@context`, `#tag`, `+Project` e il resto). Viene interpretato quando l’attività viene creata, esattamente come nella casella di cattura dell’app, e la sintassi riconosciuta sparisce dal titolo proprio come nell’app.

Che cosa succede quando si avvia:

1. L’azione mette in coda la cattura sul dispositivo e termina subito. Mindwtr resta in background.
2. Alla prossima apertura di Mindwtr (o quando torna in primo piano), l’attività in coda viene creata nella Inbox attraverso il normale percorso di archiviazione e sincronizzazione. Un’attività con una data di inizio va invece in Prossimi passi.

Poiché l’attività viene creata alla prossima apertura, non compare sugli altri dispositivi sincronizzati, e nessun promemoria scatta, finché Mindwtr non torna in esecuzione su quell’iPhone o iPad. Il parametro **Project** non crea mai nuovi progetti; un `+Project` scritto nel testo dell’attività invece segue le regole della cattura rapida e può crearne uno.

### Get Mindwtr Tasks

Usa **Get Mindwtr Tasks** per leggere le attività in un comando rapido senza aprire l’app, e passarle ad altre azioni (leggerle ad alta voce, mostrare un menu, inviarle da qualche parte).

| Parametro | Obbligatorio | Note |
| --- | --- | --- |
| List | Sì | Una tra Inbox, Focus, Next, Waiting, Someday. |
| Project | No | Un progetto attivo, per titolo. Se è impostato, ha la precedenza sulla lista. |

I risultati vengono da un’istantanea che Mindwtr aggiorna mentre è in esecuzione, con al massimo 50 attività per lista o progetto, quindi rispecchiano l’ultima volta in cui l’app era aperta: sono aggiornati quanto i widget.

### Attività in Spotlight

Da iOS 18, le attività di Mindwtr compaiono nella ricerca di Spotlight. Aprirne una ti porta alla lista dell’attività in Mindwtr. L’indice si aggiorna quando l’app è in esecuzione, come per Get Mindwtr Tasks.

### Esempio: attività attivata dal calendario

1. Nell’app **Comandi Rapidi**, apri **Automazione** e crea una nuova automazione.
2. Scegli un evento che la attivi, per esempio un evento del calendario il cui titolo contiene «raccolta rifiuti».
3. Aggiungi l’azione **Add to Mindwtr** di Mindwtr e imposta **Task** su «Portare fuori la spazzatura».
4. Imposta l’automazione su **Esegui immediatamente**, così non chiede conferma.

## Comandi rapidi di esempio

### Cattura con un tocco senza aprire Mindwtr

I widget di iOS non possono mostrare un campo di testo o una finestra di cattura: un pulsante del widget può solo aprire l’app o avviare un’azione senza schermata. Per avere il flusso di Android, un tocco e un piccolo riquadro sopra quello che stai facendo, crea una volta questo comando rapido:

1. In **Comandi Rapidi**, crea un nuovo comando rapido e chiamalo «Cattura».
2. Aggiungi **Chiedi input** (tipo Testo, richiesta «Attività»). Tocca il microfono nel riquadro per dettare invece di scrivere.
3. Aggiungi l’azione **Add to Mindwtr** di Mindwtr e passa l’input a **Task**. Qui funziona la sintassi della cattura rapida (`/due:tomorrow`, `@phone`, `#tag`).
4. Mettilo dove starebbe il widget: **Aggiungi a schermata Home** dai dettagli del comando rapido gli dà un’icona accanto al widget; **Impostazioni → Tasto Azione** lo avvia con il tasto laterale; su iOS 18 puoi aggiungerlo al Centro di Controllo; **Impostazioni → Accessibilità → Tocco → Tocco posteriore** lo avvia con un doppio tocco sul retro del telefono.

Quando lo avvii, mostra un piccolo riquadro di testo, salva e ti riporta a quello che stavi facendo. Mindwtr resta chiuso, e l’attività viene creata nella Inbox alla prossima apertura dell’app, come ogni cattura con **Add to Mindwtr**. Usa invece **Capture to Mindwtr** quando vuoi controllare l’attività prima di salvarla.

### Cattura a voce

1. Apri l’app **Comandi Rapidi** di Apple.
2. Crea un nuovo comando rapido.
3. Aggiungi **Detta testo** o **Chiedi input**.
4. Aggiungi l’azione **Capture to Mindwtr** di Mindwtr.
5. Passa il testo dettato a **Task**.
6. Se vuoi, imposta **Tags** su qualcosa come `phone,errands`.

È utile per catturare al volo mentre cammini, sei in viaggio o passi da un’app all’altra. In alcuni ambienti il riconoscimento vocale di Siri può ancora perdere delle parole, quindi controlla la cattura prima di salvarla.

### Cattura da Apple Watch {#capture-from-apple-watch}

Usa l’[app nativa per Apple Watch](/it/use/mobile#apple-watch-companion) per catturare dal polso. Installala dall’app Watch dell’iPhone, poi tocca **Speak to Capture** per registrare un audio che l’iPhone trascriverà, o **Type** per scrivere il testo. Non ti servono un server né la sincronizzazione cloud. Il Watch tiene in coda le catture mentre il telefono non è raggiungibile e le consegna quando la connessione torna. Vedi la guida dell’app per Watch per disponibilità e configurazione.

Per mandare il testo dettato al tuo server da un comando rapido del Watch, usa la ricetta facoltativa del [webhook di cattura self-hosted](/it/power-users/capture-webhook), qui sotto.

1. Nell’app **Comandi Rapidi** di Apple sull’iPhone, crea un comando rapido e chiamalo «Capture to Mindwtr».
2. Aggiungi **Detta testo**.
3. Aggiungi **Ottieni contenuti dell’URL** e imposta l’URL su `https://your-server.example/v1/capture`, con l’indirizzo del tuo server al posto dell’esempio.
4. Imposta **Metodo** su **POST**.
5. Aggiungi un’intestazione chiamata `Authorization` con il valore `Bearer <token>`, usando uno dei token del tuo server.
6. Imposta **Corpo richiesta** su **Testo** e passagli il testo dettato. Per inviare invece un JSON, usa un campo `transcription` con il testo dettato e un campo `client` impostato su Apple Watch.
7. Apri i dettagli del comando rapido e attiva **Mostra su Apple Watch**.
8. Avvialo sull’orologio dall’app **Comandi Rapidi**, da una complicazione del quadrante o dallo Smart Stack. Lo stesso comando rapido funziona anche sull’iPhone, da Siri o dal tasto Azione.
9. Il testo dettato diventa un’attività nella Inbox e arriva sugli altri dispositivi alla sincronizzazione successiva.

### Aprire Adesso dal tasto Azione

1. Crea un comando rapido con **Open Mindwtr List**.
2. Imposta **List** su **Focus**.
3. Nelle Impostazioni di iOS, assegna quel comando rapido al tasto Azione.

## Alternativa: schema URL

Mindwtr supporta anche l’automazione tramite schema URL. Usalo quando un altro strumento di automazione non vede gli App Intents nativi.

| URL | Azione |
| --- | --- |
| `mindwtr://capture?title=Buy%20groceries` | Apre la cattura con un titolo |
| `mindwtr://capture?title=Buy%20groceries&note=From%20store` | Apre la cattura con titolo e nota |
| `mindwtr://capture?title=Buy%20groceries&project=Shopping&tags=errands,home` | Apre la cattura con progetto e tag |
| `mindwtr://open-feature?feature=focus` | Apre Adesso |
| `mindwtr://open-feature?feature=review` | Apre Revisione |

Nomi alternativi accettati per la cattura:

| Campo | Nomi alternativi |
| --- | --- |
| Titolo | `title`, `text`, `name`, `thingName`, `itemListElementName`, `itemListName` |
| Nota | `note`, `description`, `body`, `thingDescription`, `itemListDescription` |

## Limiti attuali

Il supporto di Mindwtr ai Comandi Rapidi non include ancora:

- Azioni per modificare, completare, duplicare, eliminare o agire su più attività insieme.
- Ripetizioni o promemoria programmati da Comandi Rapidi (scadenza e data di inizio sono solo date).
- CarPlay.

Le prossime azioni previste, oltre alla cattura, sono quelle di scrittura, costruite sulle entità attività introdotte nella v2. Richiedono una progettazione attenta, perché le modifiche e le scritture in background devono rispettare la sincronizzazione con i dati in locale e le regole del flusso GTD di Mindwtr.

## Link utili

- [Guida per dispositivi mobili](/it/use/mobile)
- [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow)
- [Dati e sincronizzazione](/it/data-sync/)
- [Things: Using Apple Shortcuts](https://culturedcode.com/things/support/articles/2955145/)
- [Things: Shortcuts Actions](https://culturedcode.com/things/support/articles/9596775/)
- [Apple: App Intents overview](https://developer.apple.com/videos/play/wwdc2024/10210/)
