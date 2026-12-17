# Cattura delle email

Trasforma le email in attività nella Inbox. Tre strade: la cattura integrata da una cartella IMAP sul computer, il menu Condividi del telefono con qualsiasi servizio di posta, e la Cloud API per le installazioni self-hosted.

Vedi anche: [Cloud API](/it/developers/cloud-api), [Installazione con Docker](/it/power-users/docker-deployment)

## Integrata: controllare una cartella di posta dall’app per computer

Indica a Mindwtr per computer una cartella della tua casella di posta, sposta o inoltra lì la posta da qualsiasi client, e ogni messaggio diventa un’attività nella Inbox. La tua posta non passa mai da un server di terzi: l’app per computer parla IMAP direttamente con il tuo servizio di posta.

Configurazione, in **Impostazioni → Integrazioni → Cattura email**:

1. Inserisci il server IMAP (per esempio `imap.gmail.com`), il nome utente e una **password per le app**. Le normali password dell’account di solito non funzionano; la password viene conservata nel portachiavi del sistema
2. Tieni la cartella predefinita `Mindwtr` o scegline una tua; se non esiste, viene creata nella tua casella
3. Attiva l’interruttore e salva. Al salvataggio la connessione viene verificata e ogni problema viene segnalato subito
4. Nel tuo client di posta o nella webmail, aggiungi una regola (o trascina a mano) che sposti in quella cartella la posta da catturare

Mentre l’app per computer è aperta, controlla la cartella a intervalli di pochi minuti. L’oggetto diventa il titolo dell’attività; mittente e testo del messaggio diventano la descrizione. La cattura è in sola lettura: Mindwtr non modifica, non sposta e non elimina mai la tua posta, e ricorda che cosa ha già importato, così niente compare due volte. Archivia o svuota la cartella quando vuoi.

