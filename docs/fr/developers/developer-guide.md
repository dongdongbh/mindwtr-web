# Guide du développeur

Ce guide couvre la configuration de l'environnement de développement et les directives de contribution à Mindwtr.

---

## Philosophie du produit

Mindwtr est conçu pour être **simple par défaut, puissant quand vous en avez besoin et indulgent quand la vie devient chaotique**. Nous cherchons à réduire la charge cognitive, à éliminer le superflu et à préserver la concentration des utilisateurs. Chaque contribution est évaluée à l'aune de ces principes :

- **Divulgation progressive** : les options avancées restent masquées jusqu'à ce qu'elles deviennent utiles.
- **Moins par défaut** : moins de champs, moins de réglages, moins de distractions.
- **Éviter l'accumulation de fonctionnalités** : nous privilégions la clarté plutôt que l'encombrement.
- **L'automatique l'emporte sur le manuel** : si le bon résultat peut être déduit ou prédit — à partir de la plateforme, du canal d'installation, des données existantes ou du contexte — l'application doit simplement s'en charger. Cela s'applique partout, pas seulement aux paramètres : aucun réglage à configurer, aucune invite demandant ce que l'application peut déterminer elle-même, aucune pression ou étape manuelle supplémentaire dans un flux de travail, aucune interface que l'utilisateur doit manipuler pour obtenir le résultat évident. Chaque étape manuelle transfère la charge cognitive de notre côté (une fois) vers chaque utilisateur (pour toujours). Le vérificateur de mises à jour sert de modèle : au lieu d'un bouton « désactiver la recherche de mises à jour », l'application détecte son mode d'installation et adopte le comportement approprié à chaque canal — les installations effectuées par un gestionnaire de paquets restent silencieuses d'elles-mêmes, sans qu'aucun paramètre ne soit fourni. Lorsque le comportement approprié ne peut réellement pas être déduit et que la demande est avérée, placez la fonctionnalité derrière un commutateur ou un affordance existants avant d'en créer un nouveau.
- **Indulgent quand la vie devient chaotique** : ne culpabilisez jamais l’utilisateur pour une capacité qu’il n’avait pas. Revenir après une absence doit être facile, les gros retards se traitent en séances délimitées, les éléments restés en plan invitent à les reconsidérer, et il n’y a ni séries ni scores de productivité.

_Ne me montrez pas un cockpit quand je veux simplement faire du vélo._

