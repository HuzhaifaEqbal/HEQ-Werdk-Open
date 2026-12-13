> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📜 Oasis of the Noble Prophetic Seerah — Developer & Data Integration Guide
## (Prophetic Seerah Interactive Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Link (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/`  
> **Structure:** 8 chronological chapters comprising 59 interactive lessons | **Format:** JSON (UTF-8)

---

## 🌍 Overview

### Overview (Translated from Arabic)
The Prophetic Seerah pathway offers an ordered chronological sequence of the life of the Prophet (peace and blessings be upon him), divided into **8 chronological chapters** (totaling 59 interactive lessons) starting from conditions in Makkah before prophethood, his birth, and his upbringing, continuing through the Hijrah, building Madinah, and the expeditions, up to the Farewell Pilgrimage and his passing ﷺ.
Each lesson includes explanation cards (`concept`) documented from verified Seerah sources (*Ibn Hisham* and *al-Rahiq al-Makhtum*), paired with interactive questions, scenarios, and event-ordering exercises to support understanding and retention.

### Summary
The Prophetic Seerah Curriculum offers a chronological educational pathway through the life of Prophet Muhammad ﷺ, structured across **8 historical chapters** containing 59 interactive lessons from pre-Islamic Makkah to the Farewell Pilgrimage and the passing of the Prophet ﷺ. Concept cards include historical citations, followed by interactive exercises.

---

## ⚡ Direct Endpoints

### 1. Via Raw GitHub API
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

### 2. Via Cloud CDN (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Example:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
```

### 3. Unified Index (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json
```

---

## 📐 Seerah Data Schema (JSON Schema)

Each chapter file contains an array of interactive lessons:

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

## 💻 Ready Code Snippets

### 📱 Flutter / Dart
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

### 🌐 JavaScript / TypeScript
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

### 🐍 Python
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

## 🗂️ Chronological Chapters Index

| Chapter (#) | File Name | Translated Arabic Title | English Title | Actual Lesson Count |
|---|---|---|---|---|
| 01 | `01_makka_w_wlada_alrasul.json` | Makkah Before Prophethood, Birth, and Upbringing | Pre-Islamic Makkah, Birth & Upbringing | 8 lessons |
| 02 | `02_alwahy_waldawa_fi_makka.json` | Beginning of Revelation and the Call in Makkah | Revelation & Makkan Call | 10 lessons |
| 03 | `03_altamhid_lilhijra.json` | Preparation for the Hijrah and the Pledges | Preparations for Hijrah | 5 lessons |
| 04 | `04_alhijra_wbina_almadina.json` | The Hijrah and Building the Community in Madinah | Hijrah & Establishing Madinah | 8 lessons |
| 05 | `05_tathbit_almujtama_waldifaa.json` | Strengthening the Community and Defending the Message | Defending the Message & Battles | 9 lessons |
| 06 | `06_ittisaa_aldawa_wfath_makka.json` | Expansion of the Call and the Conquest of Makkah | Spread of Islam & Conquest of Makkah | 8 lessons |
| 07 | `07_hajjat_alwadaa_walwufud.json` | The Year of Delegations and the Farewell Pilgrimage | Delegations & Farewell Pilgrimage | 6 lessons |
| 08 | `08_akhir_hayat_alrasul_wathar_alrisala.json` | Final Days of the Prophet ﷺ and the Impact of the Message | Final Days & Enduring Legacy | 5 lessons |
| **Total** | **8 files** | **Complete Prophetic Seerah Pathway** | **Complete Seerah Pathway** | **59 lessons** |

---

This content is licensed under CC BY-NC 4.0, except as noted in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
