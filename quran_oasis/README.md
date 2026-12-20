# واحة القرآن: دروس حفظ قصيرة

واحة القرآن (`quran_oasis/`) مجموعة مفتوحة من دروس الحفظ القصيرة تغطي المصحف كاملاً: 30 جزءاً و114 سورة و1,137 عقدة و13,133 نشاطاً. تغطي كل عقدة بضع آيات، وتضم أنشطة ملء الفراغ ومعرفة الآية التالية الخاصة بها.

- المستودع: [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- الملفات الخام: `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/`
- شبكة التوزيع (jsDelivr): `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/`
- الرسم: الرسم العثماني للمصحف
- الصيغة: JSON (UTF-8)
- خريطة العقد: [STRUCTURE_MAP.md](./STRUCTURE_MAP.md)
- خوارزميات مقترحة للاختبار والمراجعة: [RECOMMENDED_ALGORITHMS.md](./RECOMMENDED_ALGORITHMS.md)

## طريقة بناء العقد

قُسّمت العقد وفق قواعد التقسيم الخاصة بالمشروع، لذلك يختلف عدد العقد في كل سورة وطول كل عقدة.

يمكن استخدام العقد كما هي، أو تقسيم الآيات بطريقة أخرى تناسب التطبيق. كل عقدة ملف مستقل، فيستطيع التطبيق جلب عقدة واحدة في كل مرة بدلاً من تحميل المجموعة كلها.

لا يُخزَّن التفسير داخل ملفات العقد تجنباً للتكرار، ويمكن للتطبيق جلبه عند الحاجة من واجهة تفسير يختارها المطوّر. في الأمثلة أدناه يُستخدم الاسم `your_API_ForTafseer` بديلاً عن تلك الواجهة، والمستودع لا يوفّر واجهة تفسير.

> **ضابط النص القرآني:** لا يوجد أي نشاط يبعثر كلمات القرآن أو آياته أو يعيد ترتيبها، تعظيماً لكلام الله تعالى. تقتصر الأنشطة على ملء الكلمة الناقصة في موضعها ومعرفة الآية التالية.

## اللغات

لكل ملف عقدة أربع نسخ في المجلد نفسه:

| الملف | لغة نصوص العقدة |
|---|---|
| `node_112_01.json` | العربية |
| `node_112_01.en.json` | الإنجليزية |
| `node_112_01.de.json` | الألمانية |
| `node_112_01.ru.json` | الروسية |

تحتوي الملفات المترجمة على الأنشطة نفسها الموجودة في الملف العربي. المترجَم هو نصوص العقدة فقط: العنوان وموضوع السورة وملاحظات المعلّم. أما ألفاظ القرآن (خيارات الإجابة ونص الآيات) فتبقى بالعربية في جميع اللغات. وللفهرس كذلك أربع نسخ: `manifest.json` و`manifest.en.json` و`manifest.de.json` و`manifest.ru.json`.

## طريقة الجلب

### ملفات GitHub الخام
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
أمثلة:
* العقدة الأولى من سورة النبأ (الجزء 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_078_01.json
  ```
* سورة الإخلاص (الجزء 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_112_01.json
  ```

### شبكة jsDelivr
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
مثال:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json
```

### الفهرس (manifest)
يذكر الفهرس كل مجلد جزء مع نطاق سوره وعدد عقده وعدد أنشطته.
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json
```

## بنية العقدة

مثال من `juz_30/node_112_01.json` (مختصر؛ في الملف 9 أنشطة):

```json
{
  "nodeId": "node_112_01",
  "title": "سورة الإخلاص: صفة الرحمن وتوحيد الذات والصفات",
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

أنواع الأنشطة:

| `type` | ما يفعله المتعلّم |
|---|---|
| `fill_in_the_blank` | يختار من `options` الكلمة الناقصة في الموضع `missingWordPosition` من الآية `ayahNumber`. الجواب الصحيح هو `options[0]`، فاخلط الخيارات قبل عرضها. يُعدّ الموضع من 1 على كلمات `text_uthmani`: قسّم الآية على أي مسافة (رقم الآية مفصول بمسافة غير منكسرة U+00A0)، واحذف رقم الآية، وضُمّ علامة الوقف (مثل ۖ ۗ ۞) إلى الكلمة التي قبلها، وتُحذف إن جاءت في أول الآية. |
| `next_ayah` | يختار الآية التي تلي `currentAyahNumber`، والخيارات الخاطئة مذكورة بأرقام الآيات (`wrongOptionsAyahNumbers`). |
| `voice_challenge` | يتلو سورة كاملة من حفظه. يرد مرة واحدة في `juz_30/node_078_09_voice.json` (سورة النبأ). |

ملاحظات حول `tutorContext`:
- في أكثر ملفات العقد هو كائن فيه `surahName` و`juz` و`theme` (ملخص قصير لمقطع الآيات).
- في أكثر ملفات الجزء 30 هو نص واحد بدلاً من كائن.
- بعض الملفات لا تحتوي على `tutorContext` (الجزء 25 وبعض الجزء 26). وفي ملف التحدي الصوتي يأتي نص الإرشاد داخل النشاط نفسه.

## أمثلة برمجية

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

## الأجزاء

الأعداد مأخوذة من `manifest.json`. عمود السور يذكر أول سورة وآخر سورة في المجلد.

| الجزء | المجلد | السور | العقد | الأنشطة |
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
| 20 | `juz_20/` | 27 - 29 | 31 | 310 |
| 21 | `juz_21/` | 29 - 33 | 34 | 320 |
| 22 | `juz_22/` | 33 - 36 | 34 | 303 |
| 23 | `juz_23/` | 36 - 39 | 65 | 649 |
| 24 | `juz_24/` | 39 - 41 | 33 | 316 |
| 25 | `juz_25/` | 41 - 45 | 42 | 450 |
| 26 | `juz_26/` | 46 - 50 | 35 | 450 |
| 27 | `juz_27/` | 51 - 57 | 45 | 979 |
| 28 | `juz_28/` | 58 - 66 | 41 | 759 |
| 29 | `juz_29/` | 67 - 77 | 84 | 1,214 |
| 30 | `juz_30/` | 78 - 114 | 108 | 1,542 |
| **المجموع** | | **114 سورة** | **1,137** | **13,133** |

تشمل أعداد الجزء 30 ملف التحدي الصوتي (`node_078_09_voice.json`، نشاط واحد) إلى جانب 107 عقد حفظ.

## الترخيص

هذا المحتوى مرخّص وفق رخصة CC BY-NC 4.0، باستثناء ما هو مذكور في ملف LICENSE (الخط، مواد الأطراف الأخرى، الهوية البصرية، الصور المجمّعة). التفاصيل في LICENSE وATTRIBUTION.md.
