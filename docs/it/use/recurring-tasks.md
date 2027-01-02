# Attività ricorrenti

Usa le attività ricorrenti per le cose che devono tornare secondo un calendario o dopo che le hai completate: revisioni, faccende, abitudini, rinnovi e manutenzioni.

La ricorrenza si imposta nell’editor dell’attività. Se usi la cattura rapida, crea prima l’attività, poi aprila per modificarla.

## Impostare un’attività ricorrente

1. Apri l’attività.
2. Modifica l’attività.
3. Trova il campo **Ricorrenza** nella sezione della pianificazione.
4. Scegli **Giornaliera**, **Settimanale**, **Mensile** o **Annuale**.
5. Sistema i dettagli della ripetizione.
6. Salva l’attività.

I comandi della ricorrenza compaiono nella schermata di modifica dell’attività, su computer e dispositivi mobili.

La scadenza è facoltativa. Se lasci vuote le date di inizio, di scadenza e di revisione, completare l’attività dà all’occorrenza successiva una data di inizio calcolata dal giorno del completamento e dalla regola di ripetizione; non aggiunge una scadenza. Per esempio, completare oggi un’attività giornaliera senza date crea l’attività successiva con data di inizio domani. Imposta una data di inizio per scegliere quando la prima occorrenza diventa disponibile, e una scadenza solo quando c’è davvero un termine.

## Opzioni di ripetizione

| Opzione | Quando usarla |
| --- | --- |
| **Giornaliera** | Abitudini e routine quotidiane. |
| **Settimanale** | Revisioni settimanali, riunioni, commissioni o manutenzioni. |
| **Mensile** | Bollette, revisioni mensili, abbonamenti o checklist mensili. |
| **Annuale** | Rinnovi annuali, tasse, iscrizioni e anniversari. |

Ogni tipo di ripetizione può usare **Ripeti ogni** per saltare degli intervalli. Per esempio, ogni 2 settimane o ogni 3 mesi.

Le attività settimanali possono scegliere giorni precisi della settimana. Le attività mensili possono ripetersi un giorno al mese o in più giorni che scegli tu (per esempio l’1 e il 16), oppure usare **Personalizzata** per schemi come un giorno preciso della settimana o l’ultimo giorno del mese.

Per l’ultimo giorno dal lunedì al venerdì di ogni mese, scegli **Personalizzata → ultimo → Giorno feriale (lun–ven)**. Così salti i fine settimana, ma non le festività. Se sincronizzi più dispositivi, aggiornali tutti prima di usare questo schema.

## Solo in certi mesi

Una ripetizione giornaliera, settimanale o mensile può saltare una parte dell’anno. Sul computer, apri le impostazioni della ripetizione e spunta **Solo in questi mesi**. Su iPhone, iPad e Android, apri le impostazioni della ripetizione dell’attività, scegli **Giornaliera**, **Settimanale** o **Mensile** e attiva **Solo in questi mesi**. Poi scegli i mesi. Per esempio, scegli **Giornaliera** con gennaio per un’attività che fai ogni giorno di gennaio, oppure **Settimanale** il sabato con luglio per un lavoretto estivo. Il mese della data dell’attività è già selezionato. Almeno un mese deve restare selezionato. Per tornare a ripetere in tutti i mesi, disattiva l’opzione.

Mindwtr salta gli altri mesi. Un’attività giornaliera limitata a gennaio che completi il 31 gennaio torna il 1° gennaio dell’anno dopo. **Termina** continua a fermare la serie alla sua data o dopo il suo numero di occorrenze. Una ripetizione non si può ancora limitare agli anni pari o dispari, come ogni giorno di gennaio nel 2027, 2029 e 2031.

Aggiorna tutti i dispositivi prima di usare questa opzione. Mindwtr 1.4.0 e precedenti conservano i mesi nella maggior parte delle modifiche, ma la loro finestra **Personalizzata** mensile li perde, e se uno di questi completa l’attività, quella successiva si ripete in tutti i mesi.

## Mesi corti e fine del mese

Le ripetizioni mensili e annuali ricordano come riferimento il giorno del mese che hai impostato all’inizio. Quando un mese è troppo corto, la data passa all’ultimo giorno di quel mese, poi torna al giorno di riferimento appena arriva un mese più lungo.

