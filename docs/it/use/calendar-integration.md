# Integrazione con il calendario (impegni fissi e flessibili)

Mindwtr si integra con i calendari in due direzioni: legge i calendari esterni nella pianificazione e invia le attività di Mindwtr a un calendario del dispositivo scrivibile, dove la piattaforma ne mette a disposizione uno.

- **Dispositivi mobili (iOS/Android):** calendari del dispositivo già resi disponibili dal sistema, URL di abbonamento ICS e invio in una sola direzione da Mindwtr al calendario del dispositivo
- **Computer (macOS):** Calendario di Apple tramite EventKit, in lettura e per l’invio delle attività in una sola direzione, più URL di abbonamento ICS
- **Computer (Linux):** calendari resi disponibili da Evolution Data Server, in lettura e per l’invio delle attività in una sola direzione, più URL di abbonamento ICS
- **Computer (Windows) e web:** URL di abbonamento ICS

## Concetti

- **Impegni fissi**: riunioni o lezioni dai calendari esterni.
- **Impegni flessibili**: attività di Mindwtr pianificate con `startTime` e `timeEstimate`.
- Il calendario è uno **spazio di pianificazione** per sistemare le attività esistenti e creare attività pianificate quando il calendario è il posto più rapido per farlo.

## Significato secondo GTD

- **`dueDate`** = scadenza (impegni fissi).
- **`startTime`** = scadenzario o inizio pianificato (impegni flessibili).
- **`timeEstimate`** = durata suggerita quando pianifichi.

## Viste

- **Vista Giorno**: griglia oraria con attività pianificate, scadenze ed eventi esterni.
- **Vista Settimana**: griglia per scorrere un periodo di pianificazione di più giorni; mostra sette giorni per impostazione predefinita su computer e cinque su dispositivo mobile.
- **Vista Mese**: panoramica con segni per scadenze, attività pianificate ed eventi.
- **Vista Programma**: elenco scorrevole con scadenze, attività pianificate ed eventi esterni in arrivo. **Mostra più giorni**, alla fine dell’elenco, carica il gruppo di giorni successivo.

La vista Settimana può mostrare da due a sette giorni. Cambia il numero con il comando che compare nell’intestazione su computer, oppure scorrendo in alto e in basso sulla linea del tempo su dispositivo mobile. Meno giorni danno a ogni colonna più larghezza: aiuta quando i titoli sono lunghi o quando trascini le attività su orari precisi. Su computer le viste più corte formano un intervallo continuo: Precedente e Successivo avanzano del numero di giorni visibili, così ogni giorno resta raggiungibile. Su dispositivo mobile resta disponibile tutta la settimana e la finestra più stretta scorre lungo di essa. Il numero di giorni è una scelta di layout di ogni dispositivo e non si sincronizza.

### Guardare indietro il lavoro completato

Per impostazione predefinita il calendario mostra il lavoro che hai ancora davanti. L’interruttore **Completate** nell’intestazione del calendario mostra anche le attività completate e archiviate, collocate nel giorno in cui sono state completate e non sulle date di inizio o di scadenza che hanno ancora. Sono disegnate attenuate e barrate, così non sembrano mai lavoro da fare, e non si possono trascinare su un altro giorno: un completamento è il ricordo di ciò che è successo, non un piano. L’interruttore **Inizi** accanto decide se le attività compaiono nelle loro date di inizio: disattivalo per leggere il calendario solo come scadenze.

Le attività archiviate prima che Mindwtr registrasse l’ora di completamento usano la data dell’ultima modifica, la stessa che mostra per loro la lista dell’Archivio.

L’interruttore è una scelta di visualizzazione di ogni dispositivo, non si sincronizza e non cambia mai un [feed di abbonamento al calendario](/it/data-sync/self-hosted-cloud) pubblicato: quel feed contiene sempre solo il lavoro da fare.

Su computer lo stato attuale del calendario si riflette nell’URL:

- `calendarView`: `day`, `week`, `month` o `schedule`
- `calendarDate`: la data selezionata, quando è selezionato un giorno
- `calendarMonth`: il mese visibile del calendario

Così puoi salvare tra i preferiti o condividere un preciso periodo di pianificazione, per esempio la vista Settimana dello sprint attuale o la vista Programma dei prossimi due mesi.

