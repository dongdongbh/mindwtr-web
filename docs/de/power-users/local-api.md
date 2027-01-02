# Lokaler API-Server

Mindwtr enthält einen optionalen lokalen REST-API-Server für Skripte und Integrationen. Auf dem Desktop läuft er innerhalb der App-Binärdatei und verwendet dieselben lokalen Speicherpfade wie die App. Das Repository enthält außerdem ein Bun-Hilfsprogramm für Entwicklung und fortgeschrittenes Skripting.

---

## Desktop-Schalter

Desktop-Builds können die lokale REST-API starten, ohne Quellcode auszuführen:

- Öffnen Sie **Einstellungen → Erweitert**.
- Aktivieren Sie **Lokaler API-Server**.
- Behalten Sie den Standardport `3456` bei oder wählen Sie einen anderen localhost-Port.
- Kopieren Sie das erzeugte Bearer-Token von derselben Einstellungskarte.

Die App bindet sich ausschließlich an `127.0.0.1` und verlangt bei jeder Anfrage `Authorization: Bearer <token>`. Binärdateien für Mobilgeräte stellen keine lokale REST-API bereit.

### Hilfsprogramm für die Entwicklung

Das Hilfsprogramm des Repositorys steht weiterhin zur Verfügung, wenn Sie die API außerhalb der Desktop-App ausführen oder ausdrücklich bestimmte Dateien verwenden möchten.

---

## Schnellstart

Aus der Desktop-App:

```text
Settings -> Advanced -> Enable local API server
```

Standard-URL:

```text
http://127.0.0.1:3456
```

Aus dem Stammverzeichnis des Repositorys mit Bun:

```bash
bun install
MINDWTR_API_TOKEN=replace-with-a-strong-token bun run mindwtr:api -- --port 4317 --host 127.0.0.1
```

### Optionen

| Option          | Standard         | Beschreibung                         |
| --------------- | ---------------- | ------------------------------------ |
| `--port <n>`    | `4317`           | Serverport                           |
| `--host <host>` | `127.0.0.1`      | Bindungsadresse                      |
| `--data <path>` | Plattformstandard | Speicherort von data.json überschreiben |
| `--db <path>`   | Plattformstandard | Speicherort von mindwtr.db überschreiben |
| `--dangerously-disable-auth` | aus | Ganz ohne Token starten — unsicher und selbst auf Loopback nicht browsersicher |

### Umgebungsvariablen

| Variable            | Beschreibung                                                   |
| ------------------- | -------------------------------------------------------------- |
| `MINDWTR_DATA`      | Speicherort von data.json überschreiben (wenn `--data` fehlt) |
| `MINDWTR_DB_PATH`   | Speicherort von mindwtr.db überschreiben (wenn `--db` fehlt)  |
| `MINDWTR_API_TOKEN` | **Erforderlich.** Bearer-Token, das das Hilfsprogramm bei jeder Anfrage verlangt; ohne Token startet es nicht, außer `--dangerously-disable-auth` wird übergeben |
| `MINDWTR_API_CORS_ORIGIN` | Optional. Genau ein http(s)-Origin, das die API aufrufen darf; ohne Wert werden keine CORS-Header gesendet |

Standardmäßig ermittelt die API sowohl `data.json` als auch `mindwtr.db` anhand der Plattformpfade von Mindwtr (unter Linux bevorzugt im XDG-Datenverzeichnis).

---

## Authentifizierung

Anfragen an die lokale Desktop-API benötigen immer das Bearer-Token, das unter **Einstellungen → Erweitert** angezeigt wird:

```
Authorization: Bearer <token>
```

Auch das Bun-Hilfsprogramm verlangt ein Token: Es beendet sich sofort, wenn `MINDWTR_API_TOKEN` nicht gesetzt ist — es sei denn, Sie übergeben ausdrücklich `--dangerously-disable-auth` (nur für isolierte Kompatibilitätstests gedacht).

---

## Endpunkte {#endpoints}

