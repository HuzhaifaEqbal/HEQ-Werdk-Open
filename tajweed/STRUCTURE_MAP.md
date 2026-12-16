# خريطة مسار التجويد

يصف هذا الملف أبواب التجويد العشرة، من مبادئ التجويد والمخارج والصفات وأحكام النون والميم إلى الوقف والابتداء، وبنية ملفات JSON الخمسين: ملفات الدروس وملفات الاختبار الشامل (Boss Level) في كل باب.

## بنية المجلدات

```
tajweed/
├── 01_Basics_and_Makharij/
├── 02_Sifat_Al_Huroof/
├── 03_Nun_Sakinah_and_Tanween/
├── 04_Meem_Sakinah_and_Mushaddadah/
├── 05_Madd_Rules_Part_1/
├── 06_Madd_Rules_Part_2/
├── 07_Tafkheem_and_Tarqeeq/
├── 08_Relations_Between_Letters/
├── 09_Hamzat_and_Waqf/
└── 10_Maqtoo_Mawsool_and_Conclusion/
```

كل مجلد يحتوي على **5 ملفات JSON** بالعربية (ومعها نسخها المترجمة `.en.json` و`.de.json` و`.ru.json`):
- `01_*.json` إلى `04_*.json`: دروس قصيرة
- `05_boss_level_*.json`: اختبار شامل للباب

## هيكل ملفات الدروس (01 إلى 04)

كل ملف درس فيه 8 أو 10 خطوات، تتناوب فيها بطاقات الشرح والأسئلة (4 أو 5 من كل نوع).

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "عنوان المفهوم",
      "content": "شرح المفهوم العلمي بدقة",
      "example": "مثال قرآني أو تطبيقي",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "السؤال",
      "options": ["خيار1", "خيار2", "خيار3", "خيار4"],
      "correct_answer_index": 0,
      "explanation": "شرح الإجابة الصحيحة"
    }
  ]
}
```

### الحقول
| الحقل | النوع | الوصف |
|-------|-------|-------|
| `steps` | `Array` | مصفوفة الخطوات (8 أو 10 عناصر) |
| `type` | `"concept"` أو `"question"` | نوع الخطوة |
| `title` | `String` | عنوان بطاقة المفهوم (للـ concept فقط) |
| `content` | `String` | نص الشرح العلمي (للـ concept فقط) |
| `example` | `String` | مثال قرآني أو تطبيقي (للـ concept فقط) |
| `audio_example` | `String` | رابط مقطع صوتي للتلاوة (للـ concept فقط) |
| `question_type` | `"multiple_choice"` | نوع السؤال (للـ question فقط) |
| `question_text` | `String` | نص السؤال (للـ question فقط) |
| `options` | `Array[String]` | 4 خيارات (للـ question فقط) |
| `correct_answer_index` | `Number (0-3)` | رقم الخيار الصحيح (للـ question فقط) |
| `explanation` | `String` | شرح الإجابة الصحيحة (للـ question فقط) |

## هيكل ملفات الاختبار الشامل (05)

يحتوي كل اختبار شامل على 10 أسئلة، وبنيته مختلفة عن ملفات الدروس:

```json
[
  {
    "id": "q_unique_id",
    "type": "multiple_choice",
    "question_text": "السؤال",
    "options": ["خيار1", "خيار2", "خيار3", "خيار4"],
    "correct_answer_index": 0,
    "explanation": "شرح الإجابة"
  }
]
```

> **للمطور:** ملفات الاختبار الشامل تُقرأ مصفوفةً (`Array`) مباشرة بلا كائن رئيسي، أما ملفات الدروس فتُقرأ كائناً (`Object`) فيه مفتاح `steps`.

## قائمة الملفات (50 ملفاً)

### 01: أساسيات التجويد ومخارج الحروف
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_intro_and_importance.json` | مقدمة التجويد وأهميته | 10 | درس |
| `02_makharij_jawf_halq.json` | مخارج الجوف والحلق | 10 | درس |
| `03_makharij_lisan.json` | مخارج اللسان | 10 | درس |
| `04_makharij_shafatain_khayshum.json` | مخارج الشفتين والخيشوم | 10 | درس |
| `05_boss_level_makharij.json` | اختبار المخارج النهائي | 10 أسئلة | Boss Level |

### 02: صفات الحروف
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_sifat_intro.json` | مقدمة الصفات | 10 | درس |
| `02_sifat_with_opposites.json` | الصفات ذات الأضداد | 10 | درس |
| `03_sifat_without_opposites_1.json` | الصفات بلا ضد (الجزء الأول) | 10 | درس |
| `04_sifat_without_opposites_2.json` | الصفات بلا ضد (الجزء الثاني) | 10 | درس |
| `05_boss_level_sifat.json` | اختبار الصفات النهائي | 10 أسئلة | Boss Level |

### 03: النون الساكنة والتنوين
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_izhar_halqi.json` | الإظهار الحلقي | 8 | درس |
| `02_idgham.json` | الإدغام (بغنة وبغير غنة) | 8 | درس |
| `03_iqlab.json` | الإقلاب | 8 | درس |
| `04_ikhfa_haqiqi.json` | الإخفاء الحقيقي | 8 | درس |
| `05_boss_level_nun.json` | اختبار النون النهائي | 10 أسئلة | Boss Level |

