# Importazione CSV di Mindwtr

Mindwtr può importare un semplice file CSV che segue una struttura di colonne documentata. È la strada generica per le app che non hanno un’importazione dedicata ma possono esportare un foglio di calcolo.

Origini supportate:

- un singolo file `.csv`
- un archivio `.zip` che contiene uno o più file CSV

L’importazione è disponibile su computer e dispositivi mobili da **Impostazioni → Dati → Importa da Mindwtr CSV**. Prima di scrivere qualsiasi cosa, Mindwtr mostra un’anteprima con i conteggi e gli avvisi.

## Quando usare questa importazione

Preferisci un’importazione dedicata quando la tua app compare in [Importare dati da altre app](/it/import/). Quelle importazioni leggono l’esportazione propria dell’app e ne conoscono già le particolarità.

Ricorri al CSV di Mindwtr quando la tua app non è nell’elenco. Esporta il CSV che l’app produce, rinomina in un foglio di calcolo le celle dell’intestazione con i nomi di colonna qui sotto e importa il risultato. Così conservi molto più che incollando un elenco di titoli: progetti, sezioni, ambiti, stati, date, tag, contesti, checklist e regole di ripetizione arrivano tutti a destinazione.

## Formato del file

- **Codifica:** UTF-8. Un eventuale BOM (byte-order mark) viene tolto in automatico. Le altre codifiche vengono decodificate con tolleranza e potrebbero perdere le lettere accentate, quindi salva in UTF-8 quando il tuo foglio di calcolo lo permette.
- **Separatore:** riconosciuto dalla prima riga non vuota. Funzionano la virgola, il punto e virgola e la tabulazione.
- **Virgolette:** CSV standard. Racchiudi un valore tra `"` quando contiene il separatore, un a capo o una virgoletta, e scrivi una virgoletta interna come `""`.
- **Riga di intestazione:** obbligatoria. Deve esserci `Title`, altrimenti l’importazione si ferma con un errore invece di tirare a indovinare.
- **Nomi delle colonne:** riconosciuti senza badare a maiuscole e ordine. Sono sempre i nomi inglesi qui sotto, qualunque sia la lingua dell’interfaccia di Mindwtr.
- **Colonne sconosciute:** ignorate, con un avviso che ne indica il numero e la posizione nell’intestazione.
- **Righe vuote:** saltate senza avvisi. Una riga che ha altri contenuti ma nessun titolo viene saltata con un avviso.
- **Celle NULL:** una cella che contiene solo `NULL` viene considerata vuota. I file CSV esportati dai database SQL scrivono così i valori mancanti.

## Elenco delle colonne

Tutte le colonne tranne `Title` sono facoltative, e ti servono solo quelle che usi davvero.