| Methode  | Endpunkt              | Beschreibung                         |
| -------- | --------------------- | ------------------------------------ |
| `GET`    | `/health`             | Zustandsprüfung → `{ ok: true }`     |
| `GET`    | `/tasks`              | Aufgaben auflisten                   |
| `GET`    | `/tasks?status=next`  | Nach Status filtern                  |
| `GET`    | `/tasks?query=@work`  | Aufgaben suchen                      |
| `GET`    | `/tasks?isFocusedToday=true` | Desktop: Markierte Aufgaben einschließlich vorgemerkter Starts filtern |
| `GET`    | `/tasks?all=1`        | Erledigte/archivierte einschließen   |
| `GET`    | `/tasks?deleted=1`    | Vorläufig gelöschte einschließen     |
| `POST`   | `/tasks`              | Aufgabe erstellen                    |
| `GET`    | `/tasks/:id`          | Einzelne Aufgabe abrufen             |
| `PATCH`  | `/tasks/:id`          | Aufgabe aktualisieren                |
| `DELETE` | `/tasks/:id`          | Aufgabe vorläufig löschen            |
| `POST`   | `/tasks/:id/complete` | Als erledigt markieren               |
| `POST`   | `/tasks/:id/archive`  | Als archiviert markieren             |
| `POST`   | `/tasks/:id/restore`  | Vorläufig gelöschte Aufgabe wiederherstellen |
| `POST` | `/tasks/:id/reopen` | Desktop: gewöhnliche beendete Aufgabe wieder öffnen (ab 1.4.0) |
| `GET`    | `/projects`           | Projekte auflisten                   |
| `POST` | `/projects` | Desktop: Projekt erstellen |
| `GET` | `/projects/:id` | Desktop: Einzelnes Projekt abrufen |
| `PATCH` | `/projects/:id` | Desktop: Projekt aktualisieren |
| `DELETE` | `/projects/:id` | Desktop: Projekt vorläufig löschen |
| `POST` | `/projects/:id/restore` | Desktop: Projekt wiederherstellen |
| `GET`    | `/areas`              | Bereiche auflisten                   |
| `POST` | `/areas` | Desktop: Bereich finden, erstellen oder wiederherstellen (ab 1.4.0) |
| `GET` | `/areas/:id` | Desktop: einzelnen Bereich lesen |
| `PATCH` | `/areas/:id` | Desktop: Bereich bearbeiten |
| `GET`    | `/v1/areas`           | Kompatibilitätsalias für Bereiche    |
| `GET` | `/sections` | Abschnitte auflisten, optional `?projectId=`; Desktop unterstützt |
| `GET` | `/people` | Desktop: verwaltete Personen auflisten (ab 1.4.0) |
| `POST` | `/sections` | Abschnitt erstellen |
| `GET`    | `/sections/:id`       | Hilfsprogramm: Einzelnen Abschnitt abrufen |
| `PATCH` | `/sections/:id` | Desktop: Abschnitt umbenennen; Hilfsprogramm: Abschnitt aktualisieren |
| `DELETE` | `/sections/:id`       | Hilfsprogramm: Abschnitt löschen     |
| `GET`    | `/search?query=...`   | Aufgaben und Projekte suchen         |

**Wiederkehrende Aufgaben über die Desktop-API abschließen.** Die Desktop-API erkennt die Grundregeln `daily`, `weekly`, `monthly` und `yearly` mit der Strategie `strict` (fester Zeitplan) oder `fluid` (nach Abschluss). Beim Abschließen einer aktiven Aufgabe mit einer dieser Regeln liefert sie `409` / `recurrence_requires_app`, wenn `relativeStartOffset` nicht null ist, `byDay` oder `byMonthDay` nicht leer ist oder eine nicht leere Zeichenfolge `rrule` vorliegt, einschließlich `FREQ=DAILY`. Ein ausgeschöpftes Wiederholungslimit hebt diese Einschränkungen nicht auf.

Die API liefert ebenfalls `409` / `recurrence_requires_app`, wenn sie die nächsten Daten nicht sicher berechnen kann: eine Wiederholungsanzahl oder ein Ankertag, der keine ganze Zahl ist, ein Datum, das sie nicht lesen kann, oder eine Ortszeit, die eine Sommerzeitumstellung überspringt oder wiederholt. Eine überfällige Aufgabe mit Startdatum wird wie in der App abgeschlossen und holt verpasste Wiederholungen auf. Bei Ablehnung bleiben Aufgabe und Folgeaufgaben unverändert; schließen Sie diese Wiederholung in der App ab.

Ein akzeptierter Abschluss erzeugt keine Folgeaufgabe, wenn count oder until die Serie beendet. Das erneute Abschließen einer bereits erledigten Aufgabe ändert nichts; das Abschließen einer archivierten Aufgabe ist eine Korrektur ohne Folgeaufgabe. Archivieren erzeugt nie eine Folgeaufgabe. Nicht erkannte gespeicherte Wiederholungsregeln erzeugen keine Folgeaufgabe.

