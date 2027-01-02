# Assistente IA (BYOK)

Mindwtr include un assistente IA facoltativo che ti aiuta a chiarire le attività, a dividerle in passi e a rivedere quelle ferme da tempo. È **disattivato in partenza** e segue il modello **bring-your-own-key (BYOK)**: usi una chiave API tua.

## Primi passi con IA e GTD

Scegli prima il flusso di lavoro:

- **Aiuto dentro Mindwtr:** usa l’assistente integrato per Chiarisci, Dividi in passi o Analisi della revisione. Configura un provider e una chiave API come spiegato sotto; MCP non serve.
- **Una conversazione sulle tue attività:** collega un client IA al [server MCP](./mcp). MCP è il ponte verso i tuoi dati e i tuoi strumenti, non un modello IA. Il client porta il suo modello e il suo account, separati dalle impostazioni IA di Mindwtr. Claude Desktop è una delle possibilità per conversare; non ti servono un IDE o un agente di programmazione. Segui la configurazione di Claude Desktop nella pagina MCP e ometti `--write` per partire in sola lettura.

Non esiste un modello migliore per ogni flusso GTD. Parti da un provider che usi già e di cui ti fidi, poi confronta i suoi suggerimenti su qualche attività normale prima di cambiare provider o di ospitare qualcosa in proprio.

### Prova un piccolo flusso

Con l’assistente integrato, prova **Chiarisci** su qualche voce della Inbox e modifica i suggerimenti prima di applicarli. In una conversazione MCP, tieni disattivato l’accesso in scrittura e prova uno di questi prompt:

> Leggi fino a cinque voci della mia Inbox. Per ciascuna fai una domanda per chiarirla e suggerisci un prossimo passo concreto. Non cambiare nulla.

> Rivedi le mie attività In attesa. Suggerisci quali potrebbero richiedere un sollecito e spiega perché. Non cambiare nulla.

Tratta il risultato come materiale da rivedere. Controlla tu nomi, date e impegni. Usa le scadenze solo per le scadenze vere: non lasciare che il modello trasformi ogni prossimo passo suggerito in un impegno con una data. Attiva la scrittura solo quando vuoi che il client applichi delle modifiche, e chiedigli di mostrarti prima le modifiche proposte.

### Serve un computer sempre acceso?

L’assistente integrato con un provider online non ha bisogno di un PC separato sempre acceso. Un server per modelli locali deve essere in esecuzione quando gli chiedi aiuto.

Con MCP in locale, il computer che ospita il collegamento deve essere acceso mentre lo usi. Il server MCP integrato nell’app per computer richiede anche che Mindwtr sia aperto. Il [collegamento locale di Claude Desktop](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop) è separato dai [suoi connettori remoti](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp): non rende il tuo server locale disponibile a Claude sul web o sul telefono.

Una macchina virtuale Proxmox è facoltativa. Se più avanti ti serve l’accesso tramite server, vedi la modalità Cloud self-hosted e la configurazione del container nella guida MCP. MCP in locale non rende privata l’elaborazione nel cloud: i dati delle attività restituiti a un client IA nel cloud possono comunque essere inviati al suo provider. Leggi la politica sui dati di quel provider prima di collegare attività riservate.

## Privacy

- **Dati in locale**: il database delle tue attività è salvato sul tuo dispositivo. Usare un provider IA facoltativo invia il contenuto delle attività necessario a quella richiesta al provider che hai scelto.
- **Su richiesta**: le richieste partono solo quando tocchi le azioni IA o attivi i suggerimenti di Copilot. Aprire le impostazioni IA con una chiave configurata chiede anche al provider l’elenco aggiornato dei modelli, perché la scelta del modello resti aggiornata; in quella richiesta non ci sono dati delle attività.
- **Che cosa può contenere una richiesta**: il titolo, le note e le date della tua attività, i titoli, lo stato, le date e gli ID di altre attività e progetti, i nomi di tutti i tuoi contesti e tag, e i nomi e gli ID degli ambiti. Ogni richiesta contiene solo la parte che le serve. Per esempio, Analisi della revisione invia fino a 16 attività e progetti che non cambiano da più di 14 giorni.

## Provider supportati

- **OpenAI**: solo l’API ufficiale di OpenAI.
- **Google Gemini**
- **Anthropic (Claude)**
- **Compatibile con OpenAI**: qualsiasi server che offre l’API Chat Completions di OpenAI, come llama.cpp, Ollama, LM Studio, OpenRouter, vLLM o GLM. È l’unico provider con un URL di base.

