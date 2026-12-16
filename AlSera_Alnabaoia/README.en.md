> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Prophetic Seerah lessons

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Raw link:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/`  
> **Content:** 8 chronological chapters with 59 lessons | **Format:** JSON (UTF-8)

---

## Overview

This folder presents the life of the Prophet ﷺ in chronological order, divided into **8 chapters** with 59 lessons. The path starts with conditions in Makkah before prophethood, his birth and upbringing, continues through the Hijrah, building the community in Madinah and the expeditions, and ends with the Farewell Pilgrimage and the passing of the Prophet ﷺ.

Each lesson consists of explanation cards (`concept`) that cite established Seerah sources (such as *Ibn Hisham* and *al-Rahiq al-Makhtum*), followed by questions: multiple choice, scenarios, fill in the blanks, and putting events in order.

The chapter files are in Arabic. Translations use the same names with a language suffix: `.en.json`, `.de.json` and `.ru.json`; the same applies to the manifest (`manifest.en.json` and so on).

Field details and how to add content are in [`Alle_md_File/README_data.en.md`](Alle_md_File/README_data.en.md); the chapter and lesson plan is in [`Alle_md_File/seerah_path_plan.en.md`](Alle_md_File/seerah_path_plan.en.md).

---

## How to fetch

### 1. From GitHub (raw)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Examples:**
* Chapter 1 (Birth and Upbringing):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
  ```
* Chapter 4 (The Hijrah and Building Madinah):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/04_alhijra_wbina_almadina.json
  ```

### 2. Through jsDelivr
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Example:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
```

### 3. Manifest
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json
```

---

## Data format

Each chapter file is an array of lessons. A short example:

```json
[
  {
    "lesson_id": "01_makka_before_islam",
    "title": "Makkah and the Sacred House in the Time of Quraysh",
    "steps": [
      {
        "type": "concept",
        "title": "The Status of Makkah and Quraysh in the Arabian Peninsula",
        "content": "Makkah was a commercial and religious center thanks to the Noble Ka'bah and the winter and summer trade journeys...",
        "sources": [
          {
            "book": "Al-Rahiq al-Makhtum (The Sealed Nectar) - al-Mubarakfuri",
            "link": "https://shamela.ws/book/115/15"
          }
        ]
      },
      {
        "type": "question",
        "question_type": "scrambled_words",
        "question_text": "Arrange the events of rebuilding the Noble Ka'bah in the correct chronological order:",
        "correct_order": [
          "A sweeping flood cracks the walls of the Ka'bah",
          "Quraysh agree to rebuild using lawful funds",
          "A dispute arises over who will place the Black Stone",
          "Accepting the arbitration of the first to enter, the trustworthy Prophet ﷺ"
        ],
        "explanation": "Quraysh rebuilt the Ka'bah and disputed over placing the Black Stone until they saw Muhammad ﷺ and accepted his arbitration."
      }
    ]
  }
]
```

---

## Code examples

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class SeerahService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia';

  // 1. Fetch Dynamic Manifest
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah manifest');
  }

  // 2. Fetch Specific Seerah Chapter
  static Future<List<dynamic>> fetchChapter(String chapterFile) async {
    final response = await http.get(Uri.parse('$baseUrl/$chapterFile'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah chapter: $chapterFile');
  }
}
```

### JavaScript / TypeScript
```typescript
const SEERAH_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia';

async function getSeerahChapter(chapterFile: string) {
  const response = await fetch(`${SEERAH_BASE_URL}/${chapterFile}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Example usage:
getSeerahChapter('01_makka_w_wlada_alrasul.json')
  .then(lessons => console.log('Loaded lessons count:', lessons.length));
```

### Python
```python
import requests

SEERAH_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia"

def fetch_seerah_chapter(chapter_file: str) -> list:
    url = f"{SEERAH_BASE_URL}/{chapter_file}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Example:
chapter = fetch_seerah_chapter("04_alhijra_wbina_almadina.json")
print("Total lessons in migration chapter:", len(chapter))
```

---

## Chapters

| Chapter | File | Title | Lessons |
|---|---|---|---|
| 01 | `01_makka_w_wlada_alrasul.json` | Makkah Before Prophethood, Birth, and Upbringing | 8 |
| 02 | `02_alwahy_waldawa_fi_makka.json` | Beginning of Revelation and the Call in Makkah | 10 |
| 03 | `03_altamhid_lilhijra.json` | Preparation for the Hijrah and the Pledges | 5 |
| 04 | `04_alhijra_wbina_almadina.json` | The Hijrah and Building the Community in Madinah | 8 |
| 05 | `05_tathbit_almujtama_waldifaa.json` | Strengthening the Community and Defending the Message | 9 |
| 06 | `06_ittisaa_aldawa_wfath_makka.json` | Expansion of the Call and the Conquest of Makkah | 8 |
| 07 | `07_hajjat_alwadaa_walwufud.json` | The Year of Delegations and the Farewell Pilgrimage | 6 |
| 08 | `08_akhir_hayat_alrasul_wathar_alrisala.json` | Final Days of the Prophet ﷺ and the Impact of the Message | 5 |
| **Total** | **8 files** | | **59** |

---

## Licence

This content is licensed under CC BY-NC 4.0, except as noted in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