Zeilen mit **Desktop** gibt es nur in der lokalen API der Desktop-App. Zeilen mit **Hilfsprogramm** gibt es nur im Bun-Hilfsprogramm, das sie auch unter dem Präfix `/v1/` beantwortet (`/v1/sections`).

Die lokale Desktop-API akzeptiert `isFocusedToday=true`/`1` und `isFocusedToday=false`/`0`. Mit `true` oder `1` liefert sie markierte Aufgaben, einschließlich nächster Aktionen mit zukünftigem Start, die für den Fokus vorgemerkt sind. Mit `false` oder `0` liefert sie nicht markierte Aufgaben, einschließlich älterer Datensätze ohne dieses Feld. Ohne den Parameter filtert sie die Liste nicht nach diesem Feld. Bei anderen Werten antwortet sie mit `400`.

`query` ist hier eine reine Textsuche: Der Wert wird in Kleinbuchstaben umgewandelt und als Teilzeichenfolge gegen Titel, Beschreibung, Status, Tags, Kontexte, Projekt- und Bereichs-IDs sowie Support-Notizen der Aufgabe geprüft. Es ist nicht die Operatorsprache. `status:`, `context:`, `tag:`, `due:<=7d`, Ausdrücke in Anführungszeichen und `-Negation` gehören zum Suchfeld der App, zu `--query` der CLI und zur Aufgabenliste des MCP-Servers; hier gesendet werden sie als wörtliche Zeichen verglichen und liefern meist nichts.

### Antwortstrukturen

**Aufgabe (Auszug)**
```json
{
  "id": "uuid",
  "title": "Task title",
  "status": "inbox",
  "projectId": "uuid",
  "dueDate": "2026-01-25T12:00:00.000Z",
  "tags": ["#work"],
  "contexts": ["@email"],
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Projekt (Auszug)**
```json
{
  "id": "uuid",
  "title": "Project name",
  "status": "active",
  "color": "#94a3b8",
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z",
  "deletedAt": null
}
```

**Bereich**
```json
{
  "id": "uuid",
  "name": "Area name",
  "color": "#94a3b8",
  "icon": "briefcase",
  "order": 0,
  "createdAt": "2026-01-25T10:00:00.000Z",
  "updatedAt": "2026-01-25T10:00:00.000Z"
}
```

### Body zum Erstellen einer Aufgabe

```json
{
  "input": "Call Alice",
  "title": "Alternative title",
  "props": {
    "status": "next",
    "contexts": ["@phone"],
    "tags": ["#errands"]
  }
}
```

Desktop verwendet `title`, wenn vorhanden, andernfalls `input`, und wendet ausdrückliche `props` an. Das Bun-Hilfsprogramm führt zusätzlich `parseQuickAdd` für `input` aus.

### Sichere Schreibzugriffe auf Aufgaben auf dem Desktop (v1.3.8) {#safe-writes}

Die integrierte Desktop-API unterstützt die unten beschriebenen Schreibschutzmechanismen. Das aktualisierte Bun-Hilfsprogramm unterstützt ebenfalls Versionen in Aufgabenlisten, bedingte PATCH-/complete-/archive-Aufrufe, sichere Erstellungswiederholungen und die Erkennung unveränderter PATCHes. Diese Garantien gelten nicht für CLI oder Cloud-API.

**Bun-Hilfsprogramm.** Hole jede undurchsichtige Version von dem Server und Arbeitsbereich, der die Änderung erhalten soll; Desktop- und Hilfsprogramm-Tokens sind nicht austauschbar. Das Hilfsprogramm verwendet dieselben Antwortformen, geschützten `/v1/tasks`-Routen für Erstellen/PATCH und `/v2/tasks/:id/complete` oder `/archive`, Konfliktcodes sowie die hier beschriebenen Grenzen von sieben Tagen und 10.000 gültigen Belegen. Seine Belege sind separate lokale SQLite-Datensätze und weder im JSON-Spiegel noch in der Gerätesynchronisation enthalten. Die authentifizierte Statusabfrage ergänzt `implementation: "bun-helper"`, `apiVersion: 2` und die vier Schreib-/Versionsfunktionen; sie meldet weder `conditionalTaskListGet` noch `referenceLists`. Ältere Server liefern möglicherweise nur `{ "ok": true }`; das belegt keine Unterstützung.

**Bedingte Aktualisierungen.** Beim Lesen einer einzelnen Aufgabe wird `{ "task": { ... }, "version": "sha256-..." }` mit einem `ETag`-Header zurückgegeben, der die Version in Anführungszeichen enthält. Antworten auf Erstellungsanfragen und PATCH-Anfragen enthalten ebenfalls eine Version. Behandeln Sie diesen Wert als undurchsichtig; der numerische Wert `rev` einer Aufgabe allein ist nicht der Validator.

Senden Sie bei einer Aktualisierung in `If-Match` die Version, die Sie tatsächlich geprüft haben:

```bash
curl -s -X PATCH "http://127.0.0.1:3456/v1/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'If-Match: "<version-from-read>"' \
  -d '{"description":"Revised description"}'