La casella fa da coda: la posta messa nella cartella mentre il computer è spento resta lì ad aspettare, e alla prossima apertura Mindwtr la recupera. Se ti serve la cattura con il computer del tutto spento, usa le [ricette self-hosted](#forward-email-to-a-self-hosted-server) qui sotto.

Note sui servizi di posta:

- **Gmail**: attiva la verifica in due passaggi, poi crea una [password per le app](https://myaccount.google.com/apppasswords); server `imap.gmail.com`
- **iCloud Mail**: crea una [password specifica per le app](https://support.apple.com/102654); server `imap.mail.me.com`
- **Fastmail e server IMAP standard**: crea una password per le app; usa l’host IMAP del tuo servizio
- **Outlook.com e Microsoft 365**: Microsoft ha disattivato l’accesso IMAP con password, quindi usa invece la [ricetta con Power Automate](#outlook-and-microsoft-365-power-automate)

## Prototipo Gmail: versioni di prova per computer e dispositivi mobili

La cattura da Gmail è disponibile solo nelle versioni di prova configurate dallo sviluppatore, per account di prova designati. Nelle versioni pubblicate non è attiva in generale. La verifica di produzione di Google e la revisione dei flussi di dati ricavati dalle email sono ancora in corso; segui [#1326](https://github.com/dongdongbh/Mindwtr/issues/1326) per gli aggiornamenti.

Sul computer apri **Impostazioni → Integrazioni → Gmail**. Nell’app per Android o iOS apri **Impostazioni → GTD → Predefiniti di cattura → Gmail**. Collegati con la schermata di autorizzazione di Google, controlla l’account collegato e scegli un’etichetta Gmail esistente. Se serve, crea prima l’etichetta in Gmail. Collegarsi o scegliere un’etichetta non importa nulla: scegli **Avvia cattura / salva etichetta** per confermare. **Controlla ora** chiede un controllo subito.

Sul computer i controlli avvengono mentre Mindwtr è aperto. Sui dispositivi mobili avvengono quando apri Mindwtr o ci torni, e periodicamente mentre resta in primo piano; si fermano quando l’app passa in background o si chiude. La posta etichettata aspetta il controllo successivo. Le versioni FOSS per Android non includono l’autorizzazione di Google per questa funzione.

Google concede l’accesso in sola lettura a **tutta la casella** tramite `gmail.readonly`; l’etichetta scelta filtra che cosa importa Mindwtr. Mindwtr non invia, non cambia, non sposta e non elimina email, non cambia le etichette e non importa i file allegati. L’oggetto diventa il titolo dell’attività; mittente e testo del messaggio, entro un limite di lunghezza, diventano la descrizione.

L’autorizzazione resta nel codice nativo della piattaforma. Sul computer e su iOS le credenziali stanno nell’archivio sicuro del sistema operativo; Android usa il servizio di autorizzazione Google del dispositivo e conserva in locale l’account scelto. I token restano fuori da JavaScript, dai dati delle attività, dalla sincronizzazione e dai normali backup ed esportazioni. Un database separato, solo su quel dispositivo, registra le ricevute dei messaggi, legate all’account, solo dopo che i dati dell’attività sono stati salvati. Queste ricevute non si sincronizzano.

Il testo delle email importate è un normale dato delle attività. Segue la sincronizzazione, i backup, le esportazioni e l’eventuale configurazione IA che hai già, con il consenso che hai dato. Disconnettere non cancella le copie già conservate presso quei servizi. La revisione di Google su questi percorsi successivi resta una condizione per la disponibilità generale.

Ricollegare la stessa casella o cambiare etichetta mantiene la prevenzione dei doppioni, le modifiche alle attività e le eliminazioni registrate. Disconnettere mantiene le attività importate e lo storico delle ricevute. Se azzeri il profilo del dispositivo e cancelli anche le attività e i loro registri di eliminazione, la vecchia posta etichettata può essere importata di nuovo: prima togli l’etichetta. In questo prototipo, un indirizzo di casella rinominato conta come un account diverso.

Disconnettere ferma la cattura e rimuove il collegamento locale prima di tentare la revoca dell’accesso presso Google. Un salvataggio già in corso può terminare. Elimina a parte le attività indesiderate, le copie remote, i backup e le esportazioni. Se Google non riesce a confermare la revoca, rimuovi Mindwtr dalle autorizzazioni del tuo account Google. La revoca può richiedere di ricollegarsi su un altro dispositivo; ricollegati e conferma un’etichetta per riprendere.

## Condividere un’email dal telefono

Funziona già su Android e iOS con qualsiasi app di posta che può condividere testo (Outlook, Gmail, Apple Mail e altre):

1. Apri l’email
2. Tocca **Condividi** e scegli **Mindwtr**
3. Si apre la schermata di cattura con il contenuto condiviso; salvalo nella Inbox

È la strada più rapida quando gestisci la posta dal telefono. Vedi [App per dispositivi mobili](/it/use/mobile#share-sheet) per i dettagli.

## Inoltrare le email a un server self-hosted {#forward-email-to-a-self-hosted-server}

Se usi il [server cloud self-hosted](/it/power-users/docker-deployment), qualsiasi automazione che può inviare una richiesta HTTP può creare attività tramite [`POST /v1/tasks`](/it/developers/cloud-api). L’endpoint accetta un semplice `title`, oppure un `input` di cattura rapida con la stessa sintassi della barra di cattura rapida dell’app.

```bash
curl -X POST https://your-server.example/v1/tasks \
  -H "Authorization: Bearer $MINDWTR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Reply to Dana about the contract", "props": {"description": "From: dana@example.com"}}'
```

Queste ricette trasportano solo testo: l’oggetto diventa il `title`, il mittente o un estratto va in `props.description`. Per catturare un allegato come un PDF, usa invece il menu Condividi del telefono.

Indirizza l’automazione al tuo server cloud, non a una macchina personale. Il server è la fonte di sincronizzazione sempre accesa, quindi la cattura continua a funzionare mentre il computer e il telefono sono spenti; i dispositivi ricevono l’attività alla sincronizzazione successiva.

### Outlook e Microsoft 365: Power Automate {#outlook-and-microsoft-365-power-automate}

Gli account Microsoft funzionano meglio con Power Automate, perché Microsoft non permette più l’accesso IMAP con password:

1. Crea un flusso con il trigger **When a new email arrives**, filtrato su un contrassegno, una categoria o una cartella apposita
2. Aggiungi un’azione **HTTP**: metodo `POST`, l’URL `/v1/tasks` del tuo server, un’intestazione `Authorization: Bearer <token>` e un corpo JSON che associ l’oggetto dell’email a `title` e il mittente o un estratto a `props.description`
3. Contrassegna un’email (o mettila nella cartella) e comparirà nella tua Inbox di Mindwtr alla sincronizzazione successiva

Il flusso gira nel cloud di Microsoft, quindi la cattura funziona anche con il computer spento. Dalla tua casella escono solo i campi che associ.

### Un indirizzo dedicato alla cattura: Cloudflare Email Workers

Se il tuo dominio usa [Cloudflare Email Routing](https://developers.cloudflare.com/email-routing/), puoi creare un indirizzo come `todo@your-domain.example` e indirizzarlo a un Email Worker che invia direttamente al tuo server:

```js
export default {
  async email(message, env) {
    const response = await fetch("https://your-server.example/v1/tasks", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.MINDWTR_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: message.headers.get("subject") || "Captured email",
        props: { description: `From: ${message.from}` },
      }),
    });
    if (!response.ok) {
      throw new Error(`Mindwtr returned ${response.status}`);
    }
  },
};
```

Conserva il token come secret del Worker (`wrangler secret put MINDWTR_TOKEN`), mai nello script. Lanciare un errore quando la risposta fallisce rende visibile il mancato recapito, così il server mittente può riprovare, invece di far sparire la posta. Per includere il testo del messaggio nella descrizione, analizza il MIME grezzo con una libreria come [postal-mime](https://github.com/postalsys/postal-mime); la versione qui sopra, che usa solo l’oggetto, non ha bisogno di analisi.

Tutto ciò che inoltri a quell’indirizzo diventa un’attività nella Inbox. Tieni l’indirizzo riservato, o aggiungi nel worker un elenco di mittenti ammessi, perché chiunque lo scopra può creare attività.

### Gmail e tutto il resto: n8n, Zapier, script, regole

Lo stesso schema funziona con qualsiasi strumento di automazione che può leggere la tua casella (o ricevere posta direttamente) e fare una richiesta HTTP:

- **n8n / Node-RED**: un nodo trigger IMAP o Gmail collegato a un nodo di richiesta HTTP
- **Zapier**: un indirizzo in arrivo *Email by Zapier* (o un trigger Gmail) collegato a un passaggio POST *Webhooks by Zapier*
- **Uno script su una qualsiasi macchina sempre accesa**: controlla periodicamente una cartella della casella e invia ogni nuovo messaggio
- **Sieve/procmail sul tuo server di posta**: passa la posta corrispondente a un piccolo script

Tieni segreto il token: chiunque lo possieda può leggere e scrivere le attività in quel namespace.

## Perché non c’è un indirizzo di inoltro

Di proposito non esiste un indirizzo di inoltro ospitato da Mindwtr: un relay ospitato vorrebbe dire far passare la tua posta privata dall’infrastruttura del progetto, il che non si concilia con un’app che tiene i dati in locale. Il controllo integrato della cartella tiene la tua posta tra il tuo server di posta e il tuo dispositivo.
