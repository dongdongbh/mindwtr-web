# App web (PWA)

L’app di Mindwtr per computer può funzionare come app nel browser usando la build di Vite. Quando gira in un browser (fuori da Tauri), salva i dati nel browser (`localStorage`) e registra un service worker per il funzionamento offline e come PWA.

---

## Avviarla in locale

Puoi avviare la PWA in locale con Bun, oppure usare **Docker**.

### Con Docker (consigliato)
Le istruzioni per avviare il container della PWA sono in [Installazione con Docker](/it/power-users/docker-deployment).

### Con Bun
Dalla cartella principale del repository:

```bash
bun install
bun desktop:web
```

Questo avvia Vite su `http://localhost:5173/`.

---

## Compilare per la pubblicazione

```bash
bun desktop:web:build
```

Il risultato della compilazione si trova in `apps/desktop/dist/` e si può pubblicare come sito statico.

---

## Comportamento della PWA

- Quando gira in un browser, l’app registra `apps/desktop/public/sw.js`
- `sw.js` mette in cache in anticipo `/`, `/index.html`, `/manifest.webmanifest`, `/icon.png` e `/logo.png`; mette in cache solo su richiesta le risorse statiche come script, stili, immagini e font. Le richieste all’API e di sincronizzazione passano sempre dalla rete.
- Le richieste di navigazione usano prima la rete e ripiegano sull’interfaccia dell’app in cache solo quando sei offline.
- La vista attuale è salvata in `?view=`, così un aggiornamento della pagina o un link copiato mantengono la stessa schermata senza configurare le rotte sull’hosting statico. I filtri non sono scritti nell’URL.

---

## Requisiti per l’hosting

Pubblica `apps/desktop/dist/` alla radice del sito (`/`). Il service worker viene registrato da `/sw.js` e il manifest usa percorsi dalla radice.

Controlla che il tuo hosting statico serva:
- `manifest.webmanifest` come `application/manifest+json` (consigliato)
- `sw.js` come `application/javascript`

Se devi pubblicarla in un sottopercorso (per esempio `/mindwtr/`), la registrazione del service worker e i percorsi del manifest vanno adattati a quel percorso di base.

---

## Limiti

- Le versioni per browser salvano i dati in `localStorage`. La prima volta che un salvataggio raggiunge il limite del browser per `localStorage`, Mindwtr sposta la libreria in `IndexedDB`, che ha più spazio. Cancellare i dati del sito cancella i dati di Mindwtr in entrambi i posti.
- Alcune funzioni solo per computer potrebbero non essere disponibili nel browser, come gli allegati di file che richiedono l’accesso nativo ai file
- Nessuna icona nativa nell’area di notifica né scorciatoia globale

---

## Vedi anche

- [Guida per sviluppatori](/it/developers/developer-guide)
- [Dati e sincronizzazione](/it/data-sync/)

