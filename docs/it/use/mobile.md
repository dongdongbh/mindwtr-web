---
description: "GTD guidato completo su iPhone e Android: elaborazione della Inbox a schede, regola dei due minuti, Adesso, revisione giornaliera e procedura guidata per la revisione settimanale."
---

# Guida per dispositivi mobili

L’app di Mindwtr per dispositivi mobili offre su iPhone e Android il flusso di lavoro GTD guidato completo: cattura, elaborazione della Inbox a schede con la regola dei due minuti, Progetti, Adesso, revisione giornaliera e procedura guidata per la revisione settimanale. Android è pienamente supportato; iOS è disponibile sull’App Store e con la beta TestFlight. Dalla 1.4.0 le app per iPhone e Android sono costruite in modo nativo con SwiftUI e Jetpack Compose, su un nucleo TypeScript comune.

## Panoramica

Su un telefono, l’app per dispositivi mobili usa le schede in basso per i flussi principali e una pagina Menù per le altre viste.

Su un iPad, un iPhone Duo, un tablet Android o un pieghevole aperto, la navigazione si sposta di lato e l’attività aperta compare accanto alla lista. Vedi [Schermi grandi](#large-screens). Non c’è una modalità tablet o pieghevole da attivare.

---

## Come si interagisce

- **Tocca** per aprire un’attività. Si apre in un’unica schermata, dove puoi leggerla e modificarla. Su uno schermo grande si apre accanto alla lista.
- **Scorri** per le azioni rapide (vedi la sezione Gesti di scorrimento più sotto).
- Il **menu Condividi** aggiunge elementi direttamente alla tua Inbox.

## Navigazione

### Schede in basso

| Scheda         | Descrizione                          |
| -------------- | ------------------------------------ |
| 📥 **Inbox**    | Catturare ed elaborare gli elementi in arrivo |
| 🎯 **Adesso**   | Pannello quotidiano e prossimi passi |
| ➕ **Cattura rapida** | Aggiungere in fretta un’attività o una nota audio |
| 📝 **Revisione** | Revisione giornaliera e settimanale |
| ☰ **Menù**     | Accesso a Progetti, Kanban, Calendario, ecc. |

Le posizioni di accesso rapido si possono personalizzare. In questo video Revisione viene sostituita da Progetti; Progetti compare poi sia nella navigazione in basso sia nel Menù.

<figure class="docs-demo">
  <video controls playsinline preload="none" width="720" height="1616" poster="/assets/screenshots/articles/quick-access-projects-mobile-poster.webp">
    <source src="/assets/screenshots/articles/quick-access-projects-mobile.mp4" type="video/mp4">
    Il tuo browser non supporta il video sulla navigazione dell’app Mindwtr per dispositivi mobili.
  </video>
  <figcaption>Personalizza l’accesso rapido, sostituisci Revisione con Progetti e apri la vista Progetti dalla navigazione aggiornata.</figcaption>
</figure>

### Scheda Menù
 
Tocca la scheda **Menù** per raggiungere le altre viste:
 
 - 📋 **Kanban**: vista a tabellone in stile Kanban con ordinamento manuale per trascinamento, ricerca e filtri per contesto, tag, data e progetto
 - 🗓️ **Calendario**: vista nel tempo
 - 📁 **Progetti**: risultati in più passi
 - 🏷️ **Contesti**: filtro per contesto
 - ⏳ **In attesa**: elementi delegati
 - 💭 **Prima o poi**: idee per il futuro
 - 📚 **Riferimenti**: materiale di riferimento
  - 🕘 **Cronologia**: schede Completate e Archiviate, con le attività completate e le attività e i progetti messi via
 - 🗑️ **Cestino**: attività e progetti eliminati
 - ⚙️ **Impostazioni**: preferenze dell’app

Apri **Cronologia**, resta sulla scheda **Completate** e tocca **Seleziona** per scegliere le attività, poi usa **Sposta → Archiviate** per metterle via in anticipo. In **Archiviate**, tocca **Seleziona** o **Seleziona tutto** per riportare le attività in Completate senza cambiarne l’ora di completamento, ripristinarle nella Inbox o spostarle nel Cestino. Passa a **Progetti** per aprire, ripristinare o spostare nel Cestino i progetti archiviati. L’eliminazione definitiva manuale è disponibile nel Cestino.

Dalla v1.3.4, **Impostazioni → Dati → Conservazione dell’archivio** può eliminare in automatico le attività e i progetti archiviati scaduti. Il valore predefinito è **Mai**. Scegli un numero intero positivo di giorni; attivare o accorciare il periodo chiede una conferma e mostra gli elementi che al momento verrebbero eliminati. La regola e le eliminazioni che ne derivano si sincronizzano con gli altri dispositivi.

Il periodo comincia quando un elemento entra nell’Archivio, compresi gli elementi annullati. Gli elementi più vecchi senza una data di archiviazione nota ricevono un periodo completo nuovo quando la regola attiva li vede per la prima volta. Ripristinare un elemento chiude il suo periodo di archiviazione; archiviarlo di nuovo ne apre uno nuovo. Le attività archiviate nei progetti in corso vengono conservate. Un progetto archiviato viene eliminato insieme al suo contenuto solo quando l’intero gruppo è idoneo; il lavoro più recente o riattivato e le modifiche recenti rimandano la pulizia. La pulizia avviene mentre l’app è attiva e si ferma durante le modifiche.

In questo modo i contenuti vengono eliminati definitivamente dalla libreria attuale. Disattivare l’impostazione non può ripristinare gli elementi eliminati. Per la sicurezza della sincronizzazione restano dei segni minimi di eliminazione; backup, snapshot di ripristino, esportazioni e cronologia delle versioni del provider già esistenti non vengono cancellati.

**Archiviate** ha nell’intestazione una casella di ricerca e un pulsante **Filtri**. Filtri restringe per contesto, tag, priorità e tempo stimato, e contiene **Ordina** e **Raggruppa**, che offrono entrambi **Data di completamento**, perché qui è tutto lavoro finito. Per impostazione predefinita il completamento più recente viene per primo. Le scelte dei filtri sono condivise tra le liste di attività, quindi un contesto scelto altrove restringe anche questa lista. Ricerca e filtri valgono per la parte Attività del selettore Attività | Progetti.

In Completate, ordina per **Data di completamento** per vedere prima i completamenti più recenti. Raggruppa per **Data di completamento** per dividere la lista in **Oggi**, **Ieri**, **Ultimi 7 giorni**, un’intestazione per ogni mese per tutto ciò che è più vecchio (gennaio 2026, dicembre 2025, …) e **Non completate**; i gruppi vuoti restano nascosti e il gruppo di ciò che non rientra altrove viene per ultimo. Anche Riferimenti, Inbox, Completate e Archivio si possono raggruppare per **Contesto**. Un’attività con più contesti compare in ogni gruppo corrispondente, mentre quelle senza contesto si raccolgono sotto **Nessun contesto**, alla fine. Tocca l’intestazione di un gruppo per comprimerlo: ogni lista ricorda su quel dispositivo quali gruppi sono compressi, per ogni modo di raggruppare, e le attività di un gruppo compresso restano fuori da **Seleziona** e dalle azioni in blocco.

Apri il **Cestino** e tocca **Seleziona** per gestire più attività e progetti eliminati. Tocca **Seleziona tutto** o scegli gli elementi, poi ripristinali o eliminali definitivamente in un solo passaggio. L’eliminazione definitiva chiede sempre una conferma. Gli elementi lasciati nel Cestino vengono eliminati per sempre dopo 90 giorni.

---

## Schermi grandi {#large-screens}

È la dimensione della finestra dell’app a decidere il layout, non il dispositivo. Una finestra piccola accanto a un’altra app usa il layout per telefono. Un iPhone diverso dall’iPhone Duo usa sempre il layout per telefono.

In una finestra più grande vedi più cose insieme:

- **Navigazione**: una barra di icone sul lato sostituisce le schede in basso. In una finestra molto larga, come quella di un tablet grande in orizzontale, una barra laterale con le etichette sostituisce le icone. Elenca anche le schermate della scheda **Menù**. Il pulsante in cima alla barra laterale la nasconde, e lo stesso pulsante sopra le icone la mostra di nuovo. Il dispositivo ricorda la tua scelta.
- **iPhone Duo**: chiuso, oppure aperto in orizzontale, mostra le icone sul lato. Aperto e tenuto in verticale, mantiene le schede in basso, e l’attività si apre comunque accanto alla lista.
- **Android con mouse o touchpad, o in modalità desktop**: le icone stanno in cima alla barra delle icone. Su un tablet touch stanno in basso, vicino al pollice.
- **Lista e attività**: nelle schermate con una lista, come Inbox, Adesso e Progetti, la lista resta sullo schermo e l’attività aperta compare accanto. La lista evidenzia quell’attività. Se la finestra è troppo stretta, o il testo è grande, l’attività copre la lista, come su un telefono.
- **Prima si salvano le modifiche**: quando tocchi un’altra attività, usi un’azione nella lista o passi a un’altra schermata, Mindwtr salva prima l’attività aperta. Se non riesce a salvarla, l’attività resta aperta e mostra l’errore. **Salva** tiene l’attività aperta accanto alla lista. **Chiudi** la chiude, e prima chiede conferma se hai modifiche non salvate.
- **Calendario, Kanban e Impostazioni**: usano tutta la larghezza. Un’attività che apri compare accanto, se c’è spazio. Nella vista Mese del Calendario, il pannello del giorno si apre comunque sotto il mese. Il Kanban mostra le sue colonne affiancate. In questo layout le schede del Kanban non hanno azioni di scorrimento.
- **Elabora Inbox e le revisioni**: restano in una sola colonna al centro, e la navigazione resta visibile.
- **Chiudere, aprire o ruotare**: l’attività aperta, il testo che hai scritto e la tua posizione nella lista restano. Se la finestra diventa stretta, l’attività aperta resta in primo piano. Chiudila per vedere la lista.
- **Mezzo aperto**: la navigazione, le finestre di dialogo e i messaggi restano fuori dalla piega. Quando tieni il dispositivo mezzo aperto come un libro, la lista è su una metà e l’attività sull’altra.

Con una tastiera fisica, i tasti Su e Giù scorrono la lista, Invio apre l’attività ed Esc la chiude.

Questi layout sono stati controllati su simulatori ed emulatori. Mancano ancora le prove su iPhone Duo, iPad, Galaxy Z Fold e tablet Android reali. Se sul tuo qualcosa non va, [apri una issue](https://github.com/dongdongbh/Mindwtr/issues/new/choose).

## Riferimenti

Gli elementi di riferimento possono conservare dei contesti. Puoi vederli o modificarli senza riportare l’elemento ad attività.

Riferimenti serve per le note e il materiale che vuoi conservare. Le sue righe e il suo editor mettono in evidenza titolo, descrizione, progetto o ambito, persone, tag, allegati e link. I comandi di pianificazione e completamento delle attività restano in disparte. Usa **Stato** nell’editor per passare da Riferimento a uno stato di attività e viceversa. Puoi aggiungere voci di checklist anche quando il riferimento non ha ancora una checklist. I riferimenti non hanno la stella delle scelte di oggi. La lista di un riferimento ha le caselle: spunta una voce per registrarla, per esempio un film che hai visto. Spuntare tutte le voci lascia l’elemento in Riferimenti; non viene mai segnato come completato e non entra mai in Adesso. Le spunte restano se trasformi il riferimento in un’azione.

La ricerca in Riferimenti trova ogni termine separato da spazi in qualsiasi punto del titolo o della descrizione, senza contare le maiuscole. Per esempio, `ke 1 2` trova `key1 key2 key3`. I termini sono testo letterale; questo campo non interpreta la sintassi della cattura rapida né quella della ricerca avanzata.

Attiva **Includi progetti archiviati** nei filtri di Riferimenti per trovare il materiale dei progetti completati o archiviati. In partenza è spento e vale solo per questa vista su questo dispositivo; il materiale eliminato resta escluso.

## Azioni in blocco

Nella versione di sviluppo, «Organizza in blocco» ti permette di impostare o togliere in modo indipendente la persona e la priorità. «Mantieni il valore attuale» conserva il valore su ogni attività selezionata. Per cambiare anche lo stato delle attività, sceglilo a parte. La priorità compare quando le priorità sono attive.

Nella Inbox, nei progetti, in Contesti e nelle altre liste di attività, tieni premuta un’attività per iniziare la selezione, poi tocca altre attività e scegli un’azione nella barra in alto. Tocca **X** o premi **Indietro** su Android per terminare la selezione. Selezionare non riordina le attività: l’ordine manuale esiste dentro un progetto (menu del progetto → **Riordina**) e tra le attività con la stella in Adesso (il pulsante **Riordina**). Le altre liste, e il resto di Adesso, seguono le loro impostazioni di **Ordina** e **Raggruppa**.

Con l’ordinamento del progetto su **Predefinito**, scegli **Riordina** nella barra delle azioni della selezione multipla per uscire dalla selezione e aprire la vista di riordino. Così la selezione si azzera; l’ordine delle attività non cambia finché non sposti un’attività.

Per le date di inizio, scadenza e revisione in **Organizza in blocco**, tocca il pulsante del calendario oppure scegli **Oggi** o **Domani**. Le date si applicano solo dopo **Applica alle selezionate** e non aggiungono un orario o un promemoria. Lasciare vuota una data (o toccare di nuovo la scorciatoia selezionata) mantiene la data già presente su ogni attività.

Scegli **Inbox** come stato in **Organizza in blocco** per rimandare le attività selezionate all’elaborazione. Progetto, note, tag e date restano invariati, a meno che non modifichi anche quei campi.

In **Organizza in blocco**, cerca un progetto o un ambito, oppure scrivi un nome nuovo e scegli **Crea**, senza perdere la selezione delle attività né gli altri campi del modulo. La creazione salva e seleziona la destinazione; le attività si spostano solo dopo **Applica alle selezionate**. Annullare la modifica in blocco lascia invariate le attività e conserva la destinazione che hai creato. Se la creazione non riesce, la selezione e il modulo restano disponibili per riprovare.

---

## Ricerca globale

Tocca l’**icona della ricerca** nell’intestazione per aprire la ricerca globale.

La ricerca nasconde per impostazione predefinita gli elementi completati e archiviati. Quando degli elementi nascosti corrispondono alla ricerca, compare un suggerimento toccabile «altri N in Completate e Archiviate». Toccalo per includerli, oppure attiva **Includi attività completate e archiviate** nei filtri della ricerca.

### Operatori di ricerca

Usa gli operatori per filtrare con precisione:

| Operatore   | Esempio            | Descrizione             |
| ----------- | ------------------ | ----------------------- |
| `status:`   | `status:next`      | Filtra per stato dell’attività |
| `-status:`  | `-status:done`     | Esclude uno stato       |
| `context:`  | `context:@home`    | Filtra per contesto     |
| `tag:`      | `tag:#focused`     | Filtra per tag          |
| `@` `#` `%` | `@home #focused %Tom` | Abbreviazioni di `context:`, `tag:` e `person:` |
| `assigned:` | `assigned:Tom`     | Filtra per persona      |
| `project:`  | `project:HomeReno` | Filtra per progetto (anche `project:none`) |
| `location:` | `location:office`  | Filtra per luogo dell’attività |
| `where:`    | `where:office`     | Sinonimo per il luogo dell’attività |
| `id:`       | `id:abc123`        | Trova un ID di attività esatto |
| `-id:`      | `-id:abc123`       | Esclude un ID di attività esatto |
| `due:`      | `due:today`        | Attività in scadenza in quella data |
| `due:<=`    | `due:<=7d`         | Attività in scadenza entro 7 giorni |
| `start:`    | `start:>=tomorrow` | Attività che iniziano da quella data |
| `created:`  | `created:>=30d`    | Attività create negli ultimi 30 giorni |
| `date:none` | `date:none`        | Attività senza scadenza, data di inizio o data di revisione (anche `due:none`, `start:none`, `review:none`) |
| `OR`        | `@home OR @work`   | Corrisponde a una delle due condizioni |

Un `-` all’inizio nega qualsiasi operatore, non solo i due mostrati: `-context:@computer` elenca solo le attività che non richiedono `@computer`, `-tag:#deep` nasconde un tag, `-project:HomeReno` esclude un progetto.

### Ricerche salvate

Le ricerche salvate sono scorciatoie per ricerche che riusi.

1. Scrivi la ricerca
2. Tocca **«Salva ricerca»**
3. Dai un nome alla ricerca
4. Ritrovala in **Menù → Ricerche salvate**

**Per eliminarla:** apri la ricerca salvata e tocca l’icona del cestino nell’intestazione.

**Ordinamento:** ogni ricerca salvata ha il proprio comando **Ordina** e ricorda il suo ordinamento. La prima opzione, **Usa l’impostazione globale**, segue l’ordinamento generale delle attività. Le ricerche salvate per cui non hai mai scelto un ordinamento continuano a seguirlo. L’ordinamento cambia solo l’ordine, non quali attività corrispondono.

Le ricerche salvate sono diverse dai **filtri salvati** di Adesso. I filtri di Adesso salvano criteri come progetti, contesti, tag, priorità, energia e stime di tempo per la vista Adesso.

---


## Cattura rapida

Prima del salvataggio, la cattura rapida mostra una **Destinazione** modificabile: il progetto o la sezione applicabile, il tuo ambito predefinito, oppure nessuna destinazione. Puoi salvare anche dopo aver scritto solo un titolo. Scegliere un ambito non cambia lo stato dell’attività. Scegli **Nessuno** per togliere esplicitamente la destinazione; non verrà sostituita dal tuo ambito predefinito. Una scelta esplicita nel selettore ha la precedenza sulla sintassi di destinazione scritta nel titolo.

Nella finestra di cattura autonoma di Android, una sintassi mista che non si può interpretare con sicurezza ti chiede di scegliere una destinazione prima di salvare. Scegli un progetto dai suggerimenti o usa il selettore della destinazione; la bozza resta intatta.

La destinazione mostrata al salvataggio resta legata alle catture di testo e audio, comprese quelle su Android in attesa di essere elaborate. Cambi successivi dell’impostazione predefinita o la trascrizione non le reindirizzano. Se la destinazione scelta non è più disponibile, la cattura viene conservata invece di essere spostata altrove senza avvisarti.

Scrivi `@`, `+` o `#` nel titolo per scegliere un contesto, un progetto o un tag esistente. I suggerimenti funzionano nel punto del cursore, anche dentro un comando a metà del titolo. Scegliere un progetto usa il progetto esistente; non ne crea un altro con un nome simile. Se preferisci non usare la sintassi, le scelte restano disponibili.


Mindwtr offre diversi modi per catturare in fretta le attività su dispositivo mobile.

La schermata di cattura mette al centro il campo di inserimento. L’aiuto sulla sintassi è nascosto dietro un piccolo interruttore «?», per tenere pulita l’interfaccia.

Per catturare molte cose di fila, attiva l’interruttore **Aggiungi un’altra** nella scheda di cattura: ogni Invio salva l’attività e tiene aperta la scheda con la tastiera, pronta per la successiva. L’interruttore resta attivo tra una cattura e l’altra finché non lo spegni.

### I modi di catturare in breve

| Modo | iOS | Android | Apre l’app? |
| --- | --- | --- | --- |
| Schermata di cattura nell’app (testo o audio) | Sì | Sì | Ci sei già |
| Menu Condividi da un’altra app | Sì | Sì | Sì, la schermata di cattura |
| Pulsante di cattura del widget nella schermata Home | Sì | Sì | iOS: sì; per una richiesta senza aprire l’app usa la [scorciatoia di cattura con un tocco](/it/power-users/apple-shortcuts). Android: no, finestra di cattura nativa |
| Microfono del widget (voce) | No | Sì, con il riconoscimento vocale attivo | No |
| Riquadro delle Impostazioni rapide | No | Sì | No |
| Cattura rapida dalla barra delle notifiche | No | Sì | No |
| Assistente vocale | Siri, tramite le azioni di Comandi Rapidi | App Actions di Gemini/Assistant | iOS: no con «Add to Mindwtr». Android: sì, con conferma |
| Comandi Rapidi «Add to Mindwtr» (silenzioso, automazioni) | Sì | No | No |
| Comandi Rapidi «Capture to Mindwtr» (con controllo prima) | Sì | No | Sì, la schermata di cattura |
| Apple Watch (voce o testo) | Sì | No | No, in coda per il telefono |
| Broadcast di automazione (Tasker e simili) | No | Sì | No, in coda finché non apri l’app |
| Schema URL `mindwtr://capture` | Sì | Sì | Sì, la schermata di cattura |
| Importazione da Promemoria di Apple (manuale o automatica) | Sì | No | Avviene quando apri l’app |

La scheda di cattura nell’app mostra, subito sotto il titolo, una descrizione facoltativa di più righe, senza aprire **Altro**. Anche la finestra di cattura mobile di Android accetta una descrizione, pure insieme all’audio. Invio nella descrizione va a capo; date e comandi scritti lì restano testo della nota. La cattura del solo titolo e l’incolla in blocco del campo del titolo non cambiano.

### Scorciatoie dall’icona su Android

Dalla v1.3.4, tieni premuta l’icona dell’app Mindwtr per scegliere **Capture** o **Add task…**. **Capture** mantiene la piccola finestra mobile della Inbox. **Add task…** apre Mindwtr direttamente nella scheda di cattura, dove puoi scegliere le scelte di oggi, un progetto, contesti, date e altri dettagli prima di salvare.

La nuova scorciatoia apre una bozza non salvata; annullare non crea nessuna attività. Riaprirla mentre la scheda è aperta conserva la bozza. Le scelte di oggi usano il normale limite e i filtri dei widget; non aggiungono una scadenza. I pulsanti dei widget, il riquadro delle Impostazioni rapide e la cattura dalle notifiche mantengono il loro comportamento leggero.

### Menu Condividi {#share-sheet}

Cattura attività da qualsiasi app con il menu Condividi:

1. In qualsiasi app (browser, email, note), trova ciò che vuoi catturare
2. Tocca il pulsante **Condividi**
3. Scegli **Mindwtr** tra le opzioni di condivisione
4. Mindwtr apre la schermata di cattura con il contenuto condiviso allegato come note
5. Aggiungi un titolo, sistema i campi e salvalo nella Inbox

Condividere un file (un PDF, un’immagine, un video o una registrazione audio) lo copia in Mindwtr come allegato della nuova attività, con il nome del file come titolo iniziale. Puoi condividere fino a sei file alla volta.

Ottimo per:
- Salvare articoli da leggere più tardi
- Catturare email come attività
- Aggiungere link mentre navighi
- Mettere un PDF o una foto nella Inbox come attività da elaborare dopo

<span id="android-automation-capture-tasker"></span>

### Cattura da automazioni su Android {#android-automation-capture}

In **Impostazioni → GTD → Predefiniti di cattura**, attiva **Cattura automatizzata** e copia il token di cattura. Questa impostazione e il token restano su questo dispositivo. Dai il token solo alle app di automazione di cui ti fidi; disattivare l’impostazione lo revoca, e riattivarla crea un token nuovo.

È un normale intent broadcast di Android; Tasker non è necessario. Qualsiasi app o strumento di automazione che può inviare un broadcast esplicito con extra di tipo String può usarlo. Invia l’azione qui sotto a questo ricevitore, con `text` contenente il testo da catturare e `token` contenente il tuo token di cattura:

| Campo | Valore |
| --- | --- |
| Action | `tech.dongdongbh.mindwtr.action.CAPTURE` |
| Package | `tech.dongdongbh.mindwtr` |
| Class | `tech.dongdongbh.mindwtr.androidwidget.CaptureIntentReceiver` |
| Target | `Broadcast Receiver` |
| `text` (String) | Testo da catturare |
| `token` (String) | Il tuo token di cattura |

#### Esempio con Tasker

In Tasker aggiungi **Misc → Send Intent** dopo l’azione che produce il testo dettato:

| Campo | Valore |
| --- | --- |
| Action | `tech.dongdongbh.mindwtr.action.CAPTURE` |
| Package | `tech.dongdongbh.mindwtr` |
| Class | `tech.dongdongbh.mindwtr.androidwidget.CaptureIntentReceiver` |
| Target | `Broadcast Receiver` |
| Extra | `text:(String) %captured_text` |
| Extra | `token:YOUR_CAPTURE_TOKEN` |

Sostituisci `%captured_text` con la tua variabile di testo di Tasker e `YOUR_CAPTURE_TOKEN` con il token copiato. Lascia vuoti i campi categoria, tipo MIME e dati. Mindwtr Dev usa il package `tech.dongdongbh.mindwtr.dev`; azione e classe restano le stesse.

Ogni cattura accettata viene messa in coda separatamente, anche se il testo si ripete. Apri Mindwtr per importare nella Inbox le catture in coda. L’intent non apre l’app e non sincronizza in background. Accetta testo non vuoto fino a 2.000 caratteri; non accetta audio né file. Per cominciare, invia due note brevi prima di aprire Mindwtr, poi controlla che arrivino entrambe. L’arresto forzato di Android può bloccare i broadcast finché non apri di nuovo l’app.

I campi di Send Intent sono spiegati nella [guida agli intent di Tasker](https://tasker.joaoapps.com/userguide/en/intents.html).

### Widget nella schermata Home

Tocca la freccia su un widget Tasks di Android per cambiare il raggruppamento della lista attuale. In un filtro salvato di Adesso il raggruppamento vale per Prossimi passi. Oggi, Revisione in scadenza e In arrivo mantengono le loro intestazioni. Nella cattura rapida dalla schermata Home di Android, scrivi `#` o `@` per cercare tag o contesti salvati, oppure `!` per scegliere un ambito. Dopo aver scelto direttamente un contesto, tocca il titolo del widget per aprire Contesti con quel contesto selezionato.

Toccare l’intestazione di un widget con un filtro salvato di Adesso apre Adesso con quel filtro selezionato e i suoi comandi disponibili. I widget con un filtro salvato di Contesti aprono Contesti allo stesso modo.

Su Android, toccare uno spazio vuoto del widget Tasks ora apre la lista selezionata; Compact e iOS aprono ancora Adesso.

le liste miste di contesti, tag e filtri salvati mostrano lo stato accanto ai dati dell’attività, senza cambiare selezione o ordinamento. La configurazione del widget Tasks su Android offre Predefinito, Nessun raggruppamento, Contesto, Progetto e Priorità (quando attiva). Predefinito segue il raggruppamento del filtro salvato e lascia piatte le liste normali; ogni widget salva la propria scelta. iOS rispetta il raggruppamento dei filtri salvati. I gruppi hanno un solo livello e non si possono comprimere dentro i widget. La struttura integrata di Oggi resta invariata. I filtri salvati di Adesso usano le sezioni di Adesso dell’app, compresi Prossimi passi, Revisione in scadenza e In arrivo, senza aggiungere attività estranee della Inbox o di Prima o poi.

I comandi descritti qui sotto riguardano Android. Per iOS vedi più avanti **Widget per la schermata Home di iOS**.

Aggiungi il widget di Mindwtr alla schermata Home per averlo a portata di mano:

1. Tieni premuto sulla schermata Home
2. Scegli **Widget**
3. Trova **Mindwtr** e aggiungi il widget **Tasks**, il pulsante **Quick capture** da una cella oppure, su Android, il widget facoltativo più piccolo **Compact**. Il widget Tasks mostra un pulsante **+** e le tue attività, ciascuna con il colore della priorità, il progetto o l’ambito e la scadenza. Su Android, un widget Tasks appena aggiunto mostra **Oggi** (prima si chiamava Focus), con il numero di elementi nella Inbox nell’intestazione e una breve vista delle Scelte di oggi e di Oggi. Revisione in scadenza e In arrivo non fanno parte della lista integrata Oggi; il suo contenuto non è cambiato con il nuovo nome. Tocca il titolo per aprire quella lista in Mindwtr. Per cambiare la lista del widget, tocca la piccola freccia in giù separata. L’intestazione segue lo stesso sfondo del tema del corpo del widget. Una scheda elenca Oggi, Inbox, Prossimi passi, In attesa, Prima o poi e i tuoi **filtri salvati**. Su Android la scelta si aggiorna quando la apri e ogni volta che Mindwtr pubblica una nuova istantanea per i widget, compresi i filtri salvati rinominati o eliminati. Tocca una lista e il widget si ridisegna. Per mostrare un solo progetto in un widget, salva nell’app un filtro di Adesso per quel progetto e sceglilo qui. Funziona con ogni launcher, e alcuni launcher non hanno un’azione propria per modificare i widget. Puoi aggiungere più widget Tasks con liste diverse. Dopo che Mindwtr è stato avviato e ha pubblicato la sua prima istantanea per i widget Android, le liste standard sono pronte per i nuovi widget Tasks e per i cambi di lista, senza riaprire l’app. Apri Mindwtr una volta per inizializzare i widget. È Android a decidere quando avviene la sincronizzazione in background. Quando Mindwtr salva sul telefono una modifica arrivata da un altro dispositivo, chiede di aggiornare i widget. Cambiare lista legge i dati già presenti sul telefono. Nella 1.3.6 e nelle precedenti, Mindwtr pubblica le istantanee dei filtri salvati su richiesta.
4. In un widget con una lista di attività, tocca un’attività per aprire la sua piccola scheda di dettaglio nativa. In Tasks, tocca il cerchio all’inizio di una riga per completarla. Usa il pulsante di cattura di uno qualsiasi dei tre widget di Android per catturare un’attività.

**In arrivo.** Scegli **In arrivo** nella scelta della lista del widget Tasks su Android o in **Modifica widget** su iOS 17 e successivi. Riproduce **Adesso → In arrivo**: i prossimi passi che iniziano o si ripetono in un altro giorno entro i prossimi sette giorni, con gli stessi filtri per ambito e di Adesso. Ogni riga mostra la sua data di inizio o di ritorno. Su Android tocca il cerchio per completare l’attività, oppure tocca la riga per **Completa** e **Apri**, come nelle altre liste di attività. Su iOS, In arrivo resta un’anteprima che apre l’attività, senza il cerchio di completamento. Una lista In arrivo vuota resta vuota; la lista predefinita Oggi e il widget Compact non cambiano. Scegliere una lista nel widget Tasks su Android chiede un aggiornamento locale anche con la sincronizzazione spenta. Il launcher potrebbe mostrare il cambio con un po’ di ritardo. iOS tiene la sua istantanea in cache finché Mindwtr non pubblica un aggiornamento.

**Contesti e tag.** Nella scelta della lista del widget Tasks su Android, scegli direttamente un **contesto** o un **tag**, senza creare un filtro salvato. Queste liste comprendono le attività non concluse corrispondenti di Inbox, Prossimi passi, In attesa e Prima o poi, rispettando la visibilità di ambiti e progetti invece dei criteri attuali di Adesso. Cambiare lista non cambia le tue attività. Mindwtr conserva insieme, quando l’app è in esecuzione, i contesti, i tag e i filtri salvati proposti; dopo quell’aggiornamento puoi passare dall’uno all’altro anche ad app chiusa. Una selezione vuota resta vuota. I widget Compact e iOS non cambiano.

Quando è impostato su Oggi, il widget Tasks mette prima le Scelte di oggi, poi Oggi, comprese le attività scadute. Non riempie lo spazio vuoto con altri prossimi passi. Su Android segue i filtri e l’ordinamento della schermata Adesso. I filtri impostati lì valgono anche per il widget: contesti, tag, priorità, energia, tempo stimato e un filtro salvato. Vale anche l’ordinamento scelto nella schermata Adesso, e il widget si aggiorna quando cambi l’uno o l’altro. L’ambito selezionato nell’app restringe tutte le liste dei widget. Su Android spunta **Aggiungi i prossimi passi la cui data di inizio è arrivata** nelle impostazioni del widget; su iOS attiva **Include available actions** in **Modifica widget**. Questo aggiunge dopo Oggi una sezione **Azioni disponibili**: i prossimi passi la cui data di inizio è arrivata. Le azioni senza data, gli inizi futuri e le attività da rivedere restano fuori, e nessuna riceve la stella. L’opzione è spenta per impostazione predefinita, e su Android ogni widget ha la propria impostazione.

Il widget Compact di Android usa un testo più piccolo e una lista Oggi piatta, per gli spazi piccoli. Mostra le Scelte di oggi e Oggi sotto l’intestazione **Oggi**. Se entrambe sono vuote e ci sono prossimi passi disponibili, l’intestazione passa a **Prossimi passi**. Ridimensionando il widget si vedono tutte le righe che ci stanno, fino alle attività disponibili. Non ha la scelta della lista né il comando di completamento nella riga; toccare un’attività apre la stessa scheda di dettaglio nativa. I widget Tasks e Compact possono avere lo sfondo trasparente. Tieni premuto il widget, apri le sue impostazioni e imposta **Sfondo** su **Trasparente, testo chiaro** per uno sfondo del telefono scuro oppure **Trasparente, testo scuro** per uno chiaro. Il colore del testo resta lo stesso qualunque sia il tema dell’app o del sistema. **Predefinito** mantiene lo sfondo normale, e ogni widget ha la propria scelta. Nel prossimo aggiornamento per Android, scegliendo una delle due modalità trasparenti compare un cursore **Opacità dello sfondo**. Impostalo a **0%** per vedere lo sfondo del telefono attraverso il widget, a **100%** per uno sfondo pieno, o a un valore intermedio. Testo e comandi restano sempre ben visibili. I widget trasparenti esistenti partono da 0%. Il widget **Quick capture** non ha sfondo, quindi non ha questa impostazione. Su Android 11 e precedenti, aggiungere un widget Compact ora apre prima le sue impostazioni, come per il widget Tasks.

Su Android, toccare la riga di un’attività in Tasks o Compact apre una piccola scheda dell’attività sopra la schermata Home, senza aprire l’app principale. La scheda mostra il titolo, il progetto o l’ambito, la nota, contesti e tag, le date di inizio e di scadenza e la priorità. **Completa** spunta l’attività come fa il cerchio di Tasks, con lo stesso breve tempo per annullare. **Apri** ti porta all’attività nell’app.

Su Android, toccare un cerchio nel widget Tasks barra subito la riga. Toccalo di nuovo entro circa tre secondi per annullare. Passato questo tempo, la riga sparisce da Tasks e Compact, lasciando spazio alle attività rimaste senza aprire l’app. Il completamento resta salvato sul dispositivo fino alla prossima sincronizzazione in background o alla prossima apertura di Mindwtr, quale arriva prima; poi Mindwtr lo applica e lo sincronizza con gli altri dispositivi.

**Stato della cattura dal widget.** Quando il widget Tasks di Android mostra **Inbox**, **Prossimi passi**, **In attesa** o **Prima o poi**, la sua finestra di cattura parte con quello stato, che puoi cambiare prima di salvare. **Oggi**, **In arrivo**, i filtri salvati, i contesti e i tag partono da Inbox. Un widget che mostra un solo contesto o tag apre la finestra di cattura con quel contesto o tag già scritto. Puoi modificarlo o cancellarlo prima di salvare. Il widget non assegna in automatico altre proprietà. I dati espliciti della cattura rapida possono sostituire il valore predefinito ricavato; la tua scelta esplicita nel selettore dello stato ha la precedenza. Compact, il widget autonomo Quick capture, il riquadro, la notifica e la scorciatoia Capture partono ancora da Inbox.

**Pulsante Contesti.** La finestra di cattura di Android ha un pulsante **Contesti** quando usi già dei contesti. Toccalo per vedere i tuoi contesti con una casella di ricerca, e scrivi qualche lettera per restringere l’elenco. Prima vengono i nomi esatti, poi quelli che iniziano con ciò che hai scritto. Tocca un contesto, oppure premi Fatto per prendere la prima corrispondenza. Mindwtr lo scrive dove si trova il cursore, per esempio `@garage` o `@"Two words"`, e ti riporta al testo. Un contesto già presente nel testo non viene proposto di nuovo. Premi Indietro per chiudere l’elenco senza sceglierne uno.

Su Android, il pulsante di cattura di uno qualsiasi dei tre widget, il riquadro delle Impostazioni rapide, la scorciatoia dell’app e la notifica di cattura aprono la stessa finestra di cattura mobile nativa sopra qualunque cosa tu stia facendo, senza aprire l’app principale. **Salva** mette la cattura in coda in modo sicuro, mostra una breve conferma e chiude la finestra. Lo stato scelto resta legato alle catture di testo e audio fino all’importazione; l’attività potrebbe non comparire nella sua lista fino ad allora. Per le catture di testo, Mindwtr importa poi l’attività in background e la sincronizza con gli altri dispositivi, senza aprire l’app. Se Android non permette quell’esecuzione in background, l’attività compare la volta successiva che apri Mindwtr. Su iOS la cattura passa dall’app, come prima.

Attivare il riconoscimento vocale aggiunge anche un pulsante del microfono a questa finestra nativa di Android. Registra, tocca Stop, poi Salva; l’app principale resta chiusa. Le registrazioni vengono salvate sul dispositivo e trascritte con il provider configurato quando Mindwtr si riapre o torna in primo piano. La versione F-Droid usa Whisper offline. Se la trascrizione non riesce, la registrazione viene conservata per un altro tentativo. La registrazione si ferma quando lasci la finestra ed è limitata a cinque minuti.

Su Android le righe con una data mostrano **Oggi**, un giorno della settimana per la settimana che viene, oppure una data compatta nel formato di data dell’app. Le attività in scadenza oggi o scadute sono messe più in evidenza.

Le liste Tasks e Compact di Android scorrono oltre le 20 attività. Per una lista molto lunga, **Vedi tutte** in fondo apre in Mindwtr tutta la lista selezionata. Non serve nessuna impostazione sul numero di attività.

### Widget per la schermata Home di iOS

Il normale widget medio dà la priorità ai titoli delle attività e ai comandi di completamento. Usa un’intestazione compatta della lista, tiene le date accanto alle attività e lascia a VoiceOver i dettagli di progetto e contesto. Il sottotitolo con la data e l’intestazione di sezione ridondante vengono omessi in automatico. Il numero di righe si adatta all’altezza disponibile e alla dimensione del testo; con un testo più grande potresti vedere meno attività, invece di comandi rimpiccioliti. Le altre dimensioni e Compact mantengono il loro layout dettagliato.

Scegli **Tasks** per il widget normale, disponibile nelle dimensioni piccola, media e grande (più extra-large sugli iPad compatibili), oppure **Compact** per un testo più piccolo e una lista Oggi piatta. Compact non ha la scelta della lista né i cerchi per spuntare; le dimensioni media e superiori rimandano comunque alle attività e alla cattura rapida.

La lista integrata Oggi in Tasks e Compact mostra prima le Scelte di oggi e Oggi, comprese le attività scadute. Quando quella lista è vuota, mostrano invece Prossimi passi, con una breve intestazione Oggi o Prossimi per riconoscere la lista. Non mescolano Prossimi passi in una lista Oggi non vuota. Le righe si adattano alla dimensione del widget e del testo. Filtri, tema e ordinamento dell’app valgono comunque.

Su iOS 17 e successivi tieni premuto un widget Tasks e scegli **Modifica widget** per selezionare Oggi, Inbox, Prossimi passi, In attesa, Prima o poi o un filtro salvato. Più widget possono mostrare liste diverse; una lista scelta esplicitamente diversa da Oggi non ripiega mai su un’altra lista. Tocca un cerchio per mettere in coda il completamento e toccalo di nuovo entro tre secondi per annullare. Passato quel tempo la riga si nasconde e un’altra attività in cache può prenderne il posto. WidgetKit può ritardare l’aggiornamento visibile. Il completamento resta in coda in modo sicuro finché Mindwtr non viene eseguito e lo salva; completamento e sincronizzazione avvengono tramite l’app, non direttamente dal widget.

Per mostrare un solo progetto, salva in Mindwtr un filtro per quel progetto, poi sceglilo in **Modifica widget**. La scelta della lista appartiene al normale widget **Mindwtr**, comprese le dimensioni piccola e media; Compact mantiene la lista Oggi.

Tocca l’intestazione, lo stato vuoto o il widget piccolo per aprire la lista mostrata. I widget medi e più grandi collegano le righe alle relative attività in Mindwtr e il **+** alla cattura rapida (i widget di iOS non possono mostrare una finestra di cattura; per catturare con un tocco senza aprire l’app vedi la [ricetta per Comandi Rapidi](/it/power-users/apple-shortcuts)); nel widget piccolo i cerchi restano interattivi su iOS 17 e successivi. Le versioni di iOS precedenti usano il comportamento predefinito Oggi/Prossimi, senza spunta nella riga e senza configurazione della lista. I tempi di aggiornamento li decide WidgetKit. I widget della schermata di blocco non cambiano.

### Widget per la schermata di blocco di iOS

Su iOS 16 e successivi Mindwtr offre widget per la schermata di blocco che mostrano la tua attività attuale tra le scelte di oggi senza sbloccare il telefono:

1. Tieni premuta la schermata di blocco e tocca **Personalizza**
2. Scegli l’area dei widget e aggiungi un widget **Mindwtr Focus**
3. Scegli il widget rettangolare (la prima attività tra le scelte di oggi con una didascalia), quello su una riga sopra l’orologio oppure il contatore circolare delle scelte di oggi

Toccarne uno apre la schermata Adesso. I widget della schermata di blocco seguono lo stile monocromatico della schermata di blocco del sistema.

### Riquadro delle Impostazioni rapide di Android

Su Android aggiungi il riquadro di cattura di Mindwtr alle Impostazioni rapide, per catturare nella Inbox con uno scorrimento:

1. Apri la modifica delle Impostazioni rapide di Android.
2. Aggiungi il riquadro **Mindwtr**.
3. Tocca il riquadro per aprire la stessa piccola finestra di cattura descritta in «Widget nella schermata Home».

### Cattura rapida dalla barra delle notifiche di Android

Per la cattura più veloce, con uno scorrimento e disponibile anche dalla schermata di blocco, fissa una notifica permanente di **Cattura rapida**:

1. Apri **Impostazioni → Notifiche**.
2. Attiva **Cattura rapida nella barra di notifica**.
3. Tocca la notifica quando vuoi per aprire la stessa piccola finestra di cattura descritta in «Widget nella schermata Home».

La notifica è silenziosa e resta in disparte in fondo all’area delle notifiche. Disattiva l’interruttore per toglierla. (Solo Android; iOS non supporta le notifiche permanenti, quindi lì usa il widget o i Comandi Rapidi.)

### Azioni vocali di Android (App Actions)

Le versioni per Android rendono disponibile un’azione di cattura agli assistenti supportati, comprese le interfacce di Gemini/Assistant che passano dalle App Actions di Android. Le catture create con la voce aprono la conferma di Mindwtr, così puoi controllare titolo e nota prima di salvare.

### Ricerca di sistema di Android

Attiva **Impostazioni → Generali → Esponi alla ricerca di sistema** (spento per impostazione predefinita, Android 12 e successivi) per permettere alla ricerca di sistema e ai launcher compatibili di trovare attività, progetti e ambiti per titolo. L’indice contiene solo i titoli più pochi dati su stato, scadenza e progetto o ambito, mai descrizioni, note o allegati, e nulla lascia il dispositivo. Toccare un risultato apre l’elemento in Mindwtr, e spegnere l’interruttore toglie tutto dall’indice.

### Intent di Android per attivare i contesti

App di automazione come Tasker, MacroDroid o Phone Profiles possono attivare un contesto di Mindwtr. Usa la forma con broadcast di Android per gli attivatori che devono restare in background. Quando un contesto viene attivato, Mindwtr controlla le azioni `/next` corrispondenti disponibili in quel momento e invia una notifica solo se c’è del lavoro da mostrare. Toccare la notifica apre la vista Contesti corrispondente.

Forma con broadcast di Android:

| Campo | Valore |
| --- | --- |
| Package | `tech.dongdongbh.mindwtr` |
| Class | `tech.dongdongbh.mindwtr.contextautomation.ContextAutomationReceiver` |
| Target | Broadcast Receiver |
| Azione di attivazione | `tech.dongdongbh.mindwtr.action.ACTIVATE_CONTEXT` |
| Azione di disattivazione | `tech.dongdongbh.mindwtr.action.DEACTIVATE_CONTEXT` |
| Extra di tipo String | `context=parents` oppure `context=@parents` |

Esempi con ADB:

```bash
adb shell am broadcast -n tech.dongdongbh.mindwtr/.contextautomation.ContextAutomationReceiver -a tech.dongdongbh.mindwtr.action.ACTIVATE_CONTEXT --es context parents
adb shell am broadcast -n tech.dongdongbh.mindwtr/.contextautomation.ContextAutomationReceiver -a tech.dongdongbh.mindwtr.action.DEACTIVATE_CONTEXT --es context parents
```

Forma con URL:

| URL | Azione |
| --- | --- |
| `mindwtr://contexts?token=%40parents&contextAction=activate` | Attiva `@parents` |
| `mindwtr://contexts?token=%40parents&contextAction=deactivate` | Disattiva `@parents` |

Esempi con URL:

```bash
adb shell am start -a android.intent.action.VIEW -d 'mindwtr://contexts?token=%40parents&contextAction=activate' tech.dongdongbh.mindwtr
```

Note:
- Gli URL possono aprire Mindwtr. Usa la forma con il ricevitore broadcast quando l’automazione deve restare in background.
- I nomi dei contesti vengono normalizzati in `@context`, quindi sia `parents` sia `@parents` corrispondono a `@parents`.
- I contesti gerarchici corrispondono anche sotto il contesto scelto, quindi `@parents` corrisponde anche a `@parents/errands`.
- Se nessuna azione `/next` disponibile in quel momento corrisponde al contesto, Mindwtr non dice nulla.
- Per ora la disattivazione non fa nulla e non mostra nulla. Riceve l’attivatore di uscita dell’automazione ed è riservata a un futuro stato del contesto attivo; non elimina, nasconde o cambia attività.
- Su Android, URL e intent di automazione dei contesti riportano Mindwtr in background dopo essere stati gestiti. Tocca la notifica quando vuoi aprire la vista Contesti corrispondente.
- Mindwtr non rileva da solo luoghi o stati del dispositivo; l’attivatore lo gestisce l’app di automazione.

### Comandi Rapidi di Apple

Su iPhone e iPad, Mindwtr offre azioni native di Comandi Rapidi per catturare nella Inbox e aprire viste GTD come Adesso, In attesa, Prima o poi, Progetti, Revisione e Calendario. Configurazione, esempi e limiti della prima versione sono in [Comandi Rapidi di Apple](/it/power-users/apple-shortcuts).

### App per Apple Watch {#apple-watch-companion}

L’app nativa per Apple Watch supporta watchOS 10 e successivi ed è stata provata su un Watch fisico abbinato. Installa Mindwtr sul Watch dall’app Watch dell’iPhone.

- **Cattura:** tocca **Speak to Capture** per registrare un audio sul Watch che l’iPhone trascriverà. Tocca **Type** per scrivere il testo; l’iPhone può offrire la sua tastiera come metodo di inserimento facoltativo. Le catture entrano nella Inbox locale di Mindwtr, quindi la sincronizzazione cloud è facoltativa.
- **Adesso:** rivedi le attività di Adesso, segnane una come completata oppure rimandala a domani.
- **Pomodoro:** avvia e controlla il timer collegato a Mindwtr sull’iPhone.

Il Watch tiene in coda le catture quando il telefono non è raggiungibile e le consegna quando la connessione torna.

Apri un’attività di Adesso sul Watch per leggerne la descrizione e spuntare o togliere la spunta alle voci della checklist. I dettagli ricevuti in precedenza restano leggibili offline. Le modifiche vengono salvate sul Watch per essere consegnate in seguito e applicate tramite l’iPhone; dopo la riconnessione apri Mindwtr sull’iPhone. Una conferma di consegna non significa che l’attività sia già stata salvata.

Le modifiche alla checklist conservano le altre voci aggiunte o riordinate sul telefono. Se una voce è stata rinominata, eliminata o non si può individuare in modo univoco, aggiorna dall’iPhone invece di applicare la modifica a un’altra voce. Le attività in modalità lista seguono le stesse regole di completamento del telefono. I dettagli che superano il limite di dati del Watch mostrano un messaggio che rimanda all’iPhone; il Watch non presenta mai come completa una checklist accorciata. La modifica della descrizione, l’aggiunta e il riordino delle voci della checklist e gli allegati restano sul telefono.

### Cattura rapida con lo schema URL (Comandi Rapidi di iOS / automazioni Android)

Mindwtr registra lo schema URL `mindwtr://`, così puoi catturare attività dai Comandi Rapidi di iOS, da Tasker o da altri strumenti di automazione.

URL supportati:

| URL | Azione |
| --- | --- |
| `mindwtr://capture?title=Buy%20groceries` | Apre la cattura con un titolo |
| `mindwtr://capture?title=Buy%20groceries&note=From%20store` | Apre la cattura con titolo e nota |
| `mindwtr://capture?title=Buy%20groceries&project=Shopping&tags=errands,home` | Apre la cattura con progetto e tag |

Note:
- `title` è obbligatorio (sinonimo: `text`).
- `note` è facoltativo (sinonimo: `description`).
- `project` corrisponde a un progetto attivo esistente in base al titolo (senza distinguere maiuscole e minuscole), oppure lo crea.
- `tags` è separato da virgole e viene normalizzato nel formato `#tag` prima del salvataggio.

Esempio con Comandi Rapidi di iOS:
1. Apri **Comandi Rapidi** e crea un comando.
2. Aggiungi **Chiedi input** (domanda: titolo dell’attività).
3. Aggiungi **Apri URL** con: `mindwtr://capture?title=[Provided Input]`.
4. Esegui il comando; Mindwtr apre la schermata di cattura, così puoi controllare e salvare l’attività.

### Sintassi della cattura rapida {#quick-add-syntax}

Mindwtr interpreta il linguaggio naturale quando aggiungi attività:

| Sintassi     | Esempio           | Risultato          |
| ------------ | ----------------- | ------------------ |
| `@context`   | `@home`           | Aggiunge un contesto; `@person/todd` ne aggiunge uno annidato |
| `#tag`       | `#focused`        | Aggiunge un tag    |
| `+Project`   | `+HomeReno`       | Assegna al progetto |
| `+Multi Word` | `+New Project`    | Assegna a «New Project» |
| `+"Quoted Name"` | `+"New Project" call Bob` | Le virgolette delimitano un nome di più parole a metà frase (anche `!"Area Name"`, `@"Two words"` e `#"two words"`) |
| `!Area`       | `Plan roadmap !Work` | Assegna all’ambito  |
| `%Person`     | `Ask %Jim for budget` | Imposta «Assegnata a» (la persona coinvolta nell’attività; lo stato non cambia); `%"Full Name"` per i nomi nuovi di più parole |
| `/area:<name>` | `/area:Personal` | Assegna all’ambito (senza spazi) |
| `/due:date`  | `/due:friday`     | Imposta la scadenza |
| `/remind-due:<duration>` | `/remind-due:1d` | Anticipo del promemoria di scadenza |
| `/remind-start:<duration>` | `/remind-start:30m` | Anticipo del promemoria di inizio |
| `/energy:<level>` | `/energy:medium` | Imposta il livello di energia (`low`, `medium`, `high`) |
| `/priority:<level>` | `/priority:high` | Imposta la priorità (`low`, `medium`, `high`, `urgent`) |
| `/estimate:<duration>` | `/estimate:45m` | Imposta il tempo stimato |
| `/note:text` | `/note:call back` | Aggiunge una descrizione |
| `/status`    | `/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox` | Imposta lo stato |

Aggiungi un promemoria in anticipo mentre catturi un’attività: `Call dentist /due:tomorrow 3pm /remind-due:1d` oppure `Meeting /start:tomorrow 10am /remind-start:30m`. Il relativo `/due:` o `/start:` deve contenere un orario. Usa un numero intero seguito da `m`, `h`, `d` o `w`; i promemoria di scadenza arrivano fino a 7 giorni, quelli di inizio accettano 5, 15, 30 o 60 minuti. Usa `0m` per disattivare un promemoria in anticipo. I valori non validi restano visibili e vanno corretti prima di salvare. Questi comandi usano le impostazioni dei promemoria esistenti e non attivano le notifiche disattivate. Non sono supportate più date di promemoria indipendenti.

`/estimate:5m`, `/estimate:45m` e `/estimate:1h30m` impostano l’impegno stimato; `/duration:` è un sinonimo. I valori personalizzati mantengono esattamente i loro minuti. I comandi interpretati correttamente vengono tolti dal titolo; quelli non validi o incompleti restano visibili. Una frase normale come «Guardare una lezione di 30 minuti» non imposta una stima. Una stima scelta esplicitamente in un modulo di cattura ha la precedenza; la finestra di creazione del calendario mantiene la durata scelta. Quando **Stime di tempo** è disattivato nelle Impostazioni, `/estimate:` e `/duration:` non vengono interpretati e restano nel titolo, e l’aiuto sulla sintassi non li elenca.

**Formati delle date:** today, tomorrow, friday, next week, in 3 days, 2025-01-15, 26.06., 26.06.2026

Un’espressione di data o di ora alla fine di ciò che scrivi diventa la scadenza: `Grab a coffee with Marta Jun 23 6pm` crea un’attività in scadenza il 23 giugno alle 18. Il riconoscimento legge solo la fine del testo, quindi un titolo come «Rivedere il report di giugno» resta intatto. Per impostazione predefinita le parole riconosciute restano nel titolo; attiva **Ripulisci testo di cattura rapida** (Impostazioni → GTD) per toglierle, lasciando «Grab a coffee with Marta». L’impostazione riguarda solo questo caso ambiguo: la sintassi che il sistema riconosce e applica esce sempre dal titolo. Disattiva **Rileva date in linguaggio naturale** (Impostazioni → GTD, attivo per impostazione predefinita) per lasciare le espressioni di data come testo, senza impostare nessuna data. I comandi espliciti come `/due:friday` funzionano comunque e hanno la precedenza sul riconoscimento. Entrambe le impostazioni si sincronizzano tra i tuoi dispositivi. Quando l’app è in tedesco, spagnolo, francese, italiano, giapponese, olandese, portoghese, russo, svedese o cinese, vengono riconosciute anche le espressioni di data in quella lingua; quelle in inglese funzionano in tutte le lingue.

---

## Cattura audio

Cattura le attività con la voce, con la trascrizione basata sull’IA.

### Configurazione

1. Vai in **Menù → Impostazioni → Avanzate → Assistente IA**.
2. Attiva **Riconoscimento vocale**.
3. Scegli un **Provider**:
   - **OpenAI / Gemini**: nel cloud (richiede una chiave API).
   - **Offline (Whisper)**: funziona in locale. Puoi scaricare un modello (per esempio Tiny o Base) direttamente dalle impostazioni.
4. Imposta il tuo **Metodo di cattura predefinito** in **Impostazioni → Generali** se preferisci partire dall’audio.

### Usare la cattura audio

- **Cattura rapida**: tocca la scheda **Audio** nella schermata della cattura rapida.
- **Registra**: tocca il microfono per iniziare.
- **Trascrivi**: ferma la registrazione per elaborare l’audio.
- **Analisi intelligente**: se è attiva, l’app ricava da sola date e campi.

---

## Inbox

La tua zona di cattura per inserire attività in fretta.

Usa **Svuotacervello** quando vuoi domande guidate per catturare lavoro, casa, persone, commissioni e questioni in sospeso, invece di partire da un campo vuoto.

### Aggiungere attività

1. Tocca il campo di inserimento in basso
2. Usa il menu Condividi dalle altre app
3. Tocca il widget nella schermata Home
4. Scrivi l’attività con la sintassi della cattura rapida
5. Tocca il pulsante di aggiunta o premi Invio

### Elaborare la Inbox

**Elabora Inbox** comprende gli elementi della Inbox più gli elementi di Prima o poi la cui data di revisione è arrivata. Il suo conteggio può quindi essere più alto del numero sulla scheda Inbox, che conta solo gli elementi della Inbox. Le altre attività con una data di revisione arrivata non entrano da sole in questa coda.

Un prossimo passo valido è un’azione chiara e concreta. Contesti, progetto e date sono facoltativi; aggiungili quando ti aiutano a decidere dove, quando o per quale risultato agire.

**Sfoglia progetti** cambia i progetti elencati, senza cambiare la destinazione dell’attività. Scegli **Tutti gli ambiti**, **Nessun ambito** o un ambito con il suo nome; **Nessun ambito** elenca solo i progetti senza ambito.

Tocca **Elabora Inbox** per avviare la procedura di elaborazione:

1. **È un’azione concreta?**
   - Sì → Continua
   - No → Cestino o Prima o poi

2. **Richiede meno di 2 minuti?**
   - Sì → Fallo subito e segnalo come completato
   - No → Continua

3. **Chi dovrebbe farlo?**
   - La farò io → Sposta in Prossimi passi
   - Delega → Sposta in In attesa

4. **Dove la farai?** (facoltativo)
   - Scegli i contesti (@home, @work, ecc.)
   - Aggiungi contesti personalizzati

5. **Assegnare a un progetto?** (facoltativo)
   - Scegli un progetto o salta
   - Oppure scegli **Sì, trasformalo in progetto** quando la cattura contiene più azioni: dai un nome al progetto e definisci il suo prossimo passo. Le altre azioni che scrivi tornano nella Inbox con il progetto già collegato, pronte per essere elaborate a loro volta

---

## Adesso

Nelle righe delle attività di Adesso una freccia indica l’inizio e un calendario la scadenza. Le date mostrano **Oggi**, **Domani** oppure il giorno della settimana per le date tra due e sei giorni di calendario locali, cioè la prossima volta in cui cade quel giorno. Le date passate e quelle ad almeno sette giorni restano esatte. Gli orari espliciti restano visibili. Questa visualizzazione vale automaticamente in Adesso.

In Adesso su dispositivo mobile, tocca l’intestazione di un sottogruppo in Prossimi passi o in Più tardi oggi per comprimerne le righe. Nome e conteggio restano visibili, e questo dispositivo ricorda le compressioni separatamente per ogni modo di raggruppare.

Dalla v1.3.4, **Impostazioni → GTD → Includi in Oggi le attività che iniziano oggi** decide se una data di inizio, da sola, mette un’attività in Oggi. È attivo per impostazione predefinita e si sincronizza tra i dispositivi. Disattivalo per lasciare i prossimi passi disponibili in Prossimi passi, a meno che un’altra regola non li metta in Oggi o in Revisione in scadenza. Date e orari di inizio decidono comunque la disponibilità; scadenze, anteprime In arrivo e Scelte di oggi con la stella messa a mano si comportano come sempre.


Il tuo pannello principale per agire. Adesso è un pannello per passare all’azione, non l’elenco completo di tutte le attività con stato `next`.

### Sezioni

Le sezioni di Adesso compaiono in questo ordine: **Scelte di oggi → Oggi → Prossimi passi → Revisione in scadenza → In arrivo**. **Raggruppa i prossimi passi per** riguarda solo Prossimi passi.

| Sezione | Contenuto |
| --- | --- |
| **Scelte di oggi** | Le attività con la stella scelte per oggi il cui giorno di inizio è arrivato |
| **Oggi** | I prossimi passi in scadenza oggi, scaduti o che iniziano oggi, compresi quelli più tardi nella giornata |
| **Prossimi passi** | Le altre azioni disponibili |
| **Revisione in scadenza** | Gli impegni aperti la cui data di revisione è arrivata; questa coda di promemoria è separata dalla revisione settimanale |
| **In arrivo** | I prossimi passi che iniziano o si ripetono in un altro giorno entro 7 giorni; metti la stella a un prossimo passo con inizio futuro per metterlo in coda in Adesso nel suo giorno di inizio |

Adesso tiene fuori dalle liste di ciò che si può fare le attività con inizio futuro e quelle successive nei progetti sequenziali, così le liste restano limitate a ciò su cui puoi agire ora. Un prossimo passo con inizio futuro e con la stella resta in **In arrivo** fino al suo giorno di inizio, poi passa da solo nelle Scelte di oggi senza occupare un posto delle scelte di oggi attuali. Le attività ricorrenti senza data di inizio restano anteprime e lì non si può mettere loro la stella. Usa **Contesti**, **Progetti** o **Cerca** quando vuoi vedere un elenco più ampio delle attività.

L’ordine predefinito di Prossimi passi è: prima le azioni in scadenza a breve, poi quelle senza data e per ultime quelle con una scadenza lontana. A parità di gruppo Adesso usa la priorità quando è attiva, poi orario di inizio, data di creazione, titolo e id. La logica completa è in [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow#how-focus-sorts-available-actions).

La barra dei filtri di Adesso mette in una riga coerente **Filtri**, l’interruttore **Dettagli** e le etichette dei tuoi filtri salvati. Spegni **Dettagli** e ogni riga si riduce al titolo, nascondendo l’anteprima della descrizione e la riga dei dati, e ogni dispositivo ricorda la scelta.

### Funzioni

- **Filtro per contesto**: tocca l’etichetta di un contesto per filtrare la lista dei prossimi passi.
- **Filtri salvati**: salva criteri riutilizzabili per Adesso, come progetti, contesti, tag, priorità, livello di energia e stime di tempo. Tocca un filtro salvato per applicarlo; toccalo di nuovo, o tocca **Tutti**, per toglierlo. Per eliminare un filtro salvato, tieni premuta la sua etichetta e conferma **Elimina**. Anche i lettori di schermo offrono un’azione di eliminazione su ogni filtro salvato.
- **Scorri per le scelte di oggi**: scorri un’attività verso destra e tocca **Scelte di oggi** per metterla o toglierla tra le scelte di oggi (la sposta in Oggi).
- **Tieni premuto per una data di inizio**: tieni premuta un’attività per impostarne la data di inizio: **Oggi**, **Domani**, **Prossima settimana** o una data a scelta. **Oggi** mette l’attività in Oggi senza metterle la stella tra le scelte di oggi, purché **Impostazioni → GTD → Includi in Oggi le attività che iniziano oggi** sia attivo (lo è per impostazione predefinita). Con quell’impostazione spenta, la sola data di inizio non mette l’attività in Oggi. Una data successiva la toglie dalle liste di ciò che si può fare fino a quel giorno. A un’attività con scadenza vengono proposte solo date di inizio fino alla scadenza, e un’attività in scadenza oggi o scaduta non ha il menu.
- **Stato rapido**: tocca il simbolo dello stato per cambiarlo.
- **Pomodoro (facoltativo)**: attivalo in **Impostazioni → GTD → Funzionalità → Timer Pomodoro** per mostrare un timer compatto di focus e pausa. Lascialo come **Solo timer**, oppure attiva **Collega il timer a un’attività** per mostrare la scelta dell’attività del timer e l’azione **Segna attività come completata**. Comprimi la scheda per tenere visibili, in una riga sottile, il tempo rimasto, la fase e lo stato **In corso** o **In pausa**.

**Date delle attività.** In **Filtri → Date delle attività** scegli **Scadute**, **Oggi**, **Prossimi 7 giorni**, **Scadute + prossimi 7 giorni**, **Prossimi 14 giorni**, **Prossimi 30 giorni** o **Tutte le date future**. Un’attività corrisponde se la sua data di inizio, di scadenza o di revisione cade nel periodo. I periodi mobili comprendono oggi e usano i giorni del calendario locale; Tutte le date future comprende oggi e le date successive. Scegli **Qualsiasi data** per togliere questa condizione. Gli altri filtri e le normali regole di visibilità della vista valgono comunque; non cambia la sezione In arrivo di Adesso e non include gli eventi del calendario.

**Scadute** trova le attività con la scadenza superata. **Scadute + prossimi 7 giorni** unisce le scadenze superate alle date di inizio, scadenza o revisione da oggi ai sei giorni successivi, compreso più tardi oggi. Una data di inizio o di revisione passata, da sola, non rende scaduta un’attività. Salva questo filtro e sceglilo nel widget Tasks per avere una lista di sole attività con data.

Salva il filtro in Adesso, poi sceglilo sotto **Filtri salvati** nella scelta della lista del widget Tasks su Android o in **Modifica widget** su iOS 17 e successivi. Un filtro salvato di Adesso usa le sezioni di Adesso dell’app: Scelte di oggi, Oggi, Prossimi passi, Revisione in scadenza e In arrivo, con i criteri e l’ordinamento salvati. È più ampio della lista integrata Oggi del widget, ma non aggiunge attività estranee della Inbox o di Prima o poi. La normale visibilità di ambiti e progetti vale comunque. Apri Mindwtr per aggiornare la lista in cache con il passare dei giorni o dopo una sincronizzazione. Aggiorna i dispositivi che usano il filtro: le versioni precedenti dell’app non applicano la nuova condizione sulle date.

---

## Revisione

Rivedi le tue attività e aggiornane lo stato.

- Vedi i dettagli delle attività (descrizione, orario di inizio, scadenza, contesti)
- Segna in fretta le attività come completate
- Spostati da un’attività all’altra
- **Modalità selezione**: organizza, sposta, etichetta, condividi o elimina le attività in blocco
- Durante la revisione settimanale, usa il passo **Elabora Inbox** per svuotare gli elementi catturati prima di proseguire con la revisione di calendario, In attesa, progetti e Prima o poi.

---

## Schermata dell’attività

Un’attività si apre in un’unica schermata che la mostra e ti permette di modificarla sul posto. Non ci sono schede separate per Anteprima e Modifica.

- La parte alta della schermata mostra un cerchio, il titolo e la stella delle **Scelte di oggi**. Una riga sotto il titolo mostra lo stato e il progetto. Seguono le note, tutti i campi che hanno un valore e la checklist.
- Tocca lo stato per cambiarlo. Tocca il progetto per spostare l’attività. Un’attività senza progetto mostra lì **+ Destinazione**.
- I campi vuoti sono raccolti sotto **Altri campi**, che indica quanti ne contiene. Toccalo per aprirli o chiuderli. Il telefono ricorda la tua scelta. Un’attività aperta dalla Inbox o dalla Revisione parte sempre con **Altri campi** aperto.
- Tieni premuto il progetto sotto il titolo, oppure un contesto o un tag selezionato, per aprirlo.
- Tocca **+ Aggiungi elemento** sotto la checklist e scrivi per aggiungere un elemento. La tastiera resta aperta per il successivo. Tocca la matita accanto a **Checklist** per rinominare, riordinare o eliminare gli elementi. Anche **Aggiungi elemento alla checklist…** nel menu **…** comincia un nuovo elemento.
- **Salva** compare dopo che hai cambiato qualcosa. **Chiudi** su un’attività modificata ti chiede se salvare o scartare le modifiche.
- Un’attività in sola lettura si apre in una schermata di sola consultazione.

Tocca il cerchio prima del titolo per salvare le modifiche in corso e completare l’attività. Sono comprese le modifiche in sospeso alla checklist. La schermata si chiude dopo un salvataggio riuscito, e per qualche secondo compare un messaggio con **Annulla**. **Annulla** ripristina l’attività e toglie la copia successiva di un’attività ricorrente. Se il salvataggio non riesce, la schermata tiene la bozza così puoi riprovare. I riferimenti, le attività concluse e quelle in sola lettura non hanno il cerchio. Il cerchio è nascosto anche quando **Stato** è nascosto nel layout dell’editor attività.

Su iPhone e iPad, i campi con un solo valore (Sezione, date, Ripetizione, Priorità, Energia, Stima e Persona) compaiono su righe compatte. Tocca una riga per aprire un piccolo menu o una scheda dal basso.

Su Android, contesti e tag compaiono come etichette sotto il titolo. Tocca **+** per aggiungerne uno, oppure **Aggiungi contesti o tag** quando l’attività non ne ha. La riga successiva mostra come etichette le date di inizio, scadenza e revisione e la ripetizione. Tocca **+**, oppure **Pianificazione** quando non ce n’è nessuna, per modificarle tutte in un’unica scheda. Anche stima di tempo, energia e priorità, se impostate, compaiono come etichette. Tocca un’etichetta per cambiarne il valore. Sezione e Persona restano su righe compatte.

Tocca la stella delle **Scelte di oggi** nell’editor su dispositivo mobile per decidere se un’attività va tra le scelte di oggi. La modifica vale quando tocchi **Salva**; uscire dall’editor senza salvare la annulla. Se l’attività ha una data di inizio futura, salvare la stella la mette in coda per quel giorno senza occupare un posto delle scelte di oggi. La sola scadenza non la rimanda.

Il Markdown della descrizione supporta elenchi puntati e caselle (`- item`, `[ ] item`, `[x] item`).
Scrivi `[[` nelle descrizioni delle attività o nelle note dei progetti per collegare un’altra attività o un altro progetto dalla scheda di scelta dei link.
Questi link servono solo a spostarsi; non sincronizzano lo stato di completamento tra le attività.
Le caselle Markdown nella descrizione sono solo note; non influiscono sulla checklist dell’attività.
Incollare un testo di più righe in una voce della checklist crea una voce per ogni riga (puntini, numeri e segni `[x]` vengono riconosciuti).
Il campo **Assegnatario / Persona** salva la persona coinvolta in un’attività (a cui è delegata, che stai aspettando o con cui parlarne) per la vista Persone, i suggerimenti e la ricerca `assigned:`. Gestisci le persone salvate, le note e i link di riferimento da **Impostazioni → Gestisci**.

Le attività ricorrenti supportano due strategie:
- **Rigida** (ritmo fisso)
- **Ripeti dopo il completamento** (data successiva calcolata dal completamento)
- **Termina: Mai / Alla data / Dopo N occorrenze**

Nelle liste delle attività l’icona della ricorrenza resta visibile anche quando i dettagli sono nascosti; la descrizione completa del calendario di ripetizione compare nei dettagli dell’attività.

Mindwtr tiene una sola istanza attiva di un’attività ricorrente. Il Calendario mostra quell’istanza quando ha una scadenza o un orario di inizio; le occorrenze future non vengono create in anticipo finché quella attuale non è completata, a meno che non sia attivo **Mostra occorrenze future nel calendario** per un’anteprima solo per pianificare.

Usa il campo della ricorrenza nell’editor, poi attiva **Ripeti dopo il completamento** o **Mostra occorrenze future nel calendario** quando serve.
La stessa scheda ti permette di fermare una serie in una data o dopo un numero fisso di occorrenze totali.

### Allegati

Dall’editor puoi allegare file o link a un’attività. Le note audio possono essere salvate come allegati quando **Salva allegati audio** è attivo.

Sincronizzazione e pulizia sono spiegate in [Allegati](/it/use/attachments).

---

## Assistente IA (facoltativo)

Attivalo in **Impostazioni → Avanzate → Assistente IA**:

- **Chiarisci**: trasforma attività vaghe in prossimi passi concreti
- **Dividi in passi**: genera i passi di una checklist per le attività grandi
- **Analisi della revisione**: mette in evidenza le attività ferme durante la revisione
- **Copilot**: suggerimenti di contesti, tag e tempi mentre scrivi

L’IA è facoltativa e si attiva solo quando la richiedi.

---

## Liste riutilizzabili

Usa le checklist come modelli:

- **Duplica attività**: copia una lista principale (valigia, preparativi per un viaggio)
- **Reimposta checklist**: togli tutte le spunte per riusarla (spesa)

---

## Integrazione con il calendario

Mindwtr può sovrapporre i calendari esterni e inviare al calendario del dispositivo le attività di Mindwtr con una data. La configurazione dettagliata è in [Integrazione con il calendario](/it/use/calendar-integration).

Per inviare le attività a Google Calendar su Android o al Calendario di Apple su iOS:

1. Vai in **Menù → Impostazioni → Avanzate → Calendario**
2. Attiva **Invia attività al calendario**
3. Concedi il permesso per il calendario
4. Espandi **Destinazione della sincronizzazione**
5. Scegli un calendario `Mindwtr` dedicato o un’altra destinazione scrivibile

Per configurare la destinazione con Google Calendar su Android e con il Calendario di Apple su iOS, vedi [Integrazione con il calendario](/it/use/calendar-integration).

Per sovrapporre calendari esterni con abbonamenti ICS:

1. Vai in **Menù → Impostazioni → Avanzate → Calendario**
2. Aggiungi il tuo **URL ICS**
3. Aggiorna per scaricare gli eventi

Gli eventi esterni sono solo da vedere e non vengono sincronizzati verso la loro origine. Tocca un evento esterno e scegli **Crea attività** per creare un’attività di Mindwtr separata; Mindwtr copia titolo, data e ora, luogo, descrizione e nome del calendario dell’evento, quando ci sono.

---

## Calendario

Nelle viste Giorno e Settimana, le scadenze con un orario compaiono come segni **Scadenza** a quell’orario; le scadenze con la sola data restano nella fascia di tutto il giorno. Un’attività può mostrare sia il blocco di lavoro pianificato sia la scadenza. I segni di scadenza non occupano tempo e non richiedono una stima. Seleziona un segno per modificare l’attività; i segni non si possono trascinare né ridimensionare. Le celle della vista Mese mantengono una riga compatta con l’orario di scadenza.

Vista nel tempo con la possibilità di pianificare.

### Viste

- **Vista Mese**: panoramica delle attività con scadenza
- **Vista Giorno**: linea del tempo dettagliata con attività pianificate ed eventi esterni

### Pianificare attività

1. Nella vista Giorno del Calendario, tocca **Pianifica attività**
2. Scegli tra i Prossimi passi (mostrati per primi) o cerca tra le attività da fare
3. Mindwtr trova la prima fascia libera (evitando sovrapposizioni con gli eventi esterni)
4. L’attività riceve un orario di inizio in base al suo tempo stimato

Il pannello di pianificazione è lo spazio di pianificazione su dispositivo mobile: usalo quando guardi una giornata e vuoi trasformare in blocchi di tempo concreti i prossimi passi non pianificati o il lavoro in scadenza ma senza orario. Comprimilo quando vuoi concentrarti sulla griglia del calendario.

### Trascinare per ripianificare

- Tieni premuto un blocco di attività pianificata
- Trascinalo su un nuovo orario (si aggancia a intervalli di 5 minuti)
- Rilascialo per aggiornare l’orario di inizio

### Calendari esterni (iCal/ICS)

Abbonati a calendari esterni per vedere gli eventi accanto alle tue attività:

1. Vai in **Menù → Impostazioni → Avanzate → Calendario**
2. Inserisci l’URL del calendario (formato ICS/webcal)
3. Dagli un nome e tocca **Aggiungi**
4. Gli eventi esterni compaiono come blocchi grigi nella vista Giorno

---

## Progetti

Gestisci i risultati in più passi.

Apri Progetti da **Menù → Progetti**.

### Elenco dei progetti

- Vedi tutti i progetti attivi
- Vedi il numero di attività di ogni progetto
- Tocca per vedere i dettagli del progetto
- Tocca la stella su un progetto per segnarlo come prioritario (fino a cinque). I progetti con la stella salgono in cima al loro ambito
- Tieni premuto un progetto e scegli **Sposta su** o **Sposta giù** per cambiarne la posizione nel suo ambito. I progetti con e senza stella mantengono ciascuno il proprio ordine. L’ordine si sincronizza con quello impostato trascinando su computer; sul telefono non c’è il trascinamento

### Dettagli del progetto

- Vedi tutte le attività del progetto
- Vedi il materiale di riferimento del progetto in una sezione **Riferimenti** sotto la lista delle attività; compaiono lì anche i riferimenti i cui tag corrispondono a quelli del progetto
- Aggiungi nuove attività
- Raggruppa le attività in **sezioni** dentro il progetto. Le sezioni sono intestazioni dentro un progetto, non sottoattività né progetti separati.
- Tocca l’intestazione di una sezione per comprimerla o espanderla. Tocca **+** accanto all’intestazione per aggiungere un’attività direttamente a quella sezione, anche quando è vuota.
- Tocca un’attività per assegnarle una **sezione** nell’editor
- Modifica le impostazioni del progetto (nome, colore, note)
- Assegna un **ambito di responsabilità** (per esempio Lavoro, Personale)
- Aggiungi **tag al progetto** per filtrarlo
- Imposta la modalità sequenziale o parallela
- Imposta la data di revisione
- Riordina le attività del progetto con la maniglia, quando l’ordinamento personalizzato è attivo. Rilasciare un’attività sotto l’intestazione di un’altra sezione la sposta in quella sezione, e rilasciarla sopra la prima intestazione le toglie la sezione
- Completa il progetto da **Azioni** nei dettagli del progetto: le attività rimaste vengono completate insieme, il progetto passa nella sezione **Completati** in fondo all’elenco dei progetti, e **Riattiva** annulla l’operazione
- Duplica il progetto, scorrendo la sua riga verso destra nell’elenco dei progetti oppure con **Duplica** nella scheda dei dettagli del progetto, per copiarne sezioni e attività in una copia nuova (vedi [Liste riutilizzabili](/it/use/reusable-lists))

Dalla v1.3.4, **Converti in sezione…** nel menu delle azioni del progetto sposta un progetto semplice dentro un altro progetto. Scegli la destinazione e il nome della sezione, poi controlla il numero di attività prima di confermare. Le note del progetto diventano note della sezione; tutte le attività non eliminate si spostano con il loro contenuto, stato e ordine relativo, comprese quelle completate e archiviate. Il progetto di origine va nel Cestino. Le attività spostate usano l’ambito della destinazione; il colore del progetto di origine non viene riportato. **Annulla** ripristina i contenitori originali senza sostituire le modifiche fatte nel frattempo al contenuto delle attività.

La conversione richiede progetti attivi. I progetti paralleli si possono convertire in destinazioni parallele. Un progetto sequenziale si può convertire anche in una destinazione già impostata su **Sequenziale → In ogni sezione**: la nuova sezione mantiene la sua sequenza di attività, mentre le altre sezioni proseguono in modo indipendente. Un progetto sequenziale convertito in una destinazione **Per sezione** diventa una sezione sequenziale. La conversione non cambia mai la modalità di flusso della destinazione. Il progetto di origine non può avere sezioni né dati che una sezione non può conservare, come allegati, date, tag, la stella di priorità o un ordinamento personalizzato delle attività. Allegati e date delle attività non bloccano la conversione. **Annulla** ripristina anche la modalità sequenziale e l’ordine delle attività del progetto di origine.

Dalla v1.4.1, **Impostazioni → GTD → Stato iniziale delle nuove attività di progetto** imposta lo stato di un’attività che aggiungi dentro un progetto: **Prossimo passo** (predefinito) o **Prima o poi**. Uno stato che scrivi tu, come `/waiting`, ha sempre la precedenza. Se scegli Prima o poi, un’attività con una stella, una data di inizio o una scadenza parte comunque come Prossimo passo, anche quando Mindwtr ricava la data dal tuo testo. La sola data di revisione la lascia in Prima o poi. Le attività esistenti non cambiano, e la scelta si sincronizza con gli altri dispositivi.

Dalla v1.4.0, **Converti in progetto** nel menu **⋯** di una sezione trasforma quella sezione in un progetto a sé. Il nuovo progetto prende il nome e le note della sezione, più l’ambito e lo stato del progetto di origine. È sequenziale se la sezione era sequenziale, altrimenti parallelo. Tutte le attività non eliminate della sezione vi si spostano nello stesso ordine, e la sezione viene tolta. Un messaggio mostra il nome del nuovo progetto e il numero di attività, con **Annulla**. Il progetto di origine deve essere attivo.

Dalla v1.4.0, **Sposta in un progetto…** nel menu **⋯** di una sezione sposta quella sezione e tutte le sue attività non eliminate in un altro progetto attivo, nello stesso ordine, conservando le note della sezione e offrendo **Annulla**.

Il campo **Sezione** nell’editor dell’attività la assegna a una delle sezioni del suo progetto. Conta solo dopo che l’attività appartiene a un progetto con delle sezioni; altrimenti lascialo vuoto.

### Sequenziale o parallelo

| Modalità       | Comportamento                                        |
| -------------- | ---------------------------------------------------- |
| **Sequenziale** | In Adesso compare solo la prima attività disponibile del progetto |
| **Parallelo**  | In Adesso possono comparire tutte le attività disponibili del progetto |
| **Per sezione** | Ogni sezione è Parallela o Sequenziale; impostala in **Sezioni** |

I progetti sequenziali possono valere su tutto il progetto o in ogni sezione. La sequenza **In ogni sezione** mostra la prima attività disponibile di ogni sezione del progetto, così fasi o filoni di lavoro separati possono avanzare in parallelo senza rendere visibile ogni attività.

Imposta la **Modalità di flusso** del progetto su **Per sezione**. Poi apri i dettagli del progetto, vai in **Sezioni** e tocca il pulsante del flusso sulla riga di una sezione per renderla Parallela o Sequenziale. Una piccola etichetta accanto al nome della sezione mostra la scelta, solo in modalità Per sezione. Una sezione sequenziale offre solo la sua prima attività disponibile, con le stesse regole dei progetti sequenziali: un primo passo In attesa occupa il posto, e Adesso può comunque mostrare un’attività con la stella o in scadenza. Una sezione parallela, e le attività senza sezione, offrono tutte le loro attività. Le sezioni non si aspettano mai a vicenda, e l’ordine delle sezioni non crea dipendenze. Passare da **Sequenziale → In ogni sezione** fa partire ogni sezione come sequenziale; passare da Parallelo o da **Sequenziale → Su tutto il progetto** le fa partire come parallele. Le scelte delle sezioni vengono conservate se passi a un’altra modalità e poi torni indietro. Le versioni precedenti dell’app (1.3.6 e precedenti) mostrano un progetto Per sezione come Parallelo.

---

## Gesti di scorrimento

Gestisci in fretta le attività con i gesti di scorrimento:

| Scorrimento | Pulsanti |
| ----- | ------- |
| **A destra** | **Fatto**, **Scelte di oggi** (o **Rimuovi dalle scelte di oggi**) |
| **A sinistra** | **Organizza** (stato e destinazione), **Date…** (inizio e scadenza), **Elimina** |

Scorri, poi tocca un pulsante. Fatto completa l’attività, anche nella Inbox. Scelte di oggi su un’attività della Inbox la sposta in Prossimo passo e le mette la stella in un solo passaggio, oppure la lascia com’è quando le scelte di oggi sono al completo. In Adesso e nel passo Scelte di oggi della revisione giornaliera, lo scorrimento a destra mostra solo Fatto, perché la stella sulla riga serve già ad aggiungere l’attività alle scelte di oggi o a toglierla. Un’attività completata mostra **Ripristina nella Inbox** al posto di Fatto e Scelte di oggi. I lettori di schermo offrono le stesse azioni nel menu delle azioni della riga.

Completare un’attività registra l’ora attuale. Se hai finito prima, scegli invece l’ora vera. Su iPhone e iPad, tocca lo stato sulla riga di un’attività o nella schermata dell’attività, poi scegli **Data di completamento**. Su Android, tieni premuto il pulsante **Fatto** mostrato dallo scorrimento, l’opzione **Completata** nel menu degli stati della riga di un’attività o il cerchio nella schermata dell’attività. Puoi anche toccare in seguito la data di **Completata** su un’attività completata o archiviata per correggerla.

Nella finestra del completamento, tocca la data o l’ora per cambiarla. La durata che hai inserito resta com’è.

---

## Contesti

Sfoglia e filtra le attività per contesto.

Tocca un contesto o un tag per vedere solo le sue attività. Tieni premuta un’altra etichetta per aggiungerla alla selezione. Con due o più selezionati, scegli **Tutti** o **Qualsiasi**. Tocca di nuovo l’unica etichetta selezionata per azzerare la selezione. Per i contesti annidati come `@person/todd`, vedi [Contesti e tag](/it/use/contexts-tags).

### Contesti di luogo

- `@home`: attività da fare a casa
- `@work`: attività per l’ufficio
- `@errands`: in giro, fuori casa
- `@agendas`: argomenti da discutere
- `@computer`: serve un computer
- `@phone`: serve un telefono
- `@anywhere`: da fare ovunque

### Tag

Filtra le attività per livello di energia, modalità o argomento:

- `#focused`: lavoro che richiede concentrazione
- `#lowenergy`: attività semplici per i momenti di stanchezza
- `#creative`: idee e creatività
- `#routine`: attività ripetitive o meccaniche

---

## In attesa

Le attività con una persona assegnata mostrano il suo nome direttamente nella lista In attesa, anche quando i dettagli aggiuntivi sono nascosti.

Tieni traccia degli elementi delegati o che aspettano eventi esterni.

- Vedi tutte le attività in attesa
- Vedi le scadenze
- Spostale in Prossimo passo quando sono pronte
- Segnale come completate quando hai ricevuto ciò che aspettavi

---

## Prima o poi

Organizza le attività nelle sezioni di Prima o poi direttamente da questa lista.

- Apri il menu di un’attività e scegli **Sposta nella sezione…**.
- Seleziona più attività per spostarle insieme con la stessa azione. La scelta comprende le sezioni vuote, **Nessuna sezione** e **Nuova sezione…**.
- Usa **Nuova sezione…** nella lista per creare un’intestazione. Quando la lista è raggruppata per sezione di Prima o poi, usa **Aggiungi attività** su un’intestazione per creare un’attività in quella sezione.
- Uno spostamento salvato offre **Annulla**. Cambiare sezione mantiene lo stato, il progetto, la sezione di progetto e le date dell’attività. Gestisci i nomi e l’ordine delle sezioni in **Impostazioni → Gestisci**.
- Anche i progetti Prima o poi possono andare nelle stesse sezioni. Quando la lista è raggruppata per sezione di Prima o poi, tieni premuta la riga di un progetto e scegli **Sposta nella sezione…**. Il progetto conserva le sue attività, le sue sezioni e il suo ambito. I progetti senza sezione compaiono sotto **Nessuna sezione**.

Metti da parte le idee per il futuro.

- Rivedile periodicamente durante la revisione settimanale
- Attivale spostandole nello stato Prossimo passo
- Archiviale se non servono più

---

## Notifiche e promemoria

Su Android 8 o successivi apri **Impostazioni → Notifiche → Suono e vibrazione dei promemoria**. Nelle impostazioni **Mindwtr reminders** di Android attiva la vibrazione. La scelta vale per questo telefono e segue le sue impostazioni di notifica e di Non disturbare.

Mindwtr invia notifiche per aiutarti a restare in carreggiata.

### Tipi di notifiche

- **Promemoria scadenza**: avvisi quando le attività scadono
- **Avvisi dell’ora di inizio**: ti ricordano quando è ora di cominciare
- **Promemoria delle attività ricorrenti**: notifiche per gli elementi ricorrenti

**Promemoria per le date senza orario:** in Impostazioni → Notifiche scegli orari locali separati per i promemoria di inizio e di scadenza delle date senza orario. Entrambi sono disattivati per impostazione predefinita e restano su questo dispositivo. Per esempio, una scadenza di giovedì può avvisarti alle 09:00 restando una scadenza di tutto il giorno. Gli orari espliciti delle attività hanno la precedenza; valgono comunque gli interruttori delle notifiche e la scelta dell’attività tra Invia/Salta o Solo inizio/Solo scadenza. L’editor mostra l’orario predefinito e ti permette di scegliere Salta. I promemoria in anticipo e quelli ripetuti già esistenti usano lo stesso orario effettivo. Cambiare o disattivare un orario predefinito sostituisce gli avvisi in sospeso senza riproporre quelli passati. Non cambiano date delle attività, disponibilità, regole delle scadenze superate né promemoria di revisione. Dopo un viaggio, i promemoria usano l’ora locale del dispositivo quando i calendari si aggiornano. Durante il salto dell’ora legale l’orario va avanti della differenza; durante un’ora ripetuta si usa la prima occorrenza. Con queste opzioni disattivate resta valido il requisito dell’orario esplicito descritto sotto.

**Prima dell’inizio** aggiunge un avviso facoltativo 5, 15 o 30 minuti, oppure 1 ora, prima di un orario di inizio esplicito. È disattivato per impostazione predefinita. Imposta un orario di inizio, poi scegli l’anticipo nei comandi dei promemoria dell’editor dell’attività. Un inizio alle 15:00 con un anticipo di 30 minuti avvisa alle 14:30; l’inizio vero e la disponibilità dell’attività non cambiano. Cambiare l’inizio ripianifica l’avviso. Togliere l’orario ferma l’avviso ma conserva l’anticipo scelto. Gli inizi senza orario non inviano mai avvisi, e gli avvisi in anticipo già passati non vengono recuperati. Segue la scelta Invia/Salta, le impostazioni dei promemoria di inizio e il permesso per le notifiche. Le notifiche nel browser o nella PWA richiedono comunque che l’app sia in esecuzione; questa opzione non aggiunge la consegna a browser chiuso. Le versioni precedenti non pianificano questo avviso.

**Promemoria in anticipo** aggiunge un avviso prima dell’orario di scadenza di un’attività. Nella sezione Promemoria dell’editor scegli 5, 15 o 30 minuti, 1 ora, 1 giorno, 2 giorni o 1 settimana prima (anche 120 minuti). È disattivato per impostazione predefinita e richiede una scadenza con un orario esplicito; il normale avviso all’orario di scadenza resta attivo. Spostare la scadenza sposta anche l’avviso in anticipo. Le scelte in giorni e settimane mantengono lo stesso orario locale anche con i cambi dell’ora legale. Se al momento in cui lo imposti l’orario dell’anticipo è già passato, non viene inviato un avviso di recupero.

Gli avvisi in anticipo seguono la scelta Invia/Salta dell’attività, le impostazioni dei promemoria di scadenza e il permesso per le notifiche. Togliere l’orario di scadenza smette di pianificarli senza cancellare l’anticipo scelto. Aggiorna tutti i dispositivi per usare questa opzione; le versioni precedenti non pianificano gli avvisi in anticipo.

**Ripeti promemoria** richiede un orario di scadenza esplicito. Scegli 5, 10, 15, 30 o 60 minuti tra un avviso e l’altro, con al massimo otto promemoria aggiuntivi nelle due ore dopo la scadenza. Le ripetizioni non continuano all’infinito fino al completamento. Con **Ripeti promemoria** disattivato il primo promemoria di scadenza arriva comunque.

**Posticipa** rimanda l’avviso attuale. **Ignora** chiude la notifica attuale; non annulla i promemoria successivi della serie di ripetizioni. Per fermare i promemoria di inizio e scadenza di un’attività e le loro ripetizioni senza cambiarne le date, imposta **Promemoria di inizio e scadenza → Salta** nell’editor dell’attività.

**Impostazioni → Notifiche → Promemoria predefiniti delle attività** sceglie **Invia** o **Salta** per le nuove attività. Ogni attività ha **Promemoria di inizio e scadenza**: **Usa predefinito** (che mostra l’effetto attuale), **Invia** o **Salta**. Le attività esistenti mantengono il comportamento precedente finché non scegli di proposito **Usa predefinito**. Il valore predefinito iniziale è Invia.

Scegli **Solo inizio** o **Solo scadenza** per avere un solo promemoria legato a quella data. Con un anticipo scelto, il promemoria anticipato sostituisce l’avviso all’orario della data; i promemoria ripetuti non sono attivi. Per esempio, tieni lunedì alle 16 come inizio e martedì alle 8 come scadenza, scegli **Solo scadenza**, poi **120 min prima**, per avere un solo avviso martedì alle 6. Completare l’attività prima lo annulla. La data scelta deve avere un orario, e valgono comunque i permessi per le notifiche del dispositivo e gli interruttori delle notifiche di inizio e scadenza. I promemoria di revisione restano separati.

**Invia** mantiene il comportamento esistente, compresi i promemoria aggiuntivi in anticipo e ripetuti. Cambiare modalità conserva queste scelte. Aggiorna tutti i dispositivi sincronizzati prima di usare i promemoria selettivi: i client precedenti li saltano e potrebbero perdere la scelta quando modificano l’attività.


Salta ritira i promemoria di inizio e scadenza in sospeso e le loro ripetizioni senza cancellare l’intervallo di ripetizione. I promemoria di revisione, i riepiloghi giornalieri e gli avvisi del Pomodoro sono separati. Invia richiede comunque un orario di inizio o di scadenza esplicito, le notifiche di attività, inizio e scadenza attive e il permesso del dispositivo; non attiva quegli interruttori al posto tuo.

Il valore predefinito segue il gruppo **GTD** della sincronizzazione delle impostazioni; la scelta di ogni attività si sincronizza con l’attività. Gli interruttori delle notifiche del dispositivo restano locali. Aggiorna tutti i dispositivi che sincronizzano per usare l’impostazione predefinita: le versioni precedenti usano l’ultimo valore Invia/Salta salvato, non seguono i cambi successivi del valore predefinito e possono perdere **Usa predefinito** quando salvano un’attività.

### Badge sull’icona dell’app su iPhone e iPad

Attiva **Impostazioni → Notifiche → Badge sull’icona dell’app** per mostrare un unico numero con le attività in scadenza oggi e quelle scadute su questo dispositivo. È spento per impostazione predefinita, vale solo per questo dispositivo e funziona indipendentemente dai promemoria delle attività. Il conteggio usa le scadenze, non le date di inizio, ed esclude le attività completate, annullate, eliminate e di riferimento, e quelle dei progetti archiviati o eliminati.

Il badge si aggiorna dopo le modifiche alle attività, quando torni in Mindwtr e a mezzanotte (ora locale) mentre l’app è in esecuzione. Può non essere aggiornato mentre l’app è chiusa; le modifiche fatte su un altro dispositivo compaiono dopo che si sono sincronizzate su questo. Se richiesto, consenti i badge per Mindwtr nelle Impostazioni di iOS.

### Provare il promemoria di un’attività

1. Modifica un’attività e imposta la sua **scadenza** a qualche minuto da ora. **Solo data** dà all’attività una scadenza senza pianificare un avviso con orario.
2. In **Promemoria di inizio e scadenza** scegli **Invia**. Nella 1.3.6 e nelle precedenti, disattiva **Salta promemoria**.
3. Tocca **Salva**. In **Impostazioni → Notifiche** controlla che le notifiche delle attività e i promemoria di scadenza siano attivi. Su iOS consenti le notifiche di Mindwtr anche nelle Impostazioni del dispositivo.
4. Aspetta l’orario di scadenza. Se hai cambiato l’attività su un altro dispositivo, apri Mindwtr su questo telefono, così il nuovo orario si sincronizza prima dell’avviso.

Tocca il testo della notifica per aprire quell’attività.

I promemoria sono pianificati sul telefono stesso. Non c’è un server di notifiche push. Se completi o ripianifichi un’attività su un altro dispositivo (per esempio spunti su computer un’attività ricorrente giornaliera), il telefono aggiorna i suoi allarmi appena quella modifica si sincronizza, quindi lascia sincronizzare il telefono prima dell’ora del prossimo promemoria (basta aprire l’app una volta).

### Permessi

Controlla che le notifiche siano attive:
1. Vai in **Impostazioni → App → Mindwtr** del dispositivo
2. Attiva **Notifiche**
3. Consenti avvisi e suoni come preferisci

### Promemoria in ritardo su Android

Android 12 e successivi possono negare il permesso di pianificare allarmi esatti. Senza quel permesso Android può ritardare i promemoria; non c’è un limite di un minuto. Mindwtr mostra **I promemoria potrebbero arrivare in ritardo** in **Impostazioni → Notifiche**, con un pulsante **Consenti**. Il Pomodoro mostra una sua spiegazione subito sotto **Avviso a fine timer**, con un’azione **Apri impostazioni Android**. L’interruttore decide se ricevi gli avvisi del timer; il permesso di Android decide quando arrivano. L’aiuto sul permesso compare solo mentre gli avvisi del Pomodoro sono attivi e il permesso manca.

Tocca **Consenti** per aprire la schermata del permesso di Android per Mindwtr. Puoi raggiungerla anche da **Impostazioni → App → Mindwtr → Sveglie e promemoria** del dispositivo. Appena concedi il permesso, Mindwtr ripianifica i promemoria come allarmi esatti senza riavviare l’app, e la riga sparisce. La riga non compare mai prima di Android 12, dove tutti gli allarmi sono già esatti.

Dalla v1.3.4, Android scarta i promemoria singoli che arrivano con più di 24 ore di ritardo, compresi quelli di attività non finite. Così si evita che vecchi allarmi compaiano giorni dopo un riavvio. I promemoria in ritardo fino a 24 ore possono comunque arrivare.

---

## Impostazioni

### Generali

- **Aspetto**: Sistema, Chiaro, Scuro, Material 3 (chiaro), Material 3 (scuro), E-Ink, Nord, Catppuccin Macchiato, Dracula, Gruvbox Light, Gruvbox Dark, Seppia o OLED / Mezzanotte. Scegli **Sistema (chiaro / OLED scuro)** per avere la normale tavolozza chiara in modalità chiara e OLED in modalità scura. **OLED / Mezzanotte** resta nero in entrambe le modalità.
- **Lingua**: 24 lingue: inglese, cinese (semplificato), cinese (tradizionale), hindi, spagnolo, arabo, francese, portoghese (Brasile), russo, tedesco, giapponese, persiano, vietnamita, turco, coreano, italiano, polacco, olandese, ceco, svedese, danese, ungherese, ucraino e indonesiano
- **Formato data**: su iOS, **Sistema** usa le preferenze di data breve gregoriana supportate dal dispositivo. Dopo aver cambiato la preferenza del dispositivo, torna in Mindwtr per aggiornare le date delle attività e l’anteprima nelle Impostazioni. Un formato esplicito ha la precedenza su Sistema; gli schemi non supportati usano il formato di riserva della lingua.
- **Blocco app**: chiede il blocco del dispositivo (impronta, volto o codice) quando apri Mindwtr o ci torni. Protegge ciò che l’app mostra, non il database sul telefono. Con il blocco app attivo, **Richiedi lo sblocco** stabilisce quanto tempo Mindwtr può restare in background prima di chiederlo di nuovo: **Subito** (predefinito), **Dopo 1 minuto**, **Dopo 5 minuti** o **Dopo 15 minuti**. Aprire Mindwtr dopo che è stato chiuso lo chiede sempre. Questa impostazione resta su questo telefono. Non si sincronizza, e ripristinare un backup non la cambia. Il blocco app non nasconde i promemoria: sulla schermata di blocco possono mostrare il titolo e le note dell’attività. Per nascondere il testo su iPhone e iPad, apri **Impostazioni → Notifiche → Mindwtr → Mostra anteprime** nelle impostazioni di sistema e scegli qualsiasi opzione tranne **Sempre**. Su Android, nascondi i contenuti sensibili sulla schermata di blocco dalle impostazioni delle notifiche del telefono.

### Notifiche

**Promemoria attività:**
- Attiva o disattiva le notifiche per scadenze e orari di inizio

**Riepilogo giornaliero:**

I riepiloghi del mattino e della sera hanno interruttori propri. Funzionano anche quando **Promemoria attività** è disattivato; il permesso per le notifiche resta necessario.

- **Briefing mattutino**: riepilogo di ciò che scade oggi, delle attività scadute e delle scelte di oggi
- **Revisione serale**: invito a rivedere e chiudere la giornata
- Imposta gli orari di ciascuno

**Revisione settimanale:**
- **Promemoria**: ricevi ogni settimana una notifica per iniziare la revisione
- **Giorno e ora**: scegli quando fare la revisione (per esempio venerdì alle 16)

### GTD

Adatta Mindwtr al tuo modo di lavorare con GTD:

**Funzionalità (facoltative):**
- **Priorità**: mostra un indicatore di priorità sulle attività
- **Matrice di Eisenhower**: mostra le priorità come i quattro quadranti di Eisenhower e aggiunge ad Adesso il raggruppamento a matrice (compare quando Priorità è attiva). Leggi [Matrice di Eisenhower](/it/use/eisenhower-matrix).
- **Stime di tempo**: aggiunge un campo durata per organizzare il tempo a blocchi. L’editor elenca le durate standard più la scelta **Personalizzata**, in cui scrivi la tua, per esempio `2h30`. Non c’è un’impostazione per scegliere quali durate elencare.

**Archivia automaticamente le attività completate:**
- Sposta da sole le attività da Completate ad Archiviate dopo un certo numero di giorni (predefinito: 7 giorni). Ridurre il ritardo archivia subito le attività completate già più vecchie del nuovo limite. Altrimenti il controllo avviene a ogni avvio dell’app, e correggere l’ora di completamento di un’attività con una più vecchia del limite la archivia subito.
- Imposta «Mai» per tenere le attività finite nella lista Completate per sempre

**Elaborazione Inbox:**
- Su dispositivo mobile resta l’elaborazione della Inbox a schede
- Le stesse impostazioni condivise possono nascondere o mostrare la scorciatoia dei 2 minuti, la domanda iniziale sul progetto, la sezione contesti e tag, la sezione della pianificazione e l’opzione Riferimento

**Layout editor attività:**
- Tocca un campo per mostrarlo o nasconderlo. I campi nascosti compaiono comunque quando hanno un valore, tranne **Stato**, che resta nascosto. Nascondere Stato nasconde anche il suo pulsante sulle righe delle attività e il cerchio di completamento nella schermata dell’attività.
- Stato e progetto hanno un posto fisso sotto il titolo. L’elenco li mostra in alto come **Nell’intestazione**. Puoi nasconderli, ma non spostarli.
- Tieni premuta la maniglia per riordinare i campi
- Sposta i campi tra sezioni come **Base**, **Pianificazione**, **Organizzazione** e **Dettagli**
- Scegli quali sezioni comprimibili sono aperte in partenza
- I campi nascosti si possono mostrare con **Altri campi** nella schermata dell’attività
- **Aiuto layout editor** nel menu **…** della schermata dell’attività spiega dove cambiare questo layout.

**Gestisci:**
- Usa **Impostazioni → Gestisci** per modificare **Ambiti**, **Persone**, **Contesti** e **Tag** salvati
- È il posto più rapido per ripulire i doppioni o rinominare i dati riutilizzabili
- Dove creare ambiti e persone mentre li assegni è spiegato in [Ambiti e persone](/it/use/areas-people)

### Dati e sincronizzazione

La configurazione della sincronizzazione è in [Dati e sincronizzazione](/it/data-sync/).

**Backend di sincronizzazione:**
- **Sincronizzazione cloud**: Dropbox nelle versioni compatibili, più iCloud su iOS dove disponibile
- **Sincronizzazione cartella / file**: sincronizzazione tramite un file JSON o una cartella condivisi (Google Drive, Syncthing, OneDrive, ecc.)
- **Avanzate / server personalizzato**: WebDAV o Mindwtr Cloud self-hosted

**Altre opzioni:**
- **Sincronizza**: avvia a mano la sincronizzazione
- **Stato dell’ultima sincronizzazione**: guarda quando i dati sono stati sincronizzati l’ultima volta
- **Cronologia sincronizzazioni**: compressa per impostazione predefinita; tocca per espandere le voci recenti
- **Esporta backup**: salva i dati in un file
- **Esporta CSV di Mindwtr**: salva un’esportazione delle attività adatta ai fogli di calcolo, che si può reimportare senza duplicare le attività esistenti
- **Esporta TaskNotes**: salva in un file ZIP un file Markdown per ogni attività, per il plugin TaskNotes di Obsidian
- **Importazione da Promemoria di Apple**: scegli una lista di Promemoria e importa nella Inbox i promemoria non completati. I promemoria importati restano in Promemoria di Apple, a meno che tu non attivi **Elimina i promemoria importati**; quelli già importati, completati o senza titolo vengono saltati. Un interruttore **Importa automaticamente** avvia l’importazione ogni volta che Mindwtr si apre.
- **Opzioni di sincronizzazione impostazioni**: scegli quali preferenze sincronizzare tra i dispositivi (tema, lingua e formato della data, impostazioni GTD predefinite, URL dei calendari esterni, impostazioni dell’IA e filtri salvati). Chiavi API, URL personalizzati degli endpoint IA (compreso quello del riconoscimento vocale), parametri aggiuntivi delle richieste e percorsi dei modelli locali non vengono mai sincronizzati. Inserisci un endpoint personalizzato una volta su ogni dispositivo.

**Opzioni GTD:**
- **Limite delle scelte di oggi**: scegli quante attività si possono segnare tra le scelte di oggi.

### Avanzate

**Assistente IA:**
- Assistente facoltativo, con la tua chiave (BYOK), per chiarire le attività e dividerle in passi

**Calendario (ICS/iCal):**
- **Aggiungi calendario**: inserisci un nome e un URL
- **Attiva/disattiva**: mostra o nascondi ogni calendario
- **Rimuovi**: elimina un abbonamento
- **Prova**: verifica che il calendario si carichi correttamente

### Informazioni

- Numero di versione
- Controllo degli aggiornamenti
- **Invia feedback** per segnalare bug, chiedere funzioni o mandare altre note, quando la versione ha il feedback attivo. Puoi indicare un’email per la risposta, se vuoi essere ricontattato.
- Link al sito web e a GitHub
- Link all’informativa sulla privacy

---

## Vedi anche

- [Installazione su dispositivi mobili](/it/start/mobile-installation)
- [Comandi Rapidi di Apple](/it/power-users/apple-shortcuts)
- [Dati e sincronizzazione](/it/data-sync/)
- [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow)

## Creare un progetto da una checklist {#checklist-project-conversion}

La conversione in progetto può, se vuoi, trasformare una checklist in attività. La scelta parte ogni volta spenta. Per le informazioni trasferite, i limiti e l’annullamento vedi [creare un progetto da una checklist](./desktop#checklist-project-conversion).

## Aggiungere un elemento della Inbox a una checklist {#inbox-to-checklist}

Nel menu **Organizza** di un elemento della Inbox (scorri a sinistra sulla riga), scegli **Aggiungi alla checklist…** e poi un’attività. Funziona come su computer: l’elemento diventa una voce non spuntata della checklist, l’elemento della Inbox va nel Cestino, e **Annulla** rimette tutto com’era. Quali elementi possono farlo è spiegato in [Aggiungere un elemento della Inbox a una checklist](./desktop#inbox-to-checklist).

Le scelte del progetto elencano prima i progetti attivi, poi quelli Prima o poi e In attesa sotto l’intestazione **Prima o poi / In attesa**.

## Azioni di Siri per i promemoria (in arrivo)

Su iOS 27, **Create Mindwtr Reminder** apre Mindwtr e salva un’attività nella Inbox. Dagli un titolo e, se vuoi, una scadenza. **Change Mindwtr Reminder Due Date** può impostare o togliere la data su una normale attività della Inbox. Se l’hai spostata in un progetto, cambia la data in Mindwtr. Entrambe le azioni richiedono il blocco app disattivato. Tieni Mindwtr aperto in primo piano quando chiedi a Siri di cambiare una data, così può trovare l’attività.
