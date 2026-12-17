# Sincronizzazione iCloud

Mindwtr supporta un backend di sincronizzazione nativo **iCloud / CloudKit** per i dispositivi Apple su cui è disponibile il modulo nativo.

## Disponibilità

- **iPhone / iPad:** supportato tramite il backend di sincronizzazione nativo `iCloud` in **Impostazioni → Sincronizzazione**
- **Android:** non supportato
- **Windows / Linux:** non supportato
- **macOS:** supportato tramite il backend di sincronizzazione nativo `iCloud` in **Impostazioni → Sincronizzazione**

## Che cosa sincronizza

Il backend nativo iCloud sincronizza gli stessi dati GTD principali degli altri backend strutturati:

- attività
- progetti
- sezioni
- ambiti
- metadati degli allegati
- file allegati, tramite gli asset di CloudKit
- gruppi di impostazioni sincronizzate

Usa record e asset di CloudKit nel tuo account Apple invece di un file `data.json` e di una cartella `attachments/` scelti da te.

## Configurazione

1. Accedi con lo stesso ID Apple sui dispositivi che vuoi sincronizzare.
2. Controlla che iCloud sia attivo per Mindwtr su quei dispositivi.
3. In Mindwtr sul tuo dispositivo Apple, apri **Impostazioni → Sincronizzazione**.
4. Scegli **iCloud** come backend di sincronizzazione.
5. Esegui una sincronizzazione per caricare o ricevere i tuoi dati.

Dopo la configurazione Mindwtr continua a usare il normale flusso di unione basato sui dati in locale e, quando disponibili, può reagire alle notifiche di modifica di CloudKit.

## Note sulle piattaforme

- Se una versione non Apple trova un vecchio valore di backend `cloudkit`, Mindwtr torna a `Off` invece di mostrare un’opzione iCloud che non funziona.
- Chi usa macOS può comunque usare **iCloud Drive + sincronizzazione con file**, se preferisce un flusso basato su una cartella al backend nativo CloudKit.
- Anche la sincronizzazione nativa degli allegati con iCloud è solo per Apple. Le configurazioni con piattaforme miste devono usare un backend multipiattaforma se gli allegati devono passare tra dispositivi Apple e non Apple.
- Se ti serve un backend multipiattaforma tra dispositivi Apple e non Apple, usa **WebDAV**, **Mindwtr Cloud**, **Dropbox** (nelle versioni compatibili) o la **sincronizzazione con file**.

## Quando usarla

Usa la sincronizzazione nativa iCloud quando:

- tutti i dispositivi coinvolti fanno parte del mondo Apple
- vuoi una configurazione più semplice che scegliere e mantenere una cartella condivisa
- non ti servono client Android / Windows / Linux nella stessa rete di sincronizzazione

Se ti serve una sincronizzazione tra piattaforme diverse, vedi [Dati e sincronizzazione](/it/data-sync/).
