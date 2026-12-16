# الأربعون النووية

يحتوي هذا المجلد على أحاديث **الأربعين النووية** للإمام يحيى بن شرف النووي رحمه الله في ملفات JSON.
لكل حديث: المتن العربي مشكولاً، والتخريج، والحكم، وسلسلة الإسناد (`isnadChain`) من شيخ صاحب المصدر إلى الصحابي، وموضوعات فقهية، وشرح موجز، وفوائد تربوية.

- **المستودع:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **الرابط المباشر (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/`
- **jsDelivr CDN:** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/`
- **الصيغة:** JSON بترميز UTF-8
- **عدد الأحاديث:** 40

## عدد الأحاديث

يضم هذا الإصدار **40 حديثاً** (من 1 إلى 40)، في ملف واحد مجمّع وفي 4 دفعات (10 أحاديث في كل دفعة). المتن المشهور للأربعين النووية فيه 42 حديثاً، والحديثان 41 و42 قيد المراجعة الحديثية، ويُضافان إلى المستودع بعد اكتمالها.

## الملفات

| الملف | المحتوى |
|---|---|
| `nawawi_40_complete.json` | الأحاديث 1–40 في ملف واحد |
| `nawawi_40_batch_01.json` | الأحاديث 1–10 |
| `nawawi_40_batch_02.json` | الأحاديث 11–20 |
| `nawawi_40_batch_03.json` | الأحاديث 21–30 |
| `nawawi_40_batch_04.json` | الأحاديث 31–40 |
| `manifest.json` | فهرس الملفات ونطاق كل ملف |
| `*.en.json`، `*.de.json`، `*.ru.json` | النسخ الإنجليزية والألمانية والروسية من الملفات السابقة |
| `nawawi_40_batch_0N.md`، `nawawi_40_developer_guide.md` | شرح الحقول وقواعد الاستيراد |

## روابط التحميل

### الملف الكامل

- jsDelivr CDN:
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json
  ```
- Raw GitHub:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/nawawi_40_complete.json
  ```

### الدفعات (10 أحاديث في كل دفعة)

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json
```

### الفهرس

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json
```

## بنية البيانات

كل ملف مصفوفة JSON من كائنات الأحاديث. هذا هو الحديث الأول كما في `nawawi_40_complete.json`، مع عرض أول راوٍ وآخر راوٍ فقط من رواة الإسناد الستة:

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "إنما الأعمال بالنيات",
    "matn": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.",
    "primarySahabi": "عمر بن الخطاب رضي الله عنه",
    "takhrij": "أخرجه البخاري (1) ومسلم (1907)؛ وطريق السند المفصل هنا من رواية البخاري.",
    "authenticity": "صحيح متفق عليه",
    "isnadChain": [
      {
        "step": 1,
        "narratorId": "narr_001",
        "name": "عبد الله بن الزبير الحميدي",
        "role": "راوٍ",
        "generation": "أتباع التابعين",
        "grade": "ثقة حافظ",
        "deathYearHijri": 219,
        "city": "مكة المكرمة"
      },
      {
        "step": 6,
        "narratorId": "narr_006",
        "name": "عمر بن الخطاب بن نفيل القرشي",
        "role": "صحابي",
        "generation": "الصحابة",
        "grade": "صحابي جليل - أمير المؤمنين",
        "deathYearHijri": 23,
        "city": "المدينة المنورة"
      }
    ],
    "coreFiqhTopics": [
      "النية والإخلاص",
      "الهجرة إلى الله ورسوله",
      "أعمال القلوب"
    ],
    "briefMeaning": "يبيّن الحديث أن اعتبار العمل وثوابه تابعان لنية صاحبه ومقصده.",
    "pedagogicalPoints": [
      "النية أساس قبول العمل",
      "من قصد بعمله غرضًا دنيويًا فله ما قصد"
    ]
  }
]
```

شرح كل حقل في [`nawawi_40_batch_01.md`](./nawawi_40_batch_01.md) و[`nawawi_40_developer_guide.md`](./nawawi_40_developer_guide.md).

## الملفات المترجمة وترجمة الأحاديث

في الملفات المترجمة (`.en.json` و`.de.json` و`.ru.json`) يبقى المتن العربي في `matn` كما هو، ويُضاف حقل `matn_translation`. ترجمة الحديث في هذا الحقل منقولة بنصها من موقع HadeethEnc.com، ويُذكر المصدر ورابطه بعد كل ترجمة. نصوص الأحاديث لا تُترجم ترجمة آلية. إذا لم يكن لدى HadeethEnc نص للحديث بتلك اللغة، يبقى في الحقل الرمز `[[hadith-translation:nawawi_40_NN]]`؛ وهذا هو الحال حالياً في الأحاديث 3 و6 و7 و14 و16 و26 و32.

## أمثلة الاستدعاء

### Flutter / Dart

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class NawawiHadithService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi';

  static Future<List<dynamic>> fetchAllHadiths() async {
    final response = await http.get(Uri.parse('$baseUrl/nawawi_40_complete.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Nawawi 40 dataset');
  }
}
```

### JavaScript / TypeScript

```typescript
const NAWAWI_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json';

async function getFortyHadiths() {
  const response = await fetch(NAWAWI_URL);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Example usage:
getFortyHadiths().then(hadiths => {
  console.log('Total hadiths loaded:', hadiths.length);
  console.log('Hadith 1 Title:', hadiths[0].title);
});
```

### Python

```python
import requests

url = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json"
resp = requests.get(url)
resp.raise_for_status()
resp.encoding = 'utf-8'
hadiths = resp.json()

print(f"Successfully loaded {len(hadiths)} hadiths.")
```

## الترخيص

هذا المحتوى مرخّص وفق رخصة CC BY-NC 4.0، باستثناء ما هو مذكور في ملف LICENSE (الخط، مواد الأطراف الأخرى، الهوية البصرية، الصور المجمّعة). التفاصيل في LICENSE وATTRIBUTION.md.
