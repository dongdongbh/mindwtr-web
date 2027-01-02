# KI-Assistent (BYOK)

Mindwtr enthält einen optionalen KI-Assistenten, der dabei hilft, Aufgaben zu klären, aufzuteilen und veraltete Einträge zu überprüfen. Er ist **standardmäßig deaktiviert** und verwendet das Modell **Bring Your Own Key (BYOK)**, also Ihren eigenen API-Schlüssel.

## Einstieg mit KI und GTD

Wählen Sie zuerst den Arbeitsablauf:

- **Hilfe in Mindwtr:** Nutzen Sie den integrierten Assistenten zum Klären, Aufteilen oder für die Review-Analyse. Konfigurieren Sie unten einen Anbieter und API-Schlüssel; MCP ist nicht erforderlich.
- **Ein Gespräch über Ihre Aufgaben:** Verbinden Sie einen KI-Client mit dem [MCP-Server](./mcp). MCP verbindet den Client mit Ihren Daten und Werkzeugen; es ist kein KI-Modell. Modell und Konto kommen vom Client, unabhängig von Mindwtrs KI-Einstellungen. Claude Desktop ist eine Möglichkeit für solche Gespräche; eine IDE oder ein Programmieragent ist nicht nötig. Folgen Sie der Claude-Desktop-Anleitung auf der MCP-Seite und lassen Sie `--write` weg, um mit reinem Lesezugriff zu beginnen.

Es gibt kein einzelnes bestes Modell für jeden GTD-Ablauf. Beginnen Sie mit einem Anbieter, den Sie bereits nutzen und dem Sie vertrauen. Vergleichen Sie seine Vorschläge für einige gewöhnliche Aufgaben, bevor Sie Anbieter wechseln oder etwas selbst hosten.

### Einen kleinen Ablauf ausprobieren

Probieren Sie im integrierten Assistenten **Klären** für einige Eingangseinträge aus und bearbeiten Sie die Vorschläge vor dem Übernehmen. Lassen Sie bei einem MCP-Gespräch den Schreibzugriff deaktiviert und versuchen Sie eine dieser Anfragen:

> Lies bis zu fünf Eingangseinträge. Stelle zu jedem eine klärende Frage und schlage eine konkrete nächste Aktion vor. Ändere nichts.

> Prüfe meine wartenden Aufgaben. Schlage vor, bei welchen ich nachfassen sollte, und begründe es. Ändere nichts.

Nutzen Sie die Ausgabe als Grundlage für Ihre Überprüfung. Prüfen Sie Namen, Termine und Zusagen selbst. Verwenden Sie Fälligkeitsdaten für echte Fristen; lassen Sie das Modell nicht jede vorgeschlagene nächste Aktion zu einer datierten Verpflichtung machen. Aktivieren Sie Schreibzugriff erst, wenn der Client Änderungen übernehmen soll, und lassen Sie sich diese vorher zeigen.

### Muss ein Computer eingeschaltet bleiben?

Der integrierte Assistent braucht mit einem gehosteten Anbieter keinen separaten dauerhaft laufenden PC. Ein lokaler Modellserver muss laufen, wenn Sie seine Hilfe anfordern.

Bei lokalem MCP muss der Computer, der die Verbindung bereitstellt, während der Nutzung wach bleiben. Der integrierte Desktop-MCP-Server benötigt außerdem eine laufende Mindwtr-App. [Die lokale Verbindung von Claude Desktop](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop) ist von [dessen Remote-Konnektoren](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) getrennt; sie macht Ihren lokalen Server nicht für Claude im Web oder auf dem Smartphone verfügbar.

Eine Proxmox-VM ist optional. Wenn Sie später Serverzugriff benötigen, finden Sie im MCP-Leitfaden den selbst gehosteten Cloud-Modus und die Container-Einrichtung. Lokales MCP macht Cloud-Inferenz nicht privat: Aufgabendaten, die ein Cloud-KI-Client erhält, können weiterhin an dessen Anbieter gesendet werden. Prüfen Sie dessen Datenrichtlinien, bevor Sie sensible Aufgaben verbinden.

## Datenschutzmodell