## Attività ricorrenti di Mindwtr

Le attività ricorrenti di Mindwtr vengono generate come singole istanze, non come una serie di calendario espansa:

- Il calendario mostra l’istanza attiva dell’attività quando ha una scadenza o un orario di inizio pianificato.
- Per impostazione predefinita Mindwtr non crea in anticipo nel calendario le occorrenze future. La vera istanza successiva viene creata solo quando completi l’attività ricorrente attuale.
- Se su un’attività ricorrente è attivo **Mostra occorrenze future nel calendario**, il Calendario mostra anteprime, solo per pianificare, di ogni occorrenza nel periodo visibile. Quelle anteprime non sono vere attività, e l’invio al calendario da dispositivi mobili e macOS scrive comunque solo l’occorrenza successiva come normale evento singolo, non come evento ricorrente nativo.
- **Rigida** mantiene il ritmo del calendario fisso. Un’attività mensile in scadenza il giorno 1 resta legata a quel ciclo previsto, ma Mindwtr crea comunque una sola istanza successiva per ogni completamento invece di riempire tutti i mesi futuri.
- **Ripeti dopo il completamento** calcola l’istanza successiva da quando finisci quella attuale. Per esempio, una semplice abitudine mensile completata il 15 viene pianificata la volta dopo a partire dal 15.
- L’invio al calendario da dispositivi mobili e macOS riproduce queste singole istanze. Non esporta le regole di ricorrenza di Mindwtr come eventi ricorrenti nativi del calendario.

## Come pianificare

Su computer:

1. Scegli una data o apri una fascia oraria.
2. Scegli **Nuova attività** per creare un’attività pianificata, oppure **Attività esistente** per pianificare un’attività non ancora pianificata.
3. Imposta l’ora di inizio e di fine. Mindwtr controlla la fascia oraria rispetto alle attività pianificate e agli eventi esterni attivi.
4. Salva l’attività, oppure sistema gli orari in seguito dall’editor dell’attività, dalla vista Giorno o dall’elenco del giorno selezionato.

Nei layout larghi su computer, **Pianifica i prossimi passi** elenca i prossimi passi non pianificati per il giorno selezionato, compresi quelli in scadenza ma senza orario. Usalo per mettere un prossimo passo nel calendario senza aprire la ricerca. Le scadenze restano termini da rispettare; pianificare aggiunge uno `startTime`.

Il pannello di pianificazione si può comprimere quando vuoi che la griglia del calendario occupi tutta la larghezza. Espandilo di nuovo quando vuoi vedere il lavoro disponibile per la data selezionata.

Su dispositivo mobile:

1. Apri **Calendario -> Pianifica attività** dalla vista Giorno.
2. Scegli un’attività esistente.
3. Mindwtr trova la prima fascia libera di quel giorno, evitando gli eventi esterni attivi e le attività pianificate.

Usa il pannello di pianificazione su dispositivo mobile allo stesso modo: serve a scegliere il lavoro non pianificato mentre stai già guardando la giornata, e poi a dargli un orario di inizio preciso.

Mindwtr usa `timeEstimate` come durata predefinita, quando c’è. In caso di sovrapposizione, scegli un altro orario o accorcia la durata.

## Calendari esterni

### Che cosa è supportato

Supportato oggi:

| Piattaforma | Funzione di calendario supportata | Note |
| --- | --- | --- |
| Dispositivi mobili iOS/Android | Invio delle attività di Mindwtr a un calendario del dispositivo | Su Android è verificato con Google Calendar. Su iOS usa i calendari già disponibili nel Calendario di Apple / EventKit. |
| Dispositivi mobili iOS/Android | Lettura dei calendari del dispositivo | Legge i calendari già presenti nel database dei calendari del dispositivo, dopo che hai concesso il permesso. |
| Dispositivi mobili iOS/Android | URL di abbonamento ICS diretti | L’URL deve restituire dati iCalendar grezzi. |
| macOS | Lettura degli account del Calendario di Apple | Legge gli eventi tramite EventKit di macOS dopo che hai concesso il permesso. Comprende i calendari sincronizzati nel Calendario di Apple, come iCloud, Google ed Exchange. |
| macOS | Invio delle attività di Mindwtr al Calendario di Apple | Scrive le attività di Mindwtr pianificate o con scadenza in un calendario di Apple scrivibile scelto, tramite EventKit. |
| Linux | Lettura degli account di calendario del sistema | Legge i calendari attivi resi disponibili da Evolution Data Server, compresi gli account configurati in Evolution o in GNOME Online Accounts. |
| Linux | Invio delle attività di Mindwtr a un calendario del sistema | Scrive le attività di Mindwtr pianificate o con scadenza in un calendario scrivibile di Evolution Data Server scelto. |
| Computer e web | URL di abbonamento ICS diretti | L’URL deve restituire dati iCalendar grezzi. |

