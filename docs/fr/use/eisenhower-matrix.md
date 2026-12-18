# Matrice d’Eisenhower

La matrice d’Eisenhower trie le travail selon deux questions : est-ce important, et est-ce urgent ? Mindwtr peut lire la priorité d’une tâche comme l’une des quatre réponses. C’est une façon facultative de voir vos prochaines actions.

La matrice est **désactivée** par défaut.

---

## L’activer

1. Vérifiez que **Priorité des tâches** est activé. Sur ordinateur, ce réglage se trouve dans **Paramètres → GTD → Fonctionnalités**. Sur iOS et Android, affichez le champ Priorité dans **Paramètres → GTD → Éditeur de tâche**.
2. Ouvrez **Paramètres → GTD → Fonctionnalités** et activez **Matrice d’Eisenhower**. L’interrupteur n’apparaît que si Priorité des tâches est activé.
3. Dans **Focus**, ouvrez **Grouper** (sur téléphone : le bouton des options d’affichage, puis **Grouper**) et choisissez **Matrice d’Eisenhower**.

Si vous désactivez Priorité des tâches, la matrice se désactive aussi.

## Correspondance entre priorités et quadrants

Tant que la matrice est activée, chaque endroit de l’app qui affiche une priorité affiche à la place le nom du quadrant. Le champ s’appelle toujours **Priorité**.

| Priorité | Quadrant | Que faire |
|---|---|---|
| Urgente | **Important et urgent** | À faire en premier. |
| Haute | **Important, pas urgent** | Planifiez un moment pour elles. |
| Moyenne | **Urgent, pas important** | Faites-les vite ou déléguez-les. |
| Basse | **Ni l’un ni l’autre** | Abandonnez-les ou gardez-les pour plus tard. |

::: warning Tâches déjà en priorité Moyenne
Une tâche qui a déjà la priorité Moyenne s’affiche comme **Urgent, pas important** dès que vous activez la matrice. Parcourez ces tâches une fois et déplacez celles qui doivent aller ailleurs.
:::

### Tâches sans priorité

Une tâche sans priorité va dans **Urgent, pas important** quand elle est dans Aujourd’hui : due aujourd’hui, en retard ou commençant aujourd’hui (les dates de début comptent tant que Focus les inclut). Toute autre tâche sans priorité va dans **Ni l’un ni l’autre**.

Une priorité que vous définissez l’emporte toujours sur les dates. Une tâche Basse due aujourd’hui reste dans **Ni l’un ni l’autre**.

## Placer une tâche dans un quadrant

- **Sélecteur de priorité** : chaque choix affiche le nom de son quadrant et un sens en une ligne.
- **Ajout rapide** : tapez un jeton de quadrant. Le jeton ne fonctionne que si la matrice est activée ; sinon, il reste dans le titre.

  | Jeton | Quadrant | Priorité enregistrée |
  |---|---|---|
  | `/q1` | Important et urgent | Urgente |
  | `/q2` | Important, pas urgent | Haute |
  | `/q3` | Urgent, pas important | Moyenne |
  | `/q4` | Ni l’un ni l’autre | Basse |

  `/priority:<level>` fonctionne toujours et l’emporte si vous tapez les deux.
- **Glisser sur ordinateur** : dans la grille 2×2, faites glisser une tâche par sa poignée vers un autre quadrant. Seule la priorité change. Les dates, le statut et tout le reste restent tels quels. Un dépôt sur **Ni l’un ni l’autre** définit Basse.

## Ce que Focus affiche

Avec **Grouper → Matrice d’Eisenhower**, Focus réunit Aujourd’hui et Prochaines actions dans une seule section **Prochaines actions** et la divise en quatre quadrants. L’en-tête de chaque quadrant porte une courte note sur ce qu’il faut en faire.

- Dans une fenêtre de bureau large, les quadrants forment une grille 2×2, et chacun défile seul. Un quadrant vide indique comment le remplir.
- Dans une fenêtre étroite et sur téléphone, les quadrants s’empilent en groupes que vous pouvez replier. Les quadrants vides sont masqués.
- Le **Focus du jour** reste en haut. **À revoir** et **À venir** restent en dessous.
- Les filtres, le tri et les filtres Focus enregistrés fonctionnent comme d’habitude. Un widget affiche un filtre enregistré avec ce regroupement sous forme de liste simple.

## Autres appareils, anciennes versions, MCP et exports

- L’interrupteur se synchronise avec vos autres réglages GTD quand la synchronisation des réglages GTD est activée.
- Un appareil sous Mindwtr 1.4.0 ou antérieur affiche les noms de priorité simples et ne propose pas le regroupement par matrice. Quand cet appareil enregistre ses réglages, votre appareil plus récent garde son regroupement par matrice.
- MCP, les exports CSV et JSON et le texte de tâche partagé utilisent toujours les noms de priorité simples (`low`, `medium`, `high`, `urgent`). La valeur enregistrée ne change jamais ; seul le nom affiché dans l’app change.

## Place dans GTD

GTD choisit la prochaine action selon le contexte, le temps disponible, l’énergie, puis la priorité. La matrice donne des mots plus clairs à cette dernière étape. Utilisez-la après avoir filtré Focus sur ce que vous pouvez faire ici et maintenant. Continuez à capturer, clarifier et revoir comme avant. Les tâches dans **Ni l’un ni l’autre** sont de bonnes candidates pour Un jour/Peut-être lors de votre prochaine revue hebdomadaire.

## Pages associées

- [Flux GTD : Comment Focus trie les actions disponibles](/fr/use/gtd-workflow#comment-focus-trie-les-actions-disponibles)
- [Focus Pomodoro](/fr/use/pomodoro-focus)
