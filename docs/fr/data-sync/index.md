# Données et synchronisation

Mindwtr stocke les données localement et prend en charge plusieurs options de synchronisation entre les appareils.

Mindwtr ne fournit **aucun** service cloud hébergé. La synchronisation est locale avant tout et configurée par l’utilisateur : vous choisissez comment le fichier `data.json` (et `attachments/`) circule entre les appareils. Rien n’est transféré tant que vous n’avez pas configuré l’une des options ci-dessous. Une fois configurée, la synchronisation fonctionne de manière autonome.

Les versions actuelles pour ordinateur et mobile répartissent les réglages sur deux pages :
- **Réglages → Synchronisation** pour la configuration du backend, les options de synchronisation, l’historique et les instantanés de récupération
- **Réglages → Données** pour la sauvegarde/restauration/importation, le nettoyage des pièces jointes et les diagnostics

Cette page est le guide de configuration et de récupération destiné aux utilisateurs du site de documentation. Pour les règles de fusion et les champs de diagnostic destinés aux responsables de maintenance, consultez [Algorithme de synchronisation](/fr/data-sync/sync-algorithm).

Pour l’importation de coffres Obsidian sur ordinateur et les liens profonds vers les notes, consultez [Intégration d’Obsidian](/fr/power-users/obsidian).

---

## Stockage des données

### Ordinateur

Les données sont stockées dans une base de données SQLite locale, avec un fichier JSON de synchronisation/sauvegarde :

| Plateforme | Base de données (SQLite) | JSON (synchronisation/sauvegarde) |
| ----------- | -------------------------------------------------- | ------------------------------------------------------ |
| **Linux**   | `~/.local/share/mindwtr/mindwtr.db`                 | `~/.local/share/mindwtr/data.json`                     |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db`                      | `%APPDATA%/mindwtr/data/data.json`                          |
| **macOS**   | `~/Library/Application Support/mindwtr/data/mindwtr.db`  | `~/Library/Application Support/mindwtr/data/data.json`      |

La configuration est stockée séparément :

| Plateforme | Emplacement |
| ----------- | --------------------------------------------- |
| **Linux**   | `~/.config/mindwtr/config.toml`               |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml`               |
| **macOS**   | `~/Library/Application Support/mindwtr/config/config.toml` |

> Les anciennes versions Tauri utilisaient `~/.config/tech.dongdongbh.mindwtr/` et `~/.local/share/tech.dongdongbh.mindwtr/` sous Linux. Elles sont migrées automatiquement lorsqu’elles sont détectées.

### Mobile

Les données sont stockées dans une base de données SQLite locale, avec un fichier JSON de synchronisation/sauvegarde :

- **Base de données SQLite** : `mindwtr.db`
- **Sauvegarde JSON** : `data.json`

---

## Backends de synchronisation

Mindwtr prend directement en charge cinq backends de synchronisation :

- **Synchronisation iCloud / CloudKit native** : synchronisation native réservée aux appareils Apple pour les données principales et, lorsqu’ils sont disponibles, les fichiers de pièces jointes
- **Synchronisation de fichiers** : un dossier/fichier sélectionné par l’utilisateur (`data.json` + `attachments/`)
- **Synchronisation Dropbox OAuth** : synchronisation directe avec le dossier d’application Dropbox dans les versions prises en charge
- **WebDAV** : tout point de terminaison WebDAV compatible
- **Mindwtr Cloud (auto-hébergé)** : votre propre point de terminaison `apps/cloud`

![Configurer la synchronisation : choisissez un backend dans les Réglages, saisissez le dossier, l'URL du serveur ou la connexion, puis appuyez sur Enregistrer, ce qui teste la destination. WebDAV demande en plus un test d'écriture et la phrase secrète est facultative. Les branches latérales montrent une configuration refusée, une synchronisation en pause et une nouvelle tentative.](/assets/diagrams/sync-setup.svg)

[Ouvrir le diagramme interactif](/assets/diagrams/sync-setup.html){target="_self"}

### Vue d’ensemble

| Backend | Plateformes | Effort de configuration | Vitesse relative | Gestion des conflits | Idéal pour |
| --- | --- | --- | --- | --- | --- |
| **Synchronisation de fichiers** (dossier) | Applications natives ordinateur/mobile | Faible, choisissez un dossier | La plus rapide (système de fichiers ordinaire) | Au niveau du fichier ; le fournisseur du dossier voit un seul fichier | Syncthing, clients de stockage cloud existants, réseau local |
| **WebDAV** | Applications natives ; navigateur/PWA avec CORS | Moyen, URL du serveur + identifiants | Plus lente, un aller-retour HTTP par requête | Contrôlée par l’application, fusion par élément | Nextcloud/ownCloud/Fastmail, stockage distant sur votre propre serveur |
| **Mindwtr Cloud (auto-hébergé)** | Applications natives + navigateur/PWA | Plus important, déploiement de `apps/cloud` + jeton | Rapide, point de terminaison unique, fusion par le serveur lors de l’écriture | Fusion par l’application + côté serveur | Plusieurs appareils effectuant des modifications simultanément |
| **Dropbox** | Versions natives prises en charge | Faible, connexion OAuth | Modérée, API du fournisseur | Contrôlée par l’application, fusion par élément | Option cloud la plus simple sans votre propre serveur |
| **iCloud / CloudKit** | Versions Apple | Faible, activation dans les Réglages | Rapide, synchronisation par enregistrement | Fusion CloudKit par enregistrement | Ensemble d’appareils Apple uniquement |

Les différences de vitesse sont surtout importantes avec les pièces jointes volumineuses, que WebDAV et Dropbox transfèrent sous forme de téléversements/téléchargements individuels. Consultez [Cycle de vie des données](/fr/data-sync/data-lifecycle) pour savoir ce qui est réellement transféré lors d’une synchronisation.

### Maîtrise des données

| Mode | Une copie quitte-t-elle l’appareil ? | Vous contrôlez | Copie distante |
| --- | --- | --- | --- |
| **Synchronisation désactivée** | Non | L’appareil et ses sauvegardes | Aucune |
| **Synchronisation de fichiers** | Seulement si un autre outil réplique le dossier choisi | Le dossier et tout fournisseur ou appareil qui le synchronise | `data.json` et les pièces jointes de ce dossier |
| **Dropbox** | Oui | Le compte Dropbox connecté | `/Apps/Mindwtr/data.json` et les pièces jointes du dossier d’application |
| **iCloud / CloudKit** | Oui | L’identifiant Apple et le compte iCloud | Enregistrements CloudKit et pièces jointes |
| **WebDAV** | Oui | Le point d’accès, le compte et les identifiants | `data.json` et les pièces jointes sur ce serveur WebDAV |
| **Mindwtr Cloud (auto-hébergé)** | Oui | Le déploiement, le stockage et le jeton d’accès | Données de synchronisation et pièces jointes sur ce serveur |

Les applications natives utilisent une base SQLite locale comme source de référence. La version navigateur/PWA conserve plutôt son jeu de données local dans le stockage du navigateur lié à l’origine ; effacer les données du site ou changer d’origine supprime l’accès à cette copie locale. La synchronisation de fichiers n’est pas disponible dans le navigateur. WebDAV dans le navigateur ne fonctionne que si la politique CORS du serveur autorise l’origine de la PWA.

La synchronisation par fichiers utilise un JSON lisible et conserve les pièces jointes sous forme de fichiers. Considérez donc le dossier, le compte fournisseur ou le serveur choisi comme un stockage de confiance. Mindwtr n’exploite aucun service de synchronisation hébergé. Les requêtes directes vers Dropbox ne transitent pas par le développeur de Mindwtr, et les jetons Dropbox restent sur votre appareil.

Dans **Réglages → Synchronisation**, les versions prises en charge présentent ces options dans un sélecteur de backend unique, puis expliquent la procédure de configuration sélectionnée :

- **Synchronisation cloud** : **Dropbox** et **iCloud** sur les plateformes Apple
- **Synchronisation de dossier/fichier** : **Fichier**
- **Serveur avancé/personnalisé** : **WebDAV** et **Auto-hébergé**