Non supportato oggi:

- Gli account di calendario nativi di Windows.
- Accesso con un account CalDAV, ricerca dei server o ricerca degli account specifica di DAVx5.
- OAuth dei fornitori di calendari dentro Mindwtr, per esempio l’accesso a Google, Microsoft o Nextcloud da Mindwtr.
- URL privati o con autenticazione che restituiscono `HTTP 401`, a meno che il segreto non sia già incluso nell’URL dal fornitore del calendario.
- URL di pagine web di calendari, comprese le pagine di condivisione pubbliche che mostrano HTML invece dei dati `.ics` grezzi.
- Modifica degli eventi dei calendari esterni da Mindwtr.
- Sincronizzazione degli eventi dei calendari esterni tramite la sincronizzazione di Mindwtr. Gli eventi esterni vengono scaricati e conservati in locale.
- Sincronizzazione bidirezionale tra attività e calendario. Gli eventi inviati al calendario sono generati dalle attività di Mindwtr.
- Esportazione delle regole delle attività ricorrenti come eventi ricorrenti nativi del calendario.

### Visibilità

La visibilità dei calendari esterni è una preferenza di visualizzazione locale:

- Gli abbonamenti ai calendari esterni sincronizzati con le impostazioni seguono le tue impostazioni di sincronizzazione.
- Lo stato mostra/nascondi di ogni calendario nella vista Calendario è salvato sul dispositivo attuale.
- I calendari nascosti restano disponibili nelle Impostazioni; su quel dispositivo sono solo esclusi dallo spazio di pianificazione visibile e dal controllo delle fasce libere.

Usa **Mostra negli ambiti** nelle impostazioni dei calendari esterni per scegliere uno o più ambiti per un calendario; il valore predefinito è **Tutti gli ambiti**. Il filtro generale per ambito limita poi gli eventi che compaiono nel Calendario. Non disattiva i calendari, non elimina abbonamenti, non cambia l’esportazione delle attività e non influisce sul controllo delle fasce libere e delle sovrapposizioni: un evento nascosto dal filtro per ambito occupa comunque quell’orario.

Le scelte di ambito per gli abbonamenti ICS si sincronizzano con le impostazioni dei calendari esterni, quando quel gruppo di impostazioni è attivo. Le scelte di ambito per i calendari del dispositivo restano su quel dispositivo. I calendari per categoria ricavati da un feed ICS ereditano la scelta del feed. Gli ambiti eliminati vengono ignorati; se non resta nessuno degli ambiti scelti per un calendario, torna a comparire in **Tutti gli ambiti**.

Un feed `.ics` a cui sei abbonato spesso contiene più calendari logici, distinti dal campo `CATEGORIES` di ogni evento. Mindwtr divide questi feed da solo: ogni categoria diventa un calendario a sé nella vista Calendario, con il suo colore e il suo interruttore mostra/nascondi. Un evento che elenca più categorie appartiene alla prima. I feed che usano `CATEGORIES` come etichette libere restano come sono: oltre otto categorie diverse il feed resta un unico calendario. In entrambi i casi il feed occupa una sola riga nelle Impostazioni, perché lì si trovano il suo URL e il pulsante per rimuoverlo.

### Colori dei calendari

I feed che dichiarano i propri colori li mantengono: Mindwtr legge la proprietà standard `COLOR`, il colore dei calendari Apple e i colori per categoria come quelli di Fossify, così un calendario a cui sei abbonato appare come nell’app da cui proviene. Un colore che scegli tu in Mindwtr ha sempre la precedenza su quello del feed, e i calendari senza indicazioni ricevono un colore assegnato in automatico, sempre lo stesso. Per tornare al colore del feed dopo averne scelto uno, scegli il campione **Auto** nella scelta del colore dell’abbonamento.

