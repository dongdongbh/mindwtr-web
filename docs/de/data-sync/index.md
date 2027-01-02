# Daten und Synchronisierung

Mindwtr speichert Daten lokal und unterstützt mehrere Möglichkeiten zur Synchronisierung zwischen Geräten.

Mindwtr betreibt **keinen** gehosteten Cloud-Dienst. Die Synchronisierung ist Local-first und wird von Ihnen eingerichtet: Sie bestimmen, wie `data.json` (und `attachments/`) zwischen Geräten übertragen wird. Ohne eine der folgenden Optionen wird nichts übertragen; anschließend arbeitet die Synchronisierung selbstständig.

Aktuelle Desktop- und Mobil-Builds teilen die Einstellungen auf:
- **Einstellungen → Synchronisierung** für Backend, Optionen, Verlauf und Wiederherstellungsmomentaufnahmen
- **Einstellungen → Daten** für Sicherung/Wiederherstellung/Import, Anhangsbereinigung und Diagnose

Diese Seite ist die Einrichtung- und Wiederherstellungsanleitung für Benutzer. Technische Zusammenführungsregeln und Diagnosefelder stehen unter [Synchronisierungsalgorithmus](/de/data-sync/sync-algorithm).

Desktop-Vault-Import und Notiz-Deep-Links: [Obsidian-Integration](/de/power-users/obsidian).

---

## Datenspeicherung

### Desktop

Die Daten liegen in einer lokalen SQLite-Datenbank mit JSON-Datei für Synchronisierung/Sicherung:

| Plattform | Datenbank (SQLite) | JSON (Synchronisierung/Sicherung) |
| ----------- | -------------------------------------------------- | ------------------------------------------------------ |
| **Linux** | `~/.local/share/mindwtr/mindwtr.db` | `~/.local/share/mindwtr/data.json` |
| **Windows** | `%APPDATA%/mindwtr/data/mindwtr.db` | `%APPDATA%/mindwtr/data/data.json` |
| **macOS** | `~/Library/Application Support/mindwtr/data/mindwtr.db` | `~/Library/Application Support/mindwtr/data/data.json` |

Konfiguration wird separat gespeichert:

| Plattform | Speicherort |
| ----------- | --------------------------------------------- |
| **Linux** | `~/.config/mindwtr/config.toml` |
| **Windows** | `%APPDATA%/mindwtr/config/config.toml` |
| **macOS** | `~/Library/Application Support/mindwtr/config/config.toml` |

> Ältere Tauri-Builds verwendeten unter Linux `~/.config/tech.dongdongbh.mindwtr/` und `~/.local/share/tech.dongdongbh.mindwtr/`. Erkannte Daten werden automatisch migriert.

### Mobilgeräte

Die Daten liegen in einer lokalen SQLite-Datenbank mit einer JSON-Datei für Synchronisierung und Sicherung:

- **SQLite-Datenbank**: `mindwtr.db`
- **JSON-Sicherung**: `data.json`

---

## Synchronisierungs-Backends

Mindwtr unterstützt direkt fünf Backends:

- **Native iCloud-/CloudKit-Synchronisierung**: nur Apple, für Kerndaten und Anhangsassets
- **Dateisynchronisierung**: ausgewählter Ordner/eine Datei (`data.json` + `attachments/`)
- **Dropbox-OAuth-Synchronisierung**: direkter Dropbox-App-Ordner in unterstützten Builds
- **WebDAV**: kompatibler WebDAV-Endpunkt
- **Mindwtr Cloud (selbst gehostet)**: eigener `apps/cloud`-Endpunkt

![Synchronisierung einrichten: Wählen Sie in den Einstellungen ein Backend, geben Sie Ordner, Server-URL oder Anmeldung ein und drücken Sie Speichern, was das Ziel testet. WebDAV braucht zusätzlich einen Schreibtest, eine Passphrase ist optional. Nebenzweige zeigen eine abgelehnte Einrichtung, eine pausierte Synchronisierung und einen erneuten Versuch.](/assets/diagrams/sync-setup.svg)

[Interaktives Diagramm öffnen](/assets/diagrams/sync-setup.html){target="_self"}

### Überblick

| Backend | Plattformen | Einrichtung | Relative Geschwindigkeit | Konflikte | Geeignet für |
| --- | --- | --- | --- | --- | --- |
| **Dateisynchronisierung** (Ordner) | Native Desktop-/Mobil-Apps | Niedrig, Ordner auswählen | Am schnellsten (reines Dateisystem) | Dateiebene; der Ordneranbieter sieht eine Datei | Syncthing, vorhandene Cloud-Drive-Clients, LAN |
| **WebDAV** | Native Apps; Browser/PWA mit CORS | Mittel, Server-URL + Zugangsdaten | Langsamer, HTTP-Roundtrip pro Anfrage | App-gesteuerte Zusammenführung je Eintrag | Nextcloud/ownCloud/Fastmail, entferntes BYOS |
| **Mindwtr Cloud (selbst gehostet)** | Native Apps + Browser/PWA | Höher, `apps/cloud` + Token bereitstellen | Schnell, ein Endpunkt, Server führt beim Schreiben zusammen | App- + serverseitige Zusammenführung | Mehrere gleichzeitig bearbeitende Geräte |
| **Dropbox** | Unterstützte native Builds | Niedrig, OAuth-Anmeldung | Mittel, Anbieter-API | App-gesteuerte Zusammenführung je Eintrag | Einfachste Cloud-Option ohne eigenen Server |
| **iCloud / CloudKit** | Apple-Builds | Niedrig, in den Einstellungen aktivieren | Schnell, Synchronisierung je Datensatz | CloudKit-Zusammenführung je Datensatz | Reine Apple-Gerätegruppen |

Geschwindigkeitsunterschiede fallen vor allem bei großen Anhängen ins Gewicht, die WebDAV und Dropbox als einzelne Uploads und Downloads übertragen. Was bei einer Synchronisierung tatsächlich übertragen wird, beschreibt der [Datenlebenszyklus](/de/data-sync/data-lifecycle).

### Datenhoheit

| Modus | Verlässt eine Kopie das Gerät? | Sie kontrollieren | Externe Kopie |
| --- | --- | --- | --- |
| **Synchronisierung aus** | Nein | Das Gerät und seine Sicherungen | Keine |
| **Dateisynchronisierung** | Nur wenn ein anderes Werkzeug den ausgewählten Ordner repliziert | Den Ordner und jeden Anbieter oder jedes Gerät, der bzw. das ihn synchronisiert | `data.json` und Anhänge in diesem Ordner |
| **Dropbox** | Ja | Das verbundene Dropbox-Konto | `/Apps/Mindwtr/data.json` und Anhänge im App-Ordner |
| **iCloud / CloudKit** | Ja | Apple-ID und iCloud-Konto | CloudKit-Datensätze und Anhänge |
| **WebDAV** | Ja | Endpunkt, Konto und Zugangsdaten | `data.json` und Anhänge auf diesem WebDAV-Server |
| **Mindwtr Cloud (selbst gehostet)** | Ja | Bereitstellung, Speicher und Zugriffstoken | Synchronisierungsdaten und Anhänge auf diesem Server |

Native Apps verwenden eine lokale SQLite-Datenbank als maßgebliche Quelle. Der Browser-/PWA-Build speichert seinen lokalen Datensatz stattdessen im ursprungsgebundenen Browser-Speicher. Beim Löschen der Websitedaten oder Wechseln der Website-Quelle geht der Zugriff auf diese lokale Kopie verloren. Dateisynchronisierung ist im Browser nicht verfügbar. WebDAV funktioniert im Browser nur, wenn die CORS-Richtlinie des Servers den PWA-Ursprung zulässt.

Dateibasierte Synchronisierung verwendet lesbares JSON und speichert Anhänge als Dateien. Behandeln Sie daher den ausgewählten Ordner, das Anbieterkonto oder den Server als vertrauenswürdigen Speicher. Mindwtr betreibt keinen gehosteten Synchronisierungsdienst. Direkte Dropbox-Anfragen laufen nicht über den Mindwtr-Entwickler, und Dropbox-Tokens bleiben auf Ihrem Gerät.

Unter **Einstellungen → Synchronisierung** zeigen unterstützte Builds diese Möglichkeiten in einem gemeinsamen Backend-Auswahlfeld und erklären anschließend den gewählten Einrichtungsweg:

- **Cloud-Synchronisierung**: **Dropbox** und auf Apple-Plattformen **iCloud**
- **Ordner-/Dateisynchronisierung**: **Datei**
- **Erweitert / Eigener Server**: **WebDAV** und **Selbst gehostet**

Vorhandene Dropbox-Einrichtungen funktionieren weiter; sie erscheinen lediglich als eigenständiges **Dropbox**-Backend in der Erklärung zur **Cloud-Synchronisierung**, statt unter einer Auswahl für selbst gehostete Server oder Cloud-Anbieter verschachtelt zu sein.

