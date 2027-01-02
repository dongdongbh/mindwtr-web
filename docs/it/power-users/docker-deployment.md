# Installazione con Docker

Mindwtr offre il supporto ufficiale a Docker per eseguire:
- **mindwtr-app**: la versione web/PWA dell’app per computer, servita da Nginx.
- **mindwtr-cloud**: il server di sincronizzazione leggero e la REST API per automatizzare le attività.

Sono disponibili come immagini Docker e si coordinano facilmente con Docker Compose.

---

## Avvio rapido (Docker Compose)

Non serve clonare il repository. Le immagini ufficiali sono pubblicate su GHCR, e il file `compose.yaml` le scarica per te.

1. **Scarica il file compose**:
   ```bash
   curl -LO https://raw.githubusercontent.com/dongdongbh/Mindwtr/main/docker/compose.yaml
   ```

2. **Crea un file `.env` accanto al file compose** (Docker Compose lo legge da solo):
   ```dotenv
   MINDWTR_CLOUD_AUTH_TOKENS=your_token_here
   MINDWTR_CLOUD_CORS_ORIGIN=http://localhost:5173
   ```

   `MINDWTR_CLOUD_CORS_ORIGIN` deve essere l’indirizzo esatto da cui apri la PWA nel browser, compresi schema e porta. `http://localhost:5173` funziona solo quando il browser gira sullo stesso host Docker. Da qualsiasi altra macchina, usa l’indirizzo dell’host, per esempio `http://192.168.1.20:5173`. Si può impostare una sola origine.

3. **Scarica le immagini e avvia i servizi**:
   ```bash
   docker compose pull
   docker compose up -d
   ```

4. **Accedi ai servizi**:
   - **PWA (app web):** apri `http://localhost:5173` nel browser.
   - **Controllo che il cloud risponda:** apri `http://localhost:8787/health`.
   - **Controllo che l’archiviazione del cloud sia pronta:** apri `http://localhost:8787/ready`.
   - **URL self-hosted per le prove in locale:** `http://localhost:8787`
   - **URL di base della REST API:** `http://localhost:8787/v1`

`/health` indica solo che il server cloud risponde alle richieste HTTP. `/ready` verifica anche che nella cartella dei dati configurata si possa scrivere, quindi è quello da controllare quando vuoi sapere se il server può conservare i tuoi dati. Compose usa il controllo di salute integrato nell’immagine: le immagini attuali controllano `/ready`, quelle più vecchie `/health`.

