# Serveur d’API locale

Mindwtr comprend un serveur d’API REST locale facultatif pour les scripts et les intégrations. Sur ordinateur, il s’exécute dans le binaire de l’application et utilise les mêmes chemins de stockage local que celle-ci. Le dépôt comprend également un utilitaire Bun pour le développement et les scripts avancés.

---

## Activation sur ordinateur

Les versions de bureau peuvent démarrer l’API REST locale sans exécuter le code source :

- Ouvrez **Réglages -> Avancé**.
- Activez **Serveur d’API locale**.
- Conservez le port par défaut `3456` ou choisissez un autre port localhost.
- Copiez le jeton porteur généré depuis la même carte de réglages.

L’application se lie uniquement à `127.0.0.1` et exige `Authorization: Bearer <token>` pour chaque requête. Les binaires mobiles n’exposent pas d’API REST locale.

### Utilitaire de développement

L’utilitaire du dépôt reste disponible lorsque vous souhaitez exécuter l’API en dehors de l’application de bureau ou lui indiquer des fichiers précis.

---

## Démarrage rapide

Depuis l’application de bureau :

```text
Settings -> Advanced -> Enable local API server
```

URL par défaut :

```text
http://127.0.0.1:3456
```

Depuis la racine du dépôt avec Bun :

```bash
bun install
MINDWTR_API_TOKEN=replace-with-a-strong-token bun run mindwtr:api -- --port 4317 --host 127.0.0.1
```

### Options

| Option          | Valeur par défaut       | Description                            |
| --------------- | ----------------------- | -------------------------------------- |
| `--port <n>`    | `4317`                  | Port du serveur                        |
| `--host <host>` | `127.0.0.1`             | Adresse d’écoute                       |
| `--data <path>` | Valeur de la plateforme | Remplacer l’emplacement de data.json   |
| `--db <path>`   | Valeur de la plateforme | Remplacer l’emplacement de mindwtr.db  |
| `--dangerously-disable-auth` | désactivé | Démarrer sans aucun jeton — non sécurisé, et pas sûr pour un navigateur même en loopback |

### Variables d’environnement

| Variable            | Description                                                        |
| ------------------- | ------------------------------------------------------------------ |
| `MINDWTR_DATA`      | Remplacer l’emplacement de data.json (si `--data` est omis)        |
| `MINDWTR_DB_PATH`   | Remplacer l’emplacement de mindwtr.db (si `--db` est omis)         |
| `MINDWTR_API_TOKEN` | **Obligatoire.** Jeton porteur exigé à chaque requête ; l’utilitaire ne démarre pas sans lui, sauf si vous passez `--dangerously-disable-auth` |
| `MINDWTR_API_CORS_ORIGIN` | Facultatif. Une seule origine http(s) exacte autorisée à appeler l’API ; aucun en-tête CORS n’est envoyé si la variable est absente |

Par défaut, l’API résout `data.json` et `mindwtr.db` à l’aide des chemins de plateforme de Mindwtr (en privilégiant les données XDG sous Linux).

---

## Authentification

Les requêtes à l’API locale de l’application de bureau exigent toujours le jeton porteur affiché sous **Réglages -> Avancé** :

```
Authorization: Bearer <token>
```

L’utilitaire Bun exige lui aussi un jeton : il s’arrête immédiatement si `MINDWTR_API_TOKEN` n’est pas défini, sauf si vous passez explicitement `--dangerously-disable-auth` (réservé aux tests de compatibilité isolés).

---

## Points de terminaison {#endpoints}