Les configurations Dropbox existantes continuent de fonctionner ; elles apparaissent simplement comme backend **Dropbox** de premier niveau dans l’explication **Synchronisation cloud**, au lieu d’être imbriquées dans un sélecteur d’auto-hébergement/de fournisseur cloud.

### Prise en charge directe ou indirecte des fournisseurs

- **Fournisseurs/protocoles directement pris en charge** : iCloud / CloudKit natif sur les versions Apple prises en charge, serveurs WebDAV, point de terminaison auto-hébergé de Mindwtr et Dropbox OAuth (versions prises en charge).
- **Fournisseurs pris en charge indirectement** : iCloud Drive, Google Drive, OneDrive, Syncthing, partages réseau et Dropbox via la synchronisation de fichiers.
- **Important** : la synchronisation iCloud native est **réservée aux appareils Apple**. Android, Windows et Linux doivent utiliser la synchronisation de fichiers, WebDAV, Mindwtr Cloud ou Dropbox.

**Conseils rapides :**
- **Dropbox** : option cloud multiplateforme la plus simple dans les versions prises en charge ; connectez-vous avec OAuth et Mindwtr utilise son dossier d’application Dropbox.
- **Syncthing** : synchronisation de fichiers d’appareil à appareil. Idéale sur le même réseau local/sous-réseau. Pour une synchronisation distante, utilisez un relais Syncthing ou un VPN maillé (Nebula/Tailscale).
- **WebDAV** : utilisez un fournisseur prenant en charge WebDAV (par exemple Nextcloud, ownCloud, Fastmail ou un serveur auto-hébergé).
- **iCloud** : utilisez la synchronisation iCloud native dans les versions Apple prises en charge, y compris pour les fichiers de pièces jointes, ou iCloud Drive via la synchronisation de fichiers.
- **Google Drive/OneDrive** : utilisez la synchronisation de fichiers (et des applications passerelles Android si nécessaire).

## Recommandations de synchronisation

- **Synchronisation cloud prête à l’emploi la plus simple :** Dropbox OAuth dans les versions prises en charge.
- **Meilleure configuration réservée aux appareils Apple :** iCloud / CloudKit natif dans les versions Apple prises en charge.
- **Meilleure synchronisation distante sur votre propre serveur :** WebDAV ou Mindwtr Cloud (auto-hébergé). L’application contrôle le cycle de synchronisation et effectue une fusion par élément.
- **Android + Windows sans compte cloud :** synchronisation de fichiers avec Syncthing sur votre propre Wi-Fi — suivez l'ordre de configuration Syncthing ci-dessous et laissez les deux appareils terminer leur premier échange Syncthing avant d'ouvrir Mindwtr sur le second.
- **Synchronisation de fichiers (Syncthing/Dropbox/etc.) :** fonctionne, et Mindwtr continue de fusionner par élément chaque fois qu'il lit le fichier — mais l'outil de dossier réplique `data.json` selon son propre rythme. Si deux appareils écrivent avant qu'il ait convergé, **c'est cet outil qui résout la collision au niveau du fichier entier** (le fichier le plus récent gagne, ou une copie `sync-conflict` est créée), si bien que la version d'un côté peut être écartée avant que Mindwtr ait pu la fusionner.
- **Bonnes pratiques pour la synchronisation de fichiers :** évitez d’effectuer des modifications sur deux appareils en même temps et attendez la fin de la synchronisation avant d’ouvrir l’application sur un autre appareil. Si des conflits apparaissent, conservez le fichier `data.json` le plus récent et supprimez les copies `data.json.sync-conflict-*`.

### Proxy sur ordinateur

Sur ordinateur, Mindwtr peut utiliser un proxy HTTP(S) facultatif pour les requêtes réseau telles que WebDAV, Dropbox, la synchronisation Cloud auto-hébergée et les abonnements à des calendriers externes.

Définissez-le dans **Réglages → Avancé → Réseau → URL du proxy**. Utilisez une URL complète telle que `http://proxy-host:port` ou `https://proxy-host:port`. Laissez ce champ vide pour utiliser le comportement réseau par défaut, y compris les éventuelles variables d’environnement `HTTP_PROXY` / `HTTPS_PROXY` prises en charge.

Le champ intégré à l’application est volontairement minimal : il s’agit d’une URL de proxy unique, et non d’un gestionnaire de proxys complet. Les proxys SOCKS, fichiers PAC et règles de proxy par backend ne s’y configurent pas. Ce réglage n’est pas synchronisé entre les appareils.

## Récupération après un conflit

Mindwtr résout normalement automatiquement les conflits entre les éléments. Si une tâche que vous avez supprimée réapparaît après la synchronisation, la cause la plus courante est une modification simultanée sur un autre appareil pendant la fenêtre d’ambiguïté entre suppression et élément actif. Lorsque les numéros de révision sont identiques et que les heures des opérations sont espacées de moins de 30 secondes, Mindwtr préserve la modification de l’élément actif afin de ne pas supprimer silencieusement du travail.

Que faire :
1. Ouvrez **Réglages → Synchronisation** et consultez le dernier état/historique de synchronisation pour repérer les conflits.
2. Si la tâche réapparue reste indésirable, supprimez-la de nouveau une fois la synchronisation terminée sur tous les appareils.
3. Si les deux appareils sont toujours en désaccord, synchronisez manuellement chaque appareil, l’un après l’autre, puis conservez la version souhaitée et effectuez de nouveau la suppression/restauration.
4. Si vous devez récupérer des données plus anciennes, utilisez **Réglages → Données** ou **Réglages → Synchronisation → Instantanés de récupération** avant d’effectuer d’autres modifications. Sur iPhone et iPad à partir de v1.4.0, les instantanés de récupération se trouvent dans **Réglages → Données → Sauvegarde**.

### 1. Synchronisation iCloud / CloudKit native (Apple uniquement)

Mindwtr inclut un backend **iCloud** natif dans les versions Apple prises en charge.

- **Guide** : [Synchronisation iCloud](/fr/data-sync/icloud)
- **Idéal pour** : les configurations composées uniquement d’appareils Apple lorsque vous souhaitez une expérience plus simple que la gestion d’un dossier partagé
- **Ne convient pas à** : des appareils Android, Windows ou Linux dans la même configuration de synchronisation

Ce backend est disponible sur iPhone, iPad et macOS. Si vous préférez une configuration par dossier sur macOS, vous pouvez toujours utiliser **iCloud Drive + synchronisation de fichiers**.

### 2. Synchronisation de fichiers

Synchronisez les données au moyen d’un fichier JSON partagé avec tout service de synchronisation par dossier :

- Dropbox
- Google Drive
- Syncthing
- OneDrive
- iCloud Drive
- Tout dossier réseau

#### iCloud Drive comme synchronisation de fichiers (macOS + iOS)

iCloud Drive fonctionne également avec Mindwtr au moyen de la **synchronisation de fichiers** si vous souhaitez effectuer la synchronisation par l’intermédiaire d’un dossier partagé plutôt qu’avec le backend CloudKit natif.

Configuration recommandée :
1. Sur macOS, créez un dossier tel que `iCloud Drive/Mindwtr`.
2. Dans Mindwtr pour ordinateur, définissez **Backend de synchronisation = Fichier** et sélectionnez ce dossier.
3. Effectuez une première exportation pour créer `data.json` et `attachments/`.
4. Attendez qu’iCloud Drive termine le téléversement.
5. Sur iOS, dans **Réglages → Synchronisation → Sélectionner un dossier** de Mindwtr mobile, choisissez le même dossier iCloud Drive dans Fichiers.
   - Si un fournisseur est grisé dans le sélecteur de dossiers iOS, sélectionnez n’importe quel fichier JSON dans le dossier cible. Mindwtr utilisera malgré tout ce dossier pour `data.json` et `attachments/`.

Important :
- Synchronisez à la fois `data.json` **et** `attachments/`. Les pièces jointes font partie des données de synchronisation.
- Ne déplacez pas seulement `data.json` sans `attachments/`, sinon les métadonnées et fichiers des pièces jointes peuvent diverger.
- Si l’option Optimiser le stockage d’iCloud décharge les fichiers, laissez Fichiers les télécharger de nouveau avant de lancer une synchronisation manuelle.