### 04: الميم الساكنة والمشددة
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_ikhfa_shafawi.json` | الإخفاء الشفوي | 8 | درس |
| `02_idgham_shafawi.json` | الإدغام الشفوي | 8 | درس |
| `03_izhar_shafawi.json` | الإظهار الشفوي | 8 | درس |
| `04_nun_meem_mushaddadah.json` | النون والميم المشددتان | 8 | درس |
| `05_boss_level_meem.json` | اختبار الميم النهائي | 10 أسئلة | Boss Level |

### 05: أحكام المد (الجزء الأول)
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_madd_tabii.json` | المد الطبيعي (الأصلي) | 10 | درس |
| `02_madd_awad.json` | مد العوض | 10 | درس |
| `03_madd_badal.json` | مد البدل | 10 | درس |
| `04_madd_silah_sughra.json` | مد الصلة الصغرى | 10 | درس |
| `05_boss_level_madd_1.json` | اختبار المد الجزء الأول | 10 أسئلة | Boss Level |

### 06: أحكام المد (الجزء الثاني)
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_madd_muttasil.json` | المد المتصل | 10 | درس |
| `02_madd_munfasil_and_kubra.json` | المد المنفصل والصلة الكبرى | 10 | درس |
| `03_madd_aaridh_and_leen.json` | مد العارض للسكون ومد اللين | 8 | درس |
| `04_madd_laazim.json` | المد اللازم | 8 | درس |
| `05_boss_level_madd_2.json` | اختبار المد الجزء الثاني | 10 أسئلة | Boss Level |

### 07: التفخيم والترقيق
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_tafkheem_and_tarqeeq_basics.json` | أساسيات التفخيم والترقيق | 10 | درس |
| `02_laam_lafth_aljalalah.json` | لام لفظ الجلالة | 8 | درس |
| `03_raa_tafkheem.json` | تفخيم الراء وحالاته | 10 | درس |
| `04_raa_tarqeeq_and_jawaaz.json` | ترقيق الراء وحالات الجواز | 8 | درس |
| `05_boss_level_tafkheem.json` | اختبار التفخيم والترقيق | 10 أسئلة | Boss Level |

### 08: العلاقات بين الحروف
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_mutamathilayn.json` | المتماثلان | 8 | درس |
| `02_mutajanisayn.json` | المتجانسان | 8 | درس |
| `03_mutaqaribayn.json` | المتقاربان | 8 | درس |
| `04_types_of_relations.json` | أنواع العلاقات (الصغير/الكبير/المطلق) | 8 | درس |
| `05_boss_level_relations.json` | اختبار العلاقات النهائي | 10 أسئلة | Boss Level |

### 09: الهمزات والوقف
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_hamzat_wasl_verbs.json` | همزة الوصل في الأفعال | 10 | درس |
| `02_hamzat_wasl_nouns.json` | همزة الوصل في الأسماء | 10 | درس |
| `03_waqf_types.json` | أنواع الوقف (تام/كافي/حسن/قبيح) | 10 | درس |
| `04_waqf_signs.json` | علامات الوقف في المصحف | 10 | درس |
| `05_boss_level_waqf.json` | اختبار الهمزات والوقف | 10 أسئلة | Boss Level |

### 10: المقطوع والموصول والخاتمة
| الملف | الموضوع | الخطوات | النوع |
|-------|---------|---------|-------|
| `01_maqtoo_and_mawsool_basics.json` | أساسيات المقطوع والموصول | 10 | درس |
| `02_taat_al_taneeth.json` | تاءات التأنيث (مفتوحة / مربوطة) | 10 | درس |
| `03_special_words_and_exceptions.json` | الكلمات الخاصة والسكتات والإشمام | 8 | درس |
| `04_tajweed_mastery_final.json` | خاتمة التجويد: التعريف والمراتب والأحكام | 10 | درس |
| `05_boss_level_grand_finale.json` | الاختبار الختامي | 10 أسئلة | Boss Level |

## القراءة في الكود

### قراءة ملف درس (01 إلى 04):
```javascript
const lesson = JSON.parse(fs.readFileSync('01_izhar_halqi.json'));
const steps = lesson.steps; // Array of steps (8 in this lesson)

steps.forEach(step => {
  if (step.type === 'concept') {
    // عرض بطاقة الشرح
    console.log(step.title, step.content, step.example);
  } else if (step.type === 'question') {
    // عرض سؤال الاختبار
    console.log(step.question_text, step.options, step.correct_answer_index);
  }
});
```

### قراءة ملف الاختبار الشامل (05):
```javascript
const bossQuestions = JSON.parse(fs.readFileSync('05_boss_level_nun.json'));
// bossQuestions هو Array مباشرة (لا يوجد مفتاح steps)

bossQuestions.forEach(q => {
  console.log(q.id, q.question_text, q.options, q.correct_answer_index);
});
```

## الإحصاءات

| الإحصاء | القيمة |
|---------|-------|
| عدد المجلدات | 10 |
| عدد الملفات (بالعربية) | 50 ملف JSON |
| ملفات الدروس | 40 |
| ملفات الاختبار الشامل | 10 |
| خطوات كل درس | 8 أو 10 (نصفها شرح ونصفها أسئلة) |
| أسئلة كل اختبار شامل | 10 |
| مجموع خطوات الدروس | 366 خطوة (183 شرحاً + 183 سؤالاً) |
| مجموع أسئلة الاختبارات الشاملة | 100 سؤال |

## ملاحظات

1. **نوعا الملفات مختلفان:** الدروس (01 إلى 04) بصيغة `{ "steps": [...] }`، والاختبار الشامل (05) بصيغة `[...]` مباشرة.
2. **البيانات دينية:** لا تعدّل محتوى الملفات دون مراجعة متخصص في علم التجويد.
3. **رواية حفص:** جميع الأحكام والأمثلة على رواية حفص عن عاصم، وهي الرواية الأكثر انتشاراً في العالم العربي.
4. **الترتيب تراكمي:** المجلدات مرتبة تعليمياً، وكل مجلد يبني على ما قبله. لا تغيّر الترتيب.
