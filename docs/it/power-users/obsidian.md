# Integrazione con Obsidian

Su computer Mindwtr può importare le attività da un vault di Obsidian, tenerle aggiornate quando i file cambiano, riaprire la nota di origine in Obsidian e scrivere modifiche limitate per i formati di attività supportati.

Pagina collegata: [Link Markdown](/it/use/markdown-links)

## Ambito attuale

Oggi il supporto a Obsidian su computer comprende:

- solo computer
- controllo automatico dei file con aggiornamento incrementale
- nuova scansione manuale come ripiego
- link alla nota di origine con `obsidian://`
- scrittura limitata per i formati di attività supportati
- supporto per le normali attività Markdown in linea
- supporto per i riferimenti Markdown interni di Mindwtr ad attività e progetti
- supporto per i file TaskNotes

Fuori dall’ambito:

- accesso al vault da dispositivo mobile
- uso di Obsidian come backend di sincronizzazione di Mindwtr
- riscrittura o riorganizzazione estesa delle note
- Dataview come formato principale delle attività
- un plugin completo per Obsidian

## Filosofia

L’integrazione con Obsidian è un’integrazione esterna basata sui file, non un nuovo backend di sincronizzazione di Mindwtr.

Il motore di sincronizzazione di Mindwtr ruota intorno a `data.json`, mentre Obsidian è basato sulle note. Per evitare conflitti distruttivi e modifiche a sorpresa, Mindwtr legge direttamente i file del vault e tiene volutamente limitato l’accesso in scrittura.

## Configurazione

Su computer:

1. Apri **Impostazioni -> Integrazioni**
2. Trova **Importazione dal vault Obsidian**
3. Scegli la cartella del tuo vault. I vault registrati in Obsidian vengono riconosciuti e proposti con un clic; per tutto il resto puoi sempre sfogliare a mano
4. Attiva l’integrazione
5. Se vuoi, limita la scansione a cartelle specifiche
6. Se vuoi, imposta il file della Inbox per le attività in linea, che per impostazione predefinita è `Mindwtr/Inbox.md`
7. Se vuoi, scegli se includere i file TaskNotes archiviati
8. Se vuoi, scegli il formato delle nuove attività: `auto`, `inline` o `tasknotes`
9. Salva ed esegui una volta **Scansiona di nuovo il vault**

Dopo la prima scansione, Mindwtr controlla il vault e aggiorna da solo i file cambiati. Il pulsante della nuova scansione manuale resta disponibile come strada di recupero, se il controllo perde un evento o se una cartella sincronizzata si aggiorna lentamente.

Se la cartella scelta non contiene una cartella `.obsidian/`, Mindwtr mostra un avviso ma ti lascia comunque salvare il percorso.

## Formati di attività supportati

### Attività Markdown in linea

Se l’ambito della scansione non contiene file TaskNotes, Mindwtr importa le normali caselle Markdown:

```md
- [ ] Incomplete task
- [x] Completed task
```

Mindwtr conserva:

- il rientro delle attività annidate
- i tag in linea come `#work` o `#project/alpha`
- i wiki-link come `[[Meeting Notes]]`
- i tag nel frontmatter YAML della nota

Le attività in linea importate mostrano:

- il testo dell’attività
- lo stato di completamento
- il percorso della nota di origine + il numero di riga
- un’azione **Open in Obsidian**

### Tag obbligatorio per le attività in linea

In **Impostazioni → Integrazioni → Importazione dal vault Obsidian**, imposta **Tag obbligatorio per le attività in linea** con un tag come `#task`. Lascialo vuoto per continuare a scansionare tutte le caselle supportate. Salvare un filtro cambiato ricostruisce l’elenco delle attività di Obsidian; le scansioni complete e gli aggiornamenti dei file in tempo reale usano lo stesso filtro.

Il confronto distingue maiuscole e minuscole. `#task` trova `#task` e i suoi discendenti come `#task/work`, ma non `#tasks` o `#Task`. Contano solo i tag scritti sulla riga della casella. Un tag nel frontmatter della nota o un valore di metadati Dataview come `[tags:: task]` non rendono valida una casella senza tag. È la regola di Mindwtr sui tag, non il filtro globale a stringa libera del plugin Obsidian Tasks; Mindwtr non legge la configurazione di quel plugin.

```md
---
tags: [task]
---
- [ ] Pack charger
- [ ] Email venue #task
- [ ] Call venue #task/work
- [ ] Read article #tasks
```

Con `#task` obbligatorio compaiono solo «Email venue» e «Call venue». Il loro testo originale, i tag e i numeri di riga vengono conservati per scrivere il completamento. Il tag resta visibile nel titolo.