### Dispositivi mobili: inviare le attività di Mindwtr al calendario

Su iOS e Android, Mindwtr può inviare le attività pianificate e quelle con scadenza a un calendario del dispositivo che scegli:

- Le attività con uno `startTime` con orario diventano eventi con orario. `timeEstimate` viene usato come durata dell’evento, quando c’è.
- Le attività con uno `startTime` con la sola data, o con la sola `dueDate`, diventano eventi di tutto il giorno.
- Le attività completate, archiviate, di riferimento o eliminate vengono tolte dal calendario.
- Su dispositivo mobile Mindwtr conserva i titoli delle attività sia nei calendari dedicati sia in quelli condivisi.
- Le descrizioni delle attività diventano note dell’evento, e i luoghi delle attività diventano luoghi dell’evento.
- Se scegli un calendario dedicato chiamato `Mindwtr`, l’app del calendario può mostrare gli elementi di Mindwtr con il colore di quel calendario.

Configurazione:

1. Apri **Menù → Impostazioni → Avanzate → Calendario**
2. Attiva **Invia attività al calendario**
3. Concedi il permesso per il calendario
4. Espandi **Destinazione della sincronizzazione**
5. Scegli dove Mindwtr deve scrivere gli eventi

Destinazioni possibili:

- **Calendario dedicato dell’account**: la scelta migliore per Google Calendar su Android o per iCloud / Calendario di Apple su iOS. Crea un calendario chiamato `Mindwtr` in quell’account, poi scegli la destinazione dedicata.
- **Calendario condiviso dell’account**: scrive in un calendario esistente dell’account e conserva i titoli delle attività.
- **Calendario locale dedicato**: resta sul dispositivo attuale. Alcune app di calendario per Android nascondono i calendari locali, e le destinazioni locali non compaiono su calendar.google.com né in altre app web dei calendari degli account.
- **Calendario locale condiviso**: scrive solo in un calendario locale del dispositivo.

#### Android: configurazione di Google Calendar

Per usare su Android un calendario `Mindwtr` separato e collegato a Google:

1. Apri Google Calendar sul web.
2. Crea un nuovo calendario chiamato `Mindwtr` nello stesso account Google che usi su Android.
3. Su Android apri Google Calendar e aggiorna l’account. Controlla che la sincronizzazione del calendario sia attiva nelle impostazioni dell’account Android.
4. Nell’app Google Calendar per Android attiva **Condividi i dati di Google Calendar con altre app**, così Android rende disponibili a Mindwtr i calendari Google.
5. Torna in Mindwtr in **Menù → Impostazioni → Avanzate → Calendario**, tocca **Aggiorna calendari** e scegli la destinazione `Mindwtr` che mostra il tuo account Google.

Se il calendario `Mindwtr` collegato a Google non compare ancora in Mindwtr, Android non lo ha ancora reso disponibile tramite il fornitore di calendari del sistema. Aggiorna Google Calendar, controlla la sincronizzazione dell’account Android, attiva **Condividi i dati di Google Calendar con altre app** in Google Calendar, poi tocca **Aggiorna calendari** in Mindwtr.

#### iOS: configurazione del Calendario di Apple

Per usare una destinazione separata del Calendario di Apple su iPhone o iPad:

1. Apri il Calendario di Apple.
2. Crea un nuovo calendario chiamato `Mindwtr`. Usa iCloud se vuoi che gli eventi compaiano sugli altri dispositivi Apple, oppure un calendario locale se deve restare sul dispositivo.
3. Se usi iCloud, controlla che la sincronizzazione del calendario sia attiva in **Impostazioni -> Account Apple -> iCloud -> Calendario** di iOS.
4. Apri Mindwtr in **Menù → Impostazioni → Avanzate → Calendario**.
5. Attiva **Invia attività al calendario** e concedi il permesso per il calendario.
6. Espandi **Destinazione della sincronizzazione**, tocca **Aggiorna calendari** e scegli la destinazione `Mindwtr` del Calendario di Apple.
7. Nel Calendario di Apple apri l’elenco dei calendari e controlla che il calendario `Mindwtr` scelto sia visibile.

