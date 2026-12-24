# Domande frequenti

Le domande più frequenti su Mindwtr.

---

## In generale

### Che cos’è Mindwtr?

Mindwtr è un’app di produttività multipiattaforma basata su Getting Things Done (GTD), che ti aiuta a catturare, elaborare, organizzare le tue attività e ad agire. È disponibile per computer (Windows, macOS, Linux) e dispositivi mobili (Android, iOS).

### Mindwtr è gratuito? Resterà gratuito?

Sì. Mindwtr è open source (AGPL-3.0) e gratuito. Non ci sono contenuti a pagamento, abbonamenti o piani premium per la sincronizzazione o per altro. L’intenzione è che resti così: un buon software dovrebbe essere accessibile a tutti, qualunque sia la loro situazione economica, e il sostegno dovrebbe venire da chi sceglie di darlo, non da un muro di pagamento.

Il progetto ha costi reali e continui: la quota annuale per sviluppatori Apple, l’hosting, gli strumenti di sviluppo e il tempo dedicato a funzioni, correzioni e supporto alla comunità. Le [donazioni](https://mindwtr.app/donate) sono ciò che lo rende sostenibile.

Una precisazione onesta: oggi le donazioni non coprono i costi e la differenza la paga il manutentore. Se un giorno questo divario diventasse troppo grande da sostenere, si potrebbe aggiungere un servizio facoltativo a pagamento (per esempio un server di sincronizzazione ospitato, per chi non vuole gestirne uno proprio). L’app in sé resterà comunque gratuita e open source. Nulla di ciò che puoi fare oggi finirà dietro un pagamento.

### Per quanto tempo sarà mantenuto Mindwtr?

Mindwtr è un progetto nato dalla passione ed è anche lo strumento con cui il manutentore organizza la propria vita: viene mantenuto perché a lui per primo serve che lo sia. La cronologia dei commit è il quadro onesto di come questo avviene nella pratica.

Nessun progetto di una sola persona può promettere «per sempre», quindi Mindwtr è progettato per rendere sicuro il caso peggiore: tiene i dati in locale, i tuoi dati stanno in formati aperti, in file che controlli tu, e il codice è AGPL con build riproducibili su canali indipendenti. Anche se lo sviluppo si fermasse, l’app continuerebbe a funzionare offline, i tuoi dati resterebbero leggibili e chiunque potrebbe fare un fork del codice. Puoi affidargli il tuo modo di lavorare, oppure andartene, con i dati intatti in qualsiasi momento.

### Mindwtr è generato dall’IA? Qual è la posizione del progetto sull’IA?

Mindwtr è sviluppato con l’aiuto dell’IA, non generato dall’IA. La differenza conta.

L’architettura, la direzione del prodotto, la progettazione delle funzioni e la filosofia GTD alla base di Mindwtr sono decise dal manutentore, che ne è responsabile. Gli strumenti di IA aiutano nell’esecuzione: scrivere più in fretta una prima versione del codice, ridurre il codice ripetitivo, migliorare i testi e accelerare la ricerca dei bug. Ogni modifica pubblicata viene comunque definita, rivista e provata, e il manutentore risponde del risultato.

Lo sviluppo assistito dall’IA è oggi una pratica normale dell’ingegneria del software, anche nelle grandi aziende tecnologiche e nell’open source. L’IA è uno strumento, come gli IDE, il completamento automatico, la documentazione e Stack Overflow. Usarla non elimina il lavoro dello sviluppatore: lo sposta di più verso la direzione, il giudizio, la revisione, l’integrazione e la verifica.

Mindwtr è mantenuto da un solo sviluppatore con più di 10 anni di esperienza nell’ingegneria del software. È questa esperienza a rendere l’IA utile invece che pericolosa: sapere che cosa costruire e che cosa no, quando un risultato è sbagliato e come mantenere coerente il sistema. L’IA aiuta un progetto così ampio a restare gestibile da una sola persona, ma non decide la progettazione e non risponde del risultato.

Le risposte nelle issue e nelle discussioni le scrive il manutentore. L’IA può servire a rifinire l’inglese, ma nessun agente smista o risponde automaticamente alle issue.

Per i contributi, vedi la [sezione sul codice scritto con l’aiuto di LLM in CONTRIBUTING.md](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md#llm-assisted-coding-vibe-coding).

### Perché ci sono così tanti commit e segnalazioni?

Mindwtr è un’app multipiattaforma per l’utente finale, non una piccola libreria o un programma a riga di comando con pochi comandi. Comprende app per computer e dispositivi mobili, salvataggio in locale, backend di sincronizzazione, importazioni, notifiche, cattura rapida, widget, traduzioni, canali di installazione e scelte sul flusso di lavoro GTD. Un prodotto così genera molti piccoli commit di aggiustamento, perché rifiniture dell’interfaccia, differenze tra piattaforme, correzioni dei pacchetti e segnalazioni di casi limite fanno parte della normale manutenzione.

Anche il numero di issue pubbliche è volutamente ampio. Le issue su GitHub comprendono richieste di funzioni, miglioramenti dell’esperienza d’uso, casi particolari di una piattaforma, segnalazioni sui pacchetti di rilascio, lacune nella documentazione e bug confermati. Molte segnalazioni non bloccano il flusso principale di cattura, organizzazione e revisione, ma vengono comunque seguite pubblicamente, così chi usa l’app può vedere che cosa è noto e che cosa è cambiato. Le correzioni rapide fanno parte del modello di manutenzione, non sono il segno che le issue vengono ignorate o nascoste.

### Esiste una roadmap o una pagina con le prossime funzioni?

Non esiste una pagina fissa con la roadmap. La roadmap viva è l’elenco delle issue su GitHub:
https://github.com/dongdongbh/Mindwtr/issues

Se vuoi chiedere una funzione, apri una issue e descrivi il modo di lavorare che vuoi rendere possibile.

### Dove segnalo i bug o chiedo nuove funzioni?

Il posto migliore è una **issue su GitHub**. Tiene insieme log, dettagli del dispositivo e risposte in un unico punto tracciabile e ricercabile, così non si perde nulla:
https://github.com/dongdongbh/Mindwtr/issues

Altri modi per contattare lo sviluppatore:

- **Feedback dall’app**: usa **Invia feedback** in **Impostazioni → Informazioni**, quando è disponibile nella tua versione. Invia una segnalazione di bug, una richiesta di funzione o un’altra nota senza bisogno di un account GitHub; il campo per l’email di risposta è facoltativo. Per le segnalazioni di bug, **Includi la diagnostica recente** allega un riepilogo limitato delle viste e delle azioni recenti nell’app, più gli eventuali log diagnostici recenti; funziona anche con il log dettagliato disattivato e il riepilogo aggiunto non viene salvato sul dispositivo. I dettagli sono nell’[informativa sulla privacy](https://mindwtr.app/privacy). Mindwtr tiene i dati in locale e non ha un account con un’email per contattarti. Se lasci vuoto il campo dell’email, una conferma ti permette di aggiungere un indirizzo o di inviare senza risposta; senza indirizzo non è possibile risponderti né ricontattarti.
- **Email**: per tutto ciò che non va in una issue pubblica (una domanda privata o sul tuo account), scrivi a [support@mindwtr.app](mailto:support@mindwtr.app).

Se segnali un bug, indica la tua **piattaforma** e la **versione dell’app** (Impostazioni → Informazioni): così è più facile aiutarti.

Se Mindwtr ti è utile, le possibilità di sostegno sono elencate nella [pagina del supporto](https://mindwtr.app/support).

### Come posso dare un parere sull’interfaccia senza mostrare le mie attività?

Su computer o dispositivo mobile apri **Impostazioni → Dati → Apri la sandbox** per lavorare con attività e progetti fittizi. Puoi modificare gli esempi per schermate o registrazioni, poi usa **Ripristina** per riportarli com’erano o **Esci** per tornare al tuo spazio di lavoro. I dettagli, comprese le impostazioni temporanee delle versioni più recenti, sono in [Registrare con dati di esempio](/it/data-sync/diagnostics-logs#record-with-sample-data). Controlla l’immagine prima di condividerla: la sandbox non nasconde le notifiche del sistema operativo né le altre app.

### Posso aprire più finestre?

Per ora no. L’app per computer ha una sola finestra, per mantenere sicuro e coerente il modello di dati SQLite in locale. Le finestre multiple sono una richiesta frequente, ma non sono ancora disponibili.

### Esiste una pagina per le donazioni?

Sì. Nella [pagina delle donazioni](https://mindwtr.app/donate) trovi tutti i modi per sostenere il progetto.

### Quali lingue sono supportate?

Al momento Mindwtr offre queste lingue, elencate più o meno per numero totale di parlanti nel mondo:

- English
- 中文（简体）
- 中文（繁體）
- हिन्दी
- Español
- العربية
- Français
- Português (Brasil)
- Русский
- Bahasa Indonesia
- Deutsch
- 日本語
- فارسی
- Tiếng Việt
- Türkçe
- 한국어
- Italiano
- Polski
- Українська
- Nederlands
- Čeština
- Svenska
- Dansk
- Magyar

### Dove sono salvati i miei dati?

Tutti i dati sono salvati in locale sul tuo dispositivo:
- **Dati su computer (Linux):** `~/.local/share/mindwtr/data.json`
- **Configurazione su computer (Linux):** `~/.config/mindwtr/config.toml`
- **Windows/macOS:** `%APPDATA%/mindwtr/` oppure `~/Library/Application Support/mindwtr/`
- **Dispositivi mobili:** memoria interna dell’app

I dettagli sono in [Dati e sincronizzazione](/it/data-sync/).

### C’è una sincronizzazione cloud?

Mindwtr supporta la sincronizzazione tramite file, WebDAV, il Cloud self-hosted e Dropbox (nelle versioni che lo supportano). Vedi [Dati e sincronizzazione](/it/data-sync/).

### Qual è il metodo di sincronizzazione più veloce: cartella locale o WebDAV?

A parità di hardware e di distanza di rete, **la sincronizzazione con una cartella locale di solito è più veloce** di WebDAV. La sincronizzazione con una cartella legge e scrive lo snapshot con semplici operazioni sul file system, mentre WebDAV aggiunge a ogni richiesta i viaggi HTTP, l’autenticazione e l’elaborazione del server. La differenza si vede soprattutto con gli allegati grandi, che con WebDAV vengono caricati e scaricati uno per uno. Detto questo, il collo di bottiglia di solito è il servizio di archiviazione dietro la cartella (per esempio un client Syncthing o di un cloud che sincronizza in background), non Mindwtr. Scegli il backend adatto alla tua configurazione; in [Ciclo di vita dei dati](/it/data-sync/data-lifecycle) trovi che cosa si sposta davvero durante una sincronizzazione.

### Mindwtr supporta direttamente la sincronizzazione con iCloud?

Sì, nelle versioni per Apple che la supportano.

- **iPhone / iPad:** il backend nativo **iCloud** è disponibile in **Impostazioni → Sincronizzazione**
- **macOS:** il backend nativo **iCloud** è disponibile in **Impostazioni → Sincronizzazione**
- **Android / Windows / Linux:** nessun backend iCloud nativo

Vedi [Sincronizzazione iCloud](/it/data-sync/icloud) e [Dati e sincronizzazione](/it/data-sync/).

### Come sincronizzo con OneDrive (soprattutto su Android)?

Mindwtr funziona già con OneDrive **tramite la sincronizzazione con file**:

- **Windows/macOS:** metti il file `data.json` di Mindwtr nella tua cartella di OneDrive. La sincronizzazione la gestisce OneDrive in automatico.
- **Android:** l’app ufficiale di OneDrive **non** offre una vera sincronizzazione bidirezionale delle cartelle.  
  Usa un’app «ponte» come **OneSync (Autosync for OneDrive)** o **FolderSync** per tenere sincronizzata una cartella locale.  
  Poi indica a Mindwtr quella cartella locale in **Impostazioni → Sincronizzazione** (Mindwtr usa il file `data.json` al suo interno).

È lo stesso approccio usato da app che tengono i dati in locale, come Obsidian.

### Perché Mindwtr non ha un pulsante «Accedi con OneDrive / Google Drive»?

Mindwtr tiene i dati in locale ed è pensato per funzionare offline.

Ora Mindwtr supporta la sincronizzazione nativa con **Dropbox OAuth** nelle versioni compatibili, ma **non** offre un’integrazione OAuth nativa con OneDrive o Google Drive.
Estenderla a tutti i provider comporterebbe molta manutenzione e molti adempimenti in più.

Per OneDrive e Google Drive, la sincronizzazione con file lascia i dati sotto il tuo controllo ed evita un grosso carico di manutenzione e sicurezza.

### Mindwtr si integra con la posta (Gmail/Outlook) o accetta email inoltrate?

Sì. Mindwtr offre tre modi per catturare dalle email:

- **Cattura da una cartella IMAP, su computer:** in **Impostazioni → Integrazioni → Cattura email** collega Gmail, iCloud Mail, Fastmail o un altro server IMAP standard con una password per le app. Sposta o inoltra la posta nella cartella che scegli. Finché Mindwtr per computer è aperto, controlla la cartella ogni cinque minuti e crea nella Inbox un’attività con l’oggetto come titolo e il mittente e il testo nella descrizione. L’importazione legge soltanto e ricorda i messaggi già catturati.
- **Condivisione da dispositivo mobile:** condividi con Mindwtr il contenuto selezionato di un’email, su Android o iOS, dalle app di posta che lo permettono.
- **Automazione self-hosted:** se usi il server Mindwtr Cloud, Power Automate o un altro sistema di automazione della posta può inviare attività alla Inbox tramite la sua API. È questa, al momento, la strada per Outlook.com e Microsoft 365.

L’integrazione per computer non supporta l’accesso con Outlook/Microsoft 365, l’OAuth nativo di Gmail o Outlook, né POP3. Mindwtr non offre nemmeno un indirizzo ospitato come `add@mindwtr.com`. La cattura delle email va in una sola direzione: non invia né sincronizza la posta, non crea attività condivise di gruppo e non trasforma la posta in copia nascosta in attività **In attesa**.

La configurazione e le opzioni per i singoli provider sono in [Cattura via email](/it/power-users/email-capture).

---

## Funzioni

### Che cos’è GTD?

Getting Things Done (GTD) è un metodo di produttività ideato da David Allen. È fatto di cinque fasi: Catturare, Elaborare, Organizzare, Rivedere e Agire. Vedi la [Panoramica di GTD](/it/use/gtd-overview).

### Come corrispondono gli orizzonti di GTD a Mindwtr? {#how-do-gtd-horizons-map-to-mindwtr}

Mindwtr rappresenta in modo nativo gli orizzonti più bassi:

- **Orizzonte 0 (azioni):** Prossimi passi e liste di attività.
- **Orizzonte 1 (progetti):** veri e propri progetti.
- **Orizzonte 2 (ambiti):** gli ambiti raggruppano i progetti collegati.

Per gli orizzonti 3–5 (obiettivi, visione, scopo), tieni un elemento **Riferimento** o una nota collegata e riguardalo con un’attività ricorrente. Scegli la frequenza di revisione che ti si adatta, settimanale, mensile o più rara; non c’è un numero obbligatorio di obiettivi o di ambiti.

Una nota semplice può usare queste domande:

- **Scopo e principi:** che cosa conta per me? Quali limiti voglio rispettare?
- **Visione:** come sarebbe un futuro ricco di senso?
- **Obiettivi:** quali risultati meritano attenzione adesso?
- **Revisione:** che cosa dovrei continuare, cambiare, smettere o cominciare?

Durante la revisione apri quel materiale e chiediti se stai trascurando un obiettivo importante o se un impegno attuale non vale più la pena. Aggiusta di conseguenza progetti, ambiti e prossimi passi. Non serve collegare ogni attività o progetto a una scheda separata di obiettivo o di visione.

La discussione sulla progettazione è nella [discussione n. 1080](https://github.com/dongdongbh/Mindwtr/discussions/1080). È una pratica di revisione che usa le note esistenti, non un passo in più richiesto dall’app.

### A che cosa serve la sezione di progetto?

Una **sezione di progetto** è un gruppo con un nome dentro un progetto. Usa le sezioni per tenere leggibile un progetto lungo, per esempio **Design**, **Sviluppo** e **Contenuti** dentro un progetto **Lanciare il sito web**.

Le sezioni non sono sottoattività e non sono progetti separati. Sono solo intestazioni per le attività che appartengono allo stesso risultato di progetto.

Il campo **Sezione** di un’attività la assegna a una delle sezioni del suo progetto. Ha effetto solo se l’attività appartiene già a un progetto che ha delle sezioni. Se l’attività non ha un progetto, o il progetto non ha sezioni, lascialo vuoto.

### Perché un progetto può avere più attività in Prossimo passo?

In Mindwtr, **Prossimo passo** è uno stato dell’attività: l’attività è stata elaborata ed è eseguibile. Non sempre coincide con «l’unico prossimo passo» di un progetto.

È il tipo di progetto a decidere che cosa viene mostrato:

- **Sequenziale:** viene mostrata una sola attività disponibile in Prossimo passo alla volta. Le successive restano nel progetto e aspettano il loro turno.
- **Parallelo:** possono essere mostrate più attività indipendenti in Prossimo passo, perché si possono fare in qualsiasi ordine.

I passi successivi di un progetto sequenziale non sono **Riferimento**. Riferimento serve per il materiale di supporto non eseguibile: note e documenti.

### Come segno un progetto come concluso?

**Completalo.** Apri il progetto e usa **Completa** (nel menu **...** dell’intestazione del progetto su computer, sotto **Azioni** nei dettagli del progetto su dispositivo mobile). Le attività non finite vengono completate insieme al progetto, il progetto passa nella sezione **Completati** in fondo all’elenco dei Progetti e **Riattiva** ripristina tutto se l’hai completato troppo presto. Un progetto completato viene salvato come archiviato, quindi compare anche sotto **Progetti** nella vista Archiviate. Quando finisci l’ultima azione di un progetto, la domanda «Qual è il prossimo passo?» offre direttamente anche **Completa progetto**, così raramente devi cercare il pulsante. Altrimenti, un progetto con tutte le attività fatte resta attivo finché non chiudi tu il risultato: è un utile promemoria durante la revisione settimanale.

### Posso trasformare un’attività in un progetto?

Sì. Il momento più comodo è mentre elabori la Inbox: quando la procedura guidata chiede se un elemento richiede più di un passaggio, rispondi sì e l’elemento catturato diventa un progetto, a cui dai un nome e di cui definisci il primo prossimo passo. Le altre azioni che aggiungi tornano nella Inbox con il progetto già collegato, così ognuna viene elaborata a sua volta. Vedi [Il flusso di lavoro GTD](/it/use/gtd-workflow).

### Perché un’attività non compare in Adesso?

Adesso mostra di proposito solo ciò su cui puoi agire subito, quindi un’attività può essere nascosta per vari motivi:

- Ha una **data di inizio futura**: ricomparirà quando arriva la data. Nell’attesa, un inizio o una prossima ricorrenza entro i prossimi 7 giorni compare comunque come riga di sola lettura in **In arrivo**.
- È un’**attività ricorrente la cui data non è ancora arrivata**: un’attività ricorrente senza data di inizio viene rimandata alla sua prossima scadenza o data di revisione, a differenza di un’attività singola, la cui scadenza resta visibile in anticipo.
- È un’**attività successiva in un progetto sequenziale**, quindi viene mostrata solo la prima attività disponibile.
- Un **filtro per contesto** attivo la esclude.
- Il suo stato non è eseguibile (Inbox, Prima o poi, In attesa).

Usa **Progetti**, **Contesti** o **Cerca** per vedere l’elenco completo delle attività. Vedi [Come Adesso ordina le azioni disponibili](/it/use/gtd-workflow#how-focus-sorts-available-actions).

### Mindwtr supporta le date di inizio o uno scadenzario?

Sì, entrambi:

- La **data di inizio** rimanda un’attività: un inizio futuro la tiene fuori da Adesso e da Prossimi passi, e l’attività ricompare con il suo stato quando arriva la data. Adesso mostra in anteprima, nella sezione di sola lettura **In arrivo**, le attività rimandate che compariranno nei prossimi 7 giorni, con la data in cui ciascuna comparirà; per vedere quelle più lontane usa **Progetti** o **Cerca**.
- La **data di revisione** funziona da scadenzario: quando arriva, Mindwtr ti ripropone l’attività perché tu la riconsideri. Non cambia nulla finché non decidi.
- L’**anticipo dell’inizio** lega l’inizio alla scadenza (per esempio, l’attività diventa visibile due giorni prima della scadenza).

Vedi [Date e stato](/it/use/gtd-workflow#dates-vs-status).

### Come attivo la priorità o il tempo stimato?

**Priorità** compare per impostazione predefinita nella sezione **Organizzazione** dell’editor dell’attività. Altri campi facoltativi come **Tempo stimato**, **Livello di energia** e **Luogo** all’inizio sono nascosti, così l’editor resta essenziale.

Puoi scegliere i campi dell’editor in:

**Impostazioni -> GTD -> Layout editor attività**

Lì puoi mostrare, nascondere o riordinare **Priorità**, **Tempo stimato** e gli altri campi facoltativi. Un campo nascosto compare comunque da solo quando un’attività ha già un valore in quel campo.


### Che differenza c’è tra attività completate e archiviate?

Usa **Completate** per le attività che hai finito di recente. Le attività completate conservano la data di completamento, restano visibili in **Cronologia → Completate** e sono utili durante la revisione giornaliera o settimanale, quando vuoi vedere che cosa hai concluso.

Usa **Archiviate** per le attività completate che vuoi mettere via. Le attività archiviate sono nascoste dalle normali liste e restano disponibili in **Cronologia → Archiviate** per la ricerca, il ripristino o l’eliminazione definitiva. Archiviare non elimina l’attività.

In pratica, considera Completate come un registro a breve termine di ciò che hai finito e Archiviate come la cronologia a lungo termine. L’impostazione **Archivia automaticamente le attività completate** può spostare le attività da Completate ad Archiviate dopo un numero di giorni a tua scelta, oppure puoi impostarla su **Mai** se preferisci tenere tutto in Completate.


### Come funzionano le attività ricorrenti?

Mindwtr offre due modi di ripetere un’attività:

- **Rigida** (calendario fisso): la data successiva dipende solo dallo schema di ripetizione.
  Esempio: ogni 5 giorni resta su quel ritmo anche se completi in ritardo.
- **Ripeti dopo il completamento** (flessibile): la data successiva si calcola da quando completi davvero l’attività.
  Esempio: completi oggi, la prossima scade tra 5 giorni da oggi.

Imposta la ricorrenza nell’editor dell’attività (giornaliera, settimanale, mensile, annuale), poi attiva **Ripeti dopo il completamento** se vuoi il comportamento flessibile.

Mindwtr tiene una sola istanza attiva di un’attività ricorrente. Non crea in anticipo le voci future della serie nel Calendario: l’istanza successiva viene creata solo quando completi quella attuale.

### Posso vedere le attività di Mindwtr in Google Calendar o nel Calendario di Apple?

Sì, con l’invio in una sola direzione:

- **Android/iOS:** invia le attività con una data a un calendario del dispositivo. Su Android è verificato con Google Calendar; su iOS usa i calendari già disponibili nel Calendario di Apple. Funziona meglio un calendario dedicato chiamato `Mindwtr` in quell’account.
- **macOS:** invio al Calendario di Apple tramite EventKit.

Le *regole* delle attività ricorrenti non vengono esportate come eventi ricorrenti nativi del calendario: vengono inviate solo le singole occorrenze. Vedi [Integrazione con il calendario](/it/use/calendar-integration).

### Mindwtr si integra con Obsidian?

Sì, su computer: importi un vault e Mindwtr conserva i link alle note originali, così da un’attività puoi saltare direttamente alla nota di origine in Obsidian. Vedi [Obsidian](/it/power-users/obsidian).

### Come raccolgo i log per una segnalazione di bug?

Il log è disattivato per impostazione predefinita. Attivalo solo quando vuoi segnalare un bug.

**Computer (Tauri):**
1. Vai in **Impostazioni → Dati**.
2. Attiva **Log di debug**.
3. Riproduci il problema.
4. Copia il percorso del **File di log** e allega il file alla tua issue su GitHub.

Posizione del log su Linux (predefinita): `~/.local/share/mindwtr/logs/mindwtr.log`

**Dispositivi mobili:**
1. Vai in **Impostazioni → Dati**.
2. Attiva **Log di debug**.
3. Riproduci il problema.
4. Tocca **Condividi log** e allegalo alla tua issue su GitHub.

I log restano solo in locale e, prima di essere scritti, vengono ripuliti dalle credenziali più comuni (password, token).

### Posso aggiungere attività scrivendo in linguaggio naturale?

Sì! Mindwtr supporta la sintassi della cattura rapida:
- `@context`: aggiunge un contesto
- `#tag`: aggiunge un tag
- `!Area` oppure `/area:<name>`: assegna a un ambito
- `%Person`: imposta la persona in «Assegnata a» (`%"Full Name"` per i nomi nuovi di più parole)
- `/due:date`: imposta la scadenza (today, tomorrow, friday, next week, ecc.)
- `/energy:low`, `/energy:medium` oppure `/energy:high`: imposta il livello di energia
- `/priority:low`, `/priority:medium`, `/priority:high` oppure `/priority:urgent`: imposta la priorità
- `/note:text`: aggiunge una descrizione
- `/status`: imposta lo stato (`/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox`)
- `+ProjectName`: assegna a un progetto

Esempio: `Call client /due:friday @phone`

Vengono riconosciute anche le espressioni di data senza comando (come «next week» nel titolo). Se preferisci tenerle come testo, disattiva **Rileva date in linguaggio naturale** in Impostazioni → GTD. Quando l’app è in tedesco, spagnolo, francese, italiano, giapponese, olandese, portoghese, russo, svedese o cinese, vengono riconosciute anche le espressioni di data in quella lingua; quelle in inglese funzionano in tutte le lingue.

### Che cosa sono i contesti?

I contesti sono etichette che indicano dove o con che cosa puoi portare a termine un’attività. Esempi: `@home`, `@work`, `@phone`, `@computer`. Filtra per contesto per vedere solo le attività che puoi fare adesso. Vedi [Contesti e tag](/it/use/contexts-tags).

### Che differenza c’è tra un contesto e un ambito?

Rispondono a domande diverse:

- Un **ambito** risponde a: *«A quale parte della mia vita o del mio lavoro è legata questa responsabilità?»* (Lavoro, Casa, Salute, un cliente…)
- Un **contesto** risponde a: *«Che cosa posso fare adesso, dato dove sono e che cosa ho a disposizione?»* (`@computer`, `@errands`…)

Un’attività può averli tutti e tre: **Ambito: Cliente A**, **Progetto: Rinnovo del sito**, **Contesto: @computer**. Vedi la [Panoramica di GTD](/it/use/gtd-overview).

### Come catturo le attività in fretta?

**Computer:**
- Usa la scorciatoia globale per aprire la cattura rapida da qualsiasi punto
- Su Flatpak/Wayland, se la scorciatoia integrata non è disponibile, associa `flatpak run tech.dongdongbh.mindwtr --quick-add` a una scorciatoia personalizzata del sistema
- Fai clic sull’icona nella tray per catturare all’istante
- Scrivi nel campo di inserimento di qualsiasi vista

**Dispositivi mobili:**
- Usa il menu Condividi per catturare da qualsiasi app
- Aggiungi il widget alla schermata Home per catturare con un tocco
- Usa il campo di inserimento della scheda Inbox

---

## Computer

### Quali sono le scorciatoie da tastiera?

Mindwtr offre combinazioni di tasti predefinite in stile Vim ed Emacs. Premi `?` (Vim) o `Ctrl-h` (Emacs) per vedere tutte le scorciatoie. Vedi [Scorciatoie da tastiera](/it/use/keyboard-shortcuts).

### Come cambio il tema?

Vai in Impostazioni → Aspetto. Scegli Sistema, Chiaro, Scuro, E-Ink, Nord, Catppuccin Macchiato, Dracula, Gruvbox Light, Gruvbox Dark, Seppia o OLED / Midnight. Scegli **Sistema (chiaro / OLED scuro)** per avere la normale tavolozza chiara in modalità chiara e OLED in modalità scura. **OLED / Midnight** resta nero in entrambe le modalità.

### Come sincronizzo con il telefono?

1. Configura una cartella di sincronizzazione nelle Impostazioni (che punti a Dropbox, Syncthing, ecc.)
2. Sul dispositivo mobile scegli la cartella di sincronizzazione in Impostazioni → Sincronizzazione
3. Entrambe le piattaforme sincronizzano da sole quando i dati cambiano e quando passi da un’app all’altra

Vedi [Dati e sincronizzazione](/it/data-sync/).

### Supporta le notifiche?

Sì! Mindwtr invia notifiche sul computer per:
- promemoria delle scadenze
- avvisi dell’ora di inizio
- promemoria delle attività ricorrenti

Puoi posticipare le notifiche.

**macOS** chiede l’autorizzazione la prima volta che attivi le notifiche. Su **Linux** controlla che sia in esecuzione un servizio di notifica.

## Dispositivi mobili

### Quali piattaforme sono supportate?

- **Android:** supporto completo tramite Google Play o scaricando l’APK
- **iOS:** disponibile sull’App Store e con la beta TestFlight. Mantenere la versione sull’App Store richiede comunque una quota annuale Apple Developer, quindi le sponsorizzazioni aiutano a tenere disponibile la versione per iOS.

### Perché la modifica funziona diversamente su computer e su dispositivo mobile?

Mindwtr segue le convenzioni di ogni piattaforma:
- **Computer:** un clic apre o chiude i dettagli, un doppio clic apre la modifica completa (per rinominare un titolo sul posto usa il menu `⋯` dell’attività) e il clic destro apre i menu contestuali.
- **Dispositivi mobili:** un tocco apre la modifica e i gesti di scorrimento servono per i cambi rapidi.

Questi schemi mantengono l’app veloce e familiare su ogni piattaforma.

### Come installo su Android?

Installa da Google Play oppure scarica l’APK da [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases). Se richiesto, consenti l’«installazione da origini sconosciute». Vedi [Installazione su dispositivi mobili](/it/start/mobile-installation).

### Come catturo dalle altre app?

Usa il **menu Condividi**! Mentre guardi un contenuto in qualsiasi app (browser, email, note), tocca Condividi e scegli Mindwtr. Mindwtr apre la schermata di cattura con il contenuto condiviso nella nota, così puoi aggiungere un titolo, sistemare i campi e salvarlo nella Inbox.

### C’è un widget?

Sì! Aggiungi il widget di Mindwtr alla schermata Home per catturare al volo e vedere le scelte di oggi.

### L’assistente IA è obbligatorio?

No. L’assistente IA è facoltativo e disattivato in partenza. Mindwtr funziona completamente anche senza.
Se lo attivi, usa la tua chiave API (BYOK, «porta la tua chiave»). Vedi [Assistente IA](/it/power-users/ai-assistant).

### Come funzionano i gesti di scorrimento?

Su dispositivo mobile, scorri verso destra su un’attività per mostrare **Fatto** e **Scelte di oggi**, e verso sinistra per mostrare **Organizza**, **Date…** ed **Elimina**. Tocca un pulsante per usarlo. Organizza apre il menu degli stati, con tutti gli stati e le opzioni di spostamento. Tieni premuto Fatto per scegliere l’ora di completamento.

### Come sincronizzo con il computer?

1. Esporta il backup nella tua cartella di sincronizzazione (Google Drive, Syncthing, ecc.)
2. Scegli quella cartella in Impostazioni → Sincronizzazione
3. L’app sincronizza da sola quando i dati cambiano e quando va in background

Vedi [Dati e sincronizzazione](/it/data-sync/).

### L’app per dispositivi mobili invia notifiche?

Sì! Mindwtr invia notifiche push per:
- promemoria delle scadenze
- avvisi dell’ora di inizio
- riepiloghi quotidiani
- promemoria della revisione settimanale

Puoi posticipare le notifiche direttamente dalla notifica.  
Toccando il promemoria di un’attività si apre quell’attività. Un promemoria della data di revisione apre **Revisione**, il riepilogo giornaliero apre la **Revisione giornaliera** e il promemoria della revisione settimanale apre la **Revisione settimanale**.

---

## Sincronizzazione e dati

### Perdo dati se sincronizzo?

No. Mindwtr unisce i dati con la regola «vince l’ultima modifica» (Last-Write-Wins), tenendo la versione più recente di ogni elemento. Anche gli elementi eliminati (con eliminazione logica) si sincronizzano correttamente tra i dispositivi.

### Posso usare più servizi di sincronizzazione?

Ti consigliamo di usare una sola cartella di sincronizzazione, per evitare conflitti. Scegli un servizio (Dropbox, Google Drive, Syncthing) e usa sempre quello.

### Come faccio il backup dei miei dati?

**Computer:** usa **Impostazioni → Dati → Esporta backup**, oppure fai una copia di `data.json` dalla cartella dei dati dell’app.
**Dispositivi mobili:** usa **Impostazioni → Dati → Esporta backup** per salvare una copia.

Vedi [Backup e ripristino](/it/data-sync/backup-restore).

### Posso recuperare le attività eliminate?

Sì. Le attività e i progetti eliminati finiscono nel **Cestino**. Apri il **Cestino** per ripristinare un elemento, oppure usa **Seleziona** per ripristinarne diversi insieme. Gli elementi restano nel Cestino per 90 giorni, poi Mindwtr li elimina per sempre.

Ripristinare un backup o uno snapshot di ripristino riporta indietro tutta la libreria. Elimina gli elementi aggiunti dopo il backup e annulla le modifiche successive, e la sincronizzazione seguente porta questi cambiamenti sugli altri dispositivi. Usalo solo quando vuoi tutta la libreria com’era. Vedi [Backup e ripristino](/it/data-sync/backup-restore).

### Posso importare da TickTick?

Sì. Mindwtr può importare i CSV e i backup ZIP di TickTick da **Impostazioni → Dati → Importa da TickTick**.

- Le cartelle di TickTick diventano ambiti di Mindwtr
- Le liste di TickTick diventano progetti di Mindwtr
- Contenuto delle checklist, tag, date, priorità e regole di ripetizione supportate vengono conservati quando possibile

Vedi [Importazione da TickTick](/it/import/ticktick).

### Posso importare da Todoist?

Sì. Mindwtr può importare le esportazioni CSV e i backup ZIP di Todoist da **Impostazioni → Dati → Importa da Todoist**.

- I progetti di Todoist diventano progetti di Mindwtr
- Le sottoattività diventano voci di checklist
- Ogni attività attiva importata diventa un prossimo passo nel progetto generato

Vedi [Importazione da Todoist](/it/import/todoist).

### Posso importare da DGT GTD?

Sì. Mindwtr può importare le esportazioni JSON e gli archivi ZIP di DGT GTD da **Impostazioni → Dati → Importa da DGT GTD**.

- Le cartelle di DGT diventano ambiti di Mindwtr
- I progetti di DGT diventano progetti di Mindwtr
- Le checklist di DGT diventano attività con checklist
- Contesti e tag di DGT vengono conservati

Gli schemi di ripetizione di DGT non supportati vengono importati una volta sola e il testo originale della ripetizione viene conservato nella descrizione.

Vedi [Importazione da DGT GTD](/it/import/dgt-gtd).

### Posso importare da OmniFocus?

Sì. Mindwtr può importare le esportazioni CSV di OmniFocus e quelle JSON / ZIP di Omni Automation da **Impostazioni → Dati → Importa da OmniFocus**.

- Le cartelle di OmniFocus possono diventare ambiti di Mindwtr, se i metadati sono disponibili
- I progetti di OmniFocus diventano progetti di Mindwtr quando serve
- Le azioni singole di OmniFocus restano fuori dai progetti
- Dal percorso JSON vengono conservati note, tag, date di rinvio, scadenze, stato di completamento e ricorrenze supportati
- Le attività annidate semplici possono diventare voci di checklist, mentre le gerarchie più profonde vengono appiattite conservando il percorso originale

Se ti interessano le ricorrenze, usa l’esportazione JSON / ZIP di Omni Automation invece del CSV. Le date pianificate e il testo della durata vengono tenuti nella descrizione quando Mindwtr non ha un campo apposito.

Vedi [Importazione da OmniFocus](/it/import/omnifocus).

### Posso importare da Microsoft To Do?

Sì, su computer. Esporta un CSV delle attività dalla versione classica di Outlook per Windows, poi controlla l’anteprima in Mindwtr prima di importare. [Importazione da Microsoft To Do](/it/import/microsoft-to-do)

### Posso importare da Promemoria di Apple?

Sì, su iPhone e iPad. Mindwtr può importare i promemoria non completati di Promemoria di Apple. Dalla v1.4.0 apri **Impostazioni → Sincronizzazione → Promemoria Apple**. Nelle versioni precedenti apri **Impostazioni → Dati → Importa da Promemoria Apple**.

- Scegli la lista di Promemoria da cui importare
- I promemoria importati diventano attività di Mindwtr
- Se vuoi, puoi eliminare i promemoria da Promemoria di Apple dopo che Mindwtr ha confermato l’importazione
- Attiva **Importa automaticamente** per eseguire l’importazione ogni volta che Mindwtr si apre o torna in primo piano

L’importazione da Promemoria di Apple va in una sola direzione: non è una sincronizzazione. Vedi [Importazione da Promemoria di Apple](/it/data-sync/#apple-reminders-import-ios).

---

## Risoluzione dei problemi

### L’app non si avvia (computer con Linux)

Controlla che WebKitGTK sia installato:
```bash
# Arch
sudo pacman -S webkit2gtk-4.1

# Debian/Ubuntu  
sudo apt install libwebkit2gtk-4.1-0
```

### Perché l’installazione da AUR o la cartella di compilazione sono così grandi?

Sulle distribuzioni basate su Arch usa `mindwtr-bin`:

```bash
yay -S mindwtr-bin
```

`mindwtr-bin` installa il pacchetto precompilato della release su GitHub ed è la strada AUR leggera e veloce. Il pacchetto sorgente, `mindwtr`, è mantenuto dalla comunità, non dal progetto Mindwtr. Compila l’app per computer in locale e deve scaricare le dipendenze di compilazione di un’app Tauri, Rust, Bun e React, che durante la compilazione possono occupare molto più spazio su disco.

Se un helper AUR sembra scaricare un checkout Git molto grande, controlla di aver installato `mindwtr-bin`. Le domande sul pacchetto sorgente vanno rivolte al suo manutentore AUR, dalla pagina AUR del pacchetto.

### L’app si chiude all’avvio (dispositivi mobili)

Prova a cancellare i dati dell’app:
1. Vai in Impostazioni → App → Mindwtr
2. Tocca Spazio di archiviazione → Cancella dati
3. Riapri l’app

Nota: così elimini i dati locali.

### Come ingrandisco il testo sul telefono o sul tablet?

Mindwtr su iPhone, iPad e Android segue la dimensione del testo del dispositivo, quindi nell’app non c’è un’impostazione separata.

Su iPhone e iPad puoi ingrandire il testo solo in Mindwtr: apri **Impostazioni → Accessibilità → Impostazioni per app** del sistema, tocca **Aggiungi app**, scegli **Mindwtr**, poi imposta **Testo più grande**. Per cambiare tutte le app insieme usa **Impostazioni → Schermo e luminosità → Dimensioni testo**.

Su Android cambia la **dimensione del carattere** nelle impostazioni dello schermo del sistema. Il nome esatto e la posizione cambiano da un produttore all’altro, e la modifica vale per tutte le app.

L’app per computer ha una sua impostazione **Dimensione del testo** in **Impostazioni → Generali**.

### Su Android il testo è tagliato o le etichette spariscono (carattere personalizzato o più grande)

Su alcuni telefoni con Android 11 e un’interfaccia del produttore (per esempio ZUI sui Lenovo), l’ultimo carattere delle etichette piccole sparisce: «Salva» diventa «Salv», una data come «26-09-05» perde l’ultima cifra, un conteggio come «(2)» perde la parentesi. Succede quando il telefono applica un carattere di sistema personalizzato, o una dimensione del carattere più grande, nel momento in cui disegna il testo, mentre Mindwtr ha misurato quel testo con il carattere e la dimensione standard. I riquadri risultano troppo stretti per ciò che viene disegnato. Android 12 e successivi gestiscono i caratteri con il sistema standard, quindi lì lo stesso carattere funziona.

Per risolvere, riporta il telefono al carattere di sistema e alla dimensione del carattere predefiniti nelle impostazioni dello schermo. In Mindwtr non c’è un’impostazione per questo, perché l’app non può vedere la sostituzione fatta dal telefono.

### Le attività non si sincronizzano

1. Controlla che la cartella di sincronizzazione sia accessibile
2. Verifica che il servizio di sincronizzazione sia in esecuzione
3. Controlla i permessi dei file
4. Prova una sincronizzazione manuale dalle Impostazioni

### Le notifiche non funzionano

**Computer:**
- Controlla le impostazioni di notifica del sistema
- Verifica che l’app abbia l’autorizzazione a inviare notifiche

**Dispositivi mobili:**
- Concedi l’autorizzazione alle notifiche nelle impostazioni del dispositivo
- Controlla le impostazioni di notifica dell’app

---

## Contribuire

### Come posso contribuire?

- Segnala bug e proponi funzioni con **Invia feedback** in **Impostazioni → Informazioni** oppure nelle [issue su GitHub](https://github.com/dongdongbh/Mindwtr/issues)
- Invia pull request
- Aiuta con le traduzioni
- Fai conoscere Mindwtr!

Vedi la [guida per chi contribuisce](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md).

---

## Vedi anche

- [Primi passi](/it/start/getting-started)
- [Panoramica di GTD](/it/use/gtd-overview)
- [Dati e sincronizzazione](/it/data-sync/)
- [Contribuire (guida del repository)](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
