# Raccourcis clavier sur ordinateur

Mindwtr sur ordinateur permet une utilisation centrée sur le clavier avec les préréglages Standard (façon Gmail ou Todoist), Vim et Emacs. Appuyez sur `?` dans l’application pour afficher l’aide correspondant au préréglage actif.

## Prise en main rapide

- Dans la version de développement, utilisez `Alt+←` pour revenir en arrière et `Alt+→` pour avancer dans la fenêtre Mindwtr active. Les boutons Précédent et Suivant de la souris parcourent le même historique.
- utilisez **Copier le titre** dans le menu **Autres options** d’une tâche, ou appuyez sur `Ctrl+C` / `Cmd+C` lorsqu’une tâche est surlignée. Si plusieurs tâches sont sélectionnées, le raccourci copie leurs titres, un par ligne. Un message confirme la copie ; la copie du texte sélectionné ou du texte dans un éditeur fonctionne toujours normalement.
- Choisissez le préréglage dans **Paramètres -> Avancé -> Clavier et fenêtre -> Raccourcis clavier**.
- Appuyez sur `?` pour afficher la fiche des raccourcis actifs. Elle se termine par un tableau de la syntaxe d’ajout rapide qui recense tous les jetons (`/start:`, `/note:`, `@context`, `+Project`, …).
- Utilisez `/` pour rechercher.
- Utilisez `gi` pour la Boîte de réception, `gn` pour les Prochaines actions et `gf` pour Focus dans les modes Standard et Vim.
- Utilisez `a` pour ajouter une tâche lorsque Mindwtr a le focus. La touche tient compte du contexte : dans un projet, la boîte de dialogue d’ajout s’ouvre avec ce projet déjà sélectionné, et dans les vues dotées d’un champ d’ajout intégré, c’est ce champ qui reçoit le focus.
- Utilisez `j` et `k` pour déplacer la sélection, puis `Enter` pour ouvrir la tâche sélectionnée.
- Dans Projets, utilisez → depuis la barre latérale principale pour accéder à la liste des projets, ↑/↓ pour choisir un projet, puis → pour accéder à ses tâches. En mode Vim, utilisez `l`, `j`/`k`, puis `l`. Utilisez ← ou `h` pour revenir des tâches à la liste des projets, puis à nouveau pour revenir à la barre latérale principale. Tab permet aussi d’atteindre les projets, même dans une fenêtre étroite.
- En mode Standard, utilisez `e` pour terminer, `x` pour sélectionner des tâches en vue d’actions groupées, `F2` pour la renommer, `Shift+Enter` pour modifier, `#` pour supprimer et `z` pour annuler.
- Dans tous les modes, utilisez `S` (Shift+S) pour ajouter la tâche sélectionnée au focus du jour ou l’en retirer.
- En mode Vim, utilisez `e` pour modifier, `x` pour basculer l’état terminé et `dd` pour supprimer.
- `yy` copie le titre de la tâche sélectionnée ; `yi` copie son titre et sa description en texte brut. Sans description, `yi` copie uniquement le titre. Ces raccourcis fonctionnent en mode Vim, hors des champs de texte et des boîtes de dialogue.
- Utilisez `Ctrl+Z` ou `Cmd+Z` pour annuler la dernière tâche terminée ou supprimée, quel que soit le préréglage.
- Utilisez `Ctrl+Shift+Z` ou `Cmd+Shift+Z` pour rétablir ce que vous venez d'annuler, quel que soit le préréglage. En mode Vim, `u` annule aussi et `Ctrl+R` rétablit. Si la tâche a changé après l'annulation, le rétablissement la laisse telle quelle et vous le signale.
- Utilisez `Shift+↑` ou `Shift+↓` pour étendre la sélection et `Ctrl+A` ou `Cmd+A` pour sélectionner toutes les tâches de la liste, quel que soit le préréglage. `Esc` efface la sélection. En mode Vim, `V` démarre une sélection par lignes que `j`, `k`, `gg` et `G` étendent. Avec des tâches sélectionnées, terminer, supprimer et les touches `s` agissent sur toutes, avec annulation, et `.` mène à la barre de sélection. `Shift+J` ou `Shift+K` (ou `Alt+↑` ou `Alt+↓`) déplacent ensemble les tâches sélectionnées.
- Utilisez `Shift+K` ou `Shift+J` (Standard et Vim) ou `Alt+↑` ou `Alt+↓` (quel que soit le préréglage ; `Option` sur Mac, où `Ctrl+Cmd+↑` et `Ctrl+Cmd+↓` fonctionnent aussi) pour monter ou descendre la tâche sélectionnée. Cela fonctionne dans un projet trié par Par défaut, dans le Focus du jour, dans une colonne du Tableau et dans la liste des projets. À la fin d'une section de projet, la tâche passe dans la section suivante. Maintenez la touche pour continuer à la déplacer, et appuyez sur `Ctrl+Z` ou `Cmd+Z` pour la remettre en place. Dans une liste triée, rien ne bouge et un message l'indique.
- Appuyez sur `o` pour ajouter une tâche sous la tâche sélectionnée et sur `O` pour en ajouter une au-dessus (Standard et Vim). En mode Emacs, appuyez sur `Ctrl+O`. Dans un projet trié par Par défaut, un champ de titre s'ouvre sur place, dans la même section, et accepte la syntaxe d'ajout rapide. `Entrée` enregistre et ouvre le champ suivant en dessous, et `Échap` ferme le champ. Ailleurs, les touches ouvrent l'ajout rapide avec le projet et la section de la tâche déjà remplis.
- Utilisez `s` suivi d’une lettre pour définir le statut de la tâche sélectionnée : `si` Boîte de réception, `sn` Prochaine action, `sw` En attente, `ss` Un jour, `sd` Terminé, `sa` Archivé. Une notification confirme la modification et propose de l’annuler.
- Utilisez `Insert` pour atteindre le champ d’ajout de tâche ; l’ajout rapide s’ouvre dans les vues qui n’en ont pas.
- Utilisez `Ctrl+Shift+L` / `Cmd+Shift+L` pour verrouiller Mindwtr lorsque le verrouillage de l’app est activé (Windows et macOS, à partir de v1.3.8). Cela fonctionne aussi dans les champs de texte.
- Appuyez sur `1` à `9` (hors de tout champ de texte) pour choisir un domaine selon son ordre dans la barre latérale, et sur `0` pour supprimer le filtre de domaine ; le raccourci `Shift+A` suivi du chiffre fonctionne toujours aussi. La touche `a` seule ajoute une tâche dans le contexte actuel.
- Utilisez `Ctrl+F` / `Cmd+F` dans tous les modes pour placer le curseur dans le champ de filtre de la vue actuelle. Dans Priorités, le panneau de filtres s'ouvre d'abord. `Échap` revient à la liste.
- Utilisez `gP` (Standard et Vim) ou `Alt+Shift+P` (Emacs) pour ouvrir le projet de la tâche sélectionnée. La tâche y est sélectionnée et mise en évidence.
- Utilisez `g1`-`g9` (Standard et Vim) ou `Alt+1`-`Alt+9` (Emacs) pour ouvrir vos recherches enregistrées dans l'ordre de la barre latérale. Les chiffres seuls changent toujours de domaine.
- Utilisez `Ctrl+Shift+N` / `Cmd+Shift+N` dans tous les modes pour commencer un nouveau projet.
- Repliez la section ou le groupe qui contient la tâche sélectionnée. En mode Vim, `za` la replie ou la déplie, `zo` et `zc` l'ouvrent et la ferment, et `zR` et `zM` ouvrent et ferment toutes les sections. En modes Standard et Emacs, `[` et `]` la ferment et l'ouvrent, et `{` et `}` ferment et ouvrent toutes les sections. Cela fonctionne pour les sections de projet et pour les groupes de Priorités, Un jour et Prochaines actions.
- Le menu de tâche (`.`) propose aussi Étiquettes… (`g`), Estimation du temps… (`i`), Récurrence… (`y`), Rappels… (`b`), Description… (`h`), Créer un projet à partir de la tâche (`j`) et Heure de fin… (`l`). Les éléments de l'éditeur ouvrent l'éditeur de tâche sur ce champ. Heure de fin… indique quand une tâche ouverte a été faite, ou modifie l'heure de fin d'une tâche terminée.
- Utilisez `Ctrl+Alt+S` pour lancer une synchronisation manuelle sur ordinateur.
- Dans le menu contextuel ouvert par clic droit ou `Shift+F10` : ↑/↓ parcourent les éléments, → ouvre un sous-menu et ← revient en arrière, Entrée active l’élément (dans un panneau de sous-menu, Entrée enregistre la valeur et ferme le menu), Échap ferme le menu et rend le focus à la tâche.

Les raccourcis susceptibles d’entrer en conflit avec la saisie sont ignorés lorsque vous écrivez dans un champ modifiable.

Le guide pour ordinateur reste la référence pour les tableaux de raccourcis à jour, la personnalisation de l’ajout rapide, les remarques sur le clavier et les cas particuliers.

## Ajout rapide global

Modifiez ou désactivez le raccourci global d’ajout rapide dans **Paramètres -> Général -> Saisie**. Les raccourcis globaux dépendent des autorisations de la plateforme et du mode d’installation.

Le raccourci global d’ajout rapide diffère de `a`, qui ne fonctionne que dans l’application. Le raccourci global peut être déclenché depuis d’autres applications ; `a` ne fonctionne que lorsque Mindwtr a le focus et que vous n’écrivez pas dans un champ texte.

## Voir aussi

- [Guide pour ordinateur](/fr/use/desktop)
- [Bien démarrer](/fr/start/getting-started)