- **Lokale Speicherung**: Ihre Aufgabendatenbank wird auf Ihrem Gerät gespeichert. Wenn Sie einen optionalen KI-Anbieter verwenden, werden die für die Anfrage benötigten Aufgabeninhalte an den gewählten Anbieter gesendet.
- **Bei Bedarf**: Anfragen werden nur gesendet, wenn Sie KI-Aktionen verwenden oder Copilot-Vorschläge aktivieren. Beim Öffnen der KI-Einstellungen mit hinterlegtem Schlüssel wird außerdem die aktuelle Modellliste Ihres Anbieters abgefragt, damit die Modellauswahl aktuell bleibt — Aufgabendaten werden dabei nicht übertragen.
- **Was eine Anfrage enthalten kann**: Titel, Notizen und Datumsangaben Ihrer Aufgabe, Titel, Status, Datumsangaben und IDs anderer Aufgaben und Projekte, die Namen aller Ihrer Kontexte und Tags sowie die Namen und IDs von Bereichen. Jede Anfrage enthält nur den Teil, den sie braucht. Die Durchsichtsanalyse sendet zum Beispiel bis zu 16 Aufgaben und Projekte, die sich seit mehr als 14 Tagen nicht geändert haben.

## Unterstützte Anbieter

- **OpenAI**: nur die offizielle OpenAI-API.
- **Google Gemini**
- **Anthropic (Claude)**
- **OpenAI-kompatibel**: jeder Server, der die OpenAI-Chat-Completions-API anbietet, etwa llama.cpp, Ollama, LM Studio, OpenRouter, vLLM oder GLM. Nur dieser Anbieter hat eine Basis-URL.

Konfigurieren Sie den Assistenten auf dem Desktop unter **Einstellungen → KI-Assistent** oder auf Mobilgeräten unter **Menü → Einstellungen → Erweitert → KI-Assistent**:

- KI aktivieren/deaktivieren
- Anbieter
- Modell
- **Benutzerdefinierte URL** (nur bei OpenAI-kompatibel sichtbar)
- API-Schlüssel (wird nur lokal gespeichert)
- Schlussfolgerungsaufwand/Thinking-Budget (anbieterabhängig)
- optionaler Schalter **„Denken aktivieren“** für Claude/Gemini (fügt erweitertes Schlussfolgern hinzu)

F-Droid und andere FOSS-Builds bieten nur **OpenAI-kompatibel** an.

KI-Assistent und Copilot verwenden für generierte Texte die vorhandene App-Sprache; wird diese nicht unterstützt, verwenden sie Englisch. Es gibt keine separate KI-Spracheinstellung; bestehende Kontext- und Tagnamen bleiben unverändert. Für die Sprachtranskription gilt weiterhin die eigene Einstellung **Audiosprache**.

## OpenAI-kompatible Server (lokal oder gehostet)

Wählen Sie den Anbieter **OpenAI-kompatibel**, um Ihre eigene Basis-URL zu verwenden. Eine Basis-URL ist die Webadresse eines Servers. Ein OpenAI-kompatibler Server ist jeder Dienst, der die OpenAI-Chat-Completions-API anbietet. Dazu gehören lokale Server und einige gehostete Anbieter.

Verwenden Sie diese Einrichtung für:

- **Lokale Server**: llama.cpp, Ollama, LM Studio, LocalAI, vLLM und ähnliche.
- **Gehostete OpenAI-kompatible Anbieter**: beispielsweise OpenRouter, xAI (Grok), GLM oder andere Anbieter mit einem OpenAI-kompatiblen Endpunkt.
- **Offizielles OpenAI**: wählen Sie stattdessen den Anbieter **OpenAI**. Er hat kein Feld für eine Basis-URL.

1. Starten Sie bei Bedarf einen OpenAI-kompatiblen Endpunkt oder verschaffen Sie sich Zugriff darauf.
2. Auf dem Desktop unter **Einstellungen → KI-Assistent** oder auf Mobilgeräten unter **Menü → Einstellungen → Erweitert → KI-Assistent**:
   - Setzen Sie **Anbieter** auf **OpenAI-kompatibel**.
   - Setzen Sie **Modell** auf den Modellnamen, den dieser Dienst bereitstellt.
   - Setzen Sie **Benutzerdefinierte URL** auf die Basis-URL des Dienstes.
   - Geben Sie einen **API-Schlüssel** ein, falls der Dienst Bearer-Authentifizierung verlangt.
3. Lassen Sie **API-Schlüssel** nur leer, wenn Ihr Endpunkt nicht authentifizierte Anfragen erlaubt.