Le nuove attività in linea di Obsidian create tramite Mindwtr ricevono in automatico il tag obbligatorio, a meno che il testo non abbia già quel tag o un suo discendente. Durante una scansione il Markdown esistente non viene mai modificato aggiungendo tag. TaskNotes non è interessato.

La scansione riempie la vista **Attività Obsidian** di Mindwtr. **Porta in Mindwtr** è un’azione separata, che crea un’attività nella libreria principale. Cambiare questo filtro non elimina mai le attività già portate in Mindwtr né le caselle nelle tue note.

### TaskNotes

Mindwtr supporta anche [TaskNotes](https://tasknotes.dev/), che salva un’attività per file Markdown con un frontmatter YAML.

Esempio:

```md
---
tags:
  - task
title: Review quarterly report
status: in-progress
priority: high
due: 2025-01-15
scheduled: 2025-01-14
contexts:
  - "@office"
projects:
  - "[[Q1 Planning]]"
timeEstimate: 120
---
## Notes
Key points to review
```

Quando nell’ambito della scansione vengono trovati file TaskNotes, Mindwtr considera TaskNotes la fonte di verità per le attività di Obsidian importate e **non** importa anche le checklist in linea sparse nelle altre note. Così chi usa TaskNotes non si ritrova le normali checklist trasformate in attività.

Al momento Mindwtr importa campi di TaskNotes come:

- titolo
- stato / stato di completamento
- priorità
- scadenza e data pianificata
- tag
- contesti
- progetti
- tempo stimato
- una breve anteprima del testo

Mindwtr salta i file di vista e configurazione di TaskNotes, e i file TaskNotes archiviati sono nascosti per impostazione predefinita, a meno che non li attivi nelle impostazioni.

## Controllo dei file e aggiornamento

Su computer Mindwtr controlla il vault configurato e rianalizza solo i file Markdown cambiati, invece di rifare ogni volta la scansione dell’intero vault.

Questo significa che:

- le modifiche fatte in Obsidian compaiono da sole in Mindwtr
- eliminare un file di origine toglie le attività importate da quel file
- rinominare un file equivale a eliminarlo e crearlo
- i salvataggi rapidi vengono raggruppati prima dell’aggiornamento

Se una modifica attraversa il confine tra attività in linea e TaskNotes, Mindwtr ripiega su una nuova scansione completa, così la modalità di importazione resta coerente.

## Come vengono scritte le modifiche

La scrittura è volutamente limitata.

### Attività in linea

Quando spunti o togli la spunta in Mindwtr a un’attività in linea importata da Obsidian, Mindwtr aggiorna solo il segno della casella su quella riga:

- `- [ ]` -> `- [x]`
- `- [x]` -> `- [ ]`

Mindwtr non riscrive il resto della nota. Se il numero di riga salvato non è più valido, ripiega cercando il testo dell’attività nel file. Le corrispondenze ambigue falliscono senza fare danni.

### Attività TaskNotes

Quando spunti o togli la spunta in Mindwtr a un’attività TaskNotes importata, Mindwtr aggiorna lo stato nel frontmatter invece di modificare il testo della nota. Nella stessa scrittura sicura può anche aggiungere o togliere `completedDate`.

Mindwtr non riformatta l’intero file e non riscrive campi che non c’entrano.

### Creare nuove attività

Le nuove attività di Obsidian si possono creare in due modi:

- `inline`: aggiunge una nuova riga `- [ ] ...` alla nota Inbox configurata
- `tasknotes`: crea un nuovo file Markdown di TaskNotes
- `auto`: segue la modalità di importazione rilevata nel vault

Così la creazione resta coerente con il formato già in uso.

## Che cosa viene saltato

Mindwtr salta:

- `.obsidian/`
- `.trash/`
- file e cartelle nascosti
- `node_modules/`
- file Markdown insolitamente grandi
- i file di vista e configurazione di TaskNotes

## Link alle note

Mindwtr apre le note di origine con lo schema URI di Obsidian:

```text
obsidian://open?vault=VAULT_NAME&file=RELATIVE_PATH_WITHOUT_MD
```

Così puoi rivedere il contesto in Obsidian senza copiare a mano i percorsi dei file.

## Limiti attuali

- solo computer
- i campi in linea in stile Dataview come `[due:: ...]` non vengono ancora interpretati
- l’aggiornamento basato sul controllo dei file mantiene comunque la nuova scansione manuale come ripiego
- se ci sono file TaskNotes, Mindwtr evita di proposito di importare le checklist in linea generiche in quell’ambito di scansione

## Sviluppi previsti

- compatibilità facoltativa con Dataview
- valutazione della fattibilità su dispositivi mobili
- un possibile plugin per Obsidian in un repository separato

## Vedi anche

- [Dati e sincronizzazione](/it/data-sync/)
- [Integrazione con il calendario](/it/use/calendar-integration)
