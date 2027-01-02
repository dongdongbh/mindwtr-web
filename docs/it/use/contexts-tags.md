# Contesti e tag

I contesti ti aiutano a vedere che cosa puoi fare **adesso**, in base a dove sei, a quali strumenti hai o allo stato mentale che serve.

---

## Che cosa sono i contesti?

In GTD un contesto è una condizione necessaria per portare a termine un’attività: un luogo, uno strumento o una persona.

Quando filtri per contesto vedi solo le attività che puoi fare davvero nella situazione in cui ti trovi.

## Contesti e ambiti

All’inizio è uno dei concetti di GTD più facili da confondere.

| Concetto    | A quale domanda risponde                            | Cambia spesso? | Esempi                        |
| ----------- | --------------------------------------------------- | -------------- | ----------------------------- |
| **Contesto** | Che cosa posso fare adesso, dove sono, con ciò che ho? | Sì         | `@computer`, `@phone`, `@home` |
| **Ambito**  | Di quale responsabilità continua fa parte?          | No             | Lavoro, Casa, Salute, Finanze |

La differenza chiave:

- I **contesti** riguardano i *vincoli per agire*. Cambiano nel corso della giornata.
- Gli **ambiti** riguardano i *contenitori di responsabilità*. Restano finché esiste quella parte della tua vita o del tuo lavoro.

### Esempio: lavoro per clienti

Se lavori con più clienti, usare un **ambito** per ogni cliente può essere del tutto ragionevole.

- **Ambito:** Cliente A
- **Progetto:** Migrazione del backend
- **Attività:** Rivedere le specifiche dell’API
- **Contesto:** `@computer`

Così puoi rispondere a due domande diverse:

- Filtra per **ambito** quando vuoi vedere tutto ciò che riguarda un cliente.
- Filtra per **contesto** quando vuoi vedere che cosa puoi fare adesso, qualunque sia il cliente.

Per creare o modificare direttamente gli ambiti, vedi [Ambiti e persone](/it/use/areas-people).

---

## Contesti di luogo (@)

Mindwtr comprende questi contesti di luogo predefiniti:

| Contesto    | Quando usarlo                            |
| ----------- | ---------------------------------------- |
| `@home`     | Attività che richiedono di essere a casa |
| `@work`     | Attività per l’ufficio o il posto di lavoro |
| `@errands`  | Attività da fare fuori (acquisti, appuntamenti) |
| `@agendas`  | Argomenti da discutere in riunioni o telefonate |
| `@computer` | Attività che richiedono un computer      |
| `@phone`    | Attività che richiedono telefonate       |
| `@anywhere` | Attività senza vincoli di luogo          |

### Esempi

- `Call mom @phone`
- `Fix leaky faucet @home`
- `Buy office supplies @errands`
- `Deploy update @computer @work`

---

## Tag (#)

Mindwtr comprende alcuni tag per filtrare in base allo stato mentale, alla modalità o all’argomento:

| Tag          | Quando usarlo                     |
| ------------ | --------------------------------- |
| `#focused`   | Lavoro che richiede concentrazione |
| `#lowenergy` | Attività semplici per i momenti di stanchezza |
| `#creative`  | Idee e creatività                 |
| `#routine`   | Attività ripetitive o meccaniche  |

### Esempi

- `Write proposal #focused @computer`
- `File receipts #lowenergy @home`
- `Brainstorm campaign ideas #creative`
- `Process expenses #routine @computer`

### Perché i tag?

La tua produttività cambia durante la giornata:
- **Mattina:** molta concentrazione, affronta le attività #focused
- **Dopo pranzo:** poca energia, fai le attività #lowenergy o #routine
- **Momento creativo:** quando hai l’ispirazione, lavora alle attività #creative

---

## Usare i contesti in Mindwtr

Nella versione di sviluppo, quando modifichi un’attività o elabori la Inbox, apri l’elenco accanto a Contesti o Tag. Lascia vuota la ricerca per scorrere i valori salvati e quelli in uso, poi seleziona o deseleziona tutti quelli che ti servono.