- Un’attività con riferimento al 30 cade il 28 febbraio, poi torna al 30 a marzo.
- Per ripetere l’ultimo giorno di ogni mese, imposta la prima data il **31** di un mese qualsiasi. Un riferimento al 31 cade nel vero ultimo giorno di ogni mese: 30 settembre, 31 ottobre, 30 novembre, 28 febbraio.

Il riferimento viene dalla data che imposti, quindi un’attività creata per il 30 settembre resta sul 30: non salta al 31 ottobre. Le ripetizioni dopo il completamento calcolano invece ogni data successiva dal giorno in cui hai completato l’attività, quindi non hanno un riferimento fisso.

## Calendario fisso o dopo il completamento

Per impostazione predefinita Mindwtr segue un calendario fisso. Usalo per scadenze o impegni che devono restare legati al calendario.

Esempi:

- Pagare l’affitto ogni mese.
- Rivedere le finanze il primo sabato del mese.
- Rinnovare l’assicurazione ogni anno.

Attiva **Ripeti dopo il completamento** quando l’attività successiva deve dipendere da quando finisci quella attuale.

Esempi:

- Annaffiare le piante 3 giorni dopo l’ultima volta.
- Pulire i filtri 2 settimane dopo il completamento.
- Sollecitare 1 mese dopo il sollecito precedente.

Per una nuova attività, imposta la data della prima volta in cui vuoi farla e lascia aperta l’attività. Non devi segnarla come completata per far partire la ripetizione. Segna l’attività come completata solo quando l’hai fatta: Mindwtr conta l’intervallo da quel giorno. Per esempio, un’attività che si ripete ogni 60 giorni ha la sua prima data il 17 gennaio. Se la completi quel giorno, la successiva è il 18 marzo. Se la completi il 20 gennaio, la successiva è il 21 marzo. Se la completi prima della sua data, Mindwtr conta da quella data, quindi la successiva resta il 18 marzo.

La data di inizio è il giorno in cui l’attività compare per la prima volta. Mindwtr non vi aggiunge l’intervallo. Se hai già fatto l’attività una volta, per esempio il 18 novembre, fai clic destro sul pulsante di completamento (su dispositivo mobile tieni premuto **Completata**) e scegli quel giorno come data di completamento. L’attività successiva comincia allora il 17 gennaio. Una data senza orario invia una notifica solo se imposti un orario in **Impostazioni → Notifiche → Promemoria di inizio senza orario**.

Su computer, iPhone e iPad, le impostazioni della ripetizione mostrano anche un’anteprima della data successiva. Con **Ripeti dopo il completamento**, l’anteprima mostra la data successiva che avresti completando l’attività oggi. Quando la data dell’attività è passata, questa anteprima si sposta avanti di un giorno ogni giorno. La data dell’attività stessa non si sposta. Dalla versione 1.4.2, questa anteprima dice **Se completata oggi, prossima data**.

Quando una ripetizione dopo il completamento sceglie anche dei giorni della settimana o un giorno del mese, l’attività successiva cade nel primo giorno corrispondente dell’ultima settimana (o mese) dell’intervallo. Completare «ogni 2 settimane la domenica» di martedì la riporta alla domenica dopo la prossima, non alla domenica che arriva.

Se hai finito un’attività prima ma la segni come completata solo dopo, completala indicando l’ora effettiva (clic destro sul pulsante di completamento su computer, oppure tieni premuto **Completata** nel menu degli stati su dispositivo mobile): l’occorrenza successiva verrà pianificata da quando hai finito.

## Saltare un’occorrenza

Per un’attività ricorrente a calendario fisso con una data di inizio, di scadenza o di revisione, apri il menu dell’attività e scegli **Salta questa ricorrenza**. Mindwtr archivia quell’occorrenza senza segnarla come completata e crea l’attività successiva prevista. Se la serie ha raggiunto il limite indicato in **Termina**, non viene creata nessuna nuova attività. Puoi saltare allo stesso modo un’altra data persa.

Le attività con **Ripeti dopo il completamento** non si possono saltare così, perché la loro data successiva dipende da quando completi quella attuale.

## Terminare una ricorrenza

Usa **Termina** per decidere quando si ferma la serie:

| Impostazione | Significato |
| --- | --- |
| **Mai** | Continua a creare l’attività successiva dopo ogni completamento. |
| **Alla data** | Si ferma quando l’occorrenza successiva supererebbe la data scelta. |
| **Dopo** | Si ferma dopo il numero di occorrenze scelto. |