| Méthode  | Point de terminaison   | Description                              |
| -------- | ---------------------- | ---------------------------------------- |
| `GET`    | `/health`              | Contrôle d’intégrité → `{ ok: true }`    |
| `GET`    | `/tasks`               | Répertorier les tâches                   |
| `GET`    | `/tasks?status=next`   | Filtrer par statut                       |
| `GET`    | `/tasks?query=@work`   | Rechercher des tâches                    |
| `GET`    | `/tasks?isFocusedToday=true` | Ordinateur : filtrer les tâches étoilées, y compris celles en attente |
| `GET`    | `/tasks?all=1`         | Inclure les tâches terminées/archivées   |
| `GET`    | `/tasks?deleted=1`     | Inclure les suppressions logiques        |
| `POST`   | `/tasks`               | Créer une tâche                          |
| `GET`    | `/tasks/:id`           | Obtenir une tâche                        |
| `PATCH`  | `/tasks/:id`           | Mettre à jour une tâche                  |
| `DELETE` | `/tasks/:id`           | Supprimer logiquement une tâche          |
| `POST`   | `/tasks/:id/complete`  | Marquer comme terminée                   |
| `POST`   | `/tasks/:id/archive`   | Marquer comme archivée                   |
| `POST`   | `/tasks/:id/restore`   | Restaurer une tâche supprimée logiquement |
| `POST` | `/tasks/:id/reopen` | Bureau : rouvrir une tâche ordinaire terminée |
| `GET`    | `/projects`            | Répertorier les projets                  |
| `POST` | `/projects` | Ordinateur : créer un projet |
| `GET` | `/projects/:id` | Ordinateur : obtenir un projet |
| `PATCH` | `/projects/:id` | Ordinateur : modifier un projet |
| `DELETE` | `/projects/:id` | Ordinateur : supprimer logiquement un projet |
| `POST` | `/projects/:id/restore` | Ordinateur : restaurer un projet |
| `GET`    | `/areas`               | Répertorier les domaines                 |
| `POST` | `/areas` | Bureau : trouver, créer ou restaurer un domaine |
| `GET` | `/areas/:id` | Bureau : lire un domaine |
| `PATCH` | `/areas/:id` | Bureau : modifier un domaine |
| `GET`    | `/v1/areas`            | Alias de compatibilité pour les domaines |
| `GET` | `/sections` | Lister les sections, avec `?projectId=` facultatif ; compatible sur le bureau |
| `GET` | `/people` | Bureau : lister les personnes gérées |
| `POST` | `/sections` | Créer une section |
| `GET`    | `/sections/:id`        | Utilitaire : obtenir une section         |
| `PATCH` | `/sections/:id` | Bureau : renommer une section ; utilitaire : modifier une section |
| `DELETE` | `/sections/:id`        | Utilitaire : supprimer une section       |
| `GET`    | `/search?query=...`    | Rechercher des tâches et des projets     |

**Terminer des tâches récurrentes sur ordinateur.** L’API de bureau reconnaît les règles de base `daily`, `weekly`, `monthly` et `yearly`, avec la stratégie `strict` (calendrier fixe) ou `fluid` (après achèvement). Terminer une tâche active utilisant l’une de ces règles renvoie `409` / `recurrence_requires_app` si `relativeStartOffset` n’est pas null, si `byDay` ou `byMonthDay` n’est pas vide, ou si la chaîne `rrule` n’est pas vide, y compris `FREQ=DAILY`. Atteindre le nombre limite d’occurrences ne contourne pas ces restrictions.

L’API renvoie aussi `409` / `recurrence_requires_app` lorsqu’elle ne peut pas calculer les prochaines dates de manière sûre : un nombre de répétitions ou un jour d’ancrage qui n’est pas un nombre entier, une date qu’elle ne peut pas lire, ou une heure locale qu’un changement d’heure d’été saute ou répète. Une tâche en retard avec une date de début se termine et effectue le rattrapage comme dans l’application. En cas de refus, la tâche et ses occurrences suivantes restent inchangées ; terminez cette occurrence dans l’application.

Un achèvement accepté ne crée aucune tâche suivante lorsque count ou until met fin à la série. Terminer une tâche déjà terminée ne change rien ; terminer une tâche archivée est une correction sans tâche suivante. L’archivage ne crée jamais de tâche suivante. Les règles de récurrence enregistrées mais non reconnues ne génèrent pas de tâche suivante.

Les lignes marquées **Bureau** n’existent que dans l’API locale de l’application de bureau. Les lignes marquées **Utilitaire** n’existent que dans l’utilitaire Bun, qui y répond aussi sous le préfixe `/v1/` (`/v1/sections`).

L’API locale de l’application de bureau accepte `isFocusedToday=true`/`1` et `isFocusedToday=false`/`0`. Avec `true` ou `1`, elle renvoie les tâches étoilées, y compris les actions suivantes à début futur en attente de Focus. Avec `false` ou `0`, elle renvoie les tâches non marquées, y compris les anciens enregistrements dépourvus de ce champ. Sans le paramètre, elle ne filtre pas la liste selon ce champ. Pour toute autre valeur, elle répond avec `400`.

