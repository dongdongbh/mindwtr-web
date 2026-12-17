# Sincronizzazione WebDAV

La sincronizzazione WebDAV è per chi vuole uno spazio di archiviazione standard e controllato in proprio, senza gestire il server Mindwtr Cloud.

## Quando usarla

Usa WebDAV se:

- Hai già un server WebDAV
- Vuoi una sincronizzazione multipiattaforma
- Preferisci un’infrastruttura che controlli tu
- Ti trovi a tuo agio con URL dei server e credenziali

## Passi per configurarla

1. Esporta un backup.
2. Crea sul tuo server WebDAV una cartella dedicata a Mindwtr.
3. Inserisci in Mindwtr l’URL del server e le credenziali.
4. Esegui una sincronizzazione manuale sul primo dispositivo.
5. Collega un altro dispositivo e verifica che un’attività di prova si sincronizzi nei due sensi.

::: tip Cartella dedicata
Usa una cartella riservata ai dati di sincronizzazione di Mindwtr. Non mescolare i file di sincronizzazione dell’app con documenti che non c’entrano.
:::

::: warning Indirizzi di Nextcloud e ownCloud
Inserisci l’indirizzo WebDAV, non quello della pagina nel browser. In Nextcloud apri File → Impostazioni dei file e copia l’URL WebDAV (ha questa forma: `https://server/remote.php/dav/files/USERNAME/`). Gli indirizzi che contengono `/apps/files` puntano all’interfaccia web e non possono sincronizzare.
:::

## Risoluzione dei problemi

Su computer, elimina le impostazioni WebDAV salvate svuotando l’URL in **Impostazioni → Sincronizzazione** e facendo clic su **Salva WebDAV**. In questo modo viene cancellata anche la password salvata. Un backend WebDAV attivo si spegne; un altro backend attivo viene mantenuto. Cambiare soltanto backend conserva le impostazioni precedenti per riusarle.

- Controlla che l’URL punti a una cartella scrivibile.
- Controlla che il certificato del server sia valido.
- Controlla i permessi di caricamento e sovrascrittura.
- Fai attenzione ai limiti di richieste o ai blocchi dei file da parte del provider.
- Se il tuo server filtra i client in base allo `User-Agent`, consenti `Mindwtr`.
- Esporta un backup prima di eliminare file sul server.

