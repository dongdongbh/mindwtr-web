# Pièces jointes (fichiers, liens et audio)

Mindwtr permet de joindre des fichiers et des liens aux **tâches** et aux **projets**. Les pièces jointes sont facultatives et se synchronisent entre les appareils lorsque la synchronisation est activée.

## Titres de pages automatiques

Dès Mindwtr 1.4.0, enregistrez une adresse web seule dans la saisie rapide pour conserver le lien et récupérer le titre de la page en arrière-plan. Sur mobile, le titre fourni par l’application de partage est prioritaire. Si vous ajoutez une URL aux pièces jointes d’une tâche, seul le libellé du lien change. Les noms que vous saisissez sont conservés.

La recherche contacte directement le site. Vous pouvez désactiver **Récupérer les titres des pages** dans Réglages › GTD sur ordinateur ou Réglages › Général sur mobile. La saisie fonctionne hors ligne. Dans le navigateur, le site doit autoriser les requêtes entre origines.

---

## Types de pièces jointes

- **Fichiers** — PDF, images, documents, etc.
- **Liens** — URL, pages web et liens de référence
- **Notes audio** — si « Enregistrer les pièces jointes audio » est activé
- **Notes Obsidian** sur ordinateur, si l’intégration Obsidian est activée

### Navigateur / PWA

Les envois en ligne depuis le navigateur fonctionnent avec **Mindwtr Cloud auto-hébergé**, lorsque le chiffrement de synchronisation est désactivé. Sélectionnez ou déposez des fichiers dans une tâche, ou collez une image dans la capture rapide ou la description. Les autres services restent incompatibles ; Mindwtr ne change pas de service et ne désactive pas le chiffrement.

Les fichiers restent dans le brouillon jusqu’à **Enregistrer**, avec une limite de **50 Mio par fichier** ; le serveur ou proxy peut imposer une limite inférieure. En cas d’échec, gardez le brouillon ouvert et réessayez ou retirez le fichier. La capture de texte fonctionne toujours hors ligne. Fermer l’onglet fait perdre les fichiers sélectionnés non enregistrés. Un échec de synchronisation ne fait pas supprimer par le nettoyage du brouillon les fichiers déjà référencés par une tâche enregistrée.

Synchronisez puis ouvrez la pièce jointe sur un autre appareil à jour. Les déploiements entre origines différentes doivent autoriser les envois authentifiés via CORS, dont PUT et ses en-têtes. Un enregistrement interrompu peut laisser des fichiers inutilisés sur le serveur. Attendez que tous les appareils soient synchronisés avant de nettoyer les fichiers orphelins : le serveur ignore les références enregistrées seulement sur un appareil hors ligne.

À partir de v1.3.9, le navigateur affiche un aperçu des pièces jointes Cloud en PDF, images matricielles, audio, vidéo et texte brut. HTML, SVG, XHTML, XML et les types inconnus sont téléchargés. Les liens des tâches, projets et de la Boîte de réception refusent les protocoles exécutables du navigateur.

---

## Ajouter des pièces jointes

### Ordinateur

- Ouvrez une tâche ou un projet.
- Dans **Pièces jointes**, cliquez sur **Ajouter un fichier** ou **Ajouter un lien**.
- Ou faites glisser des fichiers depuis votre gestionnaire de fichiers sur un éditeur de tâche ouvert pour les joindre.
- Pour un lien, collez une URL ou le chemin d’un fichier local.
- Dans les pièces jointes d’une tâche, **Joindre une note Obsidian** n’apparaît qu’après l’activation de l’intégration Obsidian.
- Collez une image, par exemple une capture d’écran, dans la description d’une tâche. Mindwtr l’enregistre comme pièce jointe et l’affiche dans la description.
- Collez une partie d’un e-mail ou d’une page web dans la description d’une tâche. À partir de v1.4.1, Mindwtr conserve les liens, le texte en gras et en italique, les listes, les titres et les citations en Markdown. Les images du texte copié sont enregistrées comme pièces jointes et affichées à leur place. Les images chargées depuis le web ne sont pas téléchargées : elles restent des liens, et les pixels de suivi sont omis. Les notes de projet et les notes de la section gardent aussi les images, comme pièces jointes du projet. Pendant le traitement de la boîte de réception, les images collées dans les notes deviennent des pièces jointes de l’élément. Appuyez sur **Ctrl+Maj+V** (**Cmd+Maj+V** sur macOS) pour coller uniquement du texte brut.