Consultez les [Principes d'ingénierie](/fr/developers/engineering-principles) pour connaître les garde-fous relatifs à la sécurité des données et à la synchronisation qui sous-tendent ces principes.

---

## Démarrage rapide

```bash
# Cloner le dépôt
git clone https://github.com/dongdongbh/Mindwtr.git
cd Mindwtr

# Installer les dépendances
bun install

# Exécuter l'application de bureau (mode développement)
bun desktop:dev

# Construire et vérifier l'application native iOS (macOS avec Xcode)
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh

# Construire l'APK de débogage Android natif
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

---

## Prérequis

### Toutes les plateformes

- [Bun](https://bun.sh/) — Gestionnaire de paquets et environnement d'exécution. Utilisez la version fixée dans `.bun-version` (actuellement 1.4.4) ou plus récente
- [Node.js](https://nodejs.org/) — Environnement d'exécution JavaScript (pour certains outils). Version 20 ou plus récente ; `apps/mcp-server` est publié sur npm et déclare ce minimum
- [Git](https://git-scm.com/) — Gestion de versions

### Développement pour ordinateur

- [Rust](https://rustup.rs/) — Requis pour Tauri

**Linux (Arch) :**
```bash
sudo pacman -S rust webkit2gtk-4.1 base-devel cmake alsa-lib libayatana-appindicator
```

**Linux (Debian/Ubuntu) :**
```bash
sudo apt install libwebkit2gtk-4.1-dev build-essential libssl-dev libgtk-3-dev \
  cmake perl libasound2-dev libayatana-appindicator3-dev
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

Pour les environnements de construction minimaux (conteneurs, Nix), l’ensemble complet des dépendances natives au-delà de la pile WebKitGTK/GTK3 est le suivant : `cmake` ainsi qu’une chaîne d’outils C/C++ prenant en charge `bindgen` (transcription Whisper locale), `perl` (la construction d’OpenSSL), les en-têtes ALSA (audio) et `libayatana-appindicator` (icône de la barre d’état système).

Un flake Nix maintenu par la communauté, qui empaquette l'application de bureau, le serveur de synchronisation et l'application web, est disponible sur [TheRealGramdalf/mindwtr-flake](https://github.com/TheRealGramdalf/mindwtr-flake). Il est maintenu en dehors de ce dépôt et ne fait pas partie du processus de publication officiel.

**macOS :**
```bash
xcode-select --install
brew install rust
```

**Windows :**
Installez [Rust](https://rustup.rs/), les [outils de génération Visual Studio 2022](https://visualstudio.microsoft.com/visual-cpp-build-tools/) avec l'ensemble d'outils C++ **MSVC v143**, [CMake](https://cmake.org/) et [LLVM](https://releases.llvm.org/) (`libclang` est requis par `bindgen` pour `whisper-rs`). Épinglez MSVC v143 au lieu de l'ensemble d'outils C++ de Visual Studio 2026, qui échoue actuellement lors de l'édition des liens de `whisper-rs` (`LNK1120` symboles C-runtime non résolus). Windows 10 et 11 incluent normalement WebView2.

### Développement mobile

**iOS (`apps/ios-native`) :**
- macOS avec Xcode installé
- Python 3 (prépare le paquet Whisper local depuis `node_modules/whisper.rn`)
- Aucune étape Expo prebuild ni CocoaPods n'est requise

**Android (`apps/android-native`) :**
- Android Studio ou les outils en ligne de commande du SDK Android et un JDK
- Android NDK `27.1.12297006` (`ndk;27.1.12297006`) et CMake `3.22.1` (`cmake;3.22.1`) pour compiler le verrou C++ partagé de synchronisation de fichiers dans `apps/mobile/modules/sync-file-lock/android/src/main/cpp`

---

## Structure du projet

```
Mindwtr/
├── apps/
│   ├── ios-native/        # Application iOS native (Swift + SwiftUI)
│   │   ├── MindwtrNative.xcodeproj
│   │   ├── Resources/     # Fichiers générés core-host.js et label-keys.json
│   │   └── scripts/       # build-bundle.mjs, validate.sh
│   │
│   ├── android-native/    # Application Android native (Kotlin + Jetpack Compose)
│   │   ├── android/       # Projet Gradle (:app, :widget)
│   │   ├── bundle/        # Point d'entrée de l'hôte QuickJS et ponts
│   │   └── scripts/       # build-bundle.mjs et contrôles sur appareil
│   │
│   ├── desktop/           # Tauri v2 + React + Vite
│   │   ├── src/           # Sources React
│   │   │   ├── components/
│   │   │   ├── contexts/
│   │   │   ├── lib/
│   │   │   └── App.tsx
│   │   ├── src-tauri/     # Moteur Rust
│   │   └── package.json
│   │
│   ├── cloud/             # Serveur de synchronisation (Bun)
│   ├── mcp-server/        # Serveur MCP pour les outils d'IA
│   └── mobile/            # Application React Native héritée (1.3.x, figée) et modules partagés
│
├── packages/
│   └── core/              # Logique métier partagée
│       └── src/
│           ├── store.ts   # Store Zustand
│           ├── types.ts   # Types TypeScript
│           ├── i18n/      # Chargeur de traductions et locales
│           └── ...
│
├── scripts/               # Scripts utilitaires (CLI, API, publication)
├── docs/                  # Documentation interne au dépôt : ADR, notes de version, documentation de contribution
├── wiki/                  # Page d'accueil du wiki GitHub retiré (renvoie vers le site de documentation)
├── .github/               # Flux de travail CI/CD
└── package.json           # Racine du monorepo
```

L’[arborescence `mindwtr-web/docs`](https://github.com/dongdongbh/mindwtr-web/tree/main/docs) est la source canonique de la documentation publique destinée aux utilisateurs et aux développeurs et publie sur https://docs.mindwtr.app/. Le répertoire `docs/` du dépôt de l’application contient des artefacts d’ingénierie et de publication tels que les ADR, les guides de contribution et de processus, et les notes de version.

---

## Scripts disponibles

### Niveau racine (`package.json`)

| Commande | Description |
| --- | --- |
| `bun install` | Installer toutes les dépendances des espaces de travail |
| `bun desktop:dev` | Exécuter l'application de bureau en mode développement |
| `bun desktop:build` | Construire l'application de bureau pour la production |
| `bun desktop:web` | Exécuter le serveur de développement de l'application web (PWA) |
| `bun desktop:web:build` | Construire l'application web (PWA) |
| `bun run test` | Exécuter les tests unitaires des espaces de travail |
| `bun run test:native-bundle` | Exécuter les tests du bundle du noyau partagé pour les hôtes mobiles natifs |
| `bun run typecheck` | Vérifier les types de tous les espaces de travail et des contrats d'hôte natifs |
| `bun run typecheck:native-host` | Vérifier les types TypeScript de l'hôte mobile natif (`tsconfig.host.json`) |
| `bun run lint:all` | Analyser avec le linter les paquets core, cloud, desktop, mobile et MCP |
| `bun run native:test` | Exécuter les tests Rust de l'application de bureau Tauri |
| `bun run verify` | Exécuter la vérification des types, le linter, les tests, les tests Rust, la gouvernance et les contrôles de schéma |
| `bun mindwtr:cli` | Exécuter l'outil CLI |
| `bun mindwtr:api` | Exécuter le serveur d'API local |
| `bun mindwtr:mcp` | Exécuter le serveur MCP |

### iOS natif (`apps/ios-native`)

Exécutez ces commandes depuis la racine du dépôt sur un Mac avec Xcode installé :

| Commande | Description |
| --- | --- |
| `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn` | Copier et vérifier le paquet fournisseur Whisper local verrouillé |
| `bun apps/ios-native/scripts/build-bundle.mjs` | Construire le bundle d'hôte JavaScriptCore (`Resources/core-host.js`) |
| `bash apps/ios-native/scripts/validate.sh` | Construire le bundle du noyau, exécuter les tests Swift JavaScriptCore/SQLite et compiler l'application pour le simulateur |

### Android natif (`apps/android-native`)

| Commande | Description |
| --- | --- |
| `node apps/android-native/scripts/build-bundle.mjs` | Construire le bundle d'hôte QuickJS (`core-host.js`) depuis la racine du dépôt |
| `./gradlew :app:assembleDebug` | Construire l'APK de débogage (à exécuter dans `apps/android-native/android`) |
| `./gradlew :app:testDebugUnitTest` | Exécuter les tests unitaires JVM Android (à exécuter dans `apps/android-native/android`) |
| `./gradlew :app:checkVariantIdentity` | Vérifier le manifeste fusionné, les raccourcis et l'identité de stockage (à exécuter dans `apps/android-native/android`) |

### Bureau (`apps/desktop`)

| Commande    | Description                              |
| ----------- | ---------------------------------------- |
| `bun dev`   | Mode développement avec rechargement à chaud |
| `bun run build` | Construire pour la production            |
| `bun run test` | Exécuter les tests                       |

### Cloud (`apps/cloud`)

| Commande  | Description                         |
| --------- | ----------------------------------- |
| `bun dev` | Exécuter le serveur de synchronisation |

### Noyau (`packages/core`)

| Commande    | Description               |
| ----------- | ------------------------- |
| `bun run test` | Exécuter les tests unitaires |
| `bun run build` | Construire le paquet      |

### Application React Native héritée (1.3.x, figée)

`apps/mobile` (ainsi que les scripts racine `mobile:*` dans `package.json`) correspond à l'application React Native et Expo héritée. Elle est figée en version `1.3.x` (dernière publication `1.3.9`), ne publie jamais de version `1.4.x` et ne reçoit plus de nouvelles fonctionnalités. Toutes les nouvelles modifications mobiles sont effectuées dans `apps/ios-native` et `apps/android-native`. `apps/mobile` reste dans le dépôt pour le moment car les applications natives compilent encore des modules partagés depuis `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) ainsi que les sources des widgets iOS et de l'application Watch situées sous `apps/mobile` (`widgets-ios`, `targets/watch`). Les recettes de build F-Droid et IzzyOnDroid pointent aussi encore vers ce dossier en attendant leur passage au natif, et les jeux de données des tests de parité en ont été extraits. Il sera supprimé une fois les applications mobiles natives déployées intégralement depuis au moins 30 jours et après la publication de deux versions correctives natives.

---

## Pile technologique

| Couche           | Bureau               | iOS (`apps/ios-native`)            | Android (`apps/android-native`)    | Cloud              |
| ---------------- | -------------------- | ---------------------------------- | ---------------------------------- | ------------------ |
| **Interface**    | React + Vite + Tailwind CSS | SwiftUI                     | Jetpack Compose                    | S/O                |
| **Exécution du noyau** | WebView JS (`@mindwtr/core`) | JavaScriptCore (`core-host.js`) | QuickJS (`core-host.js`) | Bun (HTTP natif)   |
| **État**         | Zustand (partagé)    | Noyau partagé via contrat d'hôte   | Noyau partagé via contrat d'hôte   | S/O                |
| **Plateforme**   | Tauri v2 (Rust)      | iOS / iPadOS / watchOS             | SDK + NDK Android                  | Bun                |
| **Langage**      | TypeScript + Rust    | Swift + TypeScript                 | Kotlin + TypeScript                | TypeScript         |

---

## Décisions d'architecture

Nous consignons les décisions techniques importantes sous forme d'ADR dans `docs/adr/`. Voir :
- `docs/adr/README.md`

ADR de synchronisation actuels à connaître avant de modifier le comportement de fusion ou de transport :
- L'ADR 0003 définit des métadonnées de synchronisation tenant compte des révisions (`rev`, `revBy`) et une fusion déterministe tenant compte des pierres tombales.
- L'ADR 0007 définit la règle appliquée selon laquelle les données actives l'emportent lors des conflits ambigus entre suppression et données actives.
- L'ADR 0008 indique que Mindwtr reste intentionnellement fondé sur une synchronisation par instantanés pour le moment, plutôt que d'ajouter un journal de deltas.
- L'ADR 0029 définit comment les applications natives iOS et Android embarquent le noyau TypeScript partagé dans JavaScriptCore et QuickJS derrière un contrat d'hôte versionné.

Les contributeurs doivent considérer le transport par instantanés comme un choix de produit délibéré, et non comme une infrastructure manquante. Ne réexaminez l'ADR 0008 que si les fichiers d'instantané dépassent régulièrement 5 Mo, si les allers-retours de synchronisation prennent plus de 5 secondes sur des réseaux ordinaires, ou si Mindwtr nécessite une diffusion multiappareil en temps réel.

---

## Flux de développement

### Apporter des modifications

1. Créez une branche de fonctionnalité
2. Apportez les modifications dans le paquet concerné
3. Exécutez les tests : `bun run test` et `bun run test:native-bundle`
4. Testez sur ordinateur : `bun desktop:dev`
5. Testez sur mobile natif : `bash apps/ios-native/scripts/validate.sh` (macOS) ou `./gradlew :app:testDebugUnitTest` dans `apps/android-native/android`
6. Validez avec un message descriptif
7. Ouvrez une pull request

Lors de l'ajout d'un nouveau type d'entité de premier niveau, mettez à jour toute la surface de persistance et de synchronisation dans la même modification : types et normalisation d'`AppData` dans le noyau, tests d'aller-retour du schéma/stockage SQLite de bureau, contrat d'hôte mobile natif et tests SQLite/restauration de sauvegarde, validation/normalisation cloud, outils MCP s'ils sont exposés, ainsi que la source de la documentation de l'API du noyau à l'adresse https://github.com/dongdongbh/mindwtr-web/tree/main/docs.

### Style du code

- TypeScript pour les paquets du noyau partagé, de l'interface de bureau, du cloud et du serveur MCP
- Swift et SwiftUI pour `apps/ios-native` ; Kotlin et Jetpack Compose pour `apps/android-native`
- Composants React fonctionnels sur bureau et web
- Exportations nommées privilégiées en TypeScript
- Commentaires JSDoc pour les API publiques

### Tests

```bash
# Exécuter les tests des espaces de travail et du bundle du noyau natif
bun run test
bun run test:native-bundle

# Exécuter les tests de bureau
cd apps/desktop && bun run test

# Exécuter les tests du noyau
cd packages/core && bun run test

# Exécuter les tests unitaires JVM Android natifs
cd apps/android-native/android && ./gradlew :app:testDebugUnitTest

# Exécuter les tests JavaScriptCore/SQLite iOS natifs et la compilation simulateur (macOS)
bash apps/ios-native/scripts/validate.sh
```

---

## Construction pour la production

### Bureau

```bash
cd apps/desktop
bun run build
# Sortie : src-tauri/target/release/
```

### Bureau (Windows)

Sous Windows, désactivez le patch automatique `query-string` de Bun avant d'installer les dépendances (le script postinstall mobile applique le même patch) :

```powershell
node scripts/ci/prepare-windows-bun-install.js
bun install --frozen-lockfile --backend copyfile
```

`prepare-windows-bun-install.js` modifie localement `package.json` et `bun.lock`. Annulez ces deux modifications avant de créer un commit.

Construisez l'exécutable Windows depuis `apps/desktop` :

```powershell
cd apps/desktop
bunx tauri build --no-bundle
```

Cela génère `apps/desktop/src-tauri/target/release/mindwtr.exe`. Exécutez `bun run build` à la place pour construire aussi l'installateur NSIS, ou `bun desktop:dev` depuis la racine du dépôt pour un build de développement.

Les builds locaux s'exécutent sans paquetage et stockent les données sous `%APPDATA%\mindwtr\`, et non dans le dossier redirigé `LocalCache\Roaming` du Microsoft Store. Pour tester localement le comportement du Microsoft Store (MSIX), empaquetez `apps/desktop/src-tauri/target/release` avec `scripts/ci/build-msstore-package.ps1` (nécessite `makeappx.exe` du SDK Windows), signez le fichier `.msix` avec un certificat auto-signé local dont le sujet correspond à `-Publisher`, puis installez-le par chargement latéral. Comme l'éditeur diffère, Windows l'installe à côté de l'application du Store avec son propre dossier de données.

### Bureau (build de diagnostic)

Les builds de publication désactivent les outils de développement par défaut. Pour activer les diagnostics/outils de développement, construisez avec la
fonctionnalité `diagnostics` et choisissez de l'activer à l'exécution :

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Builds de développement mobile natifs

Depuis la version `1.4.0`, les clients mobiles sont des applications natives situées dans `apps/ios-native` et `apps/android-native`. Les builds de publication conservent l'identité d'application `tech.dongdongbh.mindwtr` afin que les mises à jour depuis `1.3.x` préservent les données et paramètres locaux. Les builds de développement locaux utilisent des identités isolées et des bases de données distinctes afin de ne jamais écraser une version installée depuis une boutique. La version `1.4.0` est actuellement en versions candidates (TestFlight sur iOS ; pistes de test Google Play et APK de préversion GitHub sur Android).

**iOS (`apps/ios-native`, macOS avec Xcode) :**

```bash
bun install
python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn
bash apps/ios-native/scripts/validate.sh
```

`validate.sh` construit `Resources/core-host.js` et `Resources/label-keys.json`, exécute les tests JavaScriptCore et SQLite du paquet Swift et compile `apps/ios-native/MindwtrNative.xcodeproj` pour le simulateur. Les artefacts de build restent sous `apps/ios-native/.build/`. Les builds et tests iOS natifs s'exécutent sur des machines macOS, et non sur les runners CI Linux.

**Android (`apps/android-native`) :**

```bash
bun install --frozen-lockfile
node apps/android-native/scripts/build-bundle.mjs
cd apps/android-native/android
./gradlew :app:assembleDebug
```

Ces commandes génèrent `core-host.js` à partir de `packages/core` et écrivent l'APK de débogage sous `apps/android-native/android/app/build/outputs/apk/play/debug/app-play-debug.apk` (ou `apk/foss/debug/app-foss-debug.apk` pour la variante FOSS), en utilisant le paquet isolé `tech.dongdongbh.mindwtr.nativeclient.dev` et la base de données `mindwtr-native-dev.db`. La CI construit l'application Android native et exécute ses tests JVM ainsi que les tests du bundle du noyau.

Consultez [Installation mobile](/fr/start/mobile-installation) pour connaître les canaux d'installation destinés aux utilisateurs.

---

## Vue d'ensemble de l'architecture

Consultez [Architecture](/fr/developers/architecture) pour une conception technique détaillée.

### Concepts clés

- **Monorepo :** dépôt unique avec des dépendances partagées
- **Noyau partagé :** logique métier dans `@mindwtr/core`
- **Applications de plateforme :** les applications de bureau et mobiles utilisent le noyau partagé
- **Stockage local :** les données sont conservées localement
- **Synchronisation multiple :** synchronisation par fichier, WebDAV ou Cloud

---

## Outil CLI

Interface en ligne de commande pour les scripts et l'automatisation :

```bash
# Ajouter une tâche
bun mindwtr:cli -- add "Call mom @phone #family"

# Lister les tâches actives
bun mindwtr:cli -- list

# Lister avec des filtres
bun mindwtr:cli -- list --status next --query "due:<=7d"

# Lire ou mettre à jour une tâche
bun mindwtr:cli -- get <taskId>
bun mindwtr:cli -- update <taskId> '{"status":"next"}'

# Terminer une tâche
bun mindwtr:cli -- complete <taskId>

# Archiver, supprimer ou restaurer
bun mindwtr:cli -- archive <taskId>
bun mindwtr:cli -- delete <taskId>
bun mindwtr:cli -- restore <taskId>

# Rechercher
bun mindwtr:cli -- search "@work"

# Lister les projets
bun mindwtr:cli -- projects
```

**Options :**
- `--data <path>` — Remplacer l'emplacement de data.json
- `--db <path>` — Remplacer l'emplacement de mindwtr.db
- `MINDWTR_DATA` — Variable d'environnement pour le chemin des données
- `MINDWTR_DB_PATH` — Variable d'environnement pour le chemin de la base de données

Sur les chemins compatibles avec la version de bureau, la CLI maintient `mindwtr.db` et `data.json` alignés afin que les modifications restent visibles avant et après le démarrage de l'application.

---

## API REST locale

Exécutez un serveur d'API local pour les scripts et les intégrations :

```bash
# Démarrer le serveur d'API (MINDWTR_API_TOKEN est obligatoire)
MINDWTR_API_TOKEN=replace-with-a-strong-local-token bun mindwtr:api -- --port 4317

# Sans authentification - non sécurisé, tests de compatibilité isolés uniquement
bun mindwtr:api -- --port 4317 --dangerously-disable-auth
```

L'API locale utilise le même contrat de stockage que la CLI, en maintenant `mindwtr.db` et `data.json` synchronisés sur les chemins compatibles avec la version de bureau.

Sans l'un ou l'autre, l'utilitaire s'arrête au démarrage. Définissez `MINDWTR_API_CORS_ORIGIN` sur une seule origine http(s) exacte si une page de navigateur doit l'appeler ; aucun en-tête CORS n'est envoyé sans cette variable.

### Points de terminaison

| Méthode  | Point de terminaison     | Description                    |
| -------- | ------------------------ | ------------------------------ |
| `GET`    | `/health`                | Vérification d'état            |
| `GET`    | `/tasks`                 | Lister les tâches              |
| `GET`    | `/tasks?status=next`     | Filtrer par statut             |
| `GET`    | `/tasks?query=@work`     | Rechercher des tâches          |
| `POST`   | `/tasks`                 | Créer une tâche                |
| `PATCH`  | `/tasks/:id`             | Mettre à jour une tâche        |
| `DELETE` | `/tasks/:id`             | Supprimer logiquement une tâche |
| `POST`   | `/tasks/:id/complete`    | Marquer une tâche comme terminée |
| `POST`   | `/tasks/:id/archive`     | Marquer une tâche comme archivée |
| `POST`   | `/tasks/:id/restore`     | Restaurer une tâche supprimée  |
| `GET`    | `/projects`              | Lister les projets             |
| `GET`    | `/search?query=...`      | Rechercher des tâches+projets  |

**Exemple :**
```bash
# Ajouter une tâche via l'API
curl -X POST http://localhost:4317/tasks \
  -H "Authorization: Bearer replace-with-a-strong-local-token" \
  -H "Content-Type: application/json" \
  -d '{"input": "Review PR @work /due:tomorrow"}'

# Terminer une tâche
curl -X POST "http://localhost:4317/tasks/<id>/complete" \
  -H "Authorization: Bearer replace-with-a-strong-local-token"
```

Remplacez le jeton local d’exemple dans la commande de démarrage et les requêtes par le même jeton sécurisé. Remplacez `<id>` par l’identifiant renvoyé lors de la création de la tâche.

---

## Serveur cloud

Moteur de synchronisation cloud auto-hébergé :

```bash
# Depuis la racine du monorepo
MINDWTR_CLOUD_AUTH_TOKENS=replace-with-a-strong-cloud-token bun run --filter mindwtr-cloud dev -- --port 8787
```

Remplacez le jeton Cloud d’exemple par un jeton sécurisé et utilisez ce jeton dans vos clients.

### Points de terminaison

| Méthode | Point de terminaison | Description    |
| ------- | -------------------- | -------------- |
| `GET`   | `/health`            | Vérification d'état |
| `HEAD`  | `/v1/data`           | Obtenir les métadonnées de l'instantané |
| `GET`   | `/v1/data`           | Obtenir les données utilisateur |
| `PUT`   | `/v1/data`           | Fusionner et enregistrer les données utilisateur ; renvoie les statistiques de fusion |
| `GET`, `POST` | `/v1/tasks` | Lister ou créer des tâches |
| `GET`, `PATCH`, `DELETE` | `/v1/tasks/:id` | Lire, mettre à jour ou supprimer logiquement une tâche |
| `POST` | `/v1/tasks/:id/complete` | Marquer une tâche comme terminée |
| `POST` | `/v1/tasks/:id/archive` | Archiver une tâche |
| `GET`, `POST` | `/v1/projects` | Lister ou créer des projets |
| `GET`, `PATCH`, `DELETE` | `/v1/projects/:id` | Lire, mettre à jour ou supprimer logiquement un projet |
| `GET`, `POST` | `/v1/sections` | Lister ou créer des sections |
| `GET`, `PATCH`, `DELETE` | `/v1/sections/:id` | Lire, mettre à jour ou supprimer logiquement une section |
| `GET`, `POST` | `/v1/areas` | Lister ou créer des domaines |
| `GET`, `PATCH`, `DELETE` | `/v1/areas/:id` | Lire, mettre à jour ou supprimer logiquement un domaine |
| `GET` | `/v1/search` | Rechercher des tâches et des projets |
| `GET`, `PUT`, `DELETE` | `/v1/attachments/*` | Télécharger, téléverser ou supprimer des fichiers joints |
| `POST`, `DELETE` | `/v1/attachments/orphans` | Analyser ou supprimer les fichiers joints orphelins |

**Authentification :** `Authorization: Bearer <token>`

Chaque jeton dispose de son propre fichier de données (nom de fichier haché avec SHA-256).

**Environnement :**
- `PORT` — Port du serveur (8787 par défaut)
- `HOST` — Adresse d'écoute (0.0.0.0 par défaut)
- `MINDWTR_CLOUD_DATA_DIR` — Répertoire des données
- `MINDWTR_CLOUD_AUTH_TOKENS` — Liste d'autorisation de jetons porteurs, séparés par des virgules
- `MINDWTR_CLOUD_CORS_ORIGIN` — Origine de navigateur autorisée ; sans elle, le démarrage en production échoue

[Déploiement cloud](/fr/data-sync/cloud-deployment) répertorie toutes les variables d'environnement du cloud avec leurs valeurs par défaut.

---

## Application web (PWA)

Exécutez l'interface de bureau dans un navigateur avec la prise en charge des PWA :

```bash
# Développement
bun desktop:web

# Build de production
bun desktop:web:build
```

Utilise localStorage pour le stockage des données et inclut une prise en charge hors ligne via un service worker.

---

## Voir aussi

- [Architecture](/fr/developers/architecture)
- [API du noyau](/fr/developers/core-api)
- [Contribuer (guide du dépôt)](https://github.com/dongdongbh/Mindwtr/blob/main/docs/CONTRIBUTING.md)
