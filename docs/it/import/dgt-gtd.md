# Importazione da DGT GTD

Mindwtr può importare le esportazioni di DGT GTD, così puoi passare a Mindwtr senza ricostruire a mano il tuo sistema.

Origini supportate:

- un’esportazione **JSON** di DGT GTD
- un archivio **ZIP** di DGT GTD che contiene il file JSON esportato

L’importazione è disponibile su computer e dispositivi mobili da **Impostazioni → Dati → Importa da DGT GTD**.

---

## Che cosa viene importato

Mindwtr converte le esportazioni di DGT GTD nel proprio modello, dando la precedenza a GTD:

- le cartelle di DGT diventano **ambiti di Mindwtr**
- i progetti di DGT diventano **progetti di Mindwtr**
- le checklist di DGT diventano **attività con checklist**
- le voci delle checklist restano **voci di checklist**
- i contesti di DGT diventano **contesti**
- i tag di DGT diventano **tag**

Le attività mantengono lo stato convertito quando Mindwtr può rappresentarlo in modo sicuro. Le attività singole di DGT possono restare fuori dai progetti, così puoi organizzarle dopo invece di forzare una struttura in più durante l’importazione.

---

## Dati di DGT supportati

- titoli delle attività
- note e descrizioni
- priorità
- scadenze
- voci di checklist
- cartelle, progetti, contesti e tag
- attività completate
- regole di ripetizione supportate, come semplici ripetizioni giornaliere, settimanali, mensili o annuali e alcune ripetizioni a intervalli

Gli schemi di ripetizione di DGT non supportati vengono importati una volta sola e il testo originale della ripetizione viene conservato nella descrizione, così puoi sistemare a mano la ricorrenza in Mindwtr.

---

## Come si importa

1. Apri **Importa da DGT GTD**
2. Scegli un file JSON o ZIP di DGT GTD
3. Controlla il riepilogo dell’anteprima
4. Conferma l’importazione

Prima dell’importazione, quando è supportato, Mindwtr salva uno snapshot di ripristino dei tuoi dati locali attuali.

Dopo l’importazione:

- vengono creati ambiti e progetti nuovi quando serve
- le attività singole restano disponibili per essere organizzate dopo
- compaiono avvisi per le conversioni delle ripetizioni con perdita di informazioni o per le voci dell’archivio saltate

---

## Note sulle esportazioni ZIP

Mindwtr legge la prima esportazione JSON di DGT valida dentro l’archivio.

Mindwtr salta:

- i file ZIP annidati
- i file che non sono JSON dentro l’archivio
- i file JSON malformati che non può interpretare in sicurezza

---

## Suggerimenti

- Parti da un’esportazione di DGT GTD più piccola se vuoi verificare prima la conversione
- Conserva lo snapshot di ripristino finché non hai verificato che l’importazione sia giusta
- Se importi due volte la stessa esportazione, potresti duplicare le attività

Vedi anche [Dati e sincronizzazione](/it/data-sync/) e [Backup e ripristino](/it/data-sync/backup-restore).