#### Signets de fichiers iOS pour Google Drive, OneDrive et les autres fournisseurs de Fichiers

Sur iOS, Google Drive, OneDrive et les fournisseurs similaires peuvent être utilisés avec la **synchronisation de fichiers** lorsqu’ils exposent un fichier dans le sélecteur Fichiers. Si la sélection de dossiers n’est pas disponible, choisissez un fichier JSON existant dans le dossier cible ; Mindwtr enregistre un signet à portée de sécurité et l’utilise pour les lectures et écritures ultérieures.

Ce mode de fournisseur limité à un fichier synchronise `data.json`. Les dossiers de pièces jointes ne sont pas disponibles par l’intermédiaire de tous les signets des fournisseurs de Fichiers ; utilisez donc iCloud/CloudKit natif, Dropbox, WebDAV ou un cloud auto-hébergé si les pièces jointes doivent être synchronisées de manière fiable. Si iOS indique que l’accès au signet a expiré, sélectionnez de nouveau le fichier de synchronisation dans **Réglages → Synchronisation**.

#### Remarques sur Syncthing (configuration recommandée)

Syncthing fonctionne bien avec Mindwtr, mais l’ordre de la configuration initiale est important.
Les appareils doivent pouvoir communiquer entre eux : de préférence sur le même sous-réseau/réseau local, ou par l’intermédiaire d’un relais/VPN maillé (par exemple Nebula ou Tailscale) pour une synchronisation distante.

**Procédure recommandée :**
1. Créez un dossier Syncthing unique (par exemple `Mindwtr/`) et laissez-le se synchroniser complètement.
2. Sur ordinateur, choisissez ce dossier dans **Réglages → Synchronisation** avec le backend **Fichier** sélectionné.
3. Utilisez **Exporter une sauvegarde** vers ce dossier pour créer `data.json` et `attachments/`.
4. Attendez que Syncthing termine la synchronisation vers votre téléphone.
5. Sur mobile, sélectionnez le même dossier dans **Réglages → Synchronisation**.

**Pourquoi vous voyez `attachments (1)` / `attachments (2)`**
Syncthing crée des dossiers en double lorsque les deux appareils créent ou modifient le même dossier en même temps. Cela se produit souvent si Mindwtr est ouvert sur les deux appareils avant la fin de la synchronisation initiale.

**Comment corriger les doublons :**
1. Choisissez le « véritable » dossier `attachments/` (généralement celui qui contient le plus de fichiers).
2. Déplacez les fichiers de `attachments (1)`/`attachments (2)` vers `attachments/`.
3. Supprimez les dossiers en double et laissez Syncthing converger.

**Important :** ne synchronisez pas directement `~/.local/share/mindwtr`. Le stockage mobile est isolé. Utilisez plutôt le dossier de synchronisation de fichiers + `data.json`.
Si vous avez déjà synchronisé le répertoire de données de l’application, passez à un dossier de synchronisation dédié et sélectionnez-le de nouveau dans les Réglages.

#### Google Drive sur Android (synchronisation de fichiers) et solution de repli Dropbox

Google Drive ne fournit **pas** WebDAV. Si vous souhaitez utiliser Google Drive avec la synchronisation de fichiers sur Android, vous avez besoin d’une application passerelle qui maintient un dossier local synchronisé (afin que Mindwtr puisse lire/écrire directement `data.json`).

Les utilisateurs de Dropbox sur Android peuvent utiliser la synchronisation Dropbox native dans les versions prises en charge. Si vous préférez la synchronisation de fichiers, la même approche avec une application passerelle fonctionne également pour Dropbox.

Exemples :
- **Dropsync** (Dropbox)
- **Autosync** (Google Drive)
- **FolderSync** (générique)

Indiquez ensuite à Mindwtr le dossier local synchronisé dans **Réglages → Synchronisation**.

#### OneDrive sur Android (configuration recommandée)

L’application OneDrive officielle pour Android ne maintient **pas** un dossier local en synchronisation bidirectionnelle continue.
Pour utiliser OneDrive de manière fiable avec Mindwtr sur Android, installez une application « passerelle » :

- **OneSync (Autosync for OneDrive)**
- **FolderSync**

Ensuite :
1. Créez un dossier OneDrive pour Mindwtr (sur ordinateur).
2. Utilisez l’application passerelle pour synchroniser ce dossier avec un dossier local sur Android.
3. Dans Mindwtr, sélectionnez ce dossier local dans **Réglages → Synchronisation** (Mindwtr utilisera le fichier `data.json` qu’il contient).

#### Flatpak (Linux)

La version Flatpak s'exécute dans un bac à sable et ne demande aucun accès au système de fichiers. Lorsque vous choisissez un dossier de synchronisation, le portail de fichiers du bureau n'accorde l'accès qu'à ce dossier, et Mindwtr peut afficher le chemin sous une forme telle que `/run/user/1000/doc/abcd/Mindwtr`.

- Ce chemin est la correspondance établie par le portail avec le dossier que vous avez choisi, et non un répertoire de données distinct de Mindwtr.
- Faites pointer Syncthing et les autres outils de synchronisation vers le dossier choisi au départ. Ils ne peuvent pas voir le chemin du portail, qui n'existe qu'à l'intérieur du bac à sable de Mindwtr.

Vérifiez que `data.json` apparaît dans le dossier que vous avez sélectionné. Sinon, l'autorisation du portail ne fonctionne pas sur votre installation et vous pouvez, en dernier recours, donner à Mindwtr un accès direct à un dossier :

```bash
flatpak override --user --filesystem="$HOME/Mindwtr" tech.dongdongbh.mindwtr
```

Redémarrez Mindwtr ensuite. Il s'agit d'un dépannage et non de la configuration normale — le portail est la voie prévue, signalez-le donc si vous en avez besoin.

### 3. Synchronisation WebDAV

Synchronisez directement avec un serveur WebDAV :

- Nextcloud
- ownCloud
- Fastmail
- Tout serveur compatible WebDAV

Mindwtr crée désormais automatiquement les dossiers parents manquants avant le premier `PUT`. Vous pouvez donc lui indiquer un nouveau dossier vide sans devoir créer manuellement chaque niveau au préalable.

WebDAV utilise HTTPS pour les URL publiques. HTTP en clair est automatiquement autorisé pour les cibles locales/privées reconnues telles que `localhost`, `127.0.0.1`, `10.x.x.x`, de `172.16.x.x` à `172.31.x.x`, `192.168.x.x`, les adresses IPv6 de bouclage/privées, `*.local` et `*.home.arpa`. Pour un DNS personnalisé, les noms d’hôte de VPN, Tailscale, ZeroTier et tout nom qui n’est pas reconnu comme local/privé, utilisez HTTPS ou activez **Autoriser HTTP non sécurisé (non recommandé)** dans les réglages de synchronisation. Les données circulent alors en clair ; n’utilisez cette option que sur un réseau de confiance. Sur iOS, l’interrupteur ne peut pas lever la règle d’Apple : iOS bloque le HTTP en clair vers un nom de domaine complet, comme un nom Tailscale `*.ts.net`, même interrupteur activé. Utilisez HTTPS pour ces noms sur iPhone et iPad ; avec Tailscale, `tailscale serve` donne au serveur une adresse HTTPS.

### 4. Mindwtr Cloud (auto-hébergé)

Pour les utilisateurs avancés, Mindwtr inclut un serveur de synchronisation simple (`apps/cloud`) qui peut être auto-hébergé.

- **Protocole** : API REST simple (GET/PUT)
- **Authentification** : jeton porteur (associé à un fichier de données précis sur le serveur)
- **Déploiement** : Node.js/Bun
- **Configuration Docker** : [Déploiement avec Docker](/fr/power-users/docker-deployment)
- **Guide d’exploitation** : [Déploiement dans le cloud](/fr/data-sync/cloud-deployment)

Remarque importante pour le client :