Ici, `query` est une recherche en texte brut : la valeur est mise en minuscules et testée comme sous-chaîne sur le titre, la description, le statut, les tags, les contextes, les identifiants de projet et de domaine et les notes de suivi de la tâche. Ce n’est pas le langage d’opérateurs. `status:`, `context:`, `tag:`, `due:<=7d`, les expressions entre guillemets et la `-négation` appartiennent au champ de recherche de l’application, au `--query` de la CLI et à la liste de tâches du serveur MCP ; envoyés ici, ils sont comparés comme des caractères littéraux et ne renvoient généralement rien.

### Formes des réponses

**Tâche (partielle)**
```json
{
  "id": "uuid",
  "title": "Task title",
  "status": "inbox",
  "projectId": "uuid",
  "dueDate": "2026-01-25T12:00:00.000Z",
  "tags": ["#work"],
  "contexts": ["@email"],
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Projet (partiel)**
```json
{
  "id": "uuid",
  "title": "Project name",
  "status": "active",
  "color": "#94a3b8",
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Domaine**
```json
{
  "id": "uuid",
  "name": "Area name",
  "color": "#94a3b8",
  "icon": "briefcase",
  "order": 0,
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z"
}
```

### Corps de création d’une tâche

```json
{
  "input": "Call Alice",
  "title": "Alternative title",
  "props": {
    "status": "next",
    "contexts": ["@phone"],
    "tags": ["#errands"]
  }
}
```

L’application de bureau utilise `title` lorsqu’il est présent, sinon `input`, et applique les `props` explicites. L’utilitaire Bun exécute en plus `parseQuickAdd` pour `input`.

### Écritures sûres des tâches sur ordinateur (v1.3.8) {#safe-writes}

L’API intégrée de bureau prend en charge les protections ci-dessous. L’utilitaire Bun mis à jour prend aussi en charge les versions des listes de tâches, PATCH/complete/archive conditionnels, les créations sans doublon lors des nouvelles tentatives et la détection des PATCH inchangés. Ces garanties ne s’étendent pas à la CLI ni à l’API Cloud.

**Utilitaire Bun.** Obtenez chaque version opaque auprès du serveur et de l’espace de travail qui recevra l’écriture ; les jetons du bureau et de l’utilitaire ne sont pas interchangeables. L’utilitaire utilise les mêmes réponses, routes protégées `/v1/tasks` pour créer/PATCH et `/v2/tasks/:id/complete` ou `/archive`, codes de conflit et limites de sept jours/10 000 reçus valides décrits ici. Ses reçus sont des enregistrements SQLite locaux distincts, exclus du miroir JSON et de la synchronisation entre appareils. L’état authentifié ajoute `implementation: "bun-helper"`, `apiVersion: 2` et les quatre capacités d’écriture/version ; il n’annonce ni `conditionalTaskListGet` ni `referenceLists`. Les anciens serveurs peuvent renvoyer uniquement `{ "ok": true }` ; cela ne prouve pas la prise en charge.

**Mises à jour conditionnelles.** La lecture d’une tâche individuelle renvoie `{ "task": { ... }, "version": "sha256-..." }` avec un en-tête `ETag` contenant la version entre guillemets. Les réponses de création et PATCH renvoient également une version. Traitez-la comme une valeur opaque ; la valeur numérique `rev` d’une tâche ne constitue pas à elle seule le validateur.

Lors d’une mise à jour, envoyez dans `If-Match` la version que vous avez effectivement examinée :

```bash
curl -s -X PATCH "http://127.0.0.1:3456/v1/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'If-Match: "<version-from-read>"' \
  -d '{"description":"Revised description"}'
```

Si la tâche a changé, le serveur renvoie `412` avec `code: "task_version_conflict"` et n’applique pas le correctif. Relisez-la et conciliez les modifications avant de tenter une nouvelle mise à jour. Omettre `If-Match` conserve le comportement inconditionnel. Une liste d’étiquettes d’entité séparées par des virgules est acceptée ; les étiquettes faibles ne satisfont jamais la comparaison forte. `If-Match: *` vérifie uniquement l’existence et ne protège donc pas contre les modifications d’une tâche existante.

`GET /tasks` renvoie aussi une table `versions` au même niveau, indexée par identifiant de tâche : `{ "tasks": [ ... ], "versions": { "task-id": "sha256-..." } }`. Chaque jeton correspond à celui de la même tâche lue individuellement ; les objets de tâche restent inchangés. Utilisez le jeton de l’instantané de liste que vous avez consulté avant de préparer une modification.

**Terminer et archiver sous condition.** L’API de bureau accepte `If-Match` sur `POST /tasks/:id/complete` et `/archive`. Une requête obsolète renvoie `412` / `task_version_conflict` sans modifier la tâche ni créer l’occurrence récurrente suivante. Les réponses réussies incluent un champ `version` au même niveau et un `ETag` fort. Les restrictions de récurrence existantes restent applicables.

Pour exiger cette protection quand la version de bureau est inconnue, utilisez `POST /v2/tasks/:id/complete` ou `/v2/tasks/:id/archive` ; ces routes exigent un `If-Match` valide. Les anciennes versions renvoient `404`. Ne réessayez jamais ensuite avec l’action non protégée. L’alias existant `/v1/tasks/:id/complete` ne suffit pas : la version de bureau 1.3.8 l’accepte sans vérifier `If-Match`.

**Détection des capacités.** un appel authentifié à `GET /health` indique `apiVersion: 2` et `capabilities: { "taskListVersions": true, "conditionalTaskPatch": true, "idempotentTaskCreate": true, "conditionalTaskActions": true, "conditionalTaskListGet": true, "referenceLists": true, "ordinaryTaskReopen": true, "sectionCreate": true, "sectionRename": true, "areaCreate": true }`. Cela décrit le contrat de l’API de bureau, pas la version de l’application. Les anciens serveurs peuvent renvoyer uniquement `{ "ok": true }` ; cette réponse ne garantit aucune protection.

**Nouvelles tentatives de création sans doublon.** Fournissez un `Idempotency-Key` lors de la création d’une tâche :

```bash
curl -s -X POST 'http://127.0.0.1:3456/v1/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: capture-2026-11-04-001' \
  -d '{"title":"Call Alice","props":{"status":"next"}}'
```

Utilisez une nouvelle clé pour chaque création voulue. Si la réponse est perdue, réessayez avec la même clé et le même contenu JSON. L’ordre des champs de l’objet n’a pas d’importance ; les valeurs modifiées ou l’ordre des éléments des tableaux en ont. Le serveur renvoie le résultat de création initial sans créer une autre tâche. Réutiliser une clé avec un contenu différent renvoie `409` avec `code: "idempotency_conflict"`.

Les clés doivent contenir de 1 à 128 caractères ASCII visibles. Les reçus sont conservés après les redémarrages de l’application et leur portée est limitée à l’espace de travail et aux identifiants d’accès à l’API. Renouveler le jeton ou changer d’espace de travail définit une portée différente. Les reçus restent valides pendant sept jours, avec au maximum 10 000 reçus non expirés par espace de travail ; lorsque cette limite est atteinte, les nouvelles créations avec clé sont rejetées avec `409` / `idempotency_capacity` au lieu de supprimer des reçus valides. Après expiration, une nouvelle tentative peut créer une nouvelle tâche. Il ne s’agit pas d’une garantie illimitée d’exécution exactement une fois.

Les reçus stockent localement la réponse de création initiale. Ils expirent après sept jours ; les lignes expirées sont supprimées lors de transactions ultérieures de création avec clé qui réussissent. Une répétition renvoie la réponse initiale même si la tâche a depuis été modifiée, supprimée ou purgée. Elle ne restaure jamais l’ancienne tâche et n’écrase pas ces modifications ultérieures ; effectuez une nouvelle lecture pour consulter son état actuel.

Les routes habituelles sous `/tasks` acceptent également ces en-têtes. Les alias `/v1/tasks` pour la création et `/v1/tasks/:id` pour PATCH permettent aux clients d’exiger cette implémentation de bureau plus récente : les anciennes versions de bureau renvoient `404` au lieu d’ignorer silencieusement les en-têtes. Ne vous rabattez pas sur une écriture sans protection après cette réponse.

**Mises à jour sans changement.** Une requête PATCH valide dont l’état final normalisé est inchangé réussit sans réécrire la tâche ni faire progresser `rev`, `revBy` ou `updatedAt`. Une normalisation qui répare ou modifie effectivement un champ reste une modification.

**Listes de tâches conditionnelles.** `GET /tasks` et `/v1/tasks` renvoient un `ETag` fort préfixé par `task-list-sha256-` et `Cache-Control: private, no-cache`. Envoyez cette étiquette entre guillemets dans `If-None-Match` pour la même requête. Sans changement, la réponse est `304` sans corps ; sinon, le serveur renvoie la liste complète et une nouvelle étiquette. Les étiquettes faibles, les listes d’étiquettes et `*` sont acceptées. L’authentification reste obligatoire ; les en-têtes ou filtres invalides renvoient `400`.

L’étiquette couvre les filtres effectifs et tout l’instantané renvoyé, y compris les versions des tâches. Utilisez `?all=1&deleted=1` pour inclure les marqueurs de suppression conservés. Cela économise le transfert, mais lit et calcule toujours le hash de l’instantané en O(n) ; ce n’est ni un flux incrémental de changements ni une pagination REST. Les étiquettes de collection ne servent pas de versions pour modifier une tâche.

**Listes de références.** `GET /sections` renvoie `{ "sections": [ ... ] }`, avec un filtre facultatif par `projectId` exact ; `GET /people` renvoie `{ "people": [ ... ] }`. Les deux excluent les enregistrements supprimés sauf avec `deleted=1`, acceptent les alias `/v1/` et fonctionnent lorsque les écritures sont désactivées. Les champs sont conservés ; le statut du projet parent ne filtre pas les enregistrements.

**Écriture des sections sur ordinateur (à partir de la version 1.4.0).** Lorsque les écritures sont activées, envoyez `POST /sections` avec `{"projectId":"p1","title":"Préparation"}` ou `PATCH /sections/:id` avec `{"title":"Recherche"}`. Les deux renvoient `{"section": ...}`. La comparaison des titres au sein du projet ignore la casse et les espaces en début et fin de chaîne. Répéter la création renvoie le même identifiant avec `existing: true`. Si une autre section porte déjà le titre demandé, la réponse est `409 section_name_conflict` et les tâches restent en place. La réponse authentifiée de `/health` indique `sectionCreate` et `sectionRename`.

**Rouvrir des tâches.** `POST /tasks/:id/reopen` accepte le corps facultatif `{ "status": "next" }`. Le statut cible est `next` par défaut ; `inbox`, `waiting` et `someday` sont aussi pris en charge. Ce point de terminaison rouvre une tâche ordinaire `done` ou `archived`, y compris une tâche annulée, en conservant son identité et son contenu. Il efface les marqueurs d’achèvement, d’annulation et d’archivage de cette tâche et réinitialise son ordre dans le tableau comme un changement de statut ordinaire. Il ne restaure ni la Corbeille ni les conteneurs absents ou supprimés.

Si nécessaire, la réouverture réactive le projet parent archivé et restaure les sections éligibles supprimées par cet archivage, en une seule transaction. Les autres tâches terminées le restent ; leurs marqueurs liés à l’archivage du projet sont retirés. Les sections supprimées indépendamment ou modifiées après l’archivage ne sont pas restaurées. Une tâche dans un état final avec des métadonnées de récurrence renvoie `409` / `recurrence_requires_app` sans toucher à sa tâche suivante ; ce point de terminaison n’annule pas une série récurrente.

Utilisez éventuellement `If-Match` pour vous protéger des modifications concurrentes. En cas de succès, la réponse contient `{ "task": { ... }, "version": "sha256-..." }` et un ETag. Répéter le statut actif demandé ne change rien, mais demander un autre statut actif provoque un conflit ; utilisez PATCH pour le classement ordinaire. Une version périmée renvoie toujours `412`, même lors d’une nouvelle tentative avec le même statut. Les anciens serveurs renvoient `404` ; ne vous rabattez jamais sur PATCH pour rouvrir une tâche.

**Créer des domaines.** `POST /areas` accepte `{ "name": "Work", "props": { "color": "#3b82f6", "icon": "Briefcase" } }` ; `props` est facultatif. En cas de succès, la réponse est `200` avec `{ "area": { ... } }`. Les espaces en début et en fin de nom sont supprimés et la comparaison ignore la casse. Un domaine non supprimé dont le nom correspond est renvoyé sans modification, avec `existing: true` uniquement dans la réponse ; la couleur et l’icône fournies sont ignorées. Sinon, un domaine supprimé correspondant est restauré avec le même ID, ou un nouveau domaine est créé.

La restauration suit les règles existantes de l’application : seuls les éléments enfants supprimés par la même ancienne suppression en cascade sont restaurés ; les éléments supprimés indépendamment le restent, et les tâches ou projets détachés ne sont pas réaffectés. Les modifications de métadonnées demandées respectent les couleurs explicitement définies pour les projets. Toutes les lignes concernées sont validées ensemble.

### Écriture des projets sur ordinateur

L’API intégrée à l’application de bureau permet de créer, obtenir, modifier, supprimer logiquement et restaurer des projets. La création exige `title` ; `areaId`, `color`, `status`, `isSequential` et `order` sont facultatifs. Les mises à jour acceptent les mêmes champs modifiables. La création, la lecture, la modification et la restauration renvoient le projet enregistré sous la forme `{ "project": { ... } }` ; la suppression renvoie `{ "ok": true }`.

Placez les options de création dans `props`, par exemple `{ "title": "Plan the move", "props": { "isSequential": true } }` ; les champs PATCH vont directement dans le corps. `sequentialScope` accepte `project` ou `section`. Le `status` du projet accepte `active`, `someday`, `waiting` ou `archived`. Utilisez `areaId: null` pour retirer le domaine. L’archivage et la réactivation suivent les règles de l’application pour les tâches et sections du projet. Pour PATCH, un projet absent renvoie `404` ; un projet supprimé ou purgé renvoie `409`.

`GET /projects/:id` renvoie également un projet conservé après suppression logique, afin qu’un script puisse l’examiner avant de le restaurer. `DELETE /projects/:id` supprime logiquement le projet et ses sections actives, puis dissocie les tâches actives au lieu de les supprimer ou de modifier leur état. `POST /projects/:id/restore` restaure le projet et les enfants supprimés par la même ancienne cascade, mais ne réassocie pas les tâches dissociées par une suppression actuelle. Répéter la suppression ou la restauration est sans danger et conserve l’état actuel. Les changements de cycle de vie d’un projet purgé renvoient `409`.

**Créer un projet séquentiel:**

```bash
curl -s -X POST "http://127.0.0.1:3456/projects" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Plan the move","props":{"isSequential":true}}' | jq .
```

**Passer un projet existant en mode parallèle:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/projects/$PROJECT_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"isSequential":false}' | jq .
```

### Modifier les domaines sur ordinateur

`GET /areas/:id` et `PATCH /areas/:id` renvoient `{ "area": { ... } }`. Les deux renvoient `404` pour les domaines inconnus ou supprimés. Ces endpoints appartiennent à l’API intégrée de bureau, pas à l’assistant Bun.

PATCH accepte un objet non vide contenant uniquement `name`, `color`, `icon` et `order`. `name` doit être une chaîne non vide ; les espaces aux extrémités sont supprimés. `color` et `icon` acceptent des chaînes ou `null` pour effacer le champ. `order` doit être un nombre fini ; les valeurs négatives et fractionnaires sont acceptées. Les champs inconnus, types incorrects, noms vides et objets vides renvoient `400`.

Un nom identique à celui d’un autre domaine non supprimé, après suppression des espaces aux extrémités et comparaison insensible à la casse, renvoie `409` sans aucune modification. L’API ne fusionne jamais implicitement les domaines. Les changements de nom et de couleur conservent le comportement de l’app pour les métadonnées des projets associés et sont enregistrés ensemble. Effacer la couleur d’un domaine rétablit aussi la couleur par défaut (`#94a3b8`) de ses projets associés. `order` modifie la position numérique de ce domaine ; ce n’est pas un réordonnancement par lots. La création et la suppression de domaines ne sont pas incluses.