À partir de v1.3.9, l’application de bureau ouvre normalement les documents locaux pris en charge et les dossiers. Pour les exécutables, scripts, raccourcis, paquets d’applications et types inconnus, elle ouvre leur dossier au lieu de les lancer. Les chemins réseau et de périphérique sont refusés ; copiez le fichier localement et joignez-le si nécessaire. La vérification porte sur le fichier réel, pas sur le titre affiché de la pièce jointe.

### Mobile

- Ouvrez une tâche.
- Utilisez **Ajouter une pièce jointe** pour choisir un fichier ou ajouter un lien.
- Collez une image, ou une partie d’un e-mail ou d’une page web, dans la description d’une tâche. Une image collée est enregistrée comme pièce jointe et affichée dans la description. Le texte collé conserve ses liens, le texte en gras et en italique, les listes, les titres et les citations en Markdown. Les images provenant du web deviennent des liens et ne sont pas téléchargées. Une image intégrée au texte copié est omise.
- Les notes audio sont ajoutées automatiquement lorsque vous effectuez une capture vocale et que **Enregistrer les pièces jointes audio** est activé.

**Ajouter un lien** permet de coller plusieurs liens à la fois sur ordinateur et mobile, à raison d’un lien par ligne. Collez des URL sur mobile ; l’ordinateur accepte aussi les chemins de fichiers locaux. Les lignes vides sont ignorées et les liens gardent leur ordre. Si une ligne est invalide, aucun lien n’est ajouté ; un message d’erreur indique cette ligne et le texte collé reste disponible pour la corriger. Dans un brouillon de tâche, utilisez **Enregistrer** ou **Annuler** comme d’habitude. Un chemin de fichier seul peut toujours contenir des espaces sur ordinateur.

### Copies et liens

- **Ajouter un fichier** enregistre une copie dans le stockage propre à Mindwtr. La pièce jointe continue de fonctionner même si l’original est déplacé, renommé ou supprimé. Retirer la pièce jointe supprime la copie de Mindwtr, pas votre fichier d’origine.
- **Ajouter un lien** enregistre un pointeur. Collez une URL ou, sur ordinateur, le chemin d’un fichier local — vous pouvez aussi utiliser **Lier à un fichier…** — pour référencer un fichier sans le copier. Le lien vers un chemin cesse de fonctionner si le fichier est déplacé, comme attendu.
- Chaque ligne précise sa nature : un trombone indique que Mindwtr possède une copie, une icône de lien qu’il s’agit d’un pointeur. L’infobulle affiche la cible complète.
- Les pièces jointes ajoutées sur ordinateur avant la v1.1.0 pointent vers leur emplacement d’origine au lieu d’être copiées et affichent l’icône de lien. Joignez de nouveau le fichier pour en faire une copie.
- **Les fichiers joints ne sont pas dans une sauvegarde JSON.** La sauvegarde n’enregistre que les métadonnées et le chemin de chaque pièce jointe ; sur ordinateur, les copies elles-mêmes se trouvent dans un dossier `attachments` à côté de `mindwtr.db`, et vous devez copier ce dossier séparément. Voir [Sauvegarde et restauration](/fr/data-sync/backup-restore).

---

## Pièces jointes audio

Lorsque **Enregistrer les pièces jointes audio** est activé dans Paramètres → Général, Mindwtr conserve la note vocale d’origine avec sa transcription. Vous pourrez ainsi réécouter ou partager l’enregistrement.

### Dépendances de lecture audio sous Linux

La lecture audio sous Linux utilise **GStreamer**. Si une erreur comme `autoaudiosink not found` apparaît, installez les extensions GStreamer :

