# خريطة مسار الفقه والعبادات اليومية

يصف هذا الملف مجلدات مسار الفقه وملفاته: بنية ملفات الدروس وملفات الاختبار الشامل (Boss Level)، والحقول المستخدمة، وقائمة كل درس وموضوعه وعدد خطواته.

## المذهب

**المذهب الشافعي**، مع الإشارة إلى الخلاف الفقهي المعتبر داخل حقل `content` عند الحاجة.

## بنية المجلدات

```
fiqh/
├── 01_Taharah/                 ← الطهارة (6 ملفات)
├── 02_Salah/                   ← الصلاة
│   ├── level_1/                ← المستوى الأول (6 ملفات)
│   └── level_2/                ← المستوى الثاني (6 ملفات)
├── 03_Zakah/                   ← الزكاة (6 ملفات، بالعربية فقط، غير مسجلة في manifest.json)
├── 04_Sawm/                    ← الصيام
│   ├── level_1/                ← المستوى الأول (6 ملفات)
│   └── level_2/                ← المستوى الثاني (6 ملفات + ملحق إثرائي)
├── 05_Hajj/                    ← الحج والعمرة (6 ملفات، بالعربية فقط، غير مسجلة في manifest.json)
├── manifest.json
└── STRUCTURE_MAP.md
```

كل مجلد يحتوي على:
- `01_*.json` إلى `05_*.json`: دروس تفاعلية قصيرة
- `06_boss_level_*.json`: اختبار شامل للعقدة

> **ملاحظة:** قد يختلف عدد ملفات الدروس بين العقد حسب حجم المادة العلمية. عقدة الطهارة مثلاً: 5 دروس + اختبار شامل واحد = 6 ملفات.

## هيكل ملفات الدروس (01 إلى 05)

كل ملف درس كائن (`Object`) فيه مفتاح `steps`، وهو مصفوفة من الخطوات تتناوب فيها بطاقات الشرح الموثقة (`concept`) وبطاقات الأسئلة (`question`).

### 1. بطاقة الشرح الموثقة (Concept)
```json
{
  "type": "concept",
  "title": "عنوان المفهوم (مثال: شروط الوضوء)",
  "content": "شرح علمي دقيق للمفهوم.",
  "example": "مثال عملي يقرب الفهم.",
  "image_url": "{{CDN_IMAGE_WUDU_CONDITIONS}}",
  "sources": [
    {
      "book": "متن أبي شجاع (غاية الاختصار)",
      "link": "https://shamela.ws/book/9780/1"
    }
  ]
}
```

### 2. أنواع بطاقات الأسئلة

#### أ) الاختيار من متعدد (Multiple Choice)
```json
{
  "type": "question",
  "question_type": "multiple_choice",
  "question_text": "ما حكم ...؟",
  "image_url": "{{CDN_IMAGE_OPTIONAL}}",
  "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
  "correct_answer_index": 0,
  "explanation": "الشرح الفقهي المفصل لسبب صحة الإجابة."
}
```