```bash
curl -s -X PATCH "http://127.0.0.1:3456/areas/$AREA_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Work","color":"#94a3b8","order":2}' | jq .
```

### Classement des tâches sur ordinateur

Utilisez `PATCH /tasks/:id` avec `status` pour déplacer une tâche active entre `inbox`, `next`, `waiting`, `someday` et `reference`. Continuez à utiliser les actions dédiées `/complete`, `/archive` et `/restore` pour ces opérations. PATCH n’accepte pas les états terminaux.

PATCH ne peut pas rouvrir une tâche terminée ou archivée (`409`) ; rouvrez-la d’abord dans l’application. Restaurez une tâche supprimée avec `/restore` avant de la classer. Les tâches purgées ne peuvent pas être classées.

Définir `relativeStartOffset`, ou modifier `dueDate` sur une tâche qui possède un tel décalage, amène l’API à calculer le début à partir de la date d’échéance. Si elle ne peut pas lire cette date d’échéance, par exemple `2026-12-25 09:00` ou `soon`, elle renvoie `409` avec un texte `error` et sans `code`. La tâche reste inchangée. Définissez le début dans l’application, ou envoyez une date d’échéance telle que `2026-12-25` ou `2026-12-25T09:00`. Un décalage en minutes ou en heures nécessite une date d’échéance avec une heure ; avec une date seule, l’API efface le décalage.