```

Wenn sich die Aufgabe geändert hat, gibt der Server `412` mit `code: "task_version_conflict"` zurück und wendet den Patch nicht an. Lesen Sie die Aufgabe erneut und gleichen Sie die Änderungen ab, bevor Sie eine weitere Aktualisierung versuchen. Ohne `If-Match` bleibt das Verhalten ohne Bedingung erhalten. Eine durch Kommas getrennte Liste von Entity-Tags wird akzeptiert; schwache Tags erfüllen den starken Vergleich nie. `If-Match: *` prüft nur die Existenz und schützt daher nicht vor Änderungen an einer bestehenden Aufgabe.

`GET /tasks` gibt außerdem ein gleichrangiges Feld `versions` zurück, dessen Schlüssel die Aufgaben-IDs sind: `{ "tasks": [ ... ], "versions": { "task-id": "sha256-..." } }`. Jedes Token entspricht dem Token derselben Aufgabe beim Einzelabruf; die Aufgabenobjekte bleiben unverändert. Verwenden Sie vor dem Bearbeiten das Token aus der geprüften Listenaufnahme.

**Bedingtes Erledigen und Archivieren.** Die Desktop-App akzeptiert `If-Match` bei `POST /tasks/:id/complete` und `/archive`. Eine veraltete Anfrage gibt `412` / `task_version_conflict` zurück, ohne die Aufgabe zu ändern oder eine Folgeaufgabe zu erstellen. Erfolgreiche Antworten enthalten ein gleichrangiges Feld `version` und ein starkes `ETag`. Die bisherigen Einschränkungen für Wiederholungen gelten weiterhin.

Um diesen Schutz auch bei unbekannter Desktop-Version zu verlangen, verwenden Sie `POST /v2/tasks/:id/complete` oder `/v2/tasks/:id/archive`; diese Routen erfordern ein gültiges `If-Match`. Ältere Desktop-Versionen geben `404` zurück. Wechseln Sie danach niemals zur ungeschützten Aktion. Der vorhandene Alias `/v1/tasks/:id/complete` reicht nicht aus: Desktop 1.3.8 akzeptiert ihn, ohne `If-Match` zu prüfen.

**Funktionen erkennen.** Ein authentifizierter Aufruf von `GET /health` meldet `apiVersion: 2` und `capabilities: { "taskListVersions": true, "conditionalTaskPatch": true, "idempotentTaskCreate": true, "conditionalTaskActions": true, "conditionalTaskListGet": true, "referenceLists": true, "ordinaryTaskReopen": true, "sectionCreate": true, "sectionRename": true, "areaCreate": true }`. Das beschreibt den Vertrag der Desktop-API, nicht die Versionsnummer der App. Ältere Server können nur `{ "ok": true }` zurückgeben; daraus lässt sich kein Schutz ableiten.

**Sicheres Wiederholen von Erstellungsanfragen.** Geben Sie beim Erstellen einer Aufgabe einen `Idempotency-Key` an:

```bash
curl -s -X POST 'http://127.0.0.1:3456/v1/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: capture-2026-11-04-001' \
  -d '{"title":"Call Alice","props":{"status":"next"}}'
