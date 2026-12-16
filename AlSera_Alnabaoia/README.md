# واحة السيرة النبوية

> **المستودع:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **الرابط المباشر (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/`  
> **شبكة التوزيع (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/`  
> **المحتوى:** 8 أبواب زمنية تضم 59 درسًا | **الصيغة:** JSON (UTF-8)

---

## نظرة عامة

يعرض هذا المجلد سيرة النبي ﷺ في تسلسل زمني، مقسمة إلى **8 أبواب** تضم 59 درسًا. يبدأ المسار بأحوال مكة قبل البعثة والمولد والنشأة، ويمر بالهجرة وبناء المجتمع في المدينة والغزوات، وينتهي بحجة الوداع ووفاة النبي ﷺ.

يتكون كل درس من بطاقات شرح (`concept`) تذكر مصادرها من كتب السيرة المعتمدة (مثل سيرة ابن هشام والرحيق المختوم)، تليها أسئلة: اختيار من متعدد، وسيناريوهات، وملء فراغات، وترتيب أحداث.

ملفات الأبواب بالعربية. وتوجد ترجمات بالأسماء نفسها مع لاحقة اللغة: `.en.json` و`.de.json` و`.ru.json`، وكذلك للفهرس (`manifest.en.json` وغيره).

تفاصيل الحقول وطريقة إضافة المحتوى في [`Alle_md_File/README_data.md`](Alle_md_File/README_data.md)، وخطة الأبواب والدروس في [`Alle_md_File/seerah_path_plan.md`](Alle_md_File/seerah_path_plan.md).

---

## روابط الجلب

### 1. من GitHub مباشرة (Raw)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**أمثلة:**
* الباب 1 (المولد والنشأة):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
  ```
* الباب 4 (الهجرة وبناء المدينة):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/04_alhijra_wbina_almadina.json
  ```

### 2. عبر jsDelivr
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**مثال:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
```

### 3. الفهرس (manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json
```

---

## بنية البيانات

كل ملف باب مصفوفة من الدروس. مثال مختصر:

```json
[
  {
    "lesson_id": "01_makka_before_islam",
    "title": "مكة والبيت الحرام في زمن قريش",
    "steps": [
      {
        "type": "concept",
        "title": "مكانة مكة وقريش في جزيرة العرب",
        "content": "كانت مكة مركزاً تجارياً ودينياً بفضل الكعبة المشرفة ورحلتي الشتاء والصيف...",
        "sources": [
          {
            "book": "الرحيق المختوم - المباركفوري",
            "link": "https://shamela.ws/book/115/15"
          }
        ]
      },
      {
        "type": "question",
        "question_type": "scrambled_words",
        "question_text": "رتب أحداث تجديد بناء الكعبة الشريفة بالترتيب الصحيح:",
        "correct_order": [
          "سيل جارف يصدع جدران الكعبة",
          "اتفاق قريش على إعادة البناء بمال حلال",
          "الخلاف على من يضع الحجر الأسود",
          "تحكيم أول داخل وهو النبي الأمين ﷺ"
        ],
        "explanation": "أعادت قريش بناء الكعبة واختلفت في وضع الحجر الأسود حتى رأت محمداً ﷺ فرضيت بحكمه."
      }
    ]
  }
]
```

---

## أمثلة برمجية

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

## الأبواب

| الباب | الملف | العنوان | العنوان بالإنجليزية | عدد الدروس |
|---|---|---|---|---|
| 01 | `01_makka_w_wlada_alrasul.json` | مكة قبل البعثة والمولد والنشأة | Pre-Islamic Mecca, Birth & Upbringing | 8 |
| 02 | `02_alwahy_waldawa_fi_makka.json` | بدء الوحي والدعوة في مكة | Revelation & Meccan Call | 10 |
| 03 | `03_altamhid_lilhijra.json` | التمهيد للهجرة والبيعات | Preparations for Hijrah | 5 |
| 04 | `04_alhijra_wbina_almadina.json` | الهجرة وبناء المجتمع المدني | Migration & Establishing Medina | 8 |
| 05 | `05_tathbit_almujtama_waldifaa.json` | تثبيت المجتمع والدفاع عن الرسالة | Defending the Message & Battles | 9 |
| 06 | `06_ittisaa_aldawa_wfath_makka.json` | اتساع الدعوة وفتح مكة | Spread of Islam & Mecca Conquest | 8 |
| 07 | `07_hajjat_alwadaa_walwufud.json` | عام الوفود وحجة الوداع | Delegations & Farewell Pilgrimage | 6 |
| 08 | `08_akhir_hayat_alrasul_wathar_alrisala.json` | آخر حياة النبي ﷺ وأثر الرسالة | Final Days & Enduring Legacy | 5 |
| **المجموع** | **8 ملفات** | | | **59** |

---

## الترخيص

هذا المحتوى مرخّص وفق رخصة CC BY-NC 4.0، باستثناء ما هو مذكور في ملف LICENSE (الخط، مواد الأطراف الأخرى، الهوية البصرية، الصور المجمّعة). التفاصيل في LICENSE وATTRIBUTION.md.
