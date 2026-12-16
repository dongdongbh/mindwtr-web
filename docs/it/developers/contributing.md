# Contribuire

Mindwtr accoglie volentieri contributi mirati che rispettino la direzione del prodotto: GTD con i dati in locale.

Usa la guida del repository che intendi modificare:

- [Guida per contribuire al sito e alla documentazione](https://github.com/dongdongbh/mindwtr-web/blob/main/CONTRIBUTING.md)
- [Guida per contribuire all’app e all’interfaccia](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)

## Buoni primi contributi

- Migliorare una pagina della documentazione poco chiara
- Correggere un’istruzione inesatta o che non funziona
- Tradurre una sezione coerente della documentazione
- Aggiungere un esempio provato per un flusso di lavoro esistente

## Vincoli del prodotto

Prima di proporre una modifica, confrontala con questi vincoli:

- Nessun account obbligatorio per l’uso di base
- Dati in locale come impostazione predefinita
- I concetti GTD restano coerenti
- IA e automazioni restano facoltative
- Le scelte di sincronizzazione restano nelle mani dell’utente

## Flusso di lavoro per la documentazione

1. Apri una issue prima di iniziare una nuova lingua o di riorganizzare una sezione.
2. Modifica i sorgenti in `docs/` nel
   [repository mindwtr-web](https://github.com/dongdongbh/mindwtr-web).
3. Tieni ogni pull request concentrata su una guida, una sezione o una lingua.
4. Esegui `bun run check` dalla radice del repository.
5. Spiega nella pull request quali pagine e quali lingue sono cambiate.

## Modifiche alla documentazione

Scrivi la documentazione partendo da quello che l’utente vuole fare. Preferisci pagine come «Importare da TickTick» o «Sincronizzazione WebDAV» a un unico lungo inventario delle funzioni.

La documentazione pubblica per utenti e sviluppatori sta in `docs/` e viene pubblicata su
https://docs.mindwtr.app/. Tieni la documentazione dei processi, gli ADR e le note di rilascio nella
[documentazione del repository dell’app](https://github.com/dongdongbh/Mindwtr/tree/main/docs).
La Wiki di GitHub è dismessa e non accetta nuove pagine di contenuto.

La guida per contribuire al sito definisce le lingue supportate dalla documentazione, il modo in cui si introducono le traduzioni, le fonti della terminologia, le regole di ripiego dei link e i controlli delle pull request.

L’inglese è la fonte della documentazione completa in tedesco, spagnolo, francese, cinese semplificato e cinese tradizionale. Gli sviluppatori usano agenti di programmazione dedicati a ciascuna lingua per aggiornare ogni insieme di pagine Markdown statiche, poi eseguono i controlli comuni di build e dei link. Se una traduzione ti sembra sbagliata, usa il link di modifica della pagina o apri una issue con il testo corretto.

## Che cosa parte quando fai un push

GitHub Actions esegue i controlli qui sotto a ogni push e pull request nel repository dell’app. Il push di un tag di versione avvia invece il processo di rilascio.

![Che cosa esegue GitHub Actions, in tre corsie: ogni push e pull request esegue i controlli delle regole e dei tipi, i test unitari di ogni pacchetto, i test nel browser e i limiti di velocità, e devono passare tutti; le compilazioni native e il controllo delle dipendenze partono solo quando servono; il push di un tag di versione convalida il rilascio, costruisce l’app per ogni piattaforma e la pubblica.](/assets/diagrams/ci-pipeline.svg)

[Apri il diagramma interattivo](/assets/diagrams/ci-pipeline.html){target="_self"}

## Licenza

Mindwtr è distribuito con licenza AGPL-3.0. I contributi sono accettati con la stessa licenza.