### Direkte und indirekte Anbieterunterstützung

- **Direkt unterstützte Anbieter/Protokolle**: natives iCloud/CloudKit in unterstützten Apple-Builds, WebDAV-Server, der selbst gehostete Mindwtr-Endpunkt und Dropbox OAuth in unterstützten Builds.
- **Indirekt unterstützte Anbieter**: iCloud Drive, Google Drive, OneDrive, Syncthing, Netzwerkfreigaben und Dropbox über Dateisynchronisierung.
- **Wichtig**: Die native iCloud-Synchronisierung ist **nur für Apple** verfügbar. Android, Windows und Linux sollten stattdessen Dateisynchronisierung, WebDAV, Mindwtr Cloud oder Dropbox verwenden.

**Kurzübersicht:**
- **Dropbox**: einfachste plattformübergreifende Cloud-Option in unterstützten Builds; nach der Verbindung über OAuth verwendet Mindwtr den Dropbox-App-Ordner.
- **Syncthing**: Dateisynchronisierung von Gerät zu Gerät. Am besten im selben LAN/Subnetz. Für die Synchronisierung aus der Ferne ein Syncthing-Relay oder Mesh-VPN wie Nebula/Tailscale verwenden.
- **WebDAV**: einen Anbieter mit WebDAV-Unterstützung verwenden, zum Beispiel Nextcloud, ownCloud, Fastmail oder einen selbst gehosteten Server.
- **iCloud**: in unterstützten Apple-Builds die native iCloud-Synchronisierung einschließlich Anhangsassets oder iCloud Drive über Dateisynchronisierung verwenden.
- **Google Drive/OneDrive**: Dateisynchronisierung verwenden, unter Android bei Bedarf mit einer Brücken-App.

## Empfehlungen

- **Einfachste sofort nutzbare Cloud-Synchronisierung:** Dropbox OAuth in unterstützten Builds.
- **Beste reine Apple-Einrichtung:** natives iCloud/CloudKit in unterstützten Apple-Builds.
- **Bestes entferntes BYOS:** WebDAV oder Mindwtr Cloud (selbst gehostet). Die App steuert den Synchronisierungszyklus und führt Daten je Eintrag zusammen.
- **Android + Windows ohne Cloud-Konto:** Dateisynchronisierung mit Syncthing im eigenen WLAN — folgen Sie der Syncthing-Einrichtungsreihenfolge weiter unten und lassen Sie beide Geräte den ersten Syncthing-Abgleich abschließen, bevor Mindwtr auf dem zweiten Gerät geöffnet wird.
- **Dateisynchronisierung (Syncthing/Dropbox usw.):** funktioniert, und Mindwtr führt beim Lesen der Datei weiterhin je Eintrag zusammen — aber das Ordnerwerkzeug repliziert `data.json` nach eigenem Zeitplan. Schreiben zwei Geräte, bevor es abgeglichen hat, löst **dieses Werkzeug die Kollision auf Dateiebene** (neueste Datei gewinnt oder eine `sync-conflict`-Kopie entsteht), sodass die Version einer Seite beiseitegelegt werden kann, bevor Mindwtr sie zusammenführen konnte.
- **Bewährtes Verfahren für Dateisynchronisierung:** nicht gleichzeitig auf zwei Geräten bearbeiten und die Synchronisierung abschließen lassen, bevor die App auf einem anderen Gerät geöffnet wird. Bei Konflikten die neueste `data.json` behalten und die Kopien `data.json.sync-conflict-*` löschen.

### Desktop-Proxy

Mindwtr kann auf dem Desktop einen optionalen HTTP(S)-Proxy für Netzwerkanfragen wie WebDAV, Dropbox, selbst gehostete Cloud-Synchronisierung und externe Kalenderabonnements verwenden.

Legen Sie ihn unter **Einstellungen → Erweitert → Netzwerk → Proxy-URL** fest. Verwenden Sie eine vollständige URL wie `http://proxy-host:port` oder `https://proxy-host:port`. Bleibt das Feld leer, gilt das Standardnetzwerkverhalten einschließlich aller unterstützten Umgebungsvariablen `HTTP_PROXY` und `HTTPS_PROXY`.

Das Feld in der App ist bewusst minimal gehalten: Es nimmt eine einzelne Proxy-URL auf und ist kein vollständiger Proxy-Manager. SOCKS, PAC-Dateien und Proxy-Regeln je Backend werden dort nicht konfiguriert. Die Einstellung wird nicht zwischen Geräten synchronisiert.

## Konfliktwiederherstellung

Mindwtr löst Konflikte zwischen Einträgen normalerweise automatisch. Erscheint eine gelöschte Aufgabe nach der Synchronisierung erneut, ist die häufigste Ursache eine gleichzeitige Bearbeitung auf einem anderen Gerät innerhalb des Unklarheitsfensters zwischen Löschung und aktivem Eintrag. Wenn die Revisionsnummern gleich sind und die Vorgangszeitpunkte höchstens 30 Sekunden auseinanderliegen, bewahrt Mindwtr die aktive Bearbeitung, damit Arbeit nicht unbemerkt verworfen wird.

Vorgehen:
1. Unter **Einstellungen → Synchronisierung** den letzten Synchronisierungsstatus und -verlauf auf Konflikte prüfen.
2. Ist die wieder erschienene Aufgabe weiterhin unerwünscht, sie erneut löschen, nachdem alle Geräte vollständig synchronisiert wurden.
3. Weichen beide Geräte weiterhin voneinander ab, jedes Gerät einzeln und nacheinander manuell synchronisieren, dann die gewünschte Version behalten und noch einmal löschen oder wiederherstellen.
4. Müssen ältere Daten wiederhergestellt werden, vor weiteren Änderungen **Einstellungen → Daten** oder **Einstellungen → Synchronisierung → Wiederherstellungsmomentaufnahmen** verwenden. Auf iPhone und iPad ab v1.4.0 liegen Wiederherstellungsmomentaufnahmen unter **Einstellungen → Daten → Sicherung**.

### 1. Native iCloud-/CloudKit-Synchronisierung (nur Apple)

Mindwtr enthält in unterstützten Apple-Builds ein natives **iCloud**-Backend.

- **Anleitung**: [iCloud-Synchronisierung](/de/data-sync/icloud)
- **Am besten geeignet für**: reine Apple-Gerätekonfigurationen, bei denen ein gemeinsamer Ordner vermieden werden soll
- **Nicht geeignet für**: Android-, Windows- oder Linux-Geräte im selben Synchronisierungsverbund

Dieses Backend ist auf iPhone, iPad und macOS verfügbar. Wer auf macOS eine ordnerbasierte Einrichtung bevorzugt, kann stattdessen weiterhin **iCloud Drive + Dateisynchronisierung** verwenden.

### 2. Dateisynchronisierung

Synchronisierung über eine gemeinsame JSON-Datei mit jedem ordnerbasierten Synchronisierungsdienst:

- Dropbox
- Google Drive
- Syncthing
- OneDrive
- iCloud Drive
- Jeder Netzwerkordner

#### iCloud Drive als Dateisynchronisierung (macOS + iOS)

iCloud Drive funktioniert über **Dateisynchronisierung** auch mit Mindwtr, wenn statt des nativen CloudKit-Backends ein gemeinsamer Ordner verwendet werden soll.

Empfohlene Einrichtung:
1. Unter macOS einen Ordner wie `iCloud Drive/Mindwtr` erstellen.
2. In Mindwtr Desktop **Synchronisierungs-Backend = Datei** festlegen und diesen Ordner auswählen.
3. Einmal exportieren, um `data.json` und `attachments/` zu erstellen.
4. Warten, bis iCloud Drive den Upload abgeschlossen hat.
5. Unter iOS in Mindwtr unter **Einstellungen → Synchronisierung → Ordner auswählen** denselben iCloud-Drive-Ordner in „Dateien“ wählen.
   - Ist ein Anbieter in der iOS-Ordnerauswahl ausgegraut, eine beliebige JSON-Datei im Zielordner auswählen. Mindwtr verwendet diesen Ordner weiterhin für `data.json` und `attachments/`.

Wichtig:
- `data.json` **und** `attachments/` synchronisieren. Anhänge gehören zu den Synchronisierungsdaten.
- Nicht nur `data.json` ohne `attachments/` verschieben, da Anhangsmetadaten und Dateien sonst auseinanderdriften können.
- Wenn iCloud durch „Speicher optimieren“ Dateien ausgelagert hat, diese vor einer manuellen Synchronisierung in „Dateien“ erneut herunterladen lassen.

#### iOS-Dateilesezeichen für Google Drive, OneDrive und andere Anbieter

