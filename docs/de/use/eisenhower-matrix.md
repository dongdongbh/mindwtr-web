# Eisenhower-Matrix

Die Eisenhower-Matrix sortiert Arbeit nach zwei Fragen: Ist es wichtig, und ist es dringend? Mindwtr kann die Priorität einer Aufgabe als eine der vier Antworten lesen. Sie ist eine optionale Sicht auf Ihre nächsten Aktionen.

Die Matrix ist standardmäßig **aus**.

---

## Einschalten

1. Stellen Sie sicher, dass **Prioritäten** eingeschaltet ist. Auf dem Desktop finden Sie die Option unter **Einstellungen → GTD → Funktionen**. Auf iOS und Android blenden Sie das Feld „Priorität“ unter **Einstellungen → GTD → Aufgabeneditor** ein.
2. Öffnen Sie **Einstellungen → GTD → Funktionen** und schalten Sie **Eisenhower-Matrix** ein. Der Schalter erscheint nur, solange Prioritäten eingeschaltet ist.
3. Öffnen Sie in **Fokus** die Option **Gruppieren** (auf Smartphones: die Schaltfläche für Ansichtsoptionen, dann **Gruppieren**) und wählen Sie **Eisenhower-Matrix**.

Wenn Sie Prioritäten ausschalten, schaltet sich auch die Matrix aus.

## So werden Prioritäten den Quadranten zugeordnet

Solange die Matrix eingeschaltet ist, zeigt jede Stelle in der App, die eine Priorität anzeigt, stattdessen den Namen des Quadranten. Das Feld heißt weiterhin **Priorität**.

| Priorität | Quadrant | Was zu tun ist |
|---|---|---|
| Dringend | **Wichtig und dringend** | Zuerst erledigen. |
| Hoch | **Wichtig, nicht dringend** | Einen Termin dafür planen. |
| Mittel | **Dringend, nicht wichtig** | Kurz halten oder abgeben. |
| Niedrig | **Weder noch** | Streichen oder auf später verschieben. |

::: warning Aufgaben, die bereits auf Mittel stehen
Eine Aufgabe, die bereits die Priorität Mittel hat, erscheint als **Dringend, nicht wichtig**, sobald Sie die Matrix einschalten. Gehen Sie diese Aufgaben einmal durch und verschieben Sie alle, die woanders hingehören.
:::

### Aufgaben ohne Priorität

Eine Aufgabe ohne Priorität kommt in **Dringend, nicht wichtig**, wenn sie unter „Heute“ steht: heute fällig, überfällig oder ab heute startend (Startdaten zählen, solange „Fokus“ sie einbezieht). Jede andere Aufgabe ohne Priorität kommt in **Weder noch**.

Eine Priorität, die Sie setzen, hat immer Vorrang vor Daten. Eine Aufgabe mit Niedrig, die heute fällig ist, bleibt in **Weder noch**.

## Eine Aufgabe einem Quadranten zuordnen

- **Prioritätsauswahl**: Jede Auswahl zeigt den Namen ihres Quadranten und eine einzeilige Bedeutung.
- **Schnell hinzufügen**: Geben Sie ein Quadranten-Kürzel ein. Das Kürzel funktioniert nur, solange die Matrix eingeschaltet ist; sonst bleibt es im Titel.

  | Kürzel | Quadrant | Gespeicherte Priorität |
  |---|---|---|
  | `/q1` | Wichtig und dringend | Dringend |
  | `/q2` | Wichtig, nicht dringend | Hoch |
  | `/q3` | Dringend, nicht wichtig | Mittel |
  | `/q4` | Weder noch | Niedrig |

  `/priority:<level>` funktioniert weiterhin und hat Vorrang, wenn Sie beides eingeben.
- **Ziehen auf dem Desktop**: Ziehen Sie im 2×2-Raster eine Aufgabe an ihrem Griff in einen anderen Quadranten. Nur die Priorität ändert sich. Daten, Status und alles andere bleiben, wie sie waren. Ein Ablegen auf **Weder noch** setzt Niedrig.

## Was „Fokus“ zeigt

Mit **Gruppieren → Eisenhower-Matrix** fasst „Fokus“ „Heute“ und „Nächste Aktionen“ in einem Abschnitt **Nächste Aktionen** zusammen und teilt ihn in die vier Quadranten auf. Jede Quadranten-Kopfzeile hat einen kurzen Hinweis, was damit zu tun ist.

- In einem breiten Desktop-Fenster bilden die Quadranten ein 2×2-Raster, und jeder scrollt für sich. Ein leerer Quadrant sagt, wie Sie ihn füllen.
- In einem schmalen Fenster und auf Smartphones stehen die Quadranten als Gruppen untereinander, die Sie einklappen können. Leere Quadranten werden ausgeblendet.
- **Heutiger Fokus** bleibt oben. **Durchsicht fällig** und **Anstehend** bleiben darunter.
- Filter, Sortierung und gespeicherte Fokusfilter funktionieren wie gewohnt. Ein Widget zeigt einen gespeicherten Filter mit dieser Gruppierung als einfache Liste.

## Andere Geräte, ältere Versionen, MCP und Exporte

- Der Schalter wird mit Ihren anderen GTD-Einstellungen synchronisiert, wenn die Synchronisierung der GTD-Einstellungen eingeschaltet ist.
- Ein Gerät mit Mindwtr 1.4.0 oder älter zeigt die einfachen Prioritätsnamen und bietet die Matrix-Gruppierung nicht an. Wenn dieses Gerät seine Einstellungen speichert, behält Ihr neueres Gerät seine Matrix-Gruppierung.
- MCP, CSV- und JSON-Exporte und geteilter Aufgabentext verwenden immer die einfachen Prioritätsnamen (`low`, `medium`, `high`, `urgent`). Der gespeicherte Wert ändert sich nie; nur der in der App angezeigte Name ändert sich.

## Wie sie zu GTD passt

GTD wählt die nächste Aktion nach Kontext, verfügbarer Zeit, Energie und danach nach Priorität. Die Matrix gibt diesem letzten Schritt klarere Worte. Nutzen Sie sie, nachdem Sie „Fokus“ auf das gefiltert haben, was Sie hier und jetzt tun können. Erfassen, klären und überprüfen Sie weiter wie bisher. Aufgaben in **Weder noch** sind gute Kandidaten für Irgendwann/Vielleicht bei Ihrem nächsten Wochenrückblick.

## Verwandte Seiten

- [GTD-Arbeitsablauf: So sortiert „Fokus“ verfügbare Aktionen](/de/use/gtd-workflow#how-focus-sorts-available-actions)
- [Pomodoro-Fokus](/de/use/pomodoro-focus)