```

Verwenden Sie für jede beabsichtigte Erstellung einen neuen Schlüssel. Geht die Antwort verloren, wiederholen Sie die Anfrage mit demselben Schlüssel und denselben JSON-Nutzdaten. Die Reihenfolge der Objektfelder spielt keine Rolle; geänderte Werte oder eine andere Reihenfolge in Arrays schon. Der Server gibt das ursprüngliche Erstellungsergebnis zurück, ohne eine weitere Aufgabe zu erstellen. Wird ein Schlüssel mit anderen Nutzdaten erneut verwendet, wird `409` mit `code: "idempotency_conflict"` zurückgegeben.

Schlüssel müssen 1–128 sichtbare ASCII-Zeichen enthalten. Belege bleiben nach einem Neustart der Anwendung erhalten und gelten nur für den jeweiligen Arbeitsbereich und die API-Zugangsdaten. Das Rotieren des Tokens oder der Wechsel des Arbeitsbereichs beginnt einen anderen Geltungsbereich. Belege bleiben sieben Tage gültig, mit höchstens 10.000 noch nicht abgelaufenen Belegen pro Arbeitsbereich; ist dieses Limit erreicht, werden neue Erstellungsanfragen mit Schlüssel mit `409` / `idempotency_capacity` abgelehnt, statt gültige Belege zu verwerfen. Nach Ablauf kann ein erneuter Versuch eine neue Aufgabe erstellen. Dies ist keine unbegrenzte Garantie für eine genau einmalige Ausführung.

Belege speichern die ursprüngliche Erstellungsantwort lokal. Sie laufen nach sieben Tagen ab; abgelaufene Zeilen werden bei späteren erfolgreichen Erstellungstransaktionen mit Schlüssel entfernt. Eine Wiederholung gibt die ursprüngliche Antwort zurück, selbst wenn die Aufgabe inzwischen bearbeitet, gelöscht oder endgültig entfernt wurde. Sie stellt die alte Aufgabe niemals wieder her und überschreibt auch diese späteren Änderungen nicht; lesen Sie die Aufgabe erneut, um ihren aktuellen Zustand zu prüfen.

Auch die regulären Routen unter `/tasks` akzeptieren diese Header. Über die Aliase `/v1/tasks` zum Erstellen und `/v1/tasks/:id` für PATCH können Clients diese neuere Desktop-Implementierung voraussetzen: Ältere Desktop-Versionen geben `404` zurück, statt die Header stillschweigend zu ignorieren. Führen Sie nach dieser Antwort keinen ungeschützten Schreibzugriff als Ersatz aus.

**Aktualisierungen ohne Änderung.** Eine gültige PATCH-Anfrage, deren normalisierter Endzustand unverändert ist, ist erfolgreich, ohne die Aufgabe neu zu schreiben oder `rev`, `revBy` oder `updatedAt` fortzuschreiben. Eine Normalisierung, die ein Feld tatsächlich repariert oder ändert, gilt weiterhin als Bearbeitung.

**Bedingte Aufgabenlisten.** `GET /tasks` und `/v1/tasks` liefern einen starken `ETag` mit Präfix `task-list-sha256-` und `Cache-Control: private, no-cache`. Sende diesen Tag mit Anführungszeichen in `If-None-Match` für dieselbe Abfrage. Unveränderte Ergebnisse liefern `304` ohne Antwortkörper; andernfalls kommen die vollständige Liste und ein neuer Tag. Schwache Tags, Tag-Listen und `*` werden akzeptiert. Authentifizierung bleibt erforderlich; ungültige Header oder Filter liefern `400`.

Der Tag umfasst die wirksamen Filter und den gesamten zurückgegebenen Snapshot einschließlich Aufgabenversionen. Mit `?all=1&deleted=1` werden gespeicherte Löschmarkierungen einbezogen. Das spart Übertragung, liest und hasht aber weiterhin den Snapshot in O(n); es ist weder ein inkrementeller Änderungsfeed noch REST-Paginierung. Listen-Tags eignen sich nicht als Versionen für Aufgabenänderungen.

**Referenzlisten.** `GET /sections` liefert `{ "sections": [ ... ] }`, optional nach einer exakten `projectId` gefiltert; `GET /people` liefert `{ "people": [ ... ] }`. Beide schließen gelöschte Einträge aus, sofern nicht `deleted=1` angegeben wird, akzeptieren `/v1/`-Aliase und funktionieren bei deaktivierten Schreibzugriffen. Die Felder bleiben erhalten; der Status des übergeordneten Projekts filtert die Einträge nicht.

**Abschnitte über die Desktop-API bearbeiten (ab 1.4.0).** Bei aktivierten Schreibzugriffen akzeptiert `POST /sections` etwa `{"projectId":"p1","title":"Planung"}`, und `PATCH /sections/:id` akzeptiert `{"title":"Recherche"}`. Beide liefern `{"section": ...}`. Beim Namensvergleich innerhalb eines Projekts werden äußere Leerzeichen und Groß-/Kleinschreibung ignoriert. Erneutes Anlegen liefert dieselbe ID mit `existing: true`. Ist der neue Name bereits vergeben, antwortet die API mit `409 section_name_conflict`. Die Aufgaben bleiben zugeordnet. Der authentifizierte Endpunkt `/health` meldet `sectionCreate` und `sectionRename`.

**Aufgaben wieder öffnen.** `POST /tasks/:id/reopen` akzeptiert optional den Anfragekörper `{ "status": "next" }`. Der Zielstatus ist standardmäßig `next`; auch `inbox`, `waiting` und `someday` werden unterstützt. Der Endpunkt öffnet eine gewöhnliche Aufgabe mit Status `done` oder `archived` wieder, auch eine abgebrochene Aufgabe, und behält Identität und Inhalt bei. Er entfernt die Abschluss-, Abbruch- und Archivierungsmarkierungen der Aufgabe und setzt ihre Board-Sortierung wie bei einem gewöhnlichen Statuswechsel zurück. Er stellt weder den Papierkorbinhalt noch fehlende oder gelöschte Container wieder her.

Bei Bedarf reaktiviert das Wiederöffnen ein archiviertes übergeordnetes Projekt und stellt Abschnitte wieder her, die durch diese Archivierung gelöscht wurden und noch dafür infrage kommen. Alles geschieht in einer Transaktion. Andere beendete Aufgaben bleiben beendet; ihre Zuordnung zur Projektarchivierung wird aufgehoben. Unabhängig gelöschte oder nach der Archivierung geänderte Abschnitte werden nicht wiederhergestellt. Eine Aufgabe im Endstatus mit Wiederholungsmetadaten liefert `409` / `recurrence_requires_app`, ohne ihre Folgeaufgabe anzutasten; dieser Endpunkt macht keine Wiederholungsserie rückgängig.

Mit optionalem `If-Match` schützt du dich vor gleichzeitigen Bearbeitungen. Erfolg liefert `{ "task": { ... }, "version": "sha256-..." }` und einen ETag. Den angeforderten aktiven Status erneut zu senden ändert nichts; ein anderer aktiver Status führt jedoch zu einem Konflikt. Verwende PATCH zum gewöhnlichen Einordnen. Eine veraltete Version liefert auch bei einer Wiederholung desselben Status `412`. Ältere Server liefern `404`; weiche zum Wiederöffnen niemals auf PATCH aus.

**Bereiche erstellen.** `POST /areas` akzeptiert `{ "name": "Work", "props": { "color": "#3b82f6", "icon": "Briefcase" } }`; `props` ist optional. Erfolg liefert `200` mit `{ "area": { ... } }`. Führende und nachfolgende Leerzeichen werden aus Namen entfernt; der Vergleich ignoriert Groß- und Kleinschreibung. Ein vorhandener nicht gelöschter Bereich mit passendem Namen wird unverändert zurückgegeben, ergänzt um das nur in der Antwort enthaltene `existing: true`; übergebene Farbe und Symbol werden dabei ignoriert. Andernfalls wird ein gelöschter Treffer mit derselben ID wiederhergestellt oder ein neuer Bereich erstellt.

Die Wiederherstellung folgt den bestehenden App-Regeln: Nur untergeordnete Einträge, die durch dieselbe ältere Kaskade gelöscht wurden, werden wiederhergestellt. Unabhängig gelöschte Einträge bleiben gelöscht; getrennte Aufgaben und Projekte werden nicht neu zugeordnet. Angeforderte Metadatenänderungen berücksichtigen die ausdrücklich festgelegten Projektfarben. Alle betroffenen Zeilen werden gemeinsam übernommen.

### Projekte über die Desktop-API schreiben

Die integrierte Desktop-API unterstützt das Erstellen, Abrufen, Aktualisieren, vorläufige Löschen und Wiederherstellen von Projekten. Zum Erstellen ist `title` erforderlich; `areaId`, `color`, `status`, `isSequential` und `order` sind optional. Aktualisierungen akzeptieren dieselben bearbeitbaren Felder. Erstellen, Abrufen, Aktualisieren und Wiederherstellen liefern das gespeicherte Projekt als `{ "project": { ... } }`; Löschen liefert `{ "ok": true }`.

Sende Erstellungsoptionen in `props`, zum Beispiel `{ "title": "Plan the move", "props": { "isSequential": true } }`; PATCH-Felder stehen direkt im Anfragekörper. `sequentialScope` akzeptiert `project` oder `section`. Der Projektstatus `status` akzeptiert `active`, `someday`, `waiting` oder `archived`. Mit `areaId: null` entfernst du den Bereich. Archivieren und Reaktivieren folgen den Regeln der App für untergeordnete Aufgaben und Abschnitte. Bei PATCH liefern fehlende Projekte `404`, gelöschte oder endgültig entfernte Projekte `409`.

`GET /projects/:id` liefert auch ein gespeichertes vorläufig gelöschtes Projekt, damit ein Skript es vor der Wiederherstellung prüfen kann. `DELETE /projects/:id` löscht das Projekt und seine aktiven Abschnitte vorläufig und trennt aktive Aufgaben vom Projekt, statt sie zu löschen oder ihren Status zu ändern. `POST /projects/:id/restore` stellt das Projekt und untergeordnete Einträge wieder her, die durch dieselbe ältere Kaskade gelöscht wurden, verknüpft aber keine durch einen aktuellen Löschvorgang getrennten Aufgaben neu. Wiederholtes Löschen oder Wiederherstellen ist sicher und ändert den aktuellen Zustand nicht. Lebenszyklusänderungen an einem endgültig entfernten Projekt liefern `409`.

**Ein sequenzielles Projekt erstellen:**

```bash
curl -s -X POST "http://127.0.0.1:3456/projects" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Plan the move","props":{"isSequential":true}}' | jq .
```

**Ein vorhandenes Projekt auf parallel umstellen:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/projects/$PROJECT_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"isSequential":false}' | jq .
```