### Aggiungere contesti

**Sintassi della cattura rapida:**
```
Task title @context1 @context2
Research topic #focused @computer
```
I nomi di contesti e tag accettano lettere e numeri Unicode (compresi caratteri CJK e lettere accentate).

Scrivi un contesto o un tag annidato come una sola parola con le barre, per esempio `@person/todd`. Metti tra virgolette un nome con spazi, per esempio `@"Two words"` o `#"two words"`.

**Modifica dell’attività:**
1. Apri l’editor dell’attività
2. Aggiungi i contesti nel campo Contesti (separati da virgole)

Mentre scrivi il nome di un contesto nella cattura rapida o nell’editor, i suggerimenti possono comprendere contesti di attività completate o archiviate ancora conservate. I suggerimenti iniziali restano pochi; le attività eliminate non forniscono suggerimenti. I filtri per contesto attivi non cambiano.

### Filtrare per contesto

**Computer:**
1. Vai nella vista **Prossimi passi** o **Contesti**
2. Fai clic sull’etichetta di un contesto per filtrare

**Dispositivi mobili:**
1. Vai nella scheda **Prossimi passi** o in **Contesti** dal menu laterale
2. Tocca un contesto per filtrare

**Vista Contesti (computer e dispositivi mobili):** tocca o fai clic su un contesto o un tag per vedere solo le sue attività. Per aggiungerne un altro alla selezione, tieni premuta la sua etichetta su dispositivo mobile, oppure fai Ctrl-clic su computer (Cmd-clic su macOS). Lo stesso gesto su un’etichetta già selezionata la toglie. Con due o più selezionati, scegli **Tutti** per richiedere ogni contesto o tag selezionato, oppure **Qualsiasi** per includere le attività che ne hanno almeno uno. Per esempio, seleziona `@alice` e `@bob` con **Qualsiasi** per vedere le attività dell’una o dell’altra persona. Per azzerare la selezione, tocca o fai clic di nuovo sull’unica etichetta selezionata. **Nessun contesto** è una selezione a parte, esclusiva.

Nei filtri delle liste di attività, le etichette passano per tre stati: seleziona un contesto o un tag una volta per includerlo, una seconda volta per escluderlo (appare barrato) e una terza volta per toglierlo dal filtro. Le etichette escluse nascondono sempre le loro attività, qualunque sia la modalità di corrispondenza.

Quando sono selezionati due o più contesti, compare il comando **Corrispondenza contesti**: **Tutti** (il valore predefinito) mostra le attività che hanno ogni contesto selezionato, mentre **Qualsiasi** mostra quelle che ne hanno almeno uno. I tag hanno lo stesso comando, **Corrispondenza tag**.

### Raggruppare per contesti o tag

Le barre degli strumenti delle liste di attività hanno anche un comando **Raggruppa**. Usalo per raggruppare le liste per contesto, ambito, progetto o tag quando scorri una lista lunga di Inbox, In attesa, Prima o poi, Riferimenti, Completate o Prossimi passi.

Raggruppare per tag è utile se preferisci lavorare per tag e li usi come principale criterio di classificazione.

---

## Contesti personalizzati

Puoi creare i tuoi contesti:

- `@Bob`: argomenti da discutere con Bob
- `@waiting-on-vendor`: in attesa della risposta di un fornitore
- `@car`: cose da fare in auto
- `@morning`: cose della routine del mattino

### Creare contesti personalizzati

Basta scrivere il nuovo contesto quando aggiungi un’attività:
```
Review contract @legal
```

Il contesto viene aggiunto ed è disponibile per i filtri.

### Gestire contesti e tag salvati

Puoi creare contesti e tag prima di assegnarli a un’attività. Apri **Impostazioni → Gestisci**, poi scegli **Aggiungi** sotto **Contesti** o **Tag**. Anche i nomi nuovi scritti mentre salvi un’attività vengono ricordati. I nomi salvati restano disponibili nei suggerimenti anche dopo che è stata tolta la loro ultima assegnazione; annullare una bozza non salva i suoi nomi nuovi.

