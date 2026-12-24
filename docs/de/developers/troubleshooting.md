# Fehlerbehebung für Entwickler

Diese Seite fasst die häufigsten Probleme bei der lokalen Entwicklung und den kürzesten Weg zu ihrer Diagnose zusammen.

---

## Probleme mit Abhängigkeiten/Workspace

### `bun install` schlägt fehl oder Pakete scheinen nicht synchron zu sein

- Führen Sie `bun install` im Stammverzeichnis des Repositorys aus, nicht in einem App-Unterverzeichnis.
- Schließen Sie veraltete Annahmen über die Lockdatei aus, bevor Sie Fehler auf Codeebene untersuchen.
- Wenn Versionen gerade angehoben wurden, stellen Sie sicher, dass `bun install` nach dem Skript zur Versionsanhebung abgeschlossen wurde.

### TypeScript kann Workspace-Pakete nicht auflösen

- Prüfen Sie, ob Sie Befehle im Stammverzeichnis des Repositorys ausführen, sofern die Paketdokumentation nichts anderes angibt.
- Führen Sie `bun install` erneut aus.
- Vergewissern Sie sich, dass der Paketfilter dem Workspace-Namen entspricht (`@mindwtr/core`, `mindwtr`, `mindwtr-cloud`, `mindwtr-mcp`).

---

## Probleme beim Desktop-Build

### Tauri-Build schlägt unter Linux fehl

Häufig fehlende Voraussetzungen:

- Rust-Toolchain
- WebKitGTK-Entwicklungspakete
- OpenSSL-Entwicklungspakete
- GTK-Entwicklungspakete

Plattformspezifische Installationsbefehle finden Sie im [Entwicklerleitfaden](/de/developers/developer-guide).

### Desktop-App startet, aber Diagnosedaten fehlen

Diagnosedaten für Releases sind nur verfügbar, wenn die App mit dem Feature `diagnostics` gebaut wurde:

```bash
cd apps/desktop
cargo tauri build --features diagnostics
MINDWTR_DIAGNOSTICS=1 ./src-tauri/target/release/mindwtr
```

### Unklarheit über Desktop-Daten- oder Konfigurationspfade

Unter [Daten und Synchronisierung](/de/data-sync/) finden Sie die Datenbank-, JSON- und Konfigurationspfade pro Betriebssystem sowie die Einstellungsansichten in der App.

---

## Probleme bei der mobilen Entwicklung

### Core-Host-Bundle fehlt oder ist veraltet

Beide nativen Mobil-Apps laden ein generiertes JavaScript-Bundle (`core-host.js`), das aus `packages/core` gebaut wird:

- **Android (`apps/android-native`):** Führen Sie vor dem Start von Gradle im Stammverzeichnis des Repositorys `node apps/android-native/scripts/build-bundle.mjs` aus, wenn `core-host.js` fehlt oder sich Core-Code geändert hat.
- **iOS (`apps/ios-native`):** Führen Sie unter macOS im Stammverzeichnis des Repositorys `bun apps/ios-native/scripts/build-bundle.mjs` oder `bash apps/ios-native/scripts/validate.sh` aus, um `Resources/core-host.js` und `Resources/label-keys.json` neu zu erzeugen.

### Nativer Android-Build schlägt bei NDK oder CMake fehl

- `apps/android-native` kompiliert die gemeinsame C++-Dateisynchronisierungssperre (`apps/mobile/modules/sync-file-lock/android/src/main/cpp`) zu `libsync-file-lock.so`.
- Installieren Sie Android NDK `27.1.12297006` (`ndk;27.1.12297006`) und CMake `3.22.1` (`cmake;3.22.1`) im Android SDK und prüfen Sie, ob Ihr SDK-Pfad konfiguriert ist, bevor Sie `./gradlew :app:assembleDebug` in `apps/android-native/android` ausführen.

### Nativer iOS-Build oder Vorbereitung des Whisper-Vendors schlägt fehl

- Native iOS-Builds erfordern macOS mit installiertem Xcode. Die CI kompiliert die iOS-App auf gehosteten macOS-Runnern, wenn sich iOS-Code oder der gemeinsame Core ändert.
- Führen Sie zuerst `bun install` im Stammverzeichnis des Repositorys aus und anschließend `python3 apps/mobile/modules/whisper-engine/scripts/prepare_vendor.py node_modules/whisper.rn`, bevor Sie `bash apps/ios-native/scripts/validate.sh` starten oder `apps/ios-native/MindwtrNative.xcodeproj` öffnen.
- `prepare_vendor.py` lädt nichts aus dem Netzwerk herunter und lehnt geänderte vorhandene Vendor-Dateien ab. Daher muss `node_modules/whisper.rn` mit den gesperrten Abhängigkeiten übereinstimmen.

### Ein nativer/nur auf Geräten auftretender Fehler lässt sich in Tests nicht reproduzieren

- Fügen Sie den kleinstmöglichen Unit-/Integrationstest für die gemeinsame Logik hinzu
- Dokumentieren Sie die manuellen Schritte auf dem Gerät im PR
- Erfassen Sie Protokolle, bevor Sie Verhalten ändern

---

## Fehlersuche bei Synchronisierung/Speicherung

### Weitere Einzelheiten zu Synchronisierungsfehlern werden benötigt

Verwenden Sie den integrierten Diagnoseablauf unter [Diagnose und Protokolle](/de/data-sync/diagnostics-logs).

### Verdacht auf einen Zusammenführungs- oder Datenintegritätsfehler

Beginnen Sie in dieser Reihenfolge:

1. Tests in `packages/core` für die betreffende Hilfsfunktion zur Synchronisierung/Suche/Speicherung
2. Tests der Plattform-Wrapper (Desktop/Mobilgeräte)
3. Lokale Diagnoseprotokolle

Nehmen Sie nicht sofort UI-Änderungen vor, wenn die Fehlerursache tatsächlich in der gemeinsamen Core-Logik liegt.

---

## Testprobleme

### Ein Pakettest schlägt fehl, aber die vollständige App läuft weiterhin

- Behandeln Sie den Testfehler als echte Regression, bis das Gegenteil bewiesen ist.
- Führen Sie zuerst den engsten Test auf Paketebene erneut aus.
- Prüfen Sie, ob der Fehler im App-Code oder in der Testumgebung liegt.

---

## Wann weitere Diagnosedaten hinzugefügt werden sollten

Fügen Sie Protokollierung oder Instrumentierung hinzu, wenn:

- sich der Fehler nicht zuverlässig reproduzieren lässt
- der Fehler Paketgrenzen überschreitet
- der Zeitpunkt der Synchronisierung oder der Speicherzustand relevant ist
- sich eine native Schnittstelle/API je nach Plattform unterschiedlich verhält

Halten Sie Protokolle lokal und schwärzen Sie Geheimnisse/Token.

---

## Verwandte Seiten

- [Entwicklerleitfaden](/de/developers/developer-guide)
- [Teststrategie](/de/developers/testing-strategy)
- [Diagnose und Protokolle](/de/data-sync/diagnostics-logs)
- [Architektur](/de/developers/architecture)