| Colonna | Valori accettati | Che cosa fa Mindwtr |
| --- | --- | --- |
| `Title` | qualsiasi testo | Obbligatoria. Il titolo dell’attività. |
| `Description` | qualsiasi testo | La descrizione dell’attività. Gli a capo vengono conservati dentro un valore tra virgolette. |
| `Status` | `inbox`, `next`, `waiting`, `someday`, `reference`, `done`, `archived` | Senza distinzione tra maiuscole e minuscole. Se è vuota, lo stato diventa `archived` quando c’è `Cancelled At`, altrimenti `done` quando c’è `Completed At`, altrimenti `next` quando la riga indica un progetto, altrimenti `inbox`. Un valore che Mindwtr non riconosce diventa `inbox` con un avviso. |
| `Project` | il nome di un progetto | Crea il progetto una volta sola e ci mette l’attività. I nomi vengono confrontati senza badare alle maiuscole. |
| `Section` | il nome di una sezione del progetto di quella riga | Richiede un `Project` sulla stessa riga. Senza, il valore viene ignorato con un avviso. |
| `Area` | il nome di un ambito | Con un `Project` sulla riga, l’ambito contiene il progetto. Senza, è l’attività stessa a finire nell’ambito. |
| `Contexts` | nomi separati da virgole o punti e virgola | Aggiunge la `@` iniziale quando manca ed elimina le ripetizioni. |
| `Tags` | nomi separati da virgole o punti e virgola | Aggiunge il `#` iniziale quando manca, scrive il tag in minuscolo ed elimina le ripetizioni. |
| `Assigned To` | il nome di una persona | Imposta la persona assegnata, che è ciò che alimenta la lista In attesa. |
| `Priority` | `high`, `medium`, `low`, oppure `1`, `2`, `3` | Qualsiasi altro valore lascia la priorità vuota. |
| `Energy` | `high`, `medium`, `low` | Qualsiasi altro valore lascia vuoto il livello di energia. |
| `Start Date` | una data o una data con ora | La data di rinvio. L’attività resta fuori da Adesso finché non arriva. |
| `Due Date` | una data o una data con ora | La scadenza. |
| `Review Date` | una data o una data con ora | La data di scadenzario per riconsiderare l’attività più avanti. |
| `Completed At` | una data con ora | La data e ora del completamento. Quando manca `Cancelled At`, trasforma uno `Status` vuoto in `done`. Viene conservata solo per le attività `done` o `archived` non annullate. |
| `Cancelled At` | una data con ora | La data e ora dell’annullamento. Con uno `Status` vuoto, sceglie `archived` prima di considerare `Completed At`. Viene conservata solo per le attività `archived`; l’annullamento cancella `Completed At` e non genera un’occorrenza ricorrente. |
| `Created At` | una data con ora | La data e ora di creazione. Se è vuota, l’attività risulta creata al momento dell’importazione. |
| `Checklist` | voci separate da a capo o da `\|` | Diventa la checklist dell’attività. Una voce scritta come `[x] Buy stamps` parte completata; `[ ] Buy stamps` e un semplice `Buy stamps` partono aperte. Un’attività con voci di checklist diventa un’attività in modalità lista. |
| `Location` | qualsiasi testo | Il campo del luogo dell’attività. |
| `Order` | un numero | Ordina l’attività tra quelle dello stesso progetto, ambito o Inbox. Le righe senza numero, o con lo stesso numero, mantengono l’ordine che avevano nel file. |
| `ID` | qualsiasi identificativo stabile | Dà alla riga un’identità duratura per le reimportazioni. Un valore che ripete quello di una riga precedente nella stessa importazione viene scartato con un avviso. |
| `Recurrence` | una regola di ripetizione come `FREQ=WEEKLY;BYDAY=MO,TH` | Imposta come si ripete l’attività. Aggiungi `;X-MINDWTR-STRATEGY=FLUID` per una ripetizione calcolata dal giorno in cui completi l’attività invece che dalla sua data. Una regola che Mindwtr non può esprimere viene saltata con un avviso che indica la riga, e quell’attività arriva senza ripetizione. |

## Date e ore

- Una data da sola, come `2026-09-01`, resta una semplice data. Mindwtr non inventa un orario di mezzanotte.
- Una data con ora senza fuso, come `2026-09-05 14:30`, mantiene esattamente quell’orario.
- Un valore che finisce con `Z` o con uno scostamento come `+02:00` viene salvato come l’istante preciso che indica.
- `Created At`, `Completed At` e `Cancelled At` vengono sempre salvati come istante preciso, perché registrano quando qualcosa è successo davvero.
- Un valore che Mindwtr non sa leggere viene lasciato vuoto, e l’anteprima indica il numero e la posizione delle celle interessate.
- Sono accettate le date e ore in stile SQL come `2026-02-21 22:44:00.6390000 +00:00`: le cifre decimali in più e lo spazio prima dello scostamento vengono normalizzati.

