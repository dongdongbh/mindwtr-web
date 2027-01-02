# Anhänge (Dateien, Links, Audio)

Mit Mindwtr können Sie Dateien und Links an **Aufgaben** und **Projekte** anhängen. Anhänge sind optional und werden bei aktivierter Synchronisierung geräteübergreifend synchronisiert.

## Automatische Seitentitel

Ab Mindwtr 1.4.0 kannst du eine einzelne Webadresse in der Schnellerfassung speichern. Der Link bleibt erhalten und Mindwtr lädt den Seitentitel im Hintergrund. Auf Mobilgeräten hat der von der teilenden App mitgelieferte Titel Vorrang. Beim Hinzufügen einer URL als Aufgabenanhang ändert sich nur die Linkbeschriftung. Eigene Namen bleiben erhalten.

Mindwtr kontaktiert die verlinkte Website direkt. Auf dem Desktop unter Einstellungen › GTD und auf Mobilgeräten unter Einstellungen › Allgemein kannst du **Seitentitel abrufen** auf diesem Gerät ausschalten. Die Erfassung funktioniert auch offline. Im Browser muss die Website ursprungsübergreifende Anfragen zulassen.

---

## Mögliche Anhänge

- **Dateien** (PDFs, Bilder, Dokumente usw.)
- **Links** (URLs, Webseiten, Referenzlinks)
- **Audionotizen** (wenn „Audioanhänge speichern“ aktiviert ist)
- **Obsidian-Notizen** auf dem Desktop, wenn die Obsidian-Integration aktiviert ist

### Browser / PWA

Online-Uploads im Browser funktionieren mit **selbst gehosteter Mindwtr Cloud**, wenn die Sync-Verschlüsselung aus ist. Wähle Dateien für eine Aufgabe aus, ziehe sie hinein oder füge ein Bild in Schnellerfassung bzw. Aufgabenbeschreibung ein. Andere Backends bleiben ausgeschlossen; Mindwtr wechselt weder das Backend noch schaltet es die Verschlüsselung aus.

Dateien bleiben bis **Speichern** im Entwurf. Das Limit beträgt **50 MiB pro Datei**; Server oder Proxy können ein niedrigeres Limit haben. Bei einem Fehler lasse den Entwurf offen und versuche es erneut oder entferne die Datei. Reiner Text lässt sich weiterhin offline erfassen. Beim Schließen des Tabs gehen ungespeicherte Dateiauswahlen verloren. Ein Sync-Fehler führt nicht dazu, dass die Entwurfsbereinigung bereits von einer gespeicherten Aufgabe verwendete Dateien löscht.

Synchronisiere anschließend und öffne den Anhang auf einem anderen aktualisierten Gerät. Bei unterschiedlichen Ursprüngen muss CORS authentifizierte Uploads einschließlich PUT und seiner Header erlauben. Unterbrochene Speichervorgänge können ungenutzte Serverdateien hinterlassen. Bereinige verwaiste Serverdateien erst, wenn alle Geräte synchronisiert sind: der Server kennt nur lokal gespeicherte Verweise auf einem Offline-Gerät nicht.

Ab v1.3.9 zeigt der Browser Cloud-Anhänge als Vorschau für PDF, Rasterbilder, Audio, Video und reinen Text. HTML, SVG, XHTML, XML und unbekannte Typen werden stattdessen heruntergeladen. Links in Aufgaben, Projekten und im Eingang weisen ausführbare Browser-Protokolle ab.

---

## Anhänge hinzufügen

### Desktop

- Öffnen Sie eine Aufgabe oder ein Projekt.
- Klicken Sie unter **Anhänge** auf **Datei hinzufügen** oder **Link hinzufügen**.
- Oder ziehen Sie Dateien aus Ihrem Dateimanager auf einen geöffneten Aufgabeneditor, um sie anzuhängen.
- Fügen Sie für Links eine URL oder einen lokalen Dateipfad ein.
- Bei Aufgabenanhängen erscheint **Obsidian-Notiz anhängen** erst, nachdem Sie die Obsidian-Integration aktiviert haben.
- Fügen Sie ein Bild, zum Beispiel einen Screenshot, in die Beschreibung einer Aufgabe ein. Mindwtr speichert es als Anhang und zeigt es in der Beschreibung.
- Fügen Sie einen Teil einer E-Mail oder Webseite in die Beschreibung einer Aufgabe ein. Ab v1.4.1 behält Mindwtr Links, fetten und kursiven Text, Listen, Überschriften und Zitate als Markdown. Bilder im kopierten Text werden als Anhänge gespeichert und an ihrer Stelle angezeigt. Bilder, die aus dem Web geladen werden, werden nicht heruntergeladen: Sie bleiben Links, und Tracking-Pixel werden weggelassen. Projektnotizen und Abschnittsnotizen behalten die Bilder ebenfalls, als Anhänge des Projekts. Bei der Eingangsverarbeitung werden Bilder, die Sie in die Notizen einfügen, zu Anhängen des Eintrags. Drücken Sie **Strg+Umschalt+V** (**Cmd+Umschalt+V** unter macOS), um nur reinen Text einzufügen.