Lo configuri in **Impostazioni → Assistente IA** sul computer o in **Menù → Impostazioni → Avanzate → Assistente IA** sui dispositivi mobili:

- Attivare o disattivare l’IA
- Provider
- Modello
- **URL di base personalizzato compatibile con OpenAI** (compare solo con Compatibile con OpenAI)
- Chiave API (salvata solo in locale)
- Livello di ragionamento / budget di ragionamento (dipende dal provider)
- Interruttore facoltativo **«Abilita ragionamento»** per Claude/Gemini (aggiunge un ragionamento esteso)

F-Droid e le altre versioni FOSS offrono solo **Compatibile con OpenAI**.

L’assistente IA e Copilot usano la lingua dell’app per i testi che generano; se quella lingua non è supportata, usano l’inglese. Non c’è un’impostazione separata per la lingua dell’IA; i nomi dei contesti e dei tag esistenti restano invariati. La trascrizione vocale continua a usare la sua impostazione separata **Lingua audio**.

## Server compatibili con OpenAI (locali o online)

Scegli il provider **Compatibile con OpenAI** per usare un tuo URL di base. Un URL di base è l’indirizzo web di un server. Un server compatibile con OpenAI è qualsiasi servizio che offre l’API Chat Completions di OpenAI: sia server locali sia alcuni provider online.

Usa questa configurazione per:

- **Server locali**: llama.cpp, Ollama, LM Studio, LocalAI, vLLM e simili.
- **Provider online compatibili con OpenAI**: per esempio OpenRouter, xAI (Grok), GLM o altri fornitori che offrono un endpoint compatibile con OpenAI.
- **OpenAI ufficiale**: scegli invece il provider **OpenAI**. Non ha il campo dell’URL di base.

1. Se serve, avvia un endpoint compatibile con OpenAI o procurati l’accesso.
2. In **Impostazioni → Assistente IA** sul computer o in **Menù → Impostazioni → Avanzate → Assistente IA** sui dispositivi mobili:
   - Imposta **Provider** su **Compatibile con OpenAI**
   - Imposta **Modello** sul nome del modello offerto da quel servizio
   - Imposta **URL di base personalizzato compatibile con OpenAI** sull’URL di base del servizio
   - Inserisci una **Chiave API** se il servizio richiede l’autenticazione bearer
3. Lascia vuota la **Chiave API** solo se il tuo endpoint accetta richieste senza autenticazione.

Mindwtr aggiunge da solo `/chat/completions`, quindi usa l’URL di base del provider e non il percorso completo di chat-completions, a meno che il tuo servizio non richieda il percorso completo.

URL di base comuni:

- **llama.cpp**: `http://localhost:8080/v1`
- **Ollama**: `http://localhost:11434/v1`
- **LM Studio**: `http://localhost:1234/v1`
- **LocalAI / vLLM**: `http://localhost:8080/v1`

Anche la riga **Parametri di richiesta aggiuntivi** (vedi sotto) compare solo con **Compatibile con OpenAI**. Il provider ufficiale **OpenAI** ignora l’URL di base e i parametri aggiuntivi.

Esempio per endpoint online in stile GLM:

- **Provider**: `OpenAI-compatible`
- **Modello**: l’id del modello GLM offerto dal tuo provider, come `GLM-4.7`
- **URL di base personalizzato compatibile con OpenAI**: l’URL di base compatibile con OpenAI del tuo provider
- **Chiave API**: la chiave del tuo provider, se richiesta

Esempio per xAI (Grok):

- **Provider**: `OpenAI-compatible`
- **Modello**: l’id di un modello Grok dall’elenco dei modelli di xAI, come `grok-4.6`
- **URL di base personalizzato compatibile con OpenAI**: `https://api.x.ai/v1`
- **Chiave API**: la tua chiave API di xAI

**Aggiornamento:** se usavi **OpenAI** con un URL di base personalizzato, Mindwtr sposta da solo quel dispositivo su **Compatibile con OpenAI**. Mantiene il modello, l’URL di base e i parametri di richiesta aggiuntivi. La chiave API passa al nuovo provider, e resta anche su OpenAI finché la trascrizione vocale usa OpenAI. La sincronizzazione condivide il provider come «OpenAI». Ogni dispositivo mantiene la sua scelta tra OpenAI ufficiale e Compatibile con OpenAI, e il suo URL di base.

