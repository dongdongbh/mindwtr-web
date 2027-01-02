# Liens Markdown

Mindwtr prend en charge les liens Markdown internes pour renvoyer à des tâches et des projets depuis les notes.

## Syntaxe prise en charge

Utilisez les identifiants Mindwtr stables plutôt que les titres en clair :

```md
[[task:task-id|Quarterly review]]
[[project:project-id|Website launch]]
```

- Les liens `task:` pointent vers une tâche par son identifiant.
- Les liens `project:` pointent vers un projet par son identifiant.
- Le texte après `|` est le libellé affiché dans l’éditeur et l’aperçu.

Lors du rendu, Mindwtr normalise aussi ces jetons en liens Markdown ordinaires :

```md
[Quarterly review](mindwtr://task/task-id)
[Website launch](mindwtr://project/project-id)
```

## Copier le lien ou l’ID d’une tâche

Sur mobile, ouvrez une tâche existante depuis n’importe quelle liste, y compris Focus, puis touchez **…** dans l’en-tête des détails pour accéder aux deux actions de copie. Elles sont aussi disponibles pour les tâches en lecture seule.

Choisissez **Copier le lien de la tâche** ou **Copier l’ID de la tâche** dans le menu de tâche sur ordinateur ou mobile. La copie ne modifie aucune donnée et n’enregistre pas les modifications en cours dans l’éditeur. Le lien ouvrant l’application utilise ce format :

```text
mindwtr://open?task=task-id
```

Ouvrez-le depuis une autre application pour retrouver cette tâche précise dans Mindwtr, même si Mindwtr est fermé. La bibliothèque actuelle doit déjà contenir la tâche. Il s’agit d’une référence, pas d’un lien de partage public : aucun contenu n’est envoyé et aucun accès à vos données n’est accordé. **Copier l’ID de la tâche** fournit l’identifiant pour les scripts ou une connexion API/MCP déjà autorisée. Les références Markdown internes ci-dessus gardent leur propre format.

## Créer des liens

Dans un champ Markdown compatible, saisissez `[[` puis commencez votre recherche.

- La recherche porte sur les titres de tâches et de projets.
- Sur ordinateur, une fenêtre de suggestions flotte près du curseur et passe au-dessus de celui-ci si l’espace manque.
- Sur mobile, les mêmes suggestions apparaissent dans un panneau au-dessus du clavier.
- L’éditeur de tâche exclut la tâche en cours pour éviter qu’elle ne pointe vers elle-même par accident.
- Les liens insérés utilisent toujours le jeton stable `[[task:...|label]]` ou `[[project:...|label]]`.
- Les fragments et blocs de code restent inchangés.

## Emplacements compatibles

- Descriptions de tâches sur ordinateur et mobile
- Notes de projets sur ordinateur et mobile
- Aperçus en lecture seule, détails de tâche développés et rendu « Détails activés » de Focus et des listes sur ordinateur
- Aperçu dans les éditeurs de tâche et de projet sur mobile

## Ce que les liens ne font pas

- Les liens Markdown ne sont que des références de navigation.
- Ils ne créent pas de graphe de dépendances, ne terminent pas automatiquement les tâches liées et ne synchronisent pas l’état des listes de contrôle entre les tâches.

## Comportement de la navigation

- Les liens vers des tâches existantes ouvrent la vue Mindwtr correspondante et mettent la tâche en évidence.
- Les liens vers des projets existants ouvrent la vue Projets et sélectionnent le projet.
- Les liens externes acceptent toujours `http`, `https`, `mailto`, `tel`, `upnote`, `obsidian`, `message` et `x-devonthink-item`.

## Éléments supprimés

Si la tâche ou le projet lié a été supprimé :

- Mindwtr affiche le libellé barré ;
- sur ordinateur, une action **Restaurer** apparaît lorsque l’élément supprimé existe encore comme tombstone dans les données locales ;
- si le tombstone n’existe plus, le lien reste un libellé de suppression non interactif.

## Exemple

```md
Prepare launch notes for [[project:project-123|Website launch]]

- [ ] Draft intro copy
- [ ] Review [[task:task-456|homepage checklist]]
```

## Documentation associée

- [Intégration Obsidian](/fr/power-users/obsidian)
- [API principale](/fr/developers/core-api)

## Liens UpNote

Vous pouvez ajouter un lien vers une note UpNote avec **Ajouter un lien**, ou utiliser un lien Markdown explicite dans la description d’une tâche ou les notes d’un projet :

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr ouvre le lien uniquement lorsque vous cliquez ou appuyez dessus. UpNote doit être installé sur cet appareil. En cas d’échec, Mindwtr propose **Copier le lien** pour conserver l’adresse d’origine. Mindwtr enregistre le lien ; UpNote gère la note et sa synchronisation.

## Raccourci sur ordinateur

À partir de v1.3.8, survolez une tâche ou placez le focus clavier sur ses actions pour afficher **Copier le lien de la tâche**. L’icône de chaîne copie le lien existant qui ouvre l’application, sans ouvrir ni sélectionner la tâche. Le menu propose toujours le lien et l’identifiant brut.

## Liens Obsidian

À partir de v1.3.8, les descriptions de tâches et les notes de projets acceptent aussi les liens explicites vers Obsidian. Obsidian doit être installé sur l’appareil ; cliquez ou touchez le lien pour ouvrir la note.

```markdown
[Note](obsidian://open?vault=Obsidian%20Vault&file=Folder%2FNote)
```

## Liens vers Apple Mail et DEVONthink

À partir de v1.4.1, les descriptions de tâches et les notes de projets ouvrent aussi les liens vers un e-mail dans Apple Mail (`message://`) et vers un élément dans DEVONthink (`x-devonthink-item://`). Une application de l’appareil doit pouvoir ouvrir le lien. Sinon, Mindwtr propose **Copier le lien**. **Ajouter un lien** accepte aussi ces liens.

```markdown
[Email](message://%3CMESSAGE_ID%3E)
[Document](x-devonthink-item://ITEM_ID)
```
