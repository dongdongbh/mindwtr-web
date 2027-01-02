# Processo di rilascio

Questa pagina documenta, in modo pratico, il normale flusso di rilascio di Mindwtr. È pensata per chi mantiene il progetto e lavora dal repository.

---

## File sorgente

L’automazione dei rilasci e i metadati di versione ruotano intorno a:

- `scripts/bump-version.sh`
- `scripts/update-versions.js`
- `docs/release-notes/`
- `docs/release-notes/google-play/`
- `metadata/`
- `metadata/metadata.json`
- `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
- `https://github.com/dongdongbh/mindwtr-web/tree/main/docs` per le modifiche alla documentazione pubblica
- `wiki/` è dismessa: contiene solo una pagina iniziale che rimanda al sito della documentazione; non aggiungere mai pagine di contenuto
- `.github/workflows/`
- `.github/workflows/release-rc.yml` per l’automazione delle versioni candidate al rilascio

---

## Treno di RC per i rilasci ogni due settimane

Per i normali rilasci minori ogni due settimane usa un treno di versioni candidate al rilascio (RC). Non è un programma beta generale. Una RC è la build destinata a diventare stabile, a meno che chi la prova non trovi un problema bloccante.

Usa i nomi di prerelease di SemVer:

- prima candidata: `v1.1.0-rc.1`
- correzione successiva di un problema bloccante: `v1.1.0-rc.2`
- rilascio stabile finale: `v1.1.0`

Non sostituire i file di una RC che è già arrivata ai tester. In quel caso correggi con il numero di RC successivo. Se un’esecuzione fallisce prima che GitHub pubblichi la prerelease, annullala, correggi `main`, elimina e ricrea lo stesso tag RC sul commit corretto, poi invia di nuovo il tag.

Esegui `./scripts/bump-version.sh vX.Y.Z-rc.N` per una RC. Lo script mantiene i file di versione dell’app e dei pacchetti sulla versione stabile di base (`X.Y.Z`) e scrive la versione RC completa in `apps/mobile/release-version.json` per le build FOSS senza variabili d’ambiente. Il workflow delle RC controlla entrambi i valori prima di avviare le build per le piattaforme.

### Quando usare il treno di RC

Usa il treno di RC completo per:

- i rilasci minori programmati ogni due settimane
- i rilasci con modifiche su più piattaforme
- i rilasci che toccano sincronizzazione, archiviazione, cattura, pacchetti, permessi (entitlement), metadati dell’aggiornamento o metadati degli store
- i rilasci in cui sono cambiati più file di distribuzione

Chi mantiene il progetto può saltare il treno di RC per rilasci di correzione banali, come una correzione mirata di una riga, una correzione della sola documentazione o un aggiornamento dei soli metadati che non cambia il comportamento dell’app installata. Il salto del treno va indicato esplicitamente nelle note di rilascio o nella lista di controllo del rilascio.

### Tabella dei canali RC

Pubblica le build RC solo sui canali che possono servire i tester senza creare un carico di manutenzione elevato.

| Piattaforma | Canale RC | Comportamento stabile |
| --- | --- | --- |
| Tutti i download diretti | Prerelease su GitHub | Il rilascio finale su GitHub diventa la fonte dei download stabili. |
| iOS | TestFlight | L’App Store resta il canale stabile. |
| Apple Watch | Archivio iOS nativo con Watch su TestFlight | Viene distribuita dentro l’app iOS sull’App Store. |
| Build macOS per l’App Store | TestFlight | Il Mac App Store resta il canale stabile. |
| Build Android per Play | Test interno e test aperto (`beta`) di Google Play in partenza; canali chiusi o personalizzati quando configurati | La produzione riceve il caricamento stabile. Il rilascio mette poi lo stesso bundle in ogni canale di test di Play che ha già un rilascio. |
| Linux Flatpak | Ramo beta di Flathub | I rilasci stabili vengono pubblicati sia nel ramo stabile sia in quello beta, così chi usa la beta non resta indietro. |
| Arch Linux | AUR `mindwtr-beta-bin` | Il rilascio stabile aggiorna il pacchetto beta permanente. |
| Linux Debian/Fedora | Repository APT/RPM beta | I pacchetti stabili restano in cartelle separate dei repository stabili. |
| Download diretto per Windows | Installer/portatile della prerelease su GitHub | Il rilascio finale su GitHub fornisce i download stabili. |
| Microsoft Store per Windows | Flight del pacchetto Mindwtr Beta | I rilasci stabili aggiornano il flight configurato e l’invio pubblico allo Store. |

