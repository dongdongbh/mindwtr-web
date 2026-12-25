# Markdown-Links

Mindwtr unterstützt interne Markdown-Links, um Aufgaben und Projekte in Notizen miteinander zu verknüpfen.

## Unterstützte Syntax

Verwenden Sie stabile Mindwtr-IDs statt einfacher Texttitel:

```md
[[task:task-id|Quarterly review]]
[[project:project-id|Website launch]]
```

- Links mit `task:` verweisen über ihre ID auf eine Aufgabe.
- Links mit `project:` verweisen über ihre ID auf ein Projekt.
- Der Text nach `|` ist die im Editor und in der Vorschau angezeigte Beschriftung.

Beim Rendern wandelt Mindwtr diese Token außerdem in reguläre Markdown-Links um:

```md
[Quarterly review](mindwtr://task/task-id)
[Website launch](mindwtr://project/project-id)
```

## Aufgabenlink oder ID kopieren

Öffne auf Mobilgeräten eine vorhandene Aufgabe aus einer beliebigen Liste, auch aus Fokus, und tippe in der Kopfzeile der Aufgabendetails auf **…**, um beide Kopieraktionen zu finden. Sie sind auch bei schreibgeschützten Aufgaben verfügbar.

Das Aufgabenmenü auf Desktop und Mobilgerät bietet **Aufgabenlink kopieren** und **Aufgaben-ID kopieren**. Das Kopieren ändert keine Daten und speichert keine offenen Bearbeitungen. Der Link zum Öffnen der App hat dieses Format:

```text
mindwtr://open?task=task-id
```

Öffne ihn aus einer anderen App, um genau diese Aufgabe in Mindwtr aufzurufen, auch wenn Mindwtr geschlossen ist. Die aktuelle Bibliothek muss die Aufgabe bereits enthalten. Der Link ist ein Verweis, keine öffentliche Freigabe: Er lädt keine Aufgabeninhalte hoch und gewährt niemandem Zugriff. **Aufgaben-ID kopieren** liefert die reine Kennung für Skripte oder eine bereits autorisierte API-/MCP-Verbindung. Die internen Markdown-Verweise oben behalten ihr eigenes Format.

## Links erstellen

Geben Sie beim Bearbeiten eines unterstützten Markdown-Felds `[[` ein und beginnen Sie zu suchen.

- Die Suche berücksichtigt Aufgaben- und Projekttitel.
- Auf dem Desktop erscheint nahe dem Cursor ein schwebendes Vorschlagsfenster. Bei wenig Platz wechselt es über die Einfügemarke.
- Auf Mobilgeräten erscheinen dieselben Vorschläge in einem Bereich über der Tastatur.
- Aufgaben-Editoren schließen die gerade bearbeitete Aufgabe aus, damit Sie sie nicht versehentlich mit sich selbst verknüpfen.
- Eingefügte Links verwenden stets das stabile Token `[[task:...|label]]` oder `[[project:...|label]]`.
- Inline-Code und eingezäunte Codeblöcke bleiben unverändert.

## Wo Links funktionieren

- Aufgabenbeschreibungen auf Desktop und Mobilgeräten
- Projektnotizen auf Desktop und Mobilgeräten
- Schreibgeschützte Vorschauen, erweiterte Aufgabendetails und die Darstellung „Details ein“ in Fokus/Listen auf dem Desktop
- Vorschau in mobilen Aufgaben- und Projekteditoren

## Was Links nicht leisten

- Markdown-Links sind ausschließlich Navigationsverweise.
- Sie erzeugen keine Abhängigkeitsgraphen, erledigen verknüpfte Aufgaben nicht automatisch und koppeln keine Checklistenstände zwischen Aufgaben.

## Navigationsverhalten

- Aktive Aufgabenlinks öffnen die passende Mindwtr-Ansicht und markieren die Aufgabe.
- Aktive Projektlinks öffnen die Projektansicht und wählen das Projekt aus.
- Externe Links unterstützen weiterhin `http`, `https`, `mailto`, `tel`, `upnote`, `obsidian`, `message` und `x-devonthink-item`.

## Gelöschte Einträge

Wenn eine verknüpfte Aufgabe oder ein Projekt gelöscht wurde:

- Mindwtr stellt die Beschriftung durchgestrichen dar.
- Auf dem Desktop erscheint die Aktion **Wiederherstellen**, solange der gelöschte Eintrag noch als Löschmarkierung in den lokalen Daten vorhanden ist.
- Ist die Löschmarkierung nicht mehr vorhanden, bleibt der Link als nicht interaktive Beschriftung für einen gelöschten Eintrag stehen.

## Beispiel

```md
Prepare launch notes for [[project:project-123|Website launch]]

- [ ] Draft intro copy
- [ ] Review [[task:task-456|homepage checklist]]
```

## Verwandte Dokumentation

- [Obsidian-Integration](/de/power-users/obsidian)
- [Core-API](/de/developers/core-api)

## UpNote-Links

Sie können einen UpNote-Notizlink über **Link hinzufügen** speichern oder einen ausdrücklichen Markdown-Link in einer Aufgabenbeschreibung oder Projektnotiz verwenden:

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr öffnet den Link erst beim Anklicken oder Antippen. UpNote muss auf dem Gerät installiert sein. Schlägt das Öffnen fehl, bietet Mindwtr **Link kopieren** an, damit Sie die ursprüngliche Adresse weiterverwenden können. Mindwtr speichert den Link; UpNote verwaltet die Notiz und ihre Synchronisierung.

## Kurzbefehl auf dem Desktop

Ab v1.3.8 erscheint **Aufgabenlink kopieren**, wenn du mit der Maus über eine Aufgabenzeile fährst oder ihre Aktionen per Tastatur fokussierst. Das Kettensymbol kopiert den bestehenden App-Link, ohne die Aufgabe zu öffnen oder auszuwählen. Das Aufgabenmenü bietet weiterhin den Link und die reine ID.

## Obsidian-Links

Ab v1.3.8 unterstützen Aufgabenbeschreibungen und Projektnotizen auch explizite Obsidian-Links. Obsidian muss auf dem Gerät installiert sein. Klicke oder tippe auf den Link, um die Notiz zu öffnen.

```markdown
[Note](obsidian://open?vault=Obsidian%20Vault&file=Folder%2FNote)
```

## Links zu Apple Mail und DEVONthink

Ab v1.4.1 öffnen Aufgabenbeschreibungen und Projektnotizen auch Links zu einer E-Mail in Apple Mail (`message://`) und zu einem Eintrag in DEVONthink (`x-devonthink-item://`). Auf dem Gerät muss eine App sein, die den Link öffnen kann. Gibt es keine, bietet Mindwtr **Link kopieren** an. Auch **Verknüpfung hinzufügen** nimmt diese Links an.

```markdown
[Email](message://%3CMESSAGE_ID%3E)
[Document](x-devonthink-item://ITEM_ID)
```
