# Catturare gli elementi di lavoro di Jira

Mindwtr non ha un client Jira integrato, e non è previsto. Un’integrazione con Jira Cloud supportata come si deve vorrebbe dire registrare e gestire un’applicazione OAuth e stare dietro per sempre ai cambiamenti delle API e delle regole di Atlassian, per un solo sistema di tracciamento tra tanti. Per un’app GTD personale non conviene.

Catturare gli elementi di lavoro nella tua Inbox, però, è proprio lo scopo della cattura GTD, e l’automazione di Jira può alimentare Mindwtr con strumenti che esistono già. Questa pagina mostra tre ricette, da quella senza codice a un piccolo script.

Pagine collegate: [Cattura via email](/it/power-users/email-capture), [API locale](/it/power-users/local-api), [API cloud](/it/developers/cloud-api)

Sono tutte catture in una sola direzione, non una sincronizzazione. Un’attività catturata contiene la chiave della issue, il riassunto e un link a Jira; completare l’attività in Mindwtr non cambia lo stato della issue in Jira, e le modifiche in Jira non toccano le attività già catturate. Elabori l’elemento catturato come qualsiasi altra voce della Inbox, e il link ti riporta a Jira quando è il momento di lavorarci. (Nei passaggi qui sotto i nomi dei menu sono quelli dell’interfaccia inglese di Jira.)

## Un’email per ogni issue, con Jira Automation

La strada senza codice. Jira ti manda un’email per ogni elemento di lavoro che corrisponde, e la [cattura via email](/it/power-users/email-capture) integrata in Mindwtr trasforma ogni messaggio in un’attività nella Inbox. Niente di nuovo da ospitare, e la casella di posta tiene in coda le catture mentre il computer è spento.

1. Configura la [cattura via email](/it/power-users/email-capture) in Mindwtr per computer, controllando una cartella dedicata come `Mindwtr`
2. In Jira apri **Project settings → Automation** (o l’automazione globale) e crea una regola
3. Scegli un attivatore che corrisponda a «mi è arrivato un elemento di lavoro»: **Issue created**, **Issue assigned** o un cambio di stato
4. Se vuoi, aggiungi una **JQL condition** per restringere la regola, per esempio `assignee = currentUser() AND project = ABC`
5. Aggiungi un’azione **Send email** verso il tuo indirizzo, con oggetto <span v-pre>`{{issue.key}} - {{issue.summary}}`</span> e un testo che contiene <span v-pre>`{{issue.url}}`</span> più i campi che vuoi nella descrizione dell’attività
6. Nel tuo programma di posta aggiungi una regola che sposta quei messaggi nella cartella controllata

Ogni evento che corrisponde produce un’email, e ogni email diventa un’attività nella Inbox con un titolo come `ABC-123 - Fix the login redirect` e il link nella descrizione.

Usa una regola di Automation invece di un abbonamento a un filtro salvato: gli abbonamenti mandano un riepilogo periodico con tutti i risultati attuali in un solo messaggio, che diventerebbe un’unica attività poco utile. Automation si attiva una volta per ogni elemento di lavoro.

## Inviare direttamente al tuo server, con Send web request

Se usi il [server cloud self-hosted](/it/power-users/docker-deployment), Jira può fare a meno dell’email. L’azione di automazione **Send web request** invia ogni elemento di lavoro a [`POST /v1/tasks`](/it/developers/cloud-api), e i tuoi dispositivi ricevono l’attività alla sincronizzazione successiva.

1. Crea la stessa regola di Automation descritta sopra: attivatore, poi un’eventuale condizione JQL
2. Aggiungi un’azione **Send web request**: metodo `POST`, URL `https://your-server.example/v1/tasks`
3. Aggiungi le intestazioni `Authorization: Bearer <your token>` (segna il valore come nascosto) e `Content-Type: application/json`
4. Imposta il corpo su **Custom data** con il JSON qui sotto

```json
{
  "title": "{{issue.key}} - {{issue.summary.jsonEncode}}",
  "props": { "description": "{{issue.url}}" }
}
```

La funzione `.jsonEncode` mette l’escape alle virgolette e agli altri caratteri che un riassunto può contenere, così il corpo della richiesta resta un JSON valido. La regola funziona nel cloud di Atlassian, quindi la cattura funziona anche con tutti i tuoi computer spenti, ed escono da Jira solo i campi che scegli.

## Uno script, quando vuoi il pieno controllo

Qualsiasi cosa possa chiamare l’API REST di Jira e fare una richiesta HTTP può fare da ponte: uno script pianificato con cron, n8n, Node-RED o Zapier. I token API di Atlassian sono pensati proprio per questo tipo di script personale. L’esempio qui sotto interroga periodicamente una query JQL e cattura i nuovi elementi di lavoro, ricordando quelli già inviati:

```bash
#!/usr/bin/env bash
set -euo pipefail
JIRA="https://your-company.atlassian.net"
JQL='assignee = currentUser() AND created >= -1d'
SEEN="$HOME/.cache/jira-mindwtr-seen"
touch "$SEEN"

curl -s -u "you@company.example:$JIRA_TOKEN" \
  "$JIRA/rest/api/3/search/jql" --get \
  --data-urlencode "jql=$JQL" --data-urlencode "fields=summary" |
jq -r '.issues[] | "\(.key)\t\(.fields.summary)"' |
while IFS=$'\t' read -r key summary; do
  grep -qxF "$key" "$SEEN" && continue
  curl -s -X POST "https://your-server.example/v1/tasks" \
    -H "Authorization: Bearer $MINDWTR_TOKEN" \
    -H "Content-Type: application/json" \
    -d "$(jq -n --arg t "$key - $summary" --arg d "$JIRA/browse/$key" \
          '{title: $t, props: {description: $d}}')" > /dev/null
  echo "$key" >> "$SEEN"
done
```

Senza un server cloud, punta lo stesso script all’[API locale](/it/power-users/local-api) dell’app per computer: `http://127.0.0.1:3456/tasks`, con lo stesso schema di token bearer, mentre l’app per computer è in esecuzione.

## Altri sistemi di tracciamento

Qui niente è specifico di Jira, a parte i valori dinamici. GitHub, GitLab, Linear e la maggior parte degli altri sistemi di tracciamento possono mandare un’email o una richiesta HTTP quando un elemento di lavoro viene creato o assegnato, e valgono le stesse tre ricette. Se costruisci un ponte che vale la pena condividere, pubblicalo nelle [GitHub Discussions](https://github.com/dongdongbh/Mindwtr/discussions), così altri possono usarlo.