#### ب) ملء الفراغات (Fill in the Blanks)
يسحب المستخدم الكلمات ويضعها في الفراغات (يُمثَّل الفراغ بـ `___`).
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "الماء القليل ينجس بمجرد ___ النجاسة، بينما الماء الكثير لا ينجس إلا بـ ___ أحد أوصافه.",
  "correct_words": ["ملاقاة", "تغير"],
  "distractors": ["انفصال", "ركود"],
  "explanation": "القاعدة الفقهية تقتضي تفرقة بين القليل والكثير بملاقاة النجاسة أو تغير الوصف."
}
```

#### ج) الترتيب (Scrambled Words / Ordering)
يرتب المستخدم الأفعال أو الخطوات ترتيباً فقهياً صحيحاً.
```json
{
  "type": "question",
  "question_type": "scrambled_words",
  "question_text": "رتب خطوات تطهير الإناء الذي ولغ فيه الكلب شرعاً بالمذهب الشافعي:",
  "correct_order": [
    "إراقة ما في الإناء وإزالة جرم النجاسة",
    "غسل الإناء ست غسلات بالماء الطهور",
    "غسله مرة سابعة ممزوجة بالتراب الطهور"
  ],
  "explanation": "يُطهر الإناء بسبع غسلات إحداهن بالتراب بعد إزالة عين النجاسة."
}
```

#### د) السيناريو (Scenario Based)
قصة قصيرة تضع المستخدم في موقف فقهي عملي، ثم سؤال استنتاجي.
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "توضأ أحمد بماء وُضع فيه زعفران كثير، فتغير لونه ورائحته تغيراً تاماً بمخالط طاهر.",
  "question_text": "ما حكم صحة طهارة أحمد ووضوئه بهذا الماء في المذهب الشافعي؟",
  "options": [
    "الوضوء غير صحيح؛ لأن الماء صار طاهراً في نفسه غير مطهر لغيره",
    "الوضوء صحيح كلياً؛ لأن التغير كان بمادة طاهرة ومستطابة",
    "الوضوء صحيح مجزئ مع الكراهة التنزيهية",
    "الماء نجس كلياً ويحرم استخدامه"
  ],
  "correct_answer_index": 0,
  "explanation": "الماء المتغير بمخالط طاهر يستغني الماء عنه طاهر في نفسه غير مطهر لغيره."
}
```

#### هـ) المطابقة (Matching)
يصل المستخدم بين عناصر عمودين. يُستعمل هذا النوع في دروس الصلاة والزكاة والحج.
```json
{
  "type": "question",
  "question_type": "matching",
  "question_text": "صل كل ... بحكمه ...",
  "pairs": [
    { "item": "النص الأيسر", "match": "النص الأيمن المطابق" }
  ],
  "explanation": "..."
}
```
في ملفات الاختبار الشامل يُكتب هذا النوع بـ `"type": "matching"` مباشرة (بدون `question_type`).

### جدول الحقول

| الحقل | النوع | خاص بـ | الوصف |
|-------|-------|--------|-------|
| `steps` | `Array` | الملف ككل | مصفوفة الخطوات المتناوبة في الدرس |
| `type` | `"concept"` أو `"question"` | كلاهما | نوع الخطوة |
| `title` | `String` | concept | عنوان بطاقة الشرح |
| `content` | `String` | concept | الشرح الفقهي (على المذهب الشافعي مع ذكر الخلاف إن وجد) |
| `example` | `String` | concept | مثال فقهي تطبيقي أو حالة واقعية |
| `image_url` | `String` | concept / question | رابط صورة توضيحية على الـ CDN، أو عنصر نائب بصيغة `{{CDN_IMAGE_*}}` حيث لم تُضَف الصورة بعد |
| `sources` | `Array[Object]` | concept | قائمة المراجع الفقهية `[{"book": "...", "link": "..."}]` |
| `question_type` | `String` | question | أحد الأنواع: `multiple_choice` / `fill_in_the_blanks` / `scrambled_words` / `scenario_based` / `matching` |
| `question_text` | `String` | question | نص السؤال أو المطلوب |
| `scenario_text` | `String` | scenario_based | نص القصة أو الموقف العملي |
| `options` | `Array[String]` | multiple_choice / scenario_based | الخيارات المعروضة على المستخدم |
| `correct_answer_index` | `Number (0..n)` | multiple_choice / scenario_based | رقم الإجابة الصحيحة في مصفوفة الخيارات |
| `correct_words` | `Array[String]` | fill_in_the_blanks | الكلمات الصحيحة للفراغات `___` بالترتيب |
| `distractors` | `Array[String]` | fill_in_the_blanks | كلمات تمويه غير صحيحة |
| `correct_order` | `Array[String]` | scrambled_words | الترتيب الصحيح للخطوات |
| `pairs` | `Array[Object]` | matching | أزواج المطابقة `[{"item": "...", "match": "..."}]` |
| `explanation` | `String` | question | شرح سبب صحة الإجابة |

