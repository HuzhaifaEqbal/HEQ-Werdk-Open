> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Tajweed

Dieser Ordner enthält ein interaktives Tajweed-Curriculum aus **10 Modulen** und **50 JSON-Dateien**.

- **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Raw-URL:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/`
- **CDN-URL (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/`
- **Format:** JSON, UTF-8
- **Umfang:** 10 Module, 50 Dateien

## Überblick

Die Lektionen sind in kurze Schritte gegliedert. Jeder Abschnitt beginnt mit einer Konzeptkarte (`concept`) mit Erklärung, Beispielen und einem Audioausschnitt der Rezitation, unmittelbar gefolgt von einer interaktiven Frage (`question`) zur Festigung der Regel. Jedes Modul schließt mit einer umfassenden Abschlussprüfung (`boss_level`) ab.

## Sprachen

Die arabische Datei ist das Original. Neben jeder Datei liegen übersetzte Fassungen mit den Endungen `.en.json`, `.de.json` und `.ru.json`. Die übersetzten Titel stehen in `manifest.en.json`, `manifest.de.json` und `manifest.ru.json`.

## Abruf

Die Dateien lassen sich direkt abrufen, ohne das Repository herunterzuladen.

### 1. Raw GitHub
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Beispiel:**
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 2. jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Beispiel:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 3. Manifest
Um alle Module und Dateien aufzulisten, ohne URLs fest in der Anwendung zu hinterlegen:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json
```

## Datenformat

### 1. Lektionsdateien (`01` bis `04`)
Jede Lektionsdatei ist ein JSON-Objekt mit einem `steps`-Array, in dem Konzeptkarten und Fragen abwechseln. Eine Lektion hat 8 oder 10 Schritte (4 oder 5 Konzepte und ebenso viele Fragen):

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Definition der Wissenschaft des Tajweed",
      "content": "Tajweed bedeutet fachsprachlich das Hervorbringen jedes Buchstabens aus seinem genauen Artikulationsort und das Geben seines Rechts und seines Anspruchs...",
      "example": "Das Lesen von (عَسَى) anstelle von (عَصَى) verändert die Bedeutung.",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "Was ist die fachsprachliche Definition der Wissenschaft des Tajweed bei den Gelehrten der Qira'at?",
      "options": [
        "Das Hervorbringen jedes Buchstabens aus seinem Artikulationsort unter Gabe seines Rechts und seines Anspruchs an Eigenschaften.",
        "Das Verschönern der Stimme bei der Rezitation des edlen Quran und das Nachahmen bekannter Rezitatoren.",
        "Die Kenntnis der Bedeutungen seltener Wörter im Quran zur Erleichterung des Auswendiglernens.",
        "Das schnelle Lesen des Quran unter Beibehaltung der Kasusvokale."
      ],
      "correct_answer_index": 0,
      "explanation": "Tajweed bedeutet fachsprachlich das Hervorbringen jedes Buchstabens aus seinem genauen Artikulationsort und das Geben seines Rechts und seines Anspruchs."
    }
  ]
}
```

### 2. Abschlussprüfungen (`05_boss_level_*.json`)
Eine Abschlussprüfung ist direkt ein JSON-Array aus 10 Fragen:

```json
[
  {
    "id": "q_makharij_01",
    "type": "multiple_choice",
    "question_text": "Wie viele allgemeine Artikulationsorte (Makharij) der Buchstaben sind unter der Mehrheit der Tajweed-Gelehrten anerkannt?",
    "options": ["Fünf Artikulationsorte", "Drei Artikulationsorte", "Siebzehn Artikulationsorte", "Vier Artikulationsorte"],
    "correct_answer_index": 0,
    "explanation": "Die allgemeinen Artikulationsorte sind fünf: Dschawf (Mund- und Rachenraum), Halq (Kehle), Lisan (Zunge), Schafatan (Lippen) und Khayschum (Nasenhöhle)."
  }
]
```

Alle Felder und die vollständige Dateiliste stehen in [STRUCTURE_MAP.de.md](STRUCTURE_MAP.de.md).