### Bereiche auf dem Desktop bearbeiten

`GET /areas/:id` und `PATCH /areas/:id` geben `{ "area": { ... } }` zurück. Unbekannte oder gelöschte Bereiche führen bei beiden zu `404`. Diese Endpunkte gehören zur integrierten Desktop-API, nicht zum Bun-Helfer.

PATCH akzeptiert ein nicht leeres Objekt mit ausschließlich `name`, `color`, `icon` und `order`. `name` muss eine nicht leere Zeichenfolge sein; äußere Leerzeichen werden entfernt. `color` und `icon` akzeptieren Zeichenfolgen oder `null` zum Entfernen des Felds. `order` muss eine endliche Zahl sein; negative Werte und Bruchzahlen sind erlaubt. Unbekannte Felder, ungültige Typen, leere Namen und ein leeres Patch-Objekt ergeben `400`.

Entspricht der Name nach dem Entfernen äußerer Leerzeichen und ohne Beachtung der Groß-/Kleinschreibung einem anderen aktiven Bereich, folgt `409` ohne Änderungen. Die API führt Bereiche niemals automatisch zusammen. Umbenennungen und Farbänderungen erhalten das Verhalten der App für Metadaten zugehöriger Projekte und werden gemeinsam gespeichert. Das Entfernen der Bereichsfarbe setzt auch die Farbe zugehöriger Projekte auf den Standardwert (`#94a3b8`) zurück. `order` ändert die numerische Position dieses Bereichs; es ist keine gemeinsame Neuordnung mehrerer Bereiche. Erstellung und Löschung von Bereichen sind nicht enthalten.