Mindwtr hängt `/chat/completions` automatisch an. Verwenden Sie daher die Basis-URL des Anbieters statt des vollständigen Chat-Completions-Pfads, sofern Ihr Dienst nicht den vollständigen Pfad verlangt.

Übliche Basis-URLs:

- **llama.cpp**: `http://localhost:8080/v1`
- **Ollama**: `http://localhost:11434/v1`
- **LM Studio**: `http://localhost:1234/v1`
- **LocalAI / vLLM**: `http://localhost:8080/v1`

Die Zeile **Zusätzliche Anfrageparameter** (siehe unten) erscheint ebenfalls nur bei **OpenAI-kompatibel**. Der offizielle Anbieter **OpenAI** ignoriert die Basis-URL und die zusätzlichen Parameter.

Beispiel für gehostete Endpunkte im GLM-Stil:

- **Anbieter**: `OpenAI-kompatibel`
- **Modell**: die von Ihrem Anbieter bereitgestellte GLM-Modell-ID, etwa `GLM-4.7`
- **Benutzerdefinierte URL**: die OpenAI-kompatible Basis-URL Ihres Anbieters
- **API-Schlüssel**: falls erforderlich, der Schlüssel Ihres Anbieters

Beispiel für xAI (Grok):

- **Anbieter**: `OpenAI-kompatibel`
- **Modell**: eine Grok-Modell-ID aus der Modellliste von xAI, etwa `grok-4.6`
- **Benutzerdefinierte URL**: `https://api.x.ai/v1`
- **API-Schlüssel**: Ihr xAI-API-Schlüssel

**Aktualisierung:** Wenn Sie **OpenAI** mit einer benutzerdefinierten Basis-URL verwendet haben, stellt Mindwtr dieses Gerät automatisch auf **OpenAI-kompatibel** um. Modell, Basis-URL und zusätzliche Anfrageparameter bleiben erhalten. Ihr API-Schlüssel wechselt zum neuen Anbieter. Er bleibt auch bei OpenAI, solange die Spracherkennung OpenAI nutzt. Die Synchronisierung überträgt den Anbieter als „OpenAI“. Jedes Gerät behält seine eigene Wahl zwischen dem offiziellen OpenAI und OpenAI-kompatibel sowie seine eigene Basis-URL.

## Langsame Modelle und Zeitlimits

In den KI-Assistenten-Einstellungen auf Desktop und Mobilgeräten finden Sie unter **Erweitert → Zeitlimit für Anfragen** die Optionen **30, 60, 120 oder 300 Sekunden**; der Standard bleibt 30 Sekunden. Bei einem langsamen lokalen Modell können Sie zunächst 120 Sekunden versuchen.

Das Limit gilt für Antworten des KI-Assistenten und von Copilot, nicht für Transkription oder das Laden der Modellliste. Abgebrochene Anfragen und Anfragen mit Zeitüberschreitung werden nicht automatisch wiederholt. Vorübergehende Netzwerk- oder Serverfehler können weiterhin begrenzt wiederholt werden. Das Zeitlimit folgt Ihrer bestehenden Einstellung zur Synchronisierung der KI-Einstellungen.

### Kürzere Antworten von lokalen Modellen

Ein längeres Zeitlimit gibt dem Modell mehr Zeit, verringert aber nicht die erzeugte Textmenge. Manche Modelle verbrauchen Tokens für das Nachdenken, bevor die kurze sichtbare Antwort entsteht.

Wählen Sie **Anbieter → OpenAI-kompatibel**, öffnen Sie **Zusätzliche Anfrageparameter** in den KI-Assistenten-Einstellungen, fügen Sie ein JSON-Objekt ein und speichern Sie die Parameter. Mindwtr fügt diese Felder direkt in Anfragen des KI-Assistenten und von Copilot ein; umschließen Sie sie nicht mit `extra_body`. Die Felder `model`, `messages` und `response_format` werden weiterhin von Mindwtr festgelegt.

Für **llama.cpp mit einem Qwen-Modell, dessen Chat-Vorlage das Abschalten des Nachdenkens unterstützt**, können Sie hiermit beginnen:

```json
{
  "max_tokens": 512,
  "chat_template_kwargs": {
    "enable_thinking": false
  }
}
```