Per costruire invece le immagini dal codice sorgente, clona il repository ed esegui `docker compose -f docker/compose.yaml up --build -d` dalla sua radice. Vedi [Costruire le immagini a mano](#building-manually) più sotto.

Questo file compose predefinito usa solo HTTP ed è pensato per prove in locale o in una rete privata. I client Mindwtr per computer e dispositivi mobili accettano HTTP solo per destinazioni riconosciute come locali o private, come `localhost`, `127.0.0.1`, `10.x.x.x`, da `172.16.x.x` a `172.31.x.x`, `192.168.x.x`, gli indirizzi IPv6 di loopback o privati, `*.local` e `*.home.arpa`.

Dalla v1.3.8, la politica del browser dell’app web Docker permette le connessioni HTTP allo stesso nome host o indirizzo IPv4 su un’altra porta. Per esempio, apri `http://192.168.1.20:5173` e usa `http://192.168.1.20:8787` come URL self-hosted, con `MINDWTR_CLOUD_CORS_ORIGIN=http://192.168.1.20:5173`. Usa lo stesso indirizzo in tutti e due gli URL: un altro host HTTP della rete locale resta bloccato dalla politica del browser, anche con **Consenti connessioni non sicure (HTTP)** attivo. Per un host cloud separato, usa HTTPS.

Per URL pubblici, nomi DNS personalizzati, nomi host di VPN, Tailscale, ZeroTier o qualsiasi nome che non sia riconosciuto come locale o privato, usa HTTPS, oppure attiva **Consenti connessioni non sicure (HTTP)** nelle impostazioni di sincronizzazione dell’app per accettare quel nome host in semplice HTTP. I dati viaggiano allora non cifrati, quindi fallo solo su una rete di cui ti fidi. Su iOS l’interruttore non può aggirare la regola di Apple: iOS blocca il semplice HTTP verso un nome di dominio completo, come un nome Tailscale `*.ts.net`, anche con l’interruttore attivo. Su iPhone e iPad usa HTTPS per quei nomi; con Tailscale, `tailscale serve` dà al server un indirizzo HTTPS.

---

## Configurazione HTTPS con Caddy

Per la sincronizzazione pubblica di computer o dispositivi mobili, usa il file compose con Caddy:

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

Controlla il server:

```bash
curl https://mindwtr.example.com/health
curl https://mindwtr.example.com/ready
```

In Mindwtr, in Impostazioni -> Sincronizzazione -> Self-hosted, imposta l’URL self-hosted su:

```text
https://mindwtr.example.com
```

Mindwtr aggiungerà da solo `/v1/data`.

### HTTPS pubblico

Usa `Caddyfile.https` quando `MINDWTR_CLOUD_DOMAIN` è un nome DNS pubblico che punta a questo host Docker. Le porte 80 e 443 devono essere raggiungibili per il rilascio automatico del certificato. Caddy ottiene il certificato, lo rinnova e inoltra le richieste a `mindwtr-cloud` come reverse proxy.

### HTTPS solo nella rete locale

Usa `Caddyfile.local-https` quando il nome host si risolve solo nella tua rete di casa:

```dotenv
MINDWTR_CLOUD_DOMAIN=mindwtr.home.arpa
MINDWTR_CLOUD_CORS_ORIGIN=https://mindwtr.home.arpa
MINDWTR_CADDYFILE=Caddyfile.local-https
```

Così si usa l’autorità di certificazione interna di Caddy. Ogni dispositivo client deve fidarsi del certificato radice locale di Caddy prima che Mindwtr accetti la connessione HTTPS. Da Mindwtr 1.2.0, su Android l’app si fida delle autorità di certificazione installate dall’utente; su iPhone e iPad bisogna anche installare il certificato radice e attivarne esplicitamente l’attendibilità completa. I certificati pubblici di Let’s Encrypt restano l’opzione più semplice quando il nome host è raggiungibile pubblicamente.

Dopo l’avvio dello stack solo per la rete locale, esporta il certificato radice locale di Caddy:

```bash
docker compose --env-file docker/.env.https.local -f docker/compose.https.yaml cp caddy:/data/caddy/pki/authorities/local/root.crt ./mindwtr-caddy-root.crt
```

Installa quel certificato come radice attendibile su ogni dispositivo che sincronizzerà con questo nome host.

---

## Configurazione

### Token di sincronizzazione
Il server cloud richiede un token per l’autenticazione. Devi impostarlo nelle variabili d’ambiente.

In `docker/compose.yaml` (o con una variabile d’ambiente), imposta:

```yaml
MINDWTR_CLOUD_AUTH_TOKENS=your_token_here
```

Usa da 20 a 512 caratteri: lettere, numeri o `. _ ~ + / = -`. Un token semplice non può contenere `@`, perché il server legge il testo dopo `@` come chiave di un account esistente. `openssl rand -hex 32` stampa un token che funziona sempre. Dopo aver cambiato il token, esegui `docker compose up -d`. Un semplice riavvio mantiene il vecchio valore.

`MINDWTR_CLOUD_TOKEN` è ancora accettato per compatibilità con le versioni precedenti, ma è deprecato.

Per un secret Docker basato su file, togli `MINDWTR_CLOUD_AUTH_TOKENS` dal file `.env`, metti il token in un file dell’host leggibile solo dal suo proprietario e avvia Compose con l’overlay `docker/compose.secrets.yaml`. `MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST` deve essere un percorso assoluto dell’host:

```bash
printf '%s\n' 'replace_with_a_token_at_least_20_characters_long' > /absolute/path/mindwtr-cloud-tokens
chmod 600 /absolute/path/mindwtr-cloud-tokens
MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST=/absolute/path/mindwtr-cloud-tokens \
  docker compose -f docker/compose.yaml -f docker/compose.secrets.yaml up -d
```

L’overlay monta quel file in sola lettura su `/run/secrets/mindwtr_cloud_tokens` e imposta per te `MINDWTR_CLOUD_AUTH_TOKENS_FILE`, così il token non finisce mai nell’ambiente Compose risultante. Tieni il file dell’host con i permessi `0600`. Il server continua a rifiutarsi di partire se né l’impostazione diretta né un file di token leggibile forniscono un token valido.

Lo stesso overlay funziona con lo stack HTTPS di Caddy. Togli il token scritto direttamente in `docker/.env.https.local`, poi esegui:

```bash
MINDWTR_CLOUD_AUTH_TOKENS_FILE_HOST=/absolute/path/mindwtr-cloud-tokens \
  docker compose --env-file docker/.env.https.local \
    -f docker/compose.https.yaml -f docker/compose.secrets.yaml up -d
```

**Generare un token:**
Puoi generare un token casuale robusto con:
```bash
cat /dev/urandom | LC_ALL=C tr -dc 'a-zA-Z0-9' | fold -w 50 | head -n 1
```

### Configurazione dei client
Per collegare i tuoi client Mindwtr (computer o dispositivi mobili) a questo cloud self-hosted:

1. Vai in **Impostazioni → Sincronizzazione**.
2. Seleziona **Self-hosted** (o Cloud).
3. Imposta l’**URL self-hosted** sull’endpoint di base del tuo server:
   ```
   http://localhost:8787
   ```
   *Mindwtr aggiungerà da solo `/v1/data` a questo URL.*
4. Inserisci lo **stesso token** che hai configurato in `MINDWTR_CLOUD_AUTH_TOKENS`.

Per HTTP in una rete locale privata, usa un indirizzo locale o privato come `http://192.168.1.20:8787`. Per gli URL pubblici, usa la configurazione HTTPS con Caddy descritta sopra.

### Precompilare le impostazioni di sincronizzazione dell’app web

Un browser nuovo che apre la PWA può trovare l’URL del cloud già compilato, così le persone devono inserire solo il proprio token:

- **Stesso dominio (consigliato):** quando l’app e la cloud API condividono un dominio (come nella configurazione HTTPS con Caddy), l’app web trova da sola il cloud sulla propria origine. Non c’è niente da configurare.
- **Domini separati:** imposta `MINDWTR_DEFAULT_CLOUD_URL` nel container `mindwtr-app` sull’URL pubblico del cloud, per esempio in Kubernetes o in qualsiasi installazione in cui l’app e l’API stanno su host diversi.

Il valore precompila solo il modulo di configurazione. Non sovrascrive mai un URL già configurato in un browser, e la sincronizzazione resta spenta finché la persona non salva con il proprio token.

### Limitare chi può aprire l’app web ospitata

La versione per browser conserva i dati delle attività in locale, in ogni browser. Mindwtr non ha una sua schermata di accesso; la cloud API usa un token bearer su `/v1/*`. Per limitare l’accesso alla pagina ospitata, metti l’autenticazione HTTP Basic sul proxy. Escludi dalla Basic Auth `/v1/*`, `/health`, `/ready` e `/sw.js`, così i client nativi, i controlli di salute e gli aggiornamenti del service worker continuano a funzionare. Con Caddy, genera un hash con `caddy hash-password` e usa:

```
example.com {
	@ui not path /v1/* /health /ready /sw.js
	basic_auth @ui {
		alice <bcrypt hash>
	}
	@cloud path /v1/* /health /ready
	handle @cloud {
		reverse_proxy mindwtr-cloud:8787
	}
	handle {
		reverse_proxy mindwtr-app:5173
	}
}
```

Lascia `/sw.js` accessibile pubblicamente e inoltralo a `mindwtr-app`: l’opzione supportata per il solo uso online, descritta sotto, ha bisogno che questo URL restituisca lo script del worker, non un 404. Con nginx, attiva `auth_basic` in `location /`, disattivalo per `location = /sw.js` e inoltra quel percorso all’app; lascia `/v1/`, `/health` e `/ready` senza autenticazione del proxy e indirizzali al server cloud.

Mantieni `MINDWTR_CLOUD_AUTH_TOKENS` e `MINDWTR_CLOUD_CORS_ORIGIN` configurati come sopra. L’autenticazione del proxy controlla lo scaricamento della pagina; non è un blocco dell’app per i dati delle attività già scaricati in un browser, PWA installata compresa.

### Solo online dietro Basic Auth

In Firefox, un service worker già presente può causare un `401` dopo il riavvio del browser senza mostrare la richiesta della Basic Auth. Con le immagini Docker che supportano questa opzione, imposta quanto segue nel `.env` accanto al `compose.yaml` incluso, poi ricrea `mindwtr-app` con `docker compose up -d`:

```dotenv
MINDWTR_PWA_ENABLED=false
```

Il valore predefinito è `true`, che mantiene il comportamento normale della PWA. Con `false`, l’app serve un worker inerte allo stesso URL `/sw.js`. Si attiva senza intercettare le richieste, senza forzare un ricaricamento e senza cancellare i dati salvati. Il database delle attività nel browser resta, ma la struttura dell’app non si carica più offline: per aprire l’app serve una connessione di rete.

Un worker già presente dovrebbe aggiornarsi da solo, ma può volerci del tempo. Per rimediare subito, usa gli strumenti per sviluppatori del browser per annullare la registrazione **solo del service worker di Mindwtr per questo sito**, chiudi tutte le schede di Mindwtr e le finestre della PWA installata per quel sito, poi riaprilo. **Non cancellare i dati del sito**: potresti eliminare le attività salvate in locale.

Per le immagini più vecchie senza questa opzione, un utente ha provato un rimedio con Caddy che rende `/sw.js` accessibile pubblicamente ma restituisce `404`, seguito dagli stessi passaggi manuali (annullare la registrazione, chiudere, riaprire). È un rimedio segnalato per quelle immagini; con l’opzione supportata, servi invece `/sw.js` dall’app.

### Sincronizzazione con Dropbox e PWA in Docker

L’immagine Docker `mindwtr-app` serve la versione per browser/PWA. La sincronizzazione nativa con Dropbox tramite OAuth non è disponibile in questo ambiente, perché il collegamento a Dropbox è realizzato dalle app native per computer e dispositivi mobili. Aggiungere `VITE_DROPBOX_APP_KEY` o `DROPBOX_APP_KEY` tramite `.env`, `env_file`, l’ambiente di esecuzione di compose o un argomento di build Docker non attiva Dropbox in Docker.

Per la sincronizzazione ospitata in Docker, usa il server cloud self-hosted incluso o WebDAV. Se l’endpoint self-hosted sta dietro Authelia o un altro proxy SSO interattivo, configura il proxy in modo che il percorso di sincronizzazione/API di Mindwtr usi direttamente il token bearer di Mindwtr: l’app per dispositivi mobili non può completare un accesso Authelia nel browser davanti a `/v1/data`.

### Promemoria nella PWA in Docker

Anche nella versione per browser scattano i promemoria delle attività, delle date di inizio, delle scadenze e delle revisioni, come notifiche web. Concedi al sito il permesso per le notifiche (Impostazioni → Notifiche) e tieni aperta una scheda di Mindwtr: la versione per browser non ha un servizio in background, quindi i promemoria arrivano solo mentre una scheda è aperta. Una scheda in background ha i timer rallentati, quindi un promemoria può arrivare fino a un minuto in ritardo, e uno che scade mentre tutte le schede sono chiuse viene saltato, non consegnato dopo. Per promemoria che funzionino anche a browser chiuso, usa l’app per computer o per dispositivi mobili.

### API per automatizzare le attività

Lo stesso container `mindwtr-cloud` offre anche la REST API per automatizzare le attività. Usa lo stesso URL di base e lo stesso token bearer della sincronizzazione.

Endpoint comuni:

- `GET /v1/data` e `PUT /v1/data` per la sincronizzazione
- `GET /v1/tasks` e `POST /v1/tasks` per elencare e creare attività
- `GET /v1/projects` per i progetti
- `GET /v1/search?query=...` per cercare attività e progetti

Esempio:

```bash
curl -X POST http://localhost:8787/v1/tasks \
  -H "Authorization: Bearer your_token_here" \
  -H "Content-Type: application/json" \
  -d '{"input":"Review PR @work /due:tomorrow"}'
```

### Origine CORS (produzione)

Per CORS il server cloud usa in partenza `http://localhost:5173`. In produzione, imposta:

```yaml
MINDWTR_CLOUD_CORS_ORIGIN=https://your-app-domain.example
```

---

## Conservazione dei dati

Per tenere al sicuro i dati del cloud tra un riavvio e l’altro del container, monta un volume per la cartella dei dati.

Nel tuo `compose.yaml`:

```yaml
volumes:
  - ./data:/app/cloud_data
```

---

## Costruire le immagini a mano {#building-manually}

Se preferisci costruire le immagini da te senza Compose:

**Costruire la PWA:**
```bash
docker build -f docker/app/Dockerfile -t mindwtr-app .
```

**Costruire il server cloud:**
```bash
docker build -f docker/cloud/Dockerfile -t mindwtr-cloud .
```

---

## GitHub Actions e GHCR

Il progetto include un workflow di GitHub Actions che costruisce le immagini e le carica da solo sul GitHub Container Registry (GHCR).

**Immagini ufficiali:**
- `ghcr.io/dongdongbh/mindwtr-app:latest`
- `ghcr.io/dongdongbh/mindwtr-cloud:latest`

Entrambe le immagini sono costruite per `linux/amd64` e `linux/arm64`. Ogni rilascio riceve anche un tag con il suo numero di versione. Dalla versione 1.4.1, l’immagine Cloud `ghcr.io/dongdongbh/mindwtr-cloud:1.4.1` contiene solo il server. Occupa circa 190 MB su disco invece di 1,8 GB, e il download è di circa 61 MB invece di 386 MB. Inoltre, quando Docker la ferma, si chiude in modo pulito in meno di un secondo. Il file Compose, la porta e la cartella dei dati restano gli stessi.

Le versioni di prova sono disponibili con il tag mobile `beta`, che punta sempre alla versione più recente (candidata al rilascio o stabile), oppure fissate per numero di versione, per esempio `ghcr.io/dongdongbh/mindwtr-app:1.2.0-rc.1`. `latest` resta sempre sulla versione stabile. Vedi [Partecipa ai canali beta](/it/start/beta-channels) per le altre piattaforme.

Il file `docker/compose.yaml` è configurato per usare queste immagini in partenza, così scaricare l’ultima versione è facile e non serve costruire nulla in locale.

---

## Note tecniche

- **Come viene servita la PWA:** l’app web usa il rendering lato client. Il container Nginx è configurato con `try_files` per reindirizzare tutte le richieste a `index.html`, evitando errori 404 quando ricarichi la pagina.
- **Immagine di base:** la build usa Bun nella versione fissata nei Dockerfile (`1.4.5` su `main`) e include i flag C++20 richiesti da `better-sqlite3`.
