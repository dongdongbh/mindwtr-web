# FAQ

Questions fréquemment posées sur Mindwtr.

---

## Généralités

### Qu’est-ce que Mindwtr ?

Mindwtr est une application de productivité multiplateforme fondée sur la méthode Getting Things Done (GTD), qui vous aide à capturer, clarifier, organiser et réaliser vos tâches. Elle est disponible sur ordinateur (Windows, macOS, Linux) et sur mobile (Android, iOS).

### Mindwtr est-il gratuit ? Le restera-t-il ?

Oui. Mindwtr est open source (AGPL-3.0) et son utilisation est gratuite. Il n’existe aucun contenu payant, aucun abonnement ni aucune formule premium pour la synchronisation ou quoi que ce soit d’autre. Il est prévu qu’il en reste ainsi : un bon logiciel doit être accessible à tout le monde, quelle que soit sa situation financière, et son financement doit venir des personnes qui choisissent de le soutenir, pas d’un contenu payant.

Le projet entraîne de réels coûts récurrents : les frais annuels du programme Apple Developer, l’hébergement, les outils de développement et le temps consacré aux fonctionnalités, aux correctifs et à l’assistance de la communauté. Les [dons](https://mindwtr.app/donate) permettent d’en assurer la pérennité.

Une précision en toute transparence : aujourd’hui, les dons ne couvrent pas les coûts et le mainteneur prend la différence à sa charge. Si cet écart devenait un jour trop important pour être supportable, un service payant facultatif (par exemple, un serveur de synchronisation hébergé pour les personnes qui ne souhaitent pas l’auto-héberger) pourrait être ajouté pour le combler. Dans tous les cas, l’application elle-même restera gratuite et open source. Aucune fonctionnalité disponible aujourd’hui ne deviendra payante.

### Pendant combien de temps Mindwtr sera-t-il maintenu ?

Mindwtr est un projet passion, mais c’est aussi l’outil que le mainteneur utilise pour gérer sa propre vie ; il est donc maintenu parce que son mainteneur a besoin qu’il le soit. L’historique des commits montre honnêtement ce que cela donne en pratique.

Aucun projet individuel ne peut promettre d’exister « pour toujours ». Mindwtr est donc conçu pour que même le pire scénario reste sans danger : il est local-first, vos données sont conservées dans des formats ouverts au sein de fichiers que vous contrôlez, et le code est sous licence AGPL avec des builds reproductibles distribués par des canaux indépendants. Même si le développement s’arrêtait, l’application continuerait de fonctionner hors ligne, vos données resteraient lisibles et n’importe qui pourrait créer un fork du code. Vous pouvez lui confier votre organisation ou le quitter à tout moment, sans jamais perdre vos données.

### Mindwtr est-il généré par l’IA ? Quelle est la position du projet sur l’IA ?

Mindwtr est développé avec l’aide de l’IA, mais n’est pas généré par l’IA. Cette distinction est importante.

L’architecture, l’orientation du produit, la conception des fonctionnalités et la philosophie GTD de Mindwtr sont conçues et assumées par le mainteneur. Les outils d’IA facilitent l’exécution : ils permettent de rédiger des implémentations plus rapidement, de réduire le code répétitif, d’améliorer la formulation et d’accélérer l’analyse des bugs. Chaque modification publiée reste spécifiée, révisée et testée, et le mainteneur assume la responsabilité du résultat.

Le développement assisté par l’IA est aujourd’hui une pratique normale du génie logiciel, y compris dans les grandes entreprises technologiques et dans l’ensemble du monde open source. L’IA est un outil, au même titre que les IDE, l’autocomplétion, la documentation et Stack Overflow. Son utilisation ne supprime pas le travail du développeur ; elle le déplace davantage vers l’orientation, le discernement, la révision, l’intégration et la validation.

Mindwtr est maintenu par un développeur indépendant qui possède plus de 10 ans d’expérience en génie logiciel. C’est cette expérience qui rend l’IA utile plutôt que dangereuse : savoir quoi construire, quoi ne pas construire, reconnaître un résultat erroné et maintenir la cohérence du système. L’IA aide une seule personne à assurer la maintenance d’un projet aussi vaste, mais elle ne prend pas les décisions de conception et n’assume pas la responsabilité du résultat.

Les réponses aux issues et aux discussions sont rédigées par le mainteneur. L’IA peut servir à améliorer la formulation en anglais, mais aucun agent ne trie ni ne traite automatiquement les issues.

Pour contribuer, consultez la [section sur le code assisté par un LLM dans CONTRIBUTING.md](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md#llm-assisted-coding-vibe-coding).

### Pourquoi y a-t-il autant de commits et de signalements d’issues ?

Mindwtr est une application multiplateforme destinée aux utilisateurs finaux, pas une petite interface en ligne de commande ni une bibliothèque dotée d’une unique surface de commande restreinte. Elle comprend des clients pour ordinateur et mobile, un stockage local-first, des systèmes de synchronisation, des fonctions d’importation, des notifications, la capture rapide, des widgets, des traductions, des canaux d’installation et des choix de flux de travail GTD. Ce type de produit entraîne de nombreux petits commits de suivi, car l’amélioration de l’interface, les différences entre plateformes, les correctifs de paquets et les signalements de cas limites font partie de la maintenance normale.

Le nombre d’issues publiques est également élevé par choix. Les issues GitHub comprennent des demandes de fonctionnalités, des améliorations de l’expérience utilisateur, des cas limites propres à certaines plateformes, des signalements concernant les paquets de publication, des lacunes dans la documentation et des bugs confirmés. De nombreux signalements ne bloquent pas le flux principal de capture, d’organisation et de révision, mais ils sont tout de même suivis publiquement afin que les utilisateurs puissent voir ce qui est connu et ce qui a changé. Les correctifs rapides de suivi font partie du modèle de maintenance ; ils ne signifient pas que les problèmes sont ignorés ou dissimulés.

### Existe-t-il une feuille de route ou une page des fonctionnalités à venir ?

Nous ne tenons pas de page présentant une feuille de route fixe. La feuille de route vivante est la liste des issues GitHub :
https://github.com/dongdongbh/Mindwtr/issues

Si vous souhaitez proposer une fonctionnalité, veuillez ouvrir une issue et décrire le flux de travail que vous cherchez à prendre en charge.

### Où dois-je signaler des bugs ou demander des fonctionnalités ?

Le meilleur endroit est une **issue GitHub**. Elle regroupe les journaux, les informations sur l’appareil et les échanges de suivi dans un espace consultable, facile à retrouver et à suivre, afin que rien ne se perde :
https://github.com/dongdongbh/Mindwtr/issues

Autres moyens de nous contacter :

- **Commentaires dans l’application** : utilisez **Envoyer des commentaires** depuis **Paramètres → À propos** lorsque cette option est disponible dans votre version. Vous pouvez envoyer un rapport de bug, une demande de fonctionnalité ou une autre remarque sans compte GitHub, et l’adresse e-mail de réponse est facultative. Pour les rapports de bugs, **Inclure les diagnostics récents** joint un instantané limité des vues et actions récentes dans l’application, ainsi que les éventuels journaux de diagnostic récents disponibles ; cette fonction marche même lorsque la journalisation détaillée est désactivée, et l’instantané ajouté n’est pas enregistré sur l’appareil. Consultez la [politique de confidentialité](https://mindwtr.app/privacy) pour plus de détails. Mindwtr privilégie le stockage local et ne dispose pas d’une adresse e-mail de compte pour vous contacter. Si vous laissez l’adresse de réponse vide, une confirmation permet d’en ajouter une ou d’envoyer sans suivi ; sans elle, nous ne pouvons pas répondre ni assurer le suivi.
- **E-mail** : pour toute question qui n’a pas sa place dans une issue publique (une question privée ou concernant un compte), écrivez à [support@mindwtr.app](mailto:support@mindwtr.app).

Si vous signalez un bug, veuillez indiquer votre **plateforme** et la **version de l’application** (Paramètres → À propos) afin de faciliter le diagnostic.

Si Mindwtr vous est utile, les différentes manières de soutenir le projet sont présentées sur la [page Soutenir](https://mindwtr.app/support).

### Comment partager des retours sur l’interface sans montrer mes tâches ?

Sur ordinateur ou mobile, ouvrez **Paramètres → Données → Ouvrir le bac à sable** pour travailler avec des tâches et projets fictifs. Vous pouvez modifier les exemples pour des captures d’écran ou des enregistrements, puis les **Réinitialiser** ou **Quitter** le bac à sable pour revenir à votre espace personnel. Consultez [Enregistrer avec des données d’exemple](/fr/data-sync/diagnostics-logs#enregistrer-avec-des-donnees-d-exemple) pour plus de détails, y compris les réglages temporaires des versions récentes. Vérifiez la capture avant de la partager : le bac à sable ne masque pas les notifications du système ni les autres applications.

### Puis-je ouvrir plusieurs fenêtres ?

Pas pour le moment. L’application de bureau ne comporte qu’une fenêtre afin de préserver la sûreté et la cohérence du modèle de données SQLite local-first. La prise en charge de plusieurs fenêtres est souvent demandée, mais n’est pas encore disponible.

### Existe-t-il une page de dons ?

Oui. Consultez la [page de dons](https://mindwtr.app/donate) pour découvrir toutes les manières de soutenir le projet.

### Quelles langues sont prises en charge ?

Mindwtr propose actuellement les langues suivantes, classées approximativement selon leur nombre total de locuteurs dans le monde :

- English
- 中文（简体）
- 中文（繁體）
- हिन्दी
- Español
- العربية
- Français
- Português (Brasil)
- Русский
- Bahasa Indonesia
- Deutsch
- 日本語
- فارسی
- Tiếng Việt
- Türkçe
- 한국어
- Italiano
- Polski
- Українська
- Nederlands
- Čeština
- Svenska
- Dansk
- Magyar

### Où mes données sont-elles stockées ?

Toutes les données sont stockées localement sur votre appareil :
- **Données de bureau (Linux) :** `~/.local/share/mindwtr/data.json`
- **Configuration de bureau (Linux) :** `~/.config/mindwtr/config.toml`
- **Windows/macOS :** `%APPDATA%/mindwtr/` ou `~/Library/Application Support/mindwtr/`
- **Mobile :** stockage interne de l’application

Consultez [Données et synchronisation](/fr/data-sync/) pour plus de détails.

### Existe-t-il une synchronisation dans le cloud ?

Mindwtr prend en charge la synchronisation de fichiers, WebDAV, la synchronisation cloud auto-hébergée et la synchronisation Dropbox (dans les versions compatibles). Consultez [Données et synchronisation](/fr/data-sync/).

### Quelle méthode de synchronisation est la plus rapide : dossier local ou WebDAV ?

À matériel et distance réseau comparables, **la synchronisation par dossier local est généralement plus rapide** que WebDAV. La synchronisation par dossier lit et écrit l’instantané à l’aide de simples appels au système de fichiers, tandis que WebDAV ajoute à chaque requête des allers-retours HTTP, une authentification et un traitement côté serveur. L’écart est particulièrement visible avec les pièces jointes volumineuses, qui sont transférées individuellement par téléversement et téléchargement avec WebDAV. Cela dit, le goulot d’étranglement est généralement le fournisseur de stockage qui gère le dossier en arrière-plan (par exemple, un client Syncthing ou de stockage cloud), et non Mindwtr lui-même. Choisissez le système qui convient à votre configuration ; consultez [Cycle de vie des données](/fr/data-sync/data-lifecycle) pour savoir ce qui est réellement transféré pendant une synchronisation.

### Mindwtr prend-il directement en charge la synchronisation iCloud ?

Oui, dans les versions Apple compatibles.

- **iPhone / iPad :** le système natif **iCloud** est disponible dans **Paramètres → Synchronisation**
- **Ordinateur macOS :** le système natif **iCloud** est disponible dans **Paramètres → Synchronisation**
- **Android / Windows / Linux :** aucun système iCloud natif

Consultez [Synchronisation iCloud](/fr/data-sync/icloud) et [Données et synchronisation](/fr/data-sync/).

### Comment synchroniser avec OneDrive (en particulier sous Android) ?

Mindwtr fonctionne déjà avec OneDrive **grâce à la synchronisation de fichiers** :

- **Windows/macOS :** placez votre fichier `data.json` de Mindwtr dans votre dossier OneDrive. OneDrive gère automatiquement la synchronisation.
- **Android :** l’application OneDrive officielle ne fournit **pas** de véritable synchronisation bidirectionnelle des dossiers.
  Utilisez une application « passerelle » telle que **OneSync (Autosync for OneDrive)** ou **FolderSync** pour synchroniser un dossier local.
  Indiquez ensuite ce dossier local à Mindwtr dans **Paramètres → Synchronisation** (Mindwtr utilise le fichier `data.json` qu’il contient).

C’est la même approche qu’utilisent les applications local-first comme Obsidian.

### Pourquoi Mindwtr ne propose-t-il pas de bouton « Se connecter avec OneDrive / Google Drive » ?

Mindwtr est local-first et offline-first.

Mindwtr prend désormais en charge la synchronisation native **Dropbox OAuth** dans les versions compatibles, mais ne propose **aucune** intégration OAuth native avec OneDrive ou Google Drive.
La prise en charge de chaque fournisseur entraînerait d’importantes contraintes supplémentaires en matière de maintenance et de conformité.

Pour OneDrive et Google Drive, la synchronisation de fichiers vous laisse le contrôle de vos données et évite une lourde charge de maintenance et de sécurité.

### Mindwtr peut-il s’intégrer à la messagerie électronique (Gmail/Outlook) ou accepter les e-mails transférés ?

Oui. Mindwtr propose trois méthodes de capture des e-mails :

- **Dossier IMAP sur ordinateur :** dans **Paramètres → Intégrations → Capture d’e-mails**, connectez Gmail, iCloud Mail, Fastmail ou un autre serveur IMAP standard avec un mot de passe d’application. Déplacez ou transférez les messages vers le dossier de votre choix. Tant que Mindwtr est ouvert sur l’ordinateur, l’application consulte ce dossier toutes les cinq minutes et crée une tâche dans la boîte de réception. L’objet devient le titre, et l’expéditeur et le corps du message sont enregistrés dans la description. L’importation est en lecture seule et mémorise les messages déjà capturés.
- **Feuille de partage sur mobile :** partagez le contenu sélectionné d’un e-mail vers Mindwtr sur Android ou iOS depuis les applications de messagerie qui proposent le partage.
- **Automatisation auto-hébergée :** si vous exploitez le serveur Mindwtr Cloud, Power Automate ou une autre automatisation de messagerie peut envoyer des tâches à son API. C’est la solution actuelle pour Outlook.com et Microsoft 365.

L’intégration de bureau ne prend pas en charge la connexion à Outlook/Microsoft 365, l’OAuth natif de Gmail ou d’Outlook, ni POP3. Mindwtr ne fournit pas non plus d’adresse hébergée telle que `add@mindwtr.com`. La capture des e-mails fonctionne dans un seul sens : elle n’envoie ni ne synchronise les messages, ne crée pas de tâches d’équipe partagées et ne convertit pas les messages en Cci en tâches **En attente**.

Consultez [Capture d’e-mails](/fr/power-users/email-capture) pour la configuration et les options propres à chaque fournisseur.

---

## Fonctionnalités

### Qu’est-ce que la méthode GTD ?

Getting Things Done (GTD) est une méthode de productivité créée par David Allen. Elle comporte cinq étapes : capturer, clarifier, organiser, réfléchir et agir. Consultez la [Présentation de GTD](/fr/use/gtd-overview).

### Comment les horizons GTD correspondent-ils à Mindwtr ?

Mindwtr modélise nativement les horizons inférieurs :

- **Horizon 0 (Actions) :** prochaines actions et listes de tâches.
- **Horizon 1 (Projets) :** entités de projet explicites.
- **Horizon 2 (Domaines) :** les domaines regroupent les projets liés.

Pour les horizons 3 à 5 (Objectifs, Vision, Raison d’être), utilisez un élément de **Références** ou une note liée et revenez-y grâce à une tâche récurrente. Choisissez une revue hebdomadaire, mensuelle ou moins fréquente selon vos besoins ; aucun nombre d’objectifs ou de Domaines n’est imposé.

Une note simple peut reprendre ces questions :

- **Raison d’être et principes :** Qu’est-ce qui compte pour moi ? Quelles limites ai-je envie de respecter ?
- **Vision :** À quoi ressemblerait un avenir qui a du sens pour moi ?
- **Objectifs :** Quels résultats méritent mon attention en ce moment ?
- **Revue :** Que devrais-je continuer, changer, arrêter ou commencer ?

Pendant la revue, ouvrez cette note et demandez-vous si vous négligez un objectif important ou si un engagement n’en vaut plus la peine. Ajustez vos projets, Domaines et prochaines actions au besoin. Il n’est pas nécessaire de relier chaque tâche ou projet à un enregistrement distinct d’Objectif ou de Vision.

La [discussion #1080](https://github.com/dongdongbh/Mindwtr/discussions/1080) présente cette orientation. Il s’agit d’une pratique de revue avec vos notes existantes, pas d’une étape obligatoire supplémentaire dans l’application.

### À quoi sert une section de projet ?

Une **section de projet** est un groupe nommé au sein d’un même projet. Utilisez des sections pour garder un long projet lisible, par exemple **Conception**, **Développement** et **Contenu** au sein d’un projet **Lancement du site web**.

Les sections ne sont ni des sous-tâches ni des projets distincts. Ce sont simplement des en-têtes pour les tâches appartenant au même résultat de projet.

Le champ **Section de projet** d’une tâche associe cette tâche à l’une des sections de son projet actuel. Il n’a d’effet que si la tâche appartient déjà à un projet qui comporte des sections. Si la tâche n’appartient à aucun projet ou si le projet ne comporte aucune section, laissez ce champ vide.

### Pourquoi un projet peut-il comporter plusieurs tâches « Suivante » ?

Dans Mindwtr, **Suivante** est un état de tâche : la tâche a été clarifiée et peut être réalisée. Cela ne correspond pas toujours à « l’unique prochaine action » d’un projet.

Le type de projet détermine les éléments proposés :

- **Séquentiel :** une seule tâche Suivante disponible est proposée à la fois. Les tâches Suivantes ultérieures restent dans le projet et attendent leur tour.
- **Parallèle :** plusieurs tâches Suivantes indépendantes peuvent être proposées, car elles peuvent être réalisées dans n’importe quel ordre.

Les étapes ultérieures d’un projet séquentiel ne sont pas des **Références**. Le statut Référence est réservé aux documents d’appui, aux notes et aux autres éléments qui ne nécessitent aucune action.

### Comment marquer un projet comme terminé ?

**Terminez-le.** Ouvrez le projet et utilisez **Terminer** (dans le menu **...** de l’en-tête du projet sur ordinateur, sous **Actions** dans les détails du projet sur mobile). Toutes les tâches inachevées sont terminées avec lui, le projet passe dans la section **Terminés** en bas de la liste des projets, et **Réactiver** restaure l’ensemble si vous l’avez terminé trop tôt. Un projet terminé est enregistré comme archivé ; il apparaît donc aussi sous **Projets** dans la vue Archivés. Lorsque vous terminez la dernière action d’un projet, l’invite « Quelle est la prochaine action ? » propose également directement de **Terminer le projet** ; vous aurez donc rarement besoin de chercher le bouton. Sinon, un projet dont toutes les tâches sont terminées reste actif jusqu’à ce que vous clôturiez vous-même le résultat, ce qui constitue un rappel utile pendant la revue hebdomadaire.

### Puis-je transformer une tâche en projet ?

Oui. Le plus simple est de le faire pendant le traitement de la boîte de réception : lorsque le flux guidé demande si un élément nécessite plusieurs étapes, répondez oui. La capture devient alors un projet, que vous nommez et pour lequel vous définissez la première action suivante. Toutes les actions supplémentaires que vous ajoutez reviennent dans la boîte de réception avec le projet déjà associé, afin que chacune suive son propre processus de clarification. Consultez [Flux de travail GTD](/fr/use/gtd-workflow).

### Pourquoi une tâche n’apparaît-elle pas dans Focus ?

Focus n’affiche volontairement que ce sur quoi vous pouvez agir immédiatement. Une tâche peut donc être masquée pour plusieurs raisons :

- Elle a une **date de début future** et réapparaîtra lorsque cette date arrivera. En attendant, un début ou une prochaine occurrence situé dans les 7 prochains jours reste affiché en lecture seule dans **À venir**.
- C’est une **tâche récurrente dont la date n’est pas encore arrivée** : une tâche récurrente sans date de début est reportée jusqu’à sa prochaine échéance ou date de revue, contrairement à une tâche ponctuelle dont l’échéance reste visible à l’avance.
- C’est une **tâche ultérieure d’un projet séquentiel** ; seule la première tâche disponible est donc proposée.
- Un **filtre de contexte** actif l’exclut.
- Son statut ne permet pas d’agir (Boîte de réception, Un jour, En attente).

Utilisez **Projets**, **Contextes** ou **Recherche** pour consulter l’ensemble des tâches. Consultez [Comment Focus trie les actions disponibles](/fr/use/gtd-workflow#comment-focus-trie-les-actions-disponibles).

### Mindwtr prend-il en charge les dates de début ou les rappels différés ?

Oui, les deux :

- Une **date de début** diffère une tâche : une date future la tient hors de Focus et des actions suivantes, puis elle réapparaît avec son statut existant à la date prévue. Focus donne un aperçu des reports qui arrivent dans les 7 prochains jours dans sa section en lecture seule **À venir**, avec la date à laquelle chacun apparaîtra ; utilisez **Projets** ou la **Recherche** pour les reports plus lointains.
- Une **date de révision** est un rappel différé : lorsqu’elle arrive, Mindwtr vous présente la tâche afin que vous la réexaminiez. Rien ne change tant que vous n’avez pas pris de décision.
- Le **délai avant le début** lie le début à la date d’échéance (par exemple, rendre la tâche visible deux jours avant l’échéance).

Consultez [Dates et statut](/fr/use/gtd-workflow#dates-et-statut).

### Comment activer la priorité ou le temps estimé ?

**Priorité** apparaît par défaut dans la section **Organisation** de l’éditeur de tâches. D’autres champs facultatifs comme **Temps estimé**, **Niveau d’énergie** et **Lieu** sont masqués au départ afin de garder l’éditeur épuré.

Contrôlez les champs de modification des tâches dans :

**Paramètres -> GTD -> Disposition de l’éditeur de tâches**

Affichez, masquez ou réorganisez-y **Priorité**, **Temps estimé** et les autres champs facultatifs. Un champ masqué apparaît toujours automatiquement lorsqu’une tâche contient déjà une valeur dans ce champ.


### Quelle est la différence entre les tâches terminées et archivées ?

Utilisez **Terminée** pour les tâches que vous avez achevées récemment. Les tâches terminées conservent leur date d’achèvement, restent visibles dans **Historique → Terminé** et sont utiles pendant la revue quotidienne ou hebdomadaire lorsque vous souhaitez voir ce qui a été accompli.

Utilisez **Archivée** pour les tâches terminées que vous souhaitez classer. Les tâches archivées sont masquées dans les listes de tâches normales et restent disponibles dans **Historique → Archivés** pour être recherchées, restaurées ou supprimées définitivement. L’archivage ne supprime pas la tâche.

En pratique, considérez Terminées comme un journal d’achèvement à court terme et Archivées comme un historique à long terme. Le paramètre **Archivage automatique** peut déplacer automatiquement les tâches terminées vers les archives après un nombre de jours défini, ou vous pouvez le régler sur **Jamais** si vous préférez conserver toutes les tâches achevées dans Terminées.


### Comment fonctionnent les tâches récurrentes ?

Mindwtr prend en charge deux stratégies de récurrence :

- **Stricte** (calendrier fixe) : la prochaine date est calculée à partir du modèle de calendrier lui-même.
  Exemple : une récurrence tous les 5 jours conserve ce rythme même si vous terminez la tâche en retard.
- **Répéter après l’achèvement** (souple) : la prochaine date est calculée à partir du moment où vous terminez réellement la tâche.
  Exemple : si vous la terminez aujourd’hui, la prochaine échéance sera dans 5 jours à partir d’aujourd’hui.

Définissez la récurrence dans l’éditeur de tâches (quotidienne, hebdomadaire, mensuelle ou annuelle), puis activez **Répéter après l’achèvement** si vous souhaitez un comportement souple.

Mindwtr ne conserve qu’une instance active d’une tâche récurrente. Il ne remplit pas à l’avance le calendrier avec les futures occurrences de la série ; l’instance suivante de la tâche n’est créée qu’une fois l’instance actuelle terminée.

### Puis-je voir mes tâches Mindwtr dans Google Calendar ou Apple Calendar ?

Oui, l’envoi unidirectionnel est pris en charge :

- **Android/iOS :** envoyez les tâches datées vers le calendrier d’un appareil. Android est vérifié avec Google Calendar ; sous iOS, utilisez les calendriers déjà accessibles à Apple Calendar. Un calendrier dédié nommé `Mindwtr` dans ce compte fonctionne mieux.
- **Ordinateur macOS :** envoyez-les vers Apple Calendar au moyen d’EventKit.

Les *règles* des tâches récurrentes ne sont pas exportées sous forme d’événements récurrents natifs du calendrier. Seules les instances concrètes sont envoyées. Consultez [Intégration au calendrier](/fr/use/calendar-integration).

### Mindwtr s’intègre-t-il à Obsidian ?

Oui, sur ordinateur : importez un coffre et Mindwtr conserve des liens profonds vers les notes d’origine, afin qu’une tâche puisse ouvrir directement sa note source dans Obsidian. Consultez [Obsidian](/fr/power-users/obsidian).

### Comment recueillir les journaux pour un rapport de bug ?

La journalisation est désactivée par défaut. Activez-la uniquement lorsque vous souhaitez signaler un bug.

**Ordinateur (Tauri) :**
1. Accédez à **Paramètres → Données**.
2. Activez la **Journalisation de débogage**.
3. Reproduisez le problème.
4. Copiez le chemin du **Fichier journal** et joignez ce fichier à votre issue GitHub.

Emplacement par défaut du journal sous Linux : `~/.local/share/mindwtr/logs/mindwtr.log`

**Mobile :**
1. Accédez à **Paramètres → Données**.
2. Activez la **Journalisation de débogage**.
3. Reproduisez le problème.
4. Touchez **Partager le journal** et joignez-le à votre issue GitHub.

Les journaux restent exclusivement en local et les identifiants courants (mots de passe ou jetons) y sont masqués avant l’écriture.

### Puis-je utiliser le langage naturel pour ajouter des tâches ?

Oui ! Mindwtr prend en charge la syntaxe d’ajout rapide :
- `@context` : ajouter un contexte
- `#tag` : ajouter une étiquette
- `!Area` ou `/area:<name>` : associer à un domaine
- `%Person` : définir la personne responsable (`%"Full Name"` pour les nouveaux noms composés de plusieurs mots)
- `/due:date` : définir la date d’échéance (today, tomorrow, friday, next week, etc.)
- `/energy:low`, `/energy:medium` ou `/energy:high` : définir le niveau d’énergie
- `/priority:low`, `/priority:medium`, `/priority:high` ou `/priority:urgent` : définir la priorité
- `/note:text` : ajouter une description
- `/status` : définir le statut (`/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox`)
- `+ProjectName` : associer à un projet

Exemple : `Call client /due:friday @phone`

Les formulations de date libres sans jeton (comme "next week" dans le titre) sont aussi détectées. Si vous préférez les conserver comme texte littéral, désactivez **Détecter les dates en langage naturel** dans Paramètres → GTD. Lorsque l’application est en allemand, espagnol, français, italien, japonais, néerlandais, portugais, russe, suédois ou chinois, les formulations de date dans cette langue sont détectées elles aussi — les formulations en anglais continuent de fonctionner dans toutes les langues.

### Que sont les contextes ?

Les contextes sont des étiquettes qui indiquent où ou avec quoi vous pouvez accomplir une tâche. Exemples : `@home`, `@work`, `@phone`, `@computer`. Filtrez par contexte pour n’afficher que les tâches que vous pouvez réaliser immédiatement. Consultez [Contextes et étiquettes](/fr/use/contexts-tags).

### Quelle est la différence entre un contexte et un domaine ?

Ils répondent à des questions différentes :

- Un **domaine** répond à la question : *« À quelle partie de ma vie ou de mon travail cette responsabilité est-elle liée ? »* (travail, maison, santé, un client…)
- Un **contexte** répond à la question : *« Que puis-je faire maintenant, compte tenu de l’endroit où je me trouve et de ce dont je dispose ? »* (`@computer`, `@errands`…)

Une tâche peut comporter les trois : **Domaine : Client A**, **Projet : Refonte du site web**, **Contexte : @computer**. Consultez la [Présentation de GTD](/fr/use/gtd-overview).

### Comment capturer rapidement des tâches ?

**Ordinateur :**
- Utilisez le raccourci clavier global pour ouvrir l’ajout rapide depuis n’importe où
- Sous Flatpak/Wayland, associez `flatpak run tech.dongdongbh.mindwtr --quick-add` à un raccourci système personnalisé si le raccourci intégré n’est pas disponible
- Cliquez sur l’icône de la zone de notification pour effectuer une capture instantanée
- Saisissez du texte dans le champ de saisie de n’importe quelle vue

**Mobile :**
- Utilisez la feuille de partage pour effectuer une capture depuis n’importe quelle application
- Ajoutez le widget à l’écran d’accueil pour effectuer une capture d’un seul geste
- Utilisez le champ de saisie de l’onglet Boîte de réception

---

## Ordinateur

### Quels sont les raccourcis clavier ?

Mindwtr propose des ensembles de raccourcis Vim et Emacs. Appuyez sur `?` (Vim) ou `Ctrl-h` (Emacs) pour afficher tous les raccourcis. Consultez [Raccourcis clavier sur ordinateur](/fr/use/keyboard-shortcuts).

### Comment changer le thème ?

Accédez à Paramètres → Apparence. Choisissez Système, Clair, Sombre, Encre électronique, Nord, Catppuccin Macchiato, Dracula, Gruvbox Light, Gruvbox Dark, Sépia ou OLED / Minuit. **Système (Clair / OLED Sombre)** utilise le thème clair normal en mode clair et le thème OLED en mode sombre. **OLED / Minuit** reste noir quel que soit le mode du système.

### Comment synchroniser avec mon téléphone ?

1. Configurez un dossier de synchronisation dans Paramètres (sélectionnez un dossier Dropbox, Syncthing, etc.)
2. Sur mobile, sélectionnez le dossier de synchronisation dans Paramètres → Synchronisation
3. Les deux plateformes se synchronisent automatiquement lorsque les données changent et lorsque vous passez d’une application à une autre

Consultez [Données et synchronisation](/fr/data-sync/).

### Mindwtr prend-il en charge les notifications ?

Oui ! Mindwtr envoie des notifications de bureau pour :
- les rappels de date d’échéance
- les alertes d’heure de début
- les rappels de tâches récurrentes

Vous pouvez reporter les notifications à plus tard.

**macOS** vous demandera votre autorisation lors de la première activation des notifications. Sous **Linux**, vérifiez qu’un démon de notification est en cours d’exécution.

## Mobile

### Quelles plateformes sont prises en charge ?

- **Android :** prise en charge complète via Google Play ou le téléchargement de l’APK
- **iOS :** disponible sur l’App Store et via la bêta TestFlight. Le maintien de la version App Store nécessite toujours des frais annuels Apple Developer ; le parrainage contribue donc à maintenir la disponibilité d’iOS.

### Pourquoi la modification fonctionne-t-elle différemment sur ordinateur et sur mobile ?

Mindwtr respecte les conventions de chaque plateforme :
- **Ordinateur :** un simple clic affiche ou masque les détails, un double-clic ouvre le mode d’édition complet (renommez un titre directement depuis le menu `⋯` de la tâche) et un clic droit ouvre les menus contextuels.
- **Mobile :** un simple toucher ouvre le mode d’édition, tandis que les gestes de balayage permettent d’effectuer des modifications rapides.

Ces comportements permettent à l’application de rester rapide et familière sur chaque plateforme.

### Comment installer Mindwtr sous Android ?

Installez-le depuis Google Play ou téléchargez l’APK depuis les [versions GitHub](https://github.com/dongdongbh/Mindwtr/releases). Activez « Installer des applications de sources inconnues » si vous y êtes invité. Consultez [Installation sur mobile](/fr/start/mobile-installation).

### Comment capturer du contenu depuis d’autres applications ?

Utilisez la **feuille de partage** ! Lorsque vous consultez du contenu dans une application (navigateur, e-mail, notes), touchez Partager et sélectionnez Mindwtr. Mindwtr ouvre l’écran de capture avec le contenu partagé dans la note, afin que vous puissiez ajouter un titre, modifier les champs et enregistrer l’élément dans votre boîte de réception.

### Existe-t-il un widget ?

Oui ! Ajoutez le widget Mindwtr à votre écran d’accueil pour accéder rapidement à la capture et aux éléments de Focus.

### L’assistant IA est-il obligatoire ?

Non. L’assistant IA est facultatif et désactivé par défaut. Mindwtr fonctionne entièrement sans lui.
Lorsqu’il est activé, il utilise votre propre clé API (BYOK). Consultez [Assistant IA](/fr/power-users/ai-assistant).

### Comment fonctionnent les gestes de balayage ?

Sur mobile, balayez une tâche vers la droite pour afficher **Terminé** et **Priorités du jour**, et vers la gauche pour afficher **Organiser**, **Dates…** et **Supprimer**. Touchez un bouton pour l’utiliser. Organiser ouvre le menu de statut, avec tous les statuts et les options de déplacement. Appuyez longuement sur Terminé pour choisir l’heure d’achèvement.

### Comment synchroniser avec l’ordinateur ?

1. Exportez une sauvegarde vers votre dossier de synchronisation (Google Drive, Syncthing, etc.)
2. Sélectionnez ce dossier dans Paramètres → Synchronisation
3. L’application se synchronise automatiquement lorsque les données changent et lorsqu’elle passe en arrière-plan

Consultez [Données et synchronisation](/fr/data-sync/).

### L’application mobile envoie-t-elle des notifications ?

Oui ! Mindwtr envoie des notifications push pour :
- les rappels de date d’échéance
- les alertes d’heure de début
- les invites de résumé quotidien
- les rappels de revue hebdomadaire

Vous pouvez reporter les notifications directement depuis la notification.
Toucher un rappel de tâche ouvre cette tâche. Un rappel de date de revue ouvre l’écran **Revue**, le résumé quotidien ouvre **Revue quotidienne** et le rappel de revue hebdomadaire ouvre **Revue hebdomadaire**.

---

## Synchronisation et données

### Vais-je perdre des données si j’utilise la synchronisation ?

Non. Mindwtr utilise une fusion de type Last-Write-Wins, qui conserve la version la plus récente de chaque élément. Les éléments supprimés de manière réversible se synchronisent correctement entre les appareils.

### Puis-je utiliser plusieurs services de synchronisation ?

Nous recommandons d’utiliser un seul dossier de synchronisation afin d’éviter les conflits. Choisissez un service (Dropbox, Google Drive, Syncthing) et utilisez-le systématiquement.

### Comment sauvegarder mes données ?

**Ordinateur :** utilisez **Paramètres → Données → Exporter une sauvegarde**, ou sauvegardez le fichier `data.json` depuis le dossier de données de l’application.
**Mobile :** utilisez **Paramètres → Données → Exporter une sauvegarde** pour enregistrer une copie.

Consultez [Sauvegarde et restauration](/fr/data-sync/backup-restore).

### Puis-je restaurer des tâches supprimées ?

Oui. Les tâches et projets supprimés vont dans la **Corbeille**. Ouvrez la **Corbeille** pour restaurer un élément, ou utilisez **Sélectionner** pour en restaurer plusieurs à la fois. Les éléments restent 90 jours dans la Corbeille, puis Mindwtr les supprime définitivement.

Restaurer une sauvegarde ou un instantané de récupération ramène toute la bibliothèque à un état antérieur. Cela supprime les éléments ajoutés après la sauvegarde et annule les modifications ultérieures, et la synchronisation suivante transmet ces changements à vos autres appareils. Ne l’utilisez que si vous voulez retrouver toute la bibliothèque telle qu’elle était. Consultez [Sauvegarde et restauration](/fr/data-sync/backup-restore).

### Puis-je importer mes données depuis TickTick ?

Oui. Mindwtr peut importer les sauvegardes CSV et ZIP de TickTick depuis **Paramètres → Données → Importer depuis TickTick**.

- Les dossiers TickTick deviennent des domaines Mindwtr
- Les listes TickTick deviennent des projets Mindwtr
- Le contenu des listes de contrôle, les étiquettes, les dates, les priorités et les règles de répétition prises en charge sont conservés lorsque cela est possible

Consultez [Importation depuis TickTick](/fr/import/ticktick).

### Puis-je importer mes données depuis Todoist ?

Oui. Mindwtr peut importer les exportations CSV et les sauvegardes ZIP de Todoist depuis **Paramètres → Données → Importer depuis Todoist**.

- Les projets Todoist deviennent des projets Mindwtr
- Les sous-tâches deviennent des éléments de liste de contrôle
- Chaque tâche active importée devient une Prochaine action dans le projet créé

Consultez [Importation depuis Todoist](/fr/import/todoist).

### Puis-je importer mes données depuis DGT GTD ?

Oui. Mindwtr peut importer les exportations JSON et les archives ZIP de DGT GTD depuis **Paramètres → Données → Importer depuis DGT GTD**.

- Les dossiers DGT deviennent des domaines Mindwtr
- Les projets DGT deviennent des projets Mindwtr
- Les listes de contrôle DGT deviennent des tâches de liste de contrôle
- Les contextes et les étiquettes DGT sont conservés

Les modèles de répétition DGT non pris en charge sont importés une fois et leur texte de répétition d’origine est conservé dans la description.

Consultez [Importation depuis DGT GTD](/fr/import/dgt-gtd).

### Puis-je importer mes données depuis OmniFocus ?

Oui. Mindwtr peut importer les exportations CSV d’OmniFocus ainsi que les exportations JSON / ZIP d’Omni Automation depuis **Paramètres → Données → Importer depuis OmniFocus**.

- Les dossiers OmniFocus peuvent devenir des domaines Mindwtr lorsque les métadonnées sont disponibles
- Les projets OmniFocus deviennent des projets Mindwtr lorsque cela est nécessaire
- Les actions OmniFocus indépendantes restent en dehors des projets
- Les notes, étiquettes, dates de report, dates d’échéance, états d’achèvement et récurrences pris en charge dans le format JSON sont conservés
- Les tâches imbriquées simples peuvent devenir des éléments de liste de contrôle, tandis que les hiérarchies plus profondes sont aplaties et leur chemin d’origine est conservé

Si la récurrence est importante, utilisez l’exportation JSON / ZIP d’Omni Automation plutôt que le format CSV. Les dates planifiées et le texte de durée sont conservés dans la description lorsque Mindwtr ne dispose pas de champ correspondant.

Consultez [Importation depuis OmniFocus](/fr/import/omnifocus).

### Puis-je importer depuis Microsoft To Do ?

Oui, dans l’application pour ordinateur. Exportez un CSV de tâches à partir d’Outlook classique pour Windows et vérifiez l’aperçu dans Mindwtr avant d’importer. [Importer depuis Microsoft To Do](/fr/import/microsoft-to-do)

### Puis-je importer mes données depuis Apple Reminders ?

Oui, sur iPhone et iPad. Mindwtr peut importer les rappels Apple Reminders incomplets. À partir de v1.4.0, ouvrez **Paramètres → Synchronisation → Rappels Apple**. Dans les versions antérieures, ouvrez **Paramètres → Données → Importer depuis Apple Reminders**.

- Choisissez la liste de rappels à importer
- Les rappels importés deviennent des tâches Mindwtr
- Vous pouvez choisir de supprimer les rappels d’Apple Reminders après que Mindwtr a confirmé l’importation
- Activez **Importer automatiquement** pour lancer l’importation à chaque ouverture de Mindwtr ou retour au premier plan

L’importation depuis Apple Reminders est unidirectionnelle ; il ne s’agit pas d’une synchronisation. Consultez [Importation depuis Apple Reminders](/fr/data-sync/#importation-depuis-rappels-apple-ios).

---

## Dépannage

### L’application ne démarre pas (ordinateur sous Linux)

Vérifiez que WebKitGTK est installé :
```bash
# Arch
sudo pacman -S webkit2gtk-4.1

# Debian/Ubuntu
sudo apt install libwebkit2gtk-4.1-0
```

### Pourquoi le dossier d’installation ou de compilation AUR est-il si volumineux ?

Utilisez `mindwtr-bin` sur les distributions basées sur Arch :

```bash
yay -S mindwtr-bin
```

`mindwtr-bin` installe le paquet précompilé de la version GitHub et constitue la méthode AUR légère et rapide. Le paquet source, `mindwtr`, est maintenu par la communauté, pas par le projet Mindwtr. Il compile l’application de bureau localement et doit télécharger les dépendances de compilation d’une application Tauri, Rust, Bun et React, ce qui peut utiliser beaucoup plus d’espace disque pendant la compilation.

Si un outil AUR semble télécharger une copie Git très volumineuse, vérifiez que vous avez installé `mindwtr-bin`. Les questions sur le paquet source vont à son mainteneur AUR, via la page AUR du paquet.

### L’application plante au démarrage (mobile)

Essayez d’effacer les données de l’application :
1. Accédez à Paramètres → Applications → Mindwtr
2. Touchez Stockage → Effacer les données
3. Rouvrez l’application

Remarque : cette opération supprime les données locales.

### Comment agrandir le texte sur mon téléphone ou ma tablette ?

Mindwtr sur iPhone, iPad et Android suit la taille de texte de l’appareil. Il n’y a donc pas de réglage séparé dans l’app.

Sur iPhone et iPad, vous pouvez agrandir le texte uniquement dans Mindwtr : ouvrez les **Réglages** du système **→ Accessibilité → Réglages selon les apps**, touchez **Ajouter une app**, choisissez **Mindwtr**, puis réglez **Police plus grande**. Pour modifier toutes les apps à la fois, utilisez **Réglages → Luminosité et affichage → Taille du texte**.

Sous Android, modifiez la **Taille de police** dans les réglages d’affichage du système. Le nom et l’emplacement exacts varient selon le fabricant, et le réglage s’applique à toutes les apps.

L’app de bureau possède son propre réglage **Text size** dans **Paramètres → Général**.

### Le texte est coupé ou des libellés disparaissent sous Android (police personnalisée ou taille de police plus grande)

Sur certains téléphones Android 11 dotés d’une surcouche constructeur (par exemple ZUI sur Lenovo), le dernier caractère des petits libellés disparaît : « Save » s’affiche « Sav », une date comme « 26-09-05 » perd son dernier chiffre, un compteur comme « (2) » perd sa parenthèse. Cela se produit lorsque le téléphone applique une police système personnalisée, ou une taille de police système plus grande, au moment de dessiner le texte, alors que Mindwtr a mesuré ce texte avec la police et la taille standard. Les cadres se retrouvent trop étroits pour ce qui est dessiné. Android 12 et versions ultérieures gèrent les polices via le processus standard, donc la même police y fonctionne.

Pour corriger le problème, remettez la police système par défaut et la taille de police par défaut dans les réglages d’affichage du téléphone. Il n’existe aucun réglage dans Mindwtr pour cela, car l’application ne peut pas voir la substitution effectuée par le téléphone.

### Les tâches ne se synchronisent pas

1. Vérifiez que le dossier de synchronisation est accessible
2. Vérifiez que le service de synchronisation fonctionne
3. Vérifiez les autorisations des fichiers
4. Essayez une synchronisation manuelle dans Paramètres

### Les notifications ne fonctionnent pas

**Ordinateur :**
- Vérifiez les paramètres de notification du système
- Vérifiez que l’application est autorisée à envoyer des notifications

**Mobile :**
- Accordez l’autorisation d’envoyer des notifications dans les paramètres de l’appareil
- Vérifiez les paramètres de notification de l’application

---

## Contribution

### Comment puis-je contribuer ?

- Signalez les bugs et proposez des fonctionnalités avec **Envoyer des commentaires** dans **Paramètres → À propos** ou dans les [issues GitHub](https://github.com/dongdongbh/Mindwtr/issues)
- Envoyez des pull requests
- Participez aux traductions
- Parlez de Mindwtr autour de vous !

Consultez le [guide de contribution](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md).

---

## Voir aussi

- [Bien démarrer](/fr/start/getting-started)
- [Présentation de GTD](/fr/use/gtd-overview)
- [Données et synchronisation](/fr/data-sync/)
- [Contribution (guide du dépôt)](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