**Arch / Manjaro**
```bash
sudo pacman -S gstreamer gst-plugins-base gst-plugins-good gst-plugins-bad gst-plugins-ugly gst-libav
```

**Debian / Ubuntu / Mint**
```bash
sudo apt install gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly gstreamer1.0-libav
```

**Fedora** — RPM Fusion est requis pour certains codecs
```bash
sudo dnf install gstreamer1-plugins-base gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugins-ugly gstreamer1-libav
```

## Comportement de la synchronisation

- Les métadonnées des pièces jointes se synchronisent avec les tâches et les projets.
- Les fichiers eux-mêmes se synchronisent après les métadonnées.
- Une pièce jointe n’est pas un instantané figé : si vous modifiez le fichier après l’avoir joint, le nouveau contenu se propage. Chaque cycle de synchronisation vérifie si les fichiers qu’il touche ont changé de date de modification et de taille, confirme un vrai changement par une empreinte du contenu, renvoie ce fichier, et les autres appareils le retéléchargent.
- La détection des modifications sur les fichiers **liés** (chemin externe) arrive d’abord sur ordinateur. Les téléphones retéléchargent les fichiers mis à jour sur tous les backends, mais ne détectent leurs propres modifications que pour les fichiers du stockage propre de l’application, et uniquement avec la synchronisation de fichiers, WebDAV et iCloud.
- Si deux appareils modifient le même fichier avant de se synchroniser, c’est le dernier écrivain qui l’emporte sur le fichier entier : la modification la plus récente remplace la précédente, sans fusion à l’intérieur du fichier.
- Si un fichier manque en local, la pièce jointe reste visible et peut être téléchargée de nouveau lorsqu’elle devient disponible.
- Le nettoyage vérifie les références connues de l’appareil actuel. Tant qu’un autre appareil ne s’est pas synchronisé, les fichiers joints distants partagés ne sont pas comptabilisés globalement par référence.

> Conseil : les fichiers volumineux peuvent ralentir la synchronisation. Préférez de petites pièces jointes ou des liens lorsque c’est possible.

---

## Nettoyage

Mindwtr nettoie les **pièces jointes orphelines**, qui ne sont plus référencées par aucune tâche ni aucun projet. Le nettoyage supprime les copies locales et les métadonnées de synchronisation. Les backends qui prennent en charge la suppression versionnée, comme WebDAV, peuvent aussi supprimer l’objet distant.

- **Ordinateur :** vous pouvez aussi lancer le nettoyage dans **Paramètres → Données → Nettoyage des pièces jointes**.
- **Mobile :** le nettoyage s’exécute automatiquement pendant la synchronisation.

La synchronisation de fichiers conserve les générations immuables des pièces jointes dans le dossier partagé après le nettoyage, car un appareil en retard peut encore y faire référence. Cela protège les données des pièces jointes, mais le dossier peut grossir au fil du temps. Pour libérer de l’espace, faites une copie complète du dossier partagé dans le système de fichiers, y compris `data.json` et `attachments/`, puis conservez cette copie hors du service de synchronisation. Laissez tous les appareils terminer leur synchronisation avant de supprimer les générations dont vous avez vérifié qu’elles sont obsolètes. Ne supprimez pas d’autres fichiers de synchronisation Mindwtr ni une génération que vous ne pouvez pas identifier.

---

## Pages associées

- [Données et synchronisation](/fr/data-sync/)
- [Guide pour ordinateur](/fr/use/desktop)
- [Guide pour mobile](/fr/use/mobile)

## Liens UpNote

Vous pouvez ajouter un lien vers une note UpNote avec **Ajouter un lien**, ou utiliser un lien Markdown explicite dans la description d’une tâche ou les notes d’un projet :

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr ouvre le lien uniquement lorsque vous cliquez ou appuyez dessus. UpNote doit être installé sur cet appareil. En cas d’échec, Mindwtr propose **Copier le lien** pour conserver l’adresse d’origine. Mindwtr enregistre le lien ; UpNote gère la note et sa synchronisation.
