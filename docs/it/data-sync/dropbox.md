# Sincronizzazione Dropbox

Mindwtr supporta la sincronizzazione diretta con Dropbox nelle versioni per computer e dispositivi mobili compatibili.

Usa l’OAuth di Dropbox con accesso alla **cartella App**, quindi Mindwtr legge e scrive dati solo in:

- `/Apps/Mindwtr/data.json`
- `/Apps/Mindwtr/attachments/*`

---

## Disponibilità

- **Computer (versioni ufficiali):** supportato
- **Dispositivi mobili (versioni ufficiali):** supportato
- **Versioni FOSS:** la sincronizzazione con Dropbox potrebbe essere disattivata
- **Versione web Docker/PWA:** non supportata; usa invece una versione nativa per computer o dispositivi mobili, la sincronizzazione self-hosted o WebDAV

Se Dropbox è disattivato nella tua versione, o usi la PWA servita con Docker, usa invece [Dati e sincronizzazione](/it/data-sync/) (sincronizzazione con file), [Installazione del cloud](/it/data-sync/cloud-deployment) (self-hosted) o WebDAV.

---

## Configurazione per chi usa l’app (versioni ufficiali)

1. Apri **Impostazioni → Sincronizzazione**.
2. Nel selettore **Backend di sincronizzazione** scegli **Dropbox**. Mindwtr mostra la scelta come **Sincronizzazione cloud**.
3. Fai clic o tocca **Connetti Dropbox** e completa l’OAuth nel browser.
4. Su dispositivo mobile torna in Mindwtr. Esegue subito la prima sincronizzazione; quando riesce, Dropbox viene salvato e la sincronizzazione si attiva da sola.
5. Su computer usa **Testa connessione**, poi esegui **Sincronizza**.

Dopo la prima sincronizzazione controlla che la cartella dell’app esista in Dropbox:

- `/Apps/Mindwtr/data.json`
- `/Apps/Mindwtr/attachments/`

---

## Configurazione per chi compila da sé

Se compili Mindwtr da solo, devi fornire una chiave di app Dropbox al momento della compilazione.

### 1. Crea l’app Dropbox

Nella App Console di Dropbox:

- App type: **Scoped access**
- Access type: **App folder**
- Scopes: `files.content.read`, `files.content.write`, `files.metadata.read`
- Attiva il flusso public client / PKCE

### 2. Aggiungi gli URI di reindirizzamento

- Dispositivi mobili: `mindwtr://redirect`
- Computer: `http://127.0.0.1:53682/oauth/dropbox/callback`

### 3. Inserisci la chiave dell’app durante la compilazione

- Computer: `VITE_DROPBOX_APP_KEY=<your_app_key>`
- Dispositivi mobili: `DROPBOX_APP_KEY=<your_app_key>`

Per le versioni per il Mac App Store, il callback OAuth su computer usa un ascolto locale di loopback su `127.0.0.1:53682`, quindi i permessi (entitlement) dell’app devono comprendere `com.apple.security.network.server`.

Nei flussi di CI e di rilascio imposta come variabili o segreti del repository:

- `VITE_DROPBOX_APP_KEY`
- `DROPBOX_APP_KEY`

---

## Risoluzione dei problemi

### `Invalid redirect_uri`

Controlla che l’URI mostrato in Mindwtr corrisponda esattamente a quello nelle impostazioni dell’app Dropbox.

### HTTP 401 / token non valido

Il token è scaduto o revocato, oppure è stato emesso per un’altra chiave di app. Ricollega Dropbox.

### Nelle impostazioni non c’è l’opzione Dropbox

Probabilmente la tua versione ha Dropbox disattivato (succede spesso nelle versioni FOSS) oppure manca la chiave dell’app inserita durante la compilazione.

### L’app sembra collegata ma la sincronizzazione non parte

Usa prima **Testa connessione**. Se riesce, esegui **Sincronizza** e controlla i log in [Diagnostica e log](/it/data-sync/diagnostics-logs).

### «Impossibile raggiungere il server di sincronizzazione» mentre sei online

Su dispositivo mobile compare questo messaggio quando il dispositivo dichiara una rete funzionante ma le richieste di Mindwtr verso Dropbox continuano a non riuscire. La sincronizzazione scarica e carica tramite `content.dropboxapi.com`, mentre **Testa connessione** raggiunge solo `api.dropboxapi.com`, quindi la prova può riuscire mentre la sincronizzazione no. Controlla che Mindwtr possa usare i dati cellulare (Impostazioni di iOS > Cellulare) e se una VPN, un filtro DNS o un firewall bloccano il traffico dell’app.

---

## Sicurezza e privacy

- Mindwtr chiede solo l’accesso alla cartella App, non l’accesso completo all’account Dropbox.
- I token OAuth sono salvati in locale sul dispositivo.
- Lo sviluppatore di Mindwtr non fa da intermediario per le richieste a Dropbox e non riceve il tuo token Dropbox.

Vedi:

- [Dati e sincronizzazione](/it/data-sync/)
- [Informativa sulla privacy](https://mindwtr.app/privacy)
