# خوارزميات مقترحة للاختبار والمراجعة

الخوارزميات والمعادلات والشيفرات في هذا الملف اقتراحات للمطورين الذين يبنون اختبارات وجداول مراجعة على بيانات واحة القرآن (`quran_oasis`). وهي ليست الخوارزميات المستخدمة داخل تطبيق HEQ Werdk. يمكن اعتمادها نقطة بداية وتعديلها بحرية.

## مقدمة

تضم واحة القرآن 1,137 عقدة و13,138 نشاطاً تغطي المصحف كاملاً (114 سورة في 30 جزءاً). يعرض هذا الملف خوارزميتين:

1. **التكرار المتباعد**، لجدولة المراجعة وتثبيت المحفوظ.
2. **توليد الاختبارات والخيارات الخاطئة**، لبناء اختبارات عادلة من بيانات العقد دون بعثرة كلمات القرآن.

## 1. التكرار المتباعد

### الفكرة

هذه خوارزمية SuperMemo (SM-2) المعروفة بعد تكييفها لحفظ القرآن. تعتمد على منحنى النسيان لحساب موعد المراجعة التالية لكل عقدة (`nodeId`). ولا يتجاوز الفاصل 30 يوماً، حتى يُراجَع كل جزء مرة في الشهر على الأقل، اتباعاً للهدي النبوي في تعاهد القرآن وختمه بانتظام.

### المعادلات

بعد مراجعة عقدة أو الاختبار فيها يُعطى أداء المتعلّم درجة $q$ من 0 إلى 5 (حيث 5 = إتقان تام دون تردد، و0 = تعذّر الاستذكار).

1. **معامل السهولة الجديد ($EF$):**
   $$
   EF' = \max\left(1.3, \; EF + \left(0.1 - (5 - q) \times (0.08 + (5 - q) \times 0.02)\right)\right)
   $$