Mantieni questi canali solo stabili, a meno che non ci sia un bisogno chiaro e l’automazione sia già pronta (dalla `1.4.0`, le ricette di build di F-Droid e IzzyOnDroid compilano l’app nativa Android in `apps/android-native`):

- F-Droid
- IzzyOnDroid
- winget
- cask stabile di Homebrew
- Chocolatey
- bucket stabile di Scoop
- repository APT/RPM stabili

I flight del Microsoft Store usano la variabile di repository `MSSTORE_FLIGHT_ID` e i secret esistenti `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET` e, facoltativo, `MS_STORE_APP_ID`. L’ID dell’app predefinito è `9N0V5B0B6FRX`. Esegui `.github/workflows/msstore-flight-id.yml` per trovare l’ID del flight. I tester iscritti ricevono gli aggiornamenti dalla normale scheda dello Store.

L’input RC `run_msstore_flight` è vero in partenza. Il workflow di Windows mantiene `run_msstore=false` per le RC e usa solo l’API di invio del flight. Rifiuta le bozze in sospeso non collegate, compresa una bozza iniziale creata in Partner Center; esamina e pubblica o scarta quella bozza del flight prima di riprovare. Non modificare in Partner Center gli invii creati tramite API. Il riepilogo del workflow registra l’ID dell’invio e lo stato di acquisizione; la certificazione e l’installazione da parte dei tester restano controlli separati.

Per recuperare un flight dello Store dopo che un rilascio è stato pubblicato, `.github/workflows/release-msstore-flight.yml` accetta un tag stabile o RC già pubblicato. Verifica il file portatile Windows esistente rispetto al digest SHA256 di GitHub e impacchetta quell’eseguibile senza modificarlo. Il percorso di invio del flight richiede un rilascio RC o stabile il cui stato di prerelease corrisponda al tag; non sostituisce i file pubblici del rilascio e non ricostruisce l’app.

Le versioni dei pacchetti dello Store usano `X.Y.(Z*100+N).0` per `X.Y.Z-rc.N`, con numeri di RC da 1 a 98, e `X.Y.(Z*100+99).0` per la versione stabile `X.Y.Z`. Ogni componente deve stare tra 0 e 65535 e il primo deve essere positivo. Per esempio, `1.3.0-rc.2` diventa `1.3.2.0`, e la stabile `1.3.0` diventa `1.3.99.0`. Per lo Store il quarto componente resta zero. I rilasci stabili aggiornano anche il flight configurato, perché gli account iscritti restano assegnati a quello. Verifica che un aggiornamento arrivato dallo Store conservi attività e allegati.

Per le build autonome di installer e versione portatile per Windows, esegui a mano **Release Windows** con `run_msstore` e `run_msstore_flight` disattivati. Scegliere un tag esistente non attiva la pubblicazione sullo Store, e queste build accettano suffissi di rilascio personalizzati come `1.3.0-rc.2a` senza applicare le regole di versione dei pacchetti dello Store. La pubblicazione pubblica sullo Store si sceglie con l’invio di un tag stabile o con una richiesta esplicita `run_msstore`; i flight beta usano `run_msstore_flight`.

Avvia il workflow da `main` per usare le sue correzioni più recenti. Il campo del tag di rilascio sceglie il codice sorgente da un tag che esiste già nello stesso repository; non crea e non invia un tag. Crea e invia prima il tag (nel tuo fork, se costruisci da un fork), poi inseriscine il nome esatto, compreso l’eventuale prefisso `v`.

### Automazione attuale delle RC

Il workflow delle RC è `.github/workflows/release-rc.yml`.

