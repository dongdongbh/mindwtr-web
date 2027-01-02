# Importazione da Todoist

Mindwtr può importare le esportazioni di Todoist, così puoi passare a Mindwtr senza ricostruire a mano il tuo sistema.

Origini supportate:

- una singola esportazione **CSV** di Todoist
- un backup **ZIP** di Todoist che contiene più file CSV di progetti

L’importazione è disponibile su computer e dispositivi mobili da **Impostazioni → Dati → Importa da Todoist**.

---

## Che cosa viene importato

Mindwtr converte le esportazioni di Todoist nel proprio modello, dando la precedenza a GTD:

- i progetti di Todoist diventano **progetti di Mindwtr**
- le sezioni di Todoist diventano **sezioni di Mindwtr**
- le sottoattività di Todoist diventano **voci di checklist**
- le etichette di Todoist diventano **tag**
- ogni CSV o progetto di Todoist diventa un progetto di Mindwtr
- tutte le attività attive importate diventano **prossimi passi** in quel progetto

L’importazione assegna ogni attività attiva al progetto generato.

---

## Dati di Todoist supportati

- titoli delle attività
- descrizioni
- priorità
- scadenze, quando si possono interpretare in modo sicuro
- sezioni
- note e commenti collegati alle attività
- etichette scritte nel contenuto di Todoist (per esempio `@work`)

Le ricorrenze di Todoist non vengono ricreate in automatico come ricorrenze di Mindwtr. L’attività viene importata una volta sola e il testo originale della ricorrenza di Todoist viene conservato nella descrizione, così puoi decidere come rappresentarla in Mindwtr.

---

## Come si importa

1. Apri **Importa da Todoist**
2. Scegli un file CSV o ZIP di Todoist
3. Controlla il riepilogo dell’anteprima
4. Conferma l’importazione

Prima dell’importazione, quando è supportato, Mindwtr salva uno snapshot di ripristino dei tuoi dati locali attuali.

Dopo l’importazione:

- viene creato un nuovo progetto per ogni CSV o progetto di Todoist importato
- tutte le attività attive importate compaiono come **prossimi passi** in quei progetti
- compaiono avvisi per le attività ricorrenti, le righe saltate o le voci dell’archivio non supportate

---

## Note sui backup ZIP

Di solito i backup ZIP di Todoist contengono un CSV per ogni progetto. Mindwtr legge ogni CSV e importa ogni progetto separatamente.

Mindwtr salta:

- i file ZIP annidati
- i file che non sono CSV dentro l’archivio
- le righe di Todoist malformate che non può interpretare in sicurezza

---

## Suggerimenti

- Parti da un progetto di Todoist più piccolo se vuoi provare prima la conversione
- Conserva lo snapshot di ripristino finché non hai verificato che l’importazione sia giusta
- Se importi due volte la stessa esportazione, potresti duplicare le attività

Vedi anche [Dati e sincronizzazione](/it/data-sync/) e [Backup e ripristino](/it/data-sync/backup-restore).