## هيكل ملفات الاختبار الشامل (Boss Level)

يغطي الاختبار جميع دروس العقدة، ويُقرأ مصفوفةً (`Array`) مباشرة بدون كائن رئيسي.

```json
[
  {
    "id": "q1",
    "type": "multiple_choice",
    "question_text": "سؤال تطبيقي شامل يربط موضوعات العقدة",
    "image_url": "{{CDN_IMAGE_BOSS_WATER_CONTAMINATION}}",
    "options": ["خيار1", "خيار2", "خيار3", "خيار4"],
    "correct_answer_index": 0,
    "explanation": "شرح وافٍ يربط بين مواضيع العقدة ويؤصل الحكم الفقهي"
  }
]
```

في ملفات الاختبار الشامل كلها، قيمة image_url حالياً عنصر نائب بصيغة {{CDN_IMAGE_*}} وليست رابط صورة.

> **للمطور:**
> - ملفات الدروس (01 إلى 05): كائن (`Object`) بمفتاح `steps`
> - ملفات الاختبار الشامل: مصفوفة (`Array`) مباشرة بدون كائن رئيسي

## قائمة الملفات

### 01: الطهارة

| الملف | الموضوع | الخطوات | أنواع الأسئلة | النوع |
|-------|---------|---------|---------------|-------|
| `01_water_and_purity.json` | أنواع المياه وأحكام النجاسات والاستنجاء | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + توثيق | درس |
| `02_wudu_fard_and_sunnah.json` | فرائض الوضوء الستة وسننه | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + توثيق | درس |
| `03_nullifiers_of_wudu.json` | نواقض الوضوء الأربعة | 8 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + توثيق | درس |
| `04_ghusl_and_major_purification.json` | موجبات الغسل وأركانه وسننه | 6 | Scenario + Fill in Blanks + Scrambled + توثيق | درس |
| `05_tayammum_and_wiping.json` | المسح على الخفين والتيمم | 6 | Scenario + Fill in Blanks + Scrambled + توثيق | درس |
| `06_boss_level_taharah.json` | الاختبار الشامل: الطهارة | 5 أسئلة | Multiple Choice | Boss Level |

### 02: الصلاة (المستوى الأول)

المسار: `fiqh/02_Salah/level_1/`

| الملف | الموضوع | الخطوات | أنواع الأسئلة | النوع |
|-------|---------|---------|---------------|-------|
| `01_prayer_times_and_adhan.json` | مواقيت الصلوات الخمس وأحكام الأذان والإقامة والقضاء | 11 | Multiple Choice + توثيق | درس |
| `02_conditions_of_prayer.json` | شروط صحة الصلاة (ستر العورة، طهارة الخبث، القبلة، دخول الوقت) | 11 | Multiple Choice + توثيق | درس |
| `03_pillars_and_sunnahs.json` | أركان الصلاة وسننها (القيام، النية، التكبير، الفاتحة، الركوع، السجود، الترتيب) | 12 | Multiple Choice + Matching + توثيق | درس |
| `04_abd_hayat_and_sujood.json` | سنن الأبعاض (التشهد الأول، القنوت) وسنن الهيئات وأحكام سجود السهو | 12 | Multiple Choice + Matching + توثيق | درس |
| `05_nullifiers_and_disliked_acts.json` | مبطلات الصلاة ومكروهاتها ومستحبات الخشوع ومكفرات الذنوب | 13 | Multiple Choice + Matching + توثيق | درس |
| `06_boss_level_salah.json` | الاختبار الشامل: الصلاة (المستوى الأول) | 10 أسئلة | Multiple Choice + Matching | Boss Level |

أسئلة المطابقة (`matching`) في هذا المستوى: 4 في الدروس و1 في الاختبار الشامل، والباقي اختيار من متعدد.

### 02: الصلاة (المستوى الثاني)

المسار: `fiqh/02_Salah/level_2/`. يغطي موضوعات الصلاة المتقدمة: الجماعة، والمسافر، والجمعة، والصلوات الخاصة، وسجود السهو والتلاوة والشكر.

