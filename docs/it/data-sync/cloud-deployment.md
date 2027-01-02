# Installazione del cloud

Questa pagina spiega come far funzionare in modo affidabile il server `apps/cloud` in ambienti self-hosted simili alla produzione.

## Ambito

- Mindwtr Cloud è un backend self-hosted leggero per la sincronizzazione JSON e per endpoint di automazione delle attività autenticati con token, non un’interfaccia completa dell’app ospitata.
- È adatto a installazioni per una sola persona o per piccoli gruppi di fiducia.
- Va usato dietro un reverse proxy HTTPS e con le normali misure di protezione di un server.

Nota sulla compatibilità dei client:

- I client di Mindwtr Cloud richiedono **HTTPS** per gli URL pubblici.
- HTTP è accettato solo per destinazioni locali o private come `localhost`, `127.0.0.1`, `10.x.x.x`, da `172.16.x.x` a `172.31.x.x`, `192.168.x.x`, gli indirizzi IPv6 di loopback o privati, `*.local` e `*.home.arpa`.
- Per DNS personalizzati, VPN, Tailscale, ZeroTier o altri nomi non riconosciuti come locali o privati, aggiungi TLS al livello del reverse proxy, oppure attiva **Consenti connessioni non sicure (HTTP)** nelle impostazioni di sincronizzazione dell’app per accettare quel nome host in HTTP semplice. L’interruttore è spento per impostazione predefinita e i dati viaggiano allora senza cifratura, quindi usalo solo su una rete di cui ti fidi. Su iOS l’interruttore non può superare la regola di Apple: iOS blocca l’HTTP semplice verso un nome di dominio completo, come un nome Tailscale `*.ts.net`, anche con l’interruttore attivo. Su iPhone e iPad usa HTTPS per quei nomi; con Tailscale, `tailscale serve` dà al server un indirizzo HTTPS.

## Struttura dell’installazione

Struttura consigliata:

1. Il reverse proxy (`nginx`, `caddy`, `traefik`) gestisce TLS.
2. Il container o il processo del server cloud ascolta su un’interfaccia privata.
3. Un volume persistente conserva `MINDWTR_CLOUD_DATA_DIR`.
4. Backup regolari fotografano la cartella dei dati.

Lo stesso servizio cloud gestisce sia:

- il traffico di sincronizzazione sotto `/v1/data`
- gli endpoint di automazione delle attività come `/v1/tasks`, `/v1/projects`, `/v1/areas`, `/v1/sections` e `/v1/search`

`PUT /v1/data` unisce i dati, non li sostituisce alla cieca. Il server legge l’istantanea attuale dello spazio dati, la unisce a quella caricata con le normali regole di sincronizzazione di Mindwtr basate sulle revisioni, valida i dati uniti e poi li riscrive. Un client che carica una vista più vecchia o parziale non deve aspettarsi di cancellare elementi remoti più recenti solo inviando un JSON completo.

I campi di riferimento della REST devono puntare a elementi esistenti. Per esempio, creare o modificare un progetto con un `areaId` il cui ambito è stato eliminato in modo logico restituisce `404 Area not found`, invece di collegare il progetto a una traccia di eliminazione. Usa `areaId: null` per togliere l’ambito a un progetto; una stringa vuota viene rifiutata.

I dettagli di richieste e risposte dei singoli endpoint sono in [API cloud](/it/developers/cloud-api).

## Configurazione minima dell’ambiente

Base minima per la produzione:

- `MINDWTR_CLOUD_AUTH_TOKENS` impostato con uno o più token robusti.
- `MINDWTR_CLOUD_CORS_ORIGIN` impostato sull’origine esatta del tuo client.
- `MINDWTR_CLOUD_DATA_DIR` montato su un archivio persistente.
- `MINDWTR_CLOUD_MAX_BODY_BYTES`, `MINDWTR_CLOUD_MAX_DATA_BODY_BYTES` e `MINDWTR_CLOUD_MAX_ATTACHMENT_BYTES` regolati sul tuo uso.

Facoltative ma utili:

- `MINDWTR_CLOUD_RATE_WINDOW_MS`
- `MINDWTR_CLOUD_RATE_MAX`
- `MINDWTR_CLOUD_ATTACHMENT_RATE_MAX`

