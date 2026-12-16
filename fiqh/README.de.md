> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Fiqh und tägliche Gottesdienste

Dieser Ordner enthält interaktive Fiqh-Lektionen nach der **Schāfi'ī-Rechtsschule** zu ritueller Reinheit (Tahāra), Gebet (Salāh) und Fasten (Saum) im JSON-Format.

- **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Raw-URL:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/`
- **CDN-URL (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/`
- **Rechtsschule:** Schāfi'ī (die maßgebliche Position, mit Quellenangaben)
- **Format:** JSON, UTF-8
- **Umfang:** 7 Knoten und 43 Dateien, aufgeführt in `manifest.json`

## Überblick

Die Lektionen sind in kurze Schritte gegliedert. Jede Erklärungskarte (`concept`) enthält einen klaren Text und Verweise auf anerkannte Werke der Schāfi'ī-Rechtsschule (wie *Matn Abī Schudschā'* und *Fath al-Qarīb*) mit Links zur al-Maktaba asch-Schāmila. Darauf folgen Anwendungsfragen aus dem Alltag: Multiple Choice, Fallbeispiele, Lückentexte, Schrittfolgen und Zuordnungen. Jeder Knoten endet mit einer umfassenden Abschlussprüfung (`boss_level`).

Die Lektionsdateien lassen sich direkt als JSON abrufen und in jeder Anwendung verwenden.

## Sprachen

Die arabische Datei ist das Original. Neben jeder Datei liegen übersetzte Fassungen mit den Endungen `.en.json`, `.de.json` und `.ru.json`. Die übersetzten Titel stehen in `manifest.en.json`, `manifest.de.json` und `manifest.ru.json`.

## Abruf

### 1. Raw GitHub
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Beispiele:**
* Tahāra, Lektion 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/01_Taharah/01_water_and_purity.json
  ```
* Salāh, Stufe 1, Lektion 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/02_Salah/level_1/01_prayer_times_and_adhan.json
  ```

### 2. jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Beispiel:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/01_fasting_definition_and_conditions.json
```

### 3. Manifest
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json
```

## Datenformat

### 1. Erklärungskarte mit Quellen
```json
{
  "type": "concept",
  "title": "Arten des Wassers und das Urteil über jede Art",
  "content": "Das Wasser wird im Schāfi'ī-Fiqh in vier Kategorien eingeteilt...",
  "example": "Wasser, das aus Regen oder aus Quellen und Brunnen gesammelt wird, gilt als reines, reinigendes Wasser (Mā' Mutlaq)...",
  "image_url": "https://your-cdn-assets.com/tahara/water_types.png",
  "sources": [
    {
      "book": "Matn Abī Schudschā' (Ghāyat al-Ichtisār)",
      "link": "https://shamela.ws/book/9780/1"
    },
    {
      "book": "Fath al-Qarīb al-Mudschīb fī Scharh Alfāz at-Taqrīb",
      "link": "https://shamela.ws/book/9780"
    }
  ]
}
```

### 2. Fallbeispiel-Frage
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "Ahmad vollzog das Wudū' mit Wasser, in das viel Safran und Rosenwasser gegeben wurde, sodass sich Farbe und Geruch vollständig veränderten...",
  "question_text": "Wie lautet das Urteil über die Gültigkeit der Reinheit und des Wudū' von Ahmad mit diesem Wasser in der Schāfi'ī-Rechtsschule?",
  "options": [
    "Sein Wudū' ist ungültig, da es sich um reines, aber nicht reinigendes Wasser handelt, das durch eine reine, entbehrliche Beimischung verändert wurde.",
    "Sein Wudū' ist gültig, da die Veränderung durch eine reine und gesegnete Substanz erfolgte.",
    "Sein Wudū' ist mit leichter Verpöntheit gültig.",
    "Es ist ungültig und islamrechtlich strafbar."
  ],
  "correct_answer_index": 0,
  "explanation": "Wasser, das durch eine reine Beimischung so verändert wird, dass es nicht mehr als reines Wasser bezeichnet werden kann, ist in sich rein, aber für anderes nicht reinigend."
}
```

### 3. Lückentext (Drag and Drop)
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "Wenig Wasser wird bereits durch ___ mit Unreinheit unrein, während viel Wasser erst durch ___ einer seiner Eigenschaften unrein wird.",
  "correct_words": ["Berührung", "Veränderung"],
  "distractors": ["Trennung", "Stillstand"],
  "explanation": "Die Fiqh-Regel unterscheidet zwischen wenig und viel Wasser anhand der bloßen Berührung mit Unreinheit beziehungsweise der Veränderung einer Eigenschaft."
}
```

Alle Felder und Fragetypen sind in [STRUCTURE_MAP.de.md](STRUCTURE_MAP.de.md) beschrieben.

## Codebeispiele

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class FiqhService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh';

  // 1. Dynamisches Manifest laden
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Fiqh manifest');
  }

  // 2. Bestimmte Lektion eines Fiqh-Knotens laden
  static Future<Map<String, dynamic>> fetchLesson(String nodePath, String fileName) async {
    final response = await http.get(Uri.parse('$baseUrl/$nodePath/$fileName'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Fiqh lesson: $fileName');
  }
}
```

### JavaScript / TypeScript
```typescript
const FIQH_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh';

async function getFiqhLesson(nodePath: string, fileName: string) {
  const response = await fetch(`${FIQH_BASE_URL}/${nodePath}/${fileName}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Beispielverwendung:
getFiqhLesson('01_Taharah', '01_water_and_purity.json')
  .then(data => console.log('Loaded steps:', data.steps.length));
```

### Python
```python
import requests

FIQH_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh"

def fetch_fiqh_file(node_path: str, file_name: str) -> dict:
    url = f"{FIQH_BASE_URL}/{node_path}/{file_name}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Beispiel:
data = fetch_fiqh_file("04_Sawm/level_1", "01_fasting_definition_and_conditions.json")
print("Lesson title:", data['steps'][0]['title'])
```

## Knoten und Dateien

| Knoten | Pfad | Dateien | Inhalt |
|--------|------|---------|--------|
| **Tahāra (Reinheit)** | `01_Taharah/` | 6 Dateien | Wasserarten, Wudū', Aufheber, Ghusl, Tayammum und Abschlussprüfung |
| **Salāh (Gebet), Stufe 1** | `02_Salah/level_1/` | 6 Dateien | Gebetszeiten, Bedingungen, Säulen, Sunnahs, Ungültigmacher und Abschlussprüfung |
| **Salāh (Gebet), Stufe 2** | `02_Salah/level_2/` | 6 Dateien | Gemeinschaftsgebet, Reisender, Freitagsgebet, Toten- und Festtagsgebete, Niederwerfung der Vergesslichkeit und Abschlussprüfung |
| **Saum (Fasten), Stufe 1** | `04_Sawm/level_1/` | 6 Dateien | Bedingungen, Mondsichtung, Absicht und Säulen, Sunnahs, Fastenbrecher und Abschlussprüfung |
| **Saum (Fasten), Stufe 2** | `04_Sawm/level_2/` | 7 Dateien | Entschuldigungen, Kaffāra, freiwilliges und verbotenes Fasten, I'tikāf, Nadhr, Abschlussprüfung und Vertiefungsanhang |

Der Ordner enthält außerdem `03_Zakah/` (Zakāh) und `05_Hajj/` (Haddsch und 'Umra) mit je 6 Dateien (5 Lektionen und ein Abschlusstest). Beide sind in `manifest.json` aufgeführt und ins Englische, Deutsche und Russische übersetzt.

## Lizenz

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in der Datei LICENSE genannten Bestandteile (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
