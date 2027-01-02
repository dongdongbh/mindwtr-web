# Backup e ripristino

Mindwtr salva in locale i dati su cui lavori e ti permette di esportare backup JSON per portarli altrove, ripararli e migrarli.

Il ripristino è pensato come una **sostituzione dei dati locali**:

- Scegli un file JSON di backup
- Mindwtr lo valida prima di cambiare qualsiasi cosa
- Quando possibile, Mindwtr crea prima uno snapshot di ripristino
- Il backup scelto sostituisce l’insieme di dati locale attuale

Così il ripristino resta semplice e prevedibile. Non è un’unione: per quella usa invece **Unisci backup**.

---

## Esportare un backup

### Computer

1. Apri **Impostazioni → Dati**
2. In **Backup**, scegli **Esporta backup**
3. Salva il file JSON dove preferisci

Se il file del database sul computer è danneggiato, l’app per computer non può salvare le modifiche. Mostra un messaggio che resta sullo schermo e propone **Esporta backup**. Esporta un backup prima di chiudere Mindwtr. Il backup contiene l’ultima copia che l’app è riuscita a leggere.

Dalla v1.4.1, l’app ti avvisa anche quando non è riuscita a leggere nessuna delle tue attività. In quel caso la lista è vuota e non c’è nulla da esportare. Non aggiungere attività. Segui i passaggi qui sotto.