## Variabili d’ambiente

### Autenticazione

| Variabile | A che cosa serve | Note |
| --- | --- | --- |
| `MINDWTR_CLOUD_AUTH_TOKENS` | Elenco di token bearer consentiti, separati da virgole. Ogni token deve avere da 20 a 512 caratteri tra lettere, numeri o `. _ ~ + / = -`; altrimenti il server non si avvia. | Impostazione consigliata per la produzione. |
| `MINDWTR_CLOUD_AUTH_TOKENS_FILE` | Percorso di un file che contiene i token bearer. | Utile con i segreti di Docker; il contenuto del file può essere uguale a `MINDWTR_CLOUD_AUTH_TOKENS`. |
| `MINDWTR_CLOUD_TOKEN` | Vecchio sinonimo per un solo token. | Ancora supportato per compatibilità, ma deprecato. |
| `MINDWTR_CLOUD_TOKEN_FILE` | Percorso di un file che contiene il vecchio token singolo. | Ancora supportato per compatibilità, ma deprecato. |
| `MINDWTR_CLOUD_ALLOW_ANY_TOKEN` | Accetta qualsiasi token bearer sintatticamente valido. | Solo se attivato esplicitamente. Meglio evitarlo fuori da ambienti controllati. |
| `MINDWTR_CLOUD_ANY_TOKEN_MAX_NAMESPACES` | Numero massimo di spazi dati diversi che si possono creare quando è attiva la modalità con qualsiasi token. | Predefinito `32`; impostalo solo per ambienti di automazione controllati. |

### Rete e archiviazione

| Variabile | A che cosa serve | Predefinito |
| --- | --- | --- |
| `MINDWTR_CLOUD_CORS_ORIGIN` | Origine del browser consentita per CORS. | `http://localhost:5173` fuori dalla produzione |
| `MINDWTR_CLOUD_DATA_DIR` | Cartella per gli spazi dati JSON, gli allegati e i blocchi. | `./data` |
| `MINDWTR_CLOUD_TRUST_PROXY_HEADERS` | Considera affidabili `X-Forwarded-For` e le intestazioni IP del proxy per limitare i tentativi di autenticazione falliti. | `false` |
| `MINDWTR_CLOUD_TRUSTED_PROXY_IPS` | Elenco, separato da virgole, degli IP di tutti i proxy davanti al server, usato quando le intestazioni del proxy sono considerate affidabili. Indica gli indirizzi esatti; gli intervalli non sono supportati. | Vuoto; gli IP inoltrati vengono ignorati a meno che il nodo diretto non sia affidabile. |

### Limiti delle richieste

| Variabile | A che cosa serve | Predefinito |
| --- | --- | --- |
| `MINDWTR_CLOUD_MAX_BODY_BYTES` | Dimensione massima di una richiesta JSON verso ogni endpoint tranne il caricamento dei dati di sincronizzazione (API delle attività, testo della cattura, token di cattura). | `2000000` |
| `MINDWTR_CLOUD_MAX_DATA_BODY_BYTES` | Dimensione massima del caricamento dei dati di sincronizzazione (`PUT /v1/data`), che contiene l’intera libreria. Un caricamento più grande riceve `413`. | `50000000`, oppure `MINDWTR_CLOUD_MAX_BODY_BYTES` se è più grande |
| `MINDWTR_CLOUD_MAX_ATTACHMENT_BYTES` | Dimensione massima del caricamento di un allegato. | `50000000` |
| `MINDWTR_CLOUD_REQUEST_TIMEOUT_MS` | Tempo massimo per ogni richiesta dei gestori del cloud. | `30000` |
| `MINDWTR_CLOUD_MAX_TASK_TITLE_LENGTH` | Lunghezza massima del titolo di un’attività accettata dagli endpoint delle attività del cloud. | `500` |
| `MINDWTR_CLOUD_MAX_TASK_QUICK_ADD_LENGTH` | Lunghezza massima del testo di cattura rapida accettato nella creazione delle attività del cloud. | `2000` |
| `MINDWTR_CLOUD_MAX_ITEMS_PER_COLLECTION` | Numero massimo di attività, progetti, sezioni o ambiti per ogni raccolta caricata. | `50000` |
| `MINDWTR_CLOUD_MAX_AREA_NAME_LENGTH` | Lunghezza massima del nome di un ambito accettata dagli endpoint degli ambiti del cloud. I nomi più lunghi vengono rifiutati con `400`. | `200` |

