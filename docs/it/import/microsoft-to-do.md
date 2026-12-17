# Importazione da Microsoft To Do

> Questa importazione è disponibile in Mindwtr per computer dalla versione 1.4.0.

Mindwtr per computer importa le attività da un file CSV esportato dalla cartella **Attività** (Tasks) della versione classica di Outlook per Windows. Le attività di Microsoft To Do salvate in Exchange Online si sincronizzano con le Attività di Outlook. [Sincronizzazione di Microsoft To Do](https://support.microsoft.com/en-us/todo/syncing-your-microsoft-to-do-account)

## Esportare un CSV delle attività

I nomi dei menu qui sotto sono quelli di Outlook in inglese, la lingua consigliata per questa esportazione (vedi più sotto).

1. Apri la versione classica di Outlook per Windows e accedi con l’account che usi per Microsoft To Do.
2. Apri **File → Open & Export → Import/Export**.
3. Scegli **Export to a file**, poi **Comma Separated Values**.
4. Scegli la cartella **Tasks** del tuo account. Controlla che contenga le attività che vuoi spostare.
5. Scegli un nome e una posizione per il file CSV, poi scegli **Finish**. Dai al CSV il nome del progetto di Mindwtr che vuoi. Usa un nome di file diverso per ogni cartella di Outlook che esporti.

Se usi il nuovo Outlook, per questa esportazione apri la versione classica. La procedura guidata può esportare solo le attività di una cartella che vede. Se le tue attività non compaiono nella procedura, controlla di aver aggiunto lo stesso account nella versione classica di Outlook e che le attività compaiano nella sua vista Attività. [Passare da una versione di Outlook all’altra](https://support.microsoft.com/en-us/outlook/getstarted/run-new-outlook-and-classic-outlook-side-by-side) · [Passaggi di esportazione su Microsoft Q&A](https://learn.microsoft.com/en-ca/answers/questions/5687598/how-can-i-export-my-microsoft-to-do-list-data-and)

Mindwtr legge le intestazioni delle colonne in inglese e in cinese semplificato. Per le esportazioni in altre lingue, imposta l’inglese come lingua di visualizzazione di Office ed esporta di nuovo. Se il CSV usa una vecchia codifica di Windows, aprilo in un foglio di calcolo e salvane una copia come CSV UTF-8. [Cambiare la lingua di visualizzazione di Office](https://support.microsoft.com/en-us/office/languages/change-the-language-office-uses-in-its-menus-and-proofing-tools)

## Anteprima e importazione

1. In Mindwtr per computer apri **Impostazioni → Dati → Importa dati → Importa da Microsoft To Do**.
2. Scegli il CSV delle attività esportato da Outlook.
3. Controlla nell’anteprima il numero di attività e gli eventuali avvisi, poi conferma l’importazione.

Dopo l’importazione confronta qualche attività con l’originale. Se il risultato è sbagliato, scegli **Annulla** nel risultato dell’importazione. [Backup e ripristino](/it/data-sync/backup-restore)

## Che cosa passa a Mindwtr

Mindwtr importa titoli delle attività, note, categorie come tag, priorità, stato e date di inizio, scadenza e completamento, quando Outlook li contiene. Controlla nell’anteprima le date che Mindwtr non ha saputo interpretare. Tieni le liste originali per ricorrenze, promemoria, allegati e organizzazione delle liste.

Per un’attività completata con una data di completamento mancante o illeggibile, Mindwtr registra come ora di completamento il momento dell’importazione. Per conservare le date originali ed evitare di scambiare mese e giorno, formatta le date nel CSV come `YYYY-MM-DD` prima di importare.

Ogni CSV finisce in un progetto con il nome del file. L’importazione crea una copia una tantum. Se importi di nuovo con lo stesso nome di file, Mindwtr salta le attività invariate già importate. Un nome di file nuovo o dettagli delle attività cambiati possono creare doppioni.