| الملف | الموضوع | الخطوات | أنواع الأسئلة | النوع |
|-------|---------|---------|---------------|-------|
| `01_congregational_prayer_and_imamate.json` | صلاة الجماعة وشروط صحة الاقتداء والإمامة | 8 | Multiple Choice + Matching + توثيق | درس |
| `02_traveler_prayer.json` | صلاة المسافر (القصر والجمع وشروطهما وجمع المطر) | 8 | Multiple Choice + Matching + توثيق | درس |
| `03_friday_prayer.json` | صلاة الجمعة (شروطها، أركان الخطبتين، إدراك المسبوق) | 8 | Multiple Choice + Matching + توثيق | درس |
| `04_special_prayers_and_funerals.json` | صلاة العيدين والكسوف والاستسقاء والجنازة | 8 | Multiple Choice + Matching + توثيق | درس |
| `05_prostrations_sahw_tilawah_shukr.json` | أحكام سجود السهو وأسبابه، وسجود التلاوة، وسجود الشكر | 6 | Multiple Choice + Matching + توثيق | درس |
| `06_boss_level_salah_l2.json` | الاختبار الشامل: الصلاة (المستوى الثاني) | 10 أسئلة | Multiple Choice + Matching | Boss Level |

### 03: الزكاة

المسار: `fiqh/03_Zakah/`. الملفات بالعربية فقط وغير مسجلة في `manifest.json` حالياً.

| الملف | الموضوع | الخطوات | أنواع الأسئلة | النوع |
|-------|---------|---------|---------------|-------|
| `01_zakat_conditions_and_eligible_wealth.json` | شروط وجوب الزكاة والأموال التي تجب فيها وزكاة الأنعام | 6 | Multiple Choice + Matching + توثيق | درس |
| `02_zakat_trade_goods_minerals_and_co_ownership.json` | زكاة عروض التجارة والركاز والمعدن وأحكام الخلطة | 6 | Multiple Choice + Matching + توثيق | درس |
| `03_zakat_nisab_and_rates.json` | أنصبة النقدين والزروع والثمار والأنعام | 6 | Multiple Choice + Matching + توثيق | درس |
| `04_zakat_al_fitr.json` | زكاة الفطر: شروطها ومقدارها وأوقات إخراجها | 6 | Multiple Choice + Matching + توثيق | درس |
| `05_zakat_recipients_and_etiquettes.json` | مصارف الزكاة الثمانية وشروط توزيعها وآداب إخراجها | 6 | Multiple Choice + Matching + توثيق | درس |
| `06_boss_level_zakat.json` | الاختبار الشامل: الزكاة | 10 أسئلة | Multiple Choice + Matching | Boss Level |

### 04: الصيام (المستوى الأول)

المسار: `fiqh/04_Sawm/level_1/`. يغطي أساسيات الصوم وشروطه وأركانه ومبطلاته في المذهب الشافعي.

| الملف | الموضوع | الخطوات | أنواع الأسئلة | النوع |
|-------|---------|---------|---------------|-------|
| `01_fasting_definition_and_conditions.json` | تعريف الصيام وحكمه وشروط وجوبه وصحته وصوم الصبي | 8 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `02_moon_sighting_and_laylat_al_qadr.json` | ثبوت شهر رمضان ورؤية المنفرد ويوم الشك وليلة القدر | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `03_fasting_intention_and_abstinence.json` | أركان الصوم (النية وتبييتها، وصوم النفل، والإمساك) | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `04_fasting_sunnahs_and_etiquette.json` | سنن الصيام (السحور، تعجيل الفطر، كف اللسان، الجود) | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `05_fasting_invalidators_and_disliked_acts.json` | مبطلات الصوم (المنافذ المفتوحة، القيء، الجماع) ومكروهاته | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `06_boss_level_sawm.json` | الاختبار الشامل: الصيام (المستوى الأول) | 10 أسئلة | Multiple Choice + Scenario | Boss Level |

