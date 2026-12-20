> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Koran-Oase: kurze Lektionen zum Auswendiglernen

Die Koran-Oase (`quran_oasis/`) ist eine offene Sammlung kurzer Lektionen zum Auswendiglernen (Hifz) für den gesamten Mushaf: 30 Dschuzʾ, 114 Suren, 1.137 Knoten und 13.133 Übungen. Jeder Knoten umfasst einige Verse und enthält dazu Lückenübungen und Übungen zum nächsten Vers.

- Repository: [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- Rohdateien: `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/`
- CDN (jsDelivr): `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/`
- Schrift: Uthmānī-Schrift des Mushaf
- Format: JSON (UTF-8)
- Karte aller Knoten: [STRUCTURE_MAP.de.md](./STRUCTURE_MAP.de.md)
- Vorschläge für Quiz- und Wiederholungsalgorithmen: [RECOMMENDED_ALGORITHMS.de.md](./RECOMMENDED_ALGORITHMS.de.md)

## Aufbau der Knoten

Die Knoten wurden nach den eigenen Aufteilungsregeln des Projekts geschnitten. Daher sind die Zahl der Knoten je Sure und die Länge der Knoten unterschiedlich.

Sie können die Knoten unverändert verwenden oder die Verse für Ihre App anders aufteilen. Jeder Knoten ist eine eigene Datei, sodass eine App einen Knoten nach dem anderen laden kann, statt den ganzen Datensatz herunterzuladen.

Tafsīr ist nicht in den Knotendateien gespeichert, um Doppelungen zu vermeiden. Eine App kann ihn bei Bedarf über eine Tafsīr-API ihrer Wahl laden. In den Beispielen unten ist `your_API_ForTafseer` ein Platzhalter für diese API; das Repository stellt keine bereit.

> **Regel zum Korantext:** Keine Übung vertauscht oder ordnet die Wörter oder Verse des Korans um, aus Ehrfurcht vor dem Wort Allahs. Die Übungen beschränken sich darauf, ein fehlendes Wort an seiner Stelle einzusetzen und den folgenden Vers zu erkennen.

## Sprachen

Jede Knotendatei gibt es im selben Ordner in vier Fassungen:

| Datei | Sprache der Knotentexte |
|---|---|
| `node_112_01.json` | Arabisch |
| `node_112_01.en.json` | Englisch |
| `node_112_01.de.json` | Deutsch |
| `node_112_01.ru.json` | Russisch |

Die übersetzten Dateien enthalten dieselben Übungen wie die arabische Datei. Übersetzt sind nur die Knotentexte: der Titel, das Thema der Sure und die Hinweise für den Tutor. Koranwörter (Antwortoptionen und Verstext) bleiben in allen Sprachen arabisch. Auch das Manifest gibt es als `manifest.json`, `manifest.en.json`, `manifest.de.json` und `manifest.ru.json`.

## Abruf

### GitHub-Rohdateien
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
Beispiele:
* Erster Knoten der Sure an-Nabaʾ (Dschuzʾ 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_078_01.json
  ```
* Sure al-Ichlās (Dschuzʾ 30), deutsche Fassung:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_112_01.de.json
  ```

### jsDelivr-CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
Beispiel:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json
```

### Manifest
Das Manifest führt jeden Dschuzʾ-Ordner mit Surenbereich, Knotenzahl und Übungszahl auf.
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json
```

## Format eines Knotens

Beispiel aus `juz_30/node_112_01.de.json` (gekürzt; die Datei enthält 9 Übungen):

```json
{
  "nodeId": "node_112_01",
  "title": "Sure Al-Ichlas: Beschreibung des Allerbarmers und Einheit Seines Wesens und Seiner Eigenschaften",
  "surahId": 112,
  "ayahStart": 1,
  "ayahEnd": 4,
  "activities": [
    {
      "activityId": "act_112_01_01",
      "type": "fill_in_the_blank",
      "ayahNumber": 1,
      "missingWordPosition": 4,
      "options": [
        "أَحَدٌ",
        "وَاحِدٌ",
        "عَلِيمٌ",
        "قَدِيرٌ"
      ]
    },
    {
      "activityId": "act_112_01_02",
      "type": "next_ayah",
      "currentAyahNumber": 1,
      "correctNextAyahNumber": 2,
      "wrongOptionsAyahNumbers": [
        3,
        4
      ]
    }
  ],
  "tutorContext": {
    "surahName": "al-Ichlas",
    "juz": 30,
    "theme": "Darlegung der Eigenschaften Allahs, des Erhabenen, und Seiner reinen Einheit: der Eine, der Unabhängige, erhaben über Sohn und Vater, über Ebenbürtige und Gleiche"
  }
}
```

Übungstypen:

| `type` | Was der Lernende tut |
|---|---|
| `fill_in_the_blank` | Wählt aus `options` das fehlende Wort an Position `missingWordPosition` im Vers `ayahNumber`. Die richtige Antwort ist `options[0]`; die Optionen also vor dem Anzeigen mischen. Die Position zählt ab 1 über die Wörter von `text_uthmani`: an jedem Leerraum trennen (die Versnummer ist durch ein geschütztes Leerzeichen U+00A0 getrennt), die Versnummer weglassen und ein Pausenzeichen (etwa ۖ ۗ ۞) an das Wort davor anhängen; am Versanfang entfällt es. |
| `next_ayah` | Wählt den Vers, der auf `currentAyahNumber` folgt; die falschen Antworten sind als Versnummern angegeben (`wrongOptionsAyahNumbers`). |
| `voice_challenge` | Rezitiert eine ganze Sure auswendig. Kommt einmal vor, in `juz_30/node_078_09_voice.json` (Sure an-Nabaʾ). |

Hinweise zu `tutorContext`:
- In den meisten Knotendateien ist es ein Objekt mit `surahName`, `juz` und `theme` (eine kurze Zusammenfassung des Abschnitts).
- In den meisten Dateien von Dschuzʾ 30 ist es ein einzelner Text statt eines Objekts.
- Einige Dateien haben kein `tutorContext` (Dschuzʾ 25, ein Teil von Dschuzʾ 26). In der Datei der Rezitationsübung steht der Hinweistext in der Übung selbst.

## Codebeispiele

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class QuranOasisService {
  static const String baseUrl =
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis';

  // 1. Fetch Dynamic Manifest
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Quran Oasis manifest');
  }

  // 2. Fetch Specific Quran Node
  static Future<Map<String, dynamic>> fetchNode(String juzFolder, String nodeFile) async {
    final response = await http.get(Uri.parse('$baseUrl/$juzFolder/$nodeFile'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Quran node: $nodeFile');
  }

  // 3. Fetch Tafseer upon user demand from developer-chosen API
  static Future<String> fetchTafseer(int surah, int ayah) async {
    // your_API_ForTafseer is a placeholder for your chosen Tafseer service
    final response = await http.get(Uri.parse('https://your_API_ForTafseer?surah=$surah&ayah=$ayah'));
    if (response.statusCode == 200) {
      final data = jsonDecode(utf8.decode(response.bodyBytes));
      return data['text'] ?? '';
    }
    return '';
  }
}
```

### JavaScript / TypeScript
```typescript
const QURAN_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis';

async function getQuranNode(juzFolder: string, nodeFile: string) {
  const response = await fetch(`${QURAN_BASE_URL}/${juzFolder}/${nodeFile}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Example usage:
getQuranNode('juz_30', 'node_112_01.json')
  .then(data => console.log('Loaded node activities:', data.activities.length));
```

### Python
```python
import requests

QURAN_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis"

def fetch_quran_node(juz_folder: str, node_file: str) -> dict:
    url = f"{QURAN_BASE_URL}/{juz_folder}/{node_file}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Example:
node = fetch_quran_node("juz_30", "node_112_01.json")
print("Surah ID:", node['surahId'], "Title:", node['title'])
```

## Dschuzʾ

Die Zahlen stammen aus `manifest.json`. Die Spalte Suren nennt die erste und die letzte Sure im Ordner.

| Dschuzʾ | Ordner | Suren | Knoten | Übungen |
|---|---|---|---:|---:|
| 1 | `juz_01/` | 1 - 2 | 30 | 264 |
| 2 | `juz_02/` | 2 | 24 | 198 |
| 3 | `juz_03/` | 2 - 3 | 26 | 226 |
| 4 | `juz_04/` | 3 - 4 | 27 | 235 |
| 5 | `juz_05/` | 4 | 25 | 223 |
| 6 | `juz_06/` | 4 - 5 | 23 | 197 |
| 7 | `juz_07/` | 5 - 6 | 27 | 271 |
| 8 | `juz_08/` | 6 - 7 | 24 | 260 |
| 9 | `juz_09/` | 7 - 8 | 27 | 291 |
| 10 | `juz_10/` | 8 - 9 | 22 | 232 |
| 11 | `juz_11/` | 9 - 11 | 27 | 275 |
| 12 | `juz_12/` | 11 - 12 | 29 | 311 |
| 13 | `juz_13/` | 12 - 14 | 27 | 281 |
| 14 | `juz_14/` | 15 - 16 | 39 | 415 |
| 15 | `juz_15/` | 17 - 18 | 33 | 337 |
| 16 | `juz_16/` | 18 - 20 | 46 | 492 |
| 17 | `juz_17/` | 21 - 22 | 33 | 347 |
| 18 | `juz_18/` | 23 - 25 | 35 | 369 |
| 19 | `juz_19/` | 25 - 27 | 61 | 617 |
| 20 | `juz_20/` | 27 - 29 | 31 | 310 |
| 21 | `juz_21/` | 29 - 33 | 34 | 320 |
| 22 | `juz_22/` | 33 - 36 | 34 | 303 |
| 23 | `juz_23/` | 36 - 39 | 65 | 649 |
| 24 | `juz_24/` | 39 - 41 | 33 | 316 |
| 25 | `juz_25/` | 41 - 45 | 42 | 450 |
| 26 | `juz_26/` | 46 - 50 | 35 | 450 |
| 27 | `juz_27/` | 51 - 57 | 45 | 979 |
| 28 | `juz_28/` | 58 - 66 | 41 | 759 |
| 29 | `juz_29/` | 67 - 77 | 84 | 1.214 |
| 30 | `juz_30/` | 78 - 114 | 108 | 1.542 |
| **Gesamt** | | **114 Suren** | **1.137** | **13.133** |

Die Zahlen für Dschuzʾ 30 enthalten neben den 107 Lernknoten die Datei der Rezitationsübung (`node_078_09_voice.json`, eine Übung).

## Lizenz

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in `LICENSE` genannten Bestandteile (Schriftart, Drittanbieter-Materialien, visuelle Identität, zusammengestellte Bilder). Einzelheiten in `LICENSE` und `ATTRIBUTION.md`.
