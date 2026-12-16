# الفقه والعبادات اليومية

يحتوي هذا المجلد على دروس فقه تفاعلية على **المذهب الشافعي** في الطهارة والصلاة والصيام، بصيغة JSON.

- **المستودع:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **الرابط الخام:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/`
- **رابط CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/`
- **المذهب:** الشافعي (القول المعتمد مع ذكر المصادر)
- **الصيغة:** JSON بترميز UTF-8
- **العدد:** 7 عقد و43 ملفاً مسجلة في `manifest.json`

## نظرة عامة

الدروس مقسمة إلى خطوات قصيرة. كل بطاقة شرح (`concept`) فيها نص واضح ومراجع من كتب الشافعية المعتمدة (مثل متن أبي شجاع وفتح القريب) مع روابطها في المكتبة الشاملة، وتليها أسئلة تطبيقية من واقع الحياة: اختيار من متعدد، وسيناريوهات، وملء فراغات، وترتيب خطوات، ومطابقة. وفي نهاية كل عقدة اختبار شامل (`boss_level`).

يمكن جلب ملفات الدروس مباشرة بصيغة JSON واستعمالها في أي تطبيق.

## اللغات

الملف العربي هو الأصل. بجانب كل ملف نسخ مترجمة بأسماء `.en.json` و`.de.json` و`.ru.json`، والعناوين المترجمة موجودة في `manifest.en.json` و`manifest.de.json` و`manifest.ru.json`.

## طرق الجلب

### 1. عبر GitHub الخام
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**أمثلة:**
* الطهارة، الدرس الأول:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/01_Taharah/01_water_and_purity.json
  ```
* الصلاة، المستوى الأول، الدرس الأول:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/02_Salah/level_1/01_prayer_times_and_adhan.json
  ```

### 2. عبر jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**مثال:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/01_fasting_definition_and_conditions.json
```

### 3. الفهرس (manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json
```

## صيغة البيانات

### 1. بطاقة شرح مع المصادر
```json
{
  "type": "concept",
  "title": "أنواع المياه وحكم كل نوع",
  "content": "تنقسم المياه في الفقه الشافعي إلى أربعة أقسام...",
  "example": "الماء الذي يُجمع من المطر أو مياه العيون والآبار يُعد ماءً مطلقاً...",
  "image_url": "https://your-cdn-assets.com/tahara/water_types.png",
  "sources": [
    {
      "book": "متن أبي شجاع (غاية الاختصار)",
      "link": "https://shamela.ws/book/9780/1"
    },
    {
      "book": "فتح القريب المجيب في شرح ألفاظ التقريب",
      "link": "https://shamela.ws/book/9780"
    }
  ]
}
```

### 2. سؤال سيناريو
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "توضأ أحمد بماء وُضع فيه زعفران وورد كثير، فتغير لونه ورائحته تغيراً تاماً...",
  "question_text": "ما حكم صحة طهارة أحمد ووضوئه بهذا الماء في المذهب الشافعي؟",
  "options": [
    "لا يصح وضوؤه لأنه ماء طاهر غير مطهر تغير بمخالط طاهر استغنى الماء عنه.",
    "يصح وضوؤه لأن التغير حصل بمادة طاهرة مباركة.",
    "يصح وضوؤه مع الكراهة التنزيهية.",
    "باطل ويعاقب عليه شرعاً."
  ],
  "correct_answer_index": 0,
  "explanation": "الماء المتغير بمخالط طاهر تغيراً يمنع إطلاق اسم الماء عليه طاهر في نفسه غير مطهر لغيره."
}
```

### 3. سؤال ملء الفراغات (بالسحب والإفلات)
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "الماء القليل ينجس بمجرد ___ النجاسة، بينما الماء الكثير لا ينجس إلا بـ ___ أحد أوصافه.",
  "correct_words": ["ملاقاة", "تغير"],
  "distractors": ["انفصال", "ركود"],
  "explanation": "القاعدة الفقهية تقتضي التفرقة بين القليل والكثير بملاقاة النجاسة أو تغير الوصف."
}
```

الوصف الكامل للحقول وأنواع الأسئلة في [STRUCTURE_MAP.md](STRUCTURE_MAP.md).

## أمثلة برمجية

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

## العقد والملفات

| العقدة | المسار | عدد الملفات | المحتوى |
|--------|--------|-------------|---------|
| **الطهارة** | `01_Taharah/` | 6 ملفات | المياه، الوضوء، النواقض، الغسل، التيمم، والاختبار الشامل |
| **الصلاة (المستوى 1)** | `02_Salah/level_1/` | 6 ملفات | المواقيت، الشروط، الأركان، السنن، المبطلات، والاختبار الشامل |
| **الصلاة (المستوى 2)** | `02_Salah/level_2/` | 6 ملفات | الجماعة، المسافر، الجمعة، الجنائز والعيدين، السهو، والاختبار الشامل |
| **الصيام (المستوى 1)** | `04_Sawm/level_1/` | 6 ملفات | الشروط، الرؤية، النية والأركان، السنن، المفطرات، والاختبار الشامل |
| **الصيام (المستوى 2)** | `04_Sawm/level_2/` | 7 ملفات | الأعذار، الكفارة، النوافل والمحرم، الاعتكاف، النذر، الاختبار الشامل، وملحق إثرائي |

يحتوي المجلد أيضاً على `03_Zakah/` (الزكاة) و`05_Hajj/` (الحج والعمرة)، في كل منهما 6 ملفات (5 دروس واختبار ختامي)، مسجلة في `manifest.json` ومترجمة إلى الإنجليزية والألمانية والروسية.

## الترخيص

هذا المحتوى مرخّص وفق رخصة CC BY-NC 4.0، باستثناء ما هو مذكور في ملف LICENSE (الخط، مواد الأطراف الأخرى، الهوية البصرية، الصور المجمّعة). التفاصيل في LICENSE وATTRIBUTION.md.