Alcune versioni tengono la cartella dei dati in un altro posto. La versione del Mac App Store usa `~/Library/Containers/tech.dongdongbh.mindwtr/Data/Library/Application Support/mindwtr/data/`. La versione Snap usa `~/snap/mindwtr/current/.local/share/mindwtr/`. La versione portatile per Windows usa `profile\data\` accanto a `mindwtr.exe`. Se usi uno spazio di lavoro diverso da quello predefinito, i suoi file sono in `workspaces/<id>/` dentro la cartella dei dati.

::: warning
Segui questi passaggi solo con la v1.4.1 o successiva. Nelle versioni precedenti, un avvio senza il database può eliminare le tue attività sincronizzate su tutti i dispositivi. Se la tua versione è più vecchia, aggiorna prima Mindwtr.
:::

1. Esci da Mindwtr. Se resta attivo nella tray, chiudilo da lì.
2. Apri la [cartella dei dati](/it/start/desktop-installation#data-location). Sposta `data.json` e tutti i file il cui nome comincia con `mindwtr.db` in una nuova cartella sulla scrivania. Lascia dove sono gli altri file e le altre cartelle. Conserva i file spostati finché le tue attività non sono tornate.
3. Avvia Mindwtr. La lista è vuota.
4. Se usi la sincronizzazione, aspetta che finisca. In **Impostazioni → Sincronizzazione**, **Ultima sinc.** mostra allora un nuovo orario e **Sincronizzazione completata**. Se mostra **Sincronizzazione non riuscita**, risolvi prima quel problema, poi scegli **Sincronizza ora**. Se le tue attività sono tornate, hai finito. In quel caso non ripristinare né uno snapshot né un backup: un ripristino elimina le attività più recenti su tutti i tuoi dispositivi.
5. Solo se le tue attività non tornano, ripristina uno snapshot (**Impostazioni → Sincronizzazione → Snapshot di ripristino**) o un backup (**Impostazioni → Dati → Ripristina backup**).

### Dispositivi mobili

1. Apri **Impostazioni → Dati**
2. Tocca **Esporta backup**
3. Salva o condividi il file JSON

Il formato del backup è compatibile con la struttura interna `data.json` di Mindwtr.

---

## Ripristinare da un backup

### Computer

1. Apri **Impostazioni → Dati**
2. In **Backup**, scegli **Ripristina backup**
3. Scegli un file JSON di backup di Mindwtr
4. Controlla il riepilogo e conferma il ripristino

Prima del ripristino, su computer viene creato uno snapshot dei dati nella cartella locale degli snapshot, quando è disponibile il runtime Tauri.

### Dispositivi mobili

1. Apri **Impostazioni → Dati**
2. Tocca **Ripristina backup**
3. Scegli un file JSON di backup di Mindwtr
4. Controlla il riepilogo e conferma il ripristino

Prima del ripristino, su dispositivo mobile viene salvato uno snapshot di ripristino locale nell’archivio dell’app.

---

## Unire da un backup

**Unisci backup** si trova accanto a Ripristina su entrambe le piattaforme e combina un file di backup con i tuoi dati attuali invece di sostituirli. Usa le stesse regole della sincronizzazione:

- Gli elementi presenti solo nel backup vengono aggiunti
- Dove esistono entrambe le copie, vince la più recente
- Gli elementi presenti solo su questo dispositivo restano
- Gli elementi che hai eliminato su questo dispositivo restano eliminati, anche se il backup ne contiene ancora una copia attiva

Dopo l’unione, Mindwtr indica quante attività sono state aggiunte e aggiornate. Quando possibile viene salvato prima uno snapshot di ripristino, così un’unione si può annullare come un ripristino.

Usa l’unione per riunire nella tua istanza principale una seconda istanza di Mindwtr (un telefono di lavoro, un portatile da viaggio), o per spostare modifiche tra dispositivi senza cancellare nessuna delle due parti. Usa il ripristino quando vuoi che il backup sostituisca ciò che c’è sul dispositivo.

---

## Snapshot di ripristino

Le app native per computer e dispositivi mobili creano in automatico degli snapshot di ripristino prima del ripristino di un backup e delle importazioni di dati supportate, comprese le importazioni dalle Impostazioni e la cattura in blocco di testo confermata. La versione per browser/PWA non ha una cartella locale per gli snapshot.

- **Computer**: gli snapshot compaiono in **Impostazioni → Sincronizzazione → Snapshot di ripristino**
- **Android**: gli snapshot compaiono in **Impostazioni → Sincronizzazione → Snapshot di ripristino**
- **iPhone e iPad**: dalla v1.4.0 gli snapshot compaiono in **Impostazioni → Dati → Backup → Snapshot di ripristino**. Le versioni precedenti li mostrano in **Impostazioni → Sincronizzazione → Snapshot di ripristino**

Usali quando hai ripristinato il file sbagliato o vuoi annullare un’importazione o un ripristino locale.

Gli snapshot contengono solo i dati di Mindwtr. Non possono ripristinare elementi eliminati da un’altra app, compresi i promemoria tolti da Promemoria di Apple dopo l’importazione.

---

## Regole di validazione

Prima del ripristino Mindwtr valida il file JSON scelto:

- il file deve essere un JSON valido
- deve corrispondere alla struttura dei dati di Mindwtr
- il numero di elementi e i metadati del backup vengono mostrati quando ci sono
- le differenze di versione producono avvisi invece di errori silenziosi

Se la validazione non riesce, il ripristino viene bloccato e i dati attuali restano invariati.

---

## Che cosa non fa il ripristino

- **Non** unisce il backup ai dati locali attuali (per questo c’è **Unisci backup**)
- **Non** ripristina una sola attività o un solo progetto
- **Non** ripristina i file allegati: un backup JSON contiene i metadati e il percorso di ogni allegato, mai il contenuto dei file
- **Non** sovrascrive da solo i servizi di sincronizzazione remoti fino al ciclo di sincronizzazione successivo

Se usi la sincronizzazione, pensa al ripristino come alla sostituzione, prima di tutto, dello stato locale attuale. Che cosa succede dopo dipende dal backend e da quale dispositivo sincronizza per primo.

I file allegati stanno fuori dal backup e vanno copiati a parte. Su computer si trovano in una cartella `attachments` accanto a `mindwtr.db` (la posizione per ogni sistema è in [Dati e sincronizzazione](/it/data-sync/)). Fai un backup di quella cartella insieme al JSON, altrimenti un ripristino riporta voci di allegati che puntano a file che non hai più. Che cosa è salvato e dove è spiegato in [Allegati](/it/use/attachments).

---

## Ripristino e sincronizzazione

Un ripristino è considerato una decisione voluta, non una modifica in più da unire:

- Gli elementi contenuti nel backup vengono riscritti con una revisione più alta di quella presente sul server, così la versione ripristinata vince l’unione successiva
- Gli elementi che il dispositivo che ripristina conosceva ma che il backup non contiene vengono segnati come eliminati, così il server non li restituisce alla sincronizzazione successiva

È questo secondo punto a rendere definitivo un ripristino. Senza di esso, tutto ciò che è stato creato dopo il backup esisterebbe ancora sul server, e la sincronizzazione successiva leggerebbe la sua assenza come un elemento nuovo e lo ripristinerebbe.

Gli elementi che questo dispositivo non aveva mai visto vengono lasciati stare. Se un altro dispositivo ha creato attività mentre questo era offline, ripristinare qui un backup non le elimina.

Poiché ora un ripristino propaga quelle eliminazioni a tutti i dispositivi sincronizzati, ripristina su un dispositivo e lascialo sincronizzare prima di usare gli altri.

---

## Suggerimenti

- Oltre alla sincronizzazione, fai periodicamente esportazioni manuali
- Ripristina solo da backup di cui ti fidi
- Se usi la sincronizzazione con file, aspetta che il `data.json` giusto abbia finito di replicarsi prima di sincronizzare un altro dispositivo

Vedi anche [Dati e sincronizzazione](/it/data-sync/).