Déplacer une tâche vers `inbox`, `next`, `waiting` ou `someday` dans un projet archivé renvoie `409`. Réactivez d’abord le projet avec `PATCH /projects/:id` et `{"status":"active"}`, ou déplacez la tâche hors de ce projet dans le même PATCH de tâche.

**Déplacer une tâche de la boîte de réception vers les prochaines actions:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"status":"next"}' | jq .
```

---

## Exemples

**Répertorier les prochaines actions :**

```bash
curl -s 'http://127.0.0.1:3456/tasks?status=next' \
  -H 'Authorization: Bearer <token>' | jq .
```

**Créer avec des propriétés explicites :**

```bash
curl -s -X POST 'http://127.0.0.1:3456/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Call Alice","props":{"status":"next","contexts":["@phone"],"tags":["#errands"]}}' | jq .
```

**Terminer une tâche :**

```bash
curl -s -X POST "http://127.0.0.1:3456/tasks/$TASK_ID/complete" \
  -H 'Authorization: Bearer <token>' | jq .
```

---

## Outil en ligne de commande

Une interface en ligne de commande plus simple est également disponible :

```bash
# Add a task
bun mindwtr:cli -- add "Call mom @phone #family"

# List active tasks
bun mindwtr:cli -- list

# List with filters
bun mindwtr:cli -- list --status next --query "due:<=7d"

