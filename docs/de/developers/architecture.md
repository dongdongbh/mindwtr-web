# Architektur

Technische Architektur und Designentscheidungen für Mindwtr.

---

## Überblick

Mindwtr ist eine plattformübergreifende GTD-Anwendung mit:

- **Desktop-App**: Tauri v2 (Rust + React)
- **iOS-App**: Swift + SwiftUI (`apps/ios-native`), führt `@mindwtr/core` in JavaScriptCore aus
- **Android-App**: Kotlin + Jetpack Compose (`apps/android-native`), führt `@mindwtr/core` in QuickJS aus
- **MCP-Server**: lokale Model-Context-Protocol-Brücke für KI-Werkzeuge
- **Cloud-Synchronisierung**: Node.js-Synchronisierungsserver (Bun)
- **Gemeinsamer Core**: TypeScript-Paket mit Geschäftslogik

Die Desktop-App, die nativen iOS- und Android-Apps und der MCP-Server teilen sich ein Core-Paket, das den Zustand, die Aufgabenregeln und die Synchronisierungszusammenführung enthält. Jedes Gerät hat seine eigene SQLite-Datenbank, und die Synchronisierung schreibt eine Momentaufnahme davon an das gewählte Ziel: einen File-Sync-Ordner, einen WebDAV-Server, Dropbox, eine selbst gehostete Mindwtr Cloud oder iCloud. Nichts verlässt das Gerät, bevor ein Synchronisierungszyklus läuft, und bei den ersten drei Zielen verschließt eine optionale Passphrase die Daten vorher.

## Designabwägungen

- **Die Cloud-Synchronisierung ist dateibasiert** und für selbst gehostete Bereitstellungen auf einem einzelnen Rechner optimiert.
- **SQLite-Fremdschlüssel werden durchgesetzt**, um die Integrität aktiver Datensätze zu gewährleisten; die Reparatur von vorläufigen Löschungen/Tombstones erfolgt weiterhin in der gemeinsamen Anwendungslogik.
- **Endgültige Löschungen sind selten, kommen aber vor**. `sections.projectId` verwendet `ON DELETE CASCADE`, während Aufgaben-/Projekt-/Bereichsreferenzen überwiegend `ON DELETE SET NULL` verwenden.

### Systemdiagramm

[![So passt Mindwtr zusammen: Die beiden Apps und der MCP-Server rufen das gemeinsame Core-Paket auf, das in eine lokale SQLite-Datenbank schreibt, und der Sync-Zyklus schreibt von dort an das gewählte Sync-Ziel.](/assets/diagrams/mindwtr-architecture.svg)](/assets/diagrams/mindwtr-architecture.html){target="_self"}

[Interaktives Diagramm öffnen](/assets/diagrams/mindwtr-architecture.html){target="_self"}

---

## Monorepo-Struktur

Das Projekt verwendet ein Monorepo mit Bun-Workspaces:

```
Mindwtr/
├── apps/
│   ├── android-native/  # Native Android app (Kotlin + Compose)
│   ├── cloud/           # Sync server (Bun)
│   ├── desktop/         # Tauri app
│   ├── ios-native/      # Native iOS app (Swift + SwiftUI)
│   ├── mcp-server/      # Local MCP server
│   └── mobile/          # Legacy React Native app (1.3.x, frozen) and shared modules
├── packages/
│   └── core/            # Shared business logic
└── package.json         # Workspace root
```

### Vorteile

- Gemeinsamer Code für mehrere Plattformen
- Einheitliche Version der Abhängigkeiten
- Einheitliche Tests und CI
- Einfacheres Refactoring

---

## Core-Paket (`@mindwtr/core`)

Das Core-Paket enthält die gesamte gemeinsame Geschäftslogik:

### Module