Se il calendario `Mindwtr` non compare nell’elenco delle destinazioni, controlla prima che sia visibile nel Calendario di Apple, poi torna in Mindwtr e tocca **Aggiorna calendari**.

### Dispositivi mobili: leggere i calendari del dispositivo

Su dispositivo mobile Mindwtr può leggere i calendari dal database dei calendari del dispositivo:

- **Android:** tramite il fornitore di calendari di Android. Se un’app di sincronizzazione non rende disponibili i calendari tramite quel fornitore, Mindwtr non può vederli.
- **iOS:** tramite i calendari di sistema basati su EventKit, come iCloud, Google, Exchange e Outlook, una volta attivati nelle Impostazioni di iOS.

Configurazione:

1. Apri **Menù → Impostazioni → Avanzate → Calendario**
2. Attiva **Calendari del dispositivo**
3. Concedi il permesso per il calendario
4. Espandi **Calendari del dispositivo**
5. Scegli quali calendari del dispositivo mostrare

Mindwtr resta in sola lettura e non esegue l’OAuth dei fornitori per le fonti di calendario.

Mindwtr nasconde dall’elenco di lettura i propri calendari `Mindwtr` usati per l’invio. Riconosce anche i propri eventi esportati nei calendari condivisi, così non compaiono di nuovo accanto alle attività originali. Gli altri eventi di quei calendari restano visibili.

### macOS: integrazione con il Calendario di Apple

Su macOS, Mindwtr può leggere gli eventi del Calendario di Apple e inviare le attività di Mindwtr pianificate o con scadenza tramite EventKit:

1. Apri **Impostazioni → Integrazioni → Calendario**
2. Chiedi l’accesso al Calendario di Apple
3. Consenti Mindwtr in **Impostazioni di Sistema -> Privacy e sicurezza -> Calendari** di macOS
4. Attiva **Invia attività al calendario** se vuoi che le attività di Mindwtr vengano scritte nel Calendario di Apple
5. Scegli un calendario `Mindwtr` dedicato o un’altra destinazione scrivibile

Funziona solo con i calendari già visibili nel Calendario di Apple.

### Linux: integrazione con GNOME / Evolution Data Server

Su Linux, Mindwtr può leggere i calendari attivi di Evolution Data Server e inviare le attività pianificate o con scadenza ai calendari scrivibili. Comprende gli account già configurati in Evolution o in GNOME Online Accounts, quando sono resi disponibili tramite Evolution Data Server.

1. Configura l’account del calendario in Evolution o in GNOME Online Accounts e controlla che compaia in Evolution.
2. Controlla che `evolution-data-server` sia installato e in esecuzione.
3. In Mindwtr apri **Impostazioni → Integrazioni → Calendario**.
4. Attiva **Invia attività al calendario** se vuoi che le attività di Mindwtr vengano scritte nel calendario di sistema.
5. Espandi **Destinazione della sincronizzazione**, aggiorna i calendari e scegli un calendario `Mindwtr` dedicato o un’altra destinazione scrivibile.

Linux non mostra una finestra separata per il permesso del calendario. I feed in abbonamento (webcal, meteo, contatti e compleanni) vengono letti in Mindwtr ma non sono mai proposti come destinazioni di invio. Un calendario che puoi leggere ma non scrivere, come un calendario CalDAV condiviso con te, può comunque comparire nell’elenco delle destinazioni, e Mindwtr segnala un errore quando prova a scriverci. La versione Flathub supporta questa integrazione. Snap resta non supportato.

### Invio al calendario da più dispositivi

Ogni dispositivo con **Invia attività al calendario** attivo aggiunge una propria copia di ogni evento inviato. I dispositivi non conoscono gli eventi degli altri. Se i tuoi calendari si sincronizzano tra i dispositivi, per esempio tramite iCloud o un account Google, attiva l’invio su un solo dispositivo. Altrimenti ogni attività compare più volte nel calendario.

### Computer / web: URL ICS

1. Apri **Impostazioni → Integrazioni → Calendario**
2. Aggiungi il tuo **URL ICS**
3. Aggiorna per scaricare gli eventi

Gli eventi sono conservati sul dispositivo e non si sincronizzano tramite la sincronizzazione di Mindwtr.