## Modelli lenti e tempo di attesa delle richieste

Apri **Avanzate → Tempo di attesa** nelle impostazioni dell’assistente IA, sul computer o sui dispositivi mobili. Scegli **30, 60, 120 o 300 secondi**; il valore predefinito resta 30 secondi. Per un modello locale lento, prova prima 120 secondi.

Questo limite vale per le risposte dell’assistente IA e di Copilot, non per la trascrizione vocale né per il caricamento degli elenchi di modelli. Una richiesta scaduta o annullata non viene ripetuta da sola. Gli errori temporanei di rete o del server possono comunque ricevere un numero limitato di nuovi tentativi. Il tempo di attesa segue la preferenza di sincronizzazione delle impostazioni IA che hai già scelto.

### Risposte più brevi dai modelli locali

Un tempo di attesa più lungo dà più tempo al modello, ma non riduce quanto genera. Alcuni modelli spendono token a ragionare prima di produrre la risposta breve che vedi.

Con **Provider → Compatibile con OpenAI**, apri **Parametri di richiesta aggiuntivi** nelle impostazioni dell’assistente IA, incolla un oggetto JSON e scegli **Salva parametri**. Mindwtr unisce questi campi direttamente alle richieste dell’assistente IA e di Copilot; non racchiuderli in `extra_body`. I campi `model`, `messages` e `response_format` restano gestiti da Mindwtr.

Per **llama.cpp con un modello Qwen il cui template di chat permette di disattivare il ragionamento**, prova questo punto di partenza:

```json
{
  "max_tokens": 512,
  "chat_template_kwargs": {
    "enable_thinking": false
  }
}
```

Il parametro annidato per il ragionamento segue la [documentazione del server di llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). Altri server possono richiedere un campo diverso o un’impostazione lato server; un `enable_thinking` al primo livello non equivale a questo oggetto. Controlla la versione del tuo server e il template del modello.

- **512 è un tetto di partenza, non un obiettivo.** Se la risposta viene troncata o Mindwtr non riesce a interpretarla, prova 1024 o togli il tetto. L’analisi della revisione può aver bisogno di più spazio della divisione in passi di una breve attività.
- **Cambia un’impostazione alla volta.** Confronta la stessa attività con il ragionamento disattivato, poi regola il tetto. Abbassare `temperature` cambia il campionamento; non è un limite di lunghezza.
- **Se il tempo scade ancora**, prova un modello più piccolo o 300 secondi. Svuota i parametri aggiuntivi e salva per tornare ai valori predefiniti di Mindwtr.

