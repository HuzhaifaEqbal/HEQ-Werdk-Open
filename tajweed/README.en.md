> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📖 Interactive Tajweed Oasis — Developer & API Integration Guide
## (Interactive Tajweed Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Raw Endpoint:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/`  
> **Global Fast CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/`  
> **Format:** JSON (UTF-8) | **Total Modules:** 10 | **Total Files:** 50

---

## 🌍 Overview

The Open Interactive Tajweed Curriculum provides a practical, structured educational dataset consisting of **10 learning modules** and **50 JSON files**. Designed using a micro-learning pattern to make learning light and smooth, each lesson alternates between bite-sized concept cards (`concept`) with illustrative examples and audio references, followed immediately by an interactive quiz checkpoint (`question`) to reinforce the rule. Every module concludes with a comprehensive "Boss Level" evaluation (`boss_level`).

---

## ⚡ Direct Fetch Endpoints

You can consume these JSON datasets directly without downloading the repository using two reliable endpoints:

### 1. Via Raw GitHub API
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Example:**
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 2. Via Fast Distribution Network (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Example:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 3. Dynamic Discovery Manifest
To list all modules and files dynamically without hardcoding URLs in your app:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json
```

---

## 📐 JSON Data Schemas

### 1. Daily Lesson Files (`01` to `04`)
Each lesson file is a JSON Object with a `steps` array of 10 alternating items (5 concepts + 5 questions):

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Definition of the Science of Tajweed",
      "content": "In scholarly terminology, tajweed is articulating each letter from its precise articulation point and giving it its haqq and mustahaqq...",
      "example": "Reading (عَسَى) instead of (عَصَى) changes the meaning.",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "What is the technical definition of the science of tajweed according to scholars of Quranic recitation (qira'at)?",
      "options": [
        "Articulating each letter from its articulation point while giving it its permanent and temporary characteristics (haqq and mustahaqq).",
        "Beautifying the voice in reciting the Noble Quran and imitating famous reciters.",
        "Knowing the meanings of unfamiliar words in the Quran to make memorization easier.",
        "Reciting the Quran quickly while preserving the grammatical vowel endings."
      ],
      "correct_answer_index": 0,
      "explanation": "In scholarly terminology, tajweed is articulating each letter from its precise articulation point and giving it its haqq and mustahaqq."
    }
  ]
}
```

### 2. Boss Level Files (`05_boss_level_*.json`)
Boss Level files are directly formatted as a JSON Array of 10 evaluation questions:

```json
[
  {
    "id": "q_makharij_01",
    "type": "multiple_choice",
    "question_text": "How many general articulation points of letters are agreed upon by the majority of tajweed scholars?",
    "options": [
      "Five articulation points",
      "Three articulation points",
      "Seventeen articulation points",
      "Four articulation points"
    ],
    "correct_answer_index": 0,
    "explanation": "There are five general articulation points: al-jawf, al-halq (the throat), al-lisan (the tongue), al-shafatan (the two lips), and al-khayshum (the nasal cavity)."
  }
]
```

---

## 💻 Ready Code Snippets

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

## 🗂️ Directory Structure Index

| # | Module ID | Topic Title | English Title | Lessons |
|---|-----------|-------------|---------------|---------|
| 1 | `01_Basics_and_Makharij` | Basics & Articulation Points of Letters | Basics & Articulations | 4 Lessons + Boss Level |
| 2 | `02_Sifat_Al_Huroof` | Characteristics of Letters | Letter Characteristics | 4 Lessons + Boss Level |
| 3 | `03_Nun_Sakinah_and_Tanween` | Nun Sakinah & Tanween | Nun Sakinah & Tanween | 4 Lessons + Boss Level |
| 4 | `04_Meem_Sakinah_and_Mushaddadah` | Meem Sakinah & Mushaddadah | Meem Sakinah Rules | 4 Lessons + Boss Level |
| 5 | `05_Madd_Rules_Part_1` | Rules of Madd (Part 1) | Madd Rules (Part 1) | 4 Lessons + Boss Level |
| 6 | `06_Madd_Rules_Part_2` | Rules of Madd (Part 2) | Madd Rules (Part 2) | 4 Lessons + Boss Level |
| 7 | `07_Tafkheem_and_Tarqeeq` | Tafkheem & Tarqeeq | Tafkheem & Tarqeeq | 4 Lessons + Boss Level |
| 8 | `08_Relations_Between_Letters` | Relationships Between Letters | Letter Relationships | 4 Lessons + Boss Level |
| 9 | `09_Hamzat_and_Waqf` | Hamzahs & Stopping (Waqf) | Hamzah & Waqf | 4 Lessons + Boss Level |
| 10 | `10_Maqtoo_Mawsool_and_Conclusion` | Al-Maqtoo', al-Mawsool & Conclusion | Maqtoo, Mawsool & Conclusion | 4 Lessons + Boss Level |

## 📚 Scholarly References for the Tajweed Curriculum

The scholarly content of this tajweed curriculum is derived in accordance with the narration of Hafs from 'Asim via the Shatibiyyah path, based on authoritative classical texts and foundational reference works:
1. **Al-Muqaddimah al-Jazariyyah (Matn al-Jazariyyah) (المقدمة الجزرية)** — Imam Shams al-Din Muhammad ibn Muhammad ibn al-Jazari (d. 833 AH).
2. **Tuhfat al-Atfal wal-Ghilman fi Tajweed al-Quran (تحفة الأطفال والغلمان في تجويد القرآن)** — Shaykh Sulayman ibn Husayn al-Jamzuri (d. after 1198 AH).
3. **Al-Tahdid fi al-Itqan wal-Tasdid (التحديد في الإتقان والتسديد)** — Imam Abu 'Amr 'Uthman ibn Sa'id al-Dani (d. 444 AH).
4. **Ghayat al-Murid fi 'Ilm al-Tajweed (غاية المريد في علم التجويد)** — Shaykh 'Atiyyah Qabil Nasr.
5. **Haqq al-Tilawah (حق التلاوة)** — Shaykh Husni Shaykh 'Uthman.
6. **Ahkam Qira'at al-Quran al-Karim (أحكام قراءة القرآن الكريم)** — Shaykh Mahmud Khalil al-Husari.

---

This content is licensed under CC BY-NC 4.0, except as noted in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
