# Desktop-Tastenkürzel

Mindwtr unterstützt auf dem Desktop eine tastaturorientierte Bedienung mit den Voreinstellungen Standard (im Stil von Gmail/Todoist), Vim und Emacs. Drücken Sie in der App `?`, um die aktuelle Tastenkürzelhilfe für Ihre Voreinstellung zu öffnen.

## Schnellstart

- In der Entwicklungsversion wechselst du im aktiven Mindwtr-Fenster mit `Alt+←` zurück und mit `Alt+→` vorwärts. Die Zurück- und Vorwärtstasten der Maus verwenden denselben Verlauf.
- Verwende **Titel kopieren** im Menü **Weitere Optionen** einer Aufgabe oder drücke `Ctrl+C` / `Cmd+C`, wenn eine Aufgabe hervorgehoben ist. Sind mehrere Aufgaben ausgewählt, kopiert das Tastenkürzel ihre Titel zeilenweise. Eine Meldung bestätigt das Kopieren; ausgewählter Text und Text im Editor lassen sich weiterhin wie gewohnt kopieren.
- Wählen Sie Ihre Voreinstellung unter **Einstellungen → Erweitert → Tastatur und Fenster → Tastaturkürzel**.
- Drücken Sie in der App `?`, um die aktuelle Übersicht für Ihre Voreinstellung zu öffnen. Am Ende der Übersicht steht eine Tabelle zur Syntax von „Schnell hinzufügen“, die alle Tokens aufführt (`/start:`, `/note:`, `@context`, `+Project`, …).
- Verwenden Sie `/` zum Suchen.
- Verwenden Sie `gi` für den Eingang, `gn` für „Nächste Aktionen“ und `gf` für „Fokus“ (im Standard- und Vim-Modus).
- Verwenden Sie `a`, um eine Aufgabe hinzuzufügen, während Mindwtr im Fokus ist. Die Taste arbeitet kontextabhängig: Innerhalb eines Projekts öffnet sich der Dialog zum Hinzufügen mit diesem Projekt voreingestellt, und in Ansichten mit einem eigenen Eingabefeld wird stattdessen dieses fokussiert.
- Mit `j` und `k` bewegen Sie die Auswahl und mit `Enter` öffnen Sie die ausgewählte Aufgabe.
- In Projekte gelangen Sie mit → von der Hauptseitenleiste in die Projektliste, wählen mit ↑/↓ ein Projekt und wechseln mit → zu dessen Aufgaben. Im Vim-Modus verwenden Sie `l`, `j`/`k` und erneut `l`. Mit ← oder `h` kehren Sie von den Aufgaben zur Projektliste zurück und mit einem weiteren Tastendruck zur Hauptseitenleiste. Auch mit Tab erreichen Sie die Projektzeilen, selbst in schmalen Fenstern.
- Im Standardmodus markiert `e` eine Aufgabe als erledigt, `x` wählt Aufgaben für Stapelaktionen aus, `F2` benennt sie um, `Shift+Enter` bearbeitet, `#` löscht und `z` macht rückgängig.
- In jedem Modus fügt `S` (Shift+S) die ausgewählte Aufgabe zum heutigen Fokus hinzu oder entfernt sie daraus.
- Im Vim-Modus bearbeitet `e`, `x` schaltet „Erledigt“ um und `dd` löscht.
- kopiert `yy` den Titel der ausgewählten Aufgabe; `yi` kopiert Titel und Beschreibung als reinen Text. Ohne Beschreibung kopiert `yi` nur den Titel. Diese Tastenkürzel gelten im Vim-Modus außerhalb von Textfeldern und Dialogen.
- Mit `Ctrl+Z` / `Cmd+Z` machen Sie in jeder Voreinstellung den letzten Aufgabenabschluss oder die letzte Löschung rückgängig.
- Mit `Ctrl+Shift+Z` / `Cmd+Shift+Z` stellen Sie in jeder Voreinstellung wieder her, was Sie gerade rückgängig gemacht haben. Im Vim-Modus macht auch `u` rückgängig, und `Ctrl+R` stellt wieder her. Wurde die Aufgabe nach dem Rückgängigmachen geändert, lässt die Wiederherstellung sie unverändert und weist darauf hin.
- Mit `Shift+↑` / `Shift+↓` erweitern Sie in jeder Voreinstellung die Auswahl, und `Ctrl+A` / `Cmd+A` wählt alle Aufgaben der Liste aus. `Esc` hebt die Auswahl auf. Im Vim-Modus startet `V` eine Zeilenauswahl, die `j`, `k`, `gg` und `G` erweitern. Sind Aufgaben ausgewählt, wirken Erledigen, Löschen und die `s`-Tasten auf alle, mit Rückgängig, und `.` springt zur Auswahlleiste. `Shift+J` / `Shift+K` (oder `Alt+↑` / `Alt+↓`) verschieben die ausgewählten Aufgaben gemeinsam.
- Mit `Shift+K` / `Shift+J` (Standard und Vim) oder `Alt+↑` / `Alt+↓` (in jeder Voreinstellung; auf dem Mac `Option`, dort funktionieren auch `Ctrl+Cmd+↑` / `Ctrl+Cmd+↓`) verschieben Sie die ausgewählte Aufgabe nach oben oder unten. Das funktioniert in einem Projekt mit der Sortierung Standard, im Fokus für heute, in einer Board-Spalte und in der Projektliste. Am Ende eines Projektabschnitts wandert die Aufgabe in den nächsten Abschnitt. Halten Sie die Taste gedrückt, um weiter zu verschieben, und drücken Sie `Ctrl+Z` / `Cmd+Z`, um die Aufgabe zurückzusetzen. In einer sortierten Liste bewegt sich nichts, und eine Meldung weist darauf hin.
- Drücken Sie `o`, um unter der ausgewählten Aufgabe eine Aufgabe hinzuzufügen, und `O`, um eine darüber hinzuzufügen (Standard und Vim). Im Emacs-Modus drücken Sie `Ctrl+O`. In einem Projekt mit der Sortierung Standard öffnet sich direkt an dieser Stelle ein Titelfeld im selben Abschnitt, das die Schnellerfassungs-Syntax versteht. `Enter` speichert und öffnet das nächste Feld darunter, `Esc` schließt das Feld. Anderswo öffnen die Tasten die Schnellerfassung mit Projekt und Abschnitt der Aufgabe.
- Verwenden Sie in jeder Voreinstellung `s` gefolgt von einem Buchstaben, um den Status der ausgewählten Aufgabe festzulegen: `si` Eingang, `sn` Nächstes, `sw` Warten, `ss` Irgendwann, `sd` Erledigt, `sa` Archiviert. Eine Benachrichtigung bestätigt die Änderung und bietet eine Schaltfläche zum Rückgängigmachen.
- Mit `Insert` wechseln Sie zum Eingabefeld zum Hinzufügen einer Aufgabe (in Ansichten ohne dieses Feld wird „Schnell hinzufügen“ geöffnet).
- Mit `Ctrl+Shift+L` / `Cmd+Shift+L` sperren Sie Mindwtr, wenn die App-Sperre eingeschaltet ist (Windows und macOS, ab v1.3.8). Das funktioniert auch in Textfeldern.
- Drücken Sie `1`–`9` (außerhalb von Textfeldern), um entsprechend der Reihenfolge in der Seitenleiste zu einem Bereich zu wechseln, oder `0`, um den Bereichsfilter zu entfernen; die Tastenfolge `Shift+A` und danach die Zahl funktioniert weiterhin. Ein einfaches `a` fügt im aktuellen Kontext eine Aufgabe hinzu.
- Mit `Ctrl+F` / `Cmd+F` setzen Sie in jeder Belegung den Cursor in das Filterfeld der aktuellen Ansicht. In Fokus öffnet sich zuerst das Filterfeld. `Esc` führt zurück zur Liste.
- Mit `gP` (Standard und Vim) oder `Alt+Shift+P` (Emacs) öffnen Sie das Projekt der ausgewählten Aufgabe. Die Aufgabe ist dort ausgewählt und hervorgehoben.
- Mit `g1`-`g9` (Standard und Vim) oder `Alt+1`-`Alt+9` (Emacs) öffnen Sie Ihre gespeicherten Suchen in der Reihenfolge der Seitenleiste. Die Ziffern allein wechseln weiterhin den Bereich.
- Mit `Ctrl+Shift+N` / `Cmd+Shift+N` beginnen Sie in jeder Belegung ein neues Projekt.
- Klappen Sie den Abschnitt oder die Gruppe der ausgewählten Aufgabe ein. Im Vim-Modus klappt `za` sie ein oder aus, `zo` und `zc` öffnen und schließen sie, und `zR` und `zM` öffnen und schließen alle. In den Modi Standard und Emacs schließen und öffnen `[` und `]` sie, und `{` und `}` schließen und öffnen alle. Das gilt für Projektabschnitte und für die Gruppen in Fokus, Irgendwann und Nächste Aktionen.
- Das Aufgabenmenü (`.`) enthält auch Tags… (`g`), Zeitschätzung… (`i`), Wiederholung… (`y`), Erinnerungen… (`b`), Beschreibung… (`h`), Projekt aus Aufgabe erstellen (`j`) und Erledigungszeit… (`l`). Die Editor-Einträge öffnen den Aufgabeneditor bei diesem Feld. Erledigungszeit… legt fest, wann eine offene Aufgabe erledigt wurde, oder ändert die Erledigungszeit einer erledigten Aufgabe.
- Mit `Ctrl+Alt+S` führen Sie auf dem Desktop eine manuelle Synchronisierung aus.
- Im Kontextmenü über Rechtsklick / `Shift+F10`: ↑/↓ wechselt zwischen Einträgen, → öffnet ein Untermenü und ← kehrt zurück, `Enter` aktiviert – in einem Untermenü-Panel speichert `Enter` den Wert und schließt das Menü; `Esc` schließt das Menü und setzt den Fokus zurück auf die Aufgabe.

Während der Eingabe in bearbeitbaren Feldern werden Tastenkürzel ignoriert, wenn sie mit der Texteingabe in Konflikt geraten würden.

Die Desktop-Anleitung bleibt die maßgebliche Referenz für die aktuellen Tastenkürzeltabellen, die Anpassung von „Schnell hinzufügen“, Hinweise zum Tastaturverhalten und Sonderfälle.

## Globales „Schnell hinzufügen“

Ändern oder deaktivieren Sie das globale Tastenkürzel für „Schnell hinzufügen“ unter **Einstellungen → Allgemein → Eingabe**. Globale Tastenkürzel hängen von den Desktop-Plattformberechtigungen und der Paketierung ab.

Das globale Tastenkürzel für „Schnell hinzufügen“ unterscheidet sich vom app-internen Kürzel `a`. Das globale Kürzel kann aus anderen Apps heraus ausgelöst werden; `a` funktioniert nur, während Mindwtr selbst den Fokus hat und Sie nicht in ein Textfeld eingeben.

## Siehe auch

- [Desktop-Anleitung](/de/use/desktop)
- [Erste Schritte](/de/start/getting-started)
