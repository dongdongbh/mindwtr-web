# Matrice di Eisenhower

La matrice di Eisenhower classifica il lavoro in base a due domande: è importante? È urgente? Mindwtr può interpretare la priorità di un’attività come una delle quattro risposte possibili. Si tratta di un modo facoltativo di considerare i tuoi prossimi passi.

La matrice è **disattivata** per impostazione predefinita.

---

## Attivarla

1. Controlla che **Priorità** sia attiva. Su computer si trova in **Impostazioni → GTD → Funzionalità**. Su iOS e Android, mostra il campo Priorità in **Impostazioni → GTD → Editor attività**.
2. Apri **Impostazioni → GTD → Funzionalità** e attiva **Matrice di Eisenhower**. L’interruttore compare solo quando Priorità è attiva.
3. In **Adesso**, apri **Raggruppa** (sui telefoni: il pulsante delle opzioni di visualizzazione, poi **Raggruppa**) e scegli **Matrice di Eisenhower**.

Se disattivi Priorità, si disattiva anche la matrice.

## Come le priorità diventano quadranti

Quando la matrice è attiva, ogni punto dell’app che mostra una priorità mostra invece il nome del quadrante. Il campo si chiama ancora **Priorità**.

| Priorità | Quadrante | Che cosa fare |
|---|---|---|
| Urgente | **Importante e urgente** | Falle per prime. |
| Alta | **Importante, non urgente** | Pianifica un momento per farle. |
| Media | **Urgente, non importante** | Falle in fretta o delegale. |
| Bassa | **Nessuno dei due** | Eliminale o rimandale. |

::: warning Attività che avevi già impostato su Media
Un’attività che ha già priorità Media compare come **Urgente, non importante** appena attivi la matrice. Scorri una volta quelle attività e sposta quelle che vanno altrove.
:::

### Attività senza priorità

Un’attività senza priorità va in **Urgente, non importante** quando è in Oggi: in scadenza oggi, scaduta o con inizio oggi (le date di inizio contano finché Adesso le include). Ogni altra attività senza priorità va in **Nessuno dei due**.

La priorità che imposti tu vince sempre sulle date. Un’attività con priorità Bassa che scade oggi resta in **Nessuno dei due**.

## Mettere un’attività in un quadrante

- **Scelta della priorità**: ogni opzione mostra il nome del suo quadrante e il significato in una riga.
- **Cattura rapida**: scrivi il codice di un quadrante. Il codice funziona solo quando la matrice è attiva; altrimenti resta nel titolo.

  | Codice | Quadrante | Priorità salvata |
  |---|---|---|
  | `/q1` | Importante e urgente | Urgente |
  | `/q2` | Importante, non urgente | Alta |
  | `/q3` | Urgente, non importante | Media |
  | `/q4` | Nessuno dei due | Bassa |

  `/priority:<level>` funziona ancora e, se scrivi entrambi, vince lui.
- **Trascinamento su computer**: nella griglia 2×2, trascina un’attività dalla maniglia in un altro quadrante. Cambia solo la priorità. Date, stato e tutto il resto rimangono com’erano. Se la rilasci su **Nessuno dei due**, la priorità diventa Bassa.

## Che cosa mostra Adesso

Con **Raggruppa → Matrice di Eisenhower**, Adesso riunisce Oggi e Prossimi passi in un’unica sezione **Prossimi passi** e la divide nei quattro quadranti. L’intestazione di ogni quadrante ha una breve nota su che cosa farne.

- In una finestra larga su computer i quadranti formano una griglia 2×2, e ognuno scorre per conto suo. Un quadrante vuoto spiega come riempirlo.
- In una finestra stretta e sui telefoni i quadranti sono uno sotto l’altro, come gruppi che puoi comprimere. I quadranti vuoti sono nascosti.
- **Scelte di oggi** resta in alto. **Revisione in scadenza** e **In arrivo** restano sotto.
- Filtri, ordinamento e filtri salvati di Adesso funzionano come al solito. Un widget mostra un filtro salvato con questo raggruppamento come un semplice elenco.

## Altri dispositivi, versioni precedenti, MCP ed esportazioni

- L’interruttore si sincronizza con le altre impostazioni GTD quando la sincronizzazione delle impostazioni GTD è attiva.
- Un dispositivo con Mindwtr 1.4.0 o precedente mostra i nomi normali delle priorità e non offre il raggruppamento a matrice. Quando quel dispositivo salva le sue impostazioni, il tuo dispositivo più aggiornato mantiene il raggruppamento a matrice.
- MCP, le esportazioni CSV e JSON e il testo delle attività condivise usano sempre i nomi normali delle priorità (`low`, `medium`, `high`, `urgent`). Il valore salvato non cambia mai; cambia solo il nome mostrato nell’app.

## Che posto ha in GTD

GTD sceglie il prossimo passo in base al contesto, al tempo disponibile, all’energia e solo dopo alla priorità. La matrice dà parole più chiare a quest’ultimo passaggio. Usala dopo aver filtrato Adesso su ciò che puoi fare qui e ora. Continua a catturare, elaborare e rivedere come prima. Le attività in **Nessuno dei due** sono buone candidate per Prima o poi alla prossima revisione settimanale.

## Pagine collegate

- [Il flusso di lavoro GTD: come Adesso ordina le azioni disponibili](/it/use/gtd-workflow#how-focus-sorts-available-actions)
- [Timer Pomodoro](/it/use/pomodoro-focus)