Il formato più sicuro da scrivere è ISO 8601 (`YYYY-MM-DD`). Mindwtr prova anche altri formati, ma una colonna del foglio di calcolo che contiene ancora date nel formato locale è il motivo più comune per cui dei valori vengono saltati.

## Esempio pratico

```csv
Title,Description,Status,Project,Section,Area,Contexts,Tags,Priority,Start Date,Due Date,Checklist,ID
Book the venue,Needs 60 seats,next,Team Offsite,Logistics,Work,@phone,#offsite,high,2026-09-01,2026-09-12,[x] Shortlist venues|[ ] Call first choice,offsite-1
Draft the agenda,,next,Team Offsite,Programme,Work,@computer,"#offsite, #writing",medium,,2026-09-20,,offsite-2
Buy a whiteboard,,inbox,,,,@errands,,,,,,offsite-3
```

Quel file crea un ambito, un progetto al suo interno con due sezioni, due attività in quel progetto, una checklist di due voci sulla prima delle due e un’attività sciolta nella Inbox.

## Come si importa

1. Apri **Impostazioni → Dati → Importa da Mindwtr CSV**.
2. Scegli il tuo file `.csv` o `.zip`.
3. Leggi l’anteprima. Indica quante attività, ambiti, progetti, sezioni e voci di checklist verranno creati, quante attività restano fuori dai progetti, i primi progetti con il numero delle loro attività e tutti gli avvisi.
4. Conferma l’importazione, oppure annulla se i conteggi non ti tornano.

Prima di scrivere, Mindwtr salva uno snapshot di ripristino. Se il risultato non è quello che volevi, ripristinalo da **Impostazioni → Sincronizzazione → Snapshot di ripristino**. Su iPhone e iPad con la v1.4.0 o successive, usa **Impostazioni → Dati → Backup → Snapshot di ripristino**.

## Reimportare lo stesso file

Mindwtr dà a ogni riga un’identità stabile, quindi importare due volte lo stesso file non duplica nulla.

- Con una colonna `ID`, l’identità segue quel valore. Cambiare il titolo o altri contenuti mantenendo lo stesso `ID` non crea un’attività nuova.
- Senza una colonna `ID`, l’identità usa un’impronta del contenuto del documento e la posizione della riga (più il file di origine dentro uno ZIP). Reimportare lo stesso file ne salta le attività. Cambiare il contenuto del file, compreso un titolo, o aggiungere o togliere righe può creare identità nuove e duplicare le attività.
- Mindwtr salta le attività con un’identità corrispondente, comprese quelle che hai eliminato. Non aggiorna le attività esistenti e non ripristina quelle eliminate.
- Se elimini un progetto importato e poi importi di nuovo il file, Mindwtr non ricrea quel progetto; le eventuali attività nuove arrivano senza progetto.
- Usa valori `ID` nuovi e unici solo quando vuoi davvero importare delle copie nuove. Così puoi duplicare attività che hai già.
- Se il nome di un ambito o di un progetto importato appartiene già a qualcos’altro, al nuovo viene aggiunto `(Mindwtr CSV)` al nome e un avviso lo segnala.

## Esportare da Mindwtr

Mindwtr scrive lo stesso formato, quindi il giro di andata e ritorno è completo. **Impostazioni → Dati → Backup → Esporta CSV** salva le attività in uso in un file CSV, su computer e dispositivi mobili.