### 04: الصيام (المستوى الثاني)

المسار: `fiqh/04_Sawm/level_2/`. يغطي المسائل المتقدمة: الأعذار، والكفارة الكبرى، وصوم التطوع والمحرم، والاعتكاف، والنذور.

| الملف | الموضوع | الخطوات | أنواع الأسئلة | النوع |
|-------|---------|---------|---------------|-------|
| `01_fasting_excuses_and_redemption.json` | الأعذار المبيحة للفطر والقضاء والفدية (المرض، السفر، الحامل والمرضع، الهرم) | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `02_fasting_expiation_and_holding_time.json` | الكفارة الكبرى (موجباتها، ترتيب خصالها) والإمساك لحرمة الوقت | 6 | Multiple Choice + Scrambled + Scenario + توثيق | درس |
| `03_fasting_voluntary_and_prohibited_days.json` | صوم التطوع والأيام المحرمة والمكروهة وصوم النصف الثاني من شعبان | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `04_fasting_i'tikaf_sunnah_and_invalidators.json` | أحكام الاعتكاف، أركانه، مبطلاته، وما يعفى عنه، ومستحباته ومكروهاته | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `05_fasting_vows_and_continuity_rules.json` | أحكام النذر المطلق والمشروط، انقطاع التتابع بالعذر وبغيره، واشتراط الصوم | 6 | Multiple Choice + Fill in Blanks + Scenario + توثيق | درس |
| `06_boss_level_sawm_l2.json` | الاختبار الشامل: الصيام (المستوى الثاني) | 10 أسئلة | Multiple Choice موثق | Boss Level |
| `fasting_enrichment_misconceptions.json` | ملحق إثرائي: مفاهيم خاطئة ومستحبات في الصوم | 19 بطاقة | 3 فئات (ليست مفطرة، مفطرة أو مكروهة، أهم السنن) | ملحق |

بنية الملحق الإثرائي مختلفة: كائن فيه `enrichment_id` و`enrichment_title` و`categories`، وكل فئة فيها `category_id` و`category_title` و`cards`.

### 05: الحج والعمرة

المسار: `fiqh/05_Hajj/`. الملفات بالعربية فقط وغير مسجلة في `manifest.json` حالياً.

| الملف | الموضوع | الخطوات | أنواع الأسئلة | النوع |
|-------|---------|---------|---------------|-------|
| `01_hajj_conditions_and_pillars.json` | شروط وجوب الحج والعمرة وأركانهما | 6 | Multiple Choice + Matching + توثيق | درس |
| `02_hajj_miqats_and_duties.json` | المواقيت الزمانية والمكانية وواجبات الحج ورمي الجمار والمبيت بمنى | 6 | Multiple Choice + Matching + توثيق | درس |
| `03_hajj_prohibitions_and_penalties.json` | محظورات الإحرام وفدية الأذى | 6 | Multiple Choice + Matching + توثيق | درس |
| `04_hajj_fidyah_and_missed_or_blocked.json` | الدماء الواجبة في النسك وأحكام الفوات والإحصار | 6 | Multiple Choice + Matching + توثيق | درس |
| `05_hajj_udhiyah_aqiqah_and_visitation.json` | الأضحية والعقيقة وزيارة المدينة المنورة والمسجد النبوي | 6 | Multiple Choice + Matching + توثيق | درس |
| `06_boss_level_hajj.json` | الاختبار الشامل: الحج والعمرة | 10 أسئلة | Multiple Choice + Matching | Boss Level |

## القراءة في الكود (Dart)