Unter iOS können Google Drive, OneDrive und ähnliche Anbieter über **Dateisynchronisierung** verwendet werden, wenn sie eine Datei in der Dateiauswahl bereitstellen. Ist keine Ordnerauswahl möglich, eine vorhandene JSON-Datei im Zielordner auswählen. Mindwtr speichert ein sicherheitsbezogenes Lesezeichen und verwendet es für spätere Lese- und Schreibzugriffe.

Dieser auf eine Datei begrenzte Anbietermodus synchronisiert `data.json`. Nicht jeder „Dateien“-Anbieter stellt Anhangsordner über ein solches Lesezeichen bereit. Wenn Anhänge zuverlässig synchronisiert werden müssen, natives iCloud/CloudKit, Dropbox, WebDAV oder eine selbst gehostete Cloud verwenden. Meldet iOS, dass der Lesezeichenzugriff abgelaufen ist, die Synchronisierungsdatei unter **Einstellungen → Synchronisierung** erneut auswählen.

#### Syncthing-Hinweise (empfohlene Einrichtung)

Syncthing funktioniert gut mit Mindwtr, doch die Reihenfolge bei der Ersteinrichtung ist wichtig. Die Geräte müssen einander erreichen können: am besten im selben Subnetz/LAN, für die Synchronisierung aus der Ferne andernfalls über ein Relay oder Mesh-VPN wie Nebula oder Tailscale.

**Empfohlener Ablauf:**
1. Einen Syncthing-Ordner (z. B. `Mindwtr/`) erstellen und vollständig synchronisieren.
2. Auf dem Desktop diesen Ordner unter **Einstellungen → Synchronisierung** bei ausgewähltem Backend **Datei** wählen.
3. **Sicherung exportieren**, um in diesem Ordner `data.json` und `attachments/` anzulegen.
4. Synchronisierung zum Telefon abwarten.
5. Auf dem Mobilgerät denselben Ordner unter **Einstellungen → Synchronisierung** auswählen.

**Warum erscheinen `attachments (1)` / `attachments (2)`?**
Syncthing erstellt doppelte Ordner, wenn beide Geräte denselben Ordner gleichzeitig erstellen oder ändern. Das passiert häufig, wenn Mindwtr auf beiden Geräten geöffnet wird, bevor die Erstsynchronisierung abgeschlossen ist.

**So werden Duplikate behoben:**
1. Den „echten“ Ordner `attachments/` bestimmen, gewöhnlich den mit mehr Dateien.
2. Dateien aus `attachments (1)`/`attachments (2)` nach `attachments/` verschieben.
3. Die doppelten Ordner löschen und Syncthing die Änderungen abgleichen lassen.

**Wichtig:** Nicht direkt `~/.local/share/mindwtr` synchronisieren. Der Speicher von Mobilgeräten ist abgeschottet. Stattdessen einen eigenen Dateisynchronisierungsordner mit `data.json` verwenden.
Wurde das App-Datenverzeichnis bereits synchronisiert, zu einem eigenen Synchronisierungsordner wechseln und ihn in den Einstellungen erneut auswählen.

#### Google Drive unter Android und Dropbox-Dateifallback

Google Drive bietet **kein** WebDAV. Für die Dateisynchronisierung mit Google Drive unter Android ist eine Brücken-App erforderlich, die einen lokalen Ordner synchron hält, damit Mindwtr `data.json` direkt lesen und schreiben kann.

Dropbox-Benutzer unter Android können in unterstützten Builds die native Dropbox-Synchronisierung verwenden. Wer Dateisynchronisierung bevorzugt, kann für Dropbox denselben Ansatz mit einer Brücken-App nutzen.

Beispiele:

- **Dropsync** (Dropbox)
- **Autosync** (Google Drive)
- **FolderSync** (allgemein)

Wählen Sie diesen lokalen Ordner unter **Einstellungen → Synchronisierung**.

#### OneDrive unter Android

Die offizielle OneDrive-App für Android hält keinen lokalen Ordner fortlaufend in beide Richtungen synchron. Für eine zuverlässige Nutzung von OneDrive mit Mindwtr unter Android eine „Brücken“-App installieren:

- **OneSync (Autosync for OneDrive)**
- **FolderSync**

Dann:
1. Auf dem Desktop einen OneDrive-Ordner für Mindwtr erstellen.
2. Mit der Brücken-App in einen lokalen Android-Ordner synchronisieren.
3. Diesen lokalen Ordner in Mindwtr unter **Einstellungen → Synchronisierung** wählen (`data.json` wird darin verwendet).

#### Flatpak (Linux)

Die Flatpak-Version läuft in einer Sandbox und fordert selbst keinen Dateisystemzugriff an. Wenn Sie einen Sync-Ordner auswählen, gewährt das Dateiportal der Desktop-Umgebung Zugriff nur auf diesen Ordner, und Mindwtr zeigt den Pfad möglicherweise als etwas wie `/run/user/1000/doc/abcd/Mindwtr` an.

- Dieser Pfad ist die Zuordnung des Portals zu dem von Ihnen gewählten Ordner, kein separates Mindwtr-Datenverzeichnis.
- Richten Sie Syncthing und andere Sync-Werkzeuge auf den ursprünglich gewählten Ordner. Sie können den Portalpfad nicht sehen, den es nur innerhalb der Sandbox von Mindwtr gibt.

Prüfen Sie, ob `data.json` in dem von Ihnen gewählten Ordner erscheint. Falls nicht, funktioniert die Portalfreigabe auf Ihrem System nicht, und Sie können Mindwtr als Ausweichlösung direkten Zugriff auf einen Ordner geben:

```bash
flatpak override --user --filesystem="$HOME/Mindwtr" tech.dongdongbh.mindwtr
```

Starten Sie Mindwtr danach neu. Das ist ein Behelf zur Fehlersuche und nicht die normale Einrichtung — vorgesehen ist das Portal, melden Sie es also bitte, wenn Sie das brauchen.

### 3. WebDAV-Synchronisierung

Direkte Synchronisierung mit einem WebDAV-Server:

- Nextcloud
- ownCloud
- Fastmail
- Jeder WebDAV-kompatible Server

Mindwtr erstellt fehlende übergeordnete Ordner vor dem ersten `PUT` automatisch. Dadurch kann ein neuer leerer Ordner angegeben werden, ohne jede Ebene vorher manuell anzulegen.

Öffentliche WebDAV-URLs verwenden HTTPS. Reines HTTP ist automatisch für erkannte lokale/private Ziele erlaubt: `localhost`, `127.0.0.1`, `10.x.x.x`, `172.16.x.x` bis `172.31.x.x`, `192.168.x.x`, private/Loopback-IPv6-Adressen, `*.local`, `*.home.arpa`. Verwenden Sie für eigenes DNS, VPN-Namen, Tailscale, ZeroTier und alle nicht als privat erkannten Namen HTTPS, oder aktivieren Sie **Unsichere Verbindungen (HTTP) erlauben** in den Sync-Einstellungen. Die Daten werden dann unverschlüsselt übertragen; verwenden Sie die Option daher nur in einem Netzwerk, dem Sie vertrauen. Unter iOS kann der Schalter Apples eigene Regel nicht aufheben: iOS blockiert reines HTTP zu einem vollständigen Domainnamen, etwa einem Tailscale-Namen `*.ts.net`, auch wenn der Schalter an ist. Verwenden Sie für solche Namen auf iPhone und iPad HTTPS; mit Tailscale gibt `tailscale serve` dem Server eine HTTPS-Adresse.

### 4. Mindwtr Cloud (selbst gehostet)

Für fortgeschrittene Benutzer enthält Mindwtr einen einfachen Synchronisierungsserver (`apps/cloud`), der selbst gehostet werden kann.

- **Protokoll**: einfache REST API (GET/PUT)
- **Authentifizierung**: Bearer-Token, das einer bestimmten Datendatei auf dem Server zugeordnet ist
- **Bereitstellung**: Node.js/Bun
- **Docker**: [Docker-Bereitstellung](/de/power-users/docker-deployment)
- **Betrieb**: [Cloud-Bereitstellung](/de/data-sync/cloud-deployment)

Wichtiger Hinweis für Clients:

- **Für öffentliche Mindwtr-Cloud-URLs ist HTTPS erforderlich.** Reines HTTP ist automatisch für lokale/private Ziele wie `localhost`, `127.0.0.1`, `10.x.x.x`, `172.16.x.x` bis `172.31.x.x`, `192.168.x.x`, private/Loopback-IPv6-Adressen, `*.local` und `*.home.arpa` zulässig.
- Wenn Sie Cloud außerhalb eines vertrauenswürdigen LAN bereitstellen, setzen Sie den Server hinter HTTPS mit einem Reverse-Proxy wie `caddy`, `nginx` oder `traefik`.
- Verwenden Sie HTTPS für eigenes DNS, VPN-Hostnamen, Tailscale, ZeroTier und alle Namen, die nicht als lokal/privat erkannt werden, oder aktivieren Sie **Unsichere Verbindungen (HTTP) erlauben** in den Sync-Einstellungen, um diesen Hostnamen über unverschlüsseltes HTTP zu akzeptieren. Die Daten werden dann unverschlüsselt übertragen; nutzen Sie die Option daher nur in einem Netzwerk, dem Sie vertrauen. Unter iOS kann der Schalter Apples eigene Regel nicht aufheben: iOS blockiert reines HTTP zu einem vollständigen Domainnamen, etwa einem Tailscale-Namen `*.ts.net`, auch wenn der Schalter an ist. Verwenden Sie für solche Namen auf iPhone und iPad HTTPS; mit Tailscale gibt `tailscale serve` dem Server eine HTTPS-Adresse.

### 5. Dropbox-OAuth-Synchronisierung

Mindwtr unterstützt in unterstützten Desktop- und Mobil-Builds auch die direkte Dropbox-Synchronisierung.

- **Umfang**: Dropbox-App-Ordner (`/Apps/Mindwtr/`)
- **Daten**: `data.json` und `attachments/*`
- **Authentifizierung**: OAuth 2.0 + PKCE
- **Einrichtung**: **Dropbox** unter **Einstellungen → Synchronisierung** auswählen, Konto verbinden und dann **Verbindung testen** ausführen
- **Anleitung**: [Dropbox-Synchronisierung](/de/data-sync/dropbox)

---

## Funktionsweise

### Automatische Synchronisierung

Mindwtr synchronisiert in folgenden Situationen automatisch:

- **Beim Start**: kurz nach dem Start der App.
- **Bei Datenänderungen**: kurz nach Änderungen an Aufgaben oder Projekten; eine kurze Entprellung fasst schnelle Bearbeitungen zusammen.
- **Bei App-Fokus**: wenn die Desktop-App wieder den Fokus erhält, auf höchstens einmal alle 30 Sekunden begrenzt. Dies geschieht auch ohne lokale Änderungen, damit entfernte Änderungen zeitnah abgerufen werden.
- **Bei Fokusverlust/Hintergrund**: wenn von der Desktop-App weg gewechselt wird, jedoch nur bei ausstehenden lokalen Änderungen, die übertragen werden müssen.
- **Periodischer Desktop-Heartbeat**: alle 15 Minuten, solange Mindwtr läuft.

Automatische Wiederholungsversuche nach Backend-Fehlern beginnen nach etwa einer Minute und verlängern sich bei wiederholten Fehlern auf bis zu zehn Minuten. Vom Anbieter vorgegebene Wartezeiten können davon abweichen. Die manuelle Synchronisierung bleibt verfügbar.

### Synchronisierung auf Mobilgeräten und Akkuverbrauch

Unter Android und iOS gelten die oben genannten Auslöser mit zwei Unterschieden. Mindwtr synchronisiert beim Verlassen der App und erneut bei der Rückkehr, sofern die letzte Synchronisierung länger als 30 Sekunden zurückliegt. Für WebDAV, die selbst gehostete Cloud, Dropbox und iCloud wird zusätzlich ein geplanter Hintergrundauftrag registriert, mit einem Mindestintervall von 15 Minuten, auch bei geschlossener App; das Betriebssystem entscheidet, wann er tatsächlich ausgeführt werden kann; die Dateisynchronisierung registriert diesen Auftrag nie und synchronisiert nur, solange die App geöffnet ist. Nach jedem automatischen Durchlauf wartet die App mindestens das Neunfache der Dauer dieses Durchlaufs, bevor der nächste beginnt (mindestens 5 Sekunden, höchstens 5 Minuten). Ein großer Datenbestand wird dadurch seltener statt fortlaufend synchronisiert.

Der Aufwand eines Durchlaufs wächst mit dem Umfang Ihrer Daten und mit der Menge der Änderungen. Die Sync-Verschlüsselung fällt für den Akku nicht ins Gewicht: Das Ver- und Entschlüsseln des Dokuments dauert wenige Millisekunden pro Durchlauf, und die absichtlich langsame Schlüsselableitung läuft nur, wenn Sie die Passphrase festlegen, ändern oder eingeben.

Wenn die Synchronisierung weiterhin mehr Akku verbraucht als gewünscht:

- **Hintergrundnutzung einschränken** für Mindwtr in den Android-Akkueinstellungen. Das stoppt nur den geplanten Auftrag; die Synchronisierung bei geöffneter App bleibt unberührt. Für Ihre Daten ist das unbedenklich: Jeder Durchlauf ist ein vollständiges Lesen, Zusammenführen und Schreiben, und ein vom System unterbrochener Durchlauf beginnt beim nächsten Öffnen der App einfach von vorn.
- **Dateisynchronisierung verwenden** zusammen mit einer Synchronisierungs-App Ihrer Wahl, wenn Mindwtr selbst nicht im Hintergrund synchronisieren muss.

Die Hintergrundplanung wird automatisch verwaltet und die Intervallauswahl entfernt. Beim nächsten Öffnen der App wechseln alle zuvor gespeicherten Intervalle, einschließlich Aus, zur gleichen automatischen Planung. Wird die Synchronisierung vollständig ausgeschaltet, bleiben auch Hintergrundaufträge deaktiviert. Das Betriebssystem kann Ausführungen verzögern oder überspringen; manuelle Synchronisierung und Synchronisierung bei geöffneter App bleiben verfügbar.

### Synchronisierte Einstellungen

Mindwtr kann ausgewählte Einstellungen zwischen Geräten synchronisieren. Die Konfiguration erfolgt unter **Einstellungen → Synchronisierung → Synchronisierte Einstellungen**.

- **Darstellung** (Design)
- **Sprache und Datumsformat**
- **GTD-Einstellungen** (Standardplanungszeit, Fokuslimit, Editor-Layout)
- **Externe Kalender-URLs** (ICS-Abonnements)
- **KI-Einstellungen** (Modelle und Anbieter)
- **Gespeicherte Filter** (Fokus-Filtervorgaben)

> API-Schlüssel, eigene KI-Endpunkt-URLs (auch die für Sprache zu Text), zusätzliche Anfrageparameter und lokale Modellpfade werden nie synchronisiert. Einen eigenen Endpunkt tragen Sie auf jedem Gerät einmal ein.
> Konflikte werden gruppenweise gelöst. Gleichzeitige Änderungen verschiedener Felder derselben Gruppe können durch die neuere Gruppenänderung überschrieben werden.

### Zusammenführungsstrategie

Mindwtr verwendet revisionsbewusstes **Last-Write-Wins (LWW)** je Eintrag:
- Jede Aufgabe, jedes Projekt, jeder Abschnitt und jeder Bereich trägt einen `updatedAt`-Zeitstempel.
- Wenn vorhanden, werden Revisionsmetadaten (`rev` und `revBy`) verwendet, bevor auf reine Zeitstempel zurückgegriffen wird.
- Weich gelöschte Einträge (Löschmarkierungen) bleiben erhalten, damit Löschungen korrekt zwischen Geräten weitergegeben werden.

Konflikte zwischen Löschung und aktivem Eintrag verwenden den **Zeitpunkt des letzten Vorgangs**, nicht nur den unveränderten Wert von `updatedAt`:
- Bei gelöschten Einträgen vergleicht Mindwtr `deletedAt` mit der letzten Aktualisierung des aktiven Eintrags.
- Liegen Löschung und aktive Bearbeitung mehr als 30 Sekunden auseinander, gewinnt der neuere Vorgang.
- Innerhalb dieses 30-sekündigen Unklarheitsfensters gewinnt eine höhere Revisionsnummer weiterhin, sofern sie verfügbar ist. Andernfalls bewahrt Mindwtr den aktiven Eintrag, statt die Löschmarkierung vorschnell gewinnen zu lassen.
- Praktische Folge: Wird eine Aufgabe auf einem Gerät innerhalb von etwa 30 Sekunden nach ihrer Bearbeitung auf einem anderen Gerät gelöscht, kann die bearbeitete aktive Aufgabe nach der Synchronisierung erneut erscheinen. Wenn sie wirklich entfernt werden soll, nach Abschluss der Gerätesynchronisierung erneut löschen.

Zeitstempel, die aufgrund einer abweichenden Uhr mehr als 5 Minuten vor der Zusammenführungsuhr in der Zukunft liegen, werden bei den Sicherheitsprüfungen der Zusammenführung begrenzt, damit eine falsche Geräteuhr nicht dauerhaft dominiert. Werden beide Seiten auf diese Weise in die Zukunft begrenzt, bewahrt Mindwtr dennoch ihre relative Reihenfolge, statt sie fälschlich als Gleichstand zu behandeln.