L’invio di un nuovo tag `vX.Y.Z-rc.N` avvia il workflow, che verifica il tag, le versioni stabili di base, la versione di rilascio FOSS salvata nel commit e il commit del tag prima di avviare le build per le piattaforme. Un’esecuzione fallita senza una prerelease pubblicata su GitHub si recupera eliminando e ricreando lo stesso tag sul commit corretto. Se esiste già un rilascio GitHub per quel tag, il workflow fa solo la validazione; pubblica le modifiche con il numero di RC successivo. Usa `workflow_dispatch` solo per ripetere in modo controllato un canale o per scegliere canali diversi da quelli predefiniti.

Il workflow riusa dove possibile i job di build dei canali stabili, poi crea una prerelease su GitHub con gli stessi identici file per Linux, macOS, Windows, Android e Android FOSS.

Pubblica anche le build per i tester sui canali legati agli store già collegati. Dalla `1.4.0`, le versioni candidate per i dispositivi mobili costruiscono le app native (`apps/ios-native` e `apps/android-native`), mentre la vecchia app React Native (`apps/mobile`) è ferma alla `1.3.x` (ultima versione `1.3.9`) e non avrà mai una `1.4.x`:

- Android nativa (`apps/android-native`): costruisce `mindwtr-<version>.aab` per il test interno (`internal`) e il test aperto (`beta`) di Google Play in partenza, più `mindwtr-<version>.apk` e `mindwtr-<version>-foss.apk` per la prerelease su GitHub. Nelle esecuzioni RC manuali, `play_track` sceglie altri canali di test, separati da virgole; `none` significa solo test interno. Imposta `run_play_testing=false` per saltare del tutto i caricamenti su Play.
- iOS nativa (`apps/ios-native`): costruisce l’archivio con Watch da `apps/ios-native/MindwtrNative.xcodeproj` per TestFlight, con l’invio alla revisione dell’App Store disattivato, aspetta l’elaborazione e distribuisce quella build al gruppo di test esterno configurato.
- Build macOS per l’App Store su TestFlight, con l’invio alla revisione dell’App Store disattivato.
- MSIX per Windows al flight Mindwtr Beta del Microsoft Store; le esecuzioni manuali possono disattivare questo canale.
- PR di aggiornamento del ramo beta di Flathub tramite il workflow condiviso di Flathub; le esecuzioni manuali possono disattivarlo quando il canale non è ancora pronto.
- Dopo che i file della prerelease su GitHub esistono, il workflow costruisce e convalida l’AUR `mindwtr-beta-bin`, pubblica su AUR gli stessi identici `PKGBUILD` e `.SRCINFO` e verifica l’head Git remoto.
- Aggiornamenti dei repository APT/RPM beta dopo che la prerelease su GitHub esiste; le esecuzioni manuali possono disattivarli.

Il `release.yml` stabile resta il workflow dei rilasci stabili. È protetto in modo che i tag di prerelease non pubblichino sui canali solo stabili, come la produzione di Google Play, il Microsoft Store, Snap stabile, i repository APT/RPM di Linux, Flathub stabile, AUR stabile, Scoop, winget, Homebrew o Chocolatey. Ogni job di rilascio per i dispositivi mobili compila le app native. Un tag stabile invia l’app nativa iOS alla revisione dell’App Store e al gruppo esterno di TestFlight. Invia l’app nativa Android alla produzione di Google Play e al rilascio su GitHub. I job `validate` di `release.yml` e `release-rc.yml` bloccano i tag inferiori a `v1.4.0`, quindi questi workflow non possono compilare un rilascio React Native.

`release-rc.yml` chiama `release-ios-appstore.yml` con `testflight_only`, quindi una RC va su TestFlight e mai alla revisione dell’App Store. L’archivio iOS contiene sempre l’app per Apple Watch; non c’è un job separato per caricare il Watch.

La beta di Flathub richiede il ramo beta e i permessi in `flathub/tech.dongdongbh.mindwtr`. I rilasci stabili pubblicano il pacchetto AUR `mindwtr-bin` da `release.yml` dopo la validazione in un container pulito e i controlli di proprietà. Il pacchetto `mindwtr` compilato dal sorgente è mantenuto dalla comunità e non fa parte del processo di rilascio. Le build RC pubblicano `mindwtr-beta-bin` tramite `update-aur-beta.yml`, con gli stessi controlli di sicurezza. Se AUR disattiva gli invii per manutenzione, ripeti quel canale quando gli invii riprendono.

