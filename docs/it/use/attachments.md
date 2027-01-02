# Allegati (file, link, audio)

Mindwtr ti permette di allegare file e link ad **attività** e **progetti**. Gli allegati sono facoltativi e, se la sincronizzazione è attiva, si sincronizzano tra i dispositivi.

## Titoli delle pagine automatici

Da Mindwtr 1.4.0, se salvi un solo indirizzo web nella cattura rapida, Mindwtr conserva il link originale e recupera in background il titolo della pagina. Su dispositivo mobile ha la precedenza il titolo fornito dall’app da cui condividi. Quando aggiungi un URL semplice agli allegati di un’attività, cambia solo l’etichetta del link. Puoi rinominare entrambi a mano.

Il recupero contatta direttamente il sito collegato. Disattiva **Recupera i titoli delle pagine** in Impostazioni › GTD su computer o in Impostazioni › Generali su dispositivo mobile, sui dispositivi in cui preferisci tenere privati i link. La cattura offline funziona comunque. Nel browser, il sito deve consentire le richieste cross-origin perché il titolo compaia.

---

## Che cosa puoi allegare

- **File** (PDF, immagini, documenti, ecc.)
- **Link** (URL, pagine web, link di riferimento)
- **Note audio** (quando «Salva allegati audio» è attivo)
- **Note di Obsidian** su computer, quando l’integrazione con Obsidian è attiva

### Browser / PWA

Il caricamento di file dal browser online funziona con **Mindwtr Cloud self-hosted** quando la crittografia della sincronizzazione è disattivata. Puoi selezionare o trascinare file in un’attività, incollare un’immagine nella cattura rapida o nella descrizione di un’attività. Gli altri backend restano non supportati; Mindwtr non cambia il tuo backend e non disattiva la crittografia.

I file restano nella bozza fino a **Salva**, con un **limite di 50 MiB per file**; il tuo server o proxy può imporre un limite più basso. Se un caricamento non riesce, tieni aperta la bozza e riprova o togli quel file. La cattura di solo testo funziona anche offline. Chiudere la scheda fa perdere i file scelti e non salvati. Una sincronizzazione dell’attività non riuscita non porta la pulizia della bozza a eliminare file già usati dall’attività salvata.

Dopo il salvataggio, sincronizza e apri l’allegato su un altro dispositivo aggiornato. Le installazioni su origini diverse devono consentire tramite CORS i caricamenti autenticati, compreso PUT e le sue intestazioni. Un salvataggio interrotto può lasciare sul server file inutilizzati; non avviare la pulizia degli orfani sul server finché tutti i dispositivi non hanno sincronizzato, perché non può vedere i riferimenti salvati solo su un dispositivo offline.

Dalla v1.3.9, aprire un allegato del cloud nel browser mostra l’anteprima di PDF, immagini raster, audio, video e testo semplice. HTML, SVG, XHTML, XML e i tipi sconosciuti vengono invece scaricati. I link di attività, progetti e Inbox rifiutano i protocolli del browser che eseguono codice.

---

## Aggiungere allegati

### Computer

- Apri un’attività o un progetto.
- In **Allegati**, fai clic su **Aggiungi file** o **Aggiungi link**.
- Oppure trascina i file dal gestore di file su un editor di attività aperto per allegarli.
- Per i link, incolla un URL o il percorso di un file locale.
- Negli allegati delle attività, **Allega nota Obsidian** compare solo dopo che hai attivato l’integrazione con Obsidian.
- Incolla un’immagine, per esempio una schermata, nella descrizione di un’attività. Mindwtr la salva come allegato e la mostra nella descrizione.
- Incolla una parte di un’email o di una pagina web nella descrizione di un’attività. Dalla v1.4.1, Mindwtr ne conserva in Markdown i link, il grassetto e il corsivo, gli elenchi, i titoli e le citazioni. Le immagini dentro il testo copiato vengono salvate come allegati e mostrate al loro posto. Le immagini caricate dal web non vengono scaricate: restano come link, e i pixel di tracciamento vengono tolti. Anche le note dei progetti e delle sezioni conservano le immagini, come allegati del progetto. Nell’elaborazione della Inbox, le immagini incollate nelle note diventano allegati dell’elemento. Premi **Ctrl+Shift+V** (**Cmd+Shift+V** su macOS) per incollare solo il testo semplice.

Dalla v1.3.9, su computer i documenti e le cartelle locali supportati si aprono normalmente. File eseguibili, script, collegamenti, pacchetti di applicazioni e tipi di file sconosciuti aprono invece la cartella che li contiene, senza avviarli. I percorsi di rete e di dispositivo vengono rifiutati; se serve, copia il file in locale e allegalo. Questi controlli usano il file vero, non il titolo mostrato dall’allegato.

### Dispositivi mobili

- Apri un’attività.
- Usa **Aggiungi allegato** per scegliere un file o aggiungere un link.
- Incolla un’immagine, oppure una parte di un’email o di una pagina web, nella descrizione di un’attività. Un’immagine incollata viene salvata come allegato e mostrata nella descrizione. Il testo incollato conserva in Markdown i link, il grassetto e il corsivo, gli elenchi, i titoli e le citazioni. Le immagini dal web diventano link e non vengono scaricate. Un’immagine incorporata nel testo copiato viene tralasciata.
- Le note audio vengono aggiunte da sole se registri una cattura vocale e **Salva allegati audio** è attivo.

**Aggiungi link**, su computer e dispositivi mobili, accetta più link incollati insieme, uno per riga. Su dispositivo mobile incolla URL; su computer sono accettati anche percorsi di file locali. Le righe vuote vengono ignorate e i link mantengono l’ordine in cui li hai incollati. Se una riga non è valida, non viene aggiunto nessun link: un messaggio di errore indica quella riga e il testo incollato resta lì, così puoi correggerlo. In una bozza di attività usa come al solito **Salva** o **Annulla**. Un singolo percorso di file su computer può comunque contenere spazi.

