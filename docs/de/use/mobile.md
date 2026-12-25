---
description: "Geführtes GTD auf iPhone und Android: Eingang Karte für Karte, Zwei-Minuten-Regel, Fokus, tägliche Revision und Wochenrückblick-Assistent."
---

# Benutzerhandbuch: Mobilgeräte

Die mobile Mindwtr-App bietet auf iPhone und Android den vollständigen geführten GTD-Ablauf: Erfassen, kartenweises Abarbeiten des Eingangs mit der Zwei-Minuten-Regel, Projekte, Fokus, tägliche Revision und den geführten Assistenten für die wöchentliche Revision. Android wird vollständig unterstützt; iOS ist im App Store und als TestFlight-Beta verfügbar. Seit 1.4.0 sind die Apps für iPhone und Android nativ mit SwiftUI und Jetpack Compose auf einem gemeinsamen TypeScript-Core aufgebaut.

## Überblick

Auf einem Telefon verwendet die mobile App untere Tabs für zentrale Abläufe und eine Menüseite für weitere Ansichten.

Auf einem iPad, einem iPhone Duo, einem Android-Tablet oder einem aufgeklappten faltbaren Gerät rückt die Navigation an die Seite und die geöffnete Aufgabe erscheint neben der Liste. Siehe [Große Bildschirme](#large-screens). Es gibt keinen Modus für Tablets oder faltbare Geräte, den Sie aktivieren müssen.

---

## Interaktionsmuster

- **Tippen**, um eine Aufgabe zu öffnen. Sie öffnet sich auf einem Bildschirm, auf dem Sie sie lesen und bearbeiten. Auf einem großen Bildschirm öffnet sie sich neben der Liste.
- **Wischen** für Schnellaktionen (siehe unten)
- Über das **Teilen-Menü** Einträge direkt zum Eingang hinzufügen

## Navigation

### Untere Tabs

| Tab | Beschreibung |
| -------------- | ------------------------------------ |
| 📥 **Eingang** | Eingehende Einträge erfassen und verarbeiten |
| 🎯 **Fokus** | Tagesdashboard und nächste Aktionen |
| ➕ **Schnellerfassung** | Aufgabe oder Audionotiz schnell hinzufügen |
| 📝 **Durchsicht** | Tägliche Durchsicht + Wochenrückblick |
| ☰ **Menü** | Projekte, Board, Kalender usw. öffnen |

Die Schnellzugriffsplätze lassen sich anpassen. In diesem Clip wird „Durchsicht“ durch „Projekte“ ersetzt; anschließend erscheint „Projekte“ sowohl in der unteren Navigation als auch im Menü.

<figure class="docs-demo">
  <video controls playsinline preload="none" width="720" height="1616" poster="/assets/screenshots/articles/quick-access-projects-mobile-poster.webp">
    <source src="/assets/screenshots/articles/quick-access-projects-mobile.mp4" type="video/mp4">
    Ihr Browser unterstützt das Mindwtr-Video zur mobilen Navigation nicht.
  </video>
  <figcaption>Schnellzugriff anpassen: „Durchsicht“ durch „Projekte“ ersetzen und die Projektansicht über die aktualisierte Navigation öffnen.</figcaption>
</figure>

### Tab „Menü“

Tippen Sie auf **Menü**, um weitere Ansichten zu öffnen:

- 📋 **Board**: Kanban-Board mit manueller Ziehreihenfolge, Suche und Kontext-/Tag-/Datums-/Projektfiltern
- 🗓️ **Kalender**: zeitbasierte Ansicht
- 📁 **Projekte**: mehrstufige Ergebnisse
- 🏷️ **Kontexte**: nach Kontext filtern
- ⏳ **Warten**: delegierte Einträge
- 💭 **Irgendwann/Vielleicht**: zukünftige Ideen
- 📚 **Referenz**: Referenzmaterial
- 🕘 **Verlauf**: Registerkarten Erledigt und Archiviert – kürzlich abgeschlossene Aufgaben sowie abgelegte Aufgaben und Projekte
- 🗑️ **Papierkorb**: gelöschte Aufgaben und Projekte
- ⚙️ **Einstellungen**: App-Einstellungen

Öffnen Sie **Verlauf**, bleiben Sie auf der Registerkarte **Erledigt** und tippen Sie auf **Auswählen**, um Aufgaben zu markieren. Verwenden Sie dann **Verschieben → Archiviert**, um sie vorzeitig abzulegen. Unter **Archiviert** können Sie mit **Auswählen** oder **Alle auswählen** Aufgaben zurück nach Erledigt verschieben, ohne den Abschlusszeitpunkt zu ändern, sie im Eingang wiederherstellen oder in den Papierkorb verschieben. Wechseln Sie zu **Projekte**, um archivierte Projekte zu öffnen, wiederherzustellen oder in den Papierkorb zu verschieben. Mindwtr löscht Einträge nur aus dem Papierkorb endgültig.

**Archiviert** hat ein Suchfeld und eine Schaltfläche **Filter** in der Kopfzeile. Filter grenzt nach Kontext, Tag, Priorität und Zeitaufwand ein und enthält **Sortieren** und **Gruppieren** — beide bieten **Abschlussdatum**, da hier ausschließlich abgeschlossene Arbeit abgelegt ist. Standardmäßig steht der neueste Abschluss oben. Filterauswahlen gelten für alle Aufgabenlisten gemeinsam, ein anderswo gewählter Kontext grenzt also auch diese Liste ein. Suche und Filter gelten für die Seite „Aufgaben“ des Umschalters Aufgaben | Projekte.

Unter **Erledigt** zeigt die Sortierung nach **Abschlussdatum** die neuesten Abschlüsse zuerst. Die Gruppierung nach **Abschlussdatum** teilt die Liste in **Heute**, **Gestern**, **Letzte 7 Tage**, je eine Überschrift pro Kalendermonat für ältere Aufgaben (Januar 2026, Dezember 2025, …) und **Nicht abgeschlossen**; leere Gruppen bleiben ausgeblendet, und die Sammelgruppe ohne Zuordnung steht am Ende. Referenz, Eingang, Erledigt und Archiviert lassen sich außerdem nach **Kontext** gruppieren. Eine Aufgabe mit mehreren Kontexten erscheint in jeder passenden Gruppe; Aufgaben ohne Kontext stehen am Ende unter **Kein Kontext**. Tippen Sie auf eine Gruppenüberschrift, um die Gruppe einzuklappen — jede Liste merkt sich pro Gruppierung, welche ihrer Gruppen auf diesem Gerät eingeklappt sind, und die Aufgaben einer eingeklappten Gruppe fallen aus **Auswählen** und den Sammelaktionen heraus.

Öffnen Sie **Papierkorb** und tippen Sie auf **Auswählen**, um mehrere gelöschte Aufgaben und Projekte gemeinsam wiederherzustellen oder endgültig zu löschen. Endgültiges Löschen verlangt immer eine Bestätigung. Einträge, die im Papierkorb bleiben, werden nach 90 Tagen endgültig entfernt.

---

## Große Bildschirme {#large-screens}

Die Größe des App-Fensters bestimmt das Layout, nicht das Gerät. Ein kleines Fenster neben einer anderen App verwendet das Telefon-Layout. Ein iPhone außer dem iPhone Duo verwendet immer das Telefon-Layout.

In einem größeren Fenster sehen Sie mehr auf einmal:

- **Navigation:** Eine Leiste mit Symbolen an der Seite ersetzt die unteren Tabs. In einem sehr breiten Fenster, etwa auf einem großen Tablet im Querformat, ersetzt eine Seitenleiste mit Beschriftungen die Symbole. Sie führt auch die Ansichten des Tabs **Menü** auf. Die Schaltfläche oben in der Seitenleiste blendet sie aus, und dieselbe Schaltfläche über den Symbolen blendet sie wieder ein. Das Gerät merkt sich Ihre Wahl.
- **iPhone Duo:** Zugeklappt oder im Querformat aufgeklappt zeigt es die Symbole an der Seite. Aufgeklappt und hochkant gehalten behält es die unteren Tabs, und die Aufgabe öffnet sich trotzdem neben der Liste.
- **Android mit Maus oder Touchpad oder im Desktop-Modus:** Die Symbole sitzen oben in der Symbolleiste. Auf einem Touch-Tablet sitzen sie unten in Daumennähe.
- **Liste und Aufgabe:** In Listenansichten wie Eingang, Fokus und Projekte bleibt die Liste auf dem Bildschirm und die geöffnete Aufgabe erscheint daneben. Die Liste hebt diese Aufgabe hervor. Ist das Fenster zu schmal oder die Schrift groß, verdeckt die Aufgabe die Liste wie auf einem Telefon.
- **Änderungen werden zuerst gespeichert:** Wenn Sie auf eine andere Aufgabe tippen, eine Aktion in der Liste ausführen oder zu einer anderen Ansicht wechseln, speichert Mindwtr zuerst die geöffnete Aufgabe. Kann nicht gespeichert werden, bleibt die Aufgabe offen und zeigt den Fehler an. **Speichern** lässt die Aufgabe neben der Liste geöffnet. **Schließen** schließt sie und fragt zuvor nach, wenn Sie ungespeicherte Änderungen haben.
- **Kalender, Board und Einstellungen:** Sie nutzen die volle Breite. Eine geöffnete Aufgabe erscheint daneben, wenn genug Platz vorhanden ist. In der Monatsansicht des Kalenders öffnet sich der Tagesbereich weiterhin unter dem Monat. Das Board zeigt seine Spalten nebeneinander. In diesem Layout haben Karten keine Wischaktionen.
- **Eingang verarbeiten und die Durchsichten:** Sie bleiben in einer Spalte in der Mitte, und die Navigation bleibt sichtbar.
- **Zuklappen, aufklappen oder drehen:** Die geöffnete Aufgabe, der eingegebene Text und Ihre Position in der Liste bleiben erhalten. Wird das Fenster schmal, bleibt die geöffnete Aufgabe vorn. Schließen Sie sie, um die Liste zu sehen.
- **Halb geöffnet:** Navigation, Dialoge und Meldungen halten Abstand zum Falz. Wenn Sie das Gerät halb geöffnet wie ein Buch halten, liegt die Liste auf der einen Hälfte und die Aufgabe auf der anderen.

Mit einer Hardware-Tastatur bewegen Sie sich mit den Tasten Nach oben und Nach unten durch die Liste, öffnen die Aufgabe mit der Eingabetaste und schließen sie mit Escape.

Diese Layouts wurden auf Simulatoren und Emulatoren geprüft. Tests auf einem echten iPhone Duo, iPad, Galaxy Z Fold und Android-Tablet fehlen noch. Wenn auf Ihrem Gerät etwas falsch aussieht, [eröffnen Sie bitte ein Issue](https://github.com/dongdongbh/Mindwtr/issues/new/choose).

## Referenz

Referenzeinträge können Kontexte behalten. Sie können diese anzeigen oder bearbeiten, ohne den Eintrag wieder in eine Aufgabe umzuwandeln.

Referenzen sind Notizen und Materialien zum Aufbewahren. Zeilen und Editor stellen Titel, Beschreibung, Projekt oder Bereich, Personen, Tags, Anhänge und Links in den Vordergrund. Planungs- und Erledigungsfunktionen treten zurück. Über **Status** im Editor wechseln Sie zwischen Referenz und Aufgabenstatus. Sie können Checklisten-Einträge auch dann hinzufügen, wenn die Referenz noch keine Checkliste hat. Referenzen haben keinen Fokus-Stern. Die Liste einer Referenz hat Kontrollkästchen: Mit einem Haken wird ein Eintrag festgehalten, zum Beispiel ein Film, der schon gesehen wurde. Sind alle Einträge abgehakt, bleibt das Element in Referenz; es wird nie als erledigt markiert und gelangt nie in den Fokus. Die Haken bleiben erhalten, wenn die Referenz in eine Aktion umgewandelt wird.

Die Suche in Referenz findet alle durch Leerzeichen getrennten Begriffe an beliebiger Stelle im Titel oder in der Beschreibung, unabhängig von Groß- und Kleinschreibung. Zum Beispiel findet `ke 1 2` den Text `key1 key2 key3`. Begriffe gelten als wörtlicher Text; Schnellerfassungs- und erweiterte Suchsyntax werden hier nicht ausgewertet.

Aktivieren Sie **Archivierte Projekte einbeziehen** in den Referenzfiltern, um Material aus abgeschlossenen oder archivierten Projekten zu finden. Die Option ist anfangs aus und gilt nur für diese Ansicht auf diesem Gerät; gelöschtes Material bleibt ausgeschlossen.

## Stapelaktionen

In der Entwicklungsversion lassen sich Person und Priorität bei der Stapelbearbeitung unabhängig voneinander setzen oder entfernen. Mit „Beibehalten“ behält jede Aufgabe ihren bisherigen Wert. Den Status kannst du separat ändern. Die Priorität erscheint, wenn Prioritäten aktiviert sind.

Halte im Eingang, in Projekten, in Kontexten und in den anderen Aufgabenlisten eine Aufgabe gedrückt, um die Auswahl zu starten. Tippe dann weitere Aufgaben an und wähle eine Aktion in der Leiste oben. Tippe auf **X** oder drücke unter Android **Zurück**, um die Auswahl zu beenden. Die Auswahl ändert die Reihenfolge der Aufgaben nicht: Eine manuelle Reihenfolge gibt es innerhalb eines Projekts (Projektmenü → **Neu anordnen**) und unter den mit Stern markierten Aufgaben im Fokus (Schaltfläche **Neu anordnen**). Andere Listen und der Rest des Fokus folgen ihren Einstellungen für **Sortieren** und **Gruppieren**.

kannst du bei der Projektsortierung **Standard** in der Mehrfachauswahl **Neu anordnen** wählen. Dadurch wird die Auswahl aufgehoben und die vorhandene Ansicht zum Neuordnen geöffnet. Die Aufgabenreihenfolge ändert sich erst, wenn du eine Aufgabe verschiebst.

Tippe in **Sammel-Organisation** bei Start-, Fälligkeits- und Überprüfungsdatum auf das Kalendersymbol oder wähle **Heute** oder **Morgen**. Die Daten werden erst mit **Auf Auswahl anwenden** übernommen, ohne Uhrzeit oder Erinnerung hinzuzufügen. Ein leeres Datumsfeld (auch nach erneutem Antippen des ausgewählten Kürzels) behält das bisherige Datum jeder Aufgabe bei.

Wähle in **Sammel-Organisation** den Status **Eingang**, um ausgewählte Aufgaben erneut zu verarbeiten. Projekt, Notizen, Tags und Termine bleiben erhalten, sofern du diese Felder nicht ebenfalls änderst.

Suche unter **Sammel-Organisation** nach einem Projekt oder Bereich oder gib einen neuen Namen ein und wähle **Erstellen**, ohne die Aufgabenauswahl oder andere Formularfelder zu verlieren. Das Erstellen speichert und wählt das Ziel; erst **Auf Auswahl anwenden** verschiebt die Aufgaben. Beim Abbrechen bleiben die Aufgaben unverändert und erstellte Ziele erhalten. Schlägt das Erstellen fehl, bleiben Auswahl und Formular für einen erneuten Versuch erhalten.

---

## Globale Suche

Tippen Sie in der Kopfzeile auf das **Suchsymbol**.

Die Suche blendet erledigte und archivierte Einträge standardmäßig aus. Bei Treffern erscheint „N weitere unter Erledigt und Archiviert“. Tippen Sie darauf oder aktivieren Sie **Erledigte und archivierte Aufgaben einbeziehen** in den Suchfiltern.

### Suchoperatoren

| Operator | Beispiel | Beschreibung |
| ----------- | ------------------ | ----------------------- |
| `status:` | `status:next` | Nach Status filtern |
| `-status:` | `-status:done` | Status ausschließen |
| `context:` | `context:@home` | Nach Kontext filtern |
| `tag:` | `tag:#focused` | Nach Tag filtern |
| `@` `#` `%` | `@home #focused %Tom` | Kurzform für `context:`, `tag:` und `person:` |
| `assigned:` | `assigned:Tom` | Nach Person filtern |
| `project:` | `project:HomeReno` | Nach Projekt filtern (auch `project:none`) |
| `location:` | `location:office` | Nach Aufgabenort filtern |
| `where:` | `where:office` | Alias für Aufgabenort |
| `id:` | `id:abc123` | Exakte Aufgaben-ID |
| `-id:` | `-id:abc123` | Exakte Aufgaben-ID ausschließen |
| `due:` | `due:today` | An Datum fällige Aufgaben |
| `due:<=` | `due:<=7d` | Innerhalb 7 Tagen fällig |
| `start:` | `start:>=tomorrow` | Ab Datum beginnende Aufgaben |
| `created:` | `created:>=30d` | In letzten 30 Tagen erstellt |
| `date:none` | `date:none` | Aufgaben ohne Fälligkeits-, Start- oder Prüfdatum (auch `due:none`, `start:none`, `review:none`) |
| `OR` | `@home OR @work` | Eine Bedingung erfüllen |

Ein vorangestelltes `-` negiert jeden Operator, nicht nur die beiden gezeigten: `-context:@computer` listet nur Aufgaben, die kein `@computer` benötigen, `-tag:#deep` blendet ein Tag aus, `-project:HomeReno` schließt ein Projekt aus.

### Gespeicherte Suchen

1. Suchabfrage eingeben
2. **„Suche speichern“** antippen
3. Suche benennen
4. Unter **Menü → Gespeicherte Suchen** öffnen

**Löschen:** Gespeicherte Suche öffnen und Papierkorbsymbol antippen.

**Sortieren:** Jede gespeicherte Suche hat ihr eigenes Steuerelement **Sortieren** und merkt sich ihre Sortierung. Die erste Option, **Globale Einstellung verwenden**, folgt Ihrer globalen Aufgabensortierung. Gespeicherte Suchen, für die nie eine Sortierung gewählt wurde, folgen ihr weiterhin. Die Sortierung ändert nur die Reihenfolge, nicht welche Aufgaben passen.

Gespeicherte Suchen unterscheiden sich von **Gespeicherten Filtern** in „Fokus“. Fokusfilter speichern Kriterien wie Projekte, Kontexte, Tags, Priorität, Energie und Zeitschätzungen.

---

## Schnellerfassung

Die Schnellerfassung zeigt vor dem Speichern ein bearbeitbares **Ziel**: das passende Projekt oder den Abschnitt, deinen Standardbereich oder kein Ziel. Du kannst weiterhin nur einen Titel eingeben und speichern. Die Auswahl eines Bereichs ändert den Aufgabenstatus nicht. **Keines** entfernt das Ziel ausdrücklich; der Standardbereich wird danach nicht erneut eingesetzt. Eine ausdrückliche Auswahl im Zielmenü hat Vorrang vor der Zielsyntax im Titel.

Bei gemischter Syntax, die das eigenständige Android-Erfassungsfenster nicht zuverlässig auflösen kann, wählst du vor dem Speichern ein Ziel. Nutze die Projektvorschläge oder die Zielauswahl; der Entwurf bleibt erhalten.

Das beim Speichern angezeigte Ziel bleibt bei Text- und Audioerfassungen erhalten, auch wenn Android sie erst später verarbeitet. Spätere Änderungen des Standardbereichs oder die Transkription leiten sie nicht um. Ist das gewählte Ziel nicht mehr verfügbar, bleibt die Erfassung erhalten, statt unbemerkt woanders zu landen.

Gib im Titel `@`, `+` oder `#` ein, um einen vorhandenen Kontext, ein Projekt oder ein Tag auszuwählen. Vorschläge funktionieren an der Cursorposition, auch innerhalb eines Tokens mitten im Titel. Die Projektauswahl verwendet das vorhandene Projekt und erstellt kein ähnlich benanntes neues. Die Auswahlmenüs bleiben als Alternative zur Syntax verfügbar.


Mindwtr bietet mehrere mobile Erfassungswege. Die Erfassungsansicht beginnt mit der Eingabe; die Syntaxhilfe liegt für eine aufgeräumte Oberfläche hinter einem kleinen „?“-Schalter.

Aktivieren Sie für mehrere Erfassungen **Weitere hinzufügen**: Jedes `Enter` speichert und lässt die Ansicht mit geöffneter Tastatur für die nächste Aufgabe offen. Der Schalter bleibt bis zur Deaktivierung eingeschaltet.

### Erfassungswege im Überblick

| Weg | iOS | Android | Öffnet die App? |
| --- | --- | --- | --- |
| Erfassungsbildschirm in der App (Text oder Audio) | Ja | Ja | Sie sind bereits darin |
| Teilen-Menü aus einer anderen App | Ja | Ja | Ja, Erfassungsbildschirm |
| Erfassungsknopf des Startbildschirm-Widgets | Ja | Ja | iOS: ja; für eine Eingabe ohne App nutzen Sie den [Ein-Tipp-Kurzbefehl](/de/power-users/apple-shortcuts). Android: nein, natives Erfassungsfenster |
| Widget-Mikrofon (Sprache) | Nein | Ja, bei aktivierter Spracherkennung | Nein |
| Schnelleinstellungen-Kachel | Nein | Ja | Nein |
| Schnellerfassung in der Benachrichtigungsleiste | Nein | Ja | Nein |
| Sprachassistent | Siri über die Kurzbefehle-Aktionen | Gemini/Assistant App Actions | iOS: nein mit „Add to Mindwtr“. Android: ja, Bestätigung |
| Kurzbefehl „Add to Mindwtr“ (still, Automationen) | Ja | Nein | Nein |
| Kurzbefehl „Capture to Mindwtr“ (erst prüfen) | Ja | Nein | Ja, Erfassungsbildschirm |
| Apple Watch (sprechen oder tippen) | Ja | Nein | Nein, Warteschlange zum iPhone |
| Automations-Broadcast (Tasker und ähnliche) | Nein | Ja | Nein, Warteschlange bis zum Öffnen der App |
| URL-Schema `mindwtr://capture` | Ja | Ja | Ja, Erfassungsbildschirm |
| Import aus Apple Erinnerungen (manuell oder automatisch) | Ja | Nein | Läuft beim Öffnen der App |

Die Schnellerfassung in der App zeigt eine optionale mehrzeilige Beschreibung direkt unter dem Titel, ohne **Mehr** zu öffnen. Auch das schwebende Android-Erfassungsfenster unterstützt Beschreibungen, einschließlich zusammen mit Audio. Die Eingabetaste fügt in der Beschreibung einen Zeilenumbruch ein; Datumsangaben und Befehle bleiben Notiztext. Die Erfassung nur mit Titel und das bisherige Einfügen mehrerer Aufgaben im Titelfeld bleiben unverändert.

### Android-Startbildschirm-Verknüpfungen

Ab v1.3.4 zeigt langes Drücken auf das Mindwtr-App-Symbol **Capture** und **Add task…** an. **Capture** öffnet weiterhin den kleinen schwebenden Eingangsdialog. **Add task…** öffnet Mindwtr direkt mit dem bestehenden Erfassungsformular, in dem du vor dem Speichern Fokus, Projekt, Kontexte, Termine und weitere Details wählen kannst.

Die neue Verknüpfung öffnet einen ungespeicherten Entwurf; Abbrechen erstellt keine Aufgabe. Erneutes Öffnen bei bereits geöffnetem Formular behält den Entwurf bei. Für Fokus gelten das normale Aufgabenlimit und die Widget-Filter; ein Fälligkeitsdatum wird nicht hinzugefügt. Widget-Schaltflächen, die Schnelleinstellungskachel und die Erfassung über Benachrichtigungen behalten ihr bisheriges Verhalten.

### Teilen-Menü

1. In einer App (Browser, E-Mail, Notizen) Inhalt auswählen
2. **Teilen** antippen
3. **Mindwtr** wählen
4. Die Erfassungsansicht öffnet sich mit dem Inhalt als Notiz
5. Titel/Felder anpassen und im Eingang speichern

Beim Teilen einer Datei (PDF, Bild, Video oder Audioaufnahme) wird sie als Anhang der neuen Aufgabe in Mindwtr kopiert; der Dateiname wird zum Anfangstitel. Bis zu sechs Dateien können gleichzeitig geteilt werden.

Geeignet für:
- Artikel zum späteren Lesen
- E-Mails als Aufgaben
- Links aus dem Browser
- PDF oder Foto als später zu verarbeitende Eingangsaufgabe

<span id="android-automatisierung-zur-erfassung-tasker"></span>

### Android-Automatisierung zur Erfassung {#android-automation-capture}

Aktivieren Sie unter **Einstellungen → GTD → Erfassungs-Standardwerte** die **Automatisierte Erfassung** und kopieren Sie den Erfassungstoken. Einstellung und Token bleiben auf diesem Gerät. Geben Sie den Token nur an vertrauenswürdige Automatisierungs-Apps weiter. Ausschalten widerruft ihn; erneutes Einschalten erzeugt einen neuen Token.

Dies ist ein allgemeiner Android-Broadcast-Intent; Tasker ist nicht erforderlich. Jede App oder Automatisierung, die einen expliziten Broadcast mit String-Extras senden kann, kann ihn verwenden. Senden Sie die folgende Aktion an diesen Empfänger: `text` enthält den erfassten Text, `token` Ihren Erfassungstoken.

| Feld | Wert |
| --- | --- |
| Action | `tech.dongdongbh.mindwtr.action.CAPTURE` |
| Package | `tech.dongdongbh.mindwtr` |
| Class | `tech.dongdongbh.mindwtr.androidwidget.CaptureIntentReceiver` |
| Target | `Broadcast Receiver` |
| `text` (String) | Zu erfassender Text |
| `token` (String) | Ihr Erfassungstoken |

#### Tasker-Beispiel

Fügen Sie in Tasker nach der Diktataktion **Misc → Send Intent** hinzu:

| Feld | Wert |
| --- | --- |
| Action | `tech.dongdongbh.mindwtr.action.CAPTURE` |
| Package | `tech.dongdongbh.mindwtr` |
| Class | `tech.dongdongbh.mindwtr.androidwidget.CaptureIntentReceiver` |
| Target | `Broadcast Receiver` |
| Extra | `text:(String) %captured_text` |
| Extra | `token:YOUR_CAPTURE_TOKEN` |

Ersetzen Sie `%captured_text` durch Ihre Textvariable und `YOUR_CAPTURE_TOKEN` durch den kopierten Token. Kategorie, MIME-Typ und Daten bleiben leer. Mindwtr Dev verwendet das Paket `tech.dongdongbh.mindwtr.dev`; Aktion und Klasse bleiben gleich.

Jede angenommene Erfassung wird separat vorgemerkt, auch bei gleichem Text. Beim nächsten Öffnen importiert Mindwtr sie in den Eingang. Der Intent öffnet die App nicht und synchronisiert nicht im Hintergrund. Er akzeptiert nichtleeren Text mit höchstens 2.000 Zeichen, keine Audioaufnahmen oder Dateien. Senden Sie zum Ausprobieren zwei kurze Notizen, bevor Sie Mindwtr öffnen, und prüfen Sie, ob beide ankommen. Nach einem erzwungenen Stopp kann Android Broadcasts bis zum nächsten Öffnen blockieren.

Weitere Angaben zu den Feldern finden Sie in [Taskers Intent-Anleitung](https://tasker.joaoapps.com/userguide/en/intents.html).

### Startbildschirm-Widget

Über den Pfeil im Android-Aufgabenwidget lässt sich die Gruppierung der aktuellen Liste ändern. In einem gespeicherten Fokusfilter werden nur die nächsten Aktionen gruppiert. Heute, fällige Durchsichten und anstehende Aufgaben behalten ihre eigenen Überschriften. In der Schnellerfassung auf dem Android-Startbildschirm suchst du mit `#` oder `@` nach gespeicherten Tags oder Kontexten. Mit `!` wählst du einen Bereich. Wenn du einen Kontext direkt auswählst, öffnet ein Tipp auf den Widget-Titel die Kontextansicht mit diesem Kontext.

Ein Tippen auf die Überschrift eines Widgets mit gespeichertem Fokus-Filter öffnet Fokus mit dem ausgewählten Filter und seinen Bedienelementen. Widgets mit gespeicherten Kontextfiltern öffnen entsprechend die Kontextansicht.

Im Android-Aufgaben-Widget öffnet die freie Fläche nun die gewählte Liste; Kompakt und iOS öffnen weiterhin Fokus.

zeigen gemischte Kontext-, Tag- und Filterlisten den Status neben den Aufgabendetails, ohne Auswahl oder Sortierung zu ändern. Die Android-Widget-Konfiguration bietet Standard, Keine Gruppierung, Kontext, Projekt und Priorität (wenn aktiviert). Standard übernimmt gespeicherte Filtergruppen und lässt andere Listen ungegliedert. Jedes Widget speichert seine Wahl. iOS übernimmt gespeicherte Filtergruppen. Es gibt eine Ebene ohne einklappbare Widget-Gruppen; die Struktur der eingebauten Liste Heute bleibt erhalten. Gespeicherte Fokus-Filter verwenden die Fokusabschnitte der App, einschließlich Nächste Aktionen, Durchsicht fällig und Anstehend, ohne unpassende Aufgaben aus Eingang oder Irgendwann/Vielleicht hinzuzufügen.

Die folgenden Bedienelemente gelten für Android. Für iOS siehe **iOS-Widget auf dem Home-Bildschirm** weiter unten.

1. Startbildschirm lange drücken
2. **Widgets** wählen
3. **Mindwtr** suchen und das Widget **Aufgaben**, die einzellige Schaltfläche **Schnellerfassung** oder auf Android das optionale kleinere Widget **Kompakt** hinzufügen. Das Aufgaben-Widget zeigt eine **+**-Schaltfläche und Ihre Aufgaben, jeweils mit Prioritätsfarbe, Projekt oder Bereich und Fälligkeitsdatum. Auf Android zeigt ein neu hinzugefügtes Aufgaben-Widget **Heute** (bisher Fokus), mit dem Eingangszähler in der Kopfzeile und einer kurzen Ansicht von Heutiger Fokus und Heute. Durchsicht fällig und Anstehend gehören nicht zur eingebauten Liste Heute; die Umbenennung ändert ihren Inhalt nicht. Tippen Sie auf den Titel, um diese Liste in Mindwtr zu öffnen. Um die Widget-Liste zu wechseln, tippen Sie auf den separaten kleinen Pfeil nach unten. Die Kopfzeile verwendet denselben Design-Hintergrund wie der Widget-Inhalt. Es öffnet sich eine Auswahl mit Heute, Eingang, Nächste Aktionen, Warten auf, Irgendwann/Vielleicht und Ihren **gespeicherten Filtern**. Die Android-Auswahl aktualisiert sich beim Öffnen und bei jedem neuen Widget-Schnappschuss von Mindwtr, auch nach dem Umbenennen oder Löschen gespeicherter Filter. Tippen Sie einen Eintrag an, und das Widget wird neu gezeichnet. Um ein einzelnes Projekt auf einem Widget zu zeigen, speichern Sie in der App einen Fokus-Filter für dieses Projekt und wählen Sie ihn hier aus. Das funktioniert auf jedem Launcher, und manche Launcher bieten selbst keine Bearbeitungsaktion für Widgets. Sie können mehrere Aufgaben-Widgets mit verschiedenen Listen hinzufügen. Nachdem Mindwtr einmal ausgeführt und den ersten Android-Widget-Schnappschuss veröffentlicht hat, stehen die Standardlisten für neu hinzugefügte Aufgaben-Widgets und Listenwechsel bereit, ohne dass die App erneut geöffnet werden muss. Öffnen Sie Mindwtr einmal, um die Widgets zu initialisieren. Android bestimmt, wann die Hintergrundsynchronisierung läuft. Wenn Mindwtr eine Änderung auf dem Gerät speichert, fordert es eine Widget-Aktualisierung an. Beim Listenwechsel werden lokal gespeicherte Daten gelesen. In 1.3.6 und früher veröffentlicht Mindwtr Schnappschüsse für gespeicherte Filter bei Bedarf.
4. Tippen Sie in einem Aufgabenlisten-Widget auf eine Aufgabe, um das kleine native Aufgabenblatt zu öffnen. Im Aufgaben-Widget können Sie die Aufgabe über den Ring am Zeilenanfang abschließen. Über die Erfassungsschaltfläche in jedem der drei Android-Widgets können Sie eine Aufgabe erfassen.

**Anstehend.** Sie können **Anstehend** in der Listenauswahl des Android-Aufgaben-Widgets oder unter **Widget bearbeiten** ab iOS 17 wählen. Die Liste entspricht **Fokus → Anstehend**: Nächste Aktionen, die an einem anderen Tag innerhalb der nächsten sieben Tage beginnen oder wiederkehren, mit denselben Bereichs- und Fokusfiltern. Jede Zeile zeigt das Start- oder Wiederkehrdatum. Unter Android erledigt ein Tipp auf den Kreis die Aufgabe; ein Tipp auf die Zeile öffnet wie in anderen Aufgabenlisten **Erledigen** und **Öffnen**. Unter iOS bleibt Anstehend eine Vorschau ohne Erledigungsring, die die Aufgabe öffnet. Eine leere Liste bleibt leer; die Standardliste Heute und Kompakt bleiben unverändert. fordert eine Listenauswahl im Android-Aufgaben-Widget eine lokale Aktualisierung an, auch ohne Synchronisierung. Der Launcher kann die Anzeige verzögern. iOS behält den Stand, bis Mindwtr eine Aktualisierung veröffentlicht.

**Kontexte und Tags.** Wählen Sie in der Listenauswahl des Android-Aufgaben-Widgets einen **Kontext** oder **Tag** direkt aus, ohne einen Filter zu speichern. Diese Listen enthalten passende unerledigte Aufgaben aus Eingang, Nächste Aktionen, Warten auf und Irgendwann/Vielleicht. Dabei gelten die Bereichs- und Projektsichtbarkeit, nicht die aktuellen Fokus-Kriterien. Der Listenwechsel verändert keine Aufgaben. Wenn Mindwtr läuft, speichert es die angebotenen Kontexte, Tags und gespeicherten Filter gemeinsam zwischen; danach können Sie bei geschlossener App zwischen ihnen wechseln. Eine leere Auswahl bleibt leer. Kompakt- und iOS-Widgets bleiben unverändert.

Wenn Heute ausgewählt ist, zeigt das Aufgaben-Widget zuerst Heutiger Fokus, danach Heute einschließlich überfälliger Aufgaben. Leere Plätze werden nicht mit weiteren nächsten Aktionen gefüllt. Auf Android gelten die Filter und die Sortierung des Fokus-Bildschirms. Die dort gesetzten Filter gelten auch für das Widget: Kontexte, Tags, Priorität, Energie, Zeitaufwand und ein gespeicherter Filter. Auch die auf dem Fokus-Bildschirm gewählte Sortierung gilt, und das Widget wird aktualisiert, sobald Sie eines von beidem ändern. Der in der App ausgewählte Bereich schränkt jede Widget-Liste ein. Aktivieren Sie unter Android in den Widget-Einstellungen **Nächste Aktionen hinzufügen, deren Startdatum erreicht ist** und unter iOS in **Widget bearbeiten** den Schalter **Include available actions**, um nach Heute einen Abschnitt **Verfügbare Aktionen** hinzuzufügen: nächste Aktionen, deren Startdatum erreicht ist. Aktionen ohne Datum, künftige Starts und zur Überprüfung fällige Aufgaben bleiben draußen, und nichts wird markiert. Die Option ist standardmäßig aus; unter Android hat jedes Widget seine eigene Einstellung.

Das Android-Widget Kompakt verwendet kleinere Schrift und eine flache Heute-Liste für kleine Widget-Flächen. Es zeigt Heutiger Fokus und Heute unter der Überschrift **Heute**. Sind beide leer und gibt es Nächste Aktionen, wechselt die Überschrift zu **Nächste Aktionen**. Beim Ändern der Widget-Größe werden so viele Aufgaben angezeigt, wie hineinpassen, höchstens jedoch alle verfügbaren Aufgaben. Es hat weder eine Listenauswahl noch eine direkte Abschluss-Schaltfläche; beim Antippen einer Aufgabe öffnet sich dasselbe native Aufgabenblatt. können die Widgets Aufgaben und Kompakt einen durchsichtigen Hintergrund haben. Drücken Sie lange auf das Widget, öffnen Sie seine Einstellungen und setzen Sie **Hintergrund** auf **Durchsichtig, helle Schrift** für ein dunkles Hintergrundbild oder auf **Durchsichtig, dunkle Schrift** für ein helles Hintergrundbild. Die Schriftfarbe bleibt gleich, egal welches App- oder Systemdesign aktiv ist. **Standard** behält den normalen Hintergrund, und jedes Widget behält seine eigene Wahl. Nur der Hintergrund verschwindet; Text, Zeilen und die Erfassungsschaltfläche bleiben. Das Widget **Schnellerfassung** hat keinen Hintergrund und daher keine solche Einstellung. Unter Android 11 und älter öffnet das Hinzufügen eines Kompakt-Widgets jetzt zuerst seine Einstellungen, wie beim Aufgaben-Widget.

Auf Android öffnet ein Tippen auf eine Aufgabenzeile in Aufgaben oder Kompakt ein kleines Aufgabenblatt über dem Startbildschirm, ohne die Haupt-App zu öffnen. Das Blatt zeigt den Titel, das Projekt oder den Bereich, die Notiz, die Kontexte und Tags, das Start- und das Fälligkeitsdatum sowie die Priorität. **Abschließen** hakt die Aufgabe genauso ab wie der Ring im Aufgaben-Widget, mit demselben kurzen Fenster zum Rückgängigmachen. **Öffnen** bringt Sie zur Aufgabe in der App.

Auf Android wird die Zeile beim Tippen auf den Ring im Aufgaben-Widget sofort durchgestrichen. Tippen Sie innerhalb von etwa drei Sekunden erneut darauf, um den Abschluss rückgängig zu machen. Danach verschwindet die Zeile aus den Widgets Aufgaben und Kompakt und schafft Platz für die übrigen Aufgaben, ohne die App zu öffnen. Der Abschluss bleibt auf dem Gerät gespeichert, bis zur nächsten Hintergrundsynchronisierung oder bis Mindwtr das nächste Mal geöffnet wird, je nachdem, was zuerst eintritt; Mindwtr übernimmt ihn dann und synchronisiert ihn mit Ihren anderen Geräten.

**Status bei der Widget-Erfassung.** Zeigt das Android-Widget Aufgaben **Eingang**, **Nächste Aktionen**, **Warten auf** oder **Irgendwann/Vielleicht**, beginnt sein Erfassungsfenster mit diesem Status, den Sie vor dem Speichern ändern können. **Heute**, **Anstehend**, gespeicherte Filter, Kontexte und Tags verwenden standardmäßig Eingang. Ein Widget, das einen einzelnen Kontext oder Tag zeigt, öffnet sein Erfassungsfenster mit diesem Kontext oder Tag bereits eingetragen. Sie können ihn vor dem Speichern ändern oder löschen. Andere Eigenschaften weist das Widget nicht automatisch zu. Explizite Schnellerfassungsangaben können den abgeleiteten Standard überschreiben; Ihre ausdrückliche Wahl im Statusfeld hat Vorrang. Kompakt, das eigenständige Schnellerfassungs-Widget, die Kachel, die Benachrichtigung und die Capture-Verknüpfung verwenden weiterhin standardmäßig Eingang.

**Schaltfläche Kontexte.** Das Android-Erfassungsfenster hat eine Schaltfläche **Kontexte**, wenn Sie bereits Kontexte verwenden. Tippen Sie darauf, um Ihre Kontexte mit einem Suchfeld zu sehen, und geben Sie einige Buchstaben ein, um die Liste einzugrenzen. Exakte Namen stehen zuerst, dann Namen, die mit Ihrer Eingabe beginnen. Tippen Sie auf einen Kontext, oder drücken Sie Fertig, um den ersten Treffer zu übernehmen. Mindwtr fügt ihn an der Cursorposition ein, zum Beispiel `@garage` oder `@"Two words"`, und bringt Sie zum Text zurück. Ein Kontext, der schon im Text steht, wird nicht erneut angeboten. Drücken Sie Zurück, um die Liste zu schließen, ohne einen Kontext zu wählen.

Auf Android öffnen die Erfassungsschaltfläche in jedem der drei Widgets, die Schnelleinstellungskachel, die App-Verknüpfung und die Erfassungsbenachrichtigung dasselbe native schwebende Erfassungsfenster über dem, was Sie gerade tun, ohne die Haupt-App zu öffnen. **Speichern** legt die Erfassung sicher in der Warteschlange ab, zeigt kurz eine Bestätigung und schließt das Fenster. Der gewählte Status bleibt bei Text- und Audioerfassungen bis zum Import erhalten; erst dann erscheint die Aufgabe möglicherweise in ihrer Liste. Bei Texterfassungen übernimmt Mindwtr die Aufgabe danach im Hintergrund und synchronisiert sie mit Ihren anderen Geräten, ohne die App zu öffnen. Lässt Android diesen Hintergrundlauf nicht zu, erscheint die Aufgabe beim nächsten Öffnen von Mindwtr. iOS erfasst wie bisher über die App.

Bei aktivierter Spracherkennung erscheint auch eine Mikrofontaste in diesem nativen Android-Fenster. Nehmen Sie auf, tippen Sie auf Stopp und dann auf Speichern; die Haupt-App bleibt geschlossen. Aufnahmen werden auf dem Gerät gespeichert und beim nächsten Öffnen von Mindwtr oder bei der Rückkehr in den Vordergrund mit dem konfigurierten Anbieter transkribiert. F-Droid verwendet Offline-Whisper. Schlägt die Transkription fehl, bleibt die Aufnahme für einen weiteren Versuch erhalten. Die Aufnahme endet beim Verlassen des Fensters und ist auf fünf Minuten begrenzt.

Auf Android zeigen Fälligkeitsangaben **Heute**, den Wochentag für Aufgaben innerhalb der nächsten Woche oder ein kompaktes Datum im Datumsformat der App für spätere Aufgaben. Überfällige und heute fällige Aufgaben werden hervorgehoben.

lassen sich die Listen der Android-Widgets Aufgaben und Kompakt über 20 Aufgaben hinaus scrollen. Bei sehr langen Listen öffnet **Alle anzeigen** am Ende die vollständige ausgewählte Liste in Mindwtr. Eine Einstellung für die Anzahl der Aufgaben ist nicht nötig.

### iOS-Widget auf dem Home-Bildschirm

Das normale mittelgroße Widget stellt Aufgabentitel und Abschlussringe in den Vordergrund. Es verwendet eine kompakte Listenüberschrift und zeigt Datumsangaben neben den Aufgaben; Projekt- und Kontextdetails bleiben über VoiceOver verfügbar. Der Datumsuntertitel und überflüssige Abschnittsüberschriften entfallen automatisch. Die Zeilenzahl richtet sich nach Höhe und Schriftgröße: Größere Schrift zeigt weniger Aufgaben, statt die Bedienelemente zu verkleinern. Andere Größen und Kompakt behalten ihre bisherige Detailansicht.

Wählen Sie **Aufgaben** für das reguläre Widget in klein, mittel oder groß (zusätzlich extragroß auf unterstützten iPads), oder **Kompakt** für kleinere Schrift und eine flache Heute-Liste. Kompakt hat weder Listenauswahl noch Abschlussringe; mittlere und größere Varianten öffnen weiterhin Aufgaben und die Schnellerfassung.

Die eingebaute Heute-Liste in Aufgaben und Kompakt zeigt zuerst Heutiger Fokus und Heute einschließlich überfälliger Aufgaben. Ist diese Liste leer, erscheinen stattdessen Nächste Aktionen; die kurze Überschrift Heute oder Nächste zeigt die aktuelle Liste an. Eine nicht leere Heute-Liste wird nicht mit nächsten Aktionen gemischt. Die Zeilenzahl passt sich an Widget- und Schriftgröße an. Filter, Design und Sortierung der App gelten weiterhin.

Ab iOS 17 wählen Sie durch langes Drücken auf das Aufgaben-Widget und **Widget bearbeiten** zwischen Heute, Eingang, Nächste Aktionen, Warten auf, Irgendwann/Vielleicht und einem gespeicherten Filter. Mehrere Widgets können unterschiedliche Listen zeigen; eine ausdrücklich gewählte Liste außer Heute wechselt nie automatisch zu einer anderen Liste. Ein Tippen auf einen Ring merkt den Abschluss vor; erneutes Tippen innerhalb von drei Sekunden macht ihn rückgängig. Danach wird die Zeile ausgeblendet und eine weitere zwischengespeicherte Aufgabe kann nachrücken. WidgetKit kann die sichtbare Aktualisierung verzögern. Der Abschluss bleibt sicher vorgemerkt, bis Mindwtr läuft und ihn speichert; Abschluss und Synchronisierung erfolgen über die App.

Für ein einzelnes Projekt speichern Sie in Mindwtr einen passenden Filter und wählen ihn unter **Widget bearbeiten**. Die Listenauswahl gehört zum normalen **Mindwtr**-Widget, auch in kleiner und mittlerer Größe; Kompakt behält die Heute-Liste.

Die Überschrift, die Leeransicht und das kleine Widget öffnen beim Tippen die angezeigte Liste. Mittlere und größere Widgets öffnen einzelne Aufgaben in Mindwtr; **+** öffnet die Schnellerfassung. Die Ringe des kleinen Widgets sind ab iOS 17 bedienbar. Ältere iOS-Versionen verwenden das standardmäßige Heute/Nächste-Verhalten ohne direktes Abhaken oder Listenauswahl. WidgetKit bestimmt den Aktualisierungszeitpunkt. Sperrbildschirm-Widgets bleiben unverändert.

### iOS-Sperrbildschirm-Widget

Unter iOS 16 oder neuer zeigt Mindwtr die aktuelle Fokusaufgabe ohne Entsperren:

1. Sperrbildschirm lange drücken und **Anpassen** wählen
2. Widgetbereich auswählen und **Mindwtr Focus** hinzufügen
3. Rechteckiges Widget (oberste Fokusaufgabe), einzeiliges Widget über der Uhr oder runden Fokuszähler wählen

Alle öffnen beim Antippen „Fokus“ und folgen dem monochromen Sperrbildschirmstil.

### Android-Schnelleinstellungskachel

1. Bearbeitungsmodus der Android-Schnelleinstellungen öffnen
2. **Mindwtr**-Kachel hinzufügen
3. Kachel antippen, um dasselbe kleine Erfassungsfenster wie unter „Startbildschirm-Widget“ beschrieben zu öffnen

### Schnellerfassung in der Android-Benachrichtigungsleiste

Für Erfassung mit einem Wischen, auch vom Sperrbildschirm:

1. **Einstellungen → Benachrichtigungen** öffnen
2. **Schnellerfassung in der Benachrichtigungsleiste** aktivieren
3. Benachrichtigung jederzeit antippen, um dasselbe kleine Erfassungsfenster wie unter „Startbildschirm-Widget“ beschrieben zu öffnen

Die Benachrichtigung ist lautlos und bleibt unten. Deaktivieren Sie den Schalter zum Entfernen. iOS unterstützt keine dauerhaften Benachrichtigungen; verwenden Sie dort Widget oder Kurzbefehle.

### Android-Sprach-App-Aktionen

Android-Builds stellen unterstützten Assistenten (einschließlich Gemini-/Assistant-Oberflächen über Android App Actions) eine Erfassungsaktion bereit. Per Sprache erstellte Erfassungen öffnen einen Bestätigungsablauf für Titel und Notiz.

### Android-Systemsuche

Aktiviere **Einstellungen → Allgemein → In der Systemsuche anzeigen** (standardmäßig aus, Android 12+), damit die Systemsuche und kompatible Launcher deine Aufgaben, Projekte und Bereiche über den Titel finden. Der Index enthält nur Titel sowie minimale Status-, Fälligkeits- und Projekt-/Bereichs-Metadaten — niemals Beschreibungen, Notizen oder Anhänge — und nichts verlässt das Gerät. Ein Tipp auf ein Ergebnis öffnet das Element in Mindwtr; wird der Schalter deaktiviert, wird alles aus dem Index entfernt.

### Android-Intents zur Kontextautomatisierung

Automatisierungs-Apps wie Tasker, MacroDroid oder Phone Profiles können einen Mindwtr-Kontext aktivieren. Verwenden Sie für reine Hintergrundauslöser den Android-Broadcast. Mindwtr prüft passende, jetzt verfügbare `/next`-Aktionen und sendet nur bei vorhandener Arbeit eine Benachrichtigung. Diese öffnet die passende Kontextansicht.

| Feld | Wert |
| --- | --- |
| Paket | `tech.dongdongbh.mindwtr` |
| Klasse | `tech.dongdongbh.mindwtr.contextautomation.ContextAutomationReceiver` |
| Ziel | Broadcast Receiver |
| Aktivieren | `tech.dongdongbh.mindwtr.action.ACTIVATE_CONTEXT` |
| Deaktivieren | `tech.dongdongbh.mindwtr.action.DEACTIVATE_CONTEXT` |
| String-Extra | `context=parents` oder `context=@parents` |

```bash
adb shell am broadcast -n tech.dongdongbh.mindwtr/.contextautomation.ContextAutomationReceiver -a tech.dongdongbh.mindwtr.action.ACTIVATE_CONTEXT --es context parents
adb shell am broadcast -n tech.dongdongbh.mindwtr/.contextautomation.ContextAutomationReceiver -a tech.dongdongbh.mindwtr.action.DEACTIVATE_CONTEXT --es context parents
```

URL-Form:

| URL | Aktion |
| --- | --- |
| `mindwtr://contexts?token=%40parents&contextAction=activate` | `@parents` aktivieren |
| `mindwtr://contexts?token=%40parents&contextAction=deactivate` | `@parents` deaktivieren |

```bash
adb shell am start -a android.intent.action.VIEW -d 'mindwtr://contexts?token=%40parents&contextAction=activate' tech.dongdongbh.mindwtr
```

Hinweise:
- URLs können Mindwtr öffnen; verwenden Sie für den Hintergrund den Broadcast Receiver.
- Namen werden zu `@context` normalisiert; `parents` und `@parents` entsprechen `@parents`.
- Hierarchische Kontexte schließen Untergruppen ein; `@parents` entspricht auch `@parents/errands`.
- Ohne passende verfügbare `/next`-Aktionen bleibt Mindwtr lautlos.
- Deaktivierung ist derzeit eine lautlose wirkungslose Aktion. Sie bestätigt den Ausstiegsauslöser für einen künftigen aktiven Kontextstatus und löscht, verbirgt oder ändert keine Aufgaben.
- Unter Android kehrt Mindwtr nach Kontextautomatisierungs-URLs/-Intents in den Hintergrund zurück. Tippen Sie auf die Benachrichtigung, um die Kontextansicht zu öffnen.
- Mindwtr erkennt Orte oder Gerätezustände nicht selbst; die Automatisierungs-App bestimmt den Auslöser.

### Apple-Kurzbefehle

Auf iPhone und iPad stellt Mindwtr native Apple-Kurzbefehlsaktionen für Eingangserfassung und GTD-Ansichten wie Fokus, Warten, Irgendwann, Projekte, Durchsicht und Kalender bereit. Siehe [Apple-Kurzbefehle](/de/power-users/apple-shortcuts).

### Apple-Watch-App

Die native Apple-Watch-App wurde auf einer gekoppelten physischen Watch mit watchOS 10 oder neuer getestet und ist im stabilen App-Store-Build enthalten. Installiere Mindwtr über die Watch-App auf dem iPhone auf der Watch.

- **Erfassen:** Tippe auf **Sprechen**, um Audio auf der Watch für die Transkription auf dem iPhone aufzunehmen. Tippe auf **Tippen**, um Text einzugeben; das iPhone kann seine Tastatur als optionale Eingabemethode anbieten. Die Erfassung landet im lokalen Mindwtr-Eingang; Cloud-Synchronisierung ist optional.
- **Fokus:** Prüfe Fokus-Aufgaben, schließe eine ab oder verschiebe sie auf morgen.
- **Pomodoro:** Starte und steuere den mit Mindwtr auf dem iPhone verknüpften Timer.

Die Watch hält Erfassungen bereit, wenn das iPhone nicht verfügbar ist, und übermittelt sie nach der erneuten Verbindung.

Öffne eine Focus-Aufgabe auf der Watch, um ihre Beschreibung zu lesen und Checklistenpunkte abzuhaken oder wieder zu öffnen. Bereits empfangene Details bleiben offline lesbar. Änderungen werden auf der Watch gespeichert und später auf dem iPhone verarbeitet. Öffne Mindwtr nach dem erneuten Verbinden auf dem iPhone. Eine Empfangsbestätigung bedeutet noch nicht, dass die Aufgabe gespeichert wurde.

Andere auf dem iPhone ergänzte oder umsortierte Punkte bleiben erhalten. Umbenannte, entfernte oder nicht eindeutig erkennbare Punkte müssen vom iPhone aktualisiert werden. Aufgaben im Listenmodus folgen denselben Abschlussregeln wie auf dem Telefon. Zu große Details zeigen einen Hinweis zum Öffnen auf dem iPhone; eine gekürzte Checkliste wird nicht als vollständig angezeigt. Beschreibungen bearbeiten, Punkte hinzufügen oder umsortieren und Anhänge bleiben Aufgaben für das Telefon.

### URL-Schema-Schnellerfassung

Mindwtr registriert `mindwtr://` für iOS-Kurzbefehle, Tasker und andere Automatisierungen.

| URL | Aktion |
| --- | --- |
| `mindwtr://capture?title=Buy%20groceries` | Erfassung mit Titel öffnen |
| `mindwtr://capture?title=Buy%20groceries&note=From%20store` | Mit Titel und Notiz öffnen |
| `mindwtr://capture?title=Buy%20groceries&project=Shopping&tags=errands,home` | Mit Projekt und Tags öffnen |

Hinweise:
- `title` ist erforderlich (Alias: `text`).
- `note` ist optional (Alias: `description`).
- `project` findet ein aktives Projekt ohne Beachtung der Groß-/Kleinschreibung oder erstellt es.
- `tags` ist kommagetrennt und wird vor dem Speichern in `#tag` normalisiert.

iOS-Kurzbefehlsbeispiel:
1. **Kurzbefehle** öffnen und Kurzbefehl erstellen.
2. **Nach Eingabe fragen** hinzufügen (Aufgabentitel).
3. **URLs öffnen** mit `mindwtr://capture?title=[Provided Input]`.
4. Ausführen; Mindwtr öffnet die Erfassung zur Prüfung.

### Syntax für „Schnell hinzufügen“

| Syntax | Beispiel | Ergebnis |
| ------------ | ----------------- | ------------------ |
| `@context` | `@home` | Kontext hinzufügen; `@person/todd` fügt einen verschachtelten Kontext hinzu |
| `#tag` | `#focused` | Tag hinzufügen |
| `+Project` | `+HomeReno` | Projekt zuweisen |
| `+Multi Word` | `+New Project` | „New Project“ zuweisen |
| `+"Quoted Name"` | `+"New Project" call Bob` | Anführungszeichen begrenzen mehrteilige Namen (auch `!"Area Name"`, `@"Two words"` und `#"two words"`) |
| `!Area` | `Plan roadmap !Work` | Bereich zuweisen |
| `%Person` | `Ask %Jim for budget` | „Zugewiesen an“ setzen (die Person, die die Aufgabe betrifft; der Status bleibt unverändert); `%"Full Name"` für neue mehrteilige Namen |
| `/area:<name>` | `/area:Personal` | Bereich zuweisen (ohne Leerzeichen) |
| `/due:date` | `/due:friday` | Fälligkeitsdatum |
| `/remind-due:<duration>` | `/remind-due:1d` | Vorlauf der Fälligkeitserinnerung |
| `/remind-start:<duration>` | `/remind-start:30m` | Vorlauf der Starterinnerung |
| `/energy:<level>` | `/energy:medium` | Energie (`low`, `medium`, `high`) |
| `/priority:<level>` | `/priority:high` | Priorität (`low`, `medium`, `high`, `urgent`) |
| `/estimate:<duration>` | `/estimate:45m` | Setzt den Zeitbedarf |
| `/note:text` | `/note:call back` | Beschreibung |
| `/status` | `/next`, `/waiting`, `/someday`, `/reference`, `/done`, `/archived`, `/inbox` | Status |

Du kannst beim Erfassen eine Voraberinnerung setzen: `Call dentist /due:tomorrow 3pm /remind-due:1d` oder `Meeting /start:tomorrow 10am /remind-start:30m`. Das zugehörige `/due:` oder `/start:` muss eine Uhrzeit enthalten. Verwende eine ganze Zahl mit `m`, `h`, `d` oder `w`; Fälligkeitserinnerungen unterstützen bis zu 7 Tage, Starterinnerungen 5, 15, 30 oder 60 Minuten. Mit `0m` schaltest du eine Voraberinnerung aus. Ungültige Werte bleiben sichtbar und müssen vor dem Speichern korrigiert werden. Die Befehle verwenden die vorhandenen Erinnerungseinstellungen und aktivieren keine ausgeschalteten Benachrichtigungen. Mehrere unabhängige Erinnerungszeitpunkte werden nicht unterstützt.

`/estimate:5m`, `/estimate:45m` und `/estimate:1h30m` setzen den geschätzten Zeitbedarf; `/duration:` ist ein Alias. Eigene Werte behalten ihre genaue Minutenzahl. Gültige Befehle werden aus dem Titel entfernt; ungültige oder unvollständige bleiben sichtbar. Normaler Text wie „Einen 30-minütigen Vortrag ansehen“ setzt keinen Zeitbedarf. Eine ausdrücklich im Erfassungsformular gewählte Schätzung hat Vorrang; die Kalendererfassung behält ihre gewählte Dauer. Ist **Zeitabschätzungen** in den Einstellungen ausgeschaltet, werden `/estimate:` und `/duration:` nicht ausgewertet und bleiben im Titel; die Syntaxhilfe führt sie dann nicht auf.

**Datumsformate:** today, tomorrow, friday, next week, in 3 days, 2025-01-15, 26.06., 26.06.2026

Eine Datums- oder Zeitangabe am Ende der Eingabe wird zum Fälligkeitsdatum: `Grab a coffee with Marta Jun 23 6pm` erzeugt eine Aufgabe, fällig am 23. Juni um 18 Uhr. Die Erkennung liest nur das Ende des Textes, ein Titel wie "Review June report" bleibt also unverändert. Standardmäßig bleibt der Titel genau wie eingegeben; aktivieren Sie **Schnell-hinzufügen-Text bereinigen** (Einstellungen → GTD), um die erkannten Wörter zusätzlich zu entfernen, sodass "Grab a coffee with Marta" übrig bleibt. Deaktivieren Sie **Daten in natürlicher Sprache erkennen** (Einstellungen → GTD, standardmäßig aktiviert), damit Datumsangaben reiner Text bleiben und kein Datum gesetzt wird. Explizite Tokens wie `/due:friday` funktionieren unabhängig davon und haben Vorrang vor der Erkennung. Beide Einstellungen werden zwischen Ihren Geräten synchronisiert. Läuft die App auf Deutsch, Spanisch, Französisch, Italienisch, Japanisch, Niederländisch, Portugiesisch, Russisch, Schwedisch oder Chinesisch, werden auch Datumsangaben in dieser Sprache erkannt — englische Formulierungen funktionieren weiterhin in jeder Sprache.

---

## Audioerfassung

### Einrichtung

1. **Menü → Einstellungen → Erweitert → KI-Assistent**
2. **Sprache zu Text** aktivieren
3. **Anbieter**:
   - **OpenAI / Gemini**: Cloud, API-Schlüssel erforderlich
   - **Offline (Whisper)**: lokal; Modell (Tiny oder Base) in den Einstellungen laden
4. Unter **Einstellungen → Allgemein** gegebenenfalls Audio als **Standarderfassung** wählen

### Verwendung

- In der Schnellerfassung den Tab **Audio** öffnen
- Mikrofon zum Aufnehmen antippen
- Aufnahme stoppen, um sie zu transkribieren
- **Intelligent auswerten** extrahiert Daten und Felder automatisch

---

## Eingang

Ihre Erfassungszone. Verwenden Sie **Gedankensammlung** für geführte Fragen zu Beruf, Zuhause, Personen, Besorgungen und offenen Vorgängen.

### Aufgaben hinzufügen

1. Unteres Eingabefeld antippen
2. Teilen-Menü anderer Apps verwenden
3. Startbildschirm-Widget antippen
4. Aufgabe mit Schnell-hinzufügen-Syntax eingeben
5. Hinzufügen oder `Enter`

### Eingang verarbeiten

**Eingang verarbeiten** umfasst Eingangseinträge sowie Einträge aus Irgendwann/Vielleicht, deren Überprüfungsdatum erreicht ist. Die Anzahl kann daher höher sein als die Eingangsanzeige, die nur Eingangseinträge zählt. Andere Aufgaben mit erreichtem Überprüfungsdatum gelangen nicht automatisch in diese Warteschlange.

Eine gültige nächste Aktion ist eine klare, konkrete Handlung. Kontexte, ein Projekt und Termine sind optional. Ergänzen Sie sie, wenn sie bei der Entscheidung helfen, wo, wann oder für welches Ergebnis Sie handeln.

**Projekte durchsuchen** ändert die angezeigten Projekte, ohne das Ziel der Aufgabe zu ändern. Wähle **Alle Bereiche**, **Kein Bereich** oder einen bestimmten Bereich; **Kein Bereich** zeigt nur Projekte ohne Bereich.

**Eingang verarbeiten** startet den Klärungsablauf:

1. **Ist eine Handlung erforderlich?**
   - Ja → weiter
   - Nein → Papierkorb oder Irgendwann/Vielleicht
2. **Weniger als 2 Minuten?**
   - Ja → sofort erledigen
   - Nein → weiter
3. **Wer sollte es erledigen?**
   - Ich → Nächste Aktionen
   - Delegieren → Warten
4. **Wo?** (optional)
   - Kontexte auswählen (`@home`, `@work` usw.)
   - Eigene Kontexte hinzufügen
5. **Projekt zuweisen?** (optional)
   - Projekt wählen/überspringen
   - Oder **Ja, daraus ein Projekt machen** für mehrere Aktionen: Projekt benennen und nächste Aktion definieren. Weitere Aktionen landen mit Projekt im Eingang zur eigenen Klärung.

---

## Fokus

In den Aufgabenzeilen von Fokus kennzeichnet ein Pfeil das Anfangsdatum und ein Kalender das Fälligkeitsdatum. Datumsangaben erscheinen als **Heute**, **Morgen** oder als ausgeschriebener Wochentag für das nächste Vorkommen in zwei bis sechs lokalen Kalendertagen. Vergangene Termine und Termine ab sieben Tagen Entfernung behalten das genaue Datum. Angegebene Uhrzeiten bleiben sichtbar. Diese Darstellung gilt automatisch in Fokus.

Im mobilen Fokus klappt ein Tippen auf eine Gruppenüberschrift unter Nächste Aktionen oder Später heute die Zeilen ein. Name und Anzahl bleiben sichtbar. Das Gerät merkt sich die Gruppen getrennt nach Gruppierungsart.

Das zentrale Dashboard zum Erledigen, kein vollständiger Bestand aller `next`-Aufgaben.

### Abschnitte

Die Fokus-Abschnitte erscheinen in dieser Reihenfolge: **Heutiger Fokus → Heute → Nächste Aktionen → Durchsicht fällig → Anstehend**. **Nächste Aktionen gruppieren nach** betrifft nur „Nächste Aktionen“.

| Abschnitt | Inhalt |
| ------------ | ----------------------------------------------------------------------- |
| **Heutiger Fokus** | Für heute markierte Aufgaben, deren Starttag erreicht ist |
| **Heute** | Heute fällige, überfällige oder heute beginnende nächste Aktionen, auch später am Tag |
| **Nächste Aktionen** | Weitere verfügbare nächste Aktionen |
| **Durchsicht fällig** | Offene Verpflichtungen mit fälligem Wiedervorlagedatum; diese Erinnerungswarteschlange ist vom Wochenrückblick getrennt |
| **Anstehend** | Nächste Aktionen, die innerhalb von 7 Tagen starten oder wiederkehren; ein Stern merkt Aufgaben mit künftigem Start für ihren Starttag vor |

Zukünftig beginnende und spätere Aufgaben sequenzieller Projekte bleiben aus den ausführbaren Listen heraus. Eine markierte nächste Aktion mit künftigem Start bleibt bis zu ihrem Starttag unter **Anstehend** und wechselt dann automatisch in den heutigen Fokus, ohne vorher einen Fokusplatz zu belegen. Wiederkehrende Aufgaben ohne Startdatum bleiben reine Vorschau. Verwenden Sie **Kontexte**, **Projekte** oder die **Suche** für den vollständigen Bestand.

Standardsortierung: bald fällig, undatiert, weit in der Zukunft fällig; innerhalb einer Gruppe Priorität (wenn aktiviert), Startzeit, Erstellungsdatum, Titel und ID. Siehe [GTD-Arbeitsablauf](/de/use/gtd-workflow#how-focus-sorts-available-actions).

Das Listensymbol neben **Filter** in der Fokus-Kopfzeile schaltet **Details** um: ausgeschaltet zeigt jede Zeile nur noch ihren Titel, ohne Beschreibungsvorschau und Metadatenzeile — jedes Gerät merkt sich die Auswahl.

### Funktionen

- **Kontextfilter**: Tippen Sie auf einen Kontextchip, um die Liste der Nächsten Aktionen zu filtern.
- **Gespeicherte Filter** für Projekte, Kontexte, Tags, Priorität, Energie und Zeitschätzungen
- **Zum Fokus wischen**: nach rechts wischen und auf **Fokus** tippen, um den Fokusstatus umzuschalten und die Aufgabe nach „Heute“ zu verschieben
- **Langes Drücken für ein Startdatum**: Drücken Sie lange auf eine Aufgabe, um ihr Startdatum zu setzen: **Heute**, **Morgen**, **Nächste Woche** oder ein eigenes Datum. **Heute** ordnet die Aufgabe unter Heute ein, ohne sie als Fokus des Tages zu markieren, sofern **Einstellungen → GTD → Include tasks starting today in Today** aktiviert ist (Standard). Ist diese Einstellung aus, bringt das Startdatum allein die Aufgabe nicht nach Heute. Ein späteres Datum nimmt sie bis zu diesem Tag aus den Aktionslisten. Einer Aufgabe mit Fälligkeitsdatum werden nur Startdaten bis zu diesem Datum angeboten, und eine heute fällige oder überfällige Aufgabe hat kein Menü.
- **Schnellstatus**: Statusplakette antippen
- **Pomodoro (optional)** unter **Einstellungen → GTD → Funktionen → Pomodoro-Zeitgeber**; **Nur Zeitgeber** oder **Zeitgeber mit Aufgabe verknüpfen**, um die Aufgabenauswahl des Zeitgebers und die Aktion **Aufgabe als erledigt markieren** anzuzeigen. Eingeklappt zeigt eine schmale Zeile Restzeit, Phase und den Status **Läuft** oder **Pausiert**.

**Aufgabendaten.** Wähle unter **Filter → Aufgabendaten** **Überfällig**, **Heute**, **Nächste 7 Tage**, **Überfällig + nächste 7 Tage**, **Nächste 14 Tage**, **Nächste 30 Tage** oder **Alle kommenden**. Eine Aufgabe passt, wenn ihr Start-, Fälligkeits- oder Review-Datum im Zeitraum liegt. Die Zeiträume schließen heute ein und verwenden lokale Kalendertage; Alle kommenden umfasst heute und spätere Daten. **Jederzeit** entfernt die Bedingung. Andere Filter und die normalen Sichtbarkeitsregeln der Ansicht gelten weiterhin. Der Bereich „Demnächst“ in Fokus bleibt unverändert; Kalenderereignisse sind nicht enthalten.

**Überfällig** zeigt Aufgaben mit vergangenem Fälligkeitsdatum. **Überfällig + nächste 7 Tage** kombiniert überfällige Fälligkeitsdaten mit Start-, Fälligkeits- oder Prüfdaten von heute bis einschließlich der folgenden sechs Tage, auch später heute. Ein vergangenes Start- oder Prüfdatum allein macht eine Aufgabe nicht überfällig. Speichern Sie den Filter und wählen Sie ihn im Aufgaben-Widget.

Speichere den Filter in Fokus und wähle ihn unter **Gespeicherte Filter** im Android-Aufgabenwidget oder unter **Widget bearbeiten** ab iOS 17. Ein gespeicherter Fokus-Filter verwendet die Fokusabschnitte der App: Heutiger Fokus, Heute, Nächste Aktionen, Durchsicht fällig und Anstehend, mit den gespeicherten Kriterien und der Sortierung. Er reicht weiter als die eingebaute Widget-Liste Heute, fügt aber keine unpassenden Aufgaben aus Eingang oder Irgendwann/Vielleicht hinzu. Die normale Bereichs- und Projektsichtbarkeit gilt weiterhin. Öffne Mindwtr, um die zwischengespeicherte Liste nach einem Tageswechsel oder der Synchronisierung zu aktualisieren. Aktualisiere Geräte, die den Filter verwenden: Ältere App-Versionen wenden die neue Datumsbedingung nicht an.

---

## Durchsicht

Aufgaben prüfen und Status aktualisieren:

- Details ansehen
- schnell erledigen
- zwischen Aufgaben navigieren
- im **Auswahlmodus** mehrere Aufgaben organisieren, verschieben, taggen, teilen oder löschen
- im Wochenrückblick zuerst über **Eingang verarbeiten** die Erfassungen klären

---

## Aufgabenbildschirm

Eine Aufgabe öffnet sich auf einem Bildschirm, der sie zeigt und direkt bearbeiten lässt. Es gibt keine getrennten Tabs für Vorschau und Bearbeiten mehr.

- Oben auf dem Bildschirm stehen ein Kreis, der Titel und der **Fokus**-Stern. Eine Zeile unter dem Titel zeigt den Status und das Projekt. Darunter folgen die Notizen, jedes Feld mit einem Wert und die Checkliste.
- Tippen Sie auf den Status, um ihn zu ändern. Tippen Sie auf das Projekt, um die Aufgabe zu verschieben. Bei einer Aufgabe ohne Projekt steht dort **+ Ziel**.
- Leere Felder liegen unter **Weitere Felder**; die Zahl zeigt, wie viele es sind. Tippen Sie darauf, um sie ein- oder auszuklappen. Ihr Telefon merkt sich die Wahl. Eine Aufgabe aus dem Eingang oder aus der Durchsicht öffnet immer mit ausgeklappten **Weiteren Feldern**.
- Drücken Sie lange auf das Projekt unter dem Titel oder auf einen ausgewählten Kontext oder Tag, um das Projekt, den Kontext oder den Tag zu öffnen.
- Tippen Sie unter der Checkliste auf **+ Element hinzufügen** und schreiben Sie den Eintrag. Die Tastatur bleibt für den nächsten Eintrag offen. Mit dem Stift neben **Checkliste** benennen Sie Einträge um, sortieren oder löschen sie. **Checklistenpunkt hinzufügen…** im **…**-Menü beginnt ebenfalls einen Eintrag.
- **Speichern** erscheint, sobald Sie etwas ändern. **Schließen** fragt bei einer geänderten Aufgabe, ob Sie speichern oder verwerfen möchten.
- Eine schreibgeschützte Aufgabe öffnet sich in einer reinen Leseansicht.

Tippen Sie auf den Kreis vor dem Titel, um Ihre aktuellen Änderungen zu speichern und die Aufgabe abzuschließen. Noch offene Checklistenänderungen werden mitgespeichert. Nach erfolgreichem Speichern schließt sich der Bildschirm, und für einige Sekunden erscheint eine Meldung mit **Rückgängig**. **Rückgängig** stellt die Aufgabe wieder her und entfernt bei einer wiederkehrenden Aufgabe das nächste Exemplar. Schlägt das Speichern fehl, behält der Bildschirm den Entwurf, damit Sie es erneut versuchen können. Referenzmaterial, abgeschlossene und schreibgeschützte Aufgaben haben keinen Kreis. Der Kreis wird außerdem ausgeblendet, wenn **Status** im Layout des Aufgabeneditors ausgeblendet ist.

Auf iPhone und iPad erscheinen Felder mit einem einzelnen Wert (Abschnitt, Daten, Wiederholung, Priorität, Energie, Schätzung und Person) als kompakte einzeilige Zeilen. Tippen Sie auf eine Zeile, um ein kleines Menü oder ein unteres Blatt zu öffnen.

Unter Android werden Kontexte und Tags als Chips unter dem Titel angezeigt. Tippen Sie auf **+**, um einen Eintrag hinzuzufügen, oder auf **Kontexte oder Schlagwörter hinzufügen**, wenn die Aufgabe noch keine hat. Die nächste Zeile zeigt Start-, Fälligkeits- und Wiedervorlagedatum sowie die Wiederholung als Chips. Tippen Sie auf **+** oder, wenn noch nichts gesetzt ist, auf **Terminplanung**, um alle Angaben in einem Blatt zu bearbeiten. Eine gesetzte Zeitschätzung, Energie oder Priorität erscheint ebenfalls als Chip. Tippen Sie auf einen Chip, um seinen Wert zu ändern. Abschnitt und Person bleiben in einzeiligen Zeilen.

Mit dem **Fokus**-Stern im mobilen Editor wählen Sie, ob eine Aufgabe zum Fokus des Tages gehört. Erst **Speichern** übernimmt die Änderung; wenn Sie den Editor ohne Speichern verlassen, wird sie verworfen. Bei einem künftigen Startdatum merkt Mindwtr die Markierung für diesen Tag vor, ohne heute einen Fokusplatz zu belegen. Ein Fälligkeitsdatum allein verschiebt die Aufgabe nicht.

Beschreibungs-Markdown unterstützt Listen und Kontrollkästchen (`- item`, `[ ] item`, `[x] item`). `[[` öffnet in Beschreibungen/Projektnotizen die Verknüpfungsauswahl. Links dienen nur der Navigation; Markdown-Kontrollkästchen beeinflussen die Aufgabencheckliste nicht. Mehrzeiliges Einfügen in einen Checklistenpunkt erzeugt einen Punkt je Zeile (Aufzählungen, Nummerierungen, `[x]` werden erkannt).

**Verantwortliche Person** speichert die Person, die eine Aufgabe betrifft (delegiert, erwartet oder zu besprechen), für die Personen-Ansicht, Vorschläge und die `assigned:`-Suche. Gespeicherte Personen, Notizen und Referenzlinks verwalten Sie unter **Einstellungen → Verwalten**.

Wiederholungsstrategien:
- **Streng** (fester Rhythmus)
- **Nach Abschluss wiederholen**
- **Endet: Nie / Am Datum / Nach N Vorkommen**

In Aufgabenlisten bleibt das Wiederholungssymbol auch bei ausgeblendeten Details sichtbar; die vollständige Beschreibung des Wiederholungsplans erscheint in den Aufgabendetails.

Mindwtr hält eine aktive Instanz. Der Kalender zeigt diese aktive Instanz, wenn sie ein Fälligkeitsdatum oder eine Startzeit hat. Zukünftige Vorkommen werden bis zum Abschluss nicht vorab angelegt, außer als Planungsvorschau mit **Künftige Wiederholungen im Kalender anzeigen**. Im Wiederholungsfeld können Sie Strategie, Vorschau und Serienende festlegen.

### Anhänge

Dateien und Links können im Editor angehängt werden. Audionotizen lassen sich bei aktivierter Option **Audioanhänge speichern** bewahren. Siehe [Anhänge](/de/use/attachments).

---

## KI-Assistent (optional)

Unter **Einstellungen → Erweitert → KI-Assistent**:

- **Klären**: unklare Aufgaben konkretisieren
- **Aufteilen**: Checklisten erzeugen
- **Durchsichtsanalyse**: veraltete Aufgaben hervorheben
- **Copilot**: Kontext-/Tag-/Zeitvorschläge

KI läuft nur auf Anforderung.

---

## Wiederverwendbare Listen

- **Aufgabe duplizieren**: Stammliste kopieren
- **Checkliste zurücksetzen**: alle Punkte abwählen

---

## Kalenderintegration

Mindwtr kann externe Kalender überlagern und datierte Aufgaben in den Gerätekalender übertragen. Einzelheiten: [Kalenderintegration](/de/use/calendar-integration).

Aufgaben in Android-/Google- oder iOS-/Apple-Kalender übertragen:

1. **Menü → Einstellungen → Erweitert → Kalender**
2. **Aufgaben in Kalender übertragen** aktivieren
3. Berechtigung erteilen
4. **Synchronisierungsziel** öffnen
5. Eigenen `Mindwtr`-Kalender oder anderes beschreibbares Ziel wählen

Hinweise zur Einrichtung von Google Kalender unter Android und Apple Kalender unter iOS finden Sie unter [Kalenderintegration](/de/use/calendar-integration).

ICS-Abonnements:

1. **Menü → Einstellungen → Erweitert → Kalender**
2. **ICS-URL** hinzufügen
3. Termine aktualisieren

Externe Termine sind schreibgeschützt. Über **Aufgabe erstellen** entsteht eine separate Mindwtr-Aufgabe mit, sofern verfügbar, Titel, Datum/Uhrzeit, Ort, Beschreibung und Kalendername.

---

## Kalender

In der Tages- und Wochenansicht erscheinen Fristen mit Uhrzeit als **Fällig**-Markierungen zur angegebenen Zeit. Fristen ohne Uhrzeit bleiben im Ganztagsbereich. Eine Aufgabe kann sowohl ihren geplanten Arbeitsblock als auch ihre Frist anzeigen. Fristmarkierungen reservieren keine Zeit und benötigen keine Zeitschätzung. Wähle eine Markierung, um die Aufgabe zu bearbeiten; Markierungen lassen sich weder ziehen noch in der Größe ändern. Monatszellen behalten eine kompakte Aufgabenzeile mit der Fälligkeitszeit.

### Ansichten

- **Monatsansicht**: Aufgaben mit Fälligkeitsdaten
- **Tagesansicht**: Zeitachse mit geplanten Aufgaben und externen Terminen

### Aufgaben planen

1. In der Tagesansicht **Aufgaben planen** antippen
2. Nächste Aktionen wählen oder Todo-Aufgaben suchen
3. Mindwtr findet das früheste freie Zeitfenster und vermeidet Konflikte mit sichtbaren externen Terminen und geplanten Aufgaben
4. Startzeit richtet sich nach der Zeitschätzung

Das Planungsfeld wandelt ungeplante nächste Aktionen oder fällige ungeplante Arbeit in konkrete Zeitblöcke um. Klappen Sie es für mehr Kalenderplatz ein.

### Durch Ziehen umplanen

- Geplanten Aufgabenblock lange drücken
- Auf neue Zeit ziehen (5-Minuten-Raster)
- Loslassen, um Startzeit zu aktualisieren

### Externe Kalender (iCal/ICS)

1. **Menü → Einstellungen → Erweitert → Kalender**
2. ICS-/webcal-URL eingeben
3. Namen vergeben und **Hinzufügen**
4. Termine erscheinen grau in der Tagesansicht

---

## Projekte

Unter **Menü → Projekte**.

### Projektliste

- aktive Projekte anzeigen
- Aufgabenanzahl sehen
- Details antippen
- Stern antippen, um ein Projekt als Priorität zu markieren (höchstens fünf). Markierte Projekte stehen in ihrem Bereich oben
- Projekt lange drücken und **Nach oben verschieben** oder **Nach unten verschieben** wählen, um seinen Platz im Bereich zu ändern. Markierte und nicht markierte Projekte behalten jeweils ihre eigene Reihenfolge. Die Reihenfolge wird mit der auf dem Desktop per Ziehen festgelegten synchronisiert; auf dem Telefon gibt es kein Ziehen und Ablegen

### Projektdetails

- Alle Aufgaben im Projekt anzeigen
- Referenzmaterial des Projekts in einem **Referenz**-Abschnitt unter der Aufgabenliste sehen — auch Referenzen, deren Tags mit den Projekt-Tags übereinstimmen
- Neue Aufgaben hinzufügen
- Mit **Abschnitten** gruppieren (Überschriften, keine Unteraufgaben/Projekte)
- Tippe auf eine Abschnittsüberschrift, um die Aufgaben ein- oder auszuklappen. Mit **+** neben der Überschrift fügst du dem Abschnitt direkt eine Aufgabe hinzu, auch wenn er noch leer ist.
- Aufgabe antippen, um **Abschnitt** zuzuweisen
- Name, Farbe, Notizen bearbeiten
- **Fokusbereich** zuweisen
- **Projekt-Tags** hinzufügen
- Sequenziellen oder parallelen Modus festlegen
- Wiedervorlagedatum festlegen
- Aufgaben bei eigener Sortierung am Griff verschieben; unter eine Abschnittsüberschrift ziehen, um zuzuweisen, oder oberhalb der ersten ablegen, um den Abschnitt zu entfernen
- Projekt über **Aktionen** in den Projektdetails abschließen; übrige Aufgaben werden mit abgeschlossen, das Projekt wandert in den Abschnitt **Abgeschlossen** am Ende der Projektliste, und **Reaktivieren** macht dies rückgängig
- Projekt duplizieren — Projektzeile in der Liste nach rechts wischen oder **Duplizieren** in der Projektdetailansicht verwenden —, um Abschnitte und Aufgaben in eine frische Kopie zu übernehmen (siehe [Wiederverwendbare Listen](/de/use/reusable-lists))

Ab v1.4.1 legt **Einstellungen → GTD → Neue Projektaufgaben beginnen als** fest, welchen Status eine Aufgabe erhält, die Sie in einem Projekt hinzufügen: **Nächstes** (Standard) oder **Irgendwann**. Ein eingegebener Status wie `/waiting` hat immer Vorrang. Wenn Sie „Irgendwann“ wählen, beginnt eine Aufgabe mit Stern, Startdatum oder Fälligkeitsdatum trotzdem als „Nächstes“, auch wenn Mindwtr das Datum aus Ihrem Text liest. Mit nur einem Wiedervorlagedatum bleibt sie in „Irgendwann“. Vorhandene Aufgaben ändern sich nicht, und die Auswahl wird mit Ihren anderen Geräten synchronisiert.

Ab v1.4.0 verwandelt **In Projekt umwandeln** im **⋯**-Menü eines Abschnitts diesen Abschnitt in ein eigenes Projekt. Das neue Projekt übernimmt Namen und Notizen des Abschnitts sowie Bereich und Status des ursprünglichen Projekts. Es ist Sequenziell, wenn der Abschnitt sequenziell war, sonst Parallel. Alle nicht gelöschten Aufgaben des Abschnitts wechseln in derselben Reihenfolge in das neue Projekt, und der Abschnitt wird entfernt. Eine Meldung zeigt Namen und Aufgabenzahl des neuen Projekts mit **Rückgängig**. Das ursprüngliche Projekt muss aktiv sein.

**Projektabschnitt** ist nur bei Aufgaben in Projekten mit Abschnitten relevant.

### Sequenziell und parallel

| Modus | Verhalten |
| -------------- | ---------------------------------------------------- |
| **Sequenziell** | Nur erste verfügbare Projektaufgabe in „Fokus“ |
| **Parallel** | Alle verfügbaren Projektaufgaben können erscheinen |
| **Pro Abschnitt** | Jeder Abschnitt ist parallel oder sequenziell; in **Abschnitte** festlegen |

Sequenzielle Projekte können projektweit oder je Abschnitt laufen. Abschnittsweise wird die erste verfügbare Aufgabe jedes Abschnitts gezeigt.

Stellen Sie den **Ablaufmodus** des Projekts auf **Pro Abschnitt**. Öffnen Sie dann die Projektdetails, gehen Sie zu **Abschnitte** und tippen Sie in einer Abschnittszeile auf die Ablaufschaltfläche, um den Abschnitt parallel oder sequenziell zu machen. Ein kleines Etikett neben dem Abschnittsnamen zeigt die Wahl, nur im Modus „Pro Abschnitt“. Ein sequenzieller Abschnitt bietet nur seine erste verfügbare Aufgabe an, mit denselben Regeln wie sequenzielle Projekte: Ein erster Schritt im Status „Warten“ belegt den Platz, und „Fokus“ kann trotzdem eine markierte oder fällige Aufgabe zeigen. Ein paralleler Abschnitt und Aufgaben ohne Abschnitt bieten alle ihre Aufgaben an. Abschnitte warten nie aufeinander, und die Reihenfolge der Abschnitte schafft keine Abhängigkeit. Beim Wechsel von **Sequenziell → Innerhalb von Abschnitten** starten alle Abschnitte sequenziell; beim Wechsel von Parallel oder **Sequenziell → Über Abschnitte hinweg** starten sie parallel. Die Wahl je Abschnitt bleibt erhalten, wenn Sie in einen anderen Modus und zurück wechseln. Ältere App-Versionen (1.3.6 und früher) zeigen ein Projekt mit „Pro Abschnitt“ als parallel.

---

## Wischaktionen

| Wischen | Schaltflächen |
| ------- | ------------- |
| **Nach rechts** | **Erledigt**, **Fokus** (oder **Aus dem Fokus entfernen**) |
| **Nach links** | **Organisieren** (Status und Ziel), **Termine…** (Start und Fällig), **Löschen** |

Wischen Sie und tippen Sie dann auf eine Schaltfläche. Erledigt schließt die Aufgabe ab, auch im Eingang. Fokus verschiebt eine Eingangsaufgabe in einem Schritt zu Nächste Aktionen und markiert sie, oder lässt sie unverändert, wenn der Fokus voll ist. In Fokus und im Fokus-Schritt der täglichen Durchsicht zeigt Wischen nach rechts nur Erledigt, weil der Stern in der Zeile Fokus bereits hinzufügt oder entfernt. Eine erledigte Aufgabe zeigt **In den Eingang wiederherstellen** statt Erledigt und Fokus. Screenreader bieten dieselben Aktionen im Aktionsmenü der Zeile an.

Beim Abschluss einer Aufgabe wird die aktuelle Zeit gespeichert. Wenn Sie früher fertig waren, wählen Sie stattdessen die tatsächliche Abschlusszeit. Tippen Sie auf iPhone und iPad in einer Aufgabenzeile oder auf dem Aufgabenbildschirm auf den Status und wählen Sie dann **Erledigungszeitpunkt**. Drücken Sie unter Android lange auf die per Wischen eingeblendete Schaltfläche **Erledigt**, die Option **Erledigt** im Statusmenü einer Aufgabenzeile oder den Kreis auf dem Aufgabenbildschirm. Der Zeitstempel **Abgeschlossen** lässt sich später ebenfalls korrigieren.

Tippen Sie im Abschlussdialog auf das Datum oder die Uhrzeit, um es zu ändern. Die eingegebene Dauer bleibt erhalten.

---

## Kontexte

Tippen Sie auf einen Kontext oder Tag, um nur dessen Aufgaben zu sehen. Drücken Sie lange auf einen weiteren Chip, um ihn zur Auswahl hinzuzufügen. Bei mindestens zwei ausgewählten Einträgen wählen Sie **Alle** oder **Beliebig**. Tippen Sie erneut auf den einzigen ausgewählten Chip, um die Auswahl aufzuheben. Verschachtelte Kontexte wie `@person/todd` beschreibt [Kontexte und Tags](/de/use/contexts-tags).

### Ortskontexte

- `@home`: zu Hause
- `@work`: Büro
- `@errands`: unterwegs
- `@agendas`: Gesprächspunkte
- `@computer`: Computer nötig
- `@phone`: Telefon nötig
- `@anywhere`: überall

### Tags

- `#focused`: konzentrierte Arbeit
- `#lowenergy`: einfache Aufgaben
- `#creative`: Ideenfindung
- `#routine`: wiederholte/mechanische Aufgaben

---

## Warten

Es erscheint der Name der zugewiesenen Person direkt in der Liste „Warten“, auch wenn zusätzliche Details ausgeblendet sind.

- alle wartenden Aufgaben anzeigen
- Fristen sehen
- bei Bereitschaft nach „Nächstes“ verschieben
- bei Erhalt erledigen

---

## Irgendwann/Vielleicht

Ab v1.3.1: Ordnen Sie Aufgaben direkt in dieser Liste in Irgendwann-Abschnitte ein.

- Öffnen Sie das Menü einer Aufgabe und wählen Sie **In Abschnitt verschieben…**.
- Wählen Sie mehrere Aufgaben aus, um sie mit derselben Aktion gemeinsam zu verschieben. Die Auswahl enthält leere Abschnitte, **Kein Abschnitt** und **Neuer Abschnitt…**.
- Erstellen Sie mit **Neuer Abschnitt…** in der Liste eine Überschrift. Bei Gruppierung nach Irgendwann-Abschnitt erstellt **Aufgabe hinzufügen** an einer Überschrift eine Aufgabe in diesem Abschnitt.
- Nach dem Speichern können Sie die Verschiebung **rückgängig machen**. Status, Projekt, Projektabschnitt und Termine bleiben erhalten. Namen und Reihenfolge der Abschnitte verwalten Sie unter **Einstellungen → Verwalten**.
- Irgendwann-Projekte lassen sich in dieselben Abschnitte legen. Wenn die Liste nach Irgendwann-Abschnitt gruppiert ist, halten Sie eine Projektzeile gedrückt und wählen **In Abschnitt verschieben…**. Das Projekt behält seine Aufgaben, eigenen Abschnitte und seinen Bereich. Projekte ohne Abschnitt erscheinen unter **Kein Abschnitt**.

- im Wochenrückblick regelmäßig prüfen
- durch Verschieben nach „Nächstes“ aktivieren
- archivieren, wenn nicht mehr relevant

---

## Benachrichtigungen und Erinnerungen

Die Option öffnet **Einstellungen → Benachrichtigungen → Ton und Vibration für Erinnerungen** unter Android 8 oder neuer den Kanal **Mindwtr reminders**. Dort kannst du die Vibration für dieses Gerät einschalten. Die Benachrichtigungseinstellungen und der Modus „Nicht stören“ gelten weiterhin.

### Arten von Benachrichtigungen

- **Fälligkeitserinnerungen**
- **Startzeitwarnungen**
- **Erinnerungen an wiederkehrende Aufgaben**

**Erinnerungen für reine Datumswerte:** Unter Einstellungen → Benachrichtigungen können Sie getrennte lokale Uhrzeiten für Start- und Fälligkeitsdaten ohne Uhrzeit wählen. Beide sind standardmäßig Aus und gelten nur auf diesem Gerät. Ein Fälligkeitsdatum Donnerstag kann etwa um 09:00 Uhr erinnern und bleibt trotzdem ganztägig. Ausdrückliche Aufgabenzeiten haben Vorrang; Benachrichtigungsschalter und Senden/Überspringen beziehungsweise Nur Start/Nur Fälligkeit gelten weiterhin. Der Editor zeigt die Standardzeit und bietet Überspringen. Vorab- und bereits konfigurierte Wiederholungserinnerungen verwenden dieselbe Zeit. Ändern oder Ausschalten ersetzt ausstehende Erinnerungen, ohne vergangene nachzuholen. Aufgabendaten, Verfügbarkeit, Überfälligkeit und Überprüfungserinnerungen bleiben unverändert. Nach einer Reise gilt bei der Neuplanung die lokale Gerätezeit. In einer Sommerzeitlücke verschiebt sich die Uhrzeit um die Lücke nach vorn; bei einer doppelten Stunde gilt das erste Vorkommen. Die folgenden Anforderungen an ausdrückliche Zeiten gelten weiterhin, solange diese Optionen Aus sind.

**Vor Beginn** ergänzt eine optionale Erinnerung 5, 15 oder 30 Minuten oder 1 Stunde vor einer ausdrücklichen Startzeit. Sie ist standardmäßig aus. Legen Sie eine Startzeit fest und wählen Sie den Vorlauf bei den Erinnerungen im Aufgabeneditor. Bei Start um 15:00 Uhr und 30 Minuten Vorlauf erfolgt die Erinnerung um 14:30 Uhr; Startzeit und Verfügbarkeit der Aufgabe bleiben unverändert. Eine geänderte Startzeit verschiebt die Erinnerung. Ohne Uhrzeit entfällt sie, der Vorlauf bleibt gespeichert. Reine Datumswerte lösen keine Erinnerung aus; vergangene Vorabzeitpunkte werden nicht nachgeholt. Senden/Überspringen, Starterinnerungen und die Benachrichtigungsberechtigung gelten weiterhin. Im Browser/PWA muss die App weiterhin laufen; bei geschlossenem Browser werden keine Erinnerungen zugestellt. Ältere Versionen planen diese Erinnerung nicht.

**Voraberinnerung** fügt eine Benachrichtigung vor der Fälligkeit hinzu. Wähle im Abschnitt Erinnerungen des Aufgabeneditors 5, 15 oder 30 Minuten, 1 Stunde, 1 Tag, 2 Tage oder 1 Woche vorher. Standardmäßig ist sie aus und benötigt eine Fälligkeit mit ausdrücklicher Uhrzeit; die normale Fälligkeitserinnerung bleibt bestehen. Eine Änderung der Fälligkeit verschiebt auch die Voraberinnerung. Tage und Wochen behalten bei Sommerzeitwechseln dieselbe Ortszeit bei. Liegt der Vorabzeitpunkt beim Einstellen bereits in der Vergangenheit, wird keine Benachrichtigung nachgeholt.

Voraberinnerungen beachten Senden/Überspringen, die Einstellungen für Fälligkeitserinnerungen und die Benachrichtigungsberechtigung. Ohne Fälligkeitszeit werden sie nicht geplant; der gewählte Vorlauf bleibt gespeichert. Aktualisiere alle Geräte, denn ältere Versionen planen keine Voraberinnerungen.

**Erinnerung wiederholen** erfordert eine ausdrückliche Fälligkeitszeit. Wähle 5, 10, 15, 30 oder 60 Minuten zwischen den Benachrichtigungen. Innerhalb von zwei Stunden nach der Fälligkeit gibt es höchstens acht zusätzliche Erinnerungen. Sie werden nicht unbegrenzt bis zur Erledigung wiederholt. **Aus** lässt die erste Fälligkeitserinnerung weiterhin zu.

**Schlummern (Snooze)** verschiebt die aktuelle Benachrichtigung. **Schließen (Dismiss)** entfernt sie, ohne zukünftige Erinnerungen der Wiederholungsfolge abzubrechen. Um die Start-/Fälligkeitserinnerungen einer Aufgabe samt Wiederholungen zu stoppen, ohne ihre Daten zu ändern, wähle im Aufgabeneditor **Start-/Fälligkeitserinnerungen → Überspringen**.

Unter **Einstellungen → Benachrichtigungen** wählst du den Standard für Start-/Fälligkeitserinnerungen: **Senden** oder **Überspringen**. Jede Aufgabe bietet **Standard verwenden** (mit aktueller Wirkung), **Senden** und **Überspringen**. Neue Aufgaben verwenden den Standard; bestehende behalten ihr bisheriges Verhalten, bis du ausdrücklich **Standard verwenden** wählst. Anfangs ist Senden der Standard.

Überspringen entfernt geplante Start-/Fälligkeitserinnerungen und Wiederholungen, behält aber das Wiederholungsintervall. Review-Erinnerungen, tägliche Übersichten und Pomodoro bleiben unabhängig. Senden erfordert weiterhin eine ausdrückliche Uhrzeit, aktivierte Aufgaben-/Start-/Fälligkeitsbenachrichtigungen und die Geräteberechtigung.

Der Standard wird über die Einstellungsgruppe **GTD** synchronisiert, die Aufgabenwahl mit der Aufgabe. Gerätebezogene Benachrichtigungsschalter bleiben lokal. Aktualisiere alle synchronisierenden Geräte: ältere Versionen verwenden den zuletzt gespeicherten Senden/Überspringen-Wert, folgen späteren Standardänderungen nicht und können beim Speichern **Standard verwenden** verlieren.

### App-Symbolkennzeichen auf iPhone und iPad

Aktiviere **Einstellungen → Benachrichtigungen → App-Symbolkennzeichen**, um die gemeinsame Anzahl der heute fälligen und überfälligen Aufgaben auf diesem Gerät anzuzeigen. Die Option ist standardmäßig aus, gilt nur für dieses Gerät und funktioniert unabhängig von Aufgabenerinnerungen. Gezählt wird nach Fälligkeitsdatum, nicht nach Startdatum; erledigte, abgebrochene, gelöschte und Referenzaufgaben sowie Aufgaben in archivierten oder gelöschten Projekten sind ausgeschlossen.

Die Zahl wird nach Aufgabenänderungen, bei der Rückkehr zu Mindwtr und um lokale Mitternacht aktualisiert, solange die App läuft. Bei geschlossener App kann sie veraltet sein; Änderungen von anderen Geräten erscheinen nach der Synchronisierung auf diesem Gerät. Erlaube Kennzeichen für Mindwtr in den iOS-Einstellungen, wenn du dazu aufgefordert wirst.

### Eine Aufgabenerinnerung testen

1. Eine Aufgabe bearbeiten und die **Fälligkeit** auf eine Uhrzeit in wenigen Minuten setzen. **Nur Datum** erzeugt keine zeitgesteuerte Benachrichtigung.
2. Wähle bei den Start-/Fälligkeitserinnerungen **Senden**. In 1.3.6 und früher **Erinnerungen überspringen** ausschalten.
3. **Speichern** tippen. Unter **Einstellungen → Benachrichtigungen** Aufgaben- und Fälligkeitserinnerungen aktivieren. Auf iOS Mindwtr-Benachrichtigungen auch in den Geräteeinstellungen erlauben.
4. Bis zur Fälligkeitszeit warten. Wurde die Aufgabe auf einem anderen Gerät geändert, Mindwtr auf diesem Telefon öffnen, damit die neue Zeit vorher synchronisiert wird.

Tippen auf den Benachrichtigungstext öffnet diese Aufgabe.

Erinnerungen werden auf dem Telefon geplant; es gibt keinen Push-Server. Wenn Sie eine Aufgabe auf einem anderen Gerät abschließen oder umplanen, aktualisiert das Telefon seine Alarme nach der Synchronisierung. Lassen Sie es daher vor der nächsten Erinnerung synchronisieren (einmaliges Öffnen genügt).

### Berechtigungen

1. Geräte-**Einstellungen → Apps → Mindwtr**
2. **Benachrichtigungen** aktivieren
3. Warnungen und Töne nach Wunsch erlauben

### Verspätete Erinnerungen unter Android

Ab Android 12 kann das System die Berechtigung für exakte Alarme verweigern. Ohne sie können Erinnerungen verspätet eintreffen; eine Grenze von einer Minute gibt es nicht. Unter **Einstellungen → Benachrichtigungen** zeigt Mindwtr den Hinweis **Erinnerungen kommen möglicherweise zu spät** mit **Zulassen**. Die Erklärung für Pomodoro steht direkt unter dem Schalter für Hinweise am Timerende, mit einer Aktion zum Öffnen der Android-Einstellungen. Der Schalter bestimmt, ob der Timer benachrichtigt; die Android-Berechtigung betrifft den Zeitpunkt. Die Hilfe erscheint nur bei eingeschalteten Pomodoro-Hinweisen und fehlender Berechtigung.

Tippen Sie auf **Zulassen**, um den Android-Berechtigungsbildschirm für Mindwtr zu öffnen. Sie erreichen ihn auch über die Geräte-**Einstellungen → Apps → Mindwtr → Wecker und Erinnerungen**. Sobald die Berechtigung erteilt ist, plant Mindwtr die Erinnerungen ohne Neustart als exakte Alarme neu, und die Zeile verschwindet. Vor Android 12 erscheint die Zeile nicht, denn dort ist bereits jeder Alarm exakt.

---

## Einstellungen

### Allgemein

- **Darstellung**: System, Hell, Dunkel, Material 3 (Hell), Material 3 (Dunkel), E-Ink, Nord, Catppuccin Macchiato, Dracula, Gruvbox Light, Gruvbox Dark, Sepia oder OLED / Mitternacht. **System (Hell / OLED Dunkel)** verwendet bei hellem Systemdesign das normale helle Design und bei dunklem das OLED-Design. **OLED / Mitternacht** bleibt unabhängig vom Systemdesign schwarz.
- **Sprache**: Englisch, Chinesisch (vereinfacht), Chinesisch (traditionell), Hindi, Spanisch, Arabisch, Französisch, Portugiesisch (Brasilien), Russisch, Deutsch, Japanisch, Persisch, Vietnamesisch, Türkisch, Koreanisch, Italienisch, Polnisch, Niederländisch, Tschechisch, Schwedisch, Dänisch, Ungarisch, Ukrainisch
- **Datumsformat**: Unter iOS verwendet **System** unterstützte gregorianische Kurzdatumsformate des Geräts. Nach einer Änderung der Geräteeinstellung aktualisiert die Rückkehr zu Mindwtr die Aufgabendaten und die Vorschau in den Einstellungen. Ein ausdrücklich gewähltes Format hat Vorrang; nicht unterstützte Muster verwenden das Sprachregionsformat.
- **App-Sperre**: Verlangt die Gerätesperre (Fingerabdruck, Gesicht oder Code), wenn Sie Mindwtr öffnen oder zur App zurückkehren. Sie schützt die Ansicht der App, nicht die Datenbank auf dem Telefon. Bei aktiver App-Sperre legt **Entsperren verlangen** fest, wie lange Mindwtr im Hintergrund bleiben darf, bevor es erneut fragt: **Sofort** (Standard), **Nach 1 Minute**, **Nach 5 Minuten** oder **Nach 15 Minuten**. Wenn Sie Mindwtr nach dem Schließen öffnen, fragt es immer. Diese Einstellung bleibt auf diesem Telefon. Sie wird nicht synchronisiert, und das Wiederherstellen einer Sicherung ändert sie nicht. Die App-Sperre blendet keine Erinnerungen aus: Diese können auf dem Sperrbildschirm den Aufgabentitel und die Notizen anzeigen. Um den Text auf iPhone und iPad auszublenden, öffnen Sie in den Systemeinstellungen **Einstellungen → Mitteilungen → Mindwtr → Vorschauen zeigen** und wählen Sie eine beliebige Option außer **Immer**. Unter Android blenden Sie sensible Inhalte auf dem Sperrbildschirm in den Benachrichtigungseinstellungen des Telefons aus.

### Benachrichtigungen

**Aufgabenerinnerungen:**
- Benachrichtigungen für Fälligkeitstermine und Startzeiten aktivieren/deaktivieren

**Tägliche Übersicht:**

Morgenübersicht und Abenddurchsicht haben eigene Schalter. Sie funktionieren auch bei ausgeschalteten **Aufgabenerinnerungen**; die Benachrichtigungsberechtigung ist weiterhin erforderlich.

- **Morgenübersicht**: Zusammenfassung der heute fälligen, überfälligen und Fokusaufgaben
- **Abenddurchsicht**: Aufforderung, den Tag durchzusehen und abzuschließen
- Zeiten für beide festlegen

**Wochenrückblick:**
- **Erinnerungen**: Wöchentliche Benachrichtigung zum Start des Rückblicks erhalten
- **Uhrzeit/Tag**: Gewünschten Zeitpunkt für den Rückblick festlegen (z. B. Freitag um 16 Uhr)

### GTD

**Optionale Funktionen:**
- **Prioritäten**
- **Eisenhower-Matrix**: Zeigt Prioritäten als die vier Eisenhower-Quadranten und fügt „Fokus“ die Matrix-Gruppierung hinzu (sichtbar, solange Prioritäten eingeschaltet ist). Siehe [Eisenhower-Matrix](/de/use/eisenhower-matrix).
- **Zeitschätzungen**: Der Aufgabeneditor listet die Standarddauern sowie eine Auswahl **Benutzerdefiniert**, in der Sie eine eigene Dauer eingeben, zum Beispiel `2h30`. Es gibt keine Einstellung dafür, welche Dauern aufgeführt werden.

**Automatisch archivieren:**
- Erledigte Aufgaben nach einer festgelegten Anzahl von Tagen archivieren (Standard: 7). Wenn Sie die Verzögerung verkürzen, werden vorhandene Erledigt-Aufgaben, die nun älter als der neue Grenzwert sind, sofort archiviert. Ansonsten läuft die Prüfung bei jedem Start der App, und wenn Sie die Abschlusszeit einer Aufgabe auf einen Zeitpunkt vor dem Grenzwert korrigieren, wird sie sofort archiviert.
- **Nie** für unbegrenzte Erledigt-Liste

**Eingangsverarbeitung:**
- Mobiler kartenbasierter Ablauf
- Gemeinsame Einstellungen steuern 2-Minuten-Abkürzung, frühe Projektfrage, Kontexte/Tags, Planung und Referenz

**Layout des Aufgabeneditors:**
- Felder ein-/ausblenden. Mit Wert bleiben ausgeblendete Felder sichtbar, außer **Status**, der ausgeblendet bleibt. Diese Einstellung blendet auch die Statusschaltfläche in Aufgabenzeilen und den Erledigungskreis auf dem Aufgabenbildschirm aus.
- Status und das Projekt haben einen festen Platz unter dem Titel. Die Liste zeigt sie ganz oben als **Im Kopfbereich**. Sie können sie ausblenden, aber nicht verschieben.
- Griff lange drücken zum Sortieren
- Zwischen **Grundlagen**, **Planung**, **Organisation**, **Details** verschieben
- standardmäßig geöffnete Abschnitte wählen
- ausgeblendete Felder über **Weitere Felder** auf dem Aufgabenbildschirm
- **Editor-Layout-Hilfe** im **…**-Menü des Aufgabenbildschirms erklärt, wo Sie dieses Layout ändern.

**Verwalten:**
- Unter **Einstellungen → Verwalten** **Bereiche**, **Personen**, **Kontexte**, **Tags** bearbeiten
- Duplikate bereinigen oder Metadaten umbenennen
- Siehe [Bereiche und Personen](/de/use/areas-people)

### Daten und Synchronisierung

Einrichtung: [Daten und Synchronisierung](/de/data-sync/).

**Backend:**
- **Cloud-Synchronisierung**: Dropbox in unterstützten Builds, iCloud auf unterstütztem iOS
- **Ordner-/Dateisynchronisierung**: gemeinsame JSON-Datei/Ordner
- **Erweitert / Eigener Server**: WebDAV oder selbst gehostete Mindwtr Cloud

**Weitere Optionen:**
- **Synchronisieren**: manuell auslösen
- **Letzter Status**
- **Verlauf**: standardmäßig eingeklappt
- **Sicherung exportieren**
- **Mindwtr-CSV exportieren**: Tabellenfreundliche Aufgabendatei, die ohne Duplikate erneut importiert werden kann
- **TaskNotes exportieren**: Eine Markdown-Datei pro Aufgabe in einem ZIP für das Obsidian-TaskNotes-Plugin
- **Apple-Erinnerungen-Import**: Liste wählen und unerledigte Erinnerungen importieren; sie bleiben in Apple Erinnerungen, sofern Sie nicht **Importierte Erinnerungen löschen** einschalten. Bereits importierte, erledigte oder titellose werden übersprungen. Der Schalter **Automatisch importieren** führt den Import bei jedem Öffnen von Mindwtr aus.
- **Synchronisierte Einstellungen**: Darstellung, Sprache/Datumsformat, GTD-Standardwerte, externe Kalender-URLs, KI-Einstellungen, gespeicherte Filter; niemals API-Schlüssel, eigene KI-Endpunkt-URLs (auch die für Sprache zu Text), zusätzliche Anfrageparameter oder lokale Modellpfade — einen eigenen Endpunkt tragen Sie auf jedem Gerät einmal ein

**GTD-Optionen:**
- **Fokusaufgabenlimit**: Festlegen, wie viele Aufgaben für den heutigen Fokus markiert werden können

### Erweitert

**KI-Assistent:**
- Optionaler BYOK-Assistent zum Klären und Aufteilen von Aufgaben

**Kalender (ICS/iCal):**
- **Kalender hinzufügen**: Namen und URL eingeben
- **Aktivieren/Deaktivieren**: Sichtbarkeit jedes Kalenders umschalten
- **Entfernen**: Ein Abonnement löschen
- **Testen**: Prüfen, ob der Kalender korrekt geladen wird

### Über

- Versionsnummer
- Nach Aktualisierungen suchen
- **Feedback senden**, sofern aktiviert; optionale Antwort-E-Mail
- Website- und GitHub-Links
- Link zur Datenschutzerklärung

---

## Siehe auch

- [Mobile Installation](/de/start/mobile-installation)
- [Apple-Kurzbefehle](/de/power-users/apple-shortcuts)
- [Daten und Synchronisierung](/de/data-sync/)
- [GTD-Arbeitsablauf in Mindwtr](/de/use/gtd-workflow)

## Aus einer Checkliste ein Projekt erstellen {#checklist-project-conversion}

Die Projektumwandlung kann eine Checkliste ausdrücklich in Aufgaben aufteilen. Die Option ist standardmäßig aus. Details zu Datenübernahme, Grenzen und Rückgängig stehen unter [Checkliste in Projekt umwandeln](./desktop#checklist-project-conversion).

## Einen Eingangseintrag zu einer Checkliste hinzufügen {#inbox-to-checklist}

Wählen Sie im Menü **Organisieren** eines Eingangseintrags (Zeile nach links wischen) **Zur Checkliste hinzufügen…** und dann eine Aufgabe. Es funktioniert wie am Desktop: Der Eintrag wird zu einem nicht abgehakten Checklistenpunkt, der Eingangseintrag wandert in den Papierkorb, und **Rückgängig** stellt beides wieder her. Welche Einträge infrage kommen, steht unter [Einen Eingangseintrag zu einer Checkliste hinzufügen](./desktop#inbox-to-checklist).

Projektauswahlen zeigen zuerst aktive Projekte, dann Irgendwann- und Warten-Projekte unter der Überschrift **Irgendwann/Warten**.

## Siri-Aktionen für Erinnerungen (in Vorbereitung)

Unter iOS 27 öffnet **Create Mindwtr Reminder** die App und speichert eine Aufgabe im Eingang. Ein Titel genügt, ein Fälligkeitsdatum ist optional. Mit **Change Mindwtr Reminder Due Date** kannst du das Fälligkeitsdatum einer gewöhnlichen Aufgabe im Eingang setzen oder entfernen. Hast du die Aufgabe in ein Projekt verschoben, ändere das Datum in Mindwtr. Für beide Aktionen muss die App-Sperre ausgeschaltet sein. Lass Mindwtr beim Ändern eines Datums im Vordergrund geöffnet, damit Siri die Aufgabe finden kann.