### قراءة درس عادي مع أنواع الأسئلة:
```dart
// lib/services/fiqh_service.dart
import 'dart:convert';
import 'package:flutter/services.dart';

final jsonStr = await rootBundle.loadString('data/fiqh/01_Taharah/01_water_and_purity.json');
final lesson = jsonDecode(jsonStr);
final steps = lesson['steps'] as List;

for (var step in steps) {
  final type = step['type'];
  
  if (type == 'concept') {
    // عرض بطاقة الشرح الموثقة
    final title     = step['title'] as String;
    final content   = step['content'] as String;
    final example   = step['example'] as String?;
    final imageUrl  = step['image_url'] as String?;
    final sources   = (step['sources'] as List?)?.map((s) => {
      'book': s['book'],
      'link': s['link'],
    }).toList();
  } else if (type == 'question') {
    // عرض السؤال التفاعلي بحسب نوعه
    final qType        = step['question_type'] as String;
    final qText        = step['question_text'] as String;
    final explanation  = step['explanation'] as String;
    final imageUrl     = step['image_url'] as String?;

    switch (qType) {
      case 'multiple_choice':
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // بناء واجهة الخيارات المتعددة
        break;

      case 'fill_in_the_blanks':
        final correctWords = List<String>.from(step['correct_words']);
        final distractors  = List<String>.from(step['distractors'] ?? []);
        // بناء واجهة سحب الكلمات وإسقاطها في الفراغات
        break;

      case 'scrambled_words':
        final correctOrder = List<String>.from(step['correct_order']);
        // بناء واجهة إعادة الترتيب
        break;

      case 'scenario_based':
        final scenarioText = step['scenario_text'] as String;
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // بناء واجهة السيناريو الفقهي مع السؤال الاستنتاجي
        break;
    }
  }
}
```

### قراءة الاختبار الشامل:
```dart
final jsonStr = await rootBundle.loadString('data/fiqh/01_Taharah/06_boss_level_taharah.json');
final questions = jsonDecode(jsonStr) as List; // Array مباشر

for (var q in questions) {
  final id          = q['id'];
  final questionText = q['question_text'];
  final imageUrl    = q['image_url'];
  final options     = q['options'] as List;
  final correctIndex = q['correct_answer_index'];
  final explanation  = q['explanation'];
}
```

## الإحصاءات

| الإحصاء | القيمة |
|---------|--------|
| العقد المسجلة في `manifest.json` | 5 (الطهارة، الصلاة بمستوييها، الصيام بمستوييه) |
| الملفات المسجلة في `manifest.json` | 31 ملفاً (6 طهارة + 6 صلاة م1 + 6 صلاة م2 + 6 صيام م1 + 7 صيام م2) |
| خطوات الدروس في هذه الملفات | 199 خطوة + 19 بطاقة إثرائية |
| أسئلة الاختبارات الشاملة في هذه الملفات | 45 سؤالاً (5 طهارة + 10 صلاة م1 + 10 صلاة م2 + 10 صيام م1 + 10 صيام م2) |
| ملفات إضافية بالعربية فقط | 12 ملفاً (6 زكاة + 6 حج)، فيها 60 خطوة و20 سؤالاً شاملاً |
| أنواع الأسئلة | 5 (Multiple Choice, Fill in Blanks, Scrambled, Scenario, Matching) |
| المذهب | الشافعي |

## المصادر

تستشهد بطاقات الشرح بكتب الشافعية، وأكثرها وروداً: متن أبي شجاع (غاية الاختصار)، وكفاية الأخيار، ومنهاج الطالبين للنووي، وفتح القريب المجيب. كل مرجع في حقل `sources` معه رابطه في المكتبة الشاملة.

## ملاحظات

1. **البيانات دينية:** كل الأحكام على المذهب الشافعي، وأي تعديل يحتاج إلى مراجعة متخصص في الفقه. ويُذكر الخلاف المذهبي، حيث وُجد، في حقل `content`.
2. **نوعا الملفات:** الدروس (01 إلى 05) بصيغة `{ "steps": [...] }`، والاختبار الشامل بصيغة `[...]` مباشرة.
3. **الترتيب تراكمي:** كل عقدة تبني على ما قبلها، فالطهارة أساس الصلاة. لا تغيّر الترتيب.

## ملفات ذات صلة

- [خريطة مسار التجويد](../tajweed/STRUCTURE_MAP.md)
