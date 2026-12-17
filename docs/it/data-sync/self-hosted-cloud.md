# Mindwtr Cloud self-hosted

Mindwtr Cloud è l’opzione di sincronizzazione self-hosted per chi vuole un server specifico per Mindwtr invece di una sincronizzazione basata su un provider. Il backend cloud self-hosted di Mindwtr è un piccolo server di sincronizzazione in `apps/cloud`; è un endpoint di sincronizzazione per i client su computer e dispositivi mobili, non l’interfaccia dell’app Mindwtr.

## Quando usarlo

Usa il cloud self-hosted se:

- Vuoi un endpoint di sincronizzazione dedicato a Mindwtr
- Ti trovi a tuo agio a installare e aggiornare un piccolo server
- Vuoi essere tu il titolare dell’account di hosting, della posizione dei dati e dei controlli di accesso

Se ti basta una sincronizzazione basata su file, [WebDAV](/it/data-sync/webdav) potrebbe essere più semplice.

## Riferimenti principali

- Usa [Dati e sincronizzazione](/it/data-sync/) per scegliere un backend di sincronizzazione e configurare il client.
- Usa [Installazione del cloud](/it/data-sync/cloud-deployment) per la configurazione del server, la gestione e le variabili d’ambiente.
- Usa [API cloud](/it/developers/cloud-api) per i dettagli degli endpoint `/v1`.
- Usa [Installazione con Docker](/it/power-users/docker-deployment) se vuoi installarlo con Docker.


## Per orientarsi

- Il backend cloud self-hosted salva uno spazio JSON separato per ogni token bearer.
- I client puntano all’URL di base `/v1` e sincronizzano tramite `GET /v1/data` e `PUT /v1/data`.
- `/v1/data` è il contratto di sincronizzazione di riferimento; le rotte per attività, progetti, ambiti, sezioni, ricerca e allegati sono API di comodo facoltative.
- Le API degli allegati sono sotto `/v1/attachments/...`.
- Installalo dietro HTTPS e tratta il token bearer come una password.
- HTTPS è obbligatorio per gli URL pubblici. HTTP è accettato solo per destinazioni locali o private come `localhost`, `127.0.0.1`, `10.x.x.x`, da `172.16.x.x` a `172.31.x.x`, `192.168.x.x`, gli indirizzi IPv6 di loopback o privati, `*.local` e `*.home.arpa`.

## Com’è fatta un’installazione

Un’installazione tipica comprende:

- Il server Mindwtr Cloud
- Un database o un archivio persistente
- HTTPS davanti al server
- Un URL del server configurato in ogni client Mindwtr
- Un token o una credenziale che crei per la tua installazione

## Passi per configurarlo

1. Esporta un backup dal tuo dispositivo principale.
2. Installa il server seguendo le istruzioni attuali del repository di Mindwtr.
3. Controlla che l’endpoint di stato del server risponda in HTTPS.
4. Configura Mindwtr con l’URL del tuo server e la credenziale.
5. Esegui una sincronizzazione manuale e verifica che gli stessi dati compaiano su un secondo dispositivo.

## Abbonamento al calendario

Un server self-hosted può pubblicare un feed iCalendar in sola lettura con le tue attività pianificate e le scadenze, così qualsiasi app di calendario può abbonarsi.

1. In Mindwtr per computer apri Impostazioni, poi Sincronizzazione, con Self-hosted selezionato.
2. In Abbonamento al calendario scegli **Genera URL**.
3. Copia l’URL e aggiungilo come calendario in abbonamento nella tua app di calendario.

Il feed mostra ciò che mostra la vista Calendario: le attività pianificate all’orario di inizio, le scadenze come eventi di tutto il giorno nella data di scadenza, e nulla di ciò che è completato, archiviato, di riferimento, eliminato o in un progetto non attivo. Gli eventi contengono solo il titolo dell’attività: descrizioni, checklist, allegati, tag e progetti non vengono mai pubblicati.

::: warning Chiunque abbia l’URL può leggere il feed
L’URL è l’unica credenziale; non c’è una password. Condividilo come condivideresti un link segreto, e scegli **Rigenera** per rendere non valido il vecchio URL oppure **Revoca** per togliere del tutto il feed.
:::

Il feed è in sola lettura. Modificare un evento nella tua app di calendario non cambia l’attività in Mindwtr, e non si tratta di CalDAV: il feed va in una sola direzione.

::: warning Tieni i segreti dell’installazione fuori da git
Conserva i token del server, gli URL del database e le credenziali dei provider nella tua piattaforma di hosting o in un gestore di segreti locale. Non metterli in un repository.
:::

::: tip Server su un indirizzo della rete locale (home lab, reverse proxy)
Quando l’URL del server punta a un indirizzo della rete locale, i dispositivi Apple chiedono il permesso per la rete locale al primo contatto; approva la richiesta oppure attiva Mindwtr in seguito in Privacy e sicurezza, poi Rete locale. Se l’app per Mac non mostra mai la richiesta e non raggiunge il server, aggiornala: le versioni precedenti alla v1.1.5 non dichiaravano il permesso, quindi macOS 15 e successivi negavano gli indirizzi locali senza avvisare.
:::