Ab v1.3.9 öffnet die Desktop-App unterstützte lokale Dokumente und Ordner wie gewohnt. Bei ausführbaren Dateien, Skripten, Verknüpfungen, Programmpaketen und unbekannten Dateitypen wird stattdessen der übergeordnete Ordner geöffnet. Netzwerk- und Gerätepfade werden abgewiesen; kopiere die Datei bei Bedarf lokal und hänge sie an. Maßgeblich ist die tatsächliche Datei, nicht der angezeigte Titel des Anhangs.

### Mobilgeräte

- Öffnen Sie eine Aufgabe.
- Verwenden Sie **Anhang hinzufügen**, um eine Datei auszuwählen oder einen Link hinzuzufügen.
- Fügen Sie ein Bild oder einen Teil einer E-Mail oder Webseite in die Beschreibung einer Aufgabe ein. Ein eingefügtes Bild wird als Anhang gespeichert und in der Beschreibung angezeigt. Eingefügter Text behält seine Links, fetten und kursiven Text, Listen, Überschriften und Zitate als Markdown. Bilder aus dem Web werden zu Links und nicht heruntergeladen. Ein in kopierten Text eingebettetes Bild wird weggelassen.
- Audionotizen werden automatisch hinzugefügt, wenn Sie eine Spracherfassung aufnehmen und **Audioanhänge speichern** aktiviert ist.

**Link hinzufügen** akzeptiert auf Desktop und Mobilgeräten mehrere zugleich eingefügte Links, einen pro Zeile. Auf Mobilgeräten fügen Sie URLs ein; der Desktop akzeptiert auch lokale Dateipfade. Leere Zeilen werden ignoriert, und die Links behalten ihre Reihenfolge. Ist eine Zeile ungültig, wird kein Link hinzugefügt; eine Fehlermeldung zeigt diese Zeile an und der eingefügte Text bleibt zum Korrigieren erhalten. Verwenden Sie bei einem Aufgabenentwurf wie gewohnt **Speichern** oder **Abbrechen**. Ein einzelner Dateipfad darf auf dem Desktop weiterhin Leerzeichen enthalten.

### Kopien und Links

- **Datei hinzufügen** speichert eine Kopie der Datei im eigenen Speicher von Mindwtr. Der Anhang funktioniert weiter, wenn die Originaldatei später verschoben, umbenannt oder gelöscht wird. Beim Entfernen des Anhangs wird die Kopie von Mindwtr gelöscht, nicht Ihre Originaldatei.
- **Link hinzufügen** speichert einen Verweis. Fügen Sie eine URL ein oder auf dem Desktop einen lokalen Dateipfad (oder verwenden Sie dort **Mit Datei verknüpfen …**, um eine auszuwählen), wenn Sie auf eine Datei verweisen möchten, ohne sie zu kopieren. Ein Pfadlink funktioniert nicht mehr, wenn die Datei verschoben wird – das ist bei einem Link zu erwarten.
- Jede Anhangszeile zeigt den Typ: Eine Büroklammer bedeutet, dass Mindwtr eine Kopie der Datei besitzt, ein Linksymbol kennzeichnet einen Verweis (der Tooltip zeigt das vollständige Ziel).
- Vor v1.1.0 auf dem Desktop hinzugefügte Dateianhänge verweisen auf den ursprünglichen Pfad, statt eine Kopie zu enthalten (sie zeigen das Linksymbol). Hängen Sie die Datei erneut an, um sie in eine Kopie umzuwandeln.
- **Anhangsdateien stecken nicht in einer JSON-Sicherung.** Die Sicherung speichert nur die Metadaten und den Pfad jedes Anhangs; auf dem Desktop liegen die Kopien selbst in einem Ordner `attachments` neben `mindwtr.db`, den Sie separat kopieren müssen. Siehe [Sicherung und Wiederherstellung](/de/data-sync/backup-restore).

---

## Audioanhänge

Wenn Sie **Audioanhänge speichern** aktivieren (Einstellungen → Allgemein), bewahrt Mindwtr die ursprüngliche Sprachnotiz zusammen mit dem Transkript auf. Das ist nützlich, wenn Sie die Aufnahme später erneut abspielen oder teilen möchten.

### Abhängigkeiten für die Audiowiedergabe unter Linux