| Modul              | Zweck                                       |
| ------------------- | --------------------------------------------- |
| `store.ts`          | Zustand-State-Store mit allen Aktionen          |
| `types.ts`          | TypeScript-Schnittstellen (Task, Project usw.)   |
| `i18n/i18n-loader.ts` | Verzögertes Laden von Übersetzungen                    |
| `i18n/i18n-locales.ts` | Ein Deskriptor pro Sprache: Loader, Abdeckungsuntergrenze |
| `i18n/locales/*.ts` | Englisches Basis-Gebietsschema plus sprachspezifische Überschreibungen |
| `i18n/starter-seed-strings.ts` | Generierte Startdaten-Zeichenfolgen (nicht von Hand bearbeiten) |
| `contexts.ts`       | Voreingestellte Kontexte und Tags                      |
| `quick-add.ts`      | Parser für Aufgaben in natürlicher Sprache                  |
| `recurrence.ts`     | Logik für wiederkehrende Aufgaben (RFC 5545 teilweise)       |
| `sync.ts` + `sync-*.ts` | Core für die Synchronisierungszusammenführung plus gemeinsame Synchronisierungshilfen; siehe Modulliste unten |
| `date.ts`           | Hilfsfunktionen zur sicheren Datumsanalyse                   |
| `ai/`               | KI-Integration (Gemini/OpenAI/Anthropic/OpenAI-kompatibel)      |
| `storage.ts`        | Schnittstelle des lokalen Speicheradapters               |
| `sqlite-adapter.ts` | Gemeinsame SQLite-Speicherimplementierung                 |
| `webdav.ts`         | WebDAV-Synchronisierungsclient                            |

Die aktuellen Synchronisierungsuntermodule teilen das Protokoll nach Verantwortungsbereich auf: `sync-run.ts` ist die gemeinsame Zustandsmaschine für Synchronisierungszyklen (Phasenreihenfolge, Prüfungen zum Überspringen unveränderter Daten, Anhangsphasen, Fehler-/Wiedereinreihungsbehandlung) hinter den Ports in `sync-run-ports.ts` — Desktop und Mobilgeräte stellen Transport-, Speicher- und Benachrichtigungsadapter bereit (ADR 0014); `sync-orchestrator.ts` serialisiert Zyklen und reiht Folgezyklen ein, `sync-normalization.ts` repariert die Form der Nutzdaten, `sync-signatures.ts` berechnet vergleichbare Inhaltssignaturen, `sync-merge-settings.ts` führt Einstellungsgruppen zusammen, `sync-tombstones.ts` übernimmt die Bereinigung nach Aufbewahrungsfristen, `sync-revision.ts` versieht Änderungen mit Revisionen und `sync-client-helpers.ts` / `sync-service-utils.ts` enthalten Hilfsfunktionen für Plattformdienste.

### Designprinzipien

1. **Plattformunabhängig** — Kein plattformspezifischer Code
2. **Speicheradaptermuster** — Speicher zur Laufzeit injizieren
3. **Reine Funktionen** — Hilfsfunktionen sind zustandslos
4. **Typsicherheit** — Vollständige TypeScript-Abdeckung

### Zustandsschichten

- Der **Core-Store** enthält die maßgeblichen Daten (`all tasks/projects`).
- **UI-Stores** enthalten ansichtsspezifische Filter und UI-Zustand.
- **Sichtbare Listen** werden aus Core-Daten + UI-Filtern abgeleitet, damit Persistenzbelange nicht mit der Darstellung vermischt werden.

---

## Desktop-Architektur (Tauri)

### Warum Tauri?

| Merkmal      | Tauri  | Electron         |
| ------------ | ------ | ---------------- |
| Binärgröße  | ~5 MB  | ~150 MB          |
| Speicherbedarf | ~50 MB | ~300 MB          |
| Backend      | Rust   | Node.js          |
| Webview      | System | Gebündeltes Chromium |

### Struktur

```
apps/desktop/
├── src/                         # React frontend
│   ├── App.tsx                  # Root component and app shell wiring
│   ├── main.tsx                 # Vite/Tauri webview entry
│   ├── components/
│   │   ├── Task/                # Task form, field, and editor components
│   │   ├── ui/                  # Shared primitive UI components
│   │   └── views/               # Feature views
│   │       ├── agenda/
│   │       ├── calendar/
│   │       ├── inbox/
│   │       ├── list/
│   │       ├── projects/
│   │       ├── review/
│   │       └── settings/
│   ├── config/                  # Desktop app constants/config
│   ├── contexts/                # React contexts
│   ├── hooks/                   # Shared React hooks
│   ├── lib/                     # Desktop services and Tauri bridges
│   ├── store/                   # UI-specific state
│   ├── test/                    # Desktop test utilities
│   └── utils/                   # Small shared utilities
│
├── src-tauri/                  # Rust backend
│   ├── src/main.rs             # Entry point
│   ├── src/platform.rs         # Native commands and path validation
│   ├── capabilities/           # Tauri command/plugin permissions
│   ├── Cargo.toml              # Rust dependencies
│   └── tauri.conf.json         # Tauri config
│
└── package.json
```

### Datenfluss