- **HTTPS est obligatoire pour les URL publiques de Mindwtr Cloud.** HTTP en clair est automatiquement autorisé pour les cibles locales/privées telles que `localhost`, `127.0.0.1`, `10.x.x.x`, de `172.16.x.x` à `172.31.x.x`, `192.168.x.x`, les adresses IPv6 de bouclage/privées, `*.local` et `*.home.arpa`.
- Si vous exposez Cloud hors d’un réseau local de confiance, placez le serveur derrière HTTPS avec un proxy inverse tel que `caddy`, `nginx` ou `traefik`.
- Utilisez HTTPS pour un DNS personnalisé, les noms d’hôte de VPN, Tailscale, ZeroTier et tout nom qui n’est pas reconnu comme local/privé, ou activez **Autoriser HTTP non sécurisé (non recommandé)** dans les réglages de synchronisation pour accepter ce nom d’hôte en HTTP non chiffré. Les données circulent alors en clair ; ne l’utilisez que sur un réseau de confiance. Sur iOS, l’interrupteur ne peut pas lever la règle d’Apple : iOS bloque le HTTP en clair vers un nom de domaine complet, comme un nom Tailscale `*.ts.net`, même interrupteur activé. Utilisez HTTPS pour ces noms sur iPhone et iPad ; avec Tailscale, `tailscale serve` donne au serveur une adresse HTTPS.

### 5. Synchronisation Dropbox OAuth

Mindwtr prend également en charge la synchronisation Dropbox directe dans les versions pour ordinateur/mobile prises en charge.

- **Périmètre** : dossier d’application Dropbox (`/Apps/Mindwtr/`)
- **Données synchronisées** : `data.json` et `attachments/*`
- **Authentification** : OAuth 2.0 + PKCE
- **Configuration** : choisissez **Dropbox** dans **Réglages → Synchronisation**, connectez votre compte, puis lancez **Tester la connexion**
- **Guide** : [Synchronisation Dropbox](/fr/data-sync/dropbox)

---

## Fonctionnement de la synchronisation

### Synchronisation automatique

Mindwtr se synchronise automatiquement dans les situations suivantes :

- **Au démarrage** : peu après le lancement de l’application.
- **Lors de modifications des données** : peu après la modification des tâches/projets, avec un court délai anti-rebond afin de regrouper les modifications rapides dans une seule synchronisation.
- **Lorsque l’application reprend le focus** : lorsque l’application pour ordinateur récupère le focus, avec une limitation à une fois toutes les 30 secondes ; cette synchronisation s’exécute même sans modification locale afin de récupérer rapidement les modifications distantes.
- **Lorsque l’application perd le focus/passe en arrière-plan** : lorsque vous quittez l’application pour ordinateur, mais uniquement si des modifications locales doivent être envoyées.
- **Signal périodique sur ordinateur** : toutes les 15 minutes tant que Mindwtr est en cours d’exécution.

Après un échec du service de synchronisation, les nouvelles tentatives automatiques commencent au bout d’une minute environ et peuvent attendre jusqu’à dix minutes si les échecs se répètent. Le fournisseur peut imposer un autre délai. La synchronisation manuelle reste disponible.

### Synchronisation sur mobile et batterie

Sur Android et iOS, les déclencheurs ci-dessus s’appliquent avec deux différences. Mindwtr se synchronise lorsque vous quittez l’application, puis de nouveau lorsque vous y revenez si la dernière synchronisation date de plus de 30 secondes. Pour WebDAV, le cloud auto-hébergé, Dropbox et iCloud, l’application enregistre en plus une tâche planifiée en arrière-plan avec un intervalle minimal de 15 minutes, y compris lorsque l’application est fermée ; le système d’exploitation décide du moment où elle peut réellement s’exécuter ; la synchronisation de fichiers n’enregistre jamais cette tâche et ne synchronise que lorsque l’application est ouverte. Après chaque cycle automatique, l’application attend au moins neuf fois la durée de ce cycle avant de démarrer le suivant (minimum 5 secondes, maximum 5 minutes), de sorte qu’un volume de données important se synchronise moins souvent plutôt qu’en continu.

Le coût d’un cycle augmente avec le volume de vos données et avec l’ampleur des modifications. Le chiffrement de la synchronisation n’est pas un facteur de consommation : chiffrer ou déchiffrer le document prend quelques millisecondes par cycle, et la dérivation de clé, volontairement lente, ne s’exécute que lorsque vous définissez, changez ou saisissez la phrase secrète.

Si la synchronisation consomme toujours plus de batterie que vous ne le souhaitez :

- **Restreignez l’utilisation en arrière-plan** de Mindwtr dans les réglages de batterie d’Android. Cela n’arrête que la tâche planifiée ; la synchronisation pendant que l’application est ouverte n’est pas affectée. C’est sans risque pour vos données : chaque cycle est une lecture, une fusion et une écriture complètes, et un cycle interrompu par le système reprend simplement depuis le début à la prochaine ouverture de l’application.
- **Utilisez la synchronisation de fichiers** avec l’application de synchronisation de votre choix si vous n’avez pas besoin que Mindwtr se synchronise lui-même en arrière-plan.

La planification en arrière-plan est automatique et le sélecteur d’intervalle n’apparaît plus. À la prochaine ouverture de l’application, les anciens intervalles, y compris Désactivée, passent à la même planification automatique. Désactiver entièrement la synchronisation désactive toujours les tâches en arrière-plan. Le système peut retarder ou ignorer une exécution ; la synchronisation manuelle et celle effectuée lorsque l’application est ouverte restent disponibles.

### Options de synchronisation des réglages

Mindwtr peut synchroniser certaines préférences entre les appareils. Configurez-les dans **Réglages → Synchronisation → Options de synchronisation des réglages**.

Les options disponibles comprennent :
- **Apparence** (thème)
- **Langue et format de date**
- **Préférences GTD** (heure de planification par défaut, limite de tâches dans Focus et disposition de l’éditeur de tâches)
- **URL de calendriers externes** (abonnements ICS)
- **Réglages de l’IA** (modèles/fournisseurs)
- **Filtres enregistrés** (préréglages de filtres Focus)

> Les clés d’API, les URL de points de terminaison d’IA personnalisés (y compris celui de la reconnaissance vocale), les paramètres de requête supplémentaires et les chemins des modèles locaux ne sont jamais synchronisés. Un point de terminaison personnalisé se saisit une fois sur chaque appareil.
> La résolution des conflits de réglages s’effectue par groupe. Si deux appareils modifient des champs différents du même groupe de réglages presque simultanément, la mise à jour la plus récente du groupe peut écraser l’ancienne.

### Stratégie de fusion

Mindwtr utilise une stratégie **Last-Write-Wins (LWW) tenant compte des révisions** pour chaque élément :
- Chaque tâche, projet, section et zone possède un horodatage `updatedAt`.
- Lorsqu’elles sont disponibles, les métadonnées de révision (`rev` et `revBy`) sont utilisées avant de revenir aux simples horodatages.
- Les éléments supprimés de manière réversible (pierres tombales) sont conservés afin que les suppressions se propagent correctement entre les appareils.

Les conflits entre suppression et élément actif utilisent **l’heure de la dernière opération**, et non le seul `updatedAt` brut :
- Pour les éléments supprimés, Mindwtr compare `deletedAt` à la dernière mise à jour de l’élément actif.
- Si la suppression et la modification de l’élément actif sont espacées de plus de 30 secondes, l’opération la plus récente l’emporte.
- Dans cette fenêtre d’ambiguïté de 30 secondes, un numéro de révision supérieur l’emporte toujours lorsqu’il est disponible. Sinon, Mindwtr préserve l’élément actif au lieu de laisser trop rapidement la pierre tombale l’emporter.
- Conséquence pratique : si vous supprimez une tâche sur un appareil dans un délai d’environ 30 secondes après l’avoir modifiée sur un autre, la tâche active modifiée peut réapparaître après la synchronisation. Supprimez-la de nouveau après la synchronisation des appareils si vous souhaitiez bien la retirer.

Les horodatages futurs décalés de plus de 5 minutes par rapport à l’horloge de fusion sont plafonnés pendant les contrôles de sécurité de la fusion afin qu’une mauvaise horloge d’appareil ne domine pas indéfiniment. Si les deux côtés sont plafonnés dans le futur, Mindwtr préserve malgré tout leur ordre relatif au lieu de les considérer à tort comme identiques.

