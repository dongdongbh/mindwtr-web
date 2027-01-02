# Primi passi

Ti diamo il benvenuto in Mindwtr! Questa guida ti aiuterà a iniziare subito.

## Installazione

### Computer

| Piattaforma       | Installazione                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------- |
| **Arch Linux**    | pacchetto AUR precompilato `mindwtr-bin` (esiste anche un pacchetto sorgente `mindwtr` mantenuto dalla comunità) |
| **Debian/Ubuntu** | Aggiungi il repository APT (consigliato) oppure scarica il `.deb` da [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **Fedora/RHEL**   | Aggiungi il repository DNF (consigliato) oppure scarica l’`.rpm` da [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **Flatpak**       | Installa da [Flathub](https://flathub.org/apps/tech.dongdongbh.mindwtr)                             |
| **AppImage**      | Scarica il file `.AppImage` per `x86_64` o `arm64`, rendilo eseguibile con `chmod +x` e avvialo     |
| **Windows**       | Microsoft Store, Winget, Chocolatey, Scoop, ZIP portatile o programma di installazione da [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **macOS**         | [Mac App Store](https://apps.apple.com/app/mindwtr/id6758597144), beta TestFlight, Homebrew o `.dmg` da [Releases](https://github.com/dongdongbh/Mindwtr/releases) |

Le istruzioni dettagliate sono in [Installazione su computer](/it/start/desktop-installation).

### Dispositivi mobili

| Piattaforma | Installazione                                                                |
| ----------- | ---------------------------------------------------------------------------- |
| **Android** | Google Play, F-Droid, IzzyOnDroid o APK da [Releases](https://github.com/dongdongbh/Mindwtr/releases) |
| **iOS**     | App Store, beta TestFlight, oppure simulatore o build propria per lo sviluppo |

Le istruzioni dettagliate sono in [Installazione su dispositivi mobili](/it/start/mobile-installation).

Vuoi provare in anticipo le nuove versioni? Leggi [Partecipa ai canali beta](/it/start/beta-channels).

### Docker e app web

Se vuoi usare Mindwtr da un browser, puoi avviare con Docker l’app web (PWA) e il server di sincronizzazione self-hosted:

- [Installazione con Docker](/it/power-users/docker-deployment)
- [App web (PWA)](/it/power-users/web-app-pwa)

---

## Primo avvio

In caso di nuova installazione, la prima opzione è **Inizia a usare Mindwtr**: crea un progetto **Primi passi** nella tua lingua e lo apre subito. Puoi anche importare attività esistenti, attivare la sincronizzazione o saltare l’introduzione. Sincronizzazione e importazione sono facoltative: non servono per catturare un’attività.

Su dispositivi mobili e computer il progetto Primi passi contiene azioni per catturare direttamente nella **Inbox**, aprire la Inbox per elaborarla e aprire **Adesso**. Brevi suggerimenti contestuali spiegano progetti, scelte di oggi e date proprio dove li usi. Chiudendo un suggerimento, questo si riduce: il pulsante **Aiuto** resta comunque disponibile, con un link alla sezione pertinente della guida. I suggerimenti chiusi vengono memorizzati su quel dispositivo e non si sincronizzano con le attività.

Nei successivi avvii Mindwtr apre **Adesso** come impostazione predefinita. Cattura le tue nuove idee al volo nella **Inbox** ogni volta che vuoi.

### Il flusso di lavoro di base

1. **Cattura** tutto nella Inbox
2. **Elabora** ogni elemento con la procedura guidata
3. **Organizza** in Prossimi passi, Progetti o Prima o poi
4. **Rivedi** il sistema con la revisione settimanale
5. **Agisci** con fiducia

### Preferisci un video?

Due tutorial nella [playlist dei video di Mindwtr](https://youtube.com/playlist?list=PLLwV6zeTfB_k) mostrano tutto il flusso di lavoro, dalla cattura alla revisione settimanale, oltre a impostazioni e sincronizzazione (in inglese).

- [Mindwtr Desktop Demo & Tutorial — Complete Local-First GTD Workflow](https://youtu.be/c-1Fxx5gFlo) (circa 23 minuti)
- [Mindwtr Mobile Demo & Tutorial: Complete Local-First GTD Workflow](https://youtu.be/FApCFhViwJE) (circa 26 minuti)

---

## Sintassi della cattura rapida

Mindwtr capisce il linguaggio naturale nella cattura rapida. Scrivi direttamente nel campo dell’attività. La stessa sintassi funziona anche nella domanda «Qual è il prossimo passo?» che compare quando completi l’ultima azione di un progetto (per esempio, termina con `/waiting` per mettere il sollecito in In attesa):

| Sintassi           | Esempio                    | Risultato             |
| ------------------ | -------------------------- | --------------------- |
| `@context` | `Prendi il latte @errands` | Aggiunge il contesto @errands; `@person/todd` ne aggiunge uno annidato |
| `#tag`             | `Research topic #creative` | Aggiunge il tag #creative |
| `+Project`         | `Call vendor +HomeReno`    | Assegna al progetto   |
| `+Multi Word`      | `+New Project Name`        | Assegna a «New Project Name» |
| `+"Quoted Name"`   | `+"New Project" call Bob`  | Le virgolette delimitano un nome di più parole a metà frase (anche `!"Area Name"`, `@"Two words"` e `#"two words"`) |
| `!Area`            | `Plan roadmap !Work`       | Assegna all’ambito    |
| `%Person`          | `Ask %Jim for the budget /waiting` | Imposta «Assegnata a» (la persona coinvolta nell’attività); aggiungi `/waiting` se stai aspettando lei |
| `%"Full Name"`     | `%"Jim Smith" send report` | Le virgolette delimitano il nome di una persona di più parole (i nomi già noti vengono riconosciuti anche senza virgolette) |
| `/area:<name>`     | `/area:Personal`           | Assegna all’ambito (senza spazi) |
| `/start:date`      | `Task /start:monday`       | Imposta la data di inizio |
| `/due:date`        | `Report /due:friday`       | Imposta la scadenza   |
| `/review:date`     | `Task /review:next week`   | Imposta la data di revisione |
| `/energy:<level>`  | `Task /energy:low`         | Imposta il livello di energia (`low`, `medium`, `high`) |
| `/priority:<level>` | `Task /priority:high`     | Imposta la priorità (`low`, `medium`, `high`, `urgent`) |
| `/note:text`       | `Task /note:remember X`    | Aggiunge una descrizione |
| `/status`          | `/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox` | Imposta lo stato |

**Esempi di date:**
- `/due:today`, `/due:tomorrow`
- `/due:friday`, `/due:next week`
- `/due:in 3 days`, `/due:2025-01-15`
- `/start:tomorrow`, `/review:next week`

Le date assolute usano sempre il formato ISO `YYYY-MM-DD` (per esempio `/due:2026-03-15`), qualunque siano la lingua dell’interfaccia e il formato di visualizzazione delle date.

**Data di inizio e stato:** una nuova attività con una data di inizio va in **Prossimo passo** se non hai scelto uno stato, come quando aggiungi una data di inizio a un’attività della Inbox. Vale per la cattura rapida, la finestra di cattura, le righe di aggiunta nelle liste, i widget e i Comandi Rapidi. Lo stato che scegli tu, per esempio `/inbox`, ha la precedenza, e un’attività aggiunta da una lista Prima o poi o In attesa mantiene quello stato. Una scadenza o una data di revisione da sola non cambia lo stato.

**Caratteri di escape**
- Usa una barra rovesciata per tenere i simboli come testo normale: `\\@`, `\\#`, `\\+`, `\\!`, `\\%`, `\\/`
- Esempio: `Call \\@support /due:tomorrow` → il titolo diventa `Call @support`

**Supporto Unicode**
- I nomi di contesti e tag accettano lettere e numeri Unicode (per esempio caratteri CJK e lettere accentate).

**Anteprima mentre scrivi:** mentre scrivi in un qualsiasi campo di cattura, su computer o dispositivo mobile, sotto il campo compaiono delle etichette con ciò che Mindwtr ha riconosciuto: le date calcolate, il progetto, l’ambito, i contesti, i tag, la persona assegnata e lo stato, più un avviso quando un comando di data non è leggibile. Le etichette restano nascoste finché non viene riconosciuto qualcosa e derivano dalla stessa analisi usata al salvataggio: l’attività viene creata esattamente come la descrivono.

> **Suggerimento:** puoi anche usare la **cattura audio** per dettare le attività. Attivala in **Impostazioni → Assistente IA** per usare la dettatura con l’analisi intelligente del testo.

---

## Come organizzare

Mindwtr offre quattro strumenti diversi per raggruppare. Usa ciascuno per ciò che sa fare meglio:

- **Progetti**: risultati in più passi che vuoi raggiungere (per esempio «Lanciare il sito v2»).
- **Ambiti**: ambiti di responsabilità continui, senza un traguardo finale (per esempio «Salute», «Famiglia», «Carriera»).
- **Contesti**: dove o come si può fare un’attività (per esempio `@home`, `@phone`, `@errands`).
- **Tag**: etichette libere per energia, tema o raggruppamenti personali (per esempio `#focused`, `#lowenergy`).

Regola pratica:
- Se ha uno stato finale, usa un **progetto**.
- Se è un campo della vita o del lavoro che dura nel tempo, usa un **ambito**.
- Se dipende da un luogo, uno strumento o una persona, usa un **contesto**.
- Se vuoi solo poter filtrare, usa un **tag**.

---

## Passi successivi

- Leggi la [Panoramica di GTD](/it/use/gtd-overview)
- Esplora la [Guida per computer](/it/use/desktop) o la [Guida per dispositivi mobili](/it/use/mobile)
- Configura [Dati e sincronizzazione](/it/data-sync/)
- Attiva l’[Assistente IA](/it/power-users/ai-assistant) (facoltativo)

---

## Serve aiuto?

- Il posto migliore per segnalare un bug o chiedere aiuto è una [issue su GitHub](https://github.com/dongdongbh/Mindwtr/issues): così tutto resta tracciabile.
- Sei già nell’app? Usa **Invia feedback** nella pagina **Impostazioni → Informazioni**.
- Devi condividere schermate o registrazioni? Usa lo [spazio di lavoro di esempio](/it/data-sync/diagnostics-logs#record-with-sample-data), così le tue attività restano fuori dalle immagini.
- Per una domanda privata scrivi a [support@mindwtr.app](mailto:support@mindwtr.app).
- Consulta le [Domande frequenti](/it/start/faq) o leggi la guida completa [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow).
