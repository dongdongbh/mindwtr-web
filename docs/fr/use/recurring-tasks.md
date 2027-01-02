# Tâches récurrentes

Utilisez les tâches récurrentes pour les activités qui doivent revenir après leur achèvement : revues, corvées, routines, renouvellements et entretien.

La récurrence se règle dans l’éditeur de tâche. Si vous utilisez la capture rapide, créez d’abord la tâche, puis ouvrez-la pour la modifier.

## Configurer une tâche récurrente

1. Ouvrez la tâche.
2. Modifiez-la.
3. Repérez le champ **Récurrence** dans la section de planification.
4. Choisissez **Quotidienne**, **Hebdomadaire**, **Mensuelle** ou **Annuelle**.
5. Ajustez les détails de la répétition.
6. Enregistrez la tâche.

Les commandes de récurrence apparaissent dans l’éditeur sur ordinateur et mobile.

## Options de répétition

| Option | Utilisation |
| --- | --- |
| **Quotidienne** | Habitudes et routines quotidiennes. |
| **Hebdomadaire** | Revues hebdomadaires, réunions, courses ou entretien. |
| **Mensuelle** | Factures, revues mensuelles, abonnements ou listes mensuelles. |
| **Annuelle** | Renouvellements, impôts, inscriptions et anniversaires. |

Chaque type propose **Répéter tous les** pour sauter des intervalles, par exemple toutes les 2 semaines ou tous les 3 mois.

Les tâches hebdomadaires peuvent cibler des jours précis. Les tâches mensuelles peuvent revenir un jour de chaque mois ou plusieurs jours de votre choix (comme le 1er et le 16), ou employer **Personnalisée** pour des motifs comme un jour précis de la semaine ou le dernier jour du mois.

Pour répéter une tâche le dernier jour du lundi au vendredi de chaque mois, choisissez **Personnalisée → Dernier → Jour de semaine (lun.–ven.)**. Les week-ends sont exclus, mais les jours fériés ne sont pas pris en compte. Si vous synchronisez plusieurs appareils, mettez-les tous à jour avant d’utiliser ce motif.

## Seulement certains mois

Une répétition quotidienne, hebdomadaire ou mensuelle peut sauter une partie de l'année. Sur ordinateur, ouvrez les réglages de répétition et cochez **Uniquement ces mois-ci**. Sur iPhone, iPad et Android, ouvrez les réglages de répétition de la tâche, choisissez **Tous les jours**, **Hebdomadaire** ou **Mensuel**, puis activez **Uniquement ces mois-ci**. Choisissez ensuite les mois. Par exemple, choisissez **Tous les jours** avec janvier pour une tâche à faire chaque jour de janvier, ou **Hebdomadaire** le samedi avec juillet pour une tâche d'été. Le mois de la date de la tâche est sélectionné d'abord. Au moins un mois doit rester sélectionné. Pour répéter de nouveau chaque mois, désactivez l'option.

Mindwtr saute les autres mois. Une tâche quotidienne limitée à janvier que vous terminez le 31 janvier revient le 1er janvier de l'année suivante. **Se termine** arrête toujours la série à sa date ou après son nombre de fois. Une répétition ne peut pas encore être limitée aux années paires ou impaires, comme chaque jour de janvier en 2027, 2029 et 2031.

Mettez à jour tous vos appareils avant d'utiliser cette option. Mindwtr 1.4.0 et les versions antérieures gardent les mois lors de la plupart des modifications, mais leur boîte de dialogue mensuelle **Personnalisée** les supprime, et si l'une d'elles termine la tâche, la tâche suivante se répète tous les mois.

## Mois courts et fin de mois

Les répétitions mensuelles et annuelles mémorisent comme ancre le jour du mois défini à l’origine. Quand un mois est trop court, la date se déplace sur son dernier jour, puis revient à l’ancre dès qu’un mois plus long revient.

- Une tâche ancrée au 30 tombe le 28 février, puis revient au 30 en mars.
- Pour répéter le dernier jour de chaque mois, placez la première date au **31** de n’importe quel mois. Une ancre au 31 tombe sur le véritable dernier jour de chaque mois : 30 septembre, 31 octobre, 30 novembre, 28 février.

