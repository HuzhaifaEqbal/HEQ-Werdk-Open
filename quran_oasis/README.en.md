> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Quran Oasis: short memorization lessons

Quran Oasis (`quran_oasis/`) is an open set of short memorization (hifz) lessons for the whole Mushaf: 30 ajzaa, 114 surahs, 1,137 nodes and 13,138 activities. Each node covers a few ayahs and holds fill-in-the-blank and next-ayah activities for them.

- Repository: [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- Raw files: `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/`
- CDN (jsDelivr): `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/`
- Script: Uthmani script of the Mushaf
- Format: JSON (UTF-8)
- Node-by-node map: [STRUCTURE_MAP.en.md](./STRUCTURE_MAP.en.md)
- Suggested quiz and review algorithms: [RECOMMENDED_ALGORITHMS.en.md](./RECOMMENDED_ALGORITHMS.en.md)

## How the nodes are built

The nodes were cut by the project's own chunking rules, so the number of nodes per surah and the length of each node vary.

You can use the nodes as they are, or split the ayahs differently to suit your app. Each node is a separate file, so an app can fetch one node at a time instead of downloading the whole set.

Tafseer is not stored in the node files, to avoid duplicating it. An app can fetch it on demand from a Tafseer API of its choice. In the examples below, `your_API_ForTafseer` is a placeholder for that API; the repository does not provide one.

> **Rule on the Quran text:** no activity scrambles or reorders the words or ayahs of the Quran, out of respect for the words of Allah. The activities are limited to filling in a missing word in its place and recognising the next ayah.

## Languages

Every node file exists in four versions in the same folder:

| File | Language of the node texts |
|---|---|
| `node_112_01.json` | Arabic |
| `node_112_01.en.json` | English |
| `node_112_01.de.json` | German |
| `node_112_01.ru.json` | Russian |

The translated files have the same activities as the Arabic file. Only the node texts are translated: the title, the surah theme and the tutor notes. Quran words (answer options and ayah text) stay in Arabic in every language. The manifest also exists as `manifest.json`, `manifest.en.json`, `manifest.de.json` and `manifest.ru.json`.

## How to fetch

### GitHub raw files
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
Examples:
* First node of Surat an-Naba' (Juz 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_078_01.json
  ```
* Surat al-Ikhlas (Juz 30), English version:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_112_01.en.json
  ```

### jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
Example:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json
```

### Manifest
The manifest lists every juz folder with its surah range, node count and activity count.
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json
```

## Node format

Example from `juz_30/node_112_01.en.json` (shortened; the file has 9 activities):

```json
{
  "nodeId": "node_112_01",
  "title": "Surat al-Ikhlas: The Attributes of the Most Merciful and the Oneness of Essence and Attributes",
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
    "surahName": "al-Ikhlas",
    "juz": 30,
    "theme": "Describing Allah the Exalted and His pure oneness: the One, the Self-Sufficient Master, far above having a son or a father, an equal or a like"
  }
}
```

Activity types:

| `type` | What the learner does |
|---|---|
| `fill_in_the_blank` | Picks the missing word at `missingWordPosition` in ayah `ayahNumber` from `options`. The right answer is `options[0]`, so shuffle the options before showing them. The position counts from 1 over the words of `text_uthmani`: split on any whitespace (the ayah number is separated by a no-break space, U+00A0), drop the ayah number, and join a pause mark (such as ۖ ۗ ۞) to the word before it; at the start of the ayah it is dropped. |
| `next_ayah` | Picks the ayah that follows `currentAyahNumber`; the wrong choices are given as ayah numbers (`wrongOptionsAyahNumbers`). |
| `voice_challenge` | Recites a whole surah from memory. Used once, in `juz_30/node_078_09_voice.json` (Surat an-Naba'). |

Notes on `tutorContext`:
- In most node files it is an object with `surahName`, `juz` and `theme` (a short summary of the passage).
- In most files of Juz 30 it is a single text instead of an object.
- Some files have no `tutorContext` (Juz 25, part of Juz 26). In the voice challenge file the guidance text sits inside the activity.

## Code examples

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

## Ajzaa

Counts are taken from `manifest.json`. Surah ranges give the first and last surah in the folder.

| Juz | Folder | Surahs | Nodes | Activities |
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
| 20 | `juz_20/` | 27 - 29 | 31 | 311 |
| 21 | `juz_21/` | 29 - 33 | 34 | 322 |
| 22 | `juz_22/` | 33 - 36 | 34 | 304 |
| 23 | `juz_23/` | 36 - 39 | 65 | 649 |
| 24 | `juz_24/` | 39 - 41 | 33 | 317 |
| 25 | `juz_25/` | 41 - 45 | 42 | 450 |
| 26 | `juz_26/` | 46 - 50 | 35 | 450 |
| 27 | `juz_27/` | 51 - 57 | 45 | 979 |
| 28 | `juz_28/` | 58 - 66 | 41 | 759 |
| 29 | `juz_29/` | 67 - 77 | 84 | 1,214 |
| 30 | `juz_30/` | 78 - 114 | 108 | 1,542 |
| **Total** | | **114 surahs** | **1,137** | **13,138** |

Juz 30 counts include the voice challenge file (`node_078_09_voice.json`, one activity) next to its 107 memorization nodes.

## Licence

This content is licensed under CC BY-NC 4.0, except as noted in `LICENSE` (font, third-party materials, visual identity, compiled images). See `LICENSE` and `ATTRIBUTION.md` for details.
