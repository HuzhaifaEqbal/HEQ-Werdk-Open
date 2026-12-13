> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Quran Oasis — Developer & Micro-Hifz Data Integration Guide
## (Quran Oasis Micro-Hifz Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Raw URL:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/`  
> **Script & Orthography:** Uthmanic Mushaf Script  
> **Core Rule:** **STRICTLY NO SCRAMBLING**  
> **Format:** JSON (UTF-8)  
> **Full Activity Map:** [STRUCTURE_MAP.en.md](./STRUCTURE_MAP.en.md) (13,188 interactive activities covering all 30 Ajzaa)  
> **Recommended Quiz & Retention Algorithms:** [RECOMMENDED_ALGORITHMS.en.md](./RECOMMENDED_ALGORITHMS.en.md)

---

## Overview

### How to Use Quranic Nodes

The nodes in this repository are structured according to the project's chunking algorithms; therefore, the number of nodes and the length of each node are not fixed across all Surahs and lessons.

Developers can use the provided nodes as they are, or adapt the segmentation to match their application requirements and algorithms. Each node can be fetched independently in Flutter or any other framework instead of downloading all nodes at once.

For verse interpretations (Tafseer), applications can fetch them on demand via an API chosen by the developer rather than storing duplicated commentary inside the node files. In the illustrative examples below, `your_API_ForTafseer` is used as a placeholder for the developer's chosen Tafseer endpoint, not a bundled service provided by this repository.

> **Strict Islamic Legal Rule:** Any activity that scrambles or reorders the words or ayahs of the Noble Quran is strictly prohibited out of reverence for the sanctity of the speech of Allah Almighty. Approved activities are limited to in-place fill-in-the-blank exercises and identifying the next ayah.

---

## Direct Endpoints

### 1. Via GitHub Raw API
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
**Examples:**
* First node of Surat an-Naba' (Juz 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_078_01.json
  ```
* Node of Surat al-Ikhlas (Juz 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_112_01.json
  ```

### 2. Via jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
**Example:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json
```

### 3. Dynamic Discovery Manifest
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json
```

---

## JSON Node Schema

```json
{
  "nodeId": "node_112_01",
  "title": "Surat al-Ikhlas: The Attribute of the Most Merciful and Pure Monotheism in Essence and Attributes",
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
    "surahName": "الإخلاص",
    "juz": 30,
    "theme": "بيان صفة الله تعالى وتوحيده الخالص: الأحد الصمد المنزه عن الولد والوالد والمكافئ والمثيل"
  }
}
```

> **Notes on Node Structure and `tutorContext`:**
> - The core field in `tutorContext` is `theme`, which provides a concise thematic overview of the passage; some files also include descriptive fields such as `surahName` and `juz`.
> - Voice challenge files (such as `node_078_09_voice.json`) follow a dedicated `voice_challenge` structure, with guidance embedded directly inside the activity itself.
> - Verse interpretations (Tafseer) are not stored inside node files in order to avoid duplication and allow developers to choose their preferred external Tafseer API.

---

## Ready Code Snippets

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

---

## Ajzaa & Surahs Index

| Juz | Path | Surah Range | Approved Files | Activity Types |
|---|---|---|---|---|
| **Juz 'Amma (Juz 30)** | `juz_30/` | Surah 78 (An-Naba') to Surah 114 (An-Nas) | 108 files (107 memorization nodes + 1 voice challenge) | Fill-in-the-blank + next-ayah recall + voice challenge |
| **Juz Tabarak (Juz 29)** | `juz_29/` | Surah 67 (Al-Mulk) to Surah 77 (Al-Mursalat) | 84 nodes | Fill-in-the-blank + next-ayah recall |
| **Juz Alif-Lam-Meem (Juz 1)** | `juz_01/` | Surah 1 (Al-Fatihah) and beginning of Surah 2 (Al-Baqarah) | 30 nodes | Fill-in-the-blank + next-ayah recall |

> **Notice:** Remaining Juz folders in the repository are work-in-progress drafts not listed in the official index until their review and verification are complete.

---

This content is licensed under CC BY-NC 4.0, except as noted in `LICENSE` (font, third-party materials, visual identity, compiled images). See `LICENSE` and `ATTRIBUTION.md` for details.