L’ancre provient de la date définie : une tâche créée pour le 30 septembre reste au 30 — elle ne saute pas au 31 octobre. Les répétitions après achèvement calculent chaque date suivante à partir du jour où vous avez terminé la tâche et n’ont donc pas d’ancre fixe.

## Calendrier fixe ou répétition après achèvement

Par défaut, Mindwtr conserve un calendrier fixe. Utilisez-le pour les échéances et engagements qui doivent rester liés au calendrier.

Exemples :

- Payer le loyer tous les mois.
- Vérifier les finances le premier samedi.
- Renouveler l’assurance chaque année.

Activez **Répéter après achèvement** lorsque la prochaine tâche doit dépendre de la date à laquelle vous terminez l’actuelle.

Exemples :

- Arroser les plantes 3 jours après le dernier arrosage.
- Nettoyer les filtres 2 semaines après leur nettoyage.
- Relancer 1 mois après la relance précédente.

Pour une nouvelle tâche, indiquez la date à laquelle vous voulez la faire pour la première fois et laissez la tâche ouverte. Vous n’avez pas besoin de la marquer comme terminée pour lancer la répétition. Marquez-la comme terminée seulement quand vous l’avez faite : Mindwtr compte l’intervalle à partir de ce jour. Par exemple, une tâche qui se répète tous les 60 jours a sa première date le 17 janvier. Si vous la terminez ce jour-là, la prochaine tombe le 18 mars. Si vous la terminez le 20 janvier, la prochaine tombe le 21 mars. Si vous la terminez avant sa date, Mindwtr compte à partir de cette date, et la prochaine reste donc au 18 mars.

La date de début est le jour où la tâche apparaît pour la première fois. Mindwtr n’y ajoute pas l’intervalle. Si vous avez déjà fait la tâche une fois, par exemple le 18 novembre, faites un clic droit sur le bouton de fin (sur mobile, appuyez longuement sur **Terminé**) et choisissez ce jour comme date d’achèvement. La prochaine tâche commence alors le 17 janvier. Une date sans heure n’envoie une notification que si vous définissez une heure dans **Paramètres → Notifications → Rappels de début sans heure**.

Sur ordinateur, iPhone et iPad, les réglages de répétition affichent aussi un aperçu de la prochaine date. Avec **Répéter après achèvement**, l’aperçu montre la prochaine date que vous obtiendriez en terminant la tâche aujourd’hui. Une fois la date de la tâche passée, cet aperçu avance d’un jour chaque jour. La date de la tâche elle-même ne change pas. À partir de la version 1.4.2, cet aperçu s’appelle **Si terminée aujourd’hui, prochaine date**.

Lorsque cette répétition choisit aussi des jours de semaine ou un jour du mois, la prochaine tâche tombe le premier jour correspondant de la dernière semaine ou du dernier mois de l’intervalle. Si vous terminez un mardi une tâche « toutes les 2 semaines le dimanche », elle revient le dimanche de la semaine suivante, pas le dimanche immédiatement à venir.

Si vous avez terminé une tâche plus tôt mais ne la marquez comme terminée que plus tard, renseignez plutôt l’heure réelle : faites un clic droit sur le bouton de fin sur ordinateur ou un appui long sur **Terminé** dans le menu de statut mobile. La prochaine occurrence sera planifiée depuis l’heure d’achèvement réelle.

## Ignorer une occurrence

Pour une tâche récurrente à calendrier fixe avec une date de début, d’échéance ou de révision, ouvrez son menu et choisissez **Ignorer cette occurrence**. Mindwtr archive cette occurrence sans la marquer comme terminée, puis crée la prochaine tâche prévue. Si la série a atteint sa limite, aucune nouvelle tâche n’est créée. Vous pouvez ignorer d’autres dates manquées de la même manière.

Une tâche réglée sur **Répéter après achèvement** ne peut pas être ignorée ainsi, car sa prochaine date dépend de l’achèvement de la tâche actuelle.

## Fin d’une récurrence

Utilisez **Se termine** pour arrêter la série :

| Réglage | Signification |
| --- | --- |
| **Jamais** | Continue à créer la tâche suivante après chaque achèvement. |
| **À une date** | S’arrête lorsque la prochaine occurrence dépasserait la date choisie. |
| **Après** | S’arrête après le nombre d’occurrences choisi. |