```bash
curl -s -X PATCH "http://127.0.0.1:3456/areas/$AREA_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Work","color":"#94a3b8","order":2}' | jq .
```

### Aufgaben über die Desktop-API einordnen

Mit `PATCH /tasks/:id` und `status` kannst du eine aktive Aufgabe zwischen `inbox`, `next`, `waiting`, `someday` und `reference` verschieben. Für Abschließen, Archivieren und Wiederherstellen bleiben die eigenen Aktionen `/complete`, `/archive` und `/restore` zuständig. Endstatuswerte werden von PATCH nicht akzeptiert.

PATCH kann abgeschlossene oder archivierte Aufgaben nicht erneut öffnen (`409`); öffne sie zuerst in der App erneut. Stelle eine gelöschte Aufgabe vor dem Einordnen mit `/restore` wieder her. Endgültig entfernte Aufgaben können nicht eingeordnet werden.

Wenn Sie `relativeStartOffset` setzen oder `dueDate` bei einer Aufgabe mit einem solchen Abstand ändern, berechnet die API den Start aus dem Fälligkeitsdatum. Kann sie dieses Fälligkeitsdatum nicht lesen, zum Beispiel `2026-12-25 09:00` oder `soon`, liefert sie `409` mit einem `error`-Text und ohne `code`. Die Aufgabe bleibt unverändert. Legen Sie den Start in der App fest oder senden Sie ein Fälligkeitsdatum wie `2026-12-25` oder `2026-12-25T09:00`. Ein Abstand in Minuten oder Stunden erfordert ein Fälligkeitsdatum mit Uhrzeit; bei einem reinen Datum entfernt die API den Abstand.