### Requisiti degli URL ICS

Mindwtr si aspetta che l’URL restituisca testo iCalendar grezzo. Un feed funzionante di solito:

- inizia con `BEGIN:VCALENDAR`
- ha un URL che finisce con `.ics`, oppure è un link esplicito di abbonamento o esportazione del fornitore del calendario
- si può scaricare senza una pagina di accesso interattiva o intestazioni aggiuntive

Esempi comuni:

- Google Calendar: usa l’**Indirizzo segreto in formato iCal** privato.
- Nextcloud Calendar: usa il link `.ics` di abbonamento o esportazione del calendario, non l’URL della pagina pubblica del calendario.

Se Mindwtr mostra `HTTP 401`, il server chiede un’autenticazione. Le richieste di nome utente e password, l’accesso CalDAV e le intestazioni con token non sono supportati per gli URL dei calendari. Usa invece l’URL segreto di abbonamento iCalendar del fornitore.

Se un URL apre una normale pagina web nel browser, probabilmente non è il feed ICS. Copia da quella pagina l’URL di abbonamento o di esportazione.

### Calendari privati (Google Calendar)

**Non** serve rendere pubblico il calendario. Usa invece l’«Indirizzo segreto» privato:

1. Apri Google Calendar sul web → **Impostazioni**.
2. Scegli il calendario nella barra laterale a sinistra.
3. In **Integra calendario**, copia l’**Indirizzo segreto in formato iCal**.
4. Incolla quell’URL in Mindwtr.

Quel link funziona come una password: solo le app che hanno il link vedono gli eventi, mentre il calendario resta privato.

## Note

- Il Calendario su computer e dispositivi mobili può creare un’attività di Mindwtr separata a partire da un evento esterno. Mindwtr copia titolo, data e ora, luogo, descrizione e nome del calendario dell’evento, quando ci sono.
- I calendari esterni sono in **sola lettura** dentro Mindwtr. Creare un’attività da un evento non modifica l’evento originale.
- Gli eventi ricorrenti ICS supportano `FREQ=DAILY`, `WEEKLY`, `MONTHLY` e `YEARLY`, compresi `INTERVAL`, `COUNT`, `UNTIL`, `BYDAY`, `BYMONTH` e `BYMONTHDAY`, per gli schemi che Mindwtr può espandere nel periodo visibile.
- Gli eventi annuali di tutto il giorno e le regole annuali come `FREQ=YEARLY;COUNT=...` o `FREQ=YEARLY;BYMONTH=1;BYDAY=3MO` vengono espansi nella finestra visibile del calendario.
- Sono supportate le esclusioni `EXDATE` e le modifiche `RECURRENCE-ID`, comprese le istanze spostate. Le date aggiuntive indicate con `RDATE` non vengono espanse.
- Gli eventi ricorrenti con `RRULE:...;COUNT=...` si fermano dopo il numero originale. Se in passato vedevi eventi ricorrenti molto vecchi, importa di nuovo dopo l’aggiornamento alla v0.4.9 o successiva.

## Riferimento al calendario in un progetto

In un progetto scegli **Collega evento del calendario** per indicare un evento ICS esistente come suo prossimo impegno pianificato. La scelta mostra gli eventi in arrivo nei prossimi 90 giorni. Il collegamento non crea né un’attività né un altro evento; il calendario resta il proprietario. Puoi sostituire o togliere il riferimento.

Il collegamento segue l’identità di una riunione quando viene spostata, compresa un’istanza ricorrente ripianificata. Se il calendario non è disponibile, è disattivato o è fuori dal periodo caricato, il progetto conserva gli ultimi dettagli noti, indicati chiaramente come tali. La mancanza di dati non prova un annullamento. La revisione mostra l’impegno indicato come contesto noto per ultimo, senza presentarlo come un prossimo passo. Quando l’evento finisce, valuta tu com’è andato: il progetto resta aperto e nessuna attività viene sbloccata.

Su iPhone puoi scegliere anche un evento da un calendario Apple attivo, compresa un’occorrenza di un evento che si ripete. Su un altro iPhone, attiva lo stesso calendario per risolvere il collegamento. Se Mindwtr non riesce a individuare una sola corrispondenza, il progetto mostra il titolo e la data salvati.