## Codebeispiele

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class TajweedService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed';

  // 1. Fetch Dynamic Manifest
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Tajweed manifest');
  }

  // 2. Fetch Specific Lesson
  static Future<Map<String, dynamic>> fetchLesson(String module, String file) async {
    final response = await http.get(Uri.parse('$baseUrl/$module/$file'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load lesson: $file');
  }
}
```

### JavaScript / TypeScript / Node.js
```typescript
const BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed';

// Fetch specific lesson data
async function getTajweedLesson(moduleName: string, fileName: string) {
  try {
    const response = await fetch(`${BASE_URL}/${moduleName}/${fileName}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching Tajweed lesson:', error);
  }
}

// Example usage:
getTajweedLesson('01_Basics_and_Makharij', '01_intro_and_importance.json')
  .then(lesson => console.log('Loaded steps:', lesson.steps.length));
```

### Python
```python
import requests

BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed"

def load_tajweed_lesson(module_id: str, file_name: str) -> dict:
    url = f"{BASE_URL}/{module_id}/{file_name}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Example:
lesson = load_tajweed_lesson("03_Nun_Sakinah_and_Tanween", "01_izhar_halqi.json")
print(f"Loaded lesson with {len(lesson['steps'])} steps")
```

## Module

| # | Modul | Deutscher Titel | English title | Dateien |
|---|-------|-----------------|---------------|---------|
| 1 | `01_Basics_and_Makharij` | Grundlagen und Artikulationsorte der Buchstaben | Basics & Articulations | 4 Lektionen + Abschlussprüfung |
| 2 | `02_Sifat_Al_Huroof` | Eigenschaften der Buchstaben | Letter Characteristics | 4 Lektionen + Abschlussprüfung |
| 3 | `03_Nun_Sakinah_and_Tanween` | Nun Sakinah und Tanwin | Nun Sakinah & Tanween | 4 Lektionen + Abschlussprüfung |
| 4 | `04_Meem_Sakinah_and_Mushaddadah` | Mim Sakinah und verdoppeltes Nun/Mim | Meem Sakinah Rules | 4 Lektionen + Abschlussprüfung |
| 5 | `05_Madd_Rules_Part_1` | Regeln des Madd (Teil 1) | Madd Rules (Part 1) | 4 Lektionen + Abschlussprüfung |
| 6 | `06_Madd_Rules_Part_2` | Regeln des Madd (Teil 2) | Madd Rules (Part 2) | 4 Lektionen + Abschlussprüfung |
| 7 | `07_Tafkheem_and_Tarqeeq` | Tafkhim und Tarqiq | Tafkheem & Tarqeeq | 4 Lektionen + Abschlussprüfung |
| 8 | `08_Relations_Between_Letters` | Beziehungen zwischen Buchstaben | Letter Relationships | 4 Lektionen + Abschlussprüfung |
| 9 | `09_Hamzat_and_Waqf` | Hamzahs und Waqf | Hamzah & Waqf | 4 Lektionen + Abschlussprüfung |
| 10 | `10_Maqtoo_Mawsool_and_Conclusion` | Maqtu, Mawsul und Abschluss | Maqtoo, Mawsool & Conclusion | 4 Lektionen + Abschlussprüfung |

## Quellen

Die Inhalte folgen der Überlieferung von Hafs nach Asim über den Weg der Schatibiyyah und stützen sich auf diese klassischen Lehrtexte und Standardwerke:
1. **Al-Muqaddimah al-Dschazariyyah (Matn al-Dschazariyyah) [المقدمة الجزرية (متن الجزرية)]**: Imam Schams ad-Din Muhammad ibn Muhammad ibn al-Dschazari (gest. 833 n. H.).
2. **Tuhfat al-Atfal wal-Ghilman fi Tadschwid al-Quran [تحفة الأطفال والغلمان في تجويد القرآن]**: Scheich Sulayman ibn Husayn al-Dschamzuri (gest. nach 1198 n. H.).
3. **At-Tahdid fil-Itqan wat-Tasdid [التحديد في الإتقان والتسديد]**: Imam Abu Amr Uthman ibn Sa'id ad-Dani (gest. 444 n. H.).
4. **Ghayat al-Murid fi Ilm at-Tadschwid [غاية المريد في علم التجويد]**: Scheich Atiyyah Qabil Nasr.
5. **Haqq at-Tilawah [حق التلاوة]**: Scheich Husni Scheich Uthman.
6. **Ahkam Qira'at al-Quran al-Karim [أحكام قراءة القرآن الكريم]**: Scheich Mahmud Khalil al-Husari.

## Lizenz

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme dessen, was in der Datei LICENSE genannt ist (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
