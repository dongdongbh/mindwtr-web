# Revisione giornaliera

La revisione giornaliera è una procedura di riorganizzazione snella che ti permette di restare in pari tra una revisione settimanale e l’altra. Su computer si trova nella vista Revisione, su dispositivo mobile come schermata della revisione giornaliera.

Il punto non è l’ordine. Bastano pochi minuti per colmare il divario tra ciò che riportano le tue liste e la realtà del momento, così potrai fare affidamento sulle liste per il resto della giornata, invece di tenere a mente le questioni in sospeso.

## Il flusso

L’ordine predefinito è:

1. Oggi e calendario
2. Inbox, solo quando ci sono attività nella Inbox
3. In attesa
4. Scelte di oggi, se attivo
5. Fine

I passi Inbox e In attesa vengono volutamente prima delle scelte di oggi: le nuove catture vengono elaborate per prime, e gli elementi che stavi aspettando possono passare a Prossimo passo quando si sbloccano, così sono tra i candidati quando scegli le cose di oggi. In attesa segue la data di revisione dell’attività; se non ce n’è una valida, usa la data di inizio. Una data futura rimanda la domanda, mentre una data di revisione esplicita già arrivata permette il sollecito anche prima che l’attività inizi. Le attività senza nessuna delle due date restano disponibili per il sollecito. I passi vuoti vengono saltati.

Con un calendario collegato, il passo Oggi elenca tutti gli eventi di oggi e di domani; nei giorni pieni scorri per vedere il resto.

## Impostazioni

Il passo delle scelte di oggi dipende da:

```typescript
settings.gtd.dailyReview.includeFocusStep
```

Su computer e dispositivi mobili corrisponde all’impostazione «Includi il passaggio Scelte di oggi» nelle impostazioni GTD. Il passo è mostrato per impostazione predefinita. Imposta il valore a `false` per usare il flusso più breve Oggi/Inbox/In attesa.

Impostazioni collegate:

| Impostazione | A che cosa serve |
| --- | --- |
| `settings.gtd.defaultScheduleTime` | Precompila i campi di pianificazione manuale. |
| `settings.weekStart` | Decide la disposizione della settimana nel calendario. |
| `settings.calendar.viewMode` | Memorizza la modalità di visualizzazione del calendario usata nel resto dell’app. |

## Comportamento su computer

Su computer il passo attuale della revisione viene salvato nella memoria locale finché la finestra è aperta. Se chiudi e riapri la finestra, riparti dallo stesso passo; concludere la revisione cancella il passo salvato.

Le righe delle attività dentro la revisione usano le normali azioni rapide e i dettagli dell’attività, comprese le azioni su ambito e progetto dove disponibili.

## Comportamento su dispositivi mobili

Su dispositivo mobile si usa la stessa impostazione GTD per il passo delle scelte di oggi e la revisione è una schermata a sé. Ha gli stessi passi del flusso su computer, con comandi di navigazione propri dei dispositivi mobili.

## Pagine collegate

- [Revisione settimanale](/it/use/weekly-review)
- [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow)
- [Integrazione con il calendario](/it/use/calendar-integration)