```
User Action → React Component → Zustand Store (@mindwtr/core) → Storage Adapter → SQLite + data.json
```

### Tauri-Befehle

Das Rust-Backend stellt Befehle bereit für:

- Das Öffnen von Dateien aus einer Positivliste sowie Anhangs-/Speichervorgänge
- Native Dialoge
- Systembenachrichtigungen

---

## Architektur für Mobilgeräte (Natives iOS und Android)

### Eingebetteter Core und Host-Vertrag (ADR 0029)

Seit `1.4.0` sind die Apps für iPhone/iPad und Android native Clients rund um das gemeinsame TypeScript-Paket `@mindwtr/core` (siehe `docs/adr/0029-native-clients-host-the-typescript-core.md` im App-Repository):

- **iOS (`apps/ios-native`)**: Benutzeroberfläche in Swift und SwiftUI. `@mindwtr/core` läuft im selben Prozess in Apples JavaScriptCore-Framework aus einem Bundle, das von `apps/ios-native/scripts/build-bundle.mjs` (`Resources/core-host.js`) gebaut wird, und wird außerhalb des Haupt-Threads serialisiert.
- **Android (`apps/android-native`)**: Benutzeroberfläche in Kotlin und Jetpack Compose. `@mindwtr/core` läuft im selben Prozess in QuickJS aus einem Bundle, das von `apps/android-native/scripts/build-bundle.mjs` (`core-host.js`) gebaut wird, kombiniert mit dem gebündelten AndroidX-SQLite für FTS5-Unterstützung.
- **App-Identität**: Release-Builds behalten die bestehende Bundle- und Paket-ID `tech.dongdongbh.mindwtr` bei. Dadurch werden sie als direktes Update über `1.3.x` installiert, wobei lokale SQLite-Daten, Einstellungen und Zugangsdaten erhalten bleiben.

### Abgrenzungsregeln

1. **Ein Core**: GTD-Fachregeln, Ansichtsfilterung, Sortierung, Quick-Add-Parsing, Wiederholungen, Übersetzungen und Synchronisierungszusammenführung bleiben in `@mindwtr/core`. Swift und Kotlin enthalten keine Aufgabenlogik.
2. **Eine langlebige Engine pro Prozess**: Jede App startet eine eingebettete JS-Laufzeit, öffnet SQLite nach Vorabprüfungen, spielt ein etwaiges unterbrochenes Schreibjournal erneut ab und hält den Host für die gesamte Prozesslaufzeit aktiv.
3. **Host-Vertrag statt direktem Store-Zugriff**: Swift und Kotlin lesen niemals direkt den Zustand-Store und schreiben nicht direkt in die Mindwtr-Fachtabellen. Ansichten rufen versionierte Fensterabfragen (die einfache Zeilenzusammenfassungen, Abschnittszähler und eine Ergebnisrevision liefern) sowie Befehle auf, die auf Core-Aktionen abbilden. Vollständige Aufgabenmodelle werden nur beim Öffnen des Aufgabeneditors oder der Vorschau geladen.
4. **Invalidieren, dann abfragen**: Schreibvorgänge senden grobe Revisions- und Domänenänderungsmeldungen. Sichtbare Ansichten führen ihre Fensterabfrage erneut aus, statt den Store über die Sprachgrenze hinweg zu spiegeln.
5. **Native Host-Ports**: Swift und Kotlin stellen SQLite-Ausführung, Dateisystem- und Anhangs-E/A, HTTP-`fetch`, Geheimnisse im Schlüsselbund bzw. Android Keystore, Timer, Gebietsschema-Formatierung (natives `Intl` in JavaScriptCore; Android-ICU-Brücke für QuickJS), Benachrichtigungen, Widgets, Kurzbefehle/Intents und die Apple-Watch-Anbindung bereit.

### Datenfluss

```
User Action -> SwiftUI / Compose Screen -> Host Contract Command -> @mindwtr/core (JavaScriptCore / QuickJS) -> Native SQLite Port -> Change Notice -> Windowed Query
```

### Navigation

Beide nativen Clients behalten das mobile Navigationslayout bei:

```
Root Tabs + Stack Screens
├── Bottom Tab Bar
│   ├── Focus
│   ├── Inbox
│   ├── Capture
│   ├── Quick Access (Review, Projects, Calendar, or Contexts)
│   └── Menu (More sheet)
└── Stack Screens
    ├── Projects
    ├── Board
    ├── Calendar
    ├── Review (Daily and Weekly)
    ├── Contexts
    ├── Waiting For
    ├── Someday/Maybe
    ├── Reference
    ├── History (Done and Archived)
    ├── Trash
    ├── Saved Searches
    └── Settings
```