## Anteprima nel calendario

Mindwtr tiene una sola attività attiva per ogni serie ricorrente. Crea la vera attività successiva quando completi quella attuale o salti un’occorrenza a calendario fisso.

Attiva **Mostra occorrenze future nel calendario** quando vuoi un’anteprima della serie per pianificare. Il calendario disegna ogni occorrenza nel mese, nella settimana o nel periodo visibile: un’attività giornaliera riempie tutti i giorni visibili. Queste anteprime ti aiutano a pianificare, ma non sono attività attive in più.

## Che cosa succede quando la completi

Quando completi un’attività ricorrente, Mindwtr crea l’attività successiva con lo stesso titolo, progetto, ambito, contesti, tag, note, promemoria e gli altri dettagli. Per impostazione predefinita le voci della checklist vengono azzerate per l’occorrenza successiva.

Se l’attività ha una scadenza, una data di inizio o una data di revisione, Mindwtr le fa avanzare secondo la regola di ricorrenza. I valori con la sola data restano con la sola data.

Quando sono impostate sia la data di inizio sia la scadenza, la regola di ripetizione segue la scadenza e mantiene la distanza dalla data di inizio. Per esempio, una regola sui giorni feriali con l’inizio un giorno prima della scadenza può dare un inizio di domenica per una scadenza di lunedì. Per una routine che deve iniziare nei giorni feriali e non ha una scadenza, usa una data di inizio senza scadenza.

Prima della v1.3.5, un’attività a calendario fisso con data di inizio e senza scadenza avanzava di un solo intervallo dopo un completamento in ritardo, anche se la data successiva era già passata. Dalla v1.3.5, completarla in ritardo salta le occorrenze perse mantenendo il ritmo originale. Un inizio con la sola data può cadere nel giorno in cui l’hai completata; un inizio con un orario deve essere successivo all’ora del completamento. **Salta questa ricorrenza** fa comunque avanzare di un solo intervallo. Attiva **Ripeti dopo il completamento** per far dipendere l’occorrenza successiva da quando finisci: completare oggi un’attività giornaliera pianifica la successiva per domani. Nessuna delle due modalità completa o scarta da sola un’attività non finita a mezzanotte. Le date di inizio, di scadenza e di revisione mantengono le loro distanze quando avanzano.

L’attività successiva resta fuori da Adesso e da Prossimi passi finché non arriva la sua data. Una data di inizio futura la rimanda come al solito, e un’attività ricorrente senza data di inizio viene rimandata fino alla sua data successiva (la prima tra scadenza e data di revisione). Un’occorrenza successiva prevista per un giorno futuro resta quindi fuori da quelle liste. Le occorrenze rimandate restano visibili in **Progetti** e in **Cerca**.

Questa regola vale per ogni attività ricorrente dal momento in cui esiste, non solo per l’occorrenza che segue un completamento. Un’attività singola con una scadenza resta visibile prima del termine, così puoi lavorarci in anticipo, mentre un’attività ricorrente considera quella stessa data come il giorno in cui deve ricomparire: due attività con la stessa scadenza possono quindi comportarsi in modo diverso in Adesso, se una delle due si ripete. Per far comparire un’attività ricorrente prima della sua data, dalle una data di inizio: comparirà in Adesso e in Prossimi passi da quel giorno, mantenendo la scadenza.

Una normale attività ricorrente con voci di checklist ha, nell’editor della checklist, l’opzione **Reimposta la checklist alla prossima ricorrenza**, attiva per impostazione predefinita. Disattivala per portare nell’occorrenza successiva le voci spuntate e non spuntate, anche quando ne salti una. Cambiare questa impostazione non cambia la checklist attuale. Ogni occorrenza riceve una copia indipendente: le modifiche successive non riscrivono le occorrenze precedenti o già create. Una checklist tutta spuntata non completa da sola una normale routine. Le attività in modalità lista si azzerano sempre. Usa app aggiornate su tutti i dispositivi e un server self-hosted aggiornato: le versioni precedenti possono perdere questa preferenza o azzerare i progressi quando creano l’occorrenza successiva.

## Pagine collegate

- [Il flusso di lavoro GTD in Mindwtr](/it/use/gtd-workflow)
- [Revisione giornaliera](/it/use/daily-review)
- [Integrazione con il calendario](/it/use/calendar-integration)
