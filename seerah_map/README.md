# خريطة السيرة النبوية

> **المستودع:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **الرابط المباشر (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/`  
> **شبكة التوزيع (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/`  
> **المحتوى:** 28 حدثًا في 3 دفعات، مع الإحداثيات والتاريخ الهجري والآيات المتصلة بكل حدث | **الصيغة:** JSON (UTF-8)

---

## نظرة عامة

يضم هذا المجلد أحداثًا وغزوات من السيرة النبوية مع بياناتها الجغرافية. كل حدث مربوط بإحداثياته (`latitude` و`longitude`)، وتاريخه الهجري، وملخص عنه، والمشاركين فيه، ومراحله، والدروس المستفادة منه، ومصادره، والآيات القرآنية المتصلة به (`quranicConnections`). يمكن استعمال هذه البيانات لبناء خريطة تفاعلية للسيرة بأدوات مثل Mapbox أو Google Maps أو Leaflet.

ملفات الدفعات بالعربية. وتوجد ترجمات بالأسماء نفسها مع لاحقة اللغة: `.en.json` و`.de.json` و`.ru.json`، وكذلك للفهرس (`manifest.en.json` وغيره).

---

## الملفات

| الملف | الأحداث | العدد | المحتوى |
|---|---|---|---|
| `seerah_major_events_batch_01.json` | `seerah_001` – `seerah_008` | 8 | كبرى الغزوات والأحداث: من بدر إلى تبوك |
| `seerah_major_events_batch_02.json` | `seerah_009` – `seerah_018` | 10 | محطات مكة والهجرة وبدايات المدينة |
| `seerah_major_events_batch_03.json` | `seerah_019` – `seerah_028` | 10 | أحداث العهد المدني المتأخر وحجة الوداع ووفاة النبي ﷺ |
| `manifest.json` | | | فهرس الدفعات الثلاث |

---

## روابط الجلب

* **jsDelivr:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json
  ```
* **GitHub (Raw):**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/seerah_major_events_batch_01.json
  ```
* **الفهرس (manifest):**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json
  ```

الدفعتان الثانية والثالثة بالنمط نفسه (`seerah_major_events_batch_02.json` و`seerah_major_events_batch_03.json`).

---

## بنية البيانات

كل ملف دفعة مصفوفة من الأحداث. مثال مختصر:

```json
{
  "eventId": "seerah_001",
  "title": "غزوة بدر الكبرى (يوم الفرقان)",
  "period": "madani",
  "yearHijri": 2,
  "monthHijri": "رمضان",
  "dayHijri": 17,
  "location": {
    "name": "ميدان بدر",
    "modernRegion": "منطقة المدينة المنورة - محافظة بدر",
    "modernCountry": "SA",
    "latitude": 23.77227,
    "longitude": 38.78964
  },
  "summary": "خرج المسلمون لاعتراض قافلة قريش، ثم واجهوا جيشاً وانتهت المعركة بانتصار المسلمين...",
  "quranicConnections": [
    {
      "surahNumber": 8,
      "surahName": "الأنفال",
      "ayahStart": 5,
      "ayahEnd": 19,
      "context": "تتناول خروج المؤمنين للقاء العدو ودعاءهم وتأييدهم في بدر."
    }
  ]
}
```

### الحقول

- `eventId`: معرّف الحدث، من `seerah_001` إلى `seerah_028`.
- `title`: اسم الحدث.
- `period`: `makki` أو `madani`.
- `yearHijri`: السنة الهجرية. القيم السالبة للأحداث المكية تعني عدد السنين قبل الهجرة (مثلًا `-13` لبدء الوحي).
- `monthHijri` و`dayHijri`: الشهر واليوم الهجريان، وقيمتهما `null` حين لا يثبت تحديدهما (اليوم غير محدد في 20 حدثًا، والشهر في حدث واحد).
- `location`: الاسم (`name`)، والمنطقة الحديثة (`modernRegion`)، ورمز الدولة (`modernCountry`)، والإحداثيات (`latitude` و`longitude`). كثير من الإحداثيات دبابيس تقريبية تمثل المنطقة، ويُذكر ذلك في اسم الموضع (مثل «موضع تقريبي»).
- `summary`: ملخص الحدث.
- `quranicConnections`: الآيات المتصلة بالحدث: رقم السورة واسمها، وأول آية وآخر آية، وبيان الصلة (`context`).
- `participants`: القادة من المسلمين (`muslimLeaders`) ومن الطرف الآخر (`opposingLeaders`)، والأعداد (`muslimCount` و`opposingCount`)، وتكون الأعداد `null` حين لا يثبت رقم.
- `timelineMilestones`: مراحل الحدث بالترتيب، نصوصًا.
- `lessonsLearned`: دروس مستفادة، نصوصًا.
- `sourceReferences`: المصادر، نصوصًا تضم اسم الكتاب أو الموقع ورابطه.

---

## مثال: Flutter / Dart

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class SeerahMapService {
  static const String endpoint = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json';

  static Future<List<dynamic>> fetchEvents() async {
    final response = await http.get(Uri.parse(endpoint));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah map events');
  }
}
```

لجلب الأحداث كلها، اقرأ أسماء الملفات من `manifest.json` واجلب كل دفعة بالطريقة نفسها.

---

## الترخيص

هذا المحتوى مرخّص وفق رخصة CC BY-NC 4.0، باستثناء ما هو مذكور في ملف LICENSE (الخط، مواد الأطراف الأخرى، الهوية البصرية، الصور المجمّعة). التفاصيل في LICENSE وATTRIBUTION.md.
