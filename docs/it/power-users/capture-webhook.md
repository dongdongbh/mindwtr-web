# Webhook di cattura

Il webhook di cattura trasforma una nota vocale o un pezzo di testo in un’attività nella Inbox. Qualsiasi dispositivo, app o script che può inviare una richiesta HTTP invia il testo, e se vuoi una registrazione audio, al tuo server cloud. Il server crea l’attività, allega l’audio, e i tuoi dispositivi ricevono entrambi alla sincronizzazione successiva.

Serve il [server cloud self-hosted](/it/power-users/docker-deployment). Se usi Mindwtr senza un server, cattura invece dal menu Condividi del telefono o con Siri.

## L’endpoint

```text
POST /v1/capture
```

Ogni richiesta porta lo stesso token bearer del resto dell’API, in un’intestazione `Authorization: Bearer <token>`. Il corpo può essere `multipart/form-data`, `application/json` con gli stessi nomi di campo, oppure `text/plain`, dove tutto il corpo è la trascrizione. Solo `multipart/form-data` può contenere audio: le richieste JSON e di testo semplice sono solo testo, e un campo `audio` dentro un JSON viene ignorato. I campi sconosciuti vengono ignorati.

### Solo testo

```bash
curl -X POST https://your-server.example/v1/capture \
  -H "Authorization: Bearer $MINDWTR_TOKEN" \
  -H "Content-Type: text/plain" \
  --data "Call the dentist about the crown"
```

### Audio con trascrizione

```bash
curl -X POST https://your-server.example/v1/capture \
  -H "Authorization: Bearer $MINDWTR_TOKEN" \
  -F "transcription=Call the dentist about the crown" \
  -F "audio=@note.m4a" \
  -F "recordedAt=1756900000000" \
  -F "client=Pebble Index 01"
```

## Campi

| Campo | Che cosa fa |
| --- | --- |
| `transcription` | Il testo catturato. La prima riga diventa il titolo dell’attività, e tutto il testo diventa la descrizione. `text` e `title` sono accettati come altri nomi per lo stesso campo. |
| `audio` | La registrazione da allegare all’attività. Si sincronizza con i tuoi dispositivi come ogni altro allegato. Viene letto solo da una richiesta `multipart/form-data`. |
| `recordedAt` | Quando è avvenuta la cattura, in millisecondi epoch o come data e ora ISO 8601. Diventa la data di creazione dell’attività quando è valida e non è nel futuro. |
| `client` | Una breve etichetta del dispositivo o dell’app che ha inviato la cattura. Viene accettata e ignorata, così mittenti come l’app Pebble continuano a funzionare. |
| `captureId` | Facoltativo. Un UUID scelto dal mittente per questa cattura; diventa l’id della nuova attività. Se rimandi lo stesso valore in un nuovo tentativo, il server risponde `200` con `"replayed": true` e non aggiunge nulla. Un valore malformato viene rifiutato con `400`. |

Invia almeno uno tra `transcription` e `audio`. La registrazione può essere m4a, mp4, aac, mp3, wav, ogg o webm.

## Risposte

| Stato | Significato |
| --- | --- |
| `201` | L’attività è stata creata. Il corpo della risposta è la nuova attività. |
| `400` | Non è stata inviata né una trascrizione né un file audio. |
| `401` | Il token manca o è sbagliato. |
| `413` | La richiesta supera il limite di dimensione del server: un audio oltre il limite degli allegati, o una trascrizione oltre il limite del testo. |
| `415` | Il tipo di file audio non è supportato. |

## Token solo per la cattura

Un dispositivo che cattura soltanto non dovrebbe avere un token che può leggere, cambiare ed eliminare tutto nel tuo account. Un token solo per la cattura è un secondo segreto per lo stesso account. Il server lo accetta su `POST /v1/capture` e da nessun’altra parte.

Crealo con il tuo token completo. L’etichetta `label` è facoltativa. La risposta mostra il token una sola volta. Il server non lo salva mai in chiaro, quindi copialo subito.

```bash
curl -X POST https://your-server.example/v1/capture-tokens \
  -H "Authorization: Bearer $MINDWTR_TOKEN" \
  -H "Content-Type: application/json" \
  --data '{"label":"Pebble ring"}'
```

```json
{
  "id": "6f1c2d1e-8a4b-4c3e-9f2a-1b2c3d4e5f60",
  "token": "mwc_…",
  "label": "Pebble ring",
  "createdAt": "2026-09-06T10:12:00.000Z"
}
```

Elenca i token dell’account. La risposta contiene `id`, `label` e `createdAt` per ogni token, senza segreti.

```bash
curl https://your-server.example/v1/capture-tokens \
  -H "Authorization: Bearer $MINDWTR_TOKEN"
```

Revocane uno indicando il suo `id`.

```bash
curl -X DELETE https://your-server.example/v1/capture-tokens/<id> \
  -H "Authorization: Bearer $MINDWTR_TOKEN"
```

- Un token solo per la cattura funziona solo su `POST /v1/capture`. Lì si comporta esattamente come il token completo: stessi formati del corpo, stesse risposte, stesso limite di richieste dell’account. Tutte le altre rotte rispondono `403`.
- Un account può avere fino a 20 token solo per la cattura.
- In modalità elenco dei consentiti, un token solo per la cattura smette di funzionare quando il token completo dell’account viene tolto dall’elenco.

## Pebble Index 01

L’app Pebble Index 01 invia le note vocali esattamente in questo formato e permette di aggiungere intestazioni personalizzate alla richiesta. Quindi non serve codice: compili solo due impostazioni.

1. Apri l’app Pebble sul telefono e vai nelle impostazioni del webhook per le note vocali
2. Imposta come URL del webhook `https://your-server.example/v1/capture`, con l’indirizzo del tuo server al posto dell’esempio
3. Aggiungi un’intestazione della richiesta chiamata `Authorization` con il valore `Bearer <token>`, usando un token solo per la cattura della sezione qui sopra. Funziona anche il token completo, ma per un dispositivo che registra soltanto note il token solo per la cattura è la scelta più sicura
4. Registra una nota sull’orologio. Arriva nella tua Inbox alla sincronizzazione successiva, con la trascrizione come attività e la registrazione allegata

## Altri dispositivi e automazioni

Qui niente è specifico di Pebble. Qualsiasi cosa possa fare una richiesta HTTP POST funziona allo stesso modo:

- **Comandi Rapidi di iOS e Apple Watch**: un’azione *Ottieni contenuto dell’URL*, metodo POST, con l’intestazione e un campo di testo. Vedi la ricetta [Catturare da Apple Watch](/it/power-users/apple-shortcuts#capture-from-apple-watch) nella pagina dei Comandi Rapidi di Apple
- **App di automazione per Android** come Tasker: un’azione HTTP Request con lo stesso URL e la stessa intestazione
- **Home Assistant**: un `rest_command` che invia il testo di un’automazione o il risultato di un assistente vocale
- **Script di shell e attività pianificate con cron**: i comandi curl qui sopra, con il token in una variabile d’ambiente

## Pagine collegate

- [API cloud](/it/developers/cloud-api)
- [Cattura via email](/it/power-users/email-capture)
- [Installazione con Docker](/it/power-users/docker-deployment)