### Copie e link

- **Aggiungi file** salva una copia del file nell’archivio di Mindwtr. L’allegato continua a funzionare anche se in seguito il file originale viene spostato, rinominato o eliminato. Togliere l’allegato elimina la copia di Mindwtr, non il file originale.
- **Aggiungi link** salva un riferimento. Incolla un URL o, su computer, il percorso di un file locale (oppure usa **Collega a file…** per sceglierlo), quando vuoi fare riferimento a un file senza copiarlo. Un link a un percorso si rompe se il file viene spostato, come ci si aspetta da un link.
- Ogni riga degli allegati mostra di che tipo è: una graffetta indica che Mindwtr ha una copia del file, un’icona a forma di link indica un riferimento (il suggerimento mostra la destinazione completa).
- Gli allegati di file aggiunti su computer prima della v1.1.0 fanno riferimento al percorso originale invece di conservarne una copia (mostrano l’icona del link); allega di nuovo il file per trasformarlo in una copia.
- **I file allegati non sono dentro un backup JSON.** Il backup salva solo i metadati e il percorso di ogni allegato; su computer le copie stanno in una cartella `attachments` accanto a `mindwtr.db`, e devi copiare quella cartella a parte. Vedi [Backup e ripristino](/it/data-sync/backup-restore).

---

## Allegati audio

Quando attivi **Salva allegati audio** (Impostazioni → Generali), Mindwtr conserva la nota vocale originale insieme alla trascrizione. È utile se vuoi riascoltare o condividere la registrazione in seguito.

### Dipendenze per la riproduzione audio su Linux

Su Linux la riproduzione audio usa **GStreamer**. Se vedi errori come `autoaudiosink not found`, installa i plugin di GStreamer:

**Arch / Manjaro**
```bash
sudo pacman -S gstreamer gst-plugins-base gst-plugins-good gst-plugins-bad gst-plugins-ugly gst-libav
```

**Debian / Ubuntu / Mint**
```bash
sudo apt install gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly gstreamer1.0-libav
```

**Fedora** (per alcuni codec serve RPM Fusion)
```bash
sudo dnf install gstreamer1-plugins-base gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugins-ugly gstreamer1-libav
```

## Come si sincronizzano

- I metadati degli allegati si sincronizzano con attività e progetti.
- I file veri e propri si sincronizzano dopo i metadati.
- Un allegato non è una fotografia scattata una volta sola: se modifichi il file dopo averlo allegato, il nuovo contenuto si propaga. A ogni ciclo di sincronizzazione Mindwtr controlla se i file coinvolti hanno cambiato data di modifica e dimensione, conferma una modifica reale con un hash del contenuto, carica di nuovo quel file e gli altri dispositivi lo riscaricano.
- Il rilevamento delle modifiche ai file **collegati** (con un percorso esterno) è pensato prima di tutto per il computer. I telefoni riscaricano i file aggiornati con ogni backend, ma rilevano le proprie modifiche solo ai file nell’archivio dell’app, con la sincronizzazione tramite file, WebDAV e iCloud.
- Se due dispositivi modificano lo stesso file prima di sincronizzare, vince l’ultima modifica sull’intero file: la modifica più recente sostituisce quella precedente, senza unire nulla dentro il file.
- Se un file manca in locale, l’allegato resta visibile e può essere riscaricato quando è disponibile.
- La pulizia controlla i riferimenti noti al dispositivo attuale. Se un altro dispositivo non ha ancora sincronizzato, i file allegati condivisi sul server non vengono contati a livello globale.

> Suggerimento: i file grandi possono rallentare la sincronizzazione. Quando puoi, preferisci allegati più piccoli o dei link.

---

## Pulizia

Mindwtr ripulisce gli **allegati orfani** (file non più usati da nessuna attività o progetto). La pulizia elimina le copie locali e i metadati di sincronizzazione. I backend con eliminazione per versioni, come WebDAV, possono eliminare anche l’oggetto sul server.

- Computer: puoi avviare la pulizia anche a mano in **Impostazioni → Dati → Pulizia allegati**.
- Dispositivi mobili: la pulizia avviene da sola durante la sincronizzazione.

La sincronizzazione tramite file conserva nella cartella condivisa, anche dopo la pulizia, le generazioni immutabili degli allegati, perché un dispositivo rimasto indietro potrebbe ancora usarle. Questo protegge i dati degli allegati, ma la cartella può crescere nel tempo. Per recuperare spazio, fai una copia a livello di file system dell’intera cartella condivisa della sincronizzazione, compresi `data.json` e `attachments/`, e conserva la copia fuori dal servizio di sincronizzazione. Lascia che tutti i dispositivi finiscano di sincronizzare prima di eliminare i file di generazione che hai verificato essere superati. Non eliminare altri file di sincronizzazione di Mindwtr né una generazione che non sai riconoscere.

---

## Pagine collegate

- [Dati e sincronizzazione](/it/data-sync/)
- [Guida per computer](/it/use/desktop)
- [Guida per dispositivi mobili](/it/use/mobile)

## Link a UpNote

Puoi aggiungere il link a una nota di UpNote con **Aggiungi link**, oppure usare un link Markdown esplicito nella descrizione di un’attività o nelle note di un progetto:

```md
[Note della riunione](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr apre il link solo quando fai clic o tocchi. UpNote deve essere installato su quel dispositivo. Se l’apertura non riesce, Mindwtr offre **Copia link**, così puoi continuare a usare l’indirizzo originale. Mindwtr salva il link; la nota e la sua sincronizzazione le gestisce UpNote.