### Registro delle richieste

| Variabile | A che cosa serve | Predefinito |
| --- | --- | --- |
| `MINDWTR_CLOUD_SLOW_REQUEST_MS` | Una richiesta che dura almeno questo numero di millisecondi viene registrata come avviso. | `1000` |
| `MINDWTR_CLOUD_LOG_ALL_REQUESTS` | Registra ogni richiesta completata. Spento per impostazione predefinita: in quel caso si registrano solo errori e richieste lente. | `false` |

### Paginazione e forma degli elenchi

| Variabile | A che cosa serve | Predefinito |
| --- | --- | --- |
| `MINDWTR_CLOUD_LIST_DEFAULT_LIMIT` | Dimensione predefinita della pagina per gli endpoint con elenchi. | `200` |
| `MINDWTR_CLOUD_LIST_MAX_LIMIT` | Limite massimo della dimensione della pagina per gli endpoint con elenchi. | `1000` |

### Limitazione delle richieste

| Variabile | A che cosa serve | Predefinito |
| --- | --- | --- |
| `MINDWTR_CLOUD_RATE_WINDOW_MS` | Durata della finestra principale di limitazione. | `60000` |
| `MINDWTR_CLOUD_RATE_MAX` | Numero massimo di richieste non di allegati per finestra. | `120` |
| `MINDWTR_CLOUD_ATTACHMENT_RATE_MAX` | Numero massimo di richieste di allegati per finestra. | uguale a `MINDWTR_CLOUD_RATE_MAX` |
| `MINDWTR_CLOUD_RATE_CLEANUP_MS` | Intervallo per eliminare dalla memoria le voci di limitazione scadute. | `60000` |
| `MINDWTR_CLOUD_RATE_MAX_KEYS` | Numero massimo di chiavi di limitazione diverse tenute in memoria prima di eliminare quelle usate meno di recente. | `10000` |
| `MINDWTR_CLOUD_AUTH_FAILURE_RATE_MAX` | Numero massimo di tentativi non autorizzati per IP del client e per finestra prima del rallentamento. | `30` |

Indicazioni pratiche:

- Tieni allineati i limiti della dimensione delle richieste del proxy con `MINDWTR_CLOUD_MAX_BODY_BYTES`, `MINDWTR_CLOUD_MAX_DATA_BODY_BYTES` e `MINDWTR_CLOUD_MAX_ATTACHMENT_BYTES`.
- Un reverse proxy davanti al server ha un suo limite sulla dimensione delle richieste, che deve essere almeno pari a `MINDWTR_CLOUD_MAX_DATA_BODY_BYTES`: per nginx `client_max_body_size` (predefinito 1 MB), per Caddy `request_body` `max_size`, per Traefik il buffering `maxRequestBodyBytes`. Per nginx aggiungi `client_max_body_size 50m;` al blocco server.
- Lascia spazio nel limite di memoria del container (`mem_limit: 512m` nei file compose) per analizzare il documento di sincronizzazione più grande.
- Lascia `MINDWTR_CLOUD_TRUST_PROXY_HEADERS=false` a meno che il server non sia raggiungibile solo tramite il tuo reverse proxy. Se lo attivi, imposta `MINDWTR_CLOUD_TRUSTED_PROXY_IPS` sugli indirizzi dei proxy autorizzati a fornire gli IP inoltrati dei client. Elenca tutti i proxy davanti al server. Con due proxy, per esempio una CDN davanti a nginx, indica gli indirizzi di entrambi. Il server legge `X-Forwarded-For` da destra e salta i proxy elencati. Se manca l’indirizzo di un proxy, il server scambia quel proxy per il client, quindi tutti i client dietro di lui condividono un unico limite di accessi falliti.
- Se passi da `MINDWTR_CLOUD_TOKEN` a `MINDWTR_CLOUD_AUTH_TOKENS`, ricorda che un nuovo token semplice cambia anche la chiave dello spazio dati. Da Mindwtr Cloud 1.4.1, una voce `NEW_TOKEN@ACCOUNTKEY` mantiene lo stesso account. Vedi Rotazione dei token più sotto.
- Evita `MINDWTR_CLOUD_ALLOW_ANY_TOKEN=true` per le installazioni pubbliche. È limitato da `MINDWTR_CLOUD_ANY_TOKEN_MAX_NAMESPACES`, ma il modello per la produzione resta un elenco fisso di token consentiti.