Die Audiowiedergabe unter Linux verwendet **GStreamer**. Wenn Fehler wie `autoaudiosink not found` angezeigt werden, installieren Sie die GStreamer-Plug-ins:

**Arch / Manjaro**
```bash
sudo pacman -S gstreamer gst-plugins-base gst-plugins-good gst-plugins-bad gst-plugins-ugly gst-libav
```

**Debian / Ubuntu / Mint**
```bash
sudo apt install gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly gstreamer1.0-libav
```

**Fedora** (für einige Codecs ist RPM Fusion erforderlich)
```bash
sudo dnf install gstreamer1-plugins-base gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugins-ugly gstreamer1-libav
```

## Synchronisierungsverhalten

- Anhangsmetadaten werden mit Aufgaben und Projekten synchronisiert.
- Die eigentlichen Dateien werden nach den Metadaten synchronisiert.
- Ein Anhang ist keine einmalige Momentaufnahme: Bearbeiten Sie die Datei nach dem Anhängen, wird der neue Inhalt weitergegeben. Jeder Synchronisierungslauf prüft die berührten Dateien auf geänderte Änderungszeit und Größe, bestätigt eine echte Änderung per Inhalts-Hash, lädt die Datei erneut hoch, und andere Geräte laden sie erneut herunter.
- Das Erkennen von Änderungen an **verknüpften** Dateien (mit externem Pfad) ist zuerst auf dem Desktop verfügbar. Telefone laden aktualisierte Dateien bei jedem Backend erneut herunter, erkennen eigene Änderungen aber nur bei Dateien im App-eigenen Speicher und nur bei Dateisynchronisierung, WebDAV und iCloud.
- Bearbeiten zwei Geräte dieselbe Datei vor dem Synchronisieren, gewinnt die zuletzt geschriebene Fassung der gesamten Datei: Die spätere Bearbeitung ersetzt die frühere, ohne Zusammenführung innerhalb der Datei.
- Fehlt eine Datei lokal, bleibt der Anhang sichtbar und kann erneut heruntergeladen werden, sobald er verfügbar ist.
- Die Bereinigung prüft die dem aktuellen Gerät bekannten Verweise. Wenn ein anderes Gerät noch nicht synchronisiert wurde, werden gemeinsam verwendete entfernte Anhangsdateien nicht global anhand ihrer Verweise gezählt.

> Tipp: Große Dateien können die Synchronisierung verlangsamen. Verwenden Sie nach Möglichkeit kleinere Anhänge oder Links.

---

## Bereinigung

Mindwtr bereinigt **verwaiste Anhänge** (Dateien, auf die keine Aufgabe und kein Projekt mehr verweist). Die Bereinigung entfernt lokale Kopien und Synchronisierungsmetadaten. Backends mit versionierter Löschung, etwa WebDAV, können auch das entfernte Objekt löschen.

- Desktop: Sie können die Bereinigung auch manuell unter **Einstellungen → Daten → Anhangsbereinigung** ausführen.
- Mobilgeräte: Die Bereinigung läuft während der Synchronisierung automatisch.

Die Datei-Synchronisierung behält unveränderliche Anhangsgenerationen nach der Bereinigung im gemeinsamen Ordner, weil ein verzögertes Gerät noch darauf verweisen kann. Das schützt die Anhangsdaten, lässt den Ordner aber mit der Zeit wachsen. Um Speicherplatz freizugeben, erstellen Sie eine Dateisystemkopie des gesamten gemeinsam genutzten Synchronisierungsordners einschließlich `data.json` und `attachments/` und bewahren Sie die Kopie außerhalb des Synchronisierungsdienstes auf. Lassen Sie alle Geräte die Synchronisierung abschließen, bevor Sie nachweislich veraltete Generationen entfernen. Löschen Sie keine anderen Mindwtr-Synchronisierungsdateien und keine Generation, die Sie nicht eindeutig zuordnen können.

---

## Verwandte Seiten

- [Daten und Synchronisierung](/de/data-sync/)
- [Desktop-Benutzerhandbuch](/de/use/desktop)
- [Mobiles Benutzerhandbuch](/de/use/mobile)

## UpNote-Links

Sie können einen UpNote-Notizlink über **Link hinzufügen** speichern oder einen ausdrücklichen Markdown-Link in einer Aufgabenbeschreibung oder Projektnotiz verwenden:

```md
[Meeting notes](upnote://x-callback-url/openNote?noteId=NOTE_ID&new_window=true)
```

Mindwtr öffnet den Link erst beim Anklicken oder Antippen. UpNote muss auf dem Gerät installiert sein. Schlägt das Öffnen fehl, bietet Mindwtr **Link kopieren** an, damit Sie die ursprüngliche Adresse weiterverwenden können. Mindwtr speichert den Link; UpNote verwaltet die Notiz und ihre Synchronisierung.