Les règles détaillées de départage des fusions, le comportement des nouvelles tentatives et les exemples de conflits figurent dans [Algorithme de synchronisation](/fr/data-sync/sync-algorithm). Cette page se limite à la vue d’ensemble du stockage et de l’exploitation.

### Visibilité des conflits et dérive de l’horloge

Après chaque synchronisation, Mindwtr enregistre les statistiques de synchronisation dans les réglages :

- **Conflits** : nombre total de conflits et petit échantillon d’identifiants en conflit
- **Dérive de l’horloge** : décalage maximal observé entre les horodatages des appareils
- **Corrections des horodatages** : lorsque `updatedAt < createdAt`, les horodatages sont corrigés pendant la fusion

Vous pouvez consulter ces détails dans **Réglages → Synchronisation** (sur ordinateur et mobile). Des valeurs de dérive importantes indiquent généralement que les horloges des appareils ne sont pas synchronisées.
Sur mobile, les entrées de l’historique de synchronisation sont réduites par défaut ; touchez-les pour les développer.

### Synchronisation et nettoyage des pièces jointes

- Les pièces jointes sont synchronisées **après** la fusion des métadonnées.
- Les pièces jointes manquantes restent affichées comme espaces réservés jusqu’à leur téléchargement.
- Mindwtr nettoie les copies locales et les métadonnées des pièces jointes orphelines. Sur ordinateur, vous pouvez aussi lancer le nettoyage dans **Réglages → Données**.
- WebDAV et les autres backends qui prennent en charge la suppression versionnée peuvent aussi supprimer l’objet distant. Ce nettoyage utilise les références connues de l’appareil actuel, sans comptage global. Laissez les appareils se synchroniser avant de supprimer des pièces jointes partagées et joignez de nouveau le fichier si le nettoyage supprime une copie distante dont un autre appareil a encore besoin.
- La synchronisation de fichiers efface les métadonnées orphelines et les données de suivi locales, mais conserve les générations immuables des pièces jointes dans le dossier partagé. Un appareil en retard peut encore faire référence à l’un de ces fichiers, donc Mindwtr ne peut pas garantir qu’une suppression automatique serait sûre. Le dossier peut grossir au fil du temps.

Pour libérer de l’espace dans le dossier de synchronisation de fichiers, faites d’abord une copie complète du dossier partagé dans le système de fichiers, y compris `data.json` et `attachments/`, puis conservez cette copie hors du service de synchronisation. Laissez ensuite tous les appareils terminer leur synchronisation. Supprimez uniquement les générations de pièces jointes dont vous avez vérifié qu’aucun appareil n’a besoin. La suppression du document de données Mindwtr, des fichiers de verrouillage ou d’une génération que vous ne pouvez pas identifier peut entraîner une perte de données.

---

## Configuration de la synchronisation sur ordinateur

### Synchronisation de fichiers

1. Ouvrez **Réglages → Synchronisation**
2. Définissez **Backend de synchronisation** sur **Fichier**
3. Cliquez sur **Parcourir…** et sélectionnez un dossier dans votre service de synchronisation
4. Cliquez sur **Enregistrer**

Mindwtr se synchronisera automatiquement au démarrage et lors de la modification des données.

### Synchronisation WebDAV

1. Ouvrez **Réglages → Synchronisation**
2. Définissez **Backend de synchronisation** sur **WebDAV**
3. Saisissez les informations de votre serveur WebDAV :
   - **URL** : URL du dossier ; Mindwtr y stockera `data.json` (par exemple `https://nextcloud.example.com/remote.php/dav/files/user/Mindwtr`)
   - **Nom d’utilisateur** : votre nom d’utilisateur WebDAV
   - **Mot de passe** : votre mot de passe WebDAV
4. Cliquez sur **Enregistrer WebDAV**

Si le chemin du dossier cible n’existe pas encore, Mindwtr essaiera de créer automatiquement les collections parentes manquantes avant de téléverser `data.json`.

Mindwtr vérifie la sécurité des écritures du serveur avant de lancer la synchronisation. Le serveur doit renvoyer un ETag fort pour `data.json` et respecter les conditions `If-None-Match` et `If-Match` lors des créations, remplacements et suppressions. Les configurations WebDAV enregistrées sans preuve de sécurité passent le même test avant de se synchroniser. Si le contrôle échoue, Mindwtr arrête la synchronisation et signale que le serveur est incompatible. Utilisez un serveur ou une configuration qui prend en charge ces conditions avant de réessayer.

> **Remarque pour Linux :** si votre session de bureau ne fournit pas de trousseau Secret Service (par exemple si `org.freedesktop.secrets` n’est pas disponible), Mindwtr utilise à la place un stockage local des secrets dans `~/.config/mindwtr/secrets.toml`.

> **Flatpak (v1.3.3, à venir) :** Les identifiants utilisent le portail Secret et un stockage local chiffré, sans accès direct au trousseau de l’hôte. Les copies locales en clair ne sont supprimées qu’après vérification de l’écriture chiffrée. Si vous aviez activé l’accès au trousseau dans Flatseal et enregistré les identifiants uniquement dans ce trousseau, reconnectez Dropbox ou saisissez à nouveau les mots de passe concernés une fois. Les anciennes entrées ne sont pas supprimées. Si le portail est indisponible ou si l’accès est refusé, Mindwtr conserve son stockage local en clair et affiche un avertissement. Cette modification n’est pas incluse dans v1.3.2.

> **Snap (à partir de la version 1.3.10) :** Mindwtr utilise le portail Secret du bureau pour chiffrer les identifiants stockés localement. Si le portail est indisponible ou si l’accès est refusé, Mindwtr affiche un avertissement lorsqu’il enregistre un identifiant en clair.

> **Conseil :** pour Nextcloud, le format de l’URL est :
> `https://your-server.com/remote.php/dav/files/USERNAME/path/to/folder`
>
> Les URL comportant des ports explicites sont prises en charge (par exemple `https://example.com:5000/mindwtr`).

## Configuration de la synchronisation mobile

La synchronisation mobile exige de sélectionner manuellement un dossier de synchronisation en raison des restrictions de stockage d’Android/iOS.

Sur iOS, certains fournisseurs cloud peuvent ne pas proposer la sélection de dossiers dans Fichiers. Dans ce cas, sélectionnez n’importe quel fichier JSON dans le dossier de synchronisation cible ; Mindwtr déterminera et utilisera le chemin du dossier pour la synchronisation.

Sur Android, choisissez un dossier local sur l’appareil pour la synchronisation de fichiers. Pour utiliser Google Drive, configurez une application distincte de synchronisation de dossiers afin qu’elle réplique le dossier cloud dans ce dossier local, puis sélectionnez le dossier local dans Mindwtr ; ne sélectionnez pas directement l’emplacement cloud Google Drive. Consultez plus haut **Google Drive sur Android (synchronisation de fichiers) et solution de repli Dropbox**. Dropbox et WebDAV sont des solutions directes.

### 1. Exportez d’abord vos données

1. Accédez à **Réglages → Données**
2. Touchez **Exporter une sauvegarde**
3. Enregistrez le fichier dans votre dossier de synchronisation. Sur Android, utilisez le même dossier local sur l’appareil que vous sélectionnerez dans Mindwtr

### 2. Sélectionnez le dossier de synchronisation

1. Dans **Réglages → Synchronisation**
2. Touchez **Sélectionner un dossier**
3. Accédez à votre dossier de synchronisation
4. Sélectionnez le dossier qui contient (ou contiendra) `data.json`

### 3. Synchronisation automatique

La version mobile se synchronise désormais automatiquement :
- Lorsque l’application passe en arrière-plan
- Après une modification des données, avec un délai adapté au service (distant : 2 secondes pour la première modification et 5 secondes pour les modifications continues ; fichier : 8 et 15 secondes) et un rythme fondé sur la durée des synchronisations récentes
- Au retour dans l’application après plus de 30 secondes pour les services distants ou 45 secondes pour la synchronisation par fichier

Vous pouvez également toucher **Synchroniser** manuellement à tout moment dans les Réglages.

---

## Passerelle de synchronisation SQLite + JSON