Der verschachtelte Parameter folgt der [llama.cpp-Serverdokumentation](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md). Andere Server benötigen möglicherweise ein anderes Feld oder eine serverseitige Einstellung; `enable_thinking` auf oberster Ebene ist nicht mit diesem Objekt austauschbar. Prüfen Sie Serverversion und Modellvorlage.

- **512 ist eine anfängliche Obergrenze, kein Zielwert.** Wird die Antwort abgeschnitten oder kann Mindwtr sie nicht auswerten, versuchen Sie 1024 oder entfernen Sie die Grenze. Eine Review-Analyse benötigt eventuell mehr Platz als eine kurze Aufgabenaufteilung.
- **Ändern Sie jeweils nur eine Einstellung.** Vergleichen Sie dieselbe Aufgabe mit deaktiviertem Nachdenken und passen Sie danach die Grenze an. Eine niedrigere `temperature` verändert die Auswahl der Tokens; sie begrenzt nicht die Länge.
- **Bei weiteren Zeitüberschreitungen** versuchen Sie ein kleineres Modell oder 300 Sekunden. Leeren und speichern Sie die zusätzlichen Parameter, um zu Mindwtrs Standardwerten zurückzukehren.

[HeikoMarkgraf teilte in Diskussion #1188 eine funktionierende Qwen3.5-4B-Konfiguration](https://github.com/dongdongbh/Mindwtr/discussions/1188#discussioncomment-18448971) mit etwa 6,45 Sekunden für Vorschläge und 37 Sekunden für die Aufgabenaufteilung. Das sind Community-Ergebnisse für diese Umgebung, kein Benchmark für das kleinere Beispiel oben. Die vollständige Konfiguration steht in der Diskussion; manche Felder können serverspezifisch sein oder anderswo ignoriert werden.

## Funktionen

### Klären
Wandelt eine vage Aufgabe in eine konkrete nächste Aktion mit vorgeschlagenen Kontexten/Tags um.

In Entwicklungsversionen können „Klären“ und die Vorschläge im Aufgabeneditor für eine nicht zugeordnete Aufgabe einen vorhandenen Bereich vorschlagen. Wählen Sie den Bereich aus, um ihn in den Entwurf zu übernehmen. Der Anbieter erhält die Namen und IDs der infrage kommenden Bereiche. Eine eigene Bereichs- oder Projektauswahl hat Vorrang.

### Aufteilen
Erzeugt eine kurze Checkliste mit nächsten Schritten für umfangreiche Aufgaben. Sie entscheiden, welche Vorschläge übernommen werden.

### Durchsichtsanalyse
Während der wöchentlichen Durchsicht kann der Assistent veraltete Aufgaben kennzeichnen und Aktionen vorschlagen, zum Beispiel:
- Nach Irgendwann/Vielleicht verschieben
- Archivieren
- Aufteilen
- Behalten

### Copilot-Vorschläge
(Verfügbar im Aufgabeneditor, in der Schnell-hinzufügen-Zeile der Desktop-Listen und in der mobilen Schnellerfassung)

Während Sie tippen, kann Mindwtr Folgendes vorschlagen:
- Kontexte
- Tags
- Zeitschätzungen

Copilot übernimmt Änderungen nie ohne Ihre Zustimmung.

### Sprache zu Text

Transkribiert Sprachnotizen in Aufgaben.

- **Offline (Whisper)**: Laden Sie ein Modell herunter (ca. 75 MB für Tiny, ca. 150 MB für Base), um vollständig offline zu transkribieren.
  Das Modell wird von Hugging Face (huggingface.co) geladen. Ist dieser Server nicht erreichbar, was in Festlandchina häufig vorkommt, versucht Mindwtr anschließend den Spiegel hf-mirror.com. In beiden Fällen wird die Datei vor der Verwendung mit ihrer bekannten SHA-256-Prüfsumme verglichen. Schlägt beides fehl, versuchen Sie ein anderes Netzwerk oder nutzen Sie einen Cloud- oder selbst gehosteten Anbieter.
- **Cloud (OpenAI/Gemini)**: Verwenden Sie Ihren API-Schlüssel für eine besonders genaue Transkription.
- **Selbst gehostet (OpenAI-kompatibel)**: Legen Sie unter dem OpenAI-Sprachanbieter eine benutzerdefinierte Basis-URL fest, um auf Ihrem eigenen Server statt über api.openai.com zu transkribieren. Alles, was OpenAIs `/v1/audio/transcriptions` bereitstellt, funktioniert (whisper.cpp, Speaches, LocalAI, vLLM); ein API-Schlüssel ist dort optional, und das Modellfeld akzeptiert den Modellnamen Ihres Servers.
- **Modi**:
  - **Intelligent auswerten**: Extrahiert Fälligkeitsdaten, Projekte und Prioritäten aus natürlicher Sprache (z. B. „Morgen Milch kaufen, Priorität hoch“).
  - **Nur Transkript**: Nur der Text.

#### Selbst gehostete Transkription

Setzen Sie den Sprachanbieter auf OpenAI und tragen Sie dann die Basis-URL ein: die Wurzel Ihres Servers, endend auf `/v1` (zum Beispiel `http://localhost:8000/v1`). Mindwtr sendet die Aufnahme dorthin an `/v1/audio/transcriptions`, genau wie an OpenAI.

- Lassen Sie den API-Schlüssel leer, wenn Ihr Server keinen benötigt.
- Die Modellauswahl zeigt, was Ihr Server unter `/v1/models` meldet, sofern er antwortet; andernfalls werden Vorschläge angezeigt. Sie können jederzeit einen beliebigen Modellnamen eingeben — die Liste ist keine feste Auswahl.
- **Intelligent auswerten** benötigt auch ein Sprachmodell auf dem Sprachserver. Die Funktion verwendet die Sprach-Basis-URL für die Auswertung und Wiederholungen sowie das Modell des KI-Assistenten, wenn sein Anbieter OpenAI oder OpenAI-kompatibel ist. Für reine Transkriptionsserver verwenden Sie **Nur transkribieren**.

In v1.3.8 sendet die intelligente Auswertung Anfragen trotz eigener Sprach-URL fälschlich an OpenAI; diese können das Transkript und den API-Schlüssel des eigenen Servers enthalten. Verwenden Sie für eigene Server **Nur transkribieren**, bis Sie eine Version mit der Korrektur installiert haben.

## Hinweise

- KI ist **optional**. Mindwtr funktioniert ohne sie.
- Antworten werden als strukturiertes JSON ausgewertet. Schlägt die Auswertung fehl, werden keine Änderungen übernommen.
## Whisper-Sprachcodes

Wenn Sie das Offline-Modell von Whisper verwenden, legen Sie den Sprachcode auf dem Desktop unter **Einstellungen → KI-Assistent → Audiosprache** oder auf Mobilgeräten unter **Menü → Einstellungen → Erweitert → KI-Assistent → Audiosprache** fest.
Die Liste der Sprachen finden Sie hier: [Whisper-Sprachliste](https://whisper-api.com/docs/languages/).

## Apple-Modellauswertungen (nur Entwicklungsbuilds)

Apple Foundation Models sind noch kein KI-Anbieter in der Produktionsversion. Der iOS-Entwicklungsprototyp bietet auf geeigneten Geräten eine optionale lokale Inbox-Klärung. Vorschläge bleiben bearbeitbar und benötigen eine ausdrückliche Bestätigung; nicht verfügbare Modelle blockieren weder die manuelle Verarbeitung noch lösen sie automatisch Cloud-Anfragen aus.

Ein separat aktivierter Evaluator für Private Cloud Compute (PCC) vergleicht feste synthetische Beispiele mit dem lokalen Modell. Er liest oder überträgt keine Aufgaben, übernimmt keine Vorschläge und ändert keine synchronisierten Einstellungen. Jede PCC-Anfrage benötigt eine ausdrückliche Zustimmung und kann Netzwerkzugriff sowie Apples tägliches Kontingent nutzen; Fehler führen nicht zu automatischen Cloud- oder lokalen Wiederholungen.

Die PCC-Auswertung benötigt mindestens iOS 27, ein geeignetes Gerät und einen korrekt provisionierten, signierten Entwicklungsbuild. Der Zugriff des Teams auf das Entitlement beweist nicht, dass ein Build Anfragen ausführen kann. Produktionsfreigabe, Modellqualität und Tests auf echten Geräten stehen noch aus. Siehe die [Entwickler-Checkliste](https://github.com/dongdongbh/Mindwtr/blob/main/docs/development/apple-pcc-evaluation.md).
