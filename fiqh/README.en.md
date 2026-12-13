> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# ⚖️ Oasis of Fiqh and Daily Worship — Developer & Data Integration Guide
## (Interactive Fiqh & Worship Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Raw Endpoint:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/`  
> **Global Fast CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/`  
> **Jurisprudence School (Madhhab):** Shafi'i (relied-upon position in Shafi'i fiqh with documented sources)  
> **Format:** 100% UTF-8 JSON | **Total Nodes:** 5 | **Total Files:** 31

---

## 🌍 Overview

### 🇸🇦 Arabic Overview (Translated)
This Fiqh track provides an accessible, verified Islamic jurisprudence curriculum covering Taharah (purification), Salah (prayer), and Sawm (fasting) according to the **Shafi'i madhhab (school of law)**.
The lessons are structured using a micro-learning system: each explanation card (`concept`) contains clear texts and authoritative references from classical Shafi'i reference works (such as *Matn Abi Shuja'* and *Fath al-Qarib*), paired with interactive real-life questions and scenarios (multiple choice, case scenarios, step ordering), and each node concludes with a comprehensive challenge exam (`boss_level`).
You can fetch the lesson files directly as JSON and integrate them into your application with a single call.

### 🇬🇧 In English
The Interactive Fiqh & Daily Worship Curriculum is an open-access, verified Islamic jurisprudence educational dataset based on the authoritative **Shafi'i school of jurisprudence**. Built following the gamified micro-learning methodology, every lesson pairs concept cards—referenced with classical jurisprudential sources and electronic library links—with applied interactive questions (multiple choice, real-world case scenarios, fill-in-the-blanks, and step ordering), concluding with comprehensive Boss Level assessments.

---

## ⚡ Direct Endpoints

### 1. Via Raw GitHub Server (Raw GitHub API)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Examples:**
* Taharah Lesson 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/01_Taharah/01_water_and_purity.json
  ```
* Salah Level 1 Lesson 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/02_Salah/level_1/01_prayer_times_and_adhan.json
  ```

### 2. Via Cloud Distribution Network (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Example:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/01_fasting_definition_and_conditions.json
```

### 3. Unified Dynamic Index (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json
```

---

## 📐 JSON Schemas

### 1. Referenced Concept Step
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

### 2. Deductive / Scenario-Based Question Card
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

### 3. Drag-and-Drop Fill in the Blanks Card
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

---

## 💻 Ready Code Snippets

### 📱 Flutter / Dart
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

### 🌐 JavaScript / TypeScript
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

### 🐍 Python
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

---

## 🗂️ Nodes & Files Registry

| Node | Path | File Count | Curriculum Content |
|---|---|---|---|
| **Taharah (Purification)** | `01_Taharah/` | 6 files | Water, wudu (ablution), nullifiers, ghusl (full ritual bath), tayammum (dry ablution), and Boss Level |
| **Salah (Prayer) — Level 1** | `02_Salah/level_1/` | 6 files | Prayer times, conditions, pillars, sunnahs, nullifiers, and Boss Level |
| **Salah (Prayer) — Level 2** | `02_Salah/level_2/` | 6 files | Congregational prayer, traveler's prayer, Jumu'ah (Friday prayer), funerals and Eids, prostration of forgetfulness, and Boss Level |
| **Sawm (Fasting) — Level 1** | `04_Sawm/level_1/` | 6 files | Conditions, crescent sighting, intention and pillars, sunnahs, fast-breakers, and Boss Level |
| **Sawm (Fasting) — Level 2** | `04_Sawm/level_2/` | 7 files | Excuses, kaffarah (expiation), voluntary and prohibited days, i'tikaf (spiritual retreat in the mosque), nadhr (vows), Boss Level, and enrichment supplement |

---

This content is licensed under CC BY-NC 4.0, except as stated in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
