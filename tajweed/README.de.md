> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📖 Interaktive Tajweed-Oase – Entwickler- und Datenabruf-Leitfaden
## (Interactive Tajweed Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Raw Endpoint:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/`  
> **Global Fast CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/`  
> **Format:** JSON (UTF-8) | **Total Modules:** 10 | **Total Files:** 50

---

## 🌍 Überblick (Overview)

### 🇩🇪 Auf Deutsch
Der Tajweed-Lernpfad bietet ein vollständiges, praxisorientiertes Curriculum aus **10 Lernmodulen** und **50 JSON-Dateien**. Die Lektionen wurden nach dem Prinzip des Micro-Learning gestaltet, damit das Lernen leicht und fließend bleibt: Jede Lektion beginnt mit einer Konzeptkarte (`concept`) samt erläuternden Beispielen, unmittelbar gefolgt von einer interaktiven Frage (`question`) zur Festigung der Regel, und jedes Modul schließt mit einem vollständigen Bewertungstest (`boss_level`) ab.

### 🇬🇧 In English
The Open Interactive Tajweed Curriculum provides an educational dataset consisting of **10 structured modules** and **50 JSON files**. Designed using a micro-learning pattern, each lesson alternates between bite-sized instructional concepts with audio references and immediate interactive quiz checkpoints. Every module concludes with a comprehensive "Boss Level" evaluation.

---

## ⚡ Direkte Online-Abrufmethoden (Direct Fetch Endpoints)

Sie können diese JSON-Datensätze direkt über zwei zuverlässige Endpunkte abrufen, ohne das Repository herunterladen zu müssen:

### 1. Über den Raw-GitHub-Server (Raw GitHub API)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Beispiel:**
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 2. Über das schnelle Verteilungsnetzwerk (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Beispiel:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 3. Dynamisches Gesamtverzeichnis (Dynamic Discovery Manifest)
Um alle Module und Dateien dynamisch aufzulisten, ohne URLs fest in Ihrer Anwendung zu hinterlegen:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json
```

---

## 📐 Datenstruktur (JSON Data Schemas)

### 1. Tägliche Lektionsdateien (Lesson Files: `01` bis `04`)
Jede Lektionsdatei ist ein JSON-Objekt mit einem `steps`-Array aus 10 abwechselnden Einträgen (5 Konzepte + 5 Fragen):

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

### 2. Abschlusstest-Dateien (Boss Level Files: `05_boss_level_*.json`)
Boss-Level-Dateien sind direkt als JSON-Array aus 10 Bewertungsfragen aufgebaut:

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

---

## 💻 Fertige Code-Beispiele zum Abruf (Ready Code Snippets)

### 📱 Flutter / Dart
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

### 🌐 JavaScript / TypeScript / Node.js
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

### 🐍 Python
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

---

## 🗂️ Verzeichnis der Module und Dateien (Directory Structure Index)

| # | Modul (Module ID) | Deutscher Titel | English Title | Lektionsdateien (Lessons) |
|---|-------------------|-----------------|---------------|---------------------------|
| 1 | `01_Basics_and_Makharij` | Grundlagen und Artikulationsorte der Buchstaben | Basics & Articulations | 4 Lektionen + Boss Level |
| 2 | `02_Sifat_Al_Huroof` | Eigenschaften der Buchstaben | Letter Characteristics | 4 Lektionen + Boss Level |
| 3 | `03_Nun_Sakinah_and_Tanween` | Nun Sakinah und Tanwin | Nun Sakinah & Tanween | 4 Lektionen + Boss Level |
| 4 | `04_Meem_Sakinah_and_Mushaddadah` | Mim Sakinah und verdoppeltes Nun/Mim | Meem Sakinah Rules | 4 Lektionen + Boss Level |
| 5 | `05_Madd_Rules_Part_1` | Regeln des Madd (Teil 1) | Madd Rules (Part 1) | 4 Lektionen + Boss Level |
| 6 | `06_Madd_Rules_Part_2` | Regeln des Madd (Teil 2) | Madd Rules (Part 2) | 4 Lektionen + Boss Level |
| 7 | `07_Tafkheem_and_Tarqeeq` | Tafkhim und Tarqiq | Tafkheem & Tarqeeq | 4 Lektionen + Boss Level |
| 8 | `08_Relations_Between_Letters` | Beziehungen zwischen Buchstaben | Letter Relationships | 4 Lektionen + Boss Level |
| 9 | `09_Hamzat_and_Waqf` | Hamzahs und Waqf | Hamzah & Waqf | 4 Lektionen + Boss Level |
| 10 | `10_Maqtoo_Mawsool_and_Conclusion` | Maqtu, Mawsul und Abschluss | Maqtoo, Mawsool & Conclusion | 4 Lektionen + Boss Level |

## 📚 Anerkannte wissenschaftliche Quellen des Tajweed-Curriculums (Scholarly References)

Die wissenschaftlichen Inhalte zum Tajweed stützen sich auf die Überlieferung von Hafs nach Asim über den Weg der Schatibiyyah, basierend auf anerkannten klassischen Lehrtexten und Standardwerken:
1. **Al-Muqaddimah al-Dschazariyyah (Matn al-Dschazariyyah) [المقدمة الجزرية (متن الجزرية)]** — Imam Schams ad-Din Muhammad ibn Muhammad ibn al-Dschazari (gest. 833 n. H.).
2. **Tuhfat al-Atfal wal-Ghilman fi Tadschwid al-Quran [تحفة الأطفال والغلمان في تجويد القرآن]** — Scheich Sulayman ibn Husayn al-Dschamzuri (gest. nach 1198 n. H.).
3. **At-Tahdid fil-Itqan wat-Tasdid [التحديد في الإتقان والتسديد]** — Imam Abu Amr Uthman ibn Sa'id ad-Dani (gest. 444 n. H.).
4. **Ghayat al-Murid fi Ilm at-Tadschwid [غاية المريد في علم التجويد]** — Scheich Atiyyah Qabil Nasr.
5. **Haqq at-Tilawah [حق التلاوة]** — Scheich Husni Scheich Uthman.
6. **Ahkam Qira'at al-Quran al-Karim [أحكام قراءة القرآن الكريم]** — Scheich Mahmud Khalil al-Husari.

---

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme dessen, was in der Datei LICENSE genannt ist (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