2. **الفاصل التالي بالأيام ($I$):**
   - إذا كان $q < 3$ (لم يُتقن الحفظ بعد)، يبدأ العدّ من جديد:
     $$
     \text{Repetitions} = 0, \quad I = 1
     $$
   - إذا كان $q \ge 3$ (أُتقن الحفظ):
     - المرة الأولى ($n = 1$): $I_1 = 1$ يوم
     - المرة الثانية ($n = 2$): $I_2 = 3$ أيام
     - المرات التالية ($n > 2$):
       $$
       I_n = \min\left(30, \; \text{round}(I_{n-1} \times EF')\right)
       $$

### مثال بلغة Dart (Flutter)
```dart
class QuranReviewItem {
  final String nodeId;
  int repetitions;
  double easeFactor;
  int intervalDays;
  DateTime nextReviewDate;

  QuranReviewItem({
    required this.nodeId,
    this.repetitions = 0,
    this.easeFactor = 2.5,
    this.intervalDays = 0,
    required this.nextReviewDate,
  });

  /// خوارزمية مقترحة لتحديث جدولة مراجعة العقدة القرآنية
  void calculateNextReview(int qualityGrade) {
    // qualityGrade: من 0 إلى 5
    assert(qualityGrade >= 0 && qualityGrade <= 5);

    if (qualityGrade < 3) {
      // إعادة الجدولة لليوم التالي عند التعثر
      repetitions = 0;
      intervalDays = 1;
    } else {
      if (repetitions == 0) {
        intervalDays = 1;
      } else if (repetitions == 1) {
        intervalDays = 3;
      } else {
        intervalDays = (intervalDays * easeFactor).round();
        // الحد الأعلى: لا تبقى آية دون مراجعة أكثر من 30 يوماً
        if (intervalDays > 30) intervalDays = 30;
      }
      repetitions += 1;
    }

    // حساب معامل السهولة الجديد
    easeFactor = easeFactor + (0.1 - (5 - qualityGrade) * (0.08 + (5 - qualityGrade) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    nextReviewDate = DateTime.now().add(Duration(days: intervalDays));
  }
}
```

## 2. توليد الاختبارات والخيارات الخاطئة

### الفكرة

عند اختبار المتعلّم في عقدة أو سورة، ينبغي أن تكون الخيارات الخاطئة قريبة بما يكفي ليكون الاختبار حقيقياً. ويُراعى فيها أمران:

1. **احترام النص القرآني:** لا تُخلط الآيات ولا الكلمات ولا تُبعثر أبداً.
2. **خيارات خاطئة ذات معنى:** بدلاً من كلمات عشوائية لا صلة لها بالسياق، تؤخذ الخيارات الخاطئة من:
   - كلمات مماثلة وزناً أو رسماً من السورة نفسها أو الربع نفسه؛
   - فواصل الآيات المتشابهة (مثل `"عَلِيمٌ حَكِيمٌ"` و`"حَكِيمٌ عَلِيمٌ"` أو `"غَفُورٌ رَحِيمٌ"`)؛
   - بدايات الآيات القريبة في السورة نفسها، في أسئلة الآية التالية.

### الخطوات

1. **تحديد الصعوبة حسب مستوى المتعلّم:**
   - **مبتدئ:** فراغات في فواصل الآيات والكلمات المميزة فقط، مع 3 خيارات.
   - **متوسط:** فراغات في أواسط الآيات، مع خيارات من السورة نفسها.
   - **متقدم:** فراغات في المتشابهات اللفظية الدقيقة، مع خيارات متقاربة جداً في الإعراب والرسم.
2. **بناء الأسئلة من ملف العقدة:**
   - قراءة مصفوفة `activities` في العقدة (`node_xxx.json`).
   - أخذ كل سؤال مع جوابه الصحيح.
   - أخذ الخيارات الأخرى من مصفوفة `options` في العقدة أو من العقد المجاورة.

### مثال بلغة TypeScript / JavaScript

`QuizActivity` في المثال نموذج خاص بالتطبيق، فيلزم أولاً تحويل أنشطة العقدة (`fill_in_the_blank` و`next_ayah` و`next_ayah_sequence`) إليه.

```typescript
interface QuizActivity {
  id: string;
  type: 'fill_blank' | 'next_ayah';
  prompt: string;
  correctAnswer: string;
  options: string[];
}

interface GeneratedQuestion {
  questionId: string;
  type: string;
  prompt: string;
  shuffledOptions: string[];
  correctAnswerIndex: number;
}

/**
 * دالة مقترحة لتوليد وتجهيز أنشطة الاختبار من عقدة واحة القرآن
 */
export function buildAdaptiveQuiz(
  activities: QuizActivity[],
  maxQuestions: number = 5
): GeneratedQuestion[] {
  // 1. خلط الأنشطة واختيار عينة عشوائية متوازنة
  const selected = [...activities]
    .sort(() => Math.random() - 0.5)
    .slice(0, maxQuestions);

  // 2. صياغة كل سؤال وخلط خيارات الإجابة فقط (دون مساس بنص الآية)
  return selected.map((act, index) => {
    const uniqueOptions = Array.from(new Set([act.correctAnswer, ...act.options]));
    const shuffled = uniqueOptions.sort(() => Math.random() - 0.5);

    return {
      questionId: `q_${index + 1}_${act.id}`,
      type: act.type,
      prompt: act.prompt,
      shuffledOptions: shuffled,
      correctAnswerIndex: shuffled.indexOf(act.correctAnswer),
    };
  });
}
```

الذي يُخلط هو ترتيب خيارات الإجابة فقط، ولا يتغير نص الآية أبداً.

## نصائح أخرى

1. **العمل دون اتصال:** خزّن العقد محلياً بعد أول تحميل (مثلاً باستخدام SQLite أو Hive في Flutter)، لتعمل المراجعة والاختبارات دون إنترنت.
2. **عرض التفسير بعد الخطأ:** إذا أخطأ المتعلّم في آية، فاعرض عليه تفسيرها من الواجهة التي اخترتها قبل المحاولة التالية، فيعين فهم المعنى على الحفظ.
3. **تحفيز معتدل:** يمكن للنقاط والسلاسل اليومية أن تعين المتعلّم على المداومة على ورده اليومي.