### Legacy-React-Native-App (`apps/mobile`)

`apps/mobile` (React Native + Expo) ist auf dem Stand `1.3.x` eingefroren (letztes Release `1.3.9`). Sie wird niemals als `1.4.x` veröffentlicht und erhält keine neuen Funktionen mehr. Alle neuen mobilen Entwicklungen erfolgen in `apps/ios-native` und `apps/android-native`. `apps/mobile` bleibt vorerst im Repository, weil die nativen Apps weiterhin gemeinsame Module aus `apps/mobile/modules` (`sync-file-lock`, `attachment-file-installer`, `cloudkit-sync`, `watch-connectivity`, `whisper-engine`, `android-widget`) sowie die iOS-Widget- und Watch-Quellen unter `apps/mobile` (`widgets-ios`, `targets/watch`) kompilieren. Außerdem verweisen die Build-Rezepte von F-Droid und IzzyOnDroid bis zur Umstellung auf die nativen Apps noch darauf, und die Test-Fixtures für die Funktionsparität wurden daraus aufgezeichnet. Das Verzeichnis wird entfernt, sobald die nativen Mobil-Apps seit mindestens 30 Tagen vollständig ausgerollt sind und zwei native Wartungs-Releases veröffentlicht wurden.

---

## Zustandsverwaltung

### Zustand-Store

Der zentrale Store (`@mindwtr/core/src/store.ts`) verwaltet den gesamten Anwendungszustand:

```typescript
interface TaskStore {
    tasks: Task[];
    projects: Project[];
    areas: Area[];
    settings: AppData['settings'];

    // Actions
    fetchData: () => Promise<void>;
    addTask: (title: string, props?: Partial<Task>) => Promise<StoreActionResult>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<StoreActionResult>;
    deleteTask: (id: string) => Promise<StoreActionResult>;
    // ... projects, areas, and settings actions
}
```

### Speicheradaptermuster

Der Store verwendet injizierte Speicheradapter:

```typescript
// Desktop: Tauri-backed SQLite
setStorageAdapter(tauriStorage);

// Native mobile host bundle: SQLite port provided by Swift (iOS) or Kotlin (Android)
setStorageAdapter(mobileStorage);
```

### Persistenz

- **Zusammenfassen von Schreibvorgängen** — Änderungen werden sofort eingereiht, überlappende Schreibvorgänge werden beim nächsten Leeren der Warteschlange zusammengefasst
- **Leeren beim Beenden** — Ausstehende Speichervorgänge werden ausgeführt, wenn die App in den Hintergrund wechselt
- **Vorläufiges Löschen** — Elemente werden für die Synchronisierung mit `deletedAt` markiert

---

## Datenmodell

Die maßgebliche Typoberfläche befindet sich in der [Core-API](/de/developers/core-api) und in `packages/core/src/types.ts`.

- Verwenden Sie die [Core-API](/de/developers/core-api) für die aktuelle Dokumentation der einzelnen Felder von `Task`, `Project`, `Section`, `Area`, `Person`, `Attachment` und `AppData`.
- Synchronisierungsempfindliche Felder wie `rev`, `revBy`, `purgedAt`, `orderNum`, `mimeType`, `size`, `cloudKey` und `localStatus` ändern sich häufiger als dieser Architekturüberblick.
- Wenn die ausführliche Typauflistung auf einer einzigen Seite bleibt, kann die Architekturdokumentation nicht so leicht vom Code abweichen.

---

## Synchronisierungsstrategie

### Revisionsbewusstes LWW mit Tombstones

Die Datensynchronisierung beruht auf revisionsbewusstem Last-Write-Wins mit deterministischen Gleichstandsregeln.

### Zusammenführungslogik

1. **Auflösung**:
    - Wenn beide Seiten Revisionen haben, gewinnt vor dem Zeitstempelvergleich die höhere `rev`.
    - `rev` ist ein Bearbeitungszähler pro Entität und keine Vektoruhr. Daher kann eine Seite mit mehr Offlinebearbeitungen eine einzelne neuere Bearbeitung von einem anderen Gerät übertreffen.
    - Stimmen die Revisionen überein, wird `updatedAt` verglichen.
    - Stimmen auch die Zeitstempel überein, werden deterministische normalisierte Inhaltssignaturen verglichen, damit jedes Gerät denselben Gewinner auswählt.
    - Legacy-Entitäten ohne Revisionsmetadaten behandeln `updatedAt`-Werte innerhalb des Schwellenwerts von 5 Minuten für Uhrabweichungen als deterministischen Gleichstand; außerhalb dieses Fensters gewinnt der neuere `updatedAt`-Wert.
