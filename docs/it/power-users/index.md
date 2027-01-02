# Integrazioni per utenti esperti

Mindwtr si collega agli strumenti che ha intorno senza rinunciare a tenere i dati in locale. Questa pagina raggruppa le integrazioni in base a ciò che vuoi ottenere. Per ognuna, quattro domande ti dicono quanta fiducia richiede:

- **Che cosa può leggere** dei tuoi dati
- **Che cosa può modificare**
- **Dove funziona**
- **Che cosa lascia il tuo dispositivo**

Ogni integrazione qui è facoltativa e resta spenta finché non la configuri. Le istruzioni complete sono in ogni pagina collegata.

## Catturare da qualsiasi punto

### Comandi Rapidi di Apple

Manda attività nella Inbox da Siri, dall’app Comandi Rapidi, dal tasto Azione o da un’automazione, e apri direttamente una lista GTD.

| Domanda | Risposta |
| --- | --- |
| Che cosa può leggere | Niente. Cattura soltanto attività e apre liste. |
| Che cosa può modificare | Aggiunge catture alla Inbox. Non può modificare, completare o eliminare attività. |
| Dove funziona | Sul tuo iPhone o iPad. |
| Che cosa lascia il tuo dispositivo | Niente. Le catture passano dal normale archivio e dalla sincronizzazione di Mindwtr; Swift non scrive mai le attività direttamente. |

[Guida ai Comandi Rapidi di Apple](/it/power-users/apple-shortcuts)

### Cattura via email

Indica all’app per computer una cartella di posta, e ogni messaggio che ci arriva diventa un’attività nella Inbox. Sul telefono, invece, condividi un’email con Mindwtr.

| Domanda | Risposta |
| --- | --- |
| Che cosa può leggere | L’unica cartella di posta che indichi. Il resto della casella non viene toccato. |
| Che cosa può modificare | Crea attività nella Inbox. Non modifica, sposta o elimina mai la tua posta. |
| Dove funziona | Sul tuo computer, che parla direttamente in IMAP con il tuo provider di posta. Nessun intermediario esterno. |
| Che cosa lascia il tuo dispositivo | Niente verso terzi. Le ricette self-hosted inviano solo i campi che scegli, al tuo server. |

[Guida alla cattura via email](/it/power-users/email-capture)

### Jira e altri sistemi di tracciamento del lavoro

Lascia che l’automazione di Jira mandi ogni nuovo elemento di lavoro nella tua Inbox, via email o direttamente al tuo server self-hosted. Nell’app non c’è un client Jira, e le catture vanno in una sola direzione.

| Domanda | Risposta |
| --- | --- |
| Che cosa può leggere | Niente. È Jira a inviare gli elementi di lavoro; Mindwtr non si collega mai a Jira. |
| Che cosa può modificare | Crea attività nella Inbox. Completare un’attività non tocca mai la issue di Jira. |
| Dove funziona | Dentro l’automazione di Jira, che alimenta la cattura via email o il tuo server. |
| Che cosa lascia il tuo dispositivo | Niente. Le tue credenziali di Jira restano in Jira; Mindwtr non salva token del sistema di tracciamento. |

[Guida alla cattura da Jira](/it/power-users/jira-capture)

## Collegare i tuoi strumenti personali

### Obsidian

Leggi le attività da un vault di Obsidian, tienile aggiornate quando i file cambiano e riapri la nota di origine in Obsidian.

| Domanda | Risposta |
| --- | --- |
| Che cosa può leggere | I file del vault nelle cartelle che consenti, su computer. |
| Che cosa può modificare | Spunta una casella o cambia uno stato TaskNotes, per i formati supportati. Non riscrive le tue note. |
| Dove funziona | Solo su computer. Non è un backend di sincronizzazione di Mindwtr. |
| Che cosa lascia il tuo dispositivo | Niente. Le tue note restano nel tuo vault. |

[Guida a Obsidian](/it/power-users/obsidian)

## Automatizzare e scrivere script sul tuo computer

### API locale

Un’API REST per script, scorciatoie e piccoli strumenti che devono leggere e scrivere le tue attività.

| Domanda | Risposta |
| --- | --- |
| Che cosa può leggere | Tutti i dati delle attività, più progetti, ambiti, sezioni e persone. |
| Che cosa può modificare | Creare, aggiornare, completare, archiviare, eliminare in modo logico e ripristinare attività. Creare, aggiornare, eliminare in modo logico e ripristinare progetti. Creare e aggiornare ambiti. Creare e rinominare sezioni. |
| Dove funziona | Dentro l’app per computer, legata a `127.0.0.1` e con un token bearer obbligatorio in ogni richiesta. |
| Che cosa lascia il tuo dispositivo | Niente. Le richieste restano su localhost. |

[Guida all’API locale](/it/power-users/local-api)

## Collegare un agente IA

### Server MCP

Permetti a un client IA come Claude, Codex o Gemini di raggiungere i tuoi dati di Mindwtr tramite il Model Context Protocol.

| Domanda | Risposta |
| --- | --- |
| Che cosa può leggere | Attività, progetti, sezioni, ambiti e persone. |
| Che cosa può modificare | Sola lettura per impostazione predefinita. Con `--write`, aggiungere, aggiornare, completare ed eliminare. |
| Dove funziona | Come sottoprocesso locale sul tuo file SQLite, oppure su un server Cloud che gestisci tu. |
| Che cosa lascia il tuo dispositivo | Solo ciò che riceve il client IA che colleghi. In modalità Cloud le modifiche vanno al tuo server tramite la sua API con validazione. |

[Guida al server MCP](/it/power-users/mcp)

## L’IA dentro l’app

### Assistente IA

Aiuto facoltativo, con la tua chiave, per chiarire le attività, dividerle in passi e rivedere gli elementi fermi.

| Domanda | Risposta |
| --- | --- |
| Che cosa può leggere | I dati delle attività che servono all’azione che avvii, e niente di più. |
| Che cosa può modificare | Solo ciò che rivedi e approvi. |
| Dove funziona | Tramite il provider che configuri, che può essere un endpoint locale come llama.cpp o Ollama. |
| Che cosa lascia il tuo dispositivo | Solo i dati necessari, inviati al provider che hai scelto. Se quel provider funziona in locale, non esce nulla. |

[Guida all’assistente IA](/it/power-users/ai-assistant)

## Gestirlo da te

Preferisci una configurazione accessibile dal browser o self-hosted? Queste pagine riguardano l’installazione più che una singola integrazione:

- [App web (PWA)](/it/power-users/web-app-pwa)
- [Installazione con Docker](/it/power-users/docker-deployment)
- [Cloud self-hosted](/it/data-sync/self-hosted-cloud)