## Aperçu dans le calendrier

Mindwtr conserve une seule tâche active par série récurrente. La prochaine tâche réelle est créée lorsque vous terminez la tâche actuelle ou ignorez une occurrence à calendrier fixe.

Activez **Voir les occurrences à venir dans le calendrier** pour obtenir un aperçu de planification de la série. Le calendrier affiche chaque occurrence dans la plage visible (mois, semaine ou planning) — une tâche quotidienne remplit chaque jour visible. Ces aperçus facilitent l’anticipation, mais ne constituent pas des tâches actives supplémentaires.

## Effet de l’achèvement

Lorsque vous terminez une tâche récurrente, Mindwtr crée la suivante avec le même titre, projet, domaine, contextes, tags, notes, rappels et autres détails. Les éléments de liste de contrôle sont réinitialisés.

Si la tâche possède une échéance, une date de début ou une date de revue, Mindwtr les avance selon la règle de récurrence. Les valeurs sans heure restent sans heure.

Si une date de début et une échéance sont définies, la répétition suit l’échéance et conserve l’écart avec la date de début. Par exemple, une répétition les jours ouvrés avec un début un jour avant l’échéance peut produire un début le dimanche pour une échéance le lundi. Pour une routine qui doit commencer en semaine sans échéance, utilisez uniquement une date de début.

Avant v1.3.5, une tâche à calendrier fixe avec une date de début et sans échéance avançait d’un intervalle après un achèvement tardif, même si la date suivante était déjà passée. À partir de v1.3.5, un achèvement tardif saute les occurrences manquées tout en conservant le rythme d’origine. Une date de début sans heure peut tomber le jour de l’achèvement ; si elle comporte une heure, celle-ci doit être postérieure à l’heure d’achèvement. **Ignorer cette occurrence** continue d’avancer d’un seul intervalle. Activez **Répéter après achèvement** pour calculer la prochaine occurrence à partir de l’achèvement : si vous terminez une tâche quotidienne aujourd’hui, la suivante est prévue pour demain. Aucun des deux modes ne termine ni ne supprime une tâche inachevée à minuit. Les dates de début, d’échéance et de revue conservent leurs écarts lorsqu’elles avancent.

La tâche suivante reste hors de Focus et des Prochaines actions jusqu’à sa date. Une date de début future la reporte comme d’habitude ; sans date de début, une tâche récurrente est reportée jusqu’à sa prochaine date, la plus proche entre son échéance et sa date de revue. Une occurrence prévue pour un jour futur reste donc hors de ces listes. Les occurrences reportées restent visibles dans **Projets** et la **Recherche**.

Cette règle s’applique à toute tâche récurrente dès sa création, et pas seulement à l’occurrence suivante après un achèvement. Une tâche ponctuelle avec une échéance reste visible avant sa date pour que vous puissiez vous y mettre en avance, tandis qu’une tâche récurrente traite cette même date comme le jour où elle doit réapparaître — deux tâches partageant la même échéance peuvent donc se comporter différemment dans Focus lorsque l’une d’elles se répète. Pour faire apparaître une tâche récurrente avant sa date, donnez-lui une date de début : elle apparaît dans Focus et les Prochaines actions à partir de ce jour tout en conservant son échéance.

Les tâches récurrentes ordinaires avec une liste proposent **Réinitialiser la liste pour la prochaine occurrence**, activé par défaut, dans son éditeur. Désactivez cette option pour conserver les cases cochées ou non à la prochaine occurrence, même si vous en ignorez une. Ce réglage ne modifie pas la liste actuelle. Chaque occurrence reçoit une copie indépendante ; les modifications ultérieures ne changent pas les autres occurrences déjà créées. Cocher toute la liste ne termine pas automatiquement une routine ordinaire. Les tâches en mode liste sont toujours réinitialisées. Mettez à jour toutes les applications et le serveur auto-hébergé : les anciennes versions peuvent perdre ce réglage ou réinitialiser la progression lors de la répétition.

## Pages associées

- [Flux GTD dans Mindwtr](/fr/use/gtd-workflow)
- [Revue quotidienne](/fr/use/daily-review)
- [Intégration du calendrier](/fr/use/calendar-integration)
