# بيانات القرآن الكريم وإحداثيات الآيات (حفص وورش)

يحتوي هذا المجلد على نصوص السور وإحداثيات الآيات على صفحات المصحف، مطابقةً لمصاحف مجمع الملك فهد لطباعة المصحف الشريف (KFGQPC)، بروايتين:

1. حفص عن عاصم: 6236 آية (العد الكوفي).
2. ورش عن نافع من طريق الأزرق: 6214 آية (العد المدني الأخير).

## الملفات

```text
quran/
├── hafs/                          # رواية حفص عن عاصم
│   ├── manifest.json              # فهرس السور الـ 114 (الأرقام، الصفحات، عدد الآيات)
│   ├── surahs/                    # 114 ملف JSON، ملف لكل سورة (001.json إلى 114.json)
│   │   └── 001.json               # النص العثماني + نص إملائي للبحث + أرقام الآيات
│   └── coordinates/               # 604 ملفات JSON، ملف لكل صفحة
│       └── 001.json -> 604.json   # مضلعات الآيات (polygons) على الصفحة
│
├── warsh/                         # رواية ورش عن نافع
│   ├── manifest.json              # فهرس السور الـ 114 بترقيم ورش
│   ├── surahs/                    # 114 ملف JSON، ملف لكل سورة (001.json إلى 114.json)
│   │   └── 001.json               # النص العثماني لرواية ورش + نص إملائي + أرقام الآيات
│   └── coordinates/               # 604 ملفات JSON لصفحات ورش
│       └── 001.json -> 604.json   # مضلعات الآيات (polygons) على الصفحة
│
├── viewer.html                    # مستعرض لمراجعة الإحداثيات
└── README.md                      # هذا الملف
```

صفحات المصحف بصيغة SVG (1,208 صفحات لحفص وورش معاً) غير موجودة في المستودع حتى لا يكبر حجمه، وهي مستضافة على شبكة CDN (`https://heq-cdn.b-cdn.net/mushaf/`). الروابط في الجدول أدناه.

## إحداثيات الآيات

لكل صفحة من صفحات المصحف الـ 604 ملف JSON في `coordinates/{page}.json`. يحتوي الملف على مصفوفة بالآيات الموجودة على الصفحة، ولكل آية مضلعها (`polygon`):

```json
[
  {
    "ayahNumber": 1,
    "surahNumber": 1,
    "x": 66.48,
    "y": 34.46,
    "polygon": "181.08,18.31 57.54,18.31 57.54,48.94 181.08,48.94"
  },
  {
    "ayahNumber": 2,
    "surahNumber": 1,
    "x": 66.5,
    "y": 64.9,
    "polygon": "195.43,49.25 43.19,49.25 43.19,79.88 195.43,79.88"
  }
]
```

استخدامات الإحداثيات:

1. تظليل الآية مع التلاوة: حين يقرأ القارئ آية، يظلّل التطبيق مضلعها بلون شفاف.
2. اختيار الآية باللمس: حين ينقر المستخدم على الصفحة، يحدّد التطبيق المضلع الذي وقع فيه النقر، ثم يعرض التفسير أو يشغّل التلاوة.

## روابط CDN

صفحات المصحف (SVG) وإحداثيات الآيات ونصوص السور متاحة للاستخدام غير التجاري (CC BY-NC 4.0) على هذه الروابط:

| الملف | رواية حفص | رواية ورش |
|---|---|---|
| صفحة المصحف (SVG) | `https://heq-cdn.b-cdn.net/mushaf/hafs/svg/{page}.svg` | `https://heq-cdn.b-cdn.net/mushaf/warsh/svg/{page}.svg` |
| إحداثيات الآيات (JSON) | `https://heq-cdn.b-cdn.net/mushaf/hafs/coordinates/{page}.json` | `https://heq-cdn.b-cdn.net/mushaf/warsh/coordinates/{page}.json` |
| نصوص السور (JSON) | `https://heq-cdn.b-cdn.net/mushaf/hafs/surahs/{surah}.json` | `https://heq-cdn.b-cdn.net/mushaf/warsh/surahs/{surah}.json` |

## المستعرض (`viewer.html`)

لمراجعة الإحداثيات ومطابقة الصفحات والآيات:

1. افتح `quran/viewer.html` في متصفح (Chrome أو Edge أو Safari أو Firefox).
2. اختر الرواية: حفص أو ورش.
3. اختر رقم السورة أو رقم الصفحة (1 إلى 604).
4. مرّر الفأرة فوق أي آية لترى تظليلها، ونصها بالرسم العثماني، وبيانات المضلع.

## مثال بلغة Flutter لرسم مضلع الآية

```dart
import 'package:flutter/material.dart';

class AyahPolygonPainter extends CustomPainter {
  final List<Offset> points;
  final Color highlightColor;

  AyahPolygonPainter({required this.points, this.highlightColor = const Color(0x5510B981)});

  @override
  void paint(Canvas canvas, Size size) {
    if (points.isEmpty) return;

    final paint = Paint()
      ..color = highlightColor
      ..style = PaintingStyle.fill;

    final borderPaint = Paint()
      ..color = const Color(0xFF10B981)
      ..strokeWidth = 2.0
      ..style = PaintingStyle.stroke;

    final path = Path();
    path.moveTo(points[0].dx, points[0].dy);
    for (int i = 1; i < points.length; i++) {
      path.lineTo(points[i].dx, points[i].dy);
    }
    path.close();

    canvas.drawPath(path, paint);
    canvas.drawPath(path, borderPaint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}
```
