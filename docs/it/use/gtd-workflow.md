# Il flusso di lavoro GTD in Mindwtr

Questa guida mostra come applicare il metodo GTD con le funzioni di Mindwtr.

Preferisci vedere il metodo in azione? [Guarda il video sul flusso di lavoro GTD e gli altri video](/it/start/videos#gtd-workflow).

---

## Panoramica

Mindwtr corrisponde direttamente ai concetti di GTD:

| Concetto GTD  | Funzione di Mindwtr                    |
| ------------- | -------------------------------------- |
| Inbox         | Vista Inbox                            |
| Elaborare     | Procedura guidata di elaborazione      |
| Prossimi passi | Vista Adesso per le azioni disponibili; Contesti/Progetti/Cerca per l’elenco completo |
| Progetti      | Vista Progetti                         |
| In attesa     | Vista In attesa (stato: `waiting`)     |
| Prima o poi   | Vista Prima o poi (stato: `someday`)   |
| Calendario    | Vista Calendario (attività con scadenza) |
| Revisione settimanale | Procedura guidata di revisione  |

![Come il lavoro attraversa Mindwtr: una scorciatoia, il menu Condividi o la cattura dalle email arrivano nella Inbox, «Elabora Inbox» decide che cos’è ogni elemento e l’elemento va in Prossimi passi, In attesa, Prima o poi, Riferimenti o in un progetto. La revisione settimanale controlla che ogni progetto abbia un prossimo passo, e Adesso contiene le attività con la stella scelte per oggi.](/assets/diagrams/gtd-workflow.svg)

[Apri il diagramma interattivo](/assets/diagrams/gtd-workflow.html){target="_self"}

---

## Buone abitudini

Usa queste abitudini per mantenere il sistema leggero:

- Scrivi i prossimi passi come azioni fisiche e visibili: «Telefonare all’assicurazione» è meglio di «Gestire l’assicurazione».
- Tieni il materiale di supporto di un progetto nelle note del progetto. Non riempire Adesso di azioni future che non si possono ancora fare.
- Dividi le attività grandi in parti o in blocchi di tempo, per esempio «Dedicare 30 minuti a riordinare le foto».
- Usa i contesti per strumenti, luoghi, energia e persone: `@phone`, `@errands`, `#focused`, `@Alex`.
- Metti il lavoro delegato in In attesa, con una data di sollecito o un contesto per la persona.
- Usa il calendario per gli impegni fissi: appuntamenti, scadenze e impegni legati a un orario.
- Durante la revisione settimanale, trasforma le note future dei progetti in veri prossimi passi quando diventano possibili.
- Scegli un solo prossimo passo per progetto per avere un sistema snello, o più di uno solo quando sono davvero in parallelo.

---

## 1. Catturare (Inbox)

La Inbox raccoglie gli elementi di tutti gli ambiti, compresi quelli che non hanno ancora un ambito. Su computer e dispositivi mobili il filtro per ambito non restringe la lista della Inbox, il suo conteggio né **Elabora Inbox**. Puoi lasciare selezionato **Lavoro** ed elaborare lo stesso una nuova cattura senza ambito. Assegna un ambito quando ti aiuta a organizzare l’elemento; la cattura non lo richiede.

### Cattura rapida

- **Computer:** scrivi nel campo in basso o usa la scorciatoia `a` dentro l’app. Anche `o` apre l’aggiunta di un’attività.
- **Dispositivi mobili:** tocca il campo di inserimento nella scheda Inbox
- **Svuotacervello:** usa le domande guidate quando vuoi raccogliere le questioni in sospeso di lavoro, casa, persone, commissioni e idee per il futuro.

### Sintassi della cattura rapida

Cattura subito con il contesto:
```
Call plumber @phone @home
Buy groceries @errands /due:saturday
Research topic #focused +WorkProject
Sort receipts /energy:low
```

### La regola

Cattura tutto. Non filtrare, non giudicare, non organizzare. Toglilo dalla testa.

---

## 2. Elaborare (procedura guidata)

### Avviare l’elaborazione

- **Computer:** fai clic sul pulsante «Elabora Inbox»
- **Dispositivi mobili:** tocca il pulsante «Elabora Inbox»

### Rifinire il titolo

Il titolo resta modificabile in ogni passo della procedura e riconosce la stessa sintassi della cattura:

- `@context`, `#tag`, `!Area`, `+Existing Project`, `%Person`
- `/energy:`, `/priority:`, `/start:`, `/due:`, `/review:`, `/note:`, `/link:`

I contesti e i tag scritti si aggiungono a quelli già scelti, non li sostituiscono. Un comando di stato come `/waiting` viene ignorato durante l’elaborazione: lo stato lo decide la destinazione che scegli nella procedura. Un `+Name` che non corrisponde a nessun progetto esistente resta nel titolo; l’elaborazione non crea mai un progetto da un comando.

Su computer, quando si apre ogni elemento, il cursore parte nel titolo, alla fine del testo, così il primo tasto che premi rifinisce la cattura invece di sostituirla.

Su computer l’elaborazione della Inbox mostra i link salvati, così puoi aprire un articolo prima di decidere che cosa farne. Usa **Aggiungi link** per allegarne un altro. I nuovi link vengono salvati quando applichi la decisione; se chiudi o salti l’elemento, le aggiunte non salvate vanno perse.

Mentre elabori un elemento, su computer o dispositivo mobile, **Attività simili** mostra fino a tre attività esistenti con titoli uguali o molto simili, comprese quelle completate e archiviate. Puoi controllarne titolo e stato prima di decidere che cosa fare dell’elemento attuale. Il suggerimento funziona offline anche con l’IA spenta e non modifica le tue attività.

### Il flusso

```mermaid
flowchart TD
    A[Elemento dalla Inbox] --> B{Richiede un'azione?}
    B -->|No| C{Che cos'è?}
    C -->|Cestino| D[Elimina]
    C -->|Idea per il futuro| E[Prima o poi]
    C -->|Riferimento| F[Aggiungi alle note]
    C -->|Non ancora| N[Riproponi a una data → torna a questo passaggio]
    B -->|Sì| P{Più di un passaggio?}
    B -->|Sì, ma non ora| S[Rimanda → data di inizio, Prossimi passi]
    P -->|Sì| Q[Trasformalo in progetto → dagli un nome, poi il primo prossimo passo]
    P -->|No| G{Meno di 2 minuti?}
    G -->|Sì| H[Fallo subito → Completata]
    G -->|No| I{Chi deve farlo?}
    I -->|La farò io| J[Aggiungi i contesti → Prossimi passi]
    I -->|Delega| K[Aggiungi una nota → In attesa]
```

### I punti di decisione

**Richiede un’azione?**
- No → Elimina, aggiungi come riferimento, sposta in Prima o poi oppure **Riproponi**: scegli una data e l’elemento torna a questo passaggio, così puoi decidere di nuovo
- Sì → Continua, oppure **Rimanda** per dare una data di inizio a un’azione che hai già deciso e metterla in Prossimi passi

**Prima o poi, Rimanda o Riproponi?** Tutti e tre mettono da parte un elemento, in modi diversi:
- **Prima o poi**: messo da parte senza data. Lo ritrovi nella lista Prima o poi o nella revisione settimanale.
- **Rimanda**: resta un prossimo passo, solo nascosto fino alla data di inizio. Quel giorno compare da solo in Adesso e in Prossimi passi.
- **Riproponi**: Prima o poi più una data di revisione. Quel giorno l’elemento rientra in questo passaggio di elaborazione, segnato **Da chiarire di nuovo**, così decidi un’altra volta. Resta in Prima o poi finché non decidi; non torna mai nella Inbox.

**Più di un passaggio?**
- Sì → Trasforma la cattura in un progetto: dagli un nome e scrivi il suo prossimo passo. Aggiungi tutte le altre azioni che ti servono
- No → Continua come singola azione

Sul computer questa domanda arriva subito dopo **È un’azione concreta?**, sia in modalità Guidata sia Rapida. Il modulo mostra poi due gruppi: **Progetto** (nome, note, ambito, scadenza) e **Prossimo passo** (le azioni che scrivi e, in modalità Rapida, i loro contesti, tag, date e altri dettagli). Note, link e allegati della cattura vanno al progetto. Le azioni che scrivi, seguite dalle voci della checklist della cattura, diventano i prossimi passi del progetto, e la cattura va nel Cestino. **Annulla** nel messaggio la riporta com’era. Sui dispositivi mobili la cattura diventa il primo prossimo passo del progetto, e le altre azioni tornano nella Inbox con il progetto già collegato, così ognuna viene elaborata a sua volta.

**Richiede meno di 2 minuti?**
- Sì → Fallo subito e segnalo come completato
- No → Continua

**Chi deve farlo?**
- La farò io → Scegli i contesti e sposta in Prossimi passi
- Delega → Aggiungi una nota di attesa e sposta in In attesa

**Assegnare un progetto?** (facoltativo)
- Collega le attività correlate a un progetto

Quando scegli **Riferimento**, lo stesso passo offre la scelta dell’**ambito** e del **progetto**, così la nota finisce al suo posto senza doverla modificare dopo. Se scegli un progetto, la scelta dell’ambito si fa da parte, perché è già il progetto a decidere dove sta la nota.

**Riferimento** compare anche nel menu degli stati di ogni riga di attività e nell’editor dell’attività, così un’attività può diventare una nota di riferimento in qualsiasi momento, non solo mentre elabori la Inbox.

### Esempio pratico: una commissione in due passi

Ti arriva un avviso di richiamo per la sicurezza della tua auto. Catturi **Avviso di richiamo dell’auto**, che finisce nella Inbox. Gestirlo richiede due azioni (chiamare il concessionario, poi portare l’auto), quindi durante l’elaborazione diventa un progetto invece di una singola attività. Fai clic su **Elabora Inbox**, poi:

1. **Rifinisci l’attività** è la prima schermata. Riscrivi la cattura se è vaga, poi fai clic su **Avanti**.
2. **È un’azione concreta?** Fai clic su **Sì, è un’azione concreta**.
3. **Più di un passaggio?** Fai clic su **Sì, trasformalo in progetto**.
4. Dai un nome al progetto, *Richiamo dell’auto*, e scrivi la prima vera azione in **Prossimo passo**: *Chiamare il concessionario per fissare l’appuntamento del richiamo*.
5. Fai clic su **+ Aggiungi un’altra azione** e scrivi il passo successivo: *Portare l’auto per il richiamo*.
6. Fai clic su **Crea progetto e aggiungi prossimo passo**.

Sul computer, Mindwtr crea il progetto con le due azioni in quell’ordine, tiene le eventuali note dell’avviso di richiamo come note del progetto e sposta la cattura nel Cestino. Sui dispositivi mobili, Mindwtr trasforma la tua cattura nel primo prossimo passo e rimanda il passo successivo nella Inbox con il progetto già collegato, così lo elabori a parte, compresa la data dell’appuntamento quando la conosci. Poi l’elaborazione prosegue con l’elemento successivo della Inbox. Se oggi non puoi sapere quale sarà un passo successivo, lascialo fuori e catturalo dopo la telefonata; il progetto tiene visibile il risultato finché non resta più nulla da fare.

---

## 3. Organizzare

### Stati delle attività

| Stato      | Significato        | Vista         |
| ---------- | ------------------ | ------------- |
| `inbox`    | Non ancora elaborata | Inbox       |
| `next`     | Pronta da fare     | Adesso        |
| `waiting`  | Delegata o bloccata | In attesa    |
| `someday`  | Futura / forse     | Prima o poi   |
| `done`     | Completata di recente | Completate |
| `archived` | Completata e messa via | Archiviate |

Completate e Archiviate sono entrambi stati chiusi, ma servono a cose diverse:

- **Completate** è il registro delle cose finite di recente. Usalo per le attività che potresti voler vedere durante la revisione giornaliera o settimanale.
- **Archiviate** è la cronologia messa via. Le attività archiviate sono nascoste dalle normali liste, ma restano disponibili nella vista Archiviate per la ricerca, il ripristino o l’eliminazione definitiva. La vista Archiviate elenca anche i progetti archiviati, dietro un selettore Attività | Progetti, da cui si possono ripristinare o eliminare.
- **Archivia automaticamente le attività completate** può spostare le attività da Completate ad Archiviate dopo un certo numero di giorni. Impostalo su **Mai** se vuoi che Completate conservi tutte le attività finite per sempre.

![La vita di un’attività: entra nella Inbox, diventa Prossimo passo quando la elabori e può essere messa da parte in In attesa, Prima o poi o Riferimenti. Completarla la rende Completata, l’archiviazione automatica la mette in Archiviate e l’eliminazione la sposta nel Cestino prima che sparisca del tutto.](/assets/diagrams/task-lifecycle.svg)

[Apri il diagramma interattivo](/assets/diagrams/task-lifecycle.html){target="_self"}

### Sezioni di Prima o poi

Usa sezioni con un nome per dividere una lista Prima o poi lunga in temi, come Viaggi, Libri o Casa. Crea una sezione mentre assegni un’attività a Prima o poi, oppure gestisci nomi e ordine in **Impostazioni → Gestisci → Sezioni Prima o poi**. La prima sezione attiva il raggruppamento; le scelte successive sul raggruppamento restano tue. Eliminare o rinominare una sezione non elimina le sue attività, e le assegnazioni alle sezioni si sincronizzano con i dispositivi supportati.

Su dispositivo mobile, **Nuova sezione…** sta accanto ai conteggi di Prima o poi. In Prima o poi e In attesa, su computer e dispositivi mobili, seleziona l’intestazione **Progetti** per comprimere o espandere l’elenco dei progetti; il suo conteggio resta visibile. Il filtro per ambito filtra anche questi progetti. Comprimere cambia solo la vista attuale, non lo stato dei progetti né i dati sincronizzati.

### Contesti e tag

Aggiungi i contesti per filtrare in base a dove puoi fare le attività:

**Contesti di luogo (@):**
- `@home`, `@work`, `@errands`, `@anywhere`
- `@computer`, `@phone`, `@agendas`

**Tag (#):**
- `#focused`: lavoro concentrato
- `#lowenergy`: attività semplici
- `#creative`: idee e creatività
- `#routine`: attività ripetitive

### Persone

Usa Persone per il lavoro delegato o legato a qualcuno. La persona assegnata a un’attività alimenta le liste In attesa, i suggerimenti e la ricerca `assigned:`; la gestione delle Persone ti permette di tenere nomi riutilizzabili, note e link di riferimento senza trasformare ogni persona in un contesto. Eliminare una persona conserva le sue attività: toglie solo l’assegnazione, senza eliminare il lavoro.

Crea le persone dal campo **Assegnata a** o in **Impostazioni -> Gestisci -> Persone**. Crea gli ambiti dalla scelta dell’**ambito** o in **Impostazioni -> Gestisci -> Ambiti**. I percorsi esatti sono in [Ambiti e persone](/it/use/areas-people).

### Progetti

Crea progetti per i risultati in più passi:

1. Vai nella vista Progetti
2. Aggiungi un nuovo progetto con un nome e, se vuoi, scegli il suo ambito direttamente nel modulo di creazione (in partenza è l’ambito per cui stai filtrando)
3. Aggiungi attività al progetto
4. (Facoltativo) Crea delle **sezioni** per raggruppare le attività per fase o per risultato intermedio
5. Scegli la modalità Sequenziale o Parallelo:
   - **Sequenziale:** nella vista Adesso compare solo la prima attività
   - **Parallelo:** nella vista Adesso compaiono tutte le attività

Eliminare un progetto o un ambito conserva le sue attività. Mindwtr le stacca e le lascia senza assegnazione, invece di eliminarle a cascata.

![La vita di un progetto: un nuovo progetto diventa Attivo quando ha un prossimo passo, può essere messo in pausa come In attesa o Prima o poi, viene segnalato quando non ha un prossimo passo e finisce come Archiviato o nel Cestino.](/assets/diagrams/project-lifecycle.svg)

[Apri il diagramma interattivo](/assets/diagrams/project-lifecycle.html){target="_self"}

#### Sezioni di progetto

Le sezioni di progetto sono suddivisioni dentro un singolo progetto. Usale quando un progetto ha fasi, tappe o filoni di lavoro naturali e una lista di attività piatta sarebbe difficile da scorrere.

Esempio: **Lanciare il sito web** può avere sezioni come **Design**, **Sviluppo** e **Contenuti**. Non sono progetti separati né sottoattività: sono intestazioni organizzative dentro un unico risultato di progetto.

Il campo **Sezione** di un’attività la assegna a una delle sezioni del suo progetto. Serve solo dopo che l’attività appartiene a un progetto con delle sezioni. Per le attività senza assegnazione, o per i progetti senza sezioni, lascia vuoto il campo. «Elabora Inbox» offre la stessa scelta appena scegli un progetto che ha delle sezioni.

I progetti sequenziali possono valere su tutto il progetto o in ogni sezione. Usa la sequenza **In ogni sezione** quando un progetto ha fasi o filoni di lavoro indipendenti: Mindwtr mostra la prima attività disponibile di ogni sezione, invece di bloccare tutto il progetto dietro una sola attività. Con la sequenza **In ogni sezione**, completare l’ultimo prossimo passo di una sezione fa comparire «Qual è il prossimo passo?» per quella sezione, come succede per tutto il progetto quando ne completi l’ultima azione.

Questa domanda offre anche **Salva e modifica**. Salva il passo successivo e apre l’editor dell’attività, così puoi aggiungere date, impostare una priorità facoltativa o cambiare lo stato in Inbox. Per impostazione predefinita la nuova attività è un prossimo passo nello stesso progetto e nella stessa sezione; i comandi espliciti della cattura rapida si applicano comunque. **Aggiungi prossimo passo** mantiene il salvataggio rapido di sempre.

**Sequenziale → Su tutto il progetto** segue l’ordine manuale mostrato con l’ordinamento **Predefinito**: prima l’ordine delle sezioni, poi l’ordine delle attività dentro ogni sezione, con **Nessuna sezione** per ultima. Spostare una sezione o un’attività cambia questa sequenza. Ordinare la visualizzazione per titolo, priorità o data non la cambia. **In ogni sezione** sceglie sempre un’attività per ogni sezione, in modo indipendente; restano valide le eccezioni già previste per stella, scadenza e data di revisione.

La **Modalità di flusso** di un progetto può essere anche **Per sezione**: ogni sezione è Parallela o Sequenziale, e le attività senza sezione sono in parallelo. Le sezioni non si aspettano mai a vicenda. I passaggi sono nelle guide per [computer](/it/use/desktop) e per [dispositivi mobili](/it/use/mobile).

### Scadenze e promemoria

- Imposta la **scadenza** per i termini da rispettare
- Imposta la **data di inizio** per quando cominciare
- Imposta la **data di revisione** (scadenzario) per i controlli periodici

Per le attività con un orario di scadenza, imposta **Ripeti promemoria** a 5, 10, 15, 30 o 60 minuti. Per le attività con un orario di inizio o di scadenza, **Salta promemoria** disattiva i promemoria di inizio e di scadenza senza togliere l’attività da Adesso o dalle altre liste.

### Date e stato {#dates-vs-status}

Mindwtr tiene separati lo stato e le date di un’attività. Lo stato è la condizione GTD che scegli, come `inbox`, `next`, `waiting` o `someday`. Le date decidono quando e perché un’attività compare; l’arrivo di una data non cambia mai da solo lo stato di un’attività.

C’è una sola scorciatoia voluta al momento della modifica: dare una data di inizio a un elemento della **Inbox** equivale a elaborarlo (hai deciso quando puoi agire), quindi Mindwtr lo sposta in `next` nel momento in cui imposti la data, come succede quando metti la stella a un elemento della Inbox. Se nella stessa modifica scegli uno stato, vale la tua scelta, e le attività `someday` o `waiting` mantengono sempre il loro stato quando dai loro una data: un Prima o poi con una data è uno scadenzario, un In attesa con una data è un promemoria di sollecito.

- La **data di inizio** è un cancello di rinvio e di disponibilità. Un inizio futuro nasconde l’attività dalle liste di ciò che si può fare oggi. Puoi mettere la stella a un prossimo passo con inizio futuro in **In arrivo**, per metterlo in coda nelle Scelte di oggi del suo giorno di inizio; fino ad allora resta in In arrivo e non occupa un posto delle scelte di oggi. Se l’inizio ha un orario preciso, Prossimi passi tiene nascosta l’attività fino a quell’ora, così un’attività che si può iniziare alle 17:00 non affolla la lista del mattino; la sezione **Oggi** la elenca comunque, in ordine di orario. Gli inizi in un altro giorno entro i prossimi 7 giorni compaiono in anteprima in **In arrivo**.
- La **data di revisione** è uno scadenzario. Quando arriva la data, Mindwtr ti ripropone l’attività nelle viste che prevedono gli elementi da rivedere, così puoi riconsiderarla; non cambia nulla finché non decidi.
- La **scadenza** è un termine da rispettare. Man mano che si avvicina o viene superata, Mindwtr mette in evidenza l’attività con la visualizzazione, i promemoria e l’ordinamento; lo stato resta invariato.

Alcune azioni dell’elaborazione impostano insieme stato e date: scegliere **Rimanda** mentre elabori la Inbox sposta l’elemento in `next` e imposta una data di inizio, e lo stesso fa impostare direttamente una data di inizio su un elemento della Inbox. Da lì in poi le date decidono solo la visibilità; non cambiano più lo stato.

### Pianificato ma non ancora eseguibile

Certi lavori sono decisi del tutto ma non si possono ancora iniziare. Mindwtr non dà loro uno stato apposito, ed è voluto: «non ancora» riguarda la sequenza o i tempi, non è un’altra condizione GTD.

Se l’attività aspetta passi precedenti dello stesso progetto, lasciala in `next` e metti il progetto in modalità Sequenziale. Solo la prima attività aperta arriva in Adesso e in Prossimi passi; le altre restano nella vista del progetto, segnate **Più avanti nella sequenza**, così tutta la catena è registrata senza affollare le liste delle azioni. La sequenza **In ogni sezione** fa lo stesso fase per fase, quando un progetto ha filoni di lavoro indipendenti.

Se invece l’attività aspetta una data, dalle una data di inizio. Resta fuori da Adesso e da Prossimi passi fino a quel giorno e poi ricompare con lo stato che aveva già: è una questione di disponibilità, non una scadenza. Aggiungi una scadenza solo quando il lavoro ne ha davvero una. Usa gli stati vicini per ciò che significano davvero: `someday` è il lavoro per cui non ti sei ancora impegnato, `waiting` è il lavoro bloccato da un’altra persona.

### Anticipo dell’inizio rispetto alla scadenza

Usa **Anticipo inizio** quando la data di inizio deve restare legata alla scadenza. Per esempio, un’attività in scadenza venerdì può iniziare due giorni prima, oppure un’attività in scadenza alle 17:00 può iniziare tre ore prima. Un anticipo di **0** significa che l’attività inizia il giorno stesso della scadenza: è adatto alle faccende ricorrenti che non devono comparire prima del giorno in cui scadono.

Quando un’attività ha una scadenza e un anticipo dell’inizio, Mindwtr considera l’anticipo come riferimento. Spostare la scadenza ricalcola la data di inizio con lo stesso anticipo, e le attività ricorrenti mantengono lo stesso anticipo quando viene creata l’istanza successiva.

Usa invece una data di inizio fissa quando il lavoro deve cominciare in una data precisa del calendario, comunque si sposti la scadenza.

---

## 4. Rivedere (revisione settimanale)

### Avviare la revisione

- **Computer:** vai in Revisione settimanale nella barra laterale
- **Dispositivi mobili:** tocca la scheda Revisione nella barra in basso

### I passi

1. **Elabora Inbox**
   - Svuota tutti gli elementi della Inbox
   - Obiettivo: Inbox vuota (Inbox Zero)
   - Usa l’azione «Elabora Inbox» della revisione per seguire la normale procedura di elaborazione dentro la revisione settimanale

2. **Rivedi il calendario**
   - Guarda indietro di 2 settimane per i solleciti dimenticati
   - Guarda avanti di 2 settimane per ciò che va preparato

3. **In attesa**
   - Rivedi gli elementi delegati
   - Manda solleciti se serve

4. **Rivedi progetti**
   - Controlla che ogni progetto abbia un prossimo passo
   - Segna come completati i progetti conclusi

5. **Prima o poi**
   - Rivedi le idee messe da parte
   - Attiva o elimina gli elementi

### Consiglio

Dedica 30-90 minuti ogni settimana, sempre alla stessa ora e nello stesso posto.

---

### Agire

### Scegliere su che cosa lavorare

Usa la vista **Adesso** per vedere:
- Scelte di oggi: le attività con la stella il cui giorno di inizio è arrivato
- Oggi: i prossimi passi scaduti, in scadenza oggi o che iniziano oggi
- Revisione in scadenza: gli impegni aperti la cui data di revisione è arrivata
- Prossimi passi: le altre azioni disponibili
- In arrivo: i prossimi passi che iniziano o si ripetono entro i prossimi 7 giorni

Adesso non è una vista con l’elenco completo. Tiene fuori dalle liste di ciò che si può fare le attività con inizio futuro e quelle successive nei progetti sequenziali, così le liste mostrano le azioni disponibili ora. Usa **Contesti**, **Progetti** o **Cerca** quando devi vedere tutti i prossimi passi, compresi quelli rimandati o bloccati.

Usa **Solo scelte di oggi** nell’intestazione di Adesso, su computer o dispositivo mobile, per lasciare aperte le **Scelte di oggi** e comprimere Oggi, Revisione in scadenza, Prossimi passi, In arrivo e Progetti da rivedere. Intestazioni e conteggi restano visibili, così puoi riaprire una sezione alla volta. **Espandi sezioni** le riapre tutte. Ogni dispositivo ricorda lo stato delle sue sezioni. Su computer questa funzione sostituisce **Show Top 3 Only**; non limita né cambia le attività a cui hai messo la stella.

Su computer, seleziona l’intestazione **Scelte di oggi** per comprimere quella sezione da sola; il suo conteggio resta visibile.

**Esempio: tenere gestibile uno svuotamento di idee su un progetto**

1. Crea un progetto **Riparazioni in casa**. Cattura **Controllare il rubinetto che perde** e **Confrontare i colori della pittura** come attività della Inbox assegnate a quel progetto, oppure tieni le idee grezze nelle sue note.
2. Elabora l’elemento del rubinetto quando sei pronto ad agire, rendilo un prossimo passo e mettigli la stella per oggi. Lascia l’altro elemento nella Inbox finché non decidi il suo prossimo passo. Un progetto deciso può contenere idee non ancora elaborate: non devono per forza finire in Prima o poi.
3. Apri Adesso e scegli **Solo scelte di oggi** per comprimere le altre sezioni. I prossimi passi senza data sono scelte possibili, non un impegno a farli tutti oggi. Per i passi di un progetto da fare in ordine, un progetto sequenziale di solito mostra un prossimo passo alla volta. Stelle, scadenze e date di revisione possono comunque portare in Adesso altri elementi.
4. Per **Pulire la cucina ogni giovedì**, imposta la prima data di **inizio** sul prossimo giovedì e scegli una ripetizione settimanale il giovedì. L’attività resta fuori dalle liste di Adesso fino al suo giorno di inizio; completarla fa avanzare l’occorrenza successiva. **In arrivo** può comunque mostrarla in anteprima, e puoi comprimere quella sezione. Usa la **scadenza** per un vero termine da rispettare.
5. Per riconsiderare un’idea più avanti, scegli **Riproponi** e una data di revisione. Nell’attesa la trovi in **Prima o poi** o con **Cerca**. Alla data di revisione compare in «Elabora Inbox» come **Da chiarire di nuovo** e resta in Prima o poi finché non decidi che cosa farne; non diventa da sola un prossimo passo. Controlla quelle liste prima di catturarla di nuovo.

### Come Adesso ordina le azioni disponibili {#how-focus-sorts-available-actions}

Adesso decide prima se un’attività è disponibile, poi ordina le azioni visibili:

Le sezioni di Adesso compaiono in questo ordine: **Scelte di oggi → Oggi → Revisione in scadenza → Prossimi passi → In arrivo**.

1. **Scelte di oggi** mostra le attività che hai scelto esplicitamente per oggi. Puoi disporle a mano nell’ordine in cui pensi di affrontarle: trascina la maniglia su computer, oppure usa il comando di riordino nell’intestazione della sezione su dispositivo mobile. L’ordine manuale vale finché l’ordinamento di Adesso è quello predefinito, si sincronizza tra i dispositivi, e un’attività mantiene il suo posto finché non esce da Adesso.
2. **Oggi / Programma** mostra le attività `next` disponibili che sono scadute, in scadenza oggi o che iniziano oggi, compreso un inizio fissato per più tardi oggi, con l’orario di inizio mostrato sulla riga finché non arriva. Sono ordinate per orario di scadenza o di inizio più vicino, poi per priorità quando le priorità sono attive, poi per data di creazione più vecchia.

   Oggi elenca prima le attività disponibili subito, poi un gruppo **Più tardi oggi** quando ci sono attività con un orario di inizio più tardi nella giornata. Ogni gruppo mantiene l’ordinamento scelto. All’orario di inizio l’attività passa nella lista principale di Oggi; il gruppo sparisce quando è vuoto. Gli inizi senza orario restano nella lista principale. Non c’è un’impostazione in più e le Scelte di oggi e In arrivo non cambiano.
3. **Revisione in scadenza** mostra le attività la cui data di revisione è arrivata. Dopo aver guardato un elemento, puoi togliere la sua data di revisione (**Segna come rivista**) o spostarla avanti con **Rivedi tra 1 settimana**: su computer dal menu delle azioni rapide dell’attività, su dispositivo mobile tenendo premuta la riga. Revisione in scadenza è una coda di promemoria separata dalla revisione settimanale e dai promemoria delle scadenze. Un prossimo passo con una data di revisione arrivata può comparire anche qui; cambiare l’ordine delle sezioni non lo sposta.
4. **Prossimi passi** mostra le restanti attività `next` disponibili. L’ordine predefinito è:
   - prima quelle in scadenza a breve, dalla scadenza più vicina (al momento: in scadenza entro i prossimi 30 giorni)
   - poi le azioni senza data
   - per ultime quelle con una scadenza lontana, dalla scadenza più vicina
   - a parità di gruppo: priorità quando è attiva, poi orario di inizio, data di creazione più vecchia, titolo e id
5. **In arrivo** mostra in anteprima le attività `next` rimandate a un altro giorno ma che compariranno entro i prossimi 7 giorni: una data di inizio futura, oppure un’attività ricorrente in attesa della sua prossima scadenza o data di revisione. Qui puoi mettere la stella a un prossimo passo con inizio futuro; resta in In arrivo fino al suo giorno di inizio, poi entra da solo nelle Scelte di oggi. Le stelle in coda non occupano i posti delle scelte di oggi. Le attività ricorrenti senza data di inizio restano solo anteprime. Le righe mostrano il giorno in cui compariranno, e la sezione sparisce quando non arriva nulla.

La data di inizio è il campo di Mindwtr per rinviare o pianificare. Un’attività con inizio futuro resta fuori dalle liste di ciò che si può fare fino al suo giorno di inizio; la sezione **In arrivo** è lo sguardo integrato sulla settimana che viene, mentre **Progetti** o **Cerca** mostrano i rinvii più lontani. Anche i progetti sequenziali limitano Adesso alla prima azione disponibile di quel progetto o di quella sezione, così le azioni successive restano fuori da Adesso finché il passo precedente le blocca.

Tempo stimato ed energia sono filtri e criteri di raggruppamento di Adesso, non criteri di ordinamento predefiniti. Raggruppare per contesto, progetto, ambito, energia o priorità cambia i gruppi visibili; le attività dentro quei gruppi mantengono la stessa disponibilità e lo stesso ordine dei prossimi passi.

**Raggruppa i prossimi passi per** raggruppa solo la sezione Prossimi passi. Non cambia i gruppi di Scelte di oggi, Oggi, Revisione in scadenza o In arrivo.

**Matrice di Eisenhower** (disponibile quando l’interruttore Matrice di Eisenhower è attivo in Impostazioni → GTD → Funzionalità) riunisce Oggi e Prossimi passi in un’unica sezione Prossimi passi sopra Revisione in scadenza, divisa in quattro quadranti in base alla priorità: Urgente è **Importante e urgente**, Alta è **Importante, non urgente**, Media è **Urgente, non importante** e Bassa è **Nessuno dei due**. Le regole complete sono in [Matrice di Eisenhower](/it/use/eisenhower-matrix).

### Filtrare per contesto

1. Vai nella vista **Adesso** o **Contesti**
2. Seleziona l’etichetta di un contesto (per esempio @home)
3. Vedi solo le attività di quel contesto

### Scelte di oggi

Metti la stella alle attività prioritarie di oggi, fino al limite delle scelte di oggi che hai impostato:
- **Computer:** fai clic sull’icona della stella
- **Dispositivi mobili:** tocca il simbolo della stella

Scelte di oggi mostra le stelle il cui giorno di inizio è arrivato, anche quando l’ambito attuale nasconderebbe l’attività. Un prossimo passo con inizio futuro resta con la stella in In arrivo e non occupa un posto delle scelte di oggi. I filtri salvati, le etichette dei filtri e la ricerca restringono comunque la lista visibile.

---

## Il flusso di lavoro quotidiano

### Al mattino

1. Apri la vista **Adesso** per vedere le priorità di oggi
2. Scegli le attività del giorno, fino al limite delle scelte di oggi che hai impostato
3. Comincia dalla prima (mettila tra le scelte di oggi)

### Durante la giornata

1. Cattura le cose nuove nella Inbox
2. Guarda le liste filtrate per contesto quando cambi luogo
3. Segna come completate le attività finite

### A fine giornata

1. Dai un’occhiata veloce alla Inbox (elaborala se hai tempo)
2. Rivedi il calendario di domani
3. Aggiorna le attività in corso

---

## Attività ricorrenti

Imposta le attività ricorrenti dal campo **Ricorrenza** dell’editor dell’attività. Scegli una ricorrenza giornaliera, settimanale, mensile o annuale, poi scegli se l’attività segue un calendario fisso o si ripete dopo il completamento.

Mindwtr tiene una sola istanza attiva di un’attività ricorrente. Le occorrenze future non vengono create in anticipo come vere attività; l’attività successiva compare quando completi quella attuale. Puoi attivare **Mostra occorrenze future nel calendario** quando vuoi un’anteprima per pianificare.

**Esempi di attività ricorrenti:**
- Settimanale: «Rivedere lo stato dei progetti»
- Giornaliera: «Controllare la posta @computer»
- Mensile: «Rivedere gli abbonamenti»

I passaggi per configurarle e i dettagli delle opzioni sono in [Attività ricorrenti](/it/use/recurring-tasks).

---

## Consigli per riuscire

### Fidati del tuo sistema

- Cattura tutto subito
- Elabora con regolarità
- Non saltare le revisioni settimanali

### Resta semplice

- Non organizzare troppo
- All’inizio usa pochi contesti
- Aggiungi complessità solo quando serve

### Costruisci abitudini

- Sempre la stessa ora per la revisione settimanale
- Elaborazione regolare della Inbox
- Un modo di catturare costante

---

## Annullare un impegno {#cancelling-a-commitment}

Usa **Annulla attività** o **Annulla progetto** quando decidi di non proseguire ma vuoi conservarne la traccia. Le attività annullate restano nell’Archivio e nella ricerca, segnate **Annullata**, e non contano come lavoro completato. I progetti compaiono sotto **Chiusi**, distinti in Completati o Annullati.

Annullare un progetto conserva i passi già completati e annulla le azioni rimaste. **Riattiva** ripristina le azioni annullate da quel progetto che nel frattempo non sono state modificate per conto loro. Materiale di riferimento, note e allegati vengono conservati. Puoi scrivere un motivo nelle Note; non è obbligatorio.

Per le attività ricorrenti, **Annulla serie ricorrente** archivia l’occorrenza attuale senza crearne un’altra.

Prima di usare l’annullamento con la sincronizzazione, aggiorna tutti i dispositivi, i server self-hosted e i client di automazione che scrivono i tuoi dati. Le versioni precedenti possono perdere il segno di annullamento e considerare la voce come completata.

## Vedi anche

- [Panoramica di GTD](/it/use/gtd-overview)
- [Contesti e tag](/it/use/contexts-tags)
- [Revisione settimanale](/it/use/weekly-review)
