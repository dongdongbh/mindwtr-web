---
description: "GTD guidé sur iPhone et Android : boîte de réception carte par carte, règle des deux minutes, Priorités et assistant de Revue hebdomadaire."
---

# Guide d’utilisation : mobile

L’application mobile Mindwtr offre l’ensemble du flux GTD guidé sur iPhone et Android : capture, traitement carte par carte de la boîte de réception avec la règle des deux minutes, Projets, Priorités, Revue quotidienne et l’assistant guidé de Revue hebdomadaire. Android est entièrement pris en charge ; iOS est disponible sur l’App Store et par l’intermédiaire de la version bêta TestFlight. Depuis la version 1.4.0, les applications iPhone et Android sont construites nativement avec SwiftUI et Jetpack Compose sur un cœur TypeScript partagé.

## Vue d’ensemble

Sur un téléphone, l’application mobile utilise des onglets inférieurs pour les principaux flux et une page Menu pour les vues supplémentaires.

Sur un iPad, un iPhone Duo, une tablette Android ou un appareil pliable déplié, la navigation passe sur le côté et la tâche ouverte s’affiche à côté de la liste. Voir [Grands écrans](#large-screens). Aucun mode pour tablette ou appareil pliable n’est à activer.

---

## Modes d’interaction

- **Touchez** une tâche pour l’ouvrir. Elle s’ouvre sur un seul écran où vous pouvez la lire et la modifier. Sur un grand écran, elle s’ouvre à côté de la liste.
- **Balayez** pour effectuer des actions rapides (voir la section Actions de balayage ci-dessous).
- La **feuille de partage** ajoute des éléments directement à votre Boîte de réception.

## Navigation

### Onglets inférieurs

| Onglet         | Description                                  |
| -------------- | -------------------------------------------- |
| 📥 **Boîte de réception** | Collecter et traiter les éléments entrants |
| 🎯 **Focus**    | Tableau de bord quotidien et actions suivantes |
| ➕ **Capture rapide** | Ajouter rapidement une tâche ou une note audio |
| 📝 **Revue**   | Revue quotidienne et hebdomadaire           |
| ☰ **Menu**     | Accéder aux Projets, au Tableau, au Calendrier, etc. |

Les raccourcis d’accès rapide sont personnalisables. Dans cette vidéo, Revue est remplacée par Projets ; Projets apparaît ensuite dans la navigation inférieure et dans le Menu.

<figure class="docs-demo">
  <video controls playsinline preload="none" width="720" height="1616" poster="/assets/screenshots/articles/quick-access-projects-mobile-poster.webp">
    <source src="/assets/screenshots/articles/quick-access-projects-mobile.mp4" type="video/mp4">
    Votre navigateur ne prend pas en charge la vidéo de navigation mobile de Mindwtr.
  </video>
  <figcaption>Personnalisez les raccourcis d’accès rapide, remplacez Revue par Projets, puis ouvrez la vue Projets depuis la navigation mise à jour.</figcaption>
</figure>

### Onglet Menu

Touchez l’onglet **Menu** pour accéder aux vues supplémentaires :

 - 📋 **Tableau** : vue en tableau Kanban avec classement manuel par glisser-déposer, recherche et filtres de contexte, d’étiquette, de date et de projet
 - 🗓️ **Calendrier** : vue chronologique
 - 📁 **Projets** : résultats en plusieurs étapes
 - 🏷️ **Contextes** : filtrer par contexte
 - ⏳ **En attente** : éléments délégués
 - 💭 **Un jour/Peut-être** : idées pour l’avenir
 - 📚 **Référence** : documents de référence
 - 🕘 **Historique** : onglets Terminé et Archivés — tâches récemment terminées, et tâches et projets classés
 - 🗑️ **Corbeille** : tâches et projets supprimés
 - ⚙️ **Paramètres** : préférences de l’application

Ouvrez **Historique**, restez sur l’onglet **Terminé** et touchez **Sélectionner** pour choisir des tâches, puis utilisez **Déplacer → Archivés** pour les classer plus tôt. Dans **Archivés**, touchez **Sélectionner** ou **Tout sélectionner** pour ramener des tâches dans Terminé sans modifier leur heure d’achèvement, les restaurer dans la Boîte de réception ou les déplacer vers la Corbeille. Passez à **Projets** pour ouvrir, restaurer ou déplacer des projets archivés vers la Corbeille. Mindwtr ne supprime définitivement les éléments que depuis la Corbeille.

**Archivés** dispose d’un champ de recherche et d’un bouton **Filtres** dans son en-tête. Filtres restreint par contexte, étiquette, priorité et temps estimé, et contient **Trier** et **Regrouper** — tous deux proposant **Date d’achèvement**, puisque tout ce qui est classé ici est du travail terminé. Par défaut, l’achèvement le plus récent vient en premier. Les sélections de filtres sont partagées entre les listes de tâches : un contexte choisi ailleurs restreint donc aussi cette liste. La recherche et les filtres s’appliquent au côté Tâches du sélecteur Tâches | Projets.

Dans **Terminé**, triez par **Date d’achèvement** pour afficher d’abord les tâches achevées le plus récemment. Regroupez par **Date d’achèvement** pour diviser la liste en **Aujourd’hui**, **Hier**, **7 derniers jours**, un titre par mois calendaire pour les tâches plus anciennes (janvier 2026, décembre 2025, …) et **Non terminé** ; les groupes vides restent masqués et le groupe fourre-tout sans attribution passe en dernier. Références, Boîte de réception, Terminé et Archivés peuvent aussi être regroupés par **Contexte**. Une tâche avec plusieurs contextes apparaît dans chaque groupe correspondant, tandis que les tâches sans contexte se trouvent à la fin sous **Sans contexte**. Touchez un titre de groupe pour le replier — chaque liste mémorise, pour chaque mode de regroupement, les groupes repliés sur cet appareil, et les tâches d’un groupe replié sortent de **Sélectionner** et des actions groupées.

Ouvrez la **Corbeille** et touchez **Sélectionner** pour gérer plusieurs tâches et projets supprimés. Touchez **Tout sélectionner** ou choisissez des éléments, puis restaurez-les ou supprimez-les définitivement en une seule étape. Toute suppression définitive demande toujours une confirmation. Les éléments laissés dans la Corbeille sont supprimés définitivement au bout de 90 jours.

---

## Grands écrans {#large-screens}

La taille de la fenêtre de l’application détermine la disposition, pas l’appareil. Une petite fenêtre à côté d’une autre application utilise la disposition pour téléphone. Un iPhone autre que l’iPhone Duo utilise toujours la disposition pour téléphone.

Dans une fenêtre plus grande, vous voyez davantage d’éléments à la fois :

- **Navigation :** Une barre d’icônes sur le côté remplace les onglets inférieurs. Dans une fenêtre très large, par exemple sur une grande tablette en mode paysage, une barre latérale avec libellés remplace les icônes. Elle répertorie aussi les écrans de l’onglet **Menu**. Le bouton en haut de la barre latérale la masque, et ce même bouton au-dessus des icônes la réaffiche. L’appareil retient votre choix.
- **iPhone Duo :** Plié, ou déplié en mode paysage, il affiche les icônes sur le côté. Déplié et tenu verticalement, il garde les onglets inférieurs, et la tâche s’ouvre quand même à côté de la liste.
- **Android avec souris ou pavé tactile, ou en mode bureau :** Les icônes se placent en haut de la barre d’icônes. Sur une tablette tactile, elles se placent en bas, près du pouce.
- **Liste et tâche :** Dans les écrans de liste comme Boîte de réception, Focus et Projets, la liste reste à l’écran et la tâche ouverte s’affiche à côté. La liste met cette tâche en évidence. Si la fenêtre est trop étroite ou si la taille du texte est grande, la tâche recouvre la liste, comme sur un téléphone.
- **Les modifications sont enregistrées d’abord :** Lorsque vous touchez une autre tâche, utilisez une action dans la liste ou changez d’écran, Mindwtr enregistre d’abord la tâche ouverte. S’il ne peut pas l’enregistrer, la tâche reste ouverte et affiche l’erreur. **Enregistrer** garde la tâche ouverte à côté de la liste. **Fermer** la ferme, et demande confirmation si vous avez des modifications non enregistrées.
- **Calendrier, Tableau et Paramètres :** Ils occupent toute la largeur. Une tâche que vous ouvrez s’affiche à côté s’il y a de la place. Dans la vue Mois du Calendrier, le panneau du jour s’ouvre toujours sous le mois. Le Tableau affiche ses colonnes côte à côte. Dans cette disposition, les cartes n’ont pas d’actions de balayage.
- **Traiter la Boîte de réception et les revues :** Ils restent sur une seule colonne au centre, et la navigation reste visible.
- **Plier, déplier ou faire pivoter :** La tâche ouverte, le texte saisi et votre position dans la liste sont conservés. Si la fenêtre devient étroite, la tâche ouverte reste au premier plan. Fermez-la pour voir la liste.
- **À demi ouvert :** La navigation, les boîtes de dialogue et les messages restent à l’écart de la pliure. Lorsque vous tenez l’appareil à demi ouvert comme un livre, la liste s’affiche sur une moitié et la tâche sur l’autre.

Avec un clavier physique, les touches Haut et Bas parcourent la liste, Entrée ouvre la tâche et Échap la ferme.

Ces dispositions ont été vérifiées sur des simulateurs et des émulateurs. Il manque encore des tests sur un iPhone Duo, un iPad, un Galaxy Z Fold et une tablette Android réels. Si quelque chose s’affiche mal sur votre appareil, [ouvrez un ticket](https://github.com/dongdongbh/Mindwtr/issues/new/choose).

## Référence

Les éléments de Référence peuvent conserver des contextes. Vous pouvez les consulter ou les modifier sans reconvertir l’élément en tâche.

Référence conserve les notes et les documents à consulter. Les lignes et l’éditeur mettent en avant le titre, la description, le projet ou domaine, les personnes, les étiquettes, les pièces jointes et les liens. Les commandes de planification et d’achèvement restent masquées. Utilisez **Statut** dans l’éditeur pour passer de Référence à un statut de tâche, et inversement. Vous pouvez ajouter des éléments même si la référence n’a pas encore de liste. Les références n’ont pas d’étoile Focus. La liste d’une référence comporte des cases à cocher : cochez une entrée pour l’enregistrer, par exemple un film que vous avez vu. Si vous cochez toutes les entrées, l’élément reste dans Référence ; il n’est jamais marqué comme terminé et n’entre jamais dans Focus. Les coches sont conservées si vous convertissez la référence en action.

La recherche dans Référence retrouve chaque terme séparé par des espaces, n’importe où dans le titre ou la description, sans distinguer les majuscules et les minuscules. Par exemple, `ke 1 2` retrouve `key1 key2 key3`. Les termes sont du texte littéral ; ce champ n’interprète pas la syntaxe de capture rapide ou de recherche avancée.

Activez **Inclure les projets archivés** dans les filtres de Référence pour retrouver les documents de projets terminés ou archivés. Cette option est désactivée au départ et ne s’applique qu’à cette vue sur cet appareil ; les éléments supprimés restent exclus.

## Actions groupées

Dans la version de développement, les actions groupées permettent de définir ou d’effacer séparément la personne et la priorité. L’option de conservation garde la valeur propre à chaque tâche. Pour changer aussi le statut, choisissez-le séparément. La priorité apparaît si les priorités sont activées.

Dans la Boîte de réception, les projets, les Contextes et les autres listes de tâches, faites un appui long sur une tâche pour commencer la sélection, puis touchez d’autres tâches et choisissez une action dans la barre en haut. Touchez **X** ou appuyez sur **Retour** sous Android pour arrêter la sélection. La sélection ne change pas l’ordre des tâches : l’ordre manuel existe dans un projet (menu du projet → **Réorganiser les tâches**) et parmi les tâches étoilées dans Focus (bouton **Réorganiser les tâches**). Les autres listes, et le reste de Focus, suivent leurs réglages **Trier** et **Regrouper**.

lorsque le tri du projet est **Par défaut**, choisissez **Réorganiser les tâches** dans la barre de sélection multiple pour quitter la sélection et ouvrir la vue de réorganisation existante. La sélection est effacée ; l’ordre des tâches ne change que lorsque vous déplacez une tâche.

Pour les dates de début, d’échéance et de revue dans **Bulk organize**, touchez le calendrier ou choisissez **Aujourd’hui** ou **Demain**. Les dates ne sont appliquées qu’après **Apply to selected**, sans ajouter d’heure ni de rappel. Un champ vide (ou un second appui sur le raccourci sélectionné) conserve la date actuelle de chaque tâche.

Choisissez **Boîte de réception** comme statut dans **Bulk organize** pour traiter à nouveau les tâches sélectionnées. Le projet, les notes, les étiquettes et les dates sont conservés, sauf si vous modifiez aussi ces champs.

Dans **Bulk organize**, recherchez un projet ou un domaine, ou saisissez un nouveau nom et choisissez **Créer** sans perdre les tâches sélectionnées ni les autres champs. La création enregistre et sélectionne la destination ; les tâches ne sont déplacées qu’après **Apply to selected**. Annuler la modification laisse les tâches inchangées et conserve les destinations créées. En cas d’échec de création, la sélection et le formulaire restent disponibles pour réessayer.

---

## Recherche globale

Touchez l’**icône de recherche** dans l’en-tête pour ouvrir la Recherche globale.

La recherche masque par défaut les éléments Terminés et Archivés. Lorsque des éléments masqués correspondent à votre requête, l’indication « N de plus dans Terminé et Archivés » apparaît et peut être touchée. Touchez-la pour les inclure, ou activez **Inclure les tâches Terminées et Archivées** dans les filtres de recherche.

### Opérateurs de recherche

Utilisez des opérateurs pour effectuer des filtrages puissants :

| Opérateur   | Exemple            | Description                              |
| ----------- | ------------------ | ---------------------------------------- |
| `status:`   | `status:next`      | Filtrer par statut de tâche              |
| `-status:`  | `-status:done`     | Exclure un statut                        |
| `context:`  | `context:@home`    | Filtrer par contexte                     |
| `tag:`      | `tag:#focused`     | Filtrer par étiquette                    |
| `@` `#` `%` | `@home #focused %Tom` | Raccourci de `context:`, `tag:` et `person:` |
| `assigned:` | `assigned:Tom`     | Filtrer par personne                     |
| `project:`  | `project:HomeReno` | Filtrer par projet (aussi `project:none`) |
| `location:` | `location:office`  | Filtrer par lieu de la tâche             |
| `where:`    | `where:office`     | Alias du lieu de la tâche                |
| `id:`       | `id:abc123`        | Trouver un identifiant exact de tâche    |
| `-id:`      | `-id:abc123`       | Exclure un identifiant exact de tâche    |
| `due:`      | `due:today`        | Tâches arrivant à échéance à cette date  |
| `due:<=`    | `due:<=7d`         | Tâches arrivant à échéance sous 7 jours  |
| `start:`    | `start:>=tomorrow` | Tâches commençant à partir d’une date    |
| `created:`  | `created:>=30d`    | Tâches créées au cours des 30 derniers jours |
| `date:none` | `date:none`        | Tâches sans date d’échéance, de début ni de revue (aussi `due:none`, `start:none`, `review:none`) |
| `OR`        | `@home OR @work`   | Correspondre à l’une ou l’autre condition |

Un `-` en tête nie n’importe quel opérateur, pas seulement les deux affichés : `-context:@computer` ne liste que les tâches qui ne nécessitent pas `@computer`, `-tag:#deep` masque une étiquette, `-project:HomeReno` exclut un projet.

### Recherches enregistrées

Les Recherches enregistrées sont des raccourcis vers des requêtes de recherche réutilisables.

1. Saisissez votre requête de recherche
2. Touchez **« Enregistrer la recherche »**
3. Nommez votre recherche
4. Accédez-y depuis **Menu → Recherches enregistrées**

**Pour supprimer :** ouvrez la recherche enregistrée, puis touchez l’icône de corbeille dans l’en-tête.

**Trier :** chaque recherche enregistrée a sa propre commande **Trier** et retient son tri. La première option, **Utiliser le réglage global**, suit le tri global des tâches. Les recherches enregistrées qui n’ont jamais choisi de tri continuent de le suivre. Le tri change seulement l’ordre, pas les tâches qui correspondent.

Les Recherches enregistrées sont distinctes des **Filtres enregistrés** de Focus. Les filtres Focus enregistrent des critères tels que les projets, contextes, étiquettes, priorités, niveaux d’énergie et estimations de temps pour la vue Focus.

---


## Capture rapide

La capture rapide affiche une **Destination** modifiable avant l’enregistrement : le projet ou la section concernés, votre domaine par défaut ou aucune destination. Vous pouvez toujours saisir uniquement un titre puis enregistrer. Choisir un domaine ne change pas le statut de la tâche. **Aucune** efface explicitement la destination ; le domaine par défaut ne sera pas réappliqué. Un choix explicite dans le sélecteur a priorité sur la syntaxe de destination du titre.

Si la fenêtre de capture autonome Android ne peut pas interpréter une combinaison de syntaxes avec certitude, elle demande une destination avant d’enregistrer. Utilisez une suggestion de projet ou le sélecteur de destination ; le brouillon est conservé.

La destination affichée lors de l’enregistrement reste associée aux captures textuelles et audio, y compris celles qu’Android traite plus tard. Une modification ultérieure du domaine par défaut ou la transcription ne les redirige pas. Si la destination devient indisponible, la capture est conservée au lieu d’être déplacée silencieusement ailleurs.

Saisissez `@`, `+` ou `#` dans le titre pour choisir un contexte, un projet ou une étiquette existants. Les suggestions suivent la position du curseur, même à l’intérieur d’un élément de syntaxe au milieu du titre. Le projet choisi reste le projet existant ; aucun autre projet au nom similaire n’est créé. Les sélecteurs restent disponibles si vous préférez ne pas utiliser la syntaxe.


Mindwtr offre plusieurs moyens de collecter rapidement des tâches sur mobile.

L’écran de capture donne la priorité à la saisie. L’aide sur la syntaxe est rangée derrière un petit bouton « ? » afin de conserver une interface épurée.

Pour les captures en série, activez l’interrupteur **Ajouter une autre** dans la feuille de capture : chaque pression sur Entrée enregistre la tâche et garde la feuille ouverte avec le clavier affiché, prête pour la suivante. L’interrupteur reste activé d’une capture à l’autre jusqu’à ce que vous le désactiviez.

### Les méthodes de capture en un coup d’œil

| Méthode | iOS | Android | Ouvre l’app ? |
| --- | --- | --- | --- |
| Écran de capture dans l’app (texte ou audio) | Oui | Oui | Vous y êtes déjà |
| Feuille de partage depuis une autre app | Oui | Oui | Oui, écran de capture |
| Bouton de capture du widget d’écran d’accueil | Oui | Oui | iOS : oui ; pour une invite sans ouvrir l’app, utilisez le [raccourci de capture en un tap](/fr/power-users/apple-shortcuts). Android : non, fenêtre de capture native |
| Micro du widget (voix) | Non | Oui, avec la reconnaissance vocale activée | Non |
| Tuile des Réglages rapides | Non | Oui | Non |
| Capture rapide dans la barre de notifications | Non | Oui | Non |
| Assistant vocal | Siri, via les actions Raccourcis | App Actions Gemini/Assistant | iOS : non avec « Add to Mindwtr ». Android : oui, confirmation |
| Raccourci « Add to Mindwtr » (silencieux, automatisations) | Oui | Non | Non |
| Raccourci « Capture to Mindwtr » (vérifier d’abord) | Oui | Non | Oui, écran de capture |
| Apple Watch (dicter ou saisir) | Oui | Non | Non, mis en file vers l’iPhone |
| Diffusion d’automatisation (Tasker et similaires) | Non | Oui | Non, en file jusqu’à l’ouverture de l’app |
| Schéma d’URL `mindwtr://capture` | Oui | Oui | Oui, écran de capture |
| Importation depuis Rappels Apple (manuelle ou automatique) | Oui | Non | S’exécute à l’ouverture de l’app |

La saisie rapide dans l’application affiche une description facultative sur plusieurs lignes directement sous le titre, sans ouvrir **Plus**. La fenêtre flottante Android accepte aussi une description, y compris avec un enregistrement audio. Dans la description, Entrée ajoute un saut de ligne ; les dates et commandes restent du texte. La saisie avec un titre seul et le collage de plusieurs tâches dans le champ du titre restent inchangés.

### Raccourcis du lanceur Android

À partir de v1.3.4, appuyez longuement sur l’icône Mindwtr pour choisir **Capture** ou **Add task…**. **Capture** conserve la petite fenêtre flottante de capture dans la boîte de réception. **Add task…** ouvre Mindwtr directement dans le formulaire de capture existant, où vous pouvez choisir Focus, projet, contextes, dates et autres détails avant d’enregistrer.

Le nouveau raccourci ouvre un brouillon non enregistré ; annuler ne crée aucune tâche. Le rouvrir lorsque le formulaire est déjà ouvert conserve votre brouillon. Focus respecte la limite habituelle de tâches et les filtres du widget ; aucune échéance n’est ajoutée. Les boutons des widgets, la tuile des réglages rapides et la capture depuis les notifications conservent leur fonctionnement léger.

### Feuille de partage

Collectez des tâches depuis n’importe quelle application à l’aide de la feuille de partage :

1. Dans n’importe quelle application (navigateur, e-mail, notes), trouvez un élément que vous souhaitez collecter
2. Touchez le bouton **Partager**
3. Sélectionnez **Mindwtr** parmi les options de partage
4. Mindwtr ouvre l’écran de capture avec le contenu partagé joint sous forme de notes
5. Ajoutez un titre, ajustez les champs nécessaires et enregistrez la tâche dans votre Boîte de réception

Le partage d’un fichier (PDF, image, vidéo ou enregistrement audio) le copie dans Mindwtr en tant que pièce jointe de la nouvelle tâche, avec le nom du fichier comme titre initial. Vous pouvez partager jusqu’à six fichiers à la fois.

Idéal pour :
- Enregistrer des articles à lire plus tard
- Transformer des e-mails en tâches
- Ajouter des liens pendant la navigation sur le web
- Classer un PDF ou une photo comme tâche de la Boîte de réception à traiter plus tard

<span id="capture-automatisée-sur-android-tasker"></span>

### Capture automatisée sur Android {#android-automation-capture}

Dans **Réglages → GTD → Capture defaults**, activez **Capture automatisée** et copiez le jeton de capture. Le réglage et le jeton restent sur cet appareil. Ne transmettez le jeton qu’à des applications d’automatisation de confiance. La désactivation le révoque ; une nouvelle activation crée un nouveau jeton.

Il s’agit d’un intent de broadcast Android général ; Tasker n’est pas nécessaire. Toute application ou automatisation capable d’envoyer un broadcast explicite avec des extras de type String peut l’utiliser. Envoyez l’action suivante à ce récepteur, avec le texte à capturer dans `text` et votre jeton de capture dans `token` :

| Champ | Valeur |
| --- | --- |
| Action | `tech.dongdongbh.mindwtr.action.CAPTURE` |
| Package | `tech.dongdongbh.mindwtr` |
| Class | `tech.dongdongbh.mindwtr.androidwidget.CaptureIntentReceiver` |
| Target | `Broadcast Receiver` |
| `text` (String) | Texte à capturer |
| `token` (String) | Votre jeton de capture |

#### Exemple avec Tasker

Dans Tasker, ajoutez **Misc → Send Intent** après l’action qui produit votre texte dicté :

| Champ | Valeur |
| --- | --- |
| Action | `tech.dongdongbh.mindwtr.action.CAPTURE` |
| Package | `tech.dongdongbh.mindwtr` |
| Class | `tech.dongdongbh.mindwtr.androidwidget.CaptureIntentReceiver` |
| Target | `Broadcast Receiver` |
| Extra | `text:(String) %captured_text` |
| Extra | `token:YOUR_CAPTURE_TOKEN` |

Remplacez `%captured_text` par votre variable de texte et `YOUR_CAPTURE_TOKEN` par le jeton copié. Laissez vides la catégorie, le type MIME et les données. Mindwtr Dev utilise le paquet `tech.dongdongbh.mindwtr.dev` ; l’action et la classe restent identiques.

Chaque capture acceptée est conservée séparément, même si le texte est identique. Ouvrez Mindwtr pour importer les captures dans la boîte de réception. L’intent n’ouvre pas l’application et ne synchronise pas en arrière-plan. Il accepte du texte non vide de 2 000 caractères maximum, sans audio ni fichier. Essayez d’envoyer deux notes courtes avant d’ouvrir Mindwtr, puis vérifiez qu’elles arrivent toutes les deux. Après un arrêt forcé, Android peut bloquer les broadcasts jusqu’à la prochaine ouverture.

Consultez le [guide des intents de Tasker](https://tasker.joaoapps.com/userguide/en/intents.html) pour ses champs.

### Widget de l’écran d’accueil

La flèche du widget Tâches sur Android permet de modifier le regroupement de la liste affichée. Dans un filtre Focus enregistré, seules les prochaines actions seront regroupées. Les tâches du jour, les révisions à faire et les tâches à venir garderont leurs propres rubriques. Dans la capture rapide de l’écran d’accueil Android, saisissez `#` ou `@` pour rechercher une étiquette ou un contexte enregistré, ou `!` pour choisir un domaine. Si vous choisissez directement un contexte, touchez le titre du widget pour ouvrir la vue des contextes avec ce contexte sélectionné.

Toucher l’en-tête d’un widget utilisant un filtre Focus enregistré ouvre Focus avec ce filtre sélectionné et ses commandes disponibles. Les widgets utilisant des filtres Contextes enregistrés ouvrent Contextes de la même manière.

L’espace vide du widget Tâches Android ouvre la liste choisie ; Compact et iOS ouvrent toujours Focus.

les listes mixtes de contextes, tags et filtres affichent le statut sans changer la sélection ni le tri. La configuration Android propose Par défaut, Aucun regroupement, Contexte, Projet et Priorité (si activée). Par défaut reprend le regroupement du filtre enregistré et laisse les autres listes à plat. Chaque widget garde son choix. iOS reprend le regroupement des filtres enregistrés. Un seul niveau est proposé, sans repli dans le widget ; la structure de la liste intégrée Aujourd’hui reste inchangée. Les filtres Focus enregistrés utilisent les sections Focus de l’app, dont Prochaines actions, Revue due et À venir, sans ajouter de tâches sans rapport de la Boîte de réception ou d’Un jour/Peut-être.

Les commandes ci-dessous concernent Android. Pour iOS, voir **Widget iOS de l’écran d’accueil** plus bas.

Ajoutez le widget Mindwtr à votre écran d’accueil pour y accéder rapidement :

1. Appuyez longuement sur votre écran d’accueil
2. Sélectionnez **Widgets**
3. Trouvez **Mindwtr** et ajoutez le widget **Tâches**, le bouton d’une cellule **Capture rapide** ou, sous Android, le petit widget facultatif **Compact**. Le widget Tâches affiche un bouton **+** et vos tâches, chacune avec sa couleur de priorité, son projet ou domaine et sa date d’échéance. Sous Android, un widget Tâches qui vient d’être ajouté affiche **Aujourd’hui** (anciennement Focus), avec le nombre d’éléments de la boîte de réception dans son en-tête et une vue courte de Focus du jour et Aujourd’hui. Revue due et À venir ne figurent pas dans la liste intégrée Aujourd’hui ; le changement de nom ne modifie pas son contenu. Touchez le titre pour ouvrir cette liste dans Mindwtr. Pour changer la liste du widget, touchez la petite flèche vers le bas, désormais séparée du titre. L’en-tête utilise le même fond de thème que le contenu du widget. Une liste s’ouvre avec Aujourd’hui, Boîte de réception, Prochaines actions, En attente, Un jour/Peut-être et vos **filtres enregistrés**. Le sélecteur Android s’actualise à l’ouverture et à chaque nouvel instantané de widget publié par Mindwtr, y compris après le renommage ou la suppression de filtres enregistrés. Touchez une liste et le widget se redessine. Pour afficher un seul projet sur un widget, enregistrez dans l’application un filtre Focus pour ce projet et choisissez-le ici. Cela fonctionne sur tous les lanceurs, et certains lanceurs ne proposent aucune action de modification pour les widgets. Vous pouvez ajouter plusieurs widgets Tâches avec des listes différentes. Après le premier lancement de Mindwtr et la publication du premier instantané des widgets Android, les listes standard sont disponibles pour les nouveaux widgets Tâches et les changements de liste, sans rouvrir l’application. Ouvrez Mindwtr une fois pour initialiser les widgets. Android décide quand lancer la synchronisation en arrière-plan. Lorsque Mindwtr enregistre une modification distante sur le téléphone, il demande une actualisation du widget. Changer de liste utilise les données du téléphone. Dans la version 1.3.6 et antérieures, Mindwtr publie les instantanés des filtres enregistrés à la demande.
4. Dans un widget qui affiche des tâches, touchez une tâche pour ouvrir sa petite fiche native. Dans Tâches, touchez l’anneau au début d’une ligne pour la terminer. Utilisez le bouton de capture de n’importe lequel des trois widgets Android pour capturer une tâche.

**À venir.** Choisissez **À venir** dans le sélecteur du widget Tâches Android ou dans **Modifier le widget** sous iOS 17 et versions ultérieures. Cette liste reprend **Focus → À venir** : les prochaines actions qui commencent ou reviennent un autre jour dans les sept prochains jours, avec les mêmes filtres de domaine et de Focus. Chaque ligne affiche la date de début ou de retour. Sous Android, touchez le cercle pour terminer la tâche ou la ligne pour afficher **Terminer** et **Ouvrir**, comme dans les autres listes. Sous iOS, À venir reste un aperçu qui ouvre la tâche sans anneau de validation. Une liste vide reste vide ; la liste Aujourd’hui par défaut et Compact ne changent pas. choisir une liste dans Android demande une actualisation locale, même sans synchronisation. Le lanceur peut retarder l’affichage. iOS conserve son instantané jusqu’à une publication de Mindwtr.

**Contextes et étiquettes.** Dans le sélecteur de liste du widget Tâches Android, choisissez directement un **Contexte** ou une **Étiquette**, sans créer de filtre enregistré. Ces listes comprennent les tâches inachevées correspondantes de Boîte de réception, Prochaines actions, En attente et Un jour/Peut-être, en respectant la visibilité des domaines et projets plutôt que les critères Focus actuels. Changer de liste ne modifie pas les tâches. Quand Mindwtr s’exécute, il met en cache ensemble les contextes, étiquettes et filtres enregistrés proposés ; après cette actualisation, vous pouvez passer de l’un à l’autre avec l’application fermée. Une sélection vide reste vide. Les widgets Compact et iOS restent inchangés.

Lorsque Aujourd’hui est sélectionné, le widget Tâches affiche d’abord Focus du jour, puis Aujourd’hui, y compris les tâches en retard. Il ne remplit pas les espaces libres avec d’autres prochaines actions. Sous Android, il suit les filtres et le tri de l’écran Focus. Les filtres que vous y avez définis s’appliquent aussi au widget : contextes, étiquettes, priorité, énergie, temps estimé et un filtre enregistré. Le tri choisi sur l’écran Focus s’applique également, et le widget se met à jour dès que vous changez l’un ou l’autre. Le domaine sélectionné dans l’application restreint toutes les listes du widget. Sous Android, cochez **Ajouter les actions suivantes dont la date de début est arrivée** dans les réglages du widget ; sous iOS, activez **Include available actions** dans **Modifier le widget**, pour ajouter une section **Actions disponibles** après Aujourd’hui : les prochaines actions dont la date de début est arrivée. Les actions sans date, les débuts futurs et les tâches à revoir restent à l’écart, et rien n’est marqué d’une étoile. L’option est désactivée par défaut ; sous Android, chaque widget garde son propre réglage.

Le widget Compact d’Android utilise un texte plus petit et une liste Aujourd’hui à plat pour les petits espaces. Il affiche Focus du jour et Aujourd’hui sous l’en-tête **Aujourd’hui**. Si les deux sont vides et que des Prochaines actions sont disponibles, l’en-tête devient **Prochaines actions**. Le redimensionnement du widget affiche autant de tâches que l’espace le permet, jusqu’à épuisement des tâches disponibles. Il n’a ni sélecteur de liste ni commande de validation intégrée ; toucher une tâche ouvre la même fiche native. les widgets Tâches et Compact peuvent avoir un fond transparent. Appuyez longuement sur le widget, ouvrez ses réglages et réglez **Arrière-plan** sur **Sans fond, texte clair** pour un fond d’écran sombre ou sur **Sans fond, texte foncé** pour un fond d’écran clair. La couleur du texte reste la même, quel que soit le thème de l’app ou du système. **Par défaut** garde le fond normal, et chaque widget garde son propre choix. Seul le fond disparaît ; le texte, les lignes et le bouton de capture restent. Le widget **Capture rapide** n’a pas de fond, il n’a donc pas ce réglage. Sous Android 11 et versions antérieures, l’ajout d’un widget Compact ouvre désormais d’abord ses réglages, comme le widget Tâches.

Sous Android, toucher une ligne de tâche dans Tâches ou Compact ouvre une petite fiche de tâche par-dessus l’écran d’accueil, sans ouvrir l’application principale. La fiche affiche le titre, le projet ou domaine, la note, les contextes et étiquettes, les dates de début et d’échéance, ainsi que la priorité. **Terminer** coche la tâche comme le fait l’anneau de Tâches, avec la même courte fenêtre d’annulation. **Ouvrir** vous emmène à la tâche dans l’application.

Sous Android, toucher l’anneau du widget Tâches barre aussitôt la ligne. Touchez-le de nouveau dans les trois secondes environ pour annuler. Ensuite, la ligne disparaît de Tâches et Compact et laisse la place aux tâches restantes, sans ouvrir l’application. La clôture reste enregistrée sur l’appareil jusqu’à la prochaine synchronisation en arrière-plan ou la prochaine ouverture de Mindwtr, selon ce qui arrive en premier ; Mindwtr l’applique alors et la synchronise avec vos autres appareils.

**Statut de capture du widget.** Quand le widget Tâches Android affiche **Boîte de réception**, **Prochaines actions**, **En attente** ou **Un jour/Peut-être**, sa fenêtre de capture propose ce statut, modifiable avant l’enregistrement. **Aujourd’hui**, **À venir**, les filtres enregistrés, les contextes et les étiquettes utilisent Boîte de réception par défaut. Un widget qui affiche un seul contexte ou une seule étiquette ouvre sa fenêtre de capture avec ce contexte ou cette étiquette déjà saisi. Vous pouvez le modifier ou le supprimer avant l’enregistrement. Le widget n’attribue pas automatiquement d’autres propriétés. Les métadonnées explicites de capture rapide peuvent remplacer le statut déduit ; votre choix explicite dans le sélecteur de statut est prioritaire. Compact, le widget Capture rapide autonome, la tuile, la notification et le raccourci Capture utilisent toujours Boîte de réception par défaut.

**Bouton Contextes.** La fenêtre de capture Android comporte un bouton **Contextes** si vous utilisez déjà des contextes. Touchez-le pour voir vos contextes avec un champ de recherche, puis tapez quelques lettres pour réduire la liste. Les noms exacts viennent en premier, puis les noms qui commencent par ce que vous avez tapé. Touchez un contexte, ou appuyez sur OK pour prendre la première correspondance. Mindwtr l’insère à l’emplacement du curseur, par exemple `@garage` ou `@"Two words"`, et vous ramène au texte. Un contexte déjà présent dans le texte n’est plus proposé. Appuyez sur Retour pour fermer la liste sans en choisir un.

Sous Android, le bouton de capture de chacun des trois widgets, la tuile des Réglages rapides, le raccourci de l’application et la notification de capture ouvrent la même fenêtre native flottante par-dessus ce que vous faites, sans ouvrir l’application principale. **Enregistrer** conserve la capture dans la file d’attente, affiche une brève confirmation et ferme la fenêtre. Le statut choisi reste associé aux captures de texte et audio jusqu’à leur importation ; la tâche peut n’apparaître dans sa liste qu’à ce moment-là. Pour les captures de texte, Mindwtr importe ensuite la tâche en arrière-plan et la synchronise avec vos autres appareils, sans ouvrir l’application. Si Android n’autorise pas cette exécution en arrière-plan, la tâche apparaît à la prochaine ouverture de Mindwtr. iOS capture via l’application comme avant.

l’activation de la transcription ajoute aussi un bouton microphone à cette fenêtre Android native. Enregistrez, appuyez sur Arrêter, puis sur Enregistrer ; l’application principale reste fermée. Les enregistrements sont conservés sur l’appareil et transcrits avec le fournisseur configuré à la prochaine ouverture de Mindwtr ou à son retour au premier plan. F-Droid utilise Whisper hors ligne. Si la transcription échoue, l’enregistrement est conservé pour une nouvelle tentative. L’enregistrement s’arrête lorsque vous quittez la fenêtre et est limité à cinq minutes.

Sous Android, les libellés d’échéance indiquent **Aujourd’hui**, le jour de la semaine pour les tâches des sept prochains jours, ou une date compacte, dans le format de date de l’app, pour les échéances ultérieures. Les tâches en retard ou à échéance aujourd’hui sont mises en évidence.

Les listes des widgets Tâches et Compact d’Android défilent au-delà de 20 tâches. Pour une très longue liste, **Tout afficher** en bas ouvre la liste sélectionnée complète dans Mindwtr. Aucun réglage du nombre de tâches n’est nécessaire.

### Widget iOS de l’écran d’accueil

Le widget classique moyen privilégie les titres et les anneaux de clôture. Son en-tête est compact et les dates restent à côté des tâches ; les détails du projet et des contextes restent accessibles avec VoiceOver. Le sous-titre indiquant la date du jour et les titres de section redondants sont masqués automatiquement. Le nombre de lignes dépend de la hauteur disponible et de la taille du texte : un texte plus grand affiche moins de tâches au lieu de réduire les commandes. Les autres formats et Compact gardent leur présentation détaillée.

Choisissez **Tâches** pour le widget classique, disponible en petit, moyen et grand format (ainsi qu’extra-large sur les iPad compatibles), ou **Compact** pour un texte plus petit et une liste Aujourd’hui sans sections. Compact n’a ni choix de liste ni anneaux de clôture ; les formats moyens et grands permettent toujours d’ouvrir les tâches et la capture rapide.

La liste intégrée Aujourd’hui de Tâches et Compact affiche d’abord le focus du jour et Aujourd’hui, y compris les tâches en retard. Si cette liste est vide, ils affichent les Prochaines actions ; le titre court Aujourd’hui ou Prochaines indique la liste affichée. Ils ne mélangent pas les prochaines actions à une liste Aujourd’hui non vide. Le nombre de lignes s’adapte à la taille du widget et du texte. Les filtres, le thème et le tri de l’app continuent de s’appliquer.

À partir d’iOS 17, maintenez le widget appuyé et choisissez **Modifier le widget** pour sélectionner Aujourd’hui, Boîte de réception, Prochaines actions, En attente, Un jour/Peut-être ou un filtre enregistré. Plusieurs widgets peuvent afficher des listes différentes ; une liste choisie autre qu’Aujourd’hui ne bascule jamais automatiquement vers une autre. Touchez un anneau pour mettre la clôture en attente, puis touchez-le à nouveau dans les trois secondes pour annuler. Ensuite, la ligne disparaît et une autre tâche en cache peut prendre sa place. WidgetKit peut retarder l’actualisation visible. La clôture reste enregistrée dans la file jusqu’à ce que Mindwtr s’exécute et l’enregistre ; la clôture et la synchronisation passent par l’app.

Pour afficher un seul projet, enregistrez un filtre pour ce projet dans Mindwtr, puis sélectionnez-le dans **Modifier le widget**. Le choix de liste appartient au widget classique **Mindwtr**, y compris aux formats petit et moyen ; Compact conserve la liste Aujourd’hui.

Touchez le titre, l’état vide ou le petit widget pour ouvrir la liste affichée. Dans les widgets moyens et grands, toucher une tâche l’ouvre dans Mindwtr et **+** ouvre la capture rapide ; les anneaux du petit widget sont interactifs à partir d’iOS 17. Les versions antérieures utilisent le comportement Aujourd’hui/Prochaines par défaut, sans clôture directe ni choix de liste. WidgetKit détermine le moment des actualisations. Les widgets de l’écran verrouillé ne changent pas.

### Widget de l’écran verrouillé iOS

Sous iOS 16 et versions ultérieures, Mindwtr propose des widgets pour l’écran verrouillé qui affichent votre tâche ciblée actuelle sans déverrouiller le téléphone :

1. Appuyez longuement sur l’écran verrouillé et touchez **Personnaliser**
2. Sélectionnez la zone des widgets et ajoutez un widget **Mindwtr Focus**
3. Choisissez le widget rectangulaire (principale tâche ciblée avec la légende Focus), le widget intégré sur une ligne au-dessus de l’horloge ou le compteur circulaire de tâches ciblées

Toucher l’un d’eux ouvre l’écran Focus. Les widgets de l’écran verrouillé suivent le style monochrome de l’écran verrouillé du système.

### Tuile des réglages rapides Android

Sous Android, ajoutez la tuile de capture Mindwtr aux Réglages rapides pour collecter dans la Boîte de réception d’un seul balayage :

1. Ouvrez le mode de modification des Réglages rapides Android.
2. Ajoutez la tuile **Mindwtr**.
3. Touchez la tuile pour ouvrir la même petite fenêtre de capture décrite sous Widget de l’écran d’accueil.

### Capture rapide dans la barre de notifications Android

Pour la capture la plus rapide, accessible d’un seul balayage et depuis l’écran verrouillé, épinglez une notification persistante **Capture rapide** :

1. Ouvrez **Paramètres → Notifications**.
2. Activez **Capture rapide dans la barre de notifications**.
3. Touchez la notification à tout moment pour ouvrir la même petite fenêtre de capture décrite sous Widget de l’écran d’accueil.

La notification est silencieuse et reste discrète en bas du volet. Désactivez l’option pour la retirer. (Android uniquement ; iOS ne prend pas en charge les notifications persistantes, utilisez donc le widget ou Raccourcis.)

### Actions vocales de l’application Android

Les versions Android exposent une action de capture aux assistants compatibles, notamment les interfaces Gemini/Assistant passant par les App Actions Android. Les captures créées par la voix ouvrent le flux de confirmation de Mindwtr afin que vous puissiez vérifier le titre et la note avant de les enregistrer.

### Recherche système Android

Activez **Réglages → Général → Exposer à la recherche système** (désactivé par défaut, Android 12+) pour que la recherche système et les launchers compatibles trouvent vos tâches, projets et domaines par leur titre. L’index ne contient que les titres et des métadonnées minimales de statut, d’échéance et de projet/domaine — jamais les descriptions, notes ou pièces jointes — et rien ne quitte l’appareil. Toucher un résultat ouvre l’élément dans Mindwtr, et désactiver l’interrupteur supprime tout de l’index.

### Intents d’automatisation de contexte Android

Les applications d’automatisation telles que Tasker, MacroDroid ou Phone Profiles peuvent activer un contexte Mindwtr. Utilisez le formulaire de diffusion Android pour les déclenchements qui doivent rester en arrière-plan. Lorsqu’il est activé, Mindwtr vérifie les actions `/next` correspondantes disponibles maintenant et n’envoie une notification que si du travail peut être affiché. Toucher cette notification ouvre la vue Contextes correspondante.

Formulaire de diffusion Android :

| Champ | Valeur |
| --- | --- |
| Paquet | `tech.dongdongbh.mindwtr` |
| Classe | `tech.dongdongbh.mindwtr.contextautomation.ContextAutomationReceiver` |
| Cible | Récepteur de diffusion |
| Action d’activation | `tech.dongdongbh.mindwtr.action.ACTIVATE_CONTEXT` |
| Action de désactivation | `tech.dongdongbh.mindwtr.action.DEACTIVATE_CONTEXT` |
| Valeur String supplémentaire | `context=parents` ou `context=@parents` |

Exemples ADB :

```bash
adb shell am broadcast -n tech.dongdongbh.mindwtr/.contextautomation.ContextAutomationReceiver -a tech.dongdongbh.mindwtr.action.ACTIVATE_CONTEXT --es context parents
adb shell am broadcast -n tech.dongdongbh.mindwtr/.contextautomation.ContextAutomationReceiver -a tech.dongdongbh.mindwtr.action.DEACTIVATE_CONTEXT --es context parents
```

Forme URL :

| URL | Action |
| --- | --- |
| `mindwtr://contexts?token=%40parents&contextAction=activate` | Activer `@parents` |
| `mindwtr://contexts?token=%40parents&contextAction=deactivate` | Désactiver `@parents` |

Exemples d’URL :

```bash
adb shell am start -a android.intent.action.VIEW -d 'mindwtr://contexts?token=%40parents&contextAction=activate' tech.dongdongbh.mindwtr
```

Remarques :
- Le lancement d’une URL peut ouvrir Mindwtr. Utilisez le formulaire du récepteur de diffusion lorsque l’automatisation doit rester en arrière-plan.
- Les noms de contexte sont normalisés au format `@context` ; `parents` et `@parents` correspondent donc tous deux à `@parents`.
- Les contextes hiérarchiques correspondent aux niveaux inférieurs du contexte sélectionné ; `@parents` correspond donc également à `@parents/errands`.
- Si aucune action `/next` actuellement disponible ne correspond au contexte, Mindwtr reste silencieux.
- La désactivation est pour l’instant une opération silencieuse sans effet. Elle accuse réception du déclencheur de sortie de l’automatisation et est réservée à un futur état de contexte actif ; elle ne supprime, ne masque ni ne modifie aucune tâche.
- Sous Android, les URL et intents d’automatisation de contexte renvoient Mindwtr en arrière-plan après leur traitement. Touchez la notification lorsque vous souhaitez ouvrir la vue Contextes correspondante.
- Mindwtr ne détecte pas lui-même les lieux ni les états de l’appareil ; l’application d’automatisation gère le déclencheur.

### Raccourcis Apple

Sur iPhone et iPad, Mindwtr propose des actions Raccourcis Apple natives pour la collecte dans la Boîte de réception et l’ouverture de vues GTD telles que Focus, En attente, Un jour, Projets, Revue et Calendrier. Consultez [Raccourcis Apple](/fr/power-users/apple-shortcuts) pour la configuration, des exemples et les limites de la v1.

### App Apple Watch

L’app native pour Apple Watch a été testée sur une montre physique jumelée sous watchOS 10 ou version ultérieure. Installez Mindwtr sur la montre depuis l’app Watch de l’iPhone.

- **Capturer :** Touchez **Parler** pour enregistrer l’audio sur la montre et le transcrire sur l’iPhone. Touchez **Saisie** pour entrer du texte ; l’iPhone peut proposer son clavier comme méthode de saisie facultative. Les captures arrivent dans la Boîte de réception locale de Mindwtr ; la synchronisation dans le cloud reste facultative.
- **Focus :** Consultez les tâches Focus, terminez-en une ou reportez-la à demain.
- **Pomodoro :** Démarrez et contrôlez le minuteur associé à Mindwtr sur l’iPhone.

L’app conserve les captures sur la montre lorsque l’iPhone n’est pas disponible et les transmet au retour de la connexion.

Ouvrez une tâche Focus sur la Watch pour lire sa description et cocher ou décocher les éléments de sa checklist. Les détails déjà reçus restent consultables hors ligne. Les modifications sont enregistrées sur la montre puis traitées sur l’iPhone ; ouvrez Mindwtr sur l’iPhone après la reconnexion. Un accusé de réception ne signifie pas encore que la tâche a été enregistrée.

Les éléments ajoutés ou réordonnés sur le téléphone sont conservés. Si un élément a été renommé, supprimé ou ne peut pas être identifié sans ambiguïté, actualisez depuis l’iPhone. Les tâches en mode liste suivent les mêmes règles de clôture que sur le téléphone. Si les détails dépassent la limite de transfert, un message invite à les ouvrir sur l’iPhone ; une checklist tronquée n’est jamais présentée comme complète. La modification des descriptions, l’ajout ou le réordonnancement des éléments et les pièces jointes restent sur le téléphone.

### Capture rapide par schéma d’URL (Raccourcis iOS / automatisations Android)

Mindwtr enregistre le schéma d’URL `mindwtr://`, ce qui vous permet de collecter des tâches depuis Raccourcis iOS, Tasker ou d’autres outils d’automatisation.

URL prises en charge :

| URL | Action |
| --- | --- |
| `mindwtr://capture?title=Buy%20groceries` | Ouvrir la capture avec un titre |
| `mindwtr://capture?title=Buy%20groceries&note=From%20store` | Ouvrir la capture avec un titre et une note |
| `mindwtr://capture?title=Buy%20groceries&project=Shopping&tags=errands,home` | Ouvrir la capture avec un projet et des étiquettes |

Remarques :
- `title` est obligatoire (alias : `text`).
- `note` est facultatif (alias : `description`).
- `project` correspond au titre d’un projet actif existant (sans tenir compte de la casse) ou le crée.
- `tags` est une liste séparée par des virgules et normalisée au format `#tag` avant l’enregistrement.

Exemple avec Raccourcis iOS :
1. Ouvrez **Raccourcis** et créez un raccourci.
2. Ajoutez **Demander une entrée** (invite : titre de la tâche).
3. Ajoutez **Ouvrir les URL** avec : `mindwtr://capture?title=[Provided Input]`.
4. Exécutez le raccourci ; Mindwtr ouvre l’écran de capture afin que vous puissiez vérifier et enregistrer la tâche.

### Syntaxe d’ajout rapide

Mindwtr analyse le langage naturel lors de l’ajout de tâches :

| Syntaxe      | Exemple           | Résultat                            |
| ------------ | ----------------- | ----------------------------------- |
| `@context`   | `@home`           | Ajoute un contexte ; `@person/todd` ajoute un contexte imbriqué |
| `#tag`       | `#focused`        | Ajoute une étiquette                |
| `+Project`   | `+HomeReno`       | Attribue à un projet                |
| `+Multi Word` | `+New Project`    | Attribue à « New Project »          |
| `+"Quoted Name"` | `+"New Project" call Bob` | Les guillemets délimitent un nom composé de plusieurs mots au milieu d’une phrase (également `!"Area Name"`, `@"Two words"` et `#"two words"`) |
| `!Area`       | `Plan roadmap !Work` | Attribue à un domaine            |
| `%Person`     | `Ask %Jim for budget` | Définit la personne assignée (la personne que la tâche implique ; le statut ne change pas) ; `%"Full Name"` pour les nouveaux noms composés de plusieurs mots |
| `/area:<name>` | `/area:Personal` | Attribue à un domaine (sans espaces) |
| `/due:date`  | `/due:friday`     | Définit l’échéance                  |
| `/remind-due:<duration>` | `/remind-due:1d` | Délai du rappel avant échéance |
| `/remind-start:<duration>` | `/remind-start:30m` | Délai du rappel avant début |
| `/energy:<level>` | `/energy:medium` | Définit le niveau d’énergie (`low`, `medium`, `high`) |
| `/priority:<level>` | `/priority:high` | Définit la priorité (`low`, `medium`, `high`, `urgent`) |
| `/estimate:<duration>` | `/estimate:45m` | Définit le temps estimé |
| `/note:text` | `/note:call back` | Ajoute une description              |
| `/status`    | `/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox` | Définit le statut |

Ajoutez un rappel anticipé pendant la capture : `Call dentist /due:tomorrow 3pm /remind-due:1d` ou `Meeting /start:tomorrow 10am /remind-start:30m`. Le `/due:` ou `/start:` correspondant doit inclure une heure. Utilisez un entier suivi de `m`, `h`, `d` ou `w` ; les rappels avant échéance acceptent jusqu’à 7 jours, et ceux avant début 5, 15, 30 ou 60 minutes. Utilisez `0m` pour désactiver un rappel anticipé. Les valeurs invalides restent visibles et doivent être corrigées avant l’enregistrement. Ces commandes respectent les réglages existants et n’activent pas les notifications désactivées. Plusieurs dates de rappel indépendantes ne sont pas prises en charge.

`/estimate:5m`, `/estimate:45m` et `/estimate:1h30m` définissent l’effort estimé ; `/duration:` est un alias. Les valeurs personnalisées conservent leur nombre exact de minutes. Les commandes valides sont retirées du titre ; celles qui sont invalides ou incomplètes restent visibles. Un texte ordinaire comme « Regarder une conférence de 30 minutes » ne définit pas d’estimation. Une estimation choisie explicitement dans le formulaire de capture est prioritaire ; le formulaire du calendrier conserve la durée sélectionnée. Lorsque **Estimations de temps** est désactivé dans les paramètres, `/estimate:` et `/duration:` ne sont pas interprétés et restent dans le titre, et l’aide de syntaxe ne les mentionne pas.

**Formats de date :** today, tomorrow, friday, next week, in 3 days, 2025-01-15, 26.06., 26.06.2026

Une date ou une heure à la fin de votre saisie devient la date d’échéance : `Grab a coffee with Marta Jun 23 6pm` crée une tâche à échéance du 23 juin à 18 h. La détection ne lit que la fin du texte ; un titre comme "Review June report" reste donc inchangé. Par défaut ces mots reconnus restent dans le titre ; activez **Nettoyer le texte de l’ajout rapide** (Paramètres → GTD) pour les retirer aussi, ce qui laisse "Grab a coffee with Marta". Le réglage ne concerne que ce cas ambigu : la syntaxe reconnue et appliquée quitte toujours le titre. Désactivez **Détecter les dates en langage naturel** (Paramètres → GTD, activé par défaut) pour garder les formulations de date littérales, sans date. Les jetons explicites comme `/due:friday` fonctionnent dans tous les cas et priment sur la détection. Les deux réglages se synchronisent entre vos appareils. Lorsque l’application est en allemand, espagnol, français, italien, japonais, néerlandais, portugais, russe, suédois ou chinois, les formulations de date dans cette langue sont détectées elles aussi — les formulations en anglais continuent de fonctionner dans toutes les langues.

---

## Capture audio

Collectez des tâches avec votre voix grâce à la transcription assistée par IA.

### Configuration

1. Accédez à **Menu → Paramètres → Avancé → Assistant IA**.
2. Activez **Reconnaissance vocale**.
3. Choisissez un **Fournisseur** :
   - **OpenAI / Gemini** : service infonuagique (nécessite une clé API).
   - **Hors ligne (Whisper)** : s’exécute localement. Vous pouvez télécharger un modèle (par ex., Tiny ou Base) directement dans les paramètres.
4. Définissez votre **Méthode de capture par défaut** dans **Paramètres → Général** si vous préférez commencer par l’audio.

### Utiliser la capture audio

- **Ajout rapide** : touchez l’onglet **Audio** dans l’écran Capture rapide.
- **Enregistrer** : touchez le microphone pour commencer.
- **Transcrire** : arrêtez l’enregistrement pour traiter l’audio.
- **Analyse intelligente** : si elle est activée, l’application extrait automatiquement les dates et les champs.

---

## Boîte de réception

Votre zone de collecte pour la saisie rapide des tâches.

Utilisez le **Balayage mental** lorsque vous souhaitez des invites de collecte guidée pour le travail, la maison, les personnes, les courses et les boucles ouvertes, plutôt que de partir d’un champ vide.

### Ajouter des tâches

1. Touchez le champ de saisie en bas
2. Utilisez la feuille de partage depuis d’autres applications
3. Touchez le widget de l’écran d’accueil
4. Saisissez votre tâche avec la syntaxe d’ajout rapide
5. Touchez le bouton d’ajout ou appuyez sur Entrée

### Traiter la Boîte de réception

**Traiter la Boîte de réception** inclut les éléments de la Boîte de réception et ceux d’Un jour/Peut-être dont la date de revue est arrivée. Son compteur peut donc dépasser le badge de la Boîte de réception, qui ne compte que les éléments de cette boîte. Les autres tâches dont la date de revue est arrivée ne rejoignent pas automatiquement cette file.

Une Action suivante valide est une action claire et concrète. Les contextes, le projet et les dates sont facultatifs ; ajoutez-les lorsqu’ils vous aident à décider où, quand ou dans le cadre de quel résultat agir.

**Parcourir les projets** change les projets affichés sans modifier la destination de la tâche. Choisissez **Tous les domaines**, **Aucun domaine** ou un domaine précis ; **Aucun domaine** affiche uniquement les projets sans domaine.

Touchez **Traiter la Boîte de réception** pour lancer le processus de clarification :

1. **Est-ce une action ?**
   - Oui → Continuer
   - Non → Corbeille ou Un jour/Peut-être

2. **Cela prendra-t-il moins de 2 minutes ?**
   - Oui → La faire maintenant, la marquer comme Terminée
   - Non → Continuer

3. **Qui doit s’en charger ?**
   - Je m’en charge → Déplacer vers Actions suivantes
   - Déléguer → Déplacer vers En attente

4. **Où allez-vous effectuer cette action ?** (Facultatif)
   - Sélectionner des contextes (@home, @work, etc.)
   - Ajouter des contextes personnalisés

5. **Attribuer à un projet ?** (Facultatif)
   - Sélectionner un projet ou ignorer
   - Ou choisir **Oui, en faire un projet** lorsque la capture contient plusieurs actions : nommez le projet et définissez son action suivante. Toute action supplémentaire que vous saisissez retourne dans la Boîte de réception avec le projet déjà associé, prête à passer par son propre processus de clarification

---

## Focus

Dans les lignes de tâches de Focus, une flèche indique la date de début et un calendrier la date d’échéance. Les dates affichent **Aujourd’hui**, **Demain** ou le nom complet du jour de la semaine pour sa prochaine occurrence dans deux à six jours du calendrier local. Les dates passées et celles situées à au moins sept jours conservent la date exacte. Les heures renseignées restent visibles. Cet affichage s’applique automatiquement dans Focus.

Dans Focus mobile, touchez un titre de groupe sous Prochaines actions ou Plus tard aujourd’hui pour replier ses lignes. Le nom et le nombre restent visibles. Cet appareil mémorise les groupes repliés par mode de regroupement.

Votre tableau de bord principal pour agir. Focus est un tableau de bord d’engagement, pas un inventaire complet de toutes les tâches ayant le statut `next`.

### Sections

Focus montre **Focus du jour → Aujourd’hui → Prochaines actions → À revoir → À venir**. **Regrouper les prochaines actions par** ne concerne que les Prochaines actions.

| Section      | Contenu                                                                 |
| ------------ | ----------------------------------------------------------------------- |
| **Focus du jour** | Tâches choisies pour aujourd’hui dont le jour de début est arrivé |
| **Aujourd’hui** | Prochaines actions en retard, dues aujourd’hui ou commençant aujourd’hui, y compris plus tard dans la journée |
| **Prochaines actions** | Autres prochaines actions disponibles |
| **À revoir** | Engagements ouverts dont la date de revue est arrivée ; cette liste de rappels est distincte de la revue hebdomadaire |
| **À venir** | Actions qui démarrent ou reviennent sous 7 jours ; étoilez une action suivante à début futur pour la placer dans Focus le jour venu |

Focus tient les tâches à début futur et les étapes ultérieures des projets séquentiels à l’écart de ses listes actionnables. Une action suivante étoilée avec un début futur reste dans **À venir** jusqu’à son jour de début, puis rejoint automatiquement le Focus du jour sans occuper de place avant. Les tâches récurrentes sans date de début restent un simple aperçu. Utilisez les **Contextes**, les **Projets** ou la **Recherche** pour examiner un inventaire plus large.

Par défaut, les Actions suivantes sont classées avec les actions à échéance proche en premier, puis les actions sans date et enfin les actions dont l’échéance est lointaine. Au sein d’une même catégorie, Focus utilise la priorité lorsqu’elle est activée, puis l’heure de début, la date de création, le titre et l’identifiant. Consultez [Le flux de travail GTD dans Mindwtr](/fr/use/gtd-workflow#comment-focus-trie-les-actions-disponibles) pour connaître toute la logique.

L’icône de liste à côté de **Filtres** dans l’en-tête de Focus bascule les **Détails** : désactivée, chaque ligne se réduit à son titre et masque l’aperçu de la description ainsi que la ligne de métadonnées ; chaque appareil retient ce choix.

### Fonctionnalités

- **Filtre de contexte** : touchez une pastille de contexte pour filtrer la liste Suivantes.
- **Filtres enregistrés** : enregistrez des critères Focus réutilisables tels que les projets, contextes, étiquettes, priorités, niveaux d’énergie et estimations de temps.
- **Balayer vers Focus** : balayez une tâche vers la droite et touchez **Priorités du jour** pour basculer son état « Focus » (elle est déplacée vers Aujourd’hui).
- **Appui long pour une date de début** : faites un appui long sur une tâche pour définir sa date de début : **Aujourd’hui**, **Demain**, **Semaine prochaine** ou une date personnalisée. **Aujourd’hui** place la tâche sous Aujourd’hui sans la marquer comme focus du jour, tant que **Paramètres → GTD → Include tasks starting today in Today** est activé (par défaut). Si ce réglage est désactivé, la date de début seule ne place pas la tâche dans Aujourd’hui. Une date ultérieure la retire des listes d’actions jusqu’à ce jour. Une tâche avec une échéance ne propose que des dates de début jusqu’à cette échéance, et une tâche due aujourd’hui ou en retard n’a pas de menu.
- **Statut rapide** : touchez le badge de statut pour modifier le statut.
- **Pomodoro (facultatif)** : activez-le dans **Paramètres → GTD → Fonctionnalités → Minuteur Pomodoro** pour afficher un minuteur compact de concentration/pause. Laissez-le sur **Minuteur uniquement**, ou activez **Lier le minuteur à la tâche** pour afficher le sélecteur de tâche du Minuteur et l’action **Marquer la tâche comme terminée**. Une fois replié, une ligne étroite garde visibles le temps restant, la phase et l’état **En cours** ou **En pause**.

**Dates des tâches.** Dans **Filtres → Dates des tâches**, choisissez **En retard**, **Aujourd’hui**, **7 prochains jours**, **En retard + 7 prochains jours**, **14 prochains jours**, **30 prochains jours** ou **Toutes les dates à venir**. Une tâche correspond si sa date de début, d’échéance ou de revue se trouve dans cette période. Les périodes incluent aujourd’hui et suivent les jours du calendrier local ; toutes les dates à venir comprend aujourd’hui et les dates ultérieures. **À tout moment** retire cette condition. Les autres filtres et les règles de visibilité de la vue restent applicables. La section À venir de Focus ne change pas et les événements de calendrier sont exclus.

**En retard** affiche les tâches dont l’échéance est dépassée. **En retard + 7 prochains jours** combine les échéances dépassées avec les dates de début, d’échéance ou de révision entre aujourd’hui et les six jours suivants, y compris plus tard aujourd’hui. Une ancienne date de début ou de révision ne suffit pas à rendre une tâche en retard. Enregistrez ce filtre et sélectionnez-le dans le widget Tâches.

Enregistrez le filtre dans Focus, puis sélectionnez-le dans les **Filtres enregistrés** du widget Tâches Android ou dans **Modifier le widget** à partir d’iOS 17. Un filtre Focus enregistré utilise les sections Focus de l’app : Focus du jour, Aujourd’hui, Prochaines actions, Revue due et À venir, avec les critères et le tri enregistrés. Il couvre plus que la liste intégrée Aujourd’hui du widget, sans ajouter de tâches sans rapport de la Boîte de réception ou d’Un jour/Peut-être. La visibilité habituelle des domaines et projets s’applique toujours. Ouvrez Mindwtr pour actualiser la liste en cache au fil des jours ou après une synchronisation. Mettez à jour les appareils utilisant ce filtre : les anciennes versions n’appliquent pas cette nouvelle condition de date.

---

## Revue

Passez vos tâches en revue et mettez leur statut à jour.

- Consultez les détails de la tâche (description, heure de début, échéance, contextes)
- Marquez rapidement les tâches comme terminées
- Naviguez entre les tâches
- **Mode Sélection** : organisez, déplacez, étiquetez, partagez ou supprimez plusieurs tâches
- Pendant la Revue hebdomadaire, utilisez l’étape **Traiter la Boîte de réception** pour vider les éléments collectés avant de poursuivre avec le calendrier, les éléments en attente, les projets et les éléments « un jour ».

---

## Écran de tâche

Une tâche s’ouvre sur un seul écran qui l’affiche et permet de la modifier sur place. Il n’y a plus d’onglets Aperçu et Modification séparés.

- Le haut de l’écran affiche un cercle, le titre et l’étoile **Focus**. Une ligne sous le titre affiche le statut et le projet. Les notes, chaque champ qui a une valeur et la liste de contrôle suivent.
- Touchez le statut pour le modifier. Touchez le projet pour déplacer la tâche. Une tâche sans projet affiche **+ Emplacement** à cet endroit.
- Les champs vides sont repliés sous **Plus de champs**, qui indique combien il en contient. Touchez-le pour les afficher ou les masquer. Le téléphone retient ce choix. Une tâche ouverte depuis la boîte de réception ou depuis la revue s’ouvre toujours avec **Plus de champs** déplié.
- Appuyez longuement sur le projet sous le titre, ou sur un contexte ou une étiquette sélectionnés, pour l’ouvrir.
- Touchez **+ Ajouter un élément** sous la liste de contrôle et tapez pour ajouter un élément. Le clavier reste ouvert pour le suivant. Touchez le crayon à côté de **Liste de contrôle** pour renommer, réordonner ou supprimer des éléments. **Ajouter un élément à la liste de contrôle…** dans le menu **…** démarre aussi un élément.
- **Enregistrer** apparaît dès que vous modifiez quelque chose. **Fermer** sur une tâche modifiée demande s’il faut enregistrer ou abandonner vos modifications.
- Une tâche en lecture seule s’ouvre dans une vue en lecture seule.

Touchez le cercle devant le titre pour enregistrer vos modifications en cours et terminer la tâche. Cela inclut les modifications en attente de la liste de contrôle. L’écran se ferme une fois l’enregistrement réussi, et un message avec **Annuler** s’affiche pendant quelques secondes. **Annuler** restaure la tâche et supprime l’exemplaire suivant d’une tâche récurrente. Si l’enregistrement échoue, l’écran conserve le brouillon pour que vous puissiez réessayer. Les références ainsi que les tâches terminées ou en lecture seule n’ont pas de cercle. Le cercle est aussi masqué lorsque **Statut** est masqué dans la mise en page de l’éditeur de tâche.

Sur iPhone et iPad, les champs à valeur unique (Section, dates, Répétition, Priorité, Énergie, Estimation et Personne) s’affichent sur des lignes compactes d’une seule ligne. Touchez une ligne pour ouvrir un petit menu ou un panneau inférieur.

Sur Android, les contextes et les étiquettes s’affichent sous forme de pastilles sous le titre. Touchez **+** pour en ajouter, ou **Ajouter des contextes ou des tags** lorsque la tâche n’en a aucun. La ligne suivante affiche les dates de début, d’échéance et de revue ainsi que la répétition sous forme de pastilles. Touchez **+**, ou **Planification** si rien n’est défini, pour tout modifier dans un même panneau. Une estimation de temps, un niveau d’énergie ou une priorité définis s’affichent aussi sous forme de pastille. Touchez une pastille pour modifier sa valeur. Section et Personne restent sur des lignes simples.

Touchez l’étoile **Focus** dans l’éditeur mobile pour ajouter ou retirer une tâche du Focus du jour. Le changement prend effet avec **Enregistrer** ; quitter l’éditeur sans enregistrer l’annule. Si la tâche a une date de début future, l’étoile la réserve pour ce jour sans prendre de place dans le Focus d’aujourd’hui. Une date d’échéance seule ne la reporte pas.

Le Markdown de la description prend en charge les listes non ordonnées et les cases à cocher de tâches (`- item`, `[ ] item`, `[x] item`).
Saisissez `[[` dans les descriptions de tâches ou les notes de projet pour créer un lien vers une autre tâche ou un autre projet depuis la feuille de sélection de liens.
Ces liens servent uniquement à la navigation ; ils ne synchronisent pas l’état d’achèvement entre les tâches.
Les cases à cocher Markdown de la description ne sont que des notes ; elles n’ont aucun effet sur la liste de contrôle de la tâche.
Coller un texte de plusieurs lignes dans un élément de liste de contrôle crée un élément par ligne (les puces, la numérotation et les marqueurs `[x]` sont reconnus).
Le champ **Personne assignée** stocke la personne que la tâche implique (déléguée, attendue ou avec qui en discuter) pour la vue Personnes, les suggestions et la recherche `assigned:`. Gérez les personnes enregistrées, les notes et les liens de référence depuis **Paramètres → Gérer**.

Les tâches récurrentes prennent en charge deux stratégies :
- **Stricte** (cadence fixe)
- **Répéter après l’achèvement** (prochaine date calculée à partir de l’heure d’achèvement)
- **Fin : Jamais / À une date / Après N occurrences**

Dans les listes de tâches, l’icône de récurrence reste visible lorsque les détails sont masqués ; la description complète du calendrier de récurrence apparaît dans les détails de la tâche.

Mindwtr conserve une seule occurrence active d’une tâche récurrente. Le Calendrier affiche cette occurrence actuelle lorsqu’elle possède une échéance ou une heure de début ; les occurrences futures ne sont pas créées à l’avance tant que l’occurrence actuelle n’est pas terminée, sauf si **Voir les occurrences à venir dans le calendrier** est activé pour obtenir un aperçu de planification uniquement.

Utilisez le champ de récurrence dans l’éditeur de tâche, puis activez **Répéter après l’achèvement** ou **Voir les occurrences à venir dans le calendrier** selon vos besoins.
La même feuille vous permet d’arrêter une série à une date cible ou après un nombre total fixe d’occurrences.

### Pièces jointes

Vous pouvez joindre des fichiers ou des liens à une tâche depuis l’éditeur. Les notes audio peuvent être enregistrées comme pièces jointes lorsque **Enregistrer les pièces jointes audio** est activé.

Consultez [Pièces jointes](/fr/use/attachments) pour en savoir plus sur la synchronisation et le nettoyage.

---

## Assistant IA (facultatif)

Activez-le dans **Paramètres → Avancé → Assistant IA** :

- **Clarifier** : transformez les tâches vagues en actions suivantes concrètes
- **Décomposer** : générez des étapes de liste de contrôle pour les tâches importantes
- **Analyse de la revue** : mettez en évidence les tâches qui stagnent pendant la revue
- **Copilote** : obtenez des suggestions de contexte, d’étiquette et de temps pendant la saisie

L’IA est facultative et ne s’exécute que lorsque vous la sollicitez.

---

## Listes réutilisables

Utilisez les listes de contrôle comme modèles :

- **Dupliquer la tâche** : copiez une liste principale (bagages, préparation d’un voyage)
- **Réinitialiser la liste de contrôle** : décochez tout pour la réutiliser (courses)

---

## Intégration du calendrier

Mindwtr peut superposer des calendriers externes et envoyer les tâches Mindwtr datées vers le calendrier de l’appareil. La configuration détaillée se trouve dans [Intégration du calendrier](/fr/use/calendar-integration).

Pour envoyer des tâches vers Google Agenda sous Android ou Calendrier Apple sous iOS :

1. Accédez à **Menu → Paramètres → Avancé → Calendrier**
2. Activez **Envoyer les tâches vers le calendrier**
3. Accordez l’autorisation d’accéder au calendrier
4. Développez **Cible de synchronisation**
5. Choisissez un calendrier `Mindwtr` dédié ou un autre calendrier cible accessible en écriture

Pour configurer la cible Google Agenda sous Android et Calendrier Apple sous iOS, consultez [Intégration du calendrier](/fr/use/calendar-integration).

Pour superposer des calendriers externes avec des abonnements ICS :

1. Accédez à **Menu → Paramètres → Avancé → Calendrier**
2. Ajoutez votre **URL ICS**
3. Actualisez pour récupérer les événements

Les événements externes sont en lecture seule et ne sont pas resynchronisés vers leur source. Touchez un événement externe et choisissez **Créer une tâche** pour créer une tâche Mindwtr distincte ; Mindwtr copie le titre, la date et l’heure, le lieu, la description et le nom du calendrier de l’événement lorsqu’ils sont disponibles.

---

## Calendrier

Dans les vues jour et semaine, les échéances avec une heure apparaissent comme des repères **Échéance** à cette heure ; celles sans heure restent dans la zone des événements de la journée. Une tâche peut afficher à la fois son créneau de travail et son échéance. Ces repères ne réservent aucun temps et ne nécessitent aucune estimation. Sélectionnez un repère pour modifier la tâche ; il ne peut être ni déplacé par glisser-déposer ni redimensionné. Les cases du mois gardent une ligne compacte avec l’heure d’échéance.

Vue chronologique avec fonctions de planification.

### Vues

- **Vue Mois** : vue d’ensemble des tâches avec échéance
- **Vue Jour** : chronologie détaillée avec les tâches planifiées et les événements externes

### Planifier des tâches

1. Dans la vue Jour du Calendrier, touchez **Planifier des tâches**
2. Sélectionnez une tâche parmi les Actions suivantes (affichées en premier) ou recherchez des tâches À faire
3. Mindwtr trouve le premier créneau libre (en évitant les conflits avec les événements externes)
4. La tâche reçoit une heure de début fondée sur son estimation de temps

Le panneau de planification est la surface de planification mobile : utilisez-le lorsque vous examinez une journée et souhaitez transformer des Actions suivantes non planifiées ou du travail échu mais non planifié en blocs de temps concrets. Réduisez-le lorsque vous souhaitez vous concentrer sur la grille du calendrier.

### Faire glisser pour replanifier

- Appuyez longuement sur un bloc de tâche planifiée
- Faites-le glisser vers un nouveau créneau horaire (par intervalles de 5 minutes)
- Relâchez-le pour mettre à jour l’heure de début

### Calendriers externes (iCal/ICS)

Abonnez-vous à des calendriers externes pour afficher leurs événements à côté de vos tâches :

1. Accédez à **Menu → Paramètres → Avancé → Calendrier**
2. Saisissez l’URL du calendrier (format ICS/webcal)
3. Donnez-lui un nom et touchez **Ajouter**
4. Les événements externes apparaissent sous forme de blocs gris dans la vue Jour

---

## Projets

Gérez les résultats en plusieurs étapes.

Ouvrez les Projets depuis **Menu → Projets**.

### Liste des projets

- Affichez tous les projets actifs
- Consultez le nombre de tâches par projet
- Touchez un projet pour afficher ses détails
- Touchez l’étoile d’un projet pour le marquer comme prioritaire (cinq au maximum). Les projets étoilés passent en tête de leur domaine
- Appuyez longuement sur un projet et choisissez **Monter** ou **Descendre** pour changer sa place dans son domaine. Les projets étoilés et non étoilés gardent chacun leur propre ordre. L’ordre se synchronise avec celui défini par glisser-déposer sur l’ordinateur ; il n’y a pas de glisser-déposer sur le téléphone

### Détails du projet

- Affichez toutes les tâches du projet
- Consultez les documents de référence du projet dans une section **Référence** sous la liste des tâches — les références dont les étiquettes correspondent à celles du projet y apparaissent aussi
- Ajoutez de nouvelles tâches
- Regroupez les tâches à l’aide de **Sections** dans le projet. Les sections sont des titres à l’intérieur d’un seul projet, pas des sous-tâches ni des projets distincts.
- Touchez le titre d’une section pour la replier ou la déplier. Touchez **+** à côté du titre pour ajouter une tâche à cette section, même si elle est vide.
- Touchez une tâche pour lui attribuer une **Section** dans l’éditeur de tâche
- Modifiez les paramètres du projet (nom, couleur, notes)
- Attribuez un **Domaine de responsabilité** (par ex., Travail, Personnel)
- Ajoutez des **Étiquettes de projet** pour le filtrage
- Définissez le mode séquentiel ou parallèle
- Définissez la date de revue
- Réorganisez les tâches du projet à l’aide de la poignée de déplacement lorsque l’ordre personnalisé est activé. Déposer une tâche sous l’en-tête d’une autre section la déplace dans cette section, tandis que la déposer au-dessus du premier en-tête retire son affectation à une section
- Terminez le projet depuis **Actions** dans les détails du projet — les tâches restantes sont terminées avec lui, le projet passe dans la section **Terminés** en bas de la liste des projets, et **Réactiver** annule cette action
- Dupliquez le projet — faites glisser sa ligne vers la droite dans la liste des projets, ou utilisez **Dupliquer** dans la fiche de détail — pour copier ses sections et ses tâches dans une nouvelle copie (voir [Listes réutilisables](/fr/use/reusable-lists))

À partir de v1.4.1, **Paramètres → GTD → Statut des nouvelles tâches de projet** définit le statut d’une tâche que vous ajoutez dans un projet : **Prochaine action** (par défaut) ou **Un jour**. Un statut que vous saisissez, comme `/waiting`, est toujours prioritaire. Si vous choisissez Un jour, une tâche avec une étoile, une date de début ou une échéance commence quand même en Prochaine action, même lorsque Mindwtr lit la date dans votre texte. Avec seulement une date de revue, elle reste dans Un jour. Les tâches existantes ne changent pas, et votre choix est synchronisé avec vos autres appareils.

À partir de v1.4.0, **Convertir en projet** dans le menu **⋯** d’une section transforme cette section en projet à part entière. Le nouveau projet reprend le nom et les notes de la section, ainsi que le domaine et le statut du projet d’origine. Il est Séquentiel si la section était séquentielle, et Parallèle dans le cas contraire. Toutes les tâches non supprimées de la section passent dans le nouveau projet dans le même ordre, et la section est supprimée. Une notification affiche le nom du nouveau projet et le nombre de tâches, avec **Annuler**. Le projet d’origine doit être actif.

Le champ **Section du projet** de l’éditeur de tâche affecte une tâche à l’une des sections de son projet actuel. Il n’a d’importance qu’une fois la tâche rattachée à un projet comportant des sections ; sinon, laissez-le vide.

### Séquentiel ou parallèle

| Mode           | Comportement                                                  |
| -------------- | ------------------------------------------------------------- |
| **Séquentiel** | Seule la première tâche disponible du projet apparaît dans Focus |
| **Parallèle**  | Toutes les tâches disponibles du projet peuvent apparaître dans Focus |
| **Par section** | Chaque section est parallèle ou séquentielle ; à régler dans **Sections** |

Les projets séquentiels peuvent fonctionner à l’échelle du projet ou section par section. Le séquençage par section affiche la première tâche disponible de chaque section du projet, afin que des phases ou des chantiers distincts puissent progresser en parallèle sans rendre toutes les tâches visibles.

Réglez le **Mode de déroulement** du projet sur **Par section**. Ouvrez ensuite les détails du projet, allez dans **Sections** et touchez le bouton de déroulement sur la ligne d’une section pour la rendre parallèle ou séquentielle. Une petite étiquette à côté du nom de la section indique le choix, uniquement en mode Par section. Une section séquentielle ne propose que sa première tâche disponible, avec les mêmes règles que les projets séquentiels : une première étape En attente garde la place, et Focus peut quand même afficher une tâche étoilée ou échue. Une section parallèle, ainsi que les tâches sans section, proposent toutes leurs tâches. Les sections n’attendent jamais les unes les autres, et l’ordre des sections ne crée aucune dépendance. Quand vous passez depuis **Séquentiel → Dans les sections**, toutes les sections démarrent en séquentiel ; depuis Parallèle ou **Séquentiel → Entre différentes sections**, elles démarrent en parallèle. Le choix de chaque section est conservé si vous passez à un autre mode puis revenez. Les anciennes versions de l’app (1.3.6 et antérieures) affichent un projet Par section comme parallèle.

---

## Actions de balayage

Gérez rapidement les tâches avec des gestes de balayage :

| Balayage | Boutons |
| -------- | ------- |
| **Vers la droite** | **Terminé**, **Priorités du jour** (ou **Retirer des priorités du jour**) |
| **Vers la gauche** | **Organiser** (statut et destination), **Dates…** (début et échéance), **Supprimer** |

Balayez, puis touchez un bouton. Terminé achève la tâche, même dans la boîte de réception. Priorités du jour fait passer une tâche de la boîte de réception en Prochaines actions et l’ajoute au Focus en une seule étape, ou la laisse inchangée si le Focus est plein. Dans Focus et à l’étape Focus de la Revue quotidienne, balayer vers la droite affiche uniquement Terminé, car l’étoile sur la ligne ajoute ou retire déjà Focus. Une tâche terminée affiche **Restaurer dans la boîte de réception** à la place de Terminé et Priorités du jour. Les lecteurs d’écran proposent les mêmes actions dans le menu d’actions de la ligne.

Terminer une tâche enregistre l’heure actuelle. Si vous avez terminé plus tôt, choisissez plutôt l’heure réelle d’achèvement. Sur iPhone et iPad, touchez le statut sur une ligne de tâche ou sur l’écran de tâche, puis choisissez **Date d'achèvement**. Sur Android, appuyez longuement sur le bouton **Terminé** révélé par le balayage, sur l’option **Terminé** dans le menu de statut d’une ligne de tâche ou sur le cercle de l’écran de tâche. Vous pouvez également toucher l’horodatage **Terminée** d’une tâche terminée ou archivée pour le corriger après coup.

Dans la boîte de dialogue, touchez la date ou l’heure pour la modifier. La durée déjà saisie est conservée.

---

## Contextes

Parcourez et filtrez les tâches par contexte.

Touchez un contexte ou une étiquette pour n’afficher que ses tâches. Appuyez longuement sur une autre pastille pour l’ajouter à la sélection. À partir de deux éléments sélectionnés, choisissez **Tous** ou **Au moins un**. Touchez à nouveau la seule pastille sélectionnée pour vider la sélection. Pour les contextes imbriqués comme `@person/todd`, consultez [Contextes et tags](/fr/use/contexts-tags).

### Contextes de lieu

- `@home` : tâches à effectuer à la maison
- `@work` : tâches à effectuer au bureau
- `@errands` : courses et déplacements
- `@agendas` : sujets à aborder
- `@computer` : nécessite un ordinateur
- `@phone` : nécessite un téléphone
- `@anywhere` : peut être effectué n’importe où

### Étiquettes

Filtrez les tâches par niveau d’énergie, mode ou thème :

- `#focused` : travail approfondi nécessitant de la concentration
- `#lowenergy` : tâches simples pour les moments de fatigue
- `#creative` : remue-méninges et génération d’idées
- `#routine` : tâches répétitives ou mécaniques

---

## En attente

Les tâches attribuées à une personne affichent son nom directement dans la liste En attente, même lorsque les détails supplémentaires sont masqués.

Suivez les éléments délégués ou qui dépendent d’événements externes.

- Affichez toutes les tâches en attente
- Consultez les échéances
- Déplacez-les vers Suivantes lorsqu’elles sont prêtes
- Marquez-les comme Terminées lors de leur réception

---

## Un jour/Peut-être

À partir de la v1.3.1 : classez les tâches dans des sections Un jour/Peut-être directement depuis cette liste.

- Ouvrez le menu d’une tâche et choisissez **Déplacer vers une section…**.
- Sélectionnez plusieurs tâches pour les déplacer ensemble avec la même action. Le sélecteur inclut les sections vides, **Aucune section** et **Nouvelle section…**.
- Utilisez **Nouvelle section…** dans la liste pour créer un titre de section. Avec le regroupement par section Un jour/Peut-être, **Ajouter une tâche** sur un titre crée une tâche dans cette section.
- Un déplacement enregistré peut être **annulé**. Le statut, le projet, la section du projet et les dates de la tâche sont conservés. Gérez les noms et l’ordre des sections dans **Paramètres → Gérer**.
- Les projets Un jour peuvent aller dans les mêmes sections. Quand la liste est groupée par section Un jour, appuyez longuement sur la ligne d’un projet et choisissez **Déplacer vers une section…**. Le projet garde ses tâches, ses propres sections et son domaine. Les projets sans section apparaissent sous **Aucune section**.

Laissez mûrir les idées pour l’avenir.

- Passez-les périodiquement en revue pendant la Revue hebdomadaire
- Activez-les en les faisant passer au statut Suivante
- Archivez-les si elles ne sont plus pertinentes

---

## Notifications et rappels

Sous Android 8 ou ultérieur, ouvrez **Réglages → Notifications → Son et vibration des rappels**. Activez la vibration dans le canal **Mindwtr reminders**. Ce réglage est propre au téléphone et respecte ses paramètres de notification et le mode Ne pas déranger.

Mindwtr envoie des notifications pour vous aider à rester sur la bonne voie.

### Types de notifications

- **Rappels d’échéance** : alertes lorsque les tâches arrivent à échéance
- **Alertes d’heure de début** : vous rappellent quand il est temps de commencer
- **Rappels de tâches récurrentes** : notifications pour les éléments récurrents

**Rappels pour les dates sans heure :** Dans Paramètres → Notifications, choisissez des heures locales distinctes pour les dates de début et d’échéance sans heure. Les deux options sont désactivées par défaut et restent propres à cet appareil. Une échéance jeudi peut ainsi rappeler à 09:00 tout en restant sur la journée entière. Les heures explicites ont priorité ; les interrupteurs et Envoyer/Ignorer ou Début uniquement/Échéance uniquement restent applicables. L’éditeur affiche l’heure par défaut et propose Ignorer. Les rappels anticipés et les répétitions déjà configurées utilisent cette même heure. Modifier ou désactiver une option remplace les alertes en attente sans rattraper les anciennes. Les dates, la disponibilité, le retard et les rappels de revue restent inchangés. Après un voyage, la replanification utilise l’heure locale de l’appareil. Lors d’un saut d’heure d’été, l’heure avance de la durée du saut ; pour une heure répétée, la première occurrence est retenue. Les exigences d’heure explicite ci-dessous restent le comportement par défaut lorsque ces options sont désactivées.

**Avant le début** ajoute une alerte facultative 5, 15 ou 30 minutes, ou 1 heure avant une heure de début explicite. Elle est désactivée par défaut. Définissez l’heure de début, puis l’avance dans les contrôles de rappels de l’éditeur. Un début à 15 h avec 30 minutes d’avance déclenche l’alerte à 14 h 30, sans modifier le début réel ni la disponibilité de la tâche. Changer le début reprogramme l’alerte. Retirer l’heure l’arrête mais conserve l’avance choisie. Les dates sans heure ne déclenchent pas d’alerte, et les alertes anticipées déjà passées ne sont pas rattrapées. Les choix Envoyer/Ignorer, les réglages des rappels de début et l’autorisation de notifications restent applicables. Dans le navigateur/PWA, l’application doit toujours fonctionner ; cette option ne permet pas la réception lorsque le navigateur est fermé. Les anciennes versions ne programment pas cette alerte.

**Rappel anticipé** ajoute une alerte avant l’échéance. Dans la section Rappels de l’éditeur de tâche, choisissez 5, 15 ou 30 minutes, 1 heure, 1 jour, 2 jours ou 1 semaine avant. Désactivé par défaut, il nécessite une date avec une heure explicite ; le rappel habituel à l’échéance est conservé. Modifier l’échéance déplace aussi le rappel anticipé. Les jours et semaines conservent la même heure locale lors des changements d’heure. Si l’heure anticipée est déjà passée lors du réglage, aucune alerte de rattrapage n’est envoyée.

Ces alertes respectent Envoyer/Ignorer, les réglages des rappels d’échéance et l’autorisation de notification. Retirer l’heure d’échéance arrête leur programmation sans effacer le délai choisi. Mettez tous les appareils à jour ; les anciennes versions ne programment pas les rappels anticipés.

La **répétition du rappel** nécessite une heure d’échéance explicite. Choisissez 5, 10, 15, 30 ou 60 minutes entre les alertes, avec un maximum de huit rappels supplémentaires dans les deux heures suivant l’échéance. Les rappels ne se poursuivent pas indéfiniment jusqu’à l’achèvement. Désactiver la répétition ne désactive pas le premier rappel.

**Reporter (Snooze)** décale l’alerte actuelle. **Ignorer (Dismiss)** ferme la notification actuelle sans annuler les rappels suivants de la série. Pour arrêter les rappels de début/d’échéance d’une tâche et leurs répétitions sans modifier ses dates, choisissez **Rappels de début/d’échéance → Ignorer** dans l’éditeur de tâche.

**Paramètres → Notifications** propose un réglage par défaut pour les rappels de début/d’échéance : **Envoyer** ou **Ignorer**. Chaque tâche propose **Utiliser le réglage par défaut** (avec son effet actuel), **Envoyer** et **Ignorer**. Les nouvelles tâches suivent le réglage par défaut. Les tâches existantes conservent leur comportement jusqu’à ce que vous choisissiez explicitement le réglage par défaut. Au départ, celui-ci autorise les rappels.

Ignorer retire les rappels de début/d’échéance prévus et leurs répétitions sans effacer l’intervalle. Les rappels de révision, récapitulatifs quotidiens et alertes Pomodoro restent indépendants. Envoyer exige toujours une heure explicite, les notifications de tâche/début/échéance activées et l’autorisation de l’appareil.

Le réglage par défaut se synchronise avec le groupe **GTD**, et le choix individuel avec la tâche. Les interrupteurs de notification de l’appareil restent locaux. Mettez tous les appareils synchronisés à jour : les anciennes versions utilisent la dernière valeur envoyer/ignorer enregistrée, ne suivent pas les changements ultérieurs du réglage par défaut et peuvent perdre l’héritage lors de l’enregistrement d’une tâche.

### Pastille sur l’icône sur iPhone et iPad

Activez **Paramètres → Notifications → Pastille sur l’icône de l’app** pour afficher le nombre total de tâches dues aujourd’hui et en retard sur cet appareil. Cette option est désactivée par défaut, ne concerne que cet appareil et fonctionne indépendamment des rappels de tâches. Le compteur utilise les dates d’échéance, pas les dates de début, et exclut les tâches terminées, annulées, supprimées et de référence, ainsi que les tâches des projets archivés ou supprimés.

La pastille se met à jour après les modifications des tâches, à votre retour dans Mindwtr et à minuit, heure locale, tant que l’app fonctionne. Le nombre peut être périmé lorsque l’app est fermée ; les modifications d’un autre appareil apparaissent après leur synchronisation sur cet appareil. Si cela vous est demandé, autorisez les pastilles pour Mindwtr dans les Réglages iOS.

### Tester un rappel de tâche

1. Modifiez une tâche et fixez son **Échéance** à une heure dans quelques minutes. **Date seule** ne programme pas d’alerte à une heure précise.
2. Dans les rappels de début/d’échéance, choisissez **Envoyer**. Dans la version 1.3.6 et antérieures, désactivez **Ignorer les rappels**.
3. Touchez **Enregistrer**. Dans **Paramètres → Notifications**, activez les notifications de tâches et les rappels d’échéance. Sur iOS, autorisez aussi les notifications Mindwtr dans les réglages de l’appareil.
4. Attendez l’heure d’échéance. Si vous avez modifié la tâche sur un autre appareil, ouvrez Mindwtr sur ce téléphone pour synchroniser la nouvelle heure avant l’alerte.

Touchez le corps de la notification pour ouvrir cette tâche.

Les rappels sont planifiés sur le téléphone lui-même. Il n’existe aucun serveur de notifications push. Si vous terminez ou replanifiez une tâche sur un autre appareil (par exemple, en cochant une tâche quotidienne récurrente sur ordinateur), le téléphone met à jour ses alarmes dès que la modification y est synchronisée ; laissez donc le téléphone se synchroniser avant l’heure du prochain rappel (il suffit d’ouvrir l’application une fois).

### Autorisations

Assurez-vous que les notifications sont activées :
1. Accédez aux **Paramètres → Applications → Mindwtr** de l’appareil
2. Activez les **Notifications**
3. Autorisez les alertes et les sons selon vos préférences

### Rappels qui arrivent en retard sur Android

À partir d’Android 12, le système peut refuser l’autorisation de programmer des alarmes exactes. Sans elle, Android peut retarder les rappels ; il n’existe pas de limite d’une minute. Mindwtr affiche **Les rappels peuvent arriver en retard** dans **Paramètres → Notifications**, avec le bouton **Autoriser**. Pomodoro affiche sa propre explication sous l’interrupteur d’alerte à la fin du minuteur, avec une action pour ouvrir les paramètres Android. L’interrupteur détermine si vous recevez une alerte ; l’autorisation Android concerne sa ponctualité. Cette aide apparaît uniquement si les alertes Pomodoro sont activées et que l’autorisation manque.

Touchez **Autoriser** pour ouvrir l’écran d’autorisation Android de Mindwtr. Vous pouvez aussi y accéder par les **Paramètres → Applications → Mindwtr → Alarmes et rappels** de l’appareil. Dès que l’autorisation est accordée, Mindwtr replanifie ses rappels en alarmes exactes sans redémarrer l’application, et la ligne disparaît. Avant Android 12, la ligne n’apparaît pas, car toutes les alarmes y sont déjà exactes.

---

## Paramètres

### Général

- **Apparence** : Système, Clair, Sombre, Material 3 (clair), Material 3 (sombre), Encre électronique, Nord, Catppuccin Macchiato, Dracula, Gruvbox Light, Gruvbox Dark, Sépia ou OLED / Minuit. **Système (Clair / OLED Sombre)** utilise le thème clair normal en mode clair et le thème OLED en mode sombre. **OLED / Minuit** reste noir quel que soit le mode du système.
- **Langue** : anglais, chinois (simplifié), chinois (traditionnel), hindi, espagnol, arabe, français, portugais (Brésil), russe, allemand, japonais, persan, vietnamien, turc, coréen, italien, polonais, néerlandais, tchèque, suédois, danois, hongrois, ukrainien
- **Format de date** : Sur iOS, **Système** utilise les préférences compatibles de date courte grégorienne de l’appareil. Après les avoir modifiées, revenez dans Mindwtr pour actualiser les dates et l’aperçu des réglages. Un format choisi explicitement est prioritaire ; les formats non pris en charge utilisent le format régional.
- **Verrouillage de l’app** : demande le verrouillage de l’appareil (empreinte, visage ou code) quand vous ouvrez Mindwtr ou y revenez. Il protège ce que l’app affiche, pas la base de données du téléphone. Quand le verrouillage est activé, **Demander le déverrouillage** fixe combien de temps Mindwtr peut rester en arrière-plan avant de redemander : **Immédiatement** (par défaut), **Après 1 minute**, **Après 5 minutes** ou **Après 15 minutes**. Si vous ouvrez Mindwtr après l’avoir fermé, il demande toujours le déverrouillage. Ce réglage reste sur ce téléphone. Il n’est pas synchronisé, et la restauration d’une sauvegarde ne le modifie pas. Le verrouillage de l’app ne masque pas les rappels : ils peuvent afficher le titre et les notes de la tâche sur l’écran verrouillé. Pour masquer le texte sur iPhone et iPad, ouvrez **Réglages → Notifications → Mindwtr → Afficher les aperçus** dans les réglages du système et choisissez n’importe quelle option sauf **Toujours**. Sur Android, masquez le contenu sensible sur l’écran verrouillé dans les paramètres de notification du téléphone.

### Notifications

**Rappels de tâches :**
- Activez ou désactivez les notifications pour les échéances et les heures de début

**Résumé quotidien :**

Les résumés du matin et du soir ont leurs propres interrupteurs. Ils fonctionnent même si les **Rappels de tâches** sont désactivés ; l’autorisation de notification reste nécessaire.

- **Briefing matinal** : résumé des tâches à faire aujourd’hui, en retard et dans Focus
- **Revue du soir** : invitation à faire le point et à terminer la journée
- Configurez l’heure de chacun

**Revue hebdomadaire :**
- **Rappels** : recevez une notification hebdomadaire pour commencer votre revue
- **Heure/jour** : personnalisez le moment où vous souhaitez effectuer votre revue (par ex., vendredi à 16 h)

### GTD

Personnalisez le fonctionnement de Mindwtr pour votre flux de travail GTD :

**Fonctionnalités (facultatives) :**
- **Priorités** : afficher un indicateur de priorité sur les tâches
- **Matrice d’Eisenhower** : afficher les priorités comme les quatre quadrants d’Eisenhower et ajouter le regroupement par matrice à Focus (visible tant que Priorités est activé). Consultez [Matrice d’Eisenhower](/fr/use/eisenhower-matrix).
- **Estimations de temps** : ajouter un champ de durée pour la planification par blocs de temps. L’éditeur de tâche affiche les durées standard ainsi qu’un choix **Personnalisé**, où vous saisissez la vôtre, par exemple `2h30`. Aucun réglage ne permet de choisir les durées affichées.

**Archivage automatique :**
- Déplacez automatiquement les tâches Terminées vers Archivées après un nombre défini de jours (par défaut : 7 jours). Réduire le délai archive immédiatement les tâches déjà Terminées qui dépassent désormais la nouvelle limite. Sinon la vérification a lieu à chaque démarrage de l'application, et si vous corrigez la date d'achèvement d'une tâche à une date antérieure à la limite, elle est archivée aussitôt.
- Choisissez « Jamais » pour conserver indéfiniment les tâches achevées dans la liste Terminé

**Traitement de la Boîte de réception :**
- Sur mobile, le processus de traitement de la Boîte de réception reste fondé sur des cartes
- Les mêmes paramètres partagés peuvent masquer ou afficher le raccourci des 2 minutes, l’invite demandant d’abord le projet, la section des contextes et étiquettes, la section de planification et l’option de référence

**Mise en page de l’éditeur de tâche :**
- Touchez un champ pour basculer sa visibilité. Les champs masqués restent affichés lorsqu’ils ont une valeur, sauf **Statut**, qui reste masqué. Masquer Statut masque aussi son bouton sur les lignes de tâches et le cercle d’achèvement sur l’écran de tâche.
- Le statut et le projet ont une place fixe sous le titre. La liste les affiche en haut avec la mention **Dans l’en-tête**. Vous pouvez les masquer, mais vous ne pouvez pas les déplacer.
- Appuyez longuement sur la poignée de déplacement pour réorganiser les champs
- Déplacez les champs entre des sections telles que **Éléments de base**, **Planification**, **Organisation** et **Détails**
- Choisissez les sections réductibles ouvertes par défaut
- Les champs masqués peuvent être révélés avec **Plus de champs** sur l’écran de tâche
- **Aide à la disposition de l’éditeur** dans le menu **…** de l’écran de tâche explique où modifier cette mise en page.

**Gérer :**
- Utilisez **Paramètres → Gérer** pour modifier les **Domaines**, **Personnes**, **Contextes** et **Étiquettes** enregistrés
- C’est l’endroit le plus rapide pour nettoyer les doublons ou renommer les métadonnées réutilisables
- Consultez [Domaines et personnes](/fr/use/areas-people) pour savoir où créer des Domaines et des Personnes au moment de les attribuer

### Données et synchronisation

Consultez [Données et synchronisation](/fr/data-sync/) pour configurer la synchronisation.

**Moteur de synchronisation :**
- **Synchronisation infonuagique** : Dropbox dans les versions compatibles, ainsi qu’iCloud sous iOS lorsqu’il est disponible
- **Synchronisation par dossier/fichier** : synchronisation de fichiers à l’aide d’un fichier ou dossier JSON partagé (Google Drive, Syncthing, OneDrive, etc.)
- **Avancé / Serveur personnalisé** : WebDAV ou serveur Mindwtr Cloud auto-hébergé

**Autres options :**
- **Synchroniser** : déclencher manuellement la synchronisation
- **État de la dernière synchronisation** : afficher la date de la dernière synchronisation des données
- **Historique de synchronisation** : réduit par défaut ; touchez-le pour développer les entrées récentes
- **Exporter une sauvegarde** : enregistrer les données dans un fichier
- **Exporter un CSV Mindwtr** : enregistrer un fichier de tâches pour tableur, réimportable sans doublons
- **Exporter TaskNotes** : enregistrer un Markdown par tâche dans un ZIP pour le module TaskNotes d’Obsidian
- **Importation depuis Rappels Apple** : choisissez une liste Rappels et importez les rappels incomplets dans la Boîte de réception. Les rappels importés restent dans Rappels Apple, sauf si vous activez **Supprimer les rappels importés** ; ceux qui ont déjà été importés, qui sont terminés ou qui n’ont pas de titre sont ignorés. L’interrupteur **Importer automatiquement** lance l’importation à chaque ouverture de Mindwtr.
- **Options de synchronisation des paramètres** : choisissez les préférences à synchroniser entre les appareils (thème, langue/format de date, valeurs GTD par défaut, URL de calendriers externes, paramètres de l’IA et Filtres enregistrés). Les clés d’API, les URL de points de terminaison d’IA personnalisés (y compris celui de la reconnaissance vocale), les paramètres de requête supplémentaires et les chemins de modèles locaux ne sont jamais synchronisés. Un point de terminaison personnalisé se saisit une fois sur chaque appareil.

**Options GTD :**
- **Limite de tâches Focus** : choisissez combien de tâches peuvent être marquées pour le Focus du jour.

### Avancé

**Assistant IA :**
- Assistant facultatif avec votre propre clé pour clarifier et décomposer les tâches

**Calendrier (ICS/iCal) :**
- **Ajouter un calendrier** : saisissez un nom et une URL
- **Activer/Désactiver** : basculez la visibilité de chaque calendrier
- **Retirer** : supprimez un abonnement
- **Tester** : vérifiez que le calendrier se charge correctement

### À propos

- Numéro de version
- Rechercher les mises à jour
- **Envoyer des commentaires** pour les rapports de bogues, les demandes de fonctionnalités ou d’autres remarques lorsque la version permet l’envoi de commentaires. Vous pouvez indiquer une adresse e-mail si vous souhaitez recevoir une réponse.
- Liens vers le site web et GitHub
- Lien vers la politique de confidentialité

---

## Voir aussi

- [Installation mobile](/fr/start/mobile-installation)
- [Raccourcis Apple](/fr/power-users/apple-shortcuts)
- [Données et synchronisation](/fr/data-sync/)
- [Le flux de travail GTD dans Mindwtr](/fr/use/gtd-workflow)

## Créer un projet à partir d’une liste {#checklist-project-conversion}

La création d’un projet peut transformer une liste en tâches sur demande explicite. L’option est décochée par défaut. Voir [conversion d’une liste en projet](./desktop#checklist-project-conversion) pour les données transférées, les restrictions et l’annulation.

## Ajouter un élément de la boîte de réception à une liste {#inbox-to-checklist}

Dans le menu **Organiser** d’un élément de la boîte de réception (balayez la ligne vers la gauche), choisissez **Ajouter à la liste de contrôle…** puis une tâche. Cela fonctionne comme sur ordinateur : l’élément devient une entrée non cochée, l’élément de la boîte de réception part à la corbeille et **Annuler** rétablit les deux. Voir [Ajouter un élément de la boîte de réception à une liste](./desktop#inbox-to-checklist) pour savoir quels éléments sont acceptés.

Les sélecteurs de projet affichent d’abord les projets actifs, puis les projets Un jour et En attente sous l’en-tête **Un jour / En attente**.

## Actions de rappel Siri (à venir)

Sous iOS 27, **Create Mindwtr Reminder** ouvre Mindwtr et enregistre une tâche dans la boîte de réception. Donnez-lui un titre et, si vous le souhaitez, une échéance. **Change Mindwtr Reminder Due Date** permet de définir ou d’effacer l’échéance d’une tâche de la boîte de réception. Si vous l’avez déplacée dans un projet, modifiez la date dans Mindwtr. Le verrouillage de l’application doit être désactivé pour ces deux actions. Pour modifier une échéance, gardez Mindwtr au premier plan afin que Siri puisse trouver la tâche.