Ausführliche Entscheidungsregeln, Wiederholungsverhalten und Konfliktbeispiele enthält der [Synchronisierungsalgorithmus](/de/data-sync/sync-algorithm). Diese Seite beschränkt sich auf den Speicher- und Betriebsüberblick.

### Konfliktsichtbarkeit und Uhrabweichung

Nach jeder Synchronisierung speichert Mindwtr Synchronisierungsstatistiken in den Einstellungen:

- **Konflikte**: Gesamtzahl der Konflikte und eine kleine Auswahl betroffener IDs
- **Uhrabweichung**: größte beobachtete Zeitstempelabweichung zwischen Geräten
- **Zeitstempelkorrekturen**: Bei `updatedAt < createdAt` werden Zeitstempel während der Zusammenführung korrigiert.

Diese Angaben sind auf Desktop und Mobilgeräten unter **Einstellungen → Synchronisierung** sichtbar. Große Abweichungswerte deuten gewöhnlich auf nicht übereinstimmende Geräteuhren hin.
Auf Mobilgeräten sind die Einträge im Synchronisierungsverlauf standardmäßig eingeklappt und lassen sich durch Antippen erweitern.

### Anhangssynchronisierung und -bereinigung

- Anhänge werden **nach** den Metadaten zusammengeführt.
- Fehlende Anhänge bleiben bis zum Download als Platzhalter.
- Mindwtr bereinigt verwaiste lokale Anhangskopien und Metadaten. Auf dem Desktop kann die Bereinigung auch unter **Einstellungen → Daten** gestartet werden.
- WebDAV und andere Backends mit versionierter Löschung können auch das entfernte Objekt löschen. Diese Bereinigung verwendet die Verweise, die dem aktuellen Gerät bekannt sind, und keinen globalen Referenzzähler. Lassen Sie die Geräte vor dem Löschen gemeinsam verwendeter Anhänge synchronisieren. Hängen Sie die Datei erneut an, falls die Bereinigung eine entfernte Kopie löscht, die ein anderes Gerät noch benötigt.
- Die Datei-Synchronisierung entfernt verwaiste Metadaten und lokale Verwaltungsdaten, behält aber unveränderliche Anhangsgenerationen im gemeinsamen Ordner. Ein verzögertes Gerät kann noch auf eine dieser Dateien verweisen, daher kann Mindwtr eine automatische Löschung nicht als sicher nachweisen. Der Ordner kann mit der Zeit wachsen.

Um Speicherplatz der Datei-Synchronisierung freizugeben, erstellen Sie zuerst eine Dateisystemkopie des gesamten gemeinsam genutzten Synchronisierungsordners einschließlich `data.json` und `attachments/`. Bewahren Sie diese Kopie außerhalb des Synchronisierungsdienstes auf und lassen Sie alle Geräte die Synchronisierung abschließen. Entfernen Sie nur Anhangsgenerationen, von denen Sie geprüft haben, dass kein Gerät sie mehr benötigt. Das Löschen des Mindwtr-Datendokuments, der Sperrdateien oder einer nicht eindeutig zugeordneten Generation kann zu Datenverlust führen.

---

## Desktop-Einrichtung

### Datei

1. **Einstellungen → Synchronisierung**
2. **Backend = Datei**
3. **Durchsuchen …**, Ordner wählen
4. **Speichern**

Mindwtr synchronisiert anschließend automatisch beim Start und bei Datenänderungen.

### WebDAV

1. **Einstellungen → Synchronisierung**
2. **Backend = WebDAV**
3. Angaben:
   - **URL**: Ordner-URL; Mindwtr legt `data.json` darin ab, z. B. `https://nextcloud.example.com/remote.php/dav/files/user/Mindwtr`
   - **Benutzername**
   - **Passwort**
4. **WebDAV speichern**

Existiert der Pfad des Zielordners noch nicht, versucht Mindwtr, die fehlenden übergeordneten Verzeichnisse vor dem Upload von `data.json` automatisch anzulegen.

Mindwtr prüft die Schreibsicherheit des Servers, bevor die Synchronisierung beginnt. Der Server muss für `data.json` ein starkes ETag zurückgeben und die Bedingungen `If-None-Match` und `If-Match` beim Erstellen, Ersetzen und Löschen einhalten. Gespeicherte WebDAV-Einrichtungen ohne gespeicherten Sicherheitsnachweis durchlaufen dieselbe Prüfung vor der Synchronisierung. Schlägt die Prüfung fehl, stoppt Mindwtr die Synchronisierung und meldet den Server als inkompatibel. Verwenden Sie einen Server oder eine Konfiguration, die diese Bedingungen unterstützt, bevor Sie es erneut versuchen.

> **Linux-Hinweis:** Ohne Secret-Service-Schlüsselbund (`org.freedesktop.secrets`) verwendet Mindwtr lokale Geheimnisspeicherung in `~/.config/mindwtr/secrets.toml`.

> **Flatpak (v1.3.3, in Vorbereitung):** Zugangsdaten werden über das Secret-Portal in einem verschlüsselten lokalen Speicher abgelegt. Direkter Zugriff auf den Schlüsselbund des Hosts ist nicht erforderlich. Vorhandene Klartextkopien werden erst nach einem überprüften verschlüsselten Schreibvorgang entfernt. Wenn Sie den Schlüsselbundzugriff zuvor über Flatseal aktiviert und Zugangsdaten nur dort gespeichert haben, verbinden Sie Dropbox einmal neu oder geben Sie die betroffenen Passwörter erneut ein. Die alten Einträge werden nicht gelöscht. Ist das Portal nicht verfügbar oder wird der Zugriff abgelehnt, nutzt Mindwtr weiterhin den lokalen Klartextspeicher und zeigt eine Warnung. Diese Änderung ist in v1.3.2 noch nicht enthalten.

> **Snap (ab v1.3.10):** Mindwtr nutzt das Secret-Portal der Desktop-Umgebung, um lokal gespeicherte Zugangsdaten zu verschlüsseln. Ist das Portal nicht verfügbar oder wird der Zugriff verweigert, zeigt Mindwtr beim Speichern von Zugangsdaten im Klartext eine Warnung an.

> **Tipp:** Nextcloud-URL:
> `https://your-server.com/remote.php/dav/files/USERNAME/path/to/folder`
>
> Explizite Ports werden unterstützt, z. B. `https://example.com:5000/mindwtr`.

## Mobile Einrichtung

Wegen Android-/iOS-Speicherbeschränkungen muss für die mobile Synchronisierung manuell ein Synchronisierungsordner ausgewählt werden.

Manche Cloud-Anbieter bieten unter iOS in „Dateien“ keine Ordnerauswahl an. In diesem Fall eine beliebige JSON-Datei im Zielordner auswählen; Mindwtr ermittelt und verwendet den Ordnerpfad für die Synchronisierung.

Wähle unter Android für die Dateisynchronisierung einen lokalen Ordner auf dem Gerät. Für Google Drive muss eine separate Ordner-Sync-App den Cloud-Ordner mit diesem lokalen Ordner spiegeln. Wähle anschließend in Mindwtr den lokalen Ordner aus, nicht direkt den Google-Drive-Cloudspeicher. Siehe oben **Google Drive unter Android und Dropbox-Dateifallback**. Dropbox oder WebDAV sind direkte Alternativen.

### 1. Daten zuerst exportieren

1. **Einstellungen → Daten**
2. **Sicherung exportieren**
3. Die Datei im Synchronisierungsordner speichern. Unter Android denselben lokalen Ordner auf dem Gerät verwenden, der anschließend in Mindwtr ausgewählt wird

### 2. Ordner auswählen

1. **Einstellungen → Synchronisierung**
2. **Ordner auswählen**
3. Zum Ordner navigieren
4. Ordner mit (oder künftig mit) `data.json` wählen

### 3. Automatisch synchronisieren

Mobilgeräte synchronisieren jetzt automatisch:

- beim Wechsel in den Hintergrund
- nach Datenänderungen mit backendabhängiger Entprellung (Remote: 2 Sekunden bei der ersten und 5 Sekunden bei fortlaufenden Änderungen; Datei: 8 bzw. 15 Sekunden) und einer an die letzte Synchronisierungsdauer angepassten Taktung
- bei Rückkehr, wenn bei Remote-Backends mehr als 30 Sekunden oder bei Dateisynchronisierung mehr als 45 Sekunden vergangen sind

Unter „Einstellungen“ kann **Synchronisieren** außerdem jederzeit manuell angetippt werden.

---

## SQLite-JSON-Brücke

SQLite ist der primäre lokale Speicher. `data.json` ist die Synchronisierungs-/Sicherungsmomentaufnahme, keine zweite gleichwertige Datenquelle.