Das Verschieben einer Aufgabe in `inbox`, `next`, `waiting` oder `someday` innerhalb eines archivierten Projekts liefert `409`. Reaktiviere zuerst das Projekt mit `PATCH /projects/:id` und `{"status":"active"}`, oder verschiebe die Aufgabe im selben Aufgaben-PATCH aus diesem Projekt.

**Eine Eingang-Aufgabe zu den nächsten Aktionen verschieben:**

```bash
curl -s -X PATCH "http://127.0.0.1:3456/tasks/$TASK_ID" \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"status":"next"}' | jq .
```

---

## Beispiele

**Nächste Aktionen auflisten:**

```bash
curl -s 'http://127.0.0.1:3456/tasks?status=next' \
  -H 'Authorization: Bearer <token>' | jq .
```

**Mit ausdrücklichen Eigenschaften erstellen:**

```bash
curl -s -X POST 'http://127.0.0.1:3456/tasks' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Call Alice","props":{"status":"next","contexts":["@phone"],"tags":["#errands"]}}' | jq .
```

**Eine Aufgabe erledigen:**

```bash
curl -s -X POST "http://127.0.0.1:3456/tasks/$TASK_ID/complete" \
  -H 'Authorization: Bearer <token>' | jq .
```

---

## CLI-Werkzeug

Außerdem steht eine einfachere Befehlszeilenschnittstelle zur Verfügung:

```bash
# Add a task
bun mindwtr:cli -- add "Call mom @phone #family"

# List active tasks
bun mindwtr:cli -- list

# List with filters
bun mindwtr:cli -- list --status next --query "due:<=7d"

# Read or update a task
bun mindwtr:cli -- get <taskId>
bun mindwtr:cli -- update <taskId> '{"status":"next"}'

# Complete a task
bun mindwtr:cli -- complete <taskId>

# Archive, delete, or restore
bun mindwtr:cli -- archive <taskId>
bun mindwtr:cli -- delete <taskId>
bun mindwtr:cli -- restore <taskId>

# Search
bun mindwtr:cli -- search "@work"

# List projects
bun mindwtr:cli -- projects
```

### CLI-Referenz

| Befehl      | Beispiel                                     | Hinweise                                |
| ----------- | -------------------------------------------- | --------------------------------------- |
| `add`       | `mindwtr:cli -- add "Call mom @phone"`      | Verwendet die Schnelleingabeauswertung  |
| `list`      | `mindwtr:cli -- list --status next`          | Unterstützt `--all`, `--deleted`, `--query` |
| `get`       | `mindwtr:cli -- get <taskId>`                | Gibt das vollständige Aufgaben-JSON aus |
| `update`    | `mindwtr:cli -- update <taskId> '{"status":"next"}'` | Wendet einen JSON-Patch an     |
| `search`    | `mindwtr:cli -- search "@work due:<=7d"`    | Durchsucht Aufgaben/Projekte            |
| `complete`  | `mindwtr:cli -- complete <taskId>`           | Markiert die Aufgabe als erledigt       |
| `archive`   | `mindwtr:cli -- archive <taskId>`            | Markiert die Aufgabe als archiviert     |
| `delete`    | `mindwtr:cli -- delete <taskId>`             | Löscht die Aufgabe vorläufig            |
| `restore`   | `mindwtr:cli -- restore <taskId>`            | Stellt eine gelöschte Aufgabe wieder her |
| `projects`  | `mindwtr:cli -- projects`                    | Listet aktive Projekte auf              |

---

## Sicherheitshinweise

- Der Server ist für den Betrieb auf `127.0.0.1` (localhost) vorgesehen. Stellen Sie ihn nur dann öffentlich bereit, wenn Sie die Risiken verstehen.
- Der Zugriff auf die Desktop-API erfordert das unter Einstellungen erzeugte Bearer-Token. Halten Sie dieses Token geheim.
- Wenn Sie Remotezugriff auf das Bun-Hilfsprogramm benötigen, setzen Sie `MINDWTR_API_TOKEN` und platzieren Sie den Server hinter einem authentifizierten Reverse Proxy.

---

## Siehe auch

- [Entwicklerhandbuch](/de/developers/developer-guide)
- [Cloud-API](/de/developers/cloud-api)
