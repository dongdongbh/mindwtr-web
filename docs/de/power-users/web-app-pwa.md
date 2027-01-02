# Web-App (PWA)

Die Desktop-App von Mindwtr kann mit dem Vite-Build als Browser-App ausgeführt werden. Bei der Ausführung in einem Browser (ohne Tauri) speichert sie Daten im Browser (`localStorage`) und registriert einen Service Worker für Offline-/PWA-Unterstützung.

---

## Lokal ausführen

Sie können die PWA mit Bun lokal ausführen oder **Docker** verwenden.

### Docker verwenden (empfohlen)
Anweisungen zum Ausführen des PWA-Containers finden Sie unter [Docker-Bereitstellung](/de/power-users/docker-deployment).

### Bun verwenden
Aus dem Stammverzeichnis des Repositorys:

```bash
bun install
bun desktop:web
```

Dadurch wird Vite unter `http://localhost:5173/` gestartet.

---

## Für das Hosting bauen

```bash
bun desktop:web:build
```

Die Build-Ausgabe liegt in `apps/desktop/dist/` und kann als statische Website gehostet werden.

---

## PWA-Verhalten

- Die App registriert bei der Ausführung im Browser `apps/desktop/public/sw.js`.
- `sw.js` speichert `/`, `/index.html`, `/manifest.webmanifest`, `/icon.png` und `/logo.png` vorab im Cache. Bei Bedarf werden nur statische Ressourcen wie Skripte, Stylesheets, Bilder und Schriften zwischengespeichert. API- und Synchronisierungsanfragen bleiben im Netzwerk.
- Navigationsanfragen verwenden zuerst das Netzwerk und greifen nur offline auf die zwischengespeicherte App-Shell zurück.
- Die aktuelle Ansicht wird in `?view=` gespeichert. Dadurch bleiben beim Neuladen und in kopierten Links dieselben Bildschirme erhalten, ohne dass der statische Host Routen konfigurieren muss. Filter werden nicht in der URL codiert.

---

## Hostinganforderungen

Hosten Sie `apps/desktop/dist/` im Stammverzeichnis (`/`) der Website. Der Service Worker wird von `/sw.js` registriert, und das Manifest verweist auf Stammpfade.

Stellen Sie sicher, dass Ihr statischer Host Folgendes ausliefert:
- `manifest.webmanifest` als `application/manifest+json` (empfohlen)
- `sw.js` als `application/javascript`

Wenn Sie die App unter einem Unterpfad hosten müssen (z. B. `/mindwtr/`), müssen die Registrierung des Service Workers und die Manifestpfade an den Basispfad angepasst werden.

---

## Einschränkungen

- Browser-Builds speichern Daten in `localStorage`. Sobald ein Speichervorgang erstmals das Browserlimit für `localStorage` erreicht, verschiebt Mindwtr die Bibliothek nach `IndexedDB`, das mehr Platz bietet. Das Löschen der Websitedaten löscht die Mindwtr-Daten an beiden Orten.
- Einige reine Desktop-Funktionen sind im Browser möglicherweise nicht verfügbar, etwa Dateianhänge, die nativen Dateizugriff benötigen.
- Es gibt keine native Unterstützung für Infobereich oder globalen Hotkey.

---

## Siehe auch

- [Entwicklerhandbuch](/de/developers/developer-guide)
- [Daten und Synchronisierung](/de/data-sync/)
