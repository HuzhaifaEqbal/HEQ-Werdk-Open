# التجويد

يحتوي هذا المجلد على منهج تجويد تفاعلي من **10 أبواب** و**50 ملف JSON**.

- **المستودع:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **الرابط الخام:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/`
- **رابط CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/`
- **الصيغة:** JSON بترميز UTF-8
- **العدد:** 10 أبواب و50 ملفاً

## نظرة عامة

الدروس مقسمة إلى خطوات قصيرة. تبدأ كل فقرة ببطاقة مفهوم (`concept`) فيها شرح وأمثلة ومقطع صوتي للتلاوة، ويليها مباشرة سؤال تفاعلي (`question`) لتثبيت الحكم. وينتهي كل باب باختبار شامل (`boss_level`).

## اللغات

الملف العربي هو الأصل. بجانب كل ملف نسخ مترجمة بأسماء `.en.json` و`.de.json` و`.ru.json`، والعناوين المترجمة موجودة في `manifest.en.json` و`manifest.de.json` و`manifest.ru.json`.

## طرق الجلب

يمكن جلب الملفات مباشرة دون تنزيل المستودع.

### 1. عبر GitHub الخام
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**مثال:**
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 2. عبر jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**مثال:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 3. الفهرس (manifest)
لعرض كل الأبواب والملفات دون كتابة الروابط يدوياً في التطبيق:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json
```

## صيغة البيانات

### 1. ملفات الدروس (`01` إلى `04`)
كل ملف درس كائن JSON فيه مصفوفة `steps` تتناوب فيها بطاقات المفهوم والأسئلة. عدد الخطوات 8 أو 10 (4 أو 5 مفاهيم، ومثلها أسئلة):

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "تعريف علم التجويد",
      "content": "التجويد اصطلاحاً هو إخراج كل حرف من مخرجه الدقيق، وإعطاؤه حقه ومستحقه...",
      "example": "قراءة (عَسَى) بدلاً من (عَصَى) هو تغيير للمعنى.",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "ما هو التعريف الاصطلاحي لعلم التجويد عند علماء القراءات؟",
      "options": [
        "إخراج كل حرف من مخرجه مع إعطائه حقه ومستحقه من الصفات.",
        "تحسين الصوت بتلاوة القرآن الكريم ومحاكاة القراء المشهورين.",
        "معرفة معاني الكلمات الغريبة في القرآن لتسهيل الحفظ.",
        "قراءة القرآن بسرعة مع الحفاظ على الحركات الإعرابية."
      ],
      "correct_answer_index": 0,
      "explanation": "التجويد اصطلاحاً هو إخراج كل حرف من مخرجه الدقيق وإعطاؤه حقه ومستحقه."
    }
  ]
}
```

### 2. ملفات الاختبار الشامل (`05_boss_level_*.json`)
ملف الاختبار الشامل مصفوفة JSON مباشرة فيها 10 أسئلة:

```json
[
  {
    "id": "q_makharij_01",
    "type": "multiple_choice",
    "question_text": "كم عدد مخارج الحروف العامة المتفق عليها عند جمهور علماء التجويد؟",
    "options": ["خمسة مخارج", "ثلاثة مخارج", "سبعة عشر مخرجاً", "أربعة مخارج"],
    "correct_answer_index": 0,
    "explanation": "المخارج العامة خمسة: الجوف، الحلق، اللسان، الشفتان، الخيشوم."
  }
]
```

الوصف الكامل للحقول وقائمة الملفات في [STRUCTURE_MAP.md](STRUCTURE_MAP.md).

## أمثلة برمجية

### Flutter / Dart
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

### JavaScript / TypeScript / Node.js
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

### Python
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

## الأبواب

| # | المعرّف | العنوان بالعربية | English Title | الملفات |
|---|---------|------------------|---------------|---------|
| 1 | `01_Basics_and_Makharij` | أساسيات ومخارج الحروف | Basics & Articulations | 4 دروس + اختبار شامل |
| 2 | `02_Sifat_Al_Huroof` | صفات الحروف | Letter Characteristics | 4 دروس + اختبار شامل |
| 3 | `03_Nun_Sakinah_and_Tanween` | النون الساكنة والتنوين | Nun Sakinah & Tanween | 4 دروس + اختبار شامل |
| 4 | `04_Meem_Sakinah_and_Mushaddadah` | الميم الساكنة والمشددة | Meem Sakinah Rules | 4 دروس + اختبار شامل |
| 5 | `05_Madd_Rules_Part_1` | أحكام المد (الجزء 1) | Madd Rules (Part 1) | 4 دروس + اختبار شامل |
| 6 | `06_Madd_Rules_Part_2` | أحكام المد (الجزء 2) | Madd Rules (Part 2) | 4 دروس + اختبار شامل |
| 7 | `07_Tafkheem_and_Tarqeeq` | التفخيم والترقيق | Tafkheem & Tarqeeq | 4 دروس + اختبار شامل |
| 8 | `08_Relations_Between_Letters` | العلاقات بين الحروف | Letter Relationships | 4 دروس + اختبار شامل |
| 9 | `09_Hamzat_and_Waqf` | الهمزات والوقف | Hamzah & Waqf | 4 دروس + اختبار شامل |
| 10 | `10_Maqtoo_Mawsool_and_Conclusion` | المقطوع والموصول والخاتمة | Maqtoo, Mawsool & Conclusion | 4 دروس + اختبار شامل |

## المصادر

المحتوى العلمي على رواية حفص عن عاصم من طريق الشاطبية، ويستند إلى المتون والكتب المعتمدة:
1. **المقدمة الجزرية (متن الجزرية)**: الإمام شمس الدين محمد بن محمد بن الجزري (ت 833 هـ).
2. **تحفة الأطفال والغلمان في تجويد القرآن**: الشيخ سليمان بن حسين الجمزوري (ت بعد 1198 هـ).
3. **التحديد في الإتقان والتسديد**: الإمام أبو عمرو عثمان بن سعيد الداني (ت 444 هـ).
4. **غاية المريد في علم التجويد**: الشيخ عطية قابل نصر.
5. **حق التلاوة**: الشيخ حسني شيخ عثمان.
6. **أحكام قراءة القرآن الكريم**: الشيخ محمود خليل الحصري.

## الترخيص

هذا المحتوى مرخّص وفق رخصة CC BY-NC 4.0، باستثناء ما هو مذكور في ملف LICENSE (الخط، مواد الأطراف الأخرى، الهوية البصرية، الصور المجمّعة). التفاصيل في LICENSE وATTRIBUTION.md.