Poiché un caricamento su Play consuma un `versionCode` Android, ogni rilascio caricato su Play ne richiede uno nuovo. Il codice è registrato nel repository in `apps/android-native/version.properties`, e lo scrive `./scripts/bump-version.sh`. Prima che partano le build Android, `scripts/ci/android-version-code-policy.js` controlla che il codice registrato superi di almeno uno il codice più alto presente in qualsiasi canale di Google Play. Se è più basso, l’esecuzione si ferma. La CI non cambia mai il codice. La build per Play e quella Android FOSS usano lo stesso codice controllato e girano in parallelo, quindi l’AAB per Play, l’APK su GitHub e l’APK FOSS condividono un unico `versionCode`.

Il test interno usa lo stesso AAB standard, non profilabile, e lo stesso `versionCode` del test aperto. I rilasci RC assegnano quell’unico caricamento a `internal` e `beta` in partenza. Un rilascio stabile viene caricato in `production`. Il workflow `promote-play-testing.yml` mette poi lo stesso bundle in ogni canale di test di Play che ha già un rilascio, così i tester non restano sull’ultima RC. Tieni separate le build standard APK e AAB. Le build profilabili caricate in passato contano ancora per il `versionCode` massimo attivo su Play.


### Calendario

I canali con tempi di revisione lunghi hanno bisogno di partire in anticipo. Usa questo calendario predefinito:

| Giorno | Azione |
| --- | --- |
| Da T-7 a T-5 | Blocco delle funzioni. Sono permessi solo correzioni di bug, note di rilascio, metadati e problemi bloccanti per il rilascio. |
| T-5 | Crea il ramo di rilascio, esegui `./scripts/bump-version.sh vX.Y.Z-rc.1`, genera note di rilascio specifiche per la RC come `docs/release-notes/X.Y.Z-rc.1.md`, e crea il tag `vX.Y.Z-rc.1` così `release-rc.yml` carica sui canali di test attivi. |
| T-4 | Esegui le prove di avvio dei file di ogni canale man mano che le build revisionate diventano disponibili. Correggi solo i problemi bloccanti. |
| T-3 | Conferma la prerelease su GitHub creata da `release-rc.yml`, verifica la PR della beta di Flathub e l’aggiornamento AUR di `mindwtr-beta-bin` se quegli input del workflow erano attivi, e annuncia la RC ai tester. |
| Da T-2 a T-1 | Smista i riscontri. Prepara una `rc.2` solo per problemi bloccanti. Il resto passa al ciclo successivo. |
| Giorno del rilascio | Crea il tag `vX.Y.Z`, pubblica la versione stabile ovunque e aggiorna alla versione stabile anche gli eventuali canali di test permanenti. |
| Da T+1 a T+2 | Tieni d’occhio blocchi dell’app, issue su GitHub, Discord, riscontri negli store e segnalazioni dei pacchetti di terze parti. Se serve, correggi con il tag di correzione successivo, come `v1.1.1` dopo `v1.1.0`. |

### Soglia dei problemi bloccanti per una rc.2

Prepara un’altra RC solo per uno di questi problemi bloccanti:

- blocco all’avvio
- perdita o corruzione di dati
- corruzione della sincronizzazione o errore di sincronizzazione ripetibile
- errore di installazione, aggiornamento, firma, permessi o pacchetto
- cattura, creazione, modifica o completamento delle attività non funzionanti
- migrazione dalla versione stabile precedente non funzionante
- regressione grave specifica di una piattaforma su un canale supportato

Tutto il resto aspetta il rilascio programmato successivo o una correzione successiva. Così il treno ogni due settimane non diventa un ciclo beta senza fine.

### Prove di avvio obbligatorie per le RC

Ogni canale di distribuzione è un ambiente diverso. La RC non è pronta finché il file di ogni canale RC non è stato avviato in un ambiente il più fedele possibile al canale, per quanto permettono la CI o le prove in locale.

Prove minime:

- avvia esattamente il file che ricevono gli utenti
- crea, modifica, completa ed elimina un’attività
- verifica che la cattura o la cattura rapida si apra e salvi
- verifica che l’app legga i dati esistenti della versione stabile precedente
- verifica che le impostazioni di sincronizzazione si aprano senza bloccarsi
- verifica, dove serve, il comportamento all’avvio legato all’aggiornamento, allo store o alla sandbox
- verifica che i log non mostrino errori fatali all’avvio

Per i canali che hanno già avuto problemi in passato, mantieni controlli specifici:

- l’APK FOSS e l’APK/AAB per Play sono insiemi di dipendenze separati
- Flatpak deve avviarsi dentro l’ambiente Flatpak
- i pacchetti AUR devono essere costruiti in un container Arch pulito prima della pubblicazione
- i pacchetti MSIX/Microsoft Store non devono fallire in modo rigido su area di notifica, scorciatoie o capacità limitate dalla sandbox
- le build per App Store e TestFlight devono conservare i permessi (entitlement) richiesti

### Annuncio ai tester

L’annuncio della RC deve essere breve e pratico:

- versione e link ai canali
- principali modifiche visibili agli utenti
- rischi noti o aree da provare
- canale esatto per i riscontri: issue su GitHub, canale Discord o email
- promemoria che si tratta di una versione candidata al rilascio, non di un’anteprima delle funzioni

---

## Flusso di rilascio stabile

> **Nota sulle app mobili:** dalla `1.4.0`, `release.yml` compila e pubblica solo l’app nativa iOS (`apps/ios-native`) e l’app nativa Android (`apps/android-native`). L’app React Native in `apps/mobile` è ferma alla `1.3.9`, e i workflow di rilascio non la compilano più.

1. Assicurati che `main` sia nello stato voluto per il rilascio e fai prima il commit di tutto il lavoro preliminare.
   - Se la versione precedente è già stata rilasciata, metti le correzioni successive in `docs/release-notes/unreleased.md` e collegalo da `CHANGELOG.md` finché non prepari la versione di correzione successiva, per esempio `v0.9.1` dopo `v0.9.0`.
2. Aumenta la versione con:

```bash
./scripts/bump-version.sh 0.x.y
```

Questo aggiorna le versioni dei pacchetti del workspace. Scrive anche il nome della versione Android e il `versionCode` successivo in `apps/android-native/version.properties`.

Lo script aumenta di uno il `versionCode` registrato. Se un canale di Google Play ha già quel codice o uno più alto, passa allo script il codice più alto di Play prima di creare il tag:

```bash
ANDROID_REMOTE_MAX_VERSION_CODE=180 ./scripts/bump-version.sh 1.4.1
```

Lo script scrive allora un `versionCode` che supera quel numero di almeno uno. La CI dei rilasci rifiuta un `versionCode` richiesto diverso da quello registrato.

3. Prima di creare il tag, esegui i controlli obbligatori del rilascio:
   - Controllo di tipi e test:
     - `bun run test`
     - `bun run test:native-bundle`
     - `bun run typecheck`
     - `bun run native:test`
   - Controllo FOSS/statico:
     - esamina `python3 scripts/ci/repair-package-lock.py --check apps/desktop/package-lock.json`
     - esamina le modifiche dal tag precedente ai file usati dalla build FOSS: `apps/android-native/scripts/build-foss-apk.sh`, `apps/android-native/build-tools/`, `.github/workflows/release-android-foss.yml` e `config/izzyonandroid.yml`
   - Controllo dello schema CloudKit:
     - confronta i file degli schemi sincronizzati con il tag precedente
     - se è stato aggiunto un nuovo campo o tipo di record basato su CloudKit, aggiorna e pubblica lo schema di produzione prima del rilascio
4. Prepara o aggiorna note di rilascio e metadati:
   - `docs/release-notes/<version>.md`
   - `docs/release-notes/google-play/<version>.txt`
   - `metadata/*/release_notes.txt`
   - `metadata/*/changelogs/<androidVersionCode>.txt`
   - `metadata/metadata.json`
   - `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`