## Procedura con Docker

Parti da [Installazione con Docker](/it/power-users/docker-deployment) per i punti di avvio Compose supportati. Questa sezione è la lista di controllo operativa per far funzionare lo stesso container cloud in ambienti simili alla produzione.

Per una prova veloce in locale solo in HTTP, usa `docker/compose.yaml`.

Per URL pubblici usati da client su computer o dispositivi mobili, usa lo stack HTTPS:

```bash
cp docker/.env.https.example docker/.env.https.local
```

Modifica `docker/.env.https.local`:

```dotenv
MINDWTR_CLOUD_DOMAIN=mindwtr.example.com
MINDWTR_CLOUD_AUTH_TOKENS=your_long_random_token
MINDWTR_CLOUD_CORS_ORIGIN=https://mindwtr.example.com
MINDWTR_CADDYFILE=Caddyfile.https
```

Avvia lo stack:

```bash
docker compose --env-file docker/.env.https.local -f docker/compose.https.yaml up -d
```

Imposta l’URL self-hosted di Mindwtr sull’URL di base, per esempio `https://mindwtr.example.com`. Mindwtr aggiunge da solo `/v1/data`.

Usa `Caddyfile.local-https` per nomi host solo della rete locale, con la CA interna di Caddy:

```dotenv
MINDWTR_CLOUD_DOMAIN=mindwtr.home.arpa
MINDWTR_CLOUD_CORS_ORIGIN=https://mindwtr.home.arpa
MINDWTR_CADDYFILE=Caddyfile.local-https
```

Ogni dispositivo deve considerare affidabile il certificato radice locale di Caddy prima che un client accetti questo certificato. Per i client su dispositivi mobili, di solito i certificati pubblici sono più semplici.

Dopo l’avvio dello stack solo per la rete locale, esporta il certificato radice locale:

```bash
docker compose --env-file docker/.env.https.local -f docker/compose.https.yaml cp caddy:/data/caddy/pki/authorities/local/root.crt ./mindwtr-caddy-root.crt
```

Installa quel certificato come radice affidabile su ogni dispositivo che sincronizzerà con questo nome host.

Forma minima del servizio cloud:

```yaml
services:
  mindwtr-cloud:
    build:
      context: .
      dockerfile: docker/cloud/Dockerfile
    environment:
      MINDWTR_CLOUD_DATA_DIR: /data
      MINDWTR_CLOUD_AUTH_TOKENS: ${MINDWTR_CLOUD_AUTH_TOKENS}
      MINDWTR_CLOUD_CORS_ORIGIN: https://mindwtr.example.com
      MINDWTR_CLOUD_RATE_MAX: "120"
      MINDWTR_CLOUD_ATTACHMENT_RATE_MAX: "120"
    volumes:
      - ./mindwtr-cloud-data:/data
    restart: unless-stopped
```

Note operative:

- Il Dockerfile del repository usa un’immagine di esecuzione a più fasi e fissa l’immagine di base di Bun con il suo digest, per ricompilazioni ripetibili.
- Monta `/data` su un disco duraturo, non sul file system temporaneo del container.
- Tieni i token in un gestore di segreti o in un `.env` fuori da git.
- Per i segreti di Docker usa `MINDWTR_CLOUD_AUTH_TOKENS_FILE` invece di scrivere il token nel file compose.
- Lo stesso container installato serve sia la sincronizzazione sia il traffico dell’API REST, sullo stesso host e sulla stessa porta.

## Controlli per il reverse proxy

Al livello del proxy:

- Imponi HTTPS.
- Limita la dimensione delle richieste in modo coerente con i limiti del cloud.
- Inoltra invariata l’intestazione `Authorization`.
- Imposta un tempo massimo delle richieste abbastanza alto per i caricamenti di allegati grandi.
- Se possibile, limita l’accesso per IP o VPN.

Esempio di Caddyfile:

```caddyfile
mindwtr.example.com {
  reverse_proxy mindwtr-cloud:8787
}
```