Mindwtr utilise SQLite comme stockage local principal. `data.json` est l’instantané de synchronisation et de sauvegarde, et non une seconde source de vérité équivalente.

- **Démarrage à froid/lectures normales** : l’application lit le stockage local reposant sur SQLite.
- **Synchronisation sortante** : les enregistrements locaux en attente sont d’abord vidés, puis l’instantané actuel est exporté vers `data.json` / le stockage distant.
- **Synchronisation entrante** : le JSON externe est validé, normalisé, fusionné avec les données locales et réenregistré dans le stockage reposant sur SQLite.
- **Diagnostics de synchronisation locaux à l’appareil** : des champs tels que `lastSyncStats`, `lastSyncHistory` et les métadonnées de récupération des écritures distantes en attente restent locaux et sont retirés des charges utiles distantes.

Les versions pour ordinateur et mobile ne **bloquent pas** les modifications pendant la synchronisation. À la place, si les données locales changent pendant une écriture de synchronisation, l’application interrompt ce cycle et en programme un nouveau afin que l’instantané local plus récent ne soit pas écrasé.

Consultez [ADR 0009](https://github.com/dongdongbh/Mindwtr/blob/main/docs/adr/0009-sqlite-json-sync-bridge.md) pour le contrat complet.

---

## Procédure de synchronisation

### Deux appareils

**Configuration initiale :**
1. Configurez l’ordinateur avec le dossier de synchronisation
2. Exportez la sauvegarde et enregistrez-la dans le dossier de synchronisation
3. Sur mobile, sélectionnez ce dossier

**Utilisation quotidienne :**
1. Effectuez des modifications sur l’appareil A
2. Attendez que le service de synchronisation les réplique
3. Sur l’appareil B, déclenchez la synchronisation (Réglages → Synchronisation)

### Plusieurs appareils

La même procédure s’applique. Évitez d’effectuer des modifications simultanément sur plusieurs appareils afin de prévenir les conflits.

---

## Liste de contrôle de dépannage

- **Vérifiez que `data.json` existe** dans votre dossier de synchronisation et qu’il est mis à jour.
- **Lisez le message de configuration.** Lorsque vous configurez WebDAV, le Cloud auto-hébergé, Dropbox ou la synchronisation de fichiers et que l’emplacement ne contient pas encore de données, Mindwtr indique « Aucune donnée Mindwtr n’a été trouvée ici ». C’est normal sur votre premier appareil. Sur un deuxième appareil, vérifiez que l’adresse, le dossier ou le compte est le même que sur le premier. Le message n’arrête pas la configuration.
- **Attendez que Syncthing termine complètement la synchronisation** avant d’ouvrir Mindwtr sur le deuxième appareil.
- **Utilisez « Synchroniser » manuellement** dans les Réglages si vous souhaitez un envoi/une récupération immédiat.
- **Recherchez les dossiers de pièces jointes en double** (`attachments (1)`, etc.) et fusionnez-les.
- **Vérifiez que les horloges des appareils sont correctes** (une dérive importante provoque des conflits).
- **Vérifiez les autorisations du dossier** (le SAF Android peut bloquer l’accès en écriture à certains dossiers).

---

## Sauvegarde et exportation

### Exporter les données

**Ordinateur :**
- Utilisez **Réglages → Données → Exporter une sauvegarde**
- Les backends de synchronisation maintiennent également `data.json` automatiquement à jour lorsque la synchronisation est activée

**Mobile :**
1. Accédez à **Réglages → Données**
2. Touchez **Exporter une sauvegarde**
3. Enregistrez-la à l’emplacement souhaité

Pour obtenir un export de tâches lisible ou portable, ouvrez la section **Sauvegarde** sous **Réglages → Données** et choisissez :

- **Export CSV** pour un fichier de tâches adapté aux tableurs que Mindwtr peut réimporter sans dupliquer les identifiants existants.
- **Export as TaskNotes** pour un ZIP contenant un fichier Markdown par tâche avec des métadonnées YAML, prêt pour le module TaskNotes d’Obsidian et compatible avec l’import Obsidian de Mindwtr.

Les exports, restaurations et imports créent un instantané de récupération lorsque la plateforme le permet. Après un import, une restauration ou une fusion, utilisez **Annuler** dans le message de résultat pour revenir immédiatement en arrière.

### Restaurer à partir d’une sauvegarde

Mindwtr peut restaurer directement les données locales à partir d’un fichier JSON de sauvegarde, aussi bien sur ordinateur que sur mobile.

Procédure :
1. Ouvrez **Réglages → Données**
2. Choisissez **Restaurer une sauvegarde**
3. Sélectionnez un fichier JSON de sauvegarde Mindwtr
4. Examinez le récapitulatif de la sauvegarde et confirmez

Avant la restauration, Mindwtr valide le fichier et crée un instantané de récupération lorsque la plateforme le permet. La restauration remplace intégralement les données locales ; elle ne les fusionne pas.

- **Ordinateur** : un instantané de récupération est créé dans le dossier des instantanés de données de l’application avant la restauration
- **Mobile** : un instantané de récupération local est créé dans le stockage de l’application avant la restauration
- **Si le fichier n’est pas valide** : la restauration est bloquée et vos données actuelles restent intactes

Consultez [Sauvegarde et restauration](/fr/data-sync/backup-restore) pour connaître la procédure détaillée.

## Importations et migrations

Utilisez ces guides pour transférer dans Mindwtr des données de tâches provenant d’une autre application. Les importations ajoutent des données à Mindwtr ; elles ne configurent pas la synchronisation.

### Importation CSV / ZIP Mindwtr

Utilisez **Réglages → Données → Importer des données → Importer un CSV Mindwtr** pour importer un tableau de tâches documenté ou un ZIP contenant des fichiers CSV. Le format couvre l’état, les projets, les sections, les domaines, les contextes, les tags, les responsables, la priorité, l’énergie, les dates de début/échéance/révision, l’achèvement, les listes, les règles de répétition et l’ordre manuel. Réimporter un export Mindwtr ignore les identifiants déjà présents au lieu de les dupliquer ou de les écraser.

### Importation CSV / ZIP de TickTick

Mindwtr peut importer des sauvegardes TickTick depuis **Réglages → Données → Importer depuis TickTick**.

- Prend en charge les sauvegardes TickTick **CSV** et les sauvegardes **ZIP** contenant l’exportation CSV
- Crée des zones Mindwtr à partir des dossiers TickTick
- Crée des projets Mindwtr à partir des listes TickTick
- Préserve les états, dates, priorités, étiquettes, notes et récurrences de tâches pris en charge
- Convertit les données de listes de contrôle/sous-tâches prises en charge en éléments de liste de contrôle Mindwtr

Consultez [Importation depuis TickTick](/fr/import/ticktick) pour obtenir les détails et les correspondances prises en charge.

### Importation CSV / ZIP de Todoist

Mindwtr peut importer des exportations Todoist depuis **Réglages → Données → Importer depuis Todoist**.

- Prend en charge une exportation CSV Todoist unique ou une sauvegarde ZIP contenant plusieurs fichiers CSV de projets
- Crée des projets Mindwtr à partir des projets Todoist
- Préserve les sections Todoist comme sections Mindwtr
- Convertit les sous-tâches Todoist en éléments de liste de contrôle
- Place chaque tâche active importée dans le projet créé comme **Prochaine action**

Les planifications récurrentes de Todoist ne sont pas recréées automatiquement. Mindwtr importe la tâche une seule fois et conserve le texte original de la récurrence dans la description.

Consultez [Importation depuis Todoist](/fr/import/todoist) pour obtenir les détails et les correspondances prises en charge.

### Importation JSON / ZIP de DGT GTD

Mindwtr peut importer des exportations DGT GTD depuis **Réglages → Données → Importer depuis DGT GTD**.

- Prend en charge une exportation JSON DGT GTD ou une archive ZIP contenant le fichier JSON exporté
- Crée des zones Mindwtr à partir des dossiers DGT
- Crée des projets Mindwtr à partir des projets DGT
- Préserve les listes de contrôle DGT sous forme de tâches de liste de contrôle Mindwtr
- Préserve les contextes et les étiquettes DGT sur les tâches importées
- Conserve les règles de répétition prises en charge et avertit lorsqu’un modèle de répétition DGT doit être importé une seule fois en conservant le texte original

Les tâches DGT autonomes restent dans Mindwtr sans être placées de force dans de nouveaux projets, afin que vous puissiez les organiser ultérieurement si nécessaire.

Consultez [Importation depuis DGT GTD](/fr/import/dgt-gtd) pour obtenir les détails et les correspondances prises en charge.

### Importation CSV / JSON / ZIP d’OmniFocus

Mindwtr peut importer des exportations OmniFocus depuis **Réglages → Données → Importer depuis OmniFocus**.

- Prend en charge les exportations **CSV** d’OmniFocus, y compris les fichiers CSV UTF-8 et UTF-16
- Prend en charge les exportations **JSON** d’Omni Automation / Raccourcis et les archives **ZIP**
- Crée des zones Mindwtr à partir des dossiers OmniFocus lorsque les métadonnées sont disponibles
- Crée des projets Mindwtr à partir des projets OmniFocus ou des noms de projets référencés
- Conserve les actions OmniFocus autonomes hors des projets afin que vous puissiez les organiser ultérieurement
- Préserve les notes, étiquettes, dates de report, échéances, états d’achèvement et récurrences OmniFocus pris en charge par le chemin JSON
- Convertit si possible les tâches imbriquées simples en éléments de liste de contrôle et aplatit les hiérarchies plus profondes en préservant le chemin original

Si la fidélité de la récurrence ou de la hiérarchie est importante, préférez le chemin JSON / ZIP d’Omni Automation au CSV. Les dates planifiées et le texte de durée sont conservés dans la description importée lorsque Mindwtr ne dispose pas de champ correspondant directement.

Consultez [Importation depuis OmniFocus](/fr/import/omnifocus) pour obtenir les détails et les correspondances prises en charge.

### Importation CSV depuis Microsoft To Do

Dans Mindwtr pour ordinateur, importez un CSV de tâches exporté à partir d’Outlook classique pour Windows. Le guide décrit les étapes d’exportation et les champs pris en charge. [Importer depuis Microsoft To Do](/fr/import/microsoft-to-do)

### Importation depuis Rappels Apple (iOS)

Sur iPhone et iPad, Mindwtr peut importer les rappels Apple non terminés. À partir de v1.4.0, ouvrez **Réglages → Synchronisation → Rappels Apple**. Dans les versions antérieures, ouvrez **Réglages → Données → Importer depuis Rappels Apple**.

- Choisissez la liste Rappels Apple à utiliser comme source de capture
- Ajoute les nouveaux rappels non terminés à la **Boîte de réception** de Mindwtr
- Préserve les titres et notes des rappels comme titres et descriptions des tâches
- Ignore les rappels terminés, sans titre et déjà importés
- Peut facultativement supprimer les rappels importés de Rappels Apple après leur ajout à la Boîte de réception de Mindwtr
- **Importer automatiquement** : une fois une liste choisie, cet interrupteur lance la même importation à chaque ouverture de Mindwtr ou retour au premier plan, si bien que les rappels capturés en déplacement arrivent dans la Boîte de réception sans appui manuel. iOS n'autorise pas les apps à lire Rappels en arrière-plan ; la vérification n'a donc lieu que lorsque l'app est ouverte. Un court message s'affiche lorsqu'un élément a été importé.

L’importation depuis Rappels Apple est une procédure d’importation à sens unique, et non un backend de synchronisation.

### Stratégie de sauvegarde

- Exportations régulières vers le dossier de synchronisation
- Sauvegarde du dossier de configuration local
- Le fichier de synchronisation sert de sauvegarde
- Des instantanés de récupération sont enregistrés automatiquement avant les opérations de restauration/importation

---

## Dépannage

### La synchronisation ne fonctionne pas

1. **Vérifiez le chemin du dossier de synchronisation**
   - Assurez-vous que le chemin existe et qu’il est accessible
   - Vérifiez les autorisations

2. **Vérifiez le service de synchronisation**
   - Dropbox/Google Drive est-il en cours d’exécution ?
   - Le fichier est-il synchronisé entre les appareils ?

3. **Erreurs de fichier temporaire**
   - Si un service de synchronisation est en train d’écrire (par exemple Syncthing), le JSON peut être temporairement invalide.
   - Patientez un instant, puis relancez la synchronisation.

4. **Synchronisation manuelle**
   - Cliquez sur Synchroniser maintenant (ordinateur) ou Synchroniser (mobile)
   - Recherchez d’éventuels messages d’erreur

### Conflits de données

Si vous voyez des données inattendues :
1. Exportez une sauvegarde des données actuelles
2. Recherchez le fichier le plus récent dans le dossier de synchronisation
3. Examinez et fusionnez manuellement les données si nécessaire

### Fichier de synchronisation mobile introuvable

1. Assurez-vous que le fichier existe dans votre dossier cloud
2. Sélectionnez de nouveau le fichier dans Réglages → Synchronisation
3. Vérifiez les autorisations du fichier

### Réinitialiser la synchronisation

Suivez ces étapes lorsqu’un dossier de synchronisation endommagé ne peut pas être réparé autrement. Elles concernent un dossier sans chiffrement de la synchronisation. Chaque appareil conserve sa propre bibliothèque complète, il n’y a donc rien à importer.

1. Si la synchronisation fonctionne encore, synchronisez chaque appareil une fois.
2. Sur chaque appareil, utilisez **Exporter une sauvegarde** et conservez le fichier en dehors du dossier de synchronisation.
3. Fermez Mindwtr sur tous les appareils.
4. Déplacez `data.json` et `data.json.bak` du dossier de synchronisation vers un endroit sûr. Laissez le dossier `attachments` à sa place, car une sauvegarde ne contient pas les fichiers joints.
5. Ouvrez Mindwtr sur l’appareil dont les données sont les plus complètes et synchronisez. Une fois l’opération terminée, faites de même sur les autres appareils, un par un. Chaque appareil ajoute ce qu’il est seul à avoir.

N’utilisez pas **Restaurer une sauvegarde** pour cela. Cette action remplace les données de l’appareil, et la synchronisation suivante peut supprimer des tâches plus récentes sur vos autres appareils.

---

## Format des données

Structure du fichier `data.json` :

```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "Task title",
      "status": "next",
      "contexts": ["@home"],
      "tags": ["#focused"],
      "dueDate": "2025-01-15T09:00:00Z",
      "recurrence": {
        "rule": "weekly",
        "strategy": "strict",
        "byDay": ["MO", "WE"]
      },
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z",
      "deletedAt": null
    }
  ],
  "projects": [
    {
      "id": "uuid",
      "title": "Project name",
      "status": "active",
      "color": "#3B82F6",
      "areaId": "area-uuid",
      "tagIds": ["#client", "#feature"],
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "sections": [
    {
      "id": "uuid",
      "projectId": "project-uuid",
      "title": "Section title",
      "order": 1,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "areas": [
    {
      "id": "uuid",
      "name": "Research",
      "color": "#3B82F6",
      "icon": "🔬",
      "order": 0,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "people": [
    {
      "id": "uuid",
      "name": "Alex",
      "note": "Design lead",
      "referenceLink": "https://example.com/alex",
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "settings": {
    "theme": "dark",
    "language": "en"
  }
}
```

---

## Confidentialité

- Toutes les données sont stockées localement sur votre appareil
- La synchronisation s’effectue par l’intermédiaire de votre propre service cloud
- Les données des tâches, des projets, les notes, les pièces jointes et le contenu synchronisé ne sont pas envoyés aux serveurs de Mindwtr
- Les versions configurées avec l’analyse des signaux de fonctionnement peuvent envoyer un petit événement sur l’état de l’application ; il ne contient aucune tâche, aucun projet, aucune note, aucun fichier, aucune invite d’IA ni aucun contenu de compte. Consultez la [Politique de confidentialité](https://mindwtr.app/privacy).
- Vous contrôlez entièrement vos données

## Sécurité et chiffrement

### Chiffrement de la synchronisation

La synchronisation de fichiers, WebDAV et Dropbox peuvent être protégés par une phrase secrète de votre choix. Tout ce que Mindwtr écrit dans la destination de synchronisation — le fichier de données, ses sauvegardes et instantanés de récupération ainsi que les pièces jointes — est chiffré sur votre appareil avant d'être écrit ou envoyé, avec AES-256-GCM et une clé dérivée de votre phrase secrète par Argon2id. Les fichiers chiffrés portent la marque `.enc` dans leur nom ; les pièces jointes gardent leur nom et contiennent des octets chiffrés. La fusion et ce que chaque appareil affiche dans l'application restent inchangés.

Activez-le dans **Réglages → Synchronisation → Chiffrement**, une section qui apparaît tant que l'un de ces trois backends est sélectionné. C'est au même endroit que l'on change la phrase secrète ou que l'on désactive le chiffrement. Chacune de ces opérations réécrit les données actives de synchronisation et reprend là où elle s'est arrêtée si elle est interrompue. La phrase secrète peut aussi être définie avant la toute première synchronisation — la clé est stockée sur l'appareil, et la première synchronisation envoie alors tout déjà chiffré.

À lire avant de l'activer :

- **WebDAV a besoin d'un serveur qui applique les écritures conditionnelles.** Avant l'activation, Mindwtr vérifie que le serveur renvoie des ETags forts et refuse une création ou un remplacement dont la précondition échoue. Les serveurs qui acceptent malgré tout ces écritures ne peuvent pas héberger la synchronisation chiffrée et l'activation y est refusée ; la synchronisation en clair continue de fonctionner. Connus pour échouer à cette vérification : Fastmail, Koofr, Jianguoyun, dufs. Nextcloud l'applique.
- **Mettez d'abord à jour chaque appareil.** Les versions sans prise en charge du chiffrement ne peuvent pas lire une destination de synchronisation chiffrée. Leurs données locales restent intactes et fusionnent normalement une fois l'appareil mis à jour et déverrouillé.
- **La phrase secrète est irrécupérable.** Notez-la ou conservez-la dans un gestionnaire de mots de passe. Si elle est perdue, les copies synchronisées ne pourront plus jamais être lues ; les données déjà présentes sur vos appareils restent lisibles.
- **Les versions antérieures conservées par le fournisseur restent en l'état.** L'historique de versions que Dropbox, votre serveur WebDAV ou votre outil de synchronisation de fichiers a conservé d'avant le chiffrement reste lisible avec l'ancienne clé ou en clair.
- **Le fournisseur voit toujours la forme du dossier** : le nombre de fichiers, leur taille approximative et leur date de modification.

Un appareil qui n'a pas la phrase secrète met la synchronisation automatique en pause et la demande une fois ; si vous refusez, la synchronisation reste en pause jusqu'à ce que vous la saisissiez. Une phrase secrète erronée entraîne simplement une nouvelle demande et ne modifie jamais les fichiers stockés, et les fichiers illisibles ne sont jamais réparés ni supprimés.

**Mettre à niveau une bibliothèque chiffrée existante (v1.3.9).** Mettez d’abord Mindwtr à jour sur tous les appareils. Dans **Réglages → Synchronisation → Chiffrement**, choisissez **Mettre à niveau le chiffrement** sur un appareil disposant d’une copie locale complète et enregistrée, puis saisissez la phrase secrète actuelle. Les anciennes versions ne peuvent pas lire les fichiers mis à niveau. Sauvegardez séparément votre bibliothèque locale et ses pièces jointes avant de continuer.

Une mise à niveau de format interrompue peut reprendre, mais une ancienne opération interrompue d’activation du chiffrement ou de changement de phrase secrète peut nécessiter une récupération assistée. Conservez toutes les copies locales et les fichiers distants ; ne les supprimez pas pour forcer la mise à niveau.

La mise à niveau s’arrête si les copies locale et synchronisée diffèrent, si une pièce jointe ne peut pas être vérifiée ou si le stockage local principal est illisible. Comparez vos copies de confiance et résolvez les différences avant de réessayer ; ne supprimez pas la bibliothèque distante pour contourner la vérification. Une opération interrompue peut être relancée. Les nouveaux appareils sans copie locale vérifiée doivent attendre qu’un autre appareil termine la mise à niveau avant de déverrouiller.

**Dans la 1.4.0, ne choisissez pas « Mettre à niveau avec cette bibliothèque locale » pour contourner une mise à niveau bloquée.** Cette option peut retirer de l’emplacement de synchronisation des pièces jointes que seule la bibliothèque d’un autre appareil utilise. Terminez la mise à niveau sur l’appareil qui l’a commencée ou sur un autre appareil, ou attendez la 1.4.1, qui termine une mise à niveau interrompue dès qu’un autre appareil l’a achevée et conserve ces pièces jointes.

Des archives historiques de récupération chiffrées et un inventaire sont conservés et nécessitent de l’espace supplémentaire. **Conservez la phrase secrète utilisée lors de la mise à niveau :** changer la phrase secrète active ou désactiver le chiffrement ne réécrit pas ces archives. Conservez les archives et l’inventaire ensemble ; ne les traitez pas comme des pièces jointes inutilisées.

Le chiffrement de la synchronisation ne couvre ni le Mindwtr Cloud auto-hébergé, ni iCloud/CloudKit, ni la base de données locale de l'application sur chaque appareil.

Si vous gérez votre propre serveur et ne voulez pas qu'il puisse lire vos tâches, le choix se fait entre le Mindwtr Cloud auto-hébergé et un serveur WebDAV avec chiffrement de la synchronisation. Le Mindwtr Cloud lit les données des tâches pour fusionner, capturer, publier le flux de calendrier et servir MCP ; le WebDAV chiffré laisse le serveur aveugle et renonce à ces extras.

| | Mindwtr Cloud auto-hébergé | WebDAV avec chiffrement de la synchronisation |
| --- | :---: | :---: |
| Synchronisation entre appareils | Oui | Oui |
| Pièces jointes | Oui | Oui |
| Le serveur ne peut pas lire les tâches | Non | Oui |
| Point de capture | Oui | Non |
| Flux de calendrier depuis le serveur | Oui | Non |
| MCP depuis le serveur | Oui | Non |


### Protection du stockage

Là où le chiffrement de la synchronisation ne s'applique pas, la protection au repos vient de l'appareil, du serveur ou du fournisseur qui détient les données :

- **Sur l'appareil** : les données sont stockées dans SQLite, dans l'espace privé de l'application. Utilisez le chiffrement du système d'exploitation — FileVault (macOS), BitLocker (Windows), LUKS (Linux) ou le chiffrement standard d'iOS et d'Android — pour protéger la copie locale.
- **iCloud (CloudKit)** : les enregistrements synchronisés sont chiffrés en transit et sur les serveurs d'Apple, mais avec des clés gérées par Apple. Mindwtr n'utilise pas les API de champs chiffrés de CloudKit ; les champs des tâches ne sont donc pas chiffrés de bout en bout, même avec la Protection avancée des données.
- **Dropbox et WebDAV sans chiffrement de la synchronisation** : les transferts utilisent TLS et les fournisseurs chiffrent généralement leur stockage, mais le fournisseur détient les clés et peut techniquement lire le document de synchronisation.
- **Cloud auto-hébergé** : la confidentialité dépend de l'administration du serveur. Un VPN protège l'accès et le trafic ; c'est le chiffrement du disque du serveur (par exemple LUKS) qui protège la copie stockée.

Pour un backend que le chiffrement de la synchronisation ne couvre pas, ou tant que certains appareils utilisent encore une version antérieure, faites pointer la synchronisation de dossier vers un dossier chiffré par un autre outil — un système de fichiers chiffré ou un montage gocryptfs/Cryptomator — ou combinez-la avec le mode appareils non fiables de Syncthing pour que les relais ne détiennent que du texte chiffré (fonction bêta de Syncthing ; les appareils de confiance conservent des copies lisibles).

---

## Voir aussi

- [Guide d’utilisation sur ordinateur](/fr/use/desktop)
- [Guide d’utilisation sur mobile](/fr/use/mobile)
- [Bien démarrer](/fr/start/getting-started)
- [Pièces jointes](/fr/use/attachments)