5. Aggiorna la documentazione pubblica nella [sorgente della documentazione web di Mindwtr](https://github.com/dongdongbh/mindwtr-web/tree/main/docs) quando sono cambiati dettagli del processo di rilascio o della documentazione. La Wiki di GitHub è dismessa: non aggiungere né aggiornare pagine di contenuto in `wiki/`, e non usare git in una copia separata `.wiki`.
6. Controlla con attenzione le modifiche di versione e di metadati che ne risultano.
7. Fai il commit della preparazione del rilascio:

```bash
git add -A
git commit -m "chore(release): v0.x.y"
```

8. Crea il tag del rilascio:

```bash
git tag v0.x.y
```

9. Invia `main` e il tag:

```bash
git push origin main --tags
```

10. Lascia che GitHub Actions pubblichi i file per le piattaforme ed esegua gli eventuali job di impacchettamento successivi.

---

## Distribuzione graduale negli store

I rilasci stabili arrivano su Google Play e sul Microsoft Store con una distribuzione graduale: 5%, poi 20%, 50% e 100%. Il workflow **Manage Store Rollout** (`rollout.yml`) avanza al massimo di una fase per ogni esecuzione giornaliera, quindi una distribuzione resta aperta per diversi giorni. Ogni store permette una sola distribuzione di produzione aperta, quindi la precedente va completata o fermata prima di inviare il tag stabile successivo; altrimenti i job di pubblicazione su Play e Microsoft Store falliscono e non viene creato nessun rilascio su GitHub. Vedi [Store rollouts](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/store-rollouts.md) per il calendario, le azioni manuali e come fermare una distribuzione.

---

## Firma del codice per Windows

Il workflow di rilascio è pronto per firmare con Authenticode le build Windows tramite SignPath Foundation, ma al momento nessun download pubblicato risulta firmato. Il blocco di firma in `.github/workflows/release-windows.yml` esegue due giri di firma per ogni rilascio, una volta pronti il certificato di rilascio e la configurazione degli artefatti in SignPath, e l’ordine conta:

1. `tauri build --no-bundle` si ferma al `mindwtr.exe` singolo, che viene firmato per primo. L’installer NSIS incorpora una sua copia di quell’eseguibile, quindi un installer creato prima della firma installerebbe un exe non firmato su ogni macchina. L’exe firmato alimenta anche lo ZIP portatile e la struttura MSIX.
2. Poi `tauri bundle` costruisce l’installer intorno all’exe firmato, e `mindwtr-setup.exe` viene firmato in un secondo giro.

Ogni giro è un invio separato a SignPath di uno zip che contiene un solo file, quindi la policy `release-signing` chiede due approvazioni manuali per rilascio, ognuna con un limite di 30 minuti prima che la build fallisca. I giri non si possono unire: l’installer non esiste finché l’exe non è stato firmato. Sia il workflow stabile sia quello delle RC chiamano questo job, quindi anche un tag RC costa le stesse due approvazioni.

Tutto il blocco parte solo se il repository è `dongdongbh/Mindwtr`, se la variabile di repository `SIGNPATH_SIGNING_ENABLED` è `true`, se ci sono entrambi i secret di SignPath e se c’è un tag. Fork, pull request ed esecuzioni manuali senza tag costruiscono versioni non firmate, per scelta. La variabile è l’interruttore generale: quando non è impostata, i passaggi di firma vengono saltati senza avvisare e il rilascio esce non firmato, senza nessun controllo che fallisca per segnalarlo.

Prima del prossimo rilascio firmato, la configurazione degli artefatti nell’interfaccia di SignPath va aggiornata perché corrisponda ai due invii di un solo file. È un’azione di chi mantiene il progetto, fuori da questo repository (la modifica al workflow da sola non basta), e invalida l’esecuzione di prova firmata fatta in precedenza, che usava il vecchio invio unico con entrambi i file.

---

## Prima di creare il tag

Come minimo, verifica che:

- le note di rilascio esistano e corrispondano alle modifiche reali
- le versioni dei pacchetti siano allineate in tutto il monorepo
- per un tag RC, `apps/mobile/release-version.json` contenga la versione RC completa
- il `versionCode` Android sia stato aumentato
- il lock dei pacchetti del computer superi `repair-package-lock.py --check`
- la configurazione FOSS tolga ancora i permessi bloccati e mantenga solo quelli voluti
- lo schema basato su CloudKit non sia cambiato, oppure lo schema di produzione sia stato aggiornato prima
- le modifiche ai metadati di store e rilascio siano volute e limitate per piattaforma
- le categorie delle app mobili nelle console degli store siano ancora corrette: Google Play `Productivity > Task Management` e categoria principale dell’App Store `Productivity`
- i testi per lingua di Google Play rientrino nel limite di 500 caratteri dell’API
- la configurazione degli artefatti in SignPath corrisponda all’attuale flusso di firma per Windows con due invii
- nessuna distribuzione di produzione su Google Play o Microsoft Store del rilascio stabile precedente sia ancora aperta; prima completala o fermala

Per i rilasci più grandi, verifica anche:

- i metadati dell’aggiornamento dell’app per computer
- i metadati degli store per i dispositivi mobili / gli input di Fastlane
- le modifiche al sito della documentazione per le funzioni visibili agli utenti, nella [sorgente della documentazione web di Mindwtr](https://github.com/dongdongbh/mindwtr-web/tree/main/docs)
- una prova veloce della sincronizzazione tra backend con un piccolo insieme di dati iniziali: aggiunta, aggiornamento, eliminazione e trasferimento di allegati devono convergere tra Cloud, WebDAV/sincronizzazione file e ogni backend nativo della piattaforma disponibile a chi prova il rilascio; una seconda sincronizzazione non deve segnalare nuovi conflitti

---

## Note di rilascio

Le note di rilascio con versione stanno in `docs/release-notes/`.

Indicazioni:

- scrivi il riepilogo iniziale pensando agli utenti
- metti per prime le correzioni e le funzioni importanti
- elenca i commit importanti quando è utile
- per le RC usa `docs/release-notes/X.Y.Z-rc.N.md` o `docs/release-notes/vX.Y.Z-rc.N.md` e metti la versione RC completa nel primo titolo; riserva `docs/release-notes/X.Y.Z.md` al rilascio stabile finale
- per i rilasci stabili, la prima riga deve essere esattamente `# Mindwtr X.Y.Z` o `# Mindwtr vX.Y.Z`; `release.yml` rifiuta altri titoli
- tieni allineati, quando serve, i testi brevi per Google Play in `docs/release-notes/google-play/`
- aggiorna `metadata/*/release_notes.txt` per le note di rilascio dell’App Store
- aggiungi il nuovo file del changelog Android in `metadata/*/changelogs/<versionCode>.txt`
- tieni allineate allo stesso rilascio le note per il Microsoft Store in `metadata/metadata.json`
- aggiungi o aggiorna la prima voce AppStream in `apps/desktop/src-tauri/linux/Mindwtr.metainfo.xml`

---

## Controlli dopo il rilascio

Dopo l’invio del tag:

- verifica che il rilascio su GitHub sia stato creato
- verifica che siano allegati i file previsti per computer e dispositivi mobili
- verifica, quando serve, che i workflow specifici degli store siano riusciti
- controlla a campione che i punti di aggiornamento e di download mostrino la nuova versione
- verifica che la versione stabile sia stata pubblicata anche sui canali di test permanenti esistenti, così i tester restano sulla build più recente

---

## Come comportarsi in caso di problemi

Se si scopre un rilascio difettoso:

- non creare altri tag finché non si è capito il guasto
- preferisci un rilascio di correzione rapido alla riscrittura della storia già pubblicata
- spiega chiaramente nelle note di rilascio la correzione

---

## Collegati

- [Guida per sviluppatori](/it/developers/developer-guide)
- [Installazione con Docker](/it/power-users/docker-deployment)
- [Installazione del cloud](/it/data-sync/cloud-deployment)
- [Note di rilascio nel repository](https://github.com/dongdongbh/Mindwtr/tree/main/docs/release-notes)
- [Semantic Versioning](https://semver.org/)
- [GitHub prereleases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [Google Play testing tracks](https://support.google.com/googleplay/android-developer/answer/9845334)
- [Apple TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/)
- [Flathub beta repository](https://docs.flathub.org/docs/for-app-authors/maintenance)
- [Microsoft Store package flights](https://learn.microsoft.com/en-us/windows/apps/publish/package-flights)