Per i certificati interni solo per la rete locale:

```caddyfile
mindwtr.home.arpa {
  tls internal
  reverse_proxy mindwtr-cloud:8787
}
```

Esempi per nginx:

```nginx
client_max_body_size 50m;
proxy_read_timeout 120s;
proxy_send_timeout 120s;
proxy_set_header Authorization $http_authorization;
```

## Backup e ripristino

Il formato dei dati è un file JSON per ogni token più i file degli allegati.

Backup:

1. Fotografa o archivia `MINDWTR_CLOUD_DATA_DIR`.
2. Conserva backup a un preciso momento (con conservazione giornaliera + settimanale).
3. Verifica periodicamente il ripristino.

Ripristino:

1. Ferma il server.
2. Ripristina il contenuto della cartella in `MINDWTR_CLOUD_DATA_DIR`.
3. Avvia il server.
4. Controlla `GET /health` e verifica una sincronizzazione da un client.

## Pulizia degli allegati

Quando qualcuno elimina un allegato, i client conservano una voce `pendingRemoteDeletes` finché l’eliminazione sul backend non riesce. Queste eliminazioni in sospeso volutamente non scadono, perché toglierle prima di un’eliminazione remota riuscita potrebbe lasciare in giro file privati.

Mindwtr Cloud offre anche una pulizia autenticata degli orfani, per i file allegati non più usati dall’istantanea `data.json` attuale:

```text
POST /v1/attachments/orphans
DELETE /v1/attachments/orphans
```

Eseguila dopo un ripristino o come manutenzione periodica, se vuoi che il server ripulisca i file diventati irraggiungibili al di fuori del normale flusso di eliminazione dei client. L’endpoint analizza solo lo spazio dati del token autenticato e restituisce il numero di percorsi di file analizzati, conservati, eliminati e non riusciti.

La pulizia salta i file allegati modificati negli ultimi cinque minuti, così un caricamento seguito più tardi da un riferimento in `/v1/data` non può essere eliminato da una manutenzione contemporanea.

## Procedura di aggiornamento

Procedura sicura a passi:

1. Fai un backup.
2. Installa prima la nuova versione in un ambiente di prova o su una piccola parte.
3. Esegui controlli rapidi:
   - `GET /health`
   - `GET /v1/data` autenticato
   - `GET /v1/tasks` autenticato
   - `GET /v1/projects`, `GET /v1/areas` e `GET /v1/sections` autenticati
   - caricamento e scaricamento di allegati piccoli e grandi
4. Installa in produzione.
5. Tieni d’occhio nei log le righe `request completed` con `status` 429 (limite di richieste) o 400 (richiesta rifiutata), e le righe `request failed`, per esempio con `failureCode` `permission_denied`.

## Rotazione dei token

Ogni account ha una chiave dell’account: l’hash sha256 del primo token dell’account. Il server salva sotto questa chiave il file dei dati, gli allegati, il feed del calendario e i token di cattura dell’account.

Una voce in `MINDWTR_CLOUD_AUTH_TOKENS` ha una di queste forme:

- `TOKEN`: il token ha un account tutto suo. La chiave dell’account è lo sha256 di `TOKEN`. Due token semplici non condividono mai i dati.
- `TOKEN@ACCOUNTKEY`: il token apre l’account che ha questa chiave.

Calcola la chiave dell’account dal suo primo token:

```bash
printf %s "$FIRST_TOKEN" | sha256sum | cut -d' ' -f1
```

Il risultato ha 64 caratteri esadecimali minuscoli. La chiave dell’account non cambia mai, neanche dopo che hai sostituito il primo token. Per una rotazione successiva, copia la chiave dell’account dalla voce attuale.

Con Docker, in questi passaggi «riavviare» significa `docker compose up -d`. `docker compose restart` mantiene le vecchie variabili d’ambiente, quindi un token tolto continuerebbe a funzionare.

### Sostituire un token compromesso

1. Crea un nuovo token.
2. In `MINDWTR_CLOUD_AUTH_TOKENS`, sostituisci `OLD` con `NEW@ACCOUNTKEY`.
3. Riavvia il server. Da ora il vecchio token riceve `401`.
4. Imposta il nuovo token su ogni client.