- Su computer l’esportazione CSV è disponibile tra le azioni della selezione in blocco. Filtra una lista di attività o la vista Contesti, scegli **Seleziona**, seleziona le attività che vuoi, poi scegli **Esporta le attività selezionate in CSV**. Vengono esportate solo le attività selezionate, comprese le righe selezionate fuori dalla parte visibile. Per includere tutta la lista filtrata, espandi i gruppi che ti interessano prima di usare **Seleziona tutto**. L’esportazione non cambia le tue attività né la selezione. L’esportazione completa dei dati resta nelle Impostazioni.
- La colonna `ID` viene sempre scritta, quindi reimportare un’esportazione salta le attività corrispondenti, comprese quelle eliminate, con un avviso. Le modifiche fatte a un file esportato **non** vengono riportate nell’app: cambia quelle attività direttamente nell’app. Valgono le note sull’identità descritte sopra.
- Le attività eliminate non vengono esportate. Il CSV non conserva la cronologia delle eliminazioni.
- La ricorrenza viene scritta come la regola di ripetizione che l’importazione rilegge, quindi le ripetizioni sopravvivono al giro completo. Non viene scritto a che punto è arrivata una serie con un numero fisso di occorrenze, quindi una ripetizione importata parte con una serie nuova.
- Per una copia completa, comprese le impostazioni e la cronologia degli elementi eliminati, usa invece il [backup](/it/data-sync/backup-restore) JSON.

## Che cosa non fa questa importazione

- **Regole di ripetizione che Mindwtr non può esprimere.** Una regola basata su `BYSETPOS`, o che si ripete più spesso di una volta al giorno, viene segnalata con la sua riga e l’attività arriva senza ripetizione, mai con un’approssimazione della regola che hai scritto.
- **Gerarchia di sottoattività.** Non c’è una colonna per l’attività madre. Usa `Checklist` per i passi dentro un’attività e `Section` per raggruppare dentro un progetto.
- **Allegati.** Percorsi di file o URL in un CSV sono testo; non viene scaricato né copiato nulla.

## Avvisi che potresti vedere

Gli avvisi sono raggruppati per tipo, con i conteggi totali. Gli avvisi sulle colonne sconosciute e sulle date illeggibili mostrano le prime cinque posizioni e quante altre sono state omesse. I numeri di voce, riga e colonna partono da 1; l’intestazione è la riga 1. Le righe contano i record CSV, quindi una cella tra virgolette su più righe resta in una sola riga. Le posizioni negli ZIP indicano anche il numero della voce CSV, senza contare i file non CSV. Questi dettagli non riportano nomi di file né contenuti delle celle. Le regole di ripetizione illeggibili aggiungono una riga con le prime tre righe interessate:

- le colonne sconosciute sono state ignorate
- alcuni stati non si potevano convertire e le attività sono state importate nella Inbox
- i valori di `Section` sono stati ignorati perché le loro righe non avevano un `Project`
- alcune regole di `Recurrence` non erano comprensibili, e quelle attività sono arrivate senza ripetizione
- alcuni valori di data non si potevano interpretare e sono stati saltati
- alcune righe sono state scartate perché il loro `ID` ripeteva una riga precedente
- le righe con titolo vuoto sono state saltate
- un ambito o un progetto importato è stato rinominato per evitare un conflitto di nomi
- i file non CSV dentro uno ZIP sono stati saltati
- i file ZIP annidati nell’archivio sono stati saltati
- un CSV finiva con un campo tra virgolette non chiuso ed è stato importato al meglio possibile
- un file CSV non si poteva interpretare ed è stato saltato

## Suggerimenti

- Importa prima un file di prova di cinque righe e controlla la conversione, prima di portare centinaia di righe.
- Aggiungi una colonna `ID` se c’è la possibilità che tu sistemi l’esportazione e la importi di nuovo.
- Lascia vuoto `Status` quando l’origine non ha niente di equivalente. Il valore predefinito mette il lavoro dei progetti in Prossimo passo e tutto il resto nella Inbox, pronto da elaborare.
- Conserva l’esportazione originale e lo snapshot di ripristino finché non hai verificato il risultato.
- Le attività `done` e `archived` importate compaiono nelle viste Completate e Archivio, non nella lista delle attività del loro progetto: le pagine dei progetti mostrano solo il lavoro aperto.

Vedi anche [Importare dati da altre app](/it/import/) e [Backup e ripristino](/it/data-sync/backup-restore).