[HeikoMarkgraf ha condiviso una configurazione funzionante di Qwen3.5-4B nella discussione #1188](https://github.com/dongdongbh/Mindwtr/discussions/1188#discussioncomment-18448971), con circa 6,45 secondi per i suggerimenti e 37 secondi per la divisione in passi. Sono risultati della comunità per quella configurazione, non un benchmark per l’esempio più piccolo qui sopra. La discussione riporta la configurazione completa; alcuni dei suoi campi possono essere specifici di quel server o venire ignorati altrove.

## Funzioni

### Chiarisci
Trasforma un’attività vaga in un prossimo passo concreto, con contesti e tag suggeriti.

Nelle versioni di sviluppo, Chiarisci e i suggerimenti nell’editor dell’attività possono proporre un ambito esistente per un’attività che non ne ha. Scegli l’ambito per nome per aggiungerlo alla bozza. Il provider riceve i nomi e gli ID degli ambiti candidati. Se scegli tu un progetto o un ambito, la tua scelta ha la precedenza.

### Dividi in passi
Genera una breve checklist di passi per le attività grandi. Scegli tu che cosa applicare.

### Analisi della revisione
Durante la revisione settimanale, l’assistente può segnalare le attività ferme da tempo e suggerire azioni come:
- Spostare in Prima o poi
- Archiviare
- Dividere in passi
- Tenere

### Suggerimenti di Copilot
(Disponibili nell’editor dell’attività, nella riga di cattura rapida delle liste sul computer e nella cattura rapida sui dispositivi mobili)

Mentre scrivi, Mindwtr può suggerire:
- Contesti
- Tag
- Tempi stimati

Copilot non applica mai modifiche senza la tua approvazione.

### Da voce a testo

Trascrive le note vocali in attività.

- **Offline (Whisper)**: scarica un modello (~75 MB per Tiny, ~150 MB per Base) per trascrivere del tutto offline.
  Il modello viene scaricato da Hugging Face (huggingface.co). Se quel sito non è raggiungibile, cosa frequente nella Cina continentale, Mindwtr prova subito dopo il mirror hf-mirror.com. In entrambi i casi il file viene confrontato con il suo SHA-256 noto prima di essere usato. Se falliscono tutti e due, prova un’altra rete, oppure usa un provider cloud o self-hosted.
- **Cloud (OpenAI/Gemini)**: usa la tua chiave API per una trascrizione molto accurata.
- **Self-hosted (compatibile con OpenAI)**: imposta un URL di base personalizzato nel provider vocale OpenAI per trascrivere sul tuo server invece che su api.openai.com. Va bene qualsiasi servizio che offre `/v1/audio/transcriptions` di OpenAI (whisper.cpp, Speaches, LocalAI, vLLM); lì la chiave API è facoltativa, e il campo del modello accetta il nome del modello del tuo server.
- **Modalità**:
  - **Analisi intelligente**: ricava scadenze, progetti e priorità dal parlato naturale (per esempio «Compra il latte domani priorità alta»).
  - **Solo trascrizione**: solo il testo.

#### Trascrizione self-hosted

Imposta il provider vocale su OpenAI, poi compila l’URL di base: la radice del tuo server, che finisce con `/v1` (per esempio `http://localhost:8000/v1`). Mindwtr invia la registrazione a `/v1/audio/transcriptions` su quel server, esattamente come fa con OpenAI.

- Lascia vuota la chiave API se il tuo server non la usa.
- La scelta del modello elenca quello che il tuo server riporta su `/v1/models`, quando risponde; altrimenti mostra dei suggerimenti. Puoi sempre scrivere qualsiasi nome di modello: l’elenco non è chiuso.
- Anche **Analisi intelligente** richiede un modello linguistico sul server vocale. Analisi intelligente usa l’URL di base vocale per l’analisi e i nuovi tentativi, con il modello scelto per l’assistente IA quando il suo provider è OpenAI o Compatibile con OpenAI. Un server che fa solo trascrizione dovrebbe usare **Solo trascrizione**.

Nella v1.3.8, Analisi intelligente invia per errore le richieste di analisi a OpenAI anche con un URL vocale personalizzato; quelle richieste possono includere la trascrizione e la credenziale API del server personalizzato. Finché non passi a una versione che contiene la correzione, usa **Solo trascrizione** con i server personalizzati.

## Note

- L’IA è **facoltativa**. Mindwtr funziona anche senza.
- Le risposte vengono interpretate come JSON strutturato; se l’interpretazione fallisce, non viene applicata nessuna modifica.
## Codici di lingua di Whisper

Se usi il modello offline Whisper, imposta un codice di lingua esplicito in **Impostazioni → Assistente IA → Lingua audio** sul computer o in **Menù → Impostazioni → Avanzate → Assistente IA → Lingua audio** sui dispositivi mobili.
L’elenco delle lingue è qui: [Whisper language list](https://whisper-api.com/docs/languages/).

## Valutazioni dei modelli Apple (solo versioni di sviluppo)

Apple Foundation Models non è ancora un provider IA di produzione. Il prototipo di sviluppo per iOS offre, sui dispositivi idonei, il chiarimento facoltativo della Inbox direttamente sul dispositivo. I suggerimenti restano modificabili e richiedono un’approvazione esplicita; se i modelli non sono disponibili, la gestione manuale non si blocca e non si passa di nascosto all’elaborazione nel cloud.

Un valutatore Private Cloud Compute (PCC), da attivare a parte, confronta esempi sintetici fissi con il risultato di base ottenuto sul dispositivo. Non legge e non carica le tue attività, non applica suggerimenti e non cambia le impostazioni sincronizzate. Ogni richiesta PCC richiede un consenso esplicito e può usare la rete e la quota giornaliera di Apple; gli errori non avviano mai nuovi tentativi automatici, né nel cloud né in locale.

La valutazione PCC richiede iOS 27 o successivo, un dispositivo idoneo e una versione di sviluppo firmata e configurata correttamente. Il solo accesso del team ai permessi (entitlement) non dimostra che una versione possa fare richieste. Restano aperti l’accesso in produzione, la qualità del modello e la verifica sui dispositivi fisici. Vedi la [lista di controllo per la valutazione degli sviluppatori](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/apple-pcc-evaluation.md).
