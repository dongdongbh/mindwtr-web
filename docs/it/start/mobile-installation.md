# Installazione su dispositivi mobili

Istruzioni dettagliate di installazione per Android e iOS.

Per le versioni candidate al rilascio e le beta, vedi [Partecipa ai canali beta](/it/start/beta-channels).

---

## Android

### Google Play (consigliato)

[![Google Play](https://img.shields.io/badge/Google_Play-Install-414141?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr)

Mindwtr è disponibile su [Google Play](https://play.google.com/store/apps/details?id=tech.dongdongbh.mindwtr).

### F-Droid

[![F-Droid Version](https://img.shields.io/f-droid/v/tech.dongdongbh.mindwtr?label=F-Droid&logo=fdroid&logoColor=white&color=1976D2)](https://f-droid.org/en/packages/tech.dongdongbh.mindwtr/)

Installa da F-Droid:

1. Installa il client F-Droid.
2. Apri [Mindwtr su F-Droid](https://f-droid.org/en/packages/tech.dongdongbh.mindwtr/) e installalo.

### IzzyOnDroid

[![IzzyOnDroid](https://img.shields.io/endpoint?url=https://apt.izzysoft.de/fdroid/api/v1/shield/tech.dongdongbh.mindwtr&label=IzzyOnDroid)](https://apt.izzysoft.de/packages/tech.dongdongbh.mindwtr)

Installa da IzzyOnDroid se usi un client compatibile con F-Droid, come Droid-ify, Neo Store o F-Droid:

1. Aggiungi il repository IzzyOnDroid: `https://apt.izzysoft.de/fdroid/repo`.
2. Apri [Mindwtr su IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/tech.dongdongbh.mindwtr) e installalo.

### Scaricare l’APK

1. Vai su [GitHub Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Scarica l’APK più recente (per esempio `mindwtr-<version>.apk`)
3. Apri l’APK sul dispositivo

### Installare da origini sconosciute

Se richiesto, consenti l’installazione da origini sconosciute:

1. Vai in **Impostazioni → Sicurezza** (oppure **Impostazioni → App → Accesso speciale**)
2. Attiva **Installa app sconosciute** per il browser o il gestore di file che usi
3. Torna all’APK e installalo

### Verificare l’installazione

Dopo l’installazione:
1. Apri Mindwtr dall’elenco delle app
2. Concedi le autorizzazioni richieste
3. Inizia a catturare le tue attività!

---

## iOS

### Situazione attuale

L’app per iOS è ora disponibile sull’App Store:

[![App Store](https://img.shields.io/badge/App_Store-iOS-0A84FF?logo=apple&logoColor=white)](https://apps.apple.com/app/mindwtr/id6758597144)

È disponibile anche la beta TestFlight, all’indirizzo https://testflight.apple.com/join/7SMJCTSR. Per uscire dalla beta e per le beta delle altre piattaforme vedi [Partecipa ai canali beta](/it/start/beta-channels).

[![TestFlight beta](https://img.shields.io/badge/TestFlight-Beta-0A84FF?logo=apple&logoColor=white)](https://testflight.apple.com/join/7SMJCTSR)

L’app per iOS include un’app nativa per Apple Watch, provata su un Watch fisico abbinato. Abbina all’iPhone un Apple Watch con watchOS 10 o successivo, installa Mindwtr, poi installalo dall’app Watch dell’iPhone. Tocca **Speak to Capture** per registrare un audio che l’iPhone trascriverà, oppure tocca **Type** per scrivere il testo. Dal polso puoi anche completare o rimandare le attività di Adesso e controllare un timer Pomodoro collegato.

### Opzioni

1. **App Store (consigliato)**: installa la versione stabile
2. **TestFlight**: installa l’ultima beta per iOS
3. **Versioni per il simulatore**: disponibili nel codice sorgente, per lo sviluppo
4. **Build propria**: compila e firma l’app da solo con Xcode (per firmarla per un dispositivo serve un account Apple Developer)

Mantenere la versione per iOS sull’App Store costa però una quota annuale consistente (vedi l’[Apple Developer Program](https://developer.apple.com/support/enrollment/)), che al momento lo sviluppatore paga di tasca propria.

Per garantire la continuità e lo sviluppo futuro di Mindwtr, il tuo sostegno è molto apprezzato. Se l’app ti è utile, valuta di sostenere il progetto con [GitHub Sponsors](https://github.com/sponsors/dongdongbh) o [Ko-fi](https://ko-fi.com/D1D01T20WK).

---

## Compilare dai sorgenti (sviluppatori)

Dalla `1.4.0` le app per iPhone e Android sono app native in `apps/ios-native` (Swift + SwiftUI) e `apps/android-native` (Kotlin + Jetpack Compose). L’app React Native `1.3.x` in `apps/mobile` è la vecchia versione, congelata.

### iOS (`apps/ios-native`)

Serve macOS con Xcode, Bun e Python 3. Non si usano né il prebuild di Expo né CocoaPods. Dalla cartella principale del repository:

```bash
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

Per compilare o firmare per un dispositivo in Xcode, apri `apps/ios-native/MindwtrNative.xcodeproj` (per firmare per un dispositivo serve un account Apple Developer).

### Android (`apps/android-native`)

Servono Bun, Node.js, un JDK e l’Android SDK con l’NDK `27.1.12297006` (`ndk;27.1.12297006`) e CMake `3.22.1` (`cmake;3.22.1`). Dalla cartella principale del repository:

```bash
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

Le istruzioni complete per compilare e provare le app per dispositivi mobili sono nella [Guida per sviluppatori](/it/developers/developer-guide).

---

## Dove sono i dati

Sui dispositivi mobili i dati sono salvati nella memoria interna dell’app, con SQLite come archivio principale e in più i dati JSON di backup e sincronizzazione.

---

## Aggiornamenti

### Android

1. Scarica il nuovo APK da [Releases](https://github.com/dongdongbh/Mindwtr/releases)
2. Installalo sopra l’app esistente
3. I tuoi dati restano intatti

> **Suggerimento:** nell’app vai in **Impostazioni → Informazioni → Controlla aggiornamenti** per vedere se c’è una nuova versione.

---

## Disinstallazione

### Android

1. Tieni premuta l’icona di Mindwtr
2. Scegli **Disinstalla** oppure trascinala nel cestino

### Eliminare i dati

La disinstallazione elimina tutti i dati locali. Se vuoi conservarli:
1. Prima esporta un backup (**Impostazioni → Dati → Esporta backup**)
2. Salva il file esportato
3. Disinstalla l’app

---

## Risoluzione dei problemi

### L’app si chiude all’avvio

Prova a cancellare i dati dell’app:
1. Vai in **Impostazioni → App → Mindwtr**
2. Tocca **Spazio di archiviazione → Cancella dati**
3. Riapri l’app

> **Nota:** così elimini tutti i dati locali. Ripristinali dalla sincronizzazione o da un backup.

### La sincronizzazione non funziona

Per i problemi di sincronizzazione vedi [Dati e sincronizzazione](/it/data-sync/).

### L’APK non si installa

- Controlla di avere abbastanza spazio libero
- Consenti l’installazione da origini sconosciute
- Prova a scaricare di nuovo l’APK (potrebbe essersi danneggiato)

---

## Vedi anche

- [Primi passi](/it/start/getting-started)
- [Guida per dispositivi mobili](/it/use/mobile)
- [Dati e sincronizzazione](/it/data-sync/)
