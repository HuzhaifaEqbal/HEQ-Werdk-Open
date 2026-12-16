> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Fiqh and daily worship

This folder holds interactive fiqh (Islamic jurisprudence) lessons according to the **Shafi'i madhhab**, covering Taharah (purification), Salah (prayer) and Sawm (fasting), in JSON format.

- **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Raw URL:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/`
- **CDN URL (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/`
- **Madhhab:** Shafi'i (the relied-upon position, with sources)
- **Format:** JSON, UTF-8
- **Size:** 7 nodes and 43 files listed in `manifest.json`

## Overview

The lessons are split into short steps. Each explanation card (`concept`) has a clear text and references to standard Shafi'i works (such as *Matn Abi Shuja'* and *Fath al-Qarib*) with links to al-Maktaba al-Shamela. The cards are followed by applied questions taken from daily life: multiple choice, scenarios, fill in the blanks, step ordering and matching. Each node ends with a comprehensive test (`boss_level`).

The lesson files can be fetched directly as JSON and used in any application.

## Languages

The Arabic file is the original. Next to each file there are translated versions named `.en.json`, `.de.json` and `.ru.json`. Translated titles are in `manifest.en.json`, `manifest.de.json` and `manifest.ru.json`.

## How to fetch

### 1. Raw GitHub
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Examples:**
* Taharah, lesson 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/01_Taharah/01_water_and_purity.json
  ```
* Salah, level 1, lesson 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/02_Salah/level_1/01_prayer_times_and_adhan.json
  ```

### 2. jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Example:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/01_fasting_definition_and_conditions.json
```

### 3. Manifest
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json
```

## Data format

### 1. Concept card with sources
```json
{
  "type": "concept",
  "title": "Types of Water and the Ruling of Each Type",
  "content": "Water in Shafi'i fiqh is divided into four categories...",
  "example": "Water collected from rain or from springs and wells is considered unrestricted purifying water (mutlaq)...",
  "image_url": "https://your-cdn-assets.com/tahara/water_types.png",
  "sources": [
    {
      "book": "Matn Abi Shuja' (Ghayat al-Ikhtisar) [متن أبي شجاع (غاية الاختصار)]",
      "link": "https://shamela.ws/book/9780/1"
    },
    {
      "book": "Fath al-Qarib al-Mujib fi Sharh Alfaz al-Taqrib [فتح القريب المجيب في شرح ألفاظ التقريب]",
      "link": "https://shamela.ws/book/9780"
    }
  ]
}
```

### 2. Scenario question
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "Ahmad performed wudu (ablution) with water into which a large amount of saffron and rose had been placed, completely altering its color and fragrance...",
  "question_text": "What is the ruling on the validity of Ahmad's purification and wudu with this water in the Shafi'i school?",
  "options": [
    "His wudu is not valid because it is pure water that is not purifying, having been altered by a pure substance that water can do without.",
    "His wudu is valid because the change occurred through a pure, blessed substance.",
    "His wudu is valid with mild dislike (karahah tanzihiyyah).",
    "It is invalid and he is legally punished for it."
  ],
  "correct_answer_index": 0,
  "explanation": "Water altered by a pure substance that water can do without, to a degree that prevents calling it simply water, is pure in itself but does not purify other things."
}
```

### 3. Fill in the blanks (drag and drop)
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "A small quantity of water becomes impure merely upon ___ impurity, whereas a large quantity of water does not become impure except by ___ one of its attributes.",
  "correct_words": ["contacting", "changing"],
  "distractors": ["separating from", "stagnating"],
  "explanation": "The jurisprudential rule distinguishes between small and large quantities of water by contact with impurity versus alteration of an attribute."
}
```

All fields and question types are described in [STRUCTURE_MAP.en.md](STRUCTURE_MAP.en.md).

## Code examples

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class FiqhService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh';

  // 1. Fetch Dynamic Manifest
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Fiqh manifest');
  }

  // 2. Fetch Specific Fiqh Node Lesson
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

// Example usage:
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

# Example:
data = fetch_fiqh_file("04_Sawm/level_1", "01_fasting_definition_and_conditions.json")
print("Lesson title:", data['steps'][0]['title'])
```

## Nodes and files

| Node | Path | Files | Content |
|------|------|-------|---------|
| **Taharah (purification)** | `01_Taharah/` | 6 files | Water, wudu (ablution), nullifiers, ghusl (full ritual bath), tayammum (dry ablution), and the final test |
| **Salah (prayer), level 1** | `02_Salah/level_1/` | 6 files | Prayer times, conditions, pillars, sunnahs, nullifiers, and the final test |
| **Salah (prayer), level 2** | `02_Salah/level_2/` | 6 files | Congregational prayer, traveler's prayer, Jumu'ah (Friday prayer), funerals and Eids, prostration of forgetfulness, and the final test |
| **Sawm (fasting), level 1** | `04_Sawm/level_1/` | 6 files | Conditions, crescent sighting, intention and pillars, sunnahs, things that break the fast, and the final test |
| **Sawm (fasting), level 2** | `04_Sawm/level_2/` | 7 files | Excuses, kaffarah (expiation), voluntary and prohibited days, i'tikaf (retreat in the mosque), nadhr (vows), the final test, and an enrichment supplement |

The folder also contains `03_Zakah/` (zakah) and `05_Hajj/` (Hajj and Umrah), with 6 files each (5 lessons and a final test). Both are listed in `manifest.json` and translated into English, German and Russian.

## Licence

This content is licensed under CC BY-NC 4.0, except as stated in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