- **Kaltstart/normales Lesen**: aus SQLite-gestütztem Speicher
- **Ausgehend**: ausstehende lokale Speicherungen abschließen, dann Momentaufnahme nach `data.json`/entfernt exportieren
- **Eingehend**: JSON validieren, normalisieren, zusammenführen und in SQLite speichern
- **Lokale Diagnose**: Felder wie `lastSyncStats`, `lastSyncHistory` und Metadaten zur Wiederherstellung ausstehender entfernter Schreibvorgänge bleiben lokal und werden aus entfernten Nutzlasten entfernt

Desktop und Mobilgeräte sperren die Bearbeitung während der Synchronisierung **nicht**. Ändern sich lokale Daten während eines Synchronisierungsschreibvorgangs, bricht die App stattdessen diesen Lauf ab und reiht einen neuen ein, damit die neuere lokale Momentaufnahme nicht überschrieben wird.

Vollständiger Vertrag: [ADR 0009](https://github.com/dongdongbh/Mindwtr/blob/main/docs/adr/0009-sqlite-json-sync-bridge.md).

---

## Synchronisierungsablauf

### Zwei Geräte

**Ersteinrichtung:**
1. Desktop-Ordner einrichten
2. Sicherung dorthin exportieren
3. Mobilgerät: Ordner auswählen

**Täglich:**
1. Auf Gerät A ändern
2. Replikation des Dienstes abwarten
3. Auf Gerät B unter Einstellungen → Synchronisierung auslösen

### Mehrere Geräte

Das gleiche Verfahren gilt. Gleichzeitige Bearbeitung auf mehreren Geräten vermeiden, um Konflikte zu verhindern.

---

## Fehlerbehebungscheckliste

- **Prüfen, ob `data.json` existiert** und im Synchronisierungsordner aktualisiert wird.
- **Meldung bei der Einrichtung lesen.** Wenn Sie WebDAV, selbst gehostete Cloud, Dropbox oder Dateisynchronisierung einrichten und der Speicherort noch keine Daten enthält, meldet Mindwtr „Hier wurden keine Mindwtr-Daten gefunden“. Auf Ihrem ersten Gerät ist das normal. Prüfen Sie auf einem zweiten Gerät, ob Adresse, Ordner oder Konto dieselben sind wie auf dem ersten. Die Meldung hält die Einrichtung nicht auf.
- **Syncthing vollständig synchronisieren lassen**, bevor Mindwtr auf dem zweiten Gerät geöffnet wird.
- Für einen sofortigen Abruf oder Upload unter „Einstellungen“ manuell **Synchronisieren** verwenden.
- Nach **doppelten Anhangsordnern** (`attachments (1)` usw.) suchen und sie zusammenführen.
- **Korrekte Geräteuhren sicherstellen**, da große Abweichungen Konflikte verursachen.
- **Ordnerberechtigungen prüfen**, da Android SAF den Schreibzugriff auf manche Ordner blockieren kann.

---

## Sicherung und Export

### Daten exportieren

**Desktop:**
- **Einstellungen → Daten → Sicherung exportieren** verwenden
- Synchronisierungs-Backends halten `data.json` bei aktivierter Synchronisierung ebenfalls automatisch aktuell

**Mobilgeräte:**
1. **Einstellungen → Daten** öffnen
2. Auf **Sicherung exportieren** tippen
3. Am gewünschten Ort speichern

Für einen lesbaren oder übertragbaren Aufgabenexport öffnen Sie unter **Einstellungen → Daten** den Abschnitt **Sicherung** und wählen:

- **CSV exportieren** für eine tabellenfreundliche Aufgabendatei, die Mindwtr erneut importieren kann, ohne vorhandene Aufgaben-IDs zu duplizieren.
- **Als TaskNotes exportieren** für ein ZIP mit einer Markdown-Datei pro Aufgabe und YAML-Frontmatter, passend für das Obsidian-TaskNotes-Plugin und den Obsidian-Import von Mindwtr.

Exporte, Wiederherstellungen und Importe erstellen, sofern unterstützt, eine Wiederherstellungsmomentaufnahme. Nach einem Import, einer Wiederherstellung oder einer Zusammenführung können Sie die Aktion direkt in der Ergebnismeldung **rückgängig machen**.

### Aus Sicherung wiederherstellen

Mindwtr kann lokale Daten auf Desktop und Mobilgeräten direkt aus einer JSON-Sicherungsdatei wiederherstellen.

Ablauf:
1. **Einstellungen → Daten**
2. **Sicherung wiederherstellen**
3. Eine Mindwtr-Sicherungsdatei im JSON-Format wählen
4. Zusammenfassung prüfen und bestätigen

Vor der Wiederherstellung validiert Mindwtr die Datei und erstellt eine Wiederherstellungsmomentaufnahme, sofern die Plattform dies unterstützt. Die Wiederherstellung ersetzt lokale Daten vollständig und führt sie nicht zusammen.

- **Desktop**: Vor der Wiederherstellung wird eine Wiederherstellungsmomentaufnahme im Momentaufnahmenordner der App-Daten erstellt.
- **Mobilgeräte**: Vor der Wiederherstellung wird eine lokale Wiederherstellungsmomentaufnahme im App-Speicher erstellt.
- **Ungültige Datei**: Die Wiederherstellung wird blockiert und die aktuellen Daten bleiben unverändert.

Den ausführlichen Ablauf beschreibt [Sicherung und Wiederherstellung](/de/data-sync/backup-restore).

## Importe und Migrationen

Diese Anleitungen helfen beim Übertragen von Aufgabendaten aus einer anderen App nach Mindwtr. Importe fügen Daten zu Mindwtr hinzu, richten aber keine Synchronisierung ein.

### Mindwtr-CSV-/ZIP-Import

Unter **Einstellungen → Daten → Daten importieren → Mindwtr-CSV importieren** können Sie eine dokumentierte Aufgabentabelle oder ein ZIP mit CSV-Dateien importieren. Das Format umfasst Status, Projekte, Abschnitte, Bereiche, Kontexte, Tags, Personen, Priorität, Energie, Start-/Fälligkeits-/Prüfdaten, Abschluss, Checklisten, Wiederholungsregeln und manuelle Reihenfolge. Beim erneuten Import eines Mindwtr-Exports werden bereits vorhandene Aufgaben-IDs übersprungen statt dupliziert oder überschrieben.

### TickTick-CSV-/ZIP-Import

Mindwtr kann TickTick-Sicherungen unter **Einstellungen → Daten → Aus TickTick importieren** importieren.

- CSV oder ZIP mit CSV
- TickTick-Ordner → Bereiche
- TickTick-Listen → Projekte
- Unterstützte Status, Daten, Prioritäten, Tags, Notizen, Wiederholungen bleiben erhalten
- Checklisten/Unteraufgaben → Checklistenpunkte

Einzelheiten und unterstützte Zuordnungen beschreibt der [TickTick-Import](/de/import/ticktick).

### Todoist-CSV-/ZIP-Import

Mindwtr kann Todoist-Exporte unter **Einstellungen → Daten → Aus Todoist importieren** importieren.

- einzelne CSV oder ZIP mit mehreren Projekt-CSVs
- Todoist-Projekte → Projekte
- Todoist-Abschnitte → Abschnitte
- Unteraufgaben → Checklistenpunkte
- jede importierte aktive Aufgabe wird im erzeugten Projekt zu einer **Nächsten Aktion**

Wiederkehrende Todoist-Pläne werden nicht automatisch neu erstellt. Mindwtr importiert die Aufgabe einmal und behält den ursprünglichen Wiederholungstext in der Beschreibung.

Einzelheiten und unterstützte Zuordnungen beschreibt der [Todoist-Import](/de/import/todoist).

### DGT-GTD-JSON-/ZIP-Import

Mindwtr kann DGT-GTD-Exporte unter **Einstellungen → Daten → Aus DGT GTD importieren** importieren.

- JSON oder ZIP mit JSON
- DGT-Ordner → Bereiche
- DGT-Projekte → Projekte
- Checklisten → Checklistenaufgaben
- Kontexte/Tags bleiben erhalten
- unterstützte Wiederholungen bleiben; bei nicht unterstützten Mustern weist Mindwtr darauf hin, dass sie einmalig mit Originaltext importiert werden

Eigenständige DGT-Aufgaben bleiben in Mindwtr, ohne in neue Projekte gezwungen zu werden, und können anschließend bei Bedarf organisiert werden.

Einzelheiten und unterstützte Zuordnungen beschreibt der [DGT-GTD-Import](/de/import/dgt-gtd).

### OmniFocus-CSV-/JSON-/ZIP-Import

Mindwtr kann OmniFocus-Exporte unter **Einstellungen → Daten → Aus OmniFocus importieren** importieren.

- OmniFocus-**CSV**-Exporte, einschließlich CSV-Dateien in UTF-8 und UTF-16
- **JSON**-Exporte aus Omni Automation/Kurzbefehlen und **ZIP**-Archive
- Ordner → Bereiche, wenn Metadaten vorhanden
- Projekte/Projektverweise → Projekte
- eigenständige Aktionen bleiben außerhalb von Projekten
- unterstützte Notizen, Tags, Zurückstellungs-/Fälligkeitsdaten, Abschluss und JSON-Wiederholungen bleiben erhalten
- einfache Verschachtelung → Checkliste; tiefere Hierarchie abgeflacht mit Originalpfad

Wenn die genaue Übernahme von Wiederholungen oder Hierarchien wichtig ist, den JSON-/ZIP-Weg über Omni Automation statt CSV verwenden. Geplante Daten und Dauertext bleiben in der importierten Beschreibung erhalten, wenn Mindwtr dafür kein direktes Feld besitzt.

Einzelheiten und unterstützte Zuordnungen beschreibt der [OmniFocus-Import](/de/import/omnifocus).

<a id="apple-reminders-import-ios"></a>

### CSV-Import aus Microsoft To Do

Importieren Sie in Mindwtr Desktop eine Aufgaben-CSV aus dem klassischen Outlook für Windows. Der Leitfaden beschreibt die Export-Schritte und die unterstützten Felder. [Aus Microsoft To Do importieren](/de/import/microsoft-to-do)

### Import aus Apple Erinnerungen (iOS)

Auf iPhone und iPad kann Mindwtr unerledigte Apple-Erinnerungen importieren. Ab v1.4.0 öffnen Sie **Einstellungen → Synchronisierung → Apple Erinnerungen**. In älteren Versionen öffnen Sie **Einstellungen → Daten → Aus Apple Erinnerungen importieren**.

- Die Apple-Erinnerungsliste auswählen, die als Erfassungsquelle dienen soll.
- Neue unerledigte Erinnerungen zum Mindwtr-**Eingang** hinzufügen.
- Titel und Notizen der Erinnerung als Aufgabentitel und -beschreibung übernehmen.
- Erledigte, titellose und bereits importierte Erinnerungen überspringen.
- Importierte Erinnerungen optional aus Apple Erinnerungen löschen, nachdem Mindwtr sie zum Eingang hinzugefügt hat.
- **Automatisch importieren**: Sobald eine Liste gewählt ist, führt dieser Schalter denselben Import bei jedem Öffnen von Mindwtr oder bei jeder Rückkehr in den Vordergrund aus, sodass unterwegs erfasste Erinnerungen ohne manuelles Tippen im Eingang landen. iOS erlaubt Apps keinen Zugriff auf Erinnerungen im Hintergrund, daher findet die Prüfung nur bei geöffneter App statt. Wurde etwas importiert, erscheint ein kurzer Hinweis.

Der Import aus Apple Erinnerungen ist ein einseitiger Importweg und kein Synchronisierungs-Backend.

### Sicherungsstrategie

- regelmäßige Exporte in den Synchronisierungsordner
- lokalen Konfigurationsordner sichern
- Synchronisierungsdatei dient als Sicherung
- automatische Wiederherstellungsmomentaufnahmen vor Wiederherstellung/Import

---

## Fehlerbehebung

### Synchronisierung funktioniert nicht

1. **Pfad des Synchronisierungsordners prüfen**
   - Sicherstellen, dass der Pfad vorhanden und erreichbar ist
   - Berechtigungen prüfen

2. **Synchronisierungsdienst prüfen**
   - Läuft Dropbox/Google Drive?
   - Ist die Datei geräteübergreifend synchronisiert?

3. **Temporäre Dateifehler**
   - Wenn ein Synchronisierungsdienst gerade schreibt (z. B. Syncthing), kann die JSON-Datei vorübergehend ungültig sein.
   - Einen Moment warten und erneut synchronisieren.

4. **Manuell synchronisieren**
   - Auf dem Desktop auf **Jetzt synchronisieren**, auf Mobilgeräten auf **Synchronisieren** klicken
   - Auf Fehlermeldungen achten

### Datenkonflikte

Wenn unerwartete Daten erscheinen:
1. Aktuelle Daten sichern.
2. Neueste Datei im Ordner prüfen.
3. Bei Bedarf manuell zusammenführen.

### Mobile Synchronisierungsdatei fehlt

1. Datei im Cloud-Ordner prüfen.
2. Unter Einstellungen → Synchronisierung erneut auswählen.
3. Berechtigungen prüfen.

### Synchronisierung zurücksetzen

Verwenden Sie diese Schritte, wenn sich ein beschädigter Synchronisierungsordner nicht anders reparieren lässt. Sie gelten für einen Ordner ohne Sync-Verschlüsselung. Jedes Gerät hat seine eigene vollständige Bibliothek, Sie müssen also nichts importieren.

1. Wenn die Synchronisierung noch funktioniert, synchronisieren Sie jedes Gerät einmal.
2. Wählen Sie auf jedem Gerät **Sicherung exportieren** und bewahren Sie die Datei außerhalb des Synchronisierungsordners auf.
3. Schließen Sie Mindwtr auf allen Geräten.
4. Verschieben Sie `data.json` und `data.json.bak` aus dem Synchronisierungsordner an einen sicheren Ort. Lassen Sie den Ordner `attachments`, wo er ist, denn eine Sicherung enthält die angehängten Dateien nicht.
5. Öffnen Sie Mindwtr auf dem Gerät mit den vollständigsten Daten und synchronisieren Sie. Wenn das fertig ist, tun Sie dasselbe nacheinander auf den anderen Geräten. Jedes Gerät ergänzt, was nur dort vorhanden ist.

Verwenden Sie dafür nicht **Sicherung wiederherstellen**. Das ersetzt die Daten auf diesem Gerät, und die nächste Synchronisierung kann neuere Aufgaben auf Ihren anderen Geräten löschen.

---

## Datenformat

Struktur von `data.json`:

```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "Task title",
      "status": "next",
      "contexts": ["@home"],
      "tags": ["#focused"],
      "dueDate": "2025-01-15T09:00:00Z",
      "recurrence": {
        "rule": "weekly",
        "strategy": "strict",
        "byDay": ["MO", "WE"]
      },
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z",
      "deletedAt": null
    }
  ],
  "projects": [
    {
      "id": "uuid",
      "title": "Project name",
      "status": "active",
      "color": "#3B82F6",
      "areaId": "area-uuid",
      "tagIds": ["#client", "#feature"],
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "sections": [
    {
      "id": "uuid",
      "projectId": "project-uuid",
      "title": "Section title",
      "order": 1,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "areas": [
    {
      "id": "uuid",
      "name": "Research",
      "color": "#3B82F6",
      "icon": "🔬",
      "order": 0,
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "people": [
    {
      "id": "uuid",
      "name": "Alex",
      "note": "Design lead",
      "referenceLink": "https://example.com/alex",
      "createdAt": "2025-01-01T10:00:00Z",
      "updatedAt": "2025-01-10T15:30:00Z"
    }
  ],
  "settings": {
    "theme": "dark",
    "language": "en"
  }
}
```

---

## Datenschutz

- Alle Daten werden lokal auf Ihrem Gerät gespeichert.
- Die Synchronisierung läuft über Ihren eigenen Cloud-Dienst.
- Aufgaben, Projekte, Notizen, Anhänge und Synchronisierungsinhalte werden nicht an Mindwtr-Server gesendet.
- Builds mit Heartbeat-Analyse können ein kleines App-Zustandsereignis senden; es enthält keine Aufgaben, Projekte, Notizen, Dateien, KI-Prompts oder Kontoinhalte. Es trägt eine zufällige Installationskennung und eine zufällige Profilkennung. Die Profilkennung liegt in deinen synchronisierten Daten, damit deine Geräte als ein Profil statt als mehrere Personen zählen. Siehe [Datenschutzrichtlinie](https://mindwtr.app/privacy).
- Sie kontrollieren Ihre Daten vollständig.

## Sicherheit und Verschlüsselung

### Sync-Verschlüsselung

Dateisynchronisierung, WebDAV und Dropbox lassen sich mit einer selbst gewählten Passphrase schützen. Alles, was Mindwtr an den Sync-Ort schreibt — die Datendatei, ihre Sicherungen und Wiederherstellungsmomentaufnahmen sowie die Anhänge —, wird vor dem Schreiben oder Hochladen auf Ihrem Gerät verschlüsselt, mit AES-256-GCM und einem Schlüssel, der per Argon2id aus Ihrer Passphrase abgeleitet wird. Verschlüsselte Dateien tragen die Kennung `.enc` im Namen; Anhänge behalten ihre Namen und enthalten verschlüsselte Bytes. Die Zusammenführung und das, was jedes Gerät in der App anzeigt, bleiben unverändert.

Aktiviert wird sie unter **Einstellungen → Synchronisierung → Verschlüsselung**; der Bereich erscheint, solange eines dieser drei Backends ausgewählt ist. An derselben Stelle ändern Sie die Passphrase oder schalten die Verschlüsselung wieder ab. Jeder dieser Vorgänge schreibt die aktiven Sync-Daten neu und setzt nach einer Unterbrechung dort fort, wo er aufgehört hat. Die Passphrase lässt sich auch schon vor der allerersten Synchronisierung festlegen — der Schlüssel wird auf dem Gerät gespeichert, und die erste Synchronisierung lädt dann alles bereits verschlüsselt hoch.

Lesen Sie dies, bevor Sie sie aktivieren:

- **WebDAV braucht einen Server, der bedingte Schreibvorgänge durchsetzt.** Vor dem Aktivieren prüft Mindwtr, ob der Server starke ETags liefert und ein Anlegen oder Ersetzen mit fehlgeschlagener Vorbedingung ablehnt. Server, die solche Schreibvorgänge trotzdem annehmen, können keine verschlüsselte Synchronisierung hosten; das Aktivieren wird dort abgelehnt, die unverschlüsselte Synchronisierung funktioniert weiter. Bekannt dafür, diese Prüfung nicht zu bestehen: Fastmail, Koofr, Jianguoyun, dufs. Nextcloud setzt sie durch.
- **Zuerst jedes Gerät aktualisieren.** Versionen ohne Unterstützung für Verschlüsselung können einen verschlüsselten Sync-Ort nicht lesen. Ihre lokalen Daten bleiben unversehrt und werden ganz normal zusammengeführt, sobald die Geräte aktualisiert und entsperrt sind.
- **Die Passphrase lässt sich nicht wiederherstellen.** Notieren Sie sie oder bewahren Sie sie in einem Passwortmanager auf. Geht sie verloren, sind die synchronisierten Kopien nie wieder lesbar; die bereits auf Ihren Geräten liegenden Daten bleiben lesbar.
- **Frühere Versionen beim Anbieter bleiben, wie sie sind.** Der Versionsverlauf, den Dropbox, Ihr WebDAV-Server oder Ihr Datei-Sync-Werkzeug aus der Zeit vor der Verschlüsselung aufbewahrt hat, bleibt mit dem alten Schlüssel oder als Klartext lesbar.
- **Der Anbieter sieht weiterhin die Form des Ordners**: wie viele Dateien er enthält, wie groß sie ungefähr sind und wann sie geändert wurden.

Ein Gerät ohne die Passphrase pausiert die automatische Synchronisierung und fragt einmal danach; lehnen Sie ab, bleibt die Synchronisierung pausiert, bis Sie sie eingeben. Eine falsche Passphrase führt nur zu einer erneuten Abfrage und verändert die gespeicherten Dateien nie; unlesbare Dateien werden nie repariert oder gelöscht.

**Bestehende verschlüsselte Bibliothek aktualisieren (v1.3.9).** Aktualisieren Sie zuerst Mindwtr auf allen Geräten. Wählen Sie unter **Einstellungen → Synchronisierung → Verschlüsselung** die Option **Sync-Verschlüsselung aktualisieren** auf einem Gerät mit einer vollständigen, gespeicherten lokalen Kopie und geben Sie die aktuelle Passphrase ein. Ältere Versionen können die neuen Dateien nicht lesen. Sichern Sie vorher Ihre lokale Bibliothek und Anhänge separat.

Eine unterbrochene Formataktualisierung kann fortgesetzt werden. Ältere unterbrochene Vorgänge zum Aktivieren der Verschlüsselung oder Ändern der Passphrase können jedoch eine unterstützte Wiederherstellung erfordern. Bewahren Sie alle lokalen Kopien und entfernten Dateien auf; entfernen Sie sie nicht, um die Aktualisierung zu erzwingen.

Die Aktualisierung stoppt, wenn lokale und synchronisierte Kopien voneinander abweichen, ein Anhang nicht geprüft werden kann oder der maßgebliche lokale Speicher nicht lesbar ist. Vergleichen Sie Ihre vertrauenswürdigen Kopien und klären Sie Unterschiede vor einem erneuten Versuch; löschen Sie nicht die entfernte Bibliothek, um die Prüfung zu umgehen. Unterbrochene Vorgänge lassen sich erneut versuchen. Neue Geräte ohne geprüfte lokale Kopie müssen warten, bis ein anderes Gerät die Aktualisierung abgeschlossen hat.

**Wählen Sie in 1.4.0 nicht „Mit dieser lokalen Bibliothek aktualisieren“, um eine hängende Aktualisierung zu umgehen.** Diese Option kann Anhänge aus dem Synchronisierungsort entfernen, die nur die Bibliothek eines anderen Geräts verwendet. Schließen Sie die Aktualisierung auf dem Gerät ab, das sie begonnen hat, oder auf einem anderen Gerät, oder warten Sie auf 1.4.1. Diese Version schließt eine unterbrochene Aktualisierung ab, sobald ein anderes Gerät sie beendet hat, und behält diese Anhänge.

Verschlüsselte historische Wiederherstellungsarchive und ein Inventar bleiben erhalten und benötigen zusätzlichen Speicherplatz. **Bewahren Sie die bei der Aktualisierung verwendete Passphrase auf:** spätere Passphrase-Änderungen oder das Abschalten der Verschlüsselung schreiben diese Archive nicht um. Bewahren Sie Archive und Inventar zusammen auf; sie sind keine gewöhnlichen ungenutzten Anhänge.

Nicht abgedeckt von der Sync-Verschlüsselung sind die selbst gehostete Mindwtr Cloud, iCloud/CloudKit und die lokale Datenbank der App auf dem jeweiligen Gerät.

Wer einen eigenen Server betreibt und nicht möchte, dass dieser die Aufgaben lesen kann, wählt zwischen der selbst gehosteten Mindwtr Cloud und einem WebDAV-Server mit Sync-Verschlüsselung. Die Mindwtr Cloud liest die Aufgabendaten, um zusammenzuführen, zu erfassen, den Kalender-Feed zu veröffentlichen und MCP bereitzustellen; verschlüsseltes WebDAV lässt den Server blind und verzichtet auf diese Extras.

| | Selbst gehostete Mindwtr Cloud | WebDAV mit Sync-Verschlüsselung |
| --- | :---: | :---: |
| Sync zwischen Geräten | Ja | Ja |
| Anhänge | Ja | Ja |
| Server kann Aufgaben nicht lesen | Nein | Ja |
| Erfassungs-Endpunkt | Ja | Nein |
| Kalender-Feed vom Server | Ja | Nein |
| MCP vom Server | Ja | Nein |


### Schutz gespeicherter Daten

Wo die Sync-Verschlüsselung nicht greift, kommt der Schutz ruhender Daten vom Gerät, Server oder Anbieter, der die Daten hält:

- **Auf dem Gerät**: Die Daten liegen in SQLite im privaten Speicher der App. Nutzen Sie Betriebssystem-Verschlüsselung — FileVault (macOS), BitLocker (Windows), LUKS (Linux) oder die Standard-Geräteverschlüsselung von iOS und Android — um die lokale Kopie zu schützen.
- **iCloud (CloudKit)**: Synchronisierte Datensätze sind bei der Übertragung und auf Apples Servern verschlüsselt, jedoch mit von Apple verwalteten Schlüsseln. Mindwtr nutzt die verschlüsselten CloudKit-Feld-APIs nicht, daher sind Aufgabenfelder nicht Ende-zu-Ende-verschlüsselt — auch nicht mit erweitertem Datenschutz (Advanced Data Protection).
- **Dropbox und WebDAV ohne Sync-Verschlüsselung**: Übertragungen nutzen TLS und Anbieter verschlüsseln ihren Speicher in der Regel, aber der Anbieter hält die Schlüssel und kann das Sync-Dokument technisch lesen.
- **Selbst gehostete Cloud**: Die Privatsphäre hängt vom Serverbetrieb ab. Ein VPN schützt Zugriff und Datenverkehr; die gespeicherte Kopie schützt erst die Verschlüsselung der Server-Festplatte (z. B. LUKS).

Für ein Backend, das die Sync-Verschlüsselung nicht abdeckt, oder solange einzelne Geräte noch eine ältere Version nutzen: Richten Sie die Ordner-Synchronisierung auf einen Ordner, den etwas anderes verschlüsselt — ein verschlüsseltes Dateisystem oder ein gocryptfs/Cryptomator-Mount — oder kombinieren Sie sie mit dem Untrusted-Device-Modus von Syncthing, damit Zwischenstationen nur Ciphertext halten (eine Beta-Funktion von Syncthing; vertrauenswürdige Geräte behalten lesbare Kopien).

---

## Siehe auch

- [Desktop-Benutzerhandbuch](/de/use/desktop)
- [Mobiles Benutzerhandbuch](/de/use/mobile)
- [Erste Schritte](/de/start/getting-started)
- [Anhänge](/de/use/attachments)