# Read or update a task
bun mindwtr:cli -- get <taskId>
bun mindwtr:cli -- update <taskId> '{"status":"next"}'

# Complete a task
bun mindwtr:cli -- complete <taskId>

# Archive, delete, or restore
bun mindwtr:cli -- archive <taskId>
bun mindwtr:cli -- delete <taskId>
bun mindwtr:cli -- restore <taskId>

# Search
bun mindwtr:cli -- search "@work"

# List projects
bun mindwtr:cli -- projects
```

### Référence de la CLI

| Commande     | Exemple                                      | Remarques                                  |
| ------------ | -------------------------------------------- | ------------------------------------------ |
| `add`        | `mindwtr:cli -- add "Call mom @phone"`       | Utilise l’analyse de l’ajout rapide        |
| `list`       | `mindwtr:cli -- list --status next`          | Prend en charge `--all`, `--deleted`, `--query` |
| `get`        | `mindwtr:cli -- get <taskId>`                | Affiche le JSON complet de la tâche        |
| `update`     | `mindwtr:cli -- update <taskId> '{"status":"next"}'` | Applique un correctif JSON        |
| `search`     | `mindwtr:cli -- search "@work due:<=7d"`     | Recherche des tâches/projets               |
| `complete`   | `mindwtr:cli -- complete <taskId>`           | Marque la tâche comme terminée             |
| `archive`    | `mindwtr:cli -- archive <taskId>`            | Marque la tâche comme archivée             |
| `delete`     | `mindwtr:cli -- delete <taskId>`             | Supprime logiquement la tâche              |
| `restore`    | `mindwtr:cli -- restore <taskId>`            | Restaure une tâche supprimée               |
| `projects`   | `mindwtr:cli -- projects`                    | Répertorie les projets actifs              |

---

## Notes de sécurité

- Le serveur est conçu pour s’exécuter sur `127.0.0.1` (localhost). Ne l’exposez pas publiquement à moins d’en comprendre les risques.
- L’accès à l’API de bureau exige le jeton porteur généré dans les réglages. Gardez ce jeton privé.
- Si vous avez besoin d’un accès distant à l’utilitaire Bun, définissez `MINDWTR_API_TOKEN` et placez le serveur derrière un proxy inverse authentifié.

---

## Voir aussi

- [Guide du développeur](/fr/developers/developer-guide)
- [API Cloud](/fr/developers/cloud-api)