Contesti e tag salvati si sincronizzano tra i dispositivi aggiornati. Aggiorna tutti i dispositivi prima di contare su questo elenco: le versioni precedenti dell’app possono ometterlo quando caricano i dati di sincronizzazione.

Per ripulire o rinominare i dati riutilizzabili:

- Apri **Impostazioni → Gestisci**
- Modifica **Contesti**, **Tag**, **Ambiti** e **Persone** da un unico punto
- Usalo per unire i doppioni, uniformare i nomi o eliminare i valori che non usi più

Ambiti e persone si possono creare anche mentre li assegni. Scrivi nella scelta dell’**ambito** o nel campo **Assegnata a**, poi scegli **Crea** o **Nuova persona** se non c’è una corrispondenza esatta.

### Modificare contesti e tag in blocco

Puoi aggiornare contesti e tag di molte attività insieme:

1. Entra nella modalità **Seleziona** in una vista a lista
2. Scegli le attività che vuoi modificare
3. Usa **Aggiungi tag**, **Rimuovi tag**, **Aggiungi contesto** o **Rimuovi contesto** nella barra delle azioni in blocco

Le azioni di rimozione elencano solo i valori che le attività selezionate hanno davvero, e puoi sceglierne diversi insieme. Le attività che non hanno un valore scelto restano invariate.

È utile quando vuoi riclassificare un intero gruppo di attività dopo una revisione settimanale o una pianificazione di progetto. Su dispositivo mobile la stessa barra di selezione offre **Aggiungi tag** e **Rimuovi tag**.

---

## Contesti e tag gerarchici

Organizza i contesti in una struttura annidata usando la barra:

| Sintassi          | Esempio di attività         |
| ----------------- | --------------------------- |
| `@work/meetings`  | Meeting prep @work/meetings |
| `@home/garage`    | Fix shelf @home/garage      |
| `#health/fitness` | Morning run #health/fitness |
| `#work/admin`     | File reports #work/admin    |

### Il genitore include i figli nei filtri

Quando filtri per un contesto genitore, sono inclusi tutti i figli:

| Filtro    | Mostra                                       |
| --------- | -------------------------------------------- |
| `@work`   | `@work`, `@work/meetings`, `@work/calls`     |
| `#health` | `#health`, `#health/fitness`, `#health/diet` |

In Contesti, un genitore come `@tools` viene proposto quando le attività dell’ambito di visualizzazione attuale usano `@tools/excavator`, anche se nessuna attività ha l’etichetta del genitore. Un filtro selezionato resta visibile e si può togliere anche quando arriva a zero risultati. I rami non selezionati spariscono dalle scelte quando non hanno attività idonee.

Usa un genitore per dare un nome a un tipo di contesto, per esempio `@person/todd`, `@person/emma` e `@place/bank`. Seleziona `@person` per vedere le attività di tutte le persone. In Contesti, un figlio elencato subito dopo il suo genitore mostra solo l’ultima parte, per esempio `/todd`.

Così puoi filtrare in modo generale mantenendo un’organizzazione precisa.

### Vantaggi

- **Ordine**: raggruppi i contesti collegati senza confusione
- **Flessibilità**: filtri in modo ampio o specifico
- **Compatibilità**: i contesti semplici funzionano come sempre

---

## Buone abitudini con i contesti

### Comincia in modo semplice

Parti con pochi contesti:
- @home
- @work
- @errands
- @computer

Aggiungine altri solo quando serve.

### Sii coerente

Usa sempre la stessa grafia e lo stesso formato:
- ✓ `@home` (sempre)
- ✗ `@Home`, `@house`, `home`

### Combina i contesti

Le attività possono avere più contesti:
- `@computer @work`: serve il computer al lavoro
- `@phone @anywhere`: telefonata da qualsiasi luogo
- `#focused @home`: lavoro concentrato a casa

### Contesti di persona

Aggiungi contesti di persona per gli argomenti da discutere:
```
Discuss project timeline @Sarah
Ask about budget @manager
```