2. **Tombstones**:
    - Gelöschte Elemente behalten ihren Datensatz mit gesetztem `deletedAt`.
    - Verhindert die Wiederherstellung bei der Synchronisierung.
    - Ermöglicht eine ordnungsgemäße Zusammenführung zwischen Geräten.
    - Konflikte zwischen Löschen und aktivem Datensatz verwenden die Operationszeit (`max(updatedAt, deletedAt)` für Tombstones).
    - Wenn Lösch- und Aktivoperationen in das 30-sekündige Mehrdeutigkeitsfenster fallen, behält Mindwtr das aktive Element, statt es vorschnell zu löschen.
3. **Konflikte**:
    - Konflikte auf Metadatenebene werden automatisch gelöst.
    - Einstellungen werden nach Synchronisierungsgruppen (`appearance`, `language`, `gtd`, `externalCalendars`, `ai`, `savedFilters`) zusammengeführt, nicht anhand eines einzigen Zeitstempels für ein großes Objekt.
    - Konflikte zwischen zwei aktiven gespeicherten Filtern verwenden strikt den jeweiligen `updatedAt`-Wert des Filters; nur bei gleichen oder unbrauchbaren Zeitstempeln greift eine deterministische Ausweichregel.
    - Warnungen vor großer Uhrabweichung werden ausgelöst, wenn die Abweichung bei der Zusammenführung den aktuellen Schwellenwert von 5 Minuten überschreitet.

### Synchronisierungszyklus

```
1. Read Local Data
2. Read Remote Data (Cloud/WebDAV/File)
3. Merge (Memory) -> Generate Stats (conflicts, updates)
4. Write Local with pending-remote-write marker
5. Write Remote
6. Clear pending-remote-write marker locally
```

Wenn das entfernte Schreiben nach der lokalen Persistenz fehlschlägt, speichert Mindwtr Metadaten für den Wiederholungsversuch und verwendet vor der Wiederholung einen Backoff von 5 Sekunden bis zu 5 Minuten.

### Snapshot-Transport

Die Mindwtr-Synchronisierung überträgt derzeit bewusst vollständige Snapshots. Dies ist kein Platzhalter für ein fehlendes Delta-System.

- ADR 0003 und ADR 0007 definieren die revisionsbewussten Zusammenführungsregeln, die auf diesen Snapshots arbeiten.
- ADR 0008 hält die aktuelle Transportentscheidung fest: Snapshot-Zusammenführung beibehalten und vorerst kein Delta-Protokoll hinzufügen.
- Für aktuelle persönliche GTD-Arbeitslasten hält die Snapshot-Synchronisierung die Implementierung einfacher, bewahrt die Atomarität vollständiger Dateien und vermeidet zusätzlichen Zustand für Wiedergabe und Komprimierung.
- Sollte sich dies später ändern, sollte das Delta-Design das vorhandene Modell aus `rev` und `revBy` erweitern, statt es durch ein neues Sequenzsystem zu ersetzen.

Die Entscheidung über ein Delta-Protokoll sollte nur neu bewertet werden, wenn Snapshot-Dateien regelmäßig 5 MB überschreiten, Synchronisierungs-Roundtrips in typischen Netzwerken länger als 5 Sekunden dauern oder das Produkt Echtzeit-Streaming zwischen mehreren Geräten benötigt.

Testabdeckung und Release-Gates werden separat in der [Teststrategie](/de/developers/testing-strategy) erfasst, damit diese Seite auf die Laufzeitarchitektur ausgerichtet bleiben kann.

---

## Internationalisierung

### Struktur

Übersetzungen sind über den Ordner `packages/core/src/i18n/` verteilt:

```typescript
// packages/core/src/i18n/i18n-loader.ts
// packages/core/src/i18n/i18n-locales.ts
// packages/core/src/i18n/locales/*.ts
```

### Verwendung

Der Desktop stellt einen React-Sprachkontext mit einer `t()`-Funktion bereit. Die nativen iOS- und Android-Apps laden übersetzte Beschriftungstabellen aus `@mindwtr/core` (`setLanguage` und `getStrings`), sodass jede UI-Zeichenfolge aus den gemeinsamen Gebietsschemas stammt.