Nessun file viene spostato. Dati, allegati, token di cattura e feed del calendario pubblicato continuano a funzionare.

### Ruotare con un periodo di sovrapposizione

Usa questa procedura quando non puoi aggiornare tutti i client nello stesso momento.

1. Imposta entrambi i token e riavvia:

   ```dotenv
   MINDWTR_CLOUD_AUTH_TOKENS=OLD,NEW@ACCOUNTKEY
   ```

2. Passa ogni client a NEW.
3. Imposta `MINDWTR_CLOUD_AUTH_TOKENS=NEW@ACCOUNTKEY` e riavvia.

Qui ACCOUNTKEY è la chiave dell’account di OLD. Se OLD è un token semplice, è lo sha256 di OLD. Durante la sovrapposizione entrambi i token aprono lo stesso account, perché la chiave dell’account di OLD è proprio ACCOUNTKEY. Se OLD è già scritto come `OLD@ACCOUNTKEY`, al passaggio 1 lascialo così.

::: warning
Non scrivere NEW come token semplice. Un NEW semplice apre un account nuovo e vuoto. Quando poi togli OLD e riavvii, il server elimina il feed del calendario dell’account vero, e chi è abbonato ha bisogno di un nuovo URL del feed.
:::

### Un token per ogni client

Dai a ogni dispositivo e al server MCP un token proprio per lo stesso account:

```dotenv
MINDWTR_CLOUD_AUTH_TOKENS=PHONE_TOKEN@ACCOUNTKEY,LAPTOP_TOKEN@ACCOUNTKEY,MCP_TOKEN@ACCOUNTKEY
```

Per revocare un client, togli la sua voce e riavvia. Il token tolto riceve `401`, e gli altri client continuano a funzionare. Tutti i token di un account condividono lo stesso limite di richieste.

### Controlli prima del riavvio

- Un nuovo token scritto senza `@ACCOUNTKEY` apre un account nuovo e vuoto. Il server non può accorgersene. Dopo una rotazione, controlla che i client vedano ancora le loro attività.
- Quando nessuna voce punta più a un account, il suo feed del calendario si ferma: l’URL del feed risponde `404`, e al riavvio successivo il server elimina lo stato salvato del feed. Chi è abbonato ha allora bisogno di un nuovo URL del feed.
- Il server si rifiuta di partire se uno stesso token è elencato con due account diversi, se una chiave dell’account non ha 64 caratteri esadecimali minuscoli, se un lato di `@` è vuoto o se una voce con `@` indica un account che non esiste nella cartella dei dati. Un account del tutto nuovo comincia con un token semplice; i token con `@` si aggiungono dopo. Il log indica il numero della voce, mai il token.

## Osservabilità

Il server cloud scrive log JSON strutturati su stdout/stderr.

Avvisi minimi da impostare sui log:

- Righe `request completed` ripetute con `status` 401 (accessi falliti)
- Righe `request completed` frequenti con `status` 429 (limite di richieste)
- `cloud data directory is not writable`
- `Stored cloud data failed validation`

Aggiungi metriche dell’host o del container:

- CPU e memoria
- spazio libero sul disco del volume dei dati
- latenza delle richieste al 95° percentile
- percentuale di risposte diverse da 2xx

Nota sull’orologio:

- Il server partecipa all’unione e alla riparazione su `PUT /v1/data`, quindi uno sfasamento dell’orologio dell’host può comunque influire sui log delle richieste e sulle finestre di limitazione. Tieni attivo NTP o una sincronizzazione dell’ora equivalente.
- Le date e ore delle riparazioni durante l’unione usano l’orologio del server. Così un orologio del client avanti di qualche minuto non può guastare i metadati di riparazione generati dal server.

## Problemi tipici

- Errori di permessi: proprietario o permessi del volume non corrispondono.
- Errori CORS: `MINDWTR_CLOUD_CORS_ORIGIN` sbagliato.
- Token non corrispondente: il token del client non è nell’elenco dei consentiti.
- Errori con dati grandi: superati i limiti di dimensione al livello del proxy o dell’app.

## Pagine collegate

- [API cloud](/it/developers/cloud-api)
- [Dati e sincronizzazione](/it/data-sync/)
- [Installazione con Docker](/it/power-users/docker-deployment)