Quando vedi Sarah, cerca `@Sarah` per trovare tutti gli argomenti.

---

## Lavorare con i contesti

### Pianificazione del mattino

1. Pensa a dove sarai oggi
2. Filtra Prossimi passi per il contesto giusto
3. Scegli le attività per oggi

### Cambio di luogo

Quando cambi luogo:
1. Filtra per il nuovo contesto (@work → @home)
2. Guarda che cosa puoi fare lì
3. Scegli l’attività successiva

### Incontro imprevisto

Quando qualcuno telefona o passa senza preavviso:
1. Cerca il suo nome o il suo contesto
2. Rivedi gli argomenti da discutere
3. Affronta gli elementi In attesa che lo riguardano

---

## Contesti o tag?

In Mindwtr sia i `@contexts` sia i `#tags` possono filtrare le attività, ma rispondono a domande diverse:

| Simbolo | A quale domanda risponde      | Uso tipico                           | Esempi                     |
| ------ | ----------------------------- | ------------------------------------ | -------------------------- |
| `@`    | Dove o con che cosa posso farlo? | Vincolo di luogo, strumento o persona | @home, @work, @phone    |
| `#`    | Di che cosa si tratta?        | Argomento, energia, modalità o etichetta | #focused, #lowenergy   |

### In pratica

- Usa i **contesti `@`** come *filtri per agire* (i luoghi, gli strumenti, le persone che ti servono).
- Usa i **tag `#`** per *classificare* (livello di energia, argomento o raggruppamenti trasversali ai progetti).
- Entrambi supportano le **gerarchie** (per esempio `@work/meetings`, `#health/fitness`).

---

## Vedi anche

- [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow)
- [Ambiti e persone](/it/use/areas-people)
- [Guida per computer](/it/use/desktop)
- [Guida per dispositivi mobili](/it/use/mobile)

## Salvare un filtro di Contesti

Dalla v1.3.8 apri **Filtri** in Contesti per scegliere gli stati non conclusi, compreso **Prima o poi**, ed escludere dei progetti. All’apertura questi filtri partono con Inbox, Prossimo passo, In attesa e Prima o poi selezionati; cambia gli stati come ti serve. Le scelte dei progetti passano per incluso, escluso e non selezionato. Salva la selezione per riusarla nell’app o sceglierla come lista di un widget. I confini degli ambiti valgono comunque, e un risultato vuoto resta vuoto.

Per esempio, scegli `@person/Emma`, tieni Prossimo passo, In attesa e Prima o poi ed escludi un progetto condiviso. Nella v1.3.8 i filtri salvati di Contesti comprendono le attività non concluse; Completate, Archiviate e Riferimenti restano separati. Il salvataggio non è disponibile per **Nessun contesto** o per una selezione mista di contesti e tag con **Qualsiasi**; scegli una selezione rappresentabile prima di salvare.

Dalla v1.3.9 anche **Riferimento** è disponibile nei filtri di Contesti. Un nuovo filtro include Riferimento insieme a Inbox, Prossimo passo, In attesa e Prima o poi; le selezioni di stato già salvate restano invariate. Completate e Archiviate restano fuori dai filtri salvati di Contesti. I widget includono Riferimento solo se è selezionato nel filtro salvato, e le righe di Riferimento si aprono senza l’azione di completamento.

Toccando l’intestazione di un widget che usa un filtro salvato di Contesti si apre l’interfaccia di Contesti con quel filtro selezionato, così puoi controllare e cambiare i criteri. Le altre liste dei widget mantengono le loro destinazioni.

### Modificare in blocco le stime di tempo

Nelle versioni di sviluppo attiva **Stime di tempo**, poi apri **Contesti → Filtri → Tempo stimato → Senza stima**. Seleziona le attività da aggiornare e apri **Organizza in blocco**. Scegli una stima e applicala. Le attività aggiornate escono dalla lista filtrata. Puoi salvare questo filtro per la prossima revisione.

«Organizza in blocco» mantiene la stima di ogni attività, a meno che tu non scelga un valore o la cancelli esplicitamente.
