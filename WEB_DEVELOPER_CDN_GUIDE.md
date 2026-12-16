# دليل المطور لاستدعاء البيانات عبر CDN | Developer guide: fetching the data over a CDN

[العربية](#بالعربية) · [English](#in-english)

---

## بالعربية

يشرح هذا الدليل كيف تستدعي ملفات JSON والأصول من هذا المستودع مباشرة عبر jsDelivr أو GitHub، من موقع ويب أو تطبيق جوال، دون تنزيل المستودع كله. البيانات متاحة للاستخدام غير التجاري برخصة CC BY-NC 4.0، مع استثناءات مذكورة في قسم [الرخصة](#الرخصة).

### صيغة الروابط

عبر jsDelivr:

```text
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@{VERSION}/{PATH}
```

أو مباشرة من GitHub:

```text
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/{VERSION}/{PATH}
```

- `{PATH}` هو مسار الملف في المستودع كما هو، مثل `tajweed/manifest.json`. المسارات حساسة لحالة الأحرف (`ALnawoi` غير `alnawoi`).
- `{VERSION}` اسم فرع أو وسم (tag):
  - في الإنتاج ثبّت وسم إصدار، مثل `@data-v1.7.0`. بذلك لا يتغير الملف تحت تطبيقك إذا تغيرت بنية البيانات لاحقاً، ويبقى كاش jsDelivr ثابتاً.
  - في التطوير يمكنك استخدام `@main` للحصول على آخر نسخة.
- الطلب `HTTPS GET`، والاستجابة `application/json` لملفات البيانات.

**الإصدارات.** لكل حزمة إصدار مستقل. البيانات العربية تحمل وسوماً بصيغة `data-vX.Y.Z`، وكل ترجمة بصيغة `translation-xx-vX.Y.Z` (مثل `translation-en-v1.6.0`). الإصدارات الحالية وما تغير في كل إصدار في [`CHANGELOG.md`](CHANGELOG.md)، والإصدارات المنشورة في [صفحة Releases](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open/releases). إن كنت تستخدم ملفات مترجمة فثبّت وسم الترجمة التي تحتاجها.

**أسماء المجلدات.** بعض المجلدات القديمة تحمل أسماء بأحرف كبيرة وصغيرة (`ALnawoi`، `AlSera_Alnabaoia`)، وتبقى كما هي حتى لا تنكسر الروابط القائمة. المجلدات الجديدة تُسمّى بأحرف صغيرة بصيغة `snake_case` (مثل `adhkar` و`quran_tafseer`).

### الملفات المترجمة

الملف المترجم يوضع بجانب الملف العربي، ويُضاف رمز اللغة قبل `.json`:

```text
tajweed/manifest.json       العربية (الأصل)
tajweed/manifest.en.json    الإنجليزية
tajweed/manifest.de.json    الألمانية
tajweed/manifest.ru.json    الروسية
```

ليست كل المجموعات مترجمة إلى اللغات الثلاث؛ تحقق من وجود الملف قبل استدعائه (التفاصيل في كل قسم أدناه).

نصوصنا (العناوين والشروح والأسئلة) تُرجمت بمساعدة الذكاء الاصطناعي ورُوجع جزء منها. أما معاني الآيات ونصوص الأحاديث فلا تُترجم آلياً أبداً: تُنقل حرفياً من ترجمة منشورة مع مصدرها (QuranEnc.com وHadeethEnc.com، انظر [`sources/islamhouse/`](sources/islamhouse/))، وحيث لا توجد ترجمة منشورة بتلك اللغة تبقى علامة في مكانها:

- `[[quran-meaning:S:A]]` معنى الآية A من السورة S.
- `[[hadith-translation:…]]` ترجمة حديث، مثل `[[hadith-translation:nawawi_40_12]]`.

اعرض هذه العلامات كما يناسب تطبيقك (مثلاً اعرض النص العربي وحده). التفاصيل في [`reviews/README.md`](reviews/README.md).

### الفهارس (manifest)

بدلاً من كتابة رابط كل درس يدوياً، استدعِ ملف `manifest.json` للمجموعة مرة واحدة لبناء القوائم، ثم اجلب الملف الذي يختاره المستخدم. جدول الفهارس وروابطها في [القسم المشترك](#الفهارس--manifests) بعد النسخة الإنجليزية.

### نماذج البيانات والروابط المباشرة

الروابط المباشرة لكل مجموعة، ونماذج بنية JSON، وأمثلة الكود موجودة في الأقسام المشتركة أدناه، وأوصافها بالعربية والإنجليزية.

### ملاحظات تقنية

1. روابط jsDelivr وraw.githubusercontent.com تسمح بالطلب من أي نطاق (CORS)، فتعمل من المتصفح مباشرة.
2. احفظ الملفات في كاش محلي في تطبيقك بدلاً من طلبها في كل مرة.
3. اقرأ الاستجابة بترميز UTF-8 حتى تظهر الحروف العربية والتشكيل صحيحة.
4. بعد تحديث ملف على فرع `main` يمكن تفريغ كاش jsDelivr له بطلب:
   ```text
   https://purge.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/{PATH}
   ```
   الوسوم الثابتة لا تحتاج إلى ذلك لأن محتواها لا يتغير.

### الرخصة

البيانات والمحتوى التعليمي برخصة CC BY-NC 4.0، والأكواد في `scripts/` برخصة MIT. لا تشمل رخصة المستودع: مجلد `fonts/` (اتفاقية مجمع الملك فهد)، ونص القرآن والمضلعات وصفحات SVG القادمة من أطراف أخرى، وعناصر الهوية البصرية، والصور المجمّعة في `wallper/` و`images/reciters/`، ولا التفسير الميسر ومعاني الكلمات من Quran.com، ولا نصوص IslamHouse في `sources/islamhouse/`. التفاصيل في [`LICENSE`](LICENSE) و[`ATTRIBUTION.md`](ATTRIBUTION.md).

---

## In English

This guide explains how to fetch the JSON files and assets of this repository directly over jsDelivr or GitHub, from a website or a mobile app, without downloading the whole repository. The data is free for non-commercial use under CC BY-NC 4.0, with the exceptions listed under [Licence](#licence).

### URL pattern

Through jsDelivr:

```text
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@{VERSION}/{PATH}
```

Or straight from GitHub:

```text
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/{VERSION}/{PATH}
```

- `{PATH}` is the file's path in the repository, for example `tajweed/manifest.json`. Paths are case-sensitive (`ALnawoi` is not `alnawoi`).
- `{VERSION}` is a branch or a tag:
  - In production, pin a release tag such as `@data-v1.7.0`. The file then does not change under your app if the data structure changes later, and the jsDelivr cache stays stable.
  - In development you can use `@main` to get the latest version.
- Requests are `HTTPS GET`; data files are served as `application/json`.

**Versions.** Each package has its own version. The Arabic data is tagged `data-vX.Y.Z` and each translation `translation-xx-vX.Y.Z` (for example `translation-en-v1.6.0`). The current versions and what changed in each are in [`CHANGELOG.md`](CHANGELOG.md); published releases are on the [Releases page](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open/releases). If you use translated files, pin the translation tag you need.

**Folder names.** Some older folders use mixed case (`ALnawoi`, `AlSera_Alnabaoia`); they keep their names so existing links do not break. New folders use lowercase `snake_case` (for example `adhkar` and `quran_tafseer`).

### Translated files

A translated file sits next to the Arabic file, with the language code before `.json`:

```text
tajweed/manifest.json       Arabic (the source)
tajweed/manifest.en.json    English
tajweed/manifest.de.json    German
tajweed/manifest.ru.json    Russian
```

Not every dataset is translated into all three languages; check that a file exists before you request it (each section below says which languages exist).

Our own texts (titles, explanations, questions) were translated with the help of AI and partly reviewed. Verse meanings and hadith texts are never machine-translated: they are quoted word for word from a published translation with its source (QuranEnc.com and HadeethEnc.com, see [`sources/islamhouse/`](sources/islamhouse/)). Where no published translation exists in that language, a marker stays in its place:

- `[[quran-meaning:S:A]]` the meaning of ayah A of surah S.
- `[[hadith-translation:…]]` the translation of a hadith, for example `[[hadith-translation:nawawi_40_12]]`.

Show these markers in whatever way suits your app (for example, show the Arabic text alone). Details in [`reviews/README.md`](reviews/README.md).

### Manifests

Instead of hard-coding the link of every lesson, fetch the dataset's `manifest.json` once to build the menus, then fetch the file the user picks. The manifests and their links are in the [shared section](#الفهارس--manifests) below.

### Data samples and direct links

The direct links for each dataset, the JSON samples and the code samples are in the shared sections below, described in Arabic and English.

### Technical notes

1. jsDelivr and raw.githubusercontent.com allow requests from any origin (CORS), so they work from the browser directly.
2. Cache the files locally in your app instead of requesting them every time.
3. Decode responses as UTF-8 so that Arabic letters and diacritics display correctly.
4. After a file changes on the `main` branch you can purge its jsDelivr cache by requesting:
   ```text
   https://purge.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/{PATH}
   ```
   Pinned tags do not need this, because their content never changes.

### Licence

The data and educational content are under CC BY-NC 4.0; the code in `scripts/` is under MIT. The repository licence does not cover: the `fonts/` folder (King Fahd Complex agreement); Quran text, polygons and SVG pages from third parties; the brand assets; the collected images in `wallper/` and `images/reciters/`; Tafsir al-Muyassar and the word meanings from Quran.com; and the IslamHouse texts in `sources/islamhouse/`. Details in [`LICENSE`](LICENSE) and [`ATTRIBUTION.md`](ATTRIBUTION.md).

---

## الفهارس | Manifests

الروابط أدناه تستخدم `@main`؛ استبدله بوسم إصدار في الإنتاج. The links below use `@main`; replace it with a release tag in production.

| المجموعة / Dataset | الفهرس / Manifest | المحتوى | Content | اللغات / Languages |
| :--- | :--- | :--- | :--- | :--- |
| التجويد / Tajweed | [`tajweed/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json) | 10 أبواب، 50 درساً (4 دروس واختبار في كل باب) | 10 modules, 50 lessons (4 lessons and a test in each) | ar, en, de, ru |
| الفقه الشافعي / Shafi'i fiqh | [`fiqh/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json) | الطهارة، الصلاة (مستويان)، الصيام (مستويان): 31 ملفاً. ملفات الزكاة والحج موجودة في المجلد لكنها غير مدرجة في الفهرس بعد | Purification, prayer (2 levels), fasting (2 levels): 31 files. The Zakah and Hajj files are in the folder but not listed in the manifest yet | ar, en, de, ru (الزكاة والحج بالعربية فقط / Zakah and Hajj in Arabic only) |
| واحة القرآن / Quran Oasis | [`quran_oasis/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json) | عقد حفظ للمصحف كاملاً: 30 جزءاً، 114 سورة، 1,137 عقدة، 13,138 نشاطاً | Memorization nodes for the whole Quran: 30 juz, 114 surahs, 1,137 nodes, 13,138 activities | ar, en, de, ru |
| السيرة النبوية / Seerah | [`AlSera_Alnabaoia/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json) | 8 أبواب زمنية، 59 درساً من المولد إلى الوفاة | 8 chronological chapters, 59 lessons from the birth to the passing of the Prophet ﷺ | ar, en, de, ru |
| الأربعون النووية / Nawawi's Forty | [`ALnawoi/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json) | 40 حديثاً مع الأسانيد والتخريج (الحديثان 41 و42 قيد المراجعة) | 40 hadiths with chains and takhrij (hadiths 41 and 42 are under review) | ar, en, de, ru |
| خريطة السيرة / Seerah map | [`seerah_map/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json) | 28 حدثاً في 3 دفعات، بإحداثيات وربط بالآيات | 28 events in 3 batches, with coordinates and links to ayat | ar, en, de, ru |
| المصحف، رواية حفص / Quran, Hafs | [`quran/hafs/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran/hafs/manifest.json) | 114 سورة، 6,236 آية، مع صفحة البداية والنهاية لكل سورة | 114 surahs, 6,236 ayahs, with the first and last page of each surah | ar |
| المصحف، رواية ورش / Quran, Warsh | [`quran/warsh/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran/warsh/manifest.json) | 114 سورة، 6,214 آية (العد المدني) | 114 surahs, 6,214 ayahs (Madani count) | ar |

---

## الروابط المباشرة | Direct links

### الأربعون النووية | Nawawi's Forty (`ALnawoi/`)

| الملف / File | المحتوى | Content |
| :--- | :--- | :--- |
| [`nawawi_40_complete.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json) | الأحاديث الأربعون في مصفوفة واحدة: المتن والسند والتخريج والفوائد | All 40 hadiths in one array: text, chain, takhrij and lessons |
| [`nawawi_40_batch_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json) | الأحاديث 1 إلى 10 | Hadiths 1 to 10 |
| [`nawawi_40_batch_02.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json) | الأحاديث 11 إلى 20 | Hadiths 11 to 20 |
| [`nawawi_40_batch_03.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json) | الأحاديث 21 إلى 30 | Hadiths 21 to 30 |
| [`nawawi_40_batch_04.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json) | الأحاديث 31 إلى 40 | Hadiths 31 to 40 |

<details>
<summary>نموذج بيانات الحديث | Hadith data sample</summary>

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "إنما الأعمال بالنيات",
    "matn": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى...",
    "primarySahabi": "عمر بن الخطاب رضي الله عنه",
    "takhrij": "أخرجه البخاري (1) ومسلم (1907)؛ ...",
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
      }
    ],
    "coreFiqhTopics": ["النية والإخلاص", "الهجرة إلى الله ورسوله", "أعمال القلوب"],
    "briefMeaning": "يبيّن الحديث أن اعتبار العمل وثوابه تابعان لنية صاحبه ومقصده.",
    "pedagogicalPoints": ["النية أساس قبول العمل", "من قصد بعمله غرضًا دنيويًا فله ما قصد"]
  }
]
```
</details>

### خريطة السيرة | Seerah map (`seerah_map/`)

| الملف / File | المحتوى | Content |
| :--- | :--- | :--- |
| [`seerah_major_events_batch_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json) | 8 أحداث (`seerah_001` إلى `seerah_008`): بدر، أحد، إجلاء بني النضير، الخندق، الحديبية، خيبر، فتح مكة، تبوك | 8 events (`seerah_001` to `seerah_008`): Badr, Uhud, the expulsion of Banu al-Nadir, the Trench, Hudaybiyyah, Khaybar, the conquest of Makkah, Tabuk |
| [`seerah_major_events_batch_02.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_02.json) | 10 أحداث (`seerah_009` إلى `seerah_018`): محطات مكة والهجرة وبدايات المدينة | 10 events (`seerah_009` to `seerah_018`): Makkan milestones, the Hijrah and early Madinah |
| [`seerah_major_events_batch_03.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_03.json) | 10 أحداث (`seerah_019` إلى `seerah_028`): العهد المدني المتأخر وحجة الوداع | 10 events (`seerah_019` to `seerah_028`): later Madinah events and the Farewell Pilgrimage |

كل حدث يحمل `latitude` و`longitude` لعرضه على خرائط مثل Leaflet أو Mapbox أو Google Maps. Every event carries `latitude` and `longitude` for maps such as Leaflet, Mapbox or Google Maps.

<details>
<summary>نموذج بيانات الحدث | Event data sample</summary>

```json
[
  {
    "eventId": "seerah_001",
    "title": "غزوة بدر الكبرى (يوم الفرقان)",
    "period": "madani",
    "yearHijri": 2,
    "monthHijri": "رمضان",
    "dayHijri": 17,
    "location": {
      "name": "ميدان بدر (موضع تقريبي)",
      "modernRegion": "منطقة المدينة المنورة - محافظة بدر",
      "modernCountry": "SA",
      "latitude": 23.77227,
      "longitude": 38.78964
    },
    "summary": "...",
    "quranicConnections": [
      {
        "surahNumber": 8,
        "surahName": "الأنفال",
        "ayahStart": 5,
        "ayahEnd": 19,
        "context": "تتناول خروج المؤمنين للقاء العدو، ودعاءهم وإمدادهم وتأييدهم في بدر."
      }
    ],
    "participants": [],
    "timelineMilestones": [],
    "lessonsLearned": [],
    "sourceReferences": []
  }
]
```
</details>

### السيرة النبوية | Seerah curriculum (`AlSera_Alnabaoia/`)

| الباب / Chapter | الملف / File | Content |
| :--- | :--- | :--- |
| 1. مكة قبل البعثة والمولد والنشأة | [`01_makka_w_wlada_alrasul.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json) | Pre-Islamic Makkah, birth and upbringing |
| 2. بدء الوحي والدعوة في مكة | [`02_alwahy_waldawa_fi_makka.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/02_alwahy_waldawa_fi_makka.json) | The beginning of revelation and the call in Makkah |
| 3. التمهيد للهجرة والبيعات | [`03_altamhid_lilhijra.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/03_altamhid_lilhijra.json) | The pledges and the preparation for the Hijrah |
| 4. الهجرة وبناء المجتمع المدني | [`04_alhijra_wbina_almadina.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/04_alhijra_wbina_almadina.json) | The Hijrah and building Madinah |
| 5. تثبيت المجتمع والدفاع عن الرسالة | [`05_tathbit_almujtama_waldifaa.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/05_tathbit_almujtama_waldifaa.json) | Strengthening the community and its defence |
| 6. اتساع الدعوة وفتح مكة | [`06_ittisaa_aldawa_wfath_makka.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/06_ittisaa_aldawa_wfath_makka.json) | The spread of the call and the conquest of Makkah |
| 7. حجة الوداع والوفود | [`07_hajjat_alwadaa_walwufud.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/07_hajjat_alwadaa_walwufud.json) | The delegations and the Farewell Pilgrimage |
| 8. آخر حياة الرسول ﷺ وأثر الرسالة | [`08_akhir_hayat_alrasul_wathar_alrisala.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/08_akhir_hayat_alrasul_wathar_alrisala.json) | The last days of the Prophet ﷺ and the legacy of the message |

<details>
<summary>نموذج درس السيرة | Seerah lesson sample</summary>

```json
[
  {
    "lesson_id": "01_makka_quraysh",
    "title": "مكة وقريش قبل البعثة",
    "steps": [
      {
        "type": "concept",
        "title": "مكة والبيت الحرام",
        "content": "كانت مكة موطن البيت الحرام، وإليه يقصد الناس للحج...",
        "sources": [
          {
            "book": "السيرة النبوية لابن هشام، أخبار مكة وقريش",
            "link": "https://islamweb.net/ar/library/content/58/0/"
          }
        ]
      },
      {
        "type": "question",
        "question_type": "multiple_choice",
        "question_text": "ما أبرز ما أكسب مكة مكانتها الدينية عند العرب؟",
        "options": ["وجود البيت الحرام", "كونها عاصمة للروم", "وقوعها على نهر كبير"],
        "correct_answer_index": 0,
        "explanation": "ارتبطت مكانة مكة بالبيت الحرام والحج إليه."
      }
    ]
  }
]
```
</details>

### الفقه الشافعي | Shafi'i fiqh (`fiqh/`)

**الطهارة | Purification (`fiqh/01_Taharah/`)**

| الملف / File | المحتوى | Content |
| :--- | :--- | :--- |
| [`01_water_and_purity.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/01_Taharah/01_water_and_purity.json) | أنواع المياه وأحكامها | Types of water and their rulings |
| [`02_wudu_fard_and_sunnah.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/01_Taharah/02_wudu_fard_and_sunnah.json) | فروض الوضوء وسننه | Obligations and sunnahs of wudu |
| [`03_nullifiers_of_wudu.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/01_Taharah/03_nullifiers_of_wudu.json) | نواقض الوضوء | What breaks wudu |
| [`04_ghusl_and_major_purification.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/01_Taharah/04_ghusl_and_major_purification.json) | موجبات الغسل وأركانه وسننه | Ghusl: when it is required, its pillars and sunnahs |
| [`05_tayammum_and_wiping.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/01_Taharah/05_tayammum_and_wiping.json) | التيمم والمسح على الخفين والجبيرة | Tayammum and wiping over socks and splints |
| [`06_boss_level_taharah.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/01_Taharah/06_boss_level_taharah.json) | اختبار الطهارة | Purification test |

**الصلاة، المستوى الأول | Prayer, level 1 (`fiqh/02_Salah/level_1/`)**

- مواقيت الصلوات والأذان — Prayer times and the adhan: [`01_prayer_times_and_adhan.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_1/01_prayer_times_and_adhan.json)
- شروط صحة الصلاة — Conditions of prayer: [`02_conditions_of_prayer.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_1/02_conditions_of_prayer.json)
- أركان الصلاة وسننها — Pillars and sunnahs: [`03_pillars_and_sunnahs.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_1/03_pillars_and_sunnahs.json)
- سنن الأبعاض والهيئات وسجود السهو — Ab'ad and hay'at sunnahs, prostration of forgetfulness: [`04_abd_hayat_and_sujood.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_1/04_abd_hayat_and_sujood.json)
- مبطلات الصلاة ومكروهاتها — What invalidates prayer and what is disliked: [`05_nullifiers_and_disliked_acts.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_1/05_nullifiers_and_disliked_acts.json)
- اختبار المستوى الأول — Level 1 test: [`06_boss_level_salah.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_1/06_boss_level_salah.json)

**الصلاة، المستوى الثاني | Prayer, level 2 (`fiqh/02_Salah/level_2/`)**

- صلاة الجماعة والإمامة — Congregational prayer and leading it: [`01_congregational_prayer_and_imamate.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_2/01_congregational_prayer_and_imamate.json)
- صلاة المسافر (القصر والجمع) — The traveller's prayer (shortening and combining): [`02_traveler_prayer.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_2/02_traveler_prayer.json)
- صلاة الجمعة — The Friday prayer: [`03_friday_prayer.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_2/03_friday_prayer.json)
- العيدان والكسوف والاستسقاء والجنائز — Eid, eclipse, rain and funeral prayers: [`04_special_prayers_and_funerals.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_2/04_special_prayers_and_funerals.json)
- سجود السهو والتلاوة والشكر — Prostrations of forgetfulness, recitation and thanks: [`05_prostrations_sahw_tilawah_shukr.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_2/05_prostrations_sahw_tilawah_shukr.json)
- اختبار المستوى الثاني — Level 2 test: [`06_boss_level_salah_l2.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/02_Salah/level_2/06_boss_level_salah_l2.json)

**الصيام، المستوى الأول | Fasting, level 1 (`fiqh/04_Sawm/level_1/`)**

- تعريف الصيام وشروطه — Definition and conditions: [`01_fasting_definition_and_conditions.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/01_fasting_definition_and_conditions.json)
- ثبوت الشهر وليلة القدر — Sighting the moon and Laylat al-Qadr: [`02_moon_sighting_and_laylat_al_qadr.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/02_moon_sighting_and_laylat_al_qadr.json)
- النية والإمساك — Intention and abstaining: [`03_fasting_intention_and_abstinence.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/03_fasting_intention_and_abstinence.json)
- سنن الصيام وآدابه — Sunnahs and etiquette: [`04_fasting_sunnahs_and_etiquette.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/04_fasting_sunnahs_and_etiquette.json)
- مفطرات الصوم ومكروهاته — What breaks the fast and what is disliked: [`05_fasting_invalidators_and_disliked_acts.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/05_fasting_invalidators_and_disliked_acts.json)
- اختبار المستوى الأول — Level 1 test: [`06_boss_level_sawm.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/06_boss_level_sawm.json)

**الصيام، المستوى الثاني | Fasting, level 2 (`fiqh/04_Sawm/level_2/`)**

- الأعذار المبيحة للفطر والفدية — Excuses for not fasting and the fidyah: [`01_fasting_excuses_and_redemption.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_2/01_fasting_excuses_and_redemption.json)
- الكفارة والإمساك لحرمة الوقت — Expiation and abstaining out of respect for the day: [`02_fasting_expiation_and_holding_time.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_2/02_fasting_expiation_and_holding_time.json)
- صوم التطوع والأيام المحرمة والمكروهة — Voluntary fasts, forbidden and disliked days: [`03_fasting_voluntary_and_prohibited_days.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_2/03_fasting_voluntary_and_prohibited_days.json)
- الاعتكاف — I'tikaf: [`04_fasting_i'tikaf_sunnah_and_invalidators.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_2/04_fasting_i'tikaf_sunnah_and_invalidators.json) (اسم الملف فيه علامة `'`؛ رمّزها `%27` إن احتجت / the file name contains `'`; encode it as `%27` if needed)
- النذر والتتابع في الصوم — Vowed fasts and consecutive days: [`05_fasting_vows_and_continuity_rules.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_2/05_fasting_vows_and_continuity_rules.json)
- اختبار المستوى الثاني — Level 2 test: [`06_boss_level_sawm_l2.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_2/06_boss_level_sawm_l2.json)
- ملحق: مفاهيم شائعة ومستحبات — Appendix: common misconceptions and recommended acts: [`fasting_enrichment_misconceptions.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_2/fasting_enrichment_misconceptions.json)

**الزكاة والحج | Zakah and Hajj (`fiqh/03_Zakah/`, `fiqh/05_Hajj/`)**

ستة ملفات لكل منهما، بالعربية فقط، وغير مدرجة في `fiqh/manifest.json` بعد. Six files each, in Arabic only, not listed in `fiqh/manifest.json` yet.

- الزكاة — Zakah: [`01_zakat_conditions_and_eligible_wealth.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/03_Zakah/01_zakat_conditions_and_eligible_wealth.json) · [`02_zakat_trade_goods_minerals_and_co_ownership.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/03_Zakah/02_zakat_trade_goods_minerals_and_co_ownership.json) · [`03_zakat_nisab_and_rates.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/03_Zakah/03_zakat_nisab_and_rates.json) · [`04_zakat_al_fitr.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/03_Zakah/04_zakat_al_fitr.json) · [`05_zakat_recipients_and_etiquettes.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/03_Zakah/05_zakat_recipients_and_etiquettes.json) · [`06_boss_level_zakat.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/03_Zakah/06_boss_level_zakat.json)
- الحج — Hajj: [`01_hajj_conditions_and_pillars.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/05_Hajj/01_hajj_conditions_and_pillars.json) · [`02_hajj_miqats_and_duties.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/05_Hajj/02_hajj_miqats_and_duties.json) · [`03_hajj_prohibitions_and_penalties.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/05_Hajj/03_hajj_prohibitions_and_penalties.json) · [`04_hajj_fidyah_and_missed_or_blocked.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/05_Hajj/04_hajj_fidyah_and_missed_or_blocked.json) · [`05_hajj_udhiyah_aqiqah_and_visitation.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/05_Hajj/05_hajj_udhiyah_aqiqah_and_visitation.json) · [`06_boss_level_hajj.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/05_Hajj/06_boss_level_hajj.json)

<details>
<summary>نموذج درس الفقه | Fiqh lesson sample</summary>

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "أنواع المياه وحكم كل نوع",
      "content": "تنقسم المياه في الفقه الشافعي إلى أربعة أقسام رئيسية...",
      "example": "الماء الذي يُجمع من المطر أو مياه العيون والآبار يُعد ماءً مطلقاً طاهراً مطهراً...",
      "sources": [
        {
          "book": "متن أبي شجاع (غاية الاختصار)",
          "link": "https://shamela.ws/book/9780/1"
        }
      ]
    },
    {
      "type": "question",
      "question_type": "scenario_based",
      "scenario_text": "توضأ أحمد بماء وُضع فيه زعفران وورد كثير فتغير لونه ورائحته...",
      "question_text": "ما حكم صحة طهارة أحمد ووضوئه بهذا الماء في المذهب الشافعي؟",
      "options": ["طاهر مطهر يصح به الوضوء", "طاهر غير مطهر لا يصح به الوضوء", "نجس لا يجوز استعماله"],
      "correct_answer_index": 1,
      "explanation": "إذا تغير الماء تغيراً كثيراً بطاهر خالطه استغنى الماء عنه سُلب طهوريته."
    }
  ]
}
```
</details>

### التجويد | Tajweed (`tajweed/`)

عشرة أبواب، في كل باب أربعة دروس واختبار. القائمة الكاملة في `tajweed/manifest.json`. Ten modules, each with four lessons and a test; the full list is in `tajweed/manifest.json`.

| الباب / Module | الدرس الأول / First lesson | الاختبار / Test |
| :--- | :--- | :--- |
| 1. المبادئ والمخارج — Basics and articulation points | [`01_intro_and_importance.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json) | [`05_boss_level_makharij.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/05_boss_level_makharij.json) |
| 2. صفات الحروف — Characteristics of the letters | [`01_sifat_intro.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/02_Sifat_Al_Huroof/01_sifat_intro.json) | [`05_boss_level_sifat.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/02_Sifat_Al_Huroof/05_boss_level_sifat.json) |
| 3. النون الساكنة والتنوين — Nun sakinah and tanween | [`01_izhar_halqi.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/03_Nun_Sakinah_and_Tanween/01_izhar_halqi.json) | [`05_boss_level_nun.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/03_Nun_Sakinah_and_Tanween/05_boss_level_nun.json) |
| 4. الميم الساكنة والمشددة — Meem sakinah and mushaddadah | [`01_ikhfa_shafawi.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/04_Meem_Sakinah_and_Mushaddadah/01_ikhfa_shafawi.json) | [`05_boss_level_meem.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/04_Meem_Sakinah_and_Mushaddadah/05_boss_level_meem.json) |
| 5. المدود (1) — Madd rules, part 1 | [`01_madd_tabii.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/05_Madd_Rules_Part_1/01_madd_tabii.json) | [`05_boss_level_madd_1.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/05_Madd_Rules_Part_1/05_boss_level_madd_1.json) |
| 6. المدود (2) — Madd rules, part 2 | [`01_madd_muttasil.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/06_Madd_Rules_Part_2/01_madd_muttasil.json) | [`05_boss_level_madd_2.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/06_Madd_Rules_Part_2/05_boss_level_madd_2.json) |
| 7. التفخيم والترقيق — Heavy and light letters | [`01_tafkheem_and_tarqeeq_basics.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/07_Tafkheem_and_Tarqeeq/01_tafkheem_and_tarqeeq_basics.json) | [`05_boss_level_tafkheem.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/07_Tafkheem_and_Tarqeeq/05_boss_level_tafkheem.json) |
| 8. علاقات الحروف — Relations between letters | [`01_mutamathilayn.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/08_Relations_Between_Letters/01_mutamathilayn.json) | [`05_boss_level_relations.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/08_Relations_Between_Letters/05_boss_level_relations.json) |
| 9. همزة الوصل والوقف — Hamzat al-wasl and stopping | [`01_hamzat_wasl_verbs.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/09_Hamzat_and_Waqf/01_hamzat_wasl_verbs.json) | [`05_boss_level_waqf.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/09_Hamzat_and_Waqf/05_boss_level_waqf.json) |
| 10. المقطوع والموصول والخاتمة — Separated and joined words, conclusion | [`01_maqtoo_and_mawsool_basics.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/10_Maqtoo_Mawsool_and_Conclusion/01_maqtoo_and_mawsool_basics.json) | [`05_boss_level_grand_finale.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/10_Maqtoo_Mawsool_and_Conclusion/05_boss_level_grand_finale.json) |

<details>
<summary>نموذج درس التجويد | Tajweed lesson sample</summary>

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "تعريف علم التجويد",
      "content": "التجويد اصطلاحاً هو إخراج كل حرف من مخرجه الدقيق، وإعطائه حقه ومستحقه...",
      "example": "قراءة (عَسَى) بدلاً من (عَصَى) هو تغيير المعنى، وليس تجويداً.",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "ما هو التعريف الاصطلاحي لعلم التجويد عند علماء القراءات؟",
      "options": [
        "إخراج كل حرف من مخرجه مع إعطائه حقه ومستحقه من الصفات.",
        "تحسين الصوت بتلاوة القرآن الكريم ومحاكاة القراء المشهورين.",
        "معرفة معاني الكلمات الغريبة في القرآن لتسهيل الحفظ."
      ],
      "correct_answer_index": 0,
      "explanation": "التجويد اصطلاحاً هو إخراج كل حرف من مخرجه الدقيق مع إعطائه حقه ومستحقه."
    }
  ]
}
```
</details>

### واحة القرآن | Quran Oasis (`quran_oasis/`)

عقد حفظ قصيرة للمصحف كاملاً: 30 مجلداً (`juz_01` إلى `juz_30`) فيها 1,137 عقدة و13,138 نشاطاً. اسم الملف `node_{SSS}_{NN}.json`، حيث `SSS` رقم السورة و`NN` ترتيب العقدة فيها. عدد العقد وطول كل عقدة يختلفان من سورة إلى أخرى لأنهما ناتجان عن خوارزمية التقسيم في المشروع؛ يمكنك استخدام العقد كما هي أو إعادة تقسيمها لتطبيقك، واستدعاء كل عقدة وحدها بدل تحميل الجزء كاملاً. عدد العقد والأنشطة لكل جزء في `quran_oasis/manifest.json`.

Short memorization nodes for the whole Quran: 30 folders (`juz_01` to `juz_30`) holding 1,137 nodes and 13,138 activities. Files are named `node_{SSS}_{NN}.json`, where `SSS` is the surah number and `NN` the node's order in it. The number and length of the nodes vary from surah to surah because they come from the project's chunking algorithm; you can use the nodes as they are or re-split them for your app, and fetch one node at a time instead of a whole juz. The node and activity counts per juz are in `quran_oasis/manifest.json`.

العقد لا تحمل تفسيراً؛ اجلبه عند الحاجة من مصدر تختاره، أو من `quran_tafseer/` في هذا المستودع. The nodes carry no tafsir; fetch it when needed from a source of your choice, or from `quran_tafseer/` in this repository.

أمثلة / Examples:

- الفاتحة (الجزء 1) — Al-Fatihah (juz 1): [`juz_01/node_001_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_01/node_001_01.json)
- الملك (الجزء 29) — Al-Mulk (juz 29): [`juz_29/node_067_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_29/node_067_01.json)
- جزء عمّ (الجزء 30: 108 عقد و1,542 نشاطاً) — Juz 'Amma (juz 30: 108 nodes, 1,542 activities):
  - النبأ — An-Naba': [`juz_30/node_078_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_078_01.json)
  - الإخلاص — Al-Ikhlas: [`juz_30/node_112_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json)
  - الفلق — Al-Falaq: [`juz_30/node_113_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_113_01.json)
  - الناس — An-Nas: [`juz_30/node_114_01.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_114_01.json)

<details>
<summary>نموذج العقدة | Node sample</summary>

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
      "options": ["أَحَدٌ", "وَاحِدٌ", "عَلِيمٌ", "قَدِيرٌ"]
    },
    {
      "activityId": "act_112_01_02",
      "type": "next_ayah",
      "currentAyahNumber": 1,
      "correctNextAyahNumber": 2,
      "wrongOptionsAyahNumbers": [3, 4]
    }
  ],
  "tutorContext": {
    "surahName": "الإخلاص",
    "juz": 30,
    "theme": "بيان صفة الله تعالى وتوحيده الخالص: الأحد الصمد المنزه عن الولد والوالد والمكافئ والمثيل"
  }
}
```
</details>

### المصحف: حفص وورش | The Mushaf: Hafs and Warsh (`quran/`)

نصوص السور وإحداثيات الآيات على الصفحات موجودة في المستودع لروايتي حفص وورش (مصاحف مجمع الملك فهد): 114 ملف سورة و604 ملفات إحداثيات لكل رواية، وأسماء الملفات بثلاثة أرقام (`001.json`). أما صفحات المصحف بصيغة SVG فليست في المستودع، وهي على خادم HEQ CDN (`heq-cdn.b-cdn.net`). التفاصيل في [`quran/README.md`](quran/README.md).

Surah texts and per-page ayah coordinates are in the repository for Hafs and Warsh (King Fahd Complex mushafs): 114 surah files and 604 coordinate files for each riwayah, with three-digit file names (`001.json`). The SVG page images are not in the repository; they are on the HEQ CDN (`heq-cdn.b-cdn.net`). Details in [`quran/README.md`](quran/README.md).

| الملف / Asset | حفص / Hafs | ورش / Warsh |
| :--- | :--- | :--- |
| الفهرس / Manifest | [`quran/hafs/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran/hafs/manifest.json) | [`quran/warsh/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran/warsh/manifest.json) |
| نص السورة / Surah text | `…@{VERSION}/quran/hafs/surahs/{SURAH:03d}.json` | `…@{VERSION}/quran/warsh/surahs/{SURAH:03d}.json` |
| إحداثيات الصفحة / Page coordinates | `…@{VERSION}/quran/hafs/coordinates/{PAGE:03d}.json` | `…@{VERSION}/quran/warsh/coordinates/{PAGE:03d}.json` |
| صفحة SVG / SVG page (HEQ CDN) | `https://heq-cdn.b-cdn.net/mushaf/hafs/svg/{PAGE:03d}.svg` | `https://heq-cdn.b-cdn.net/mushaf/warsh/svg/{PAGE:03d}.svg` |

`…` = `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open`. نسخ من النصوص والإحداثيات متاحة أيضاً على HEQ CDN بالمسار `https://heq-cdn.b-cdn.net/mushaf/{hafs|warsh}/surahs/…` و`…/coordinates/…`. Copies of the texts and coordinates are also on the HEQ CDN under `https://heq-cdn.b-cdn.net/mushaf/{hafs|warsh}/surahs/…` and `…/coordinates/…`.

<details>
<summary>نموذج نص السورة | Surah text sample (<code>quran/hafs/surahs/001.json</code>)</summary>

```json
{
  "number": 1,
  "name_ar": "الفَاتِحة",
  "name_en": "Al-Fātiḥah",
  "ayahs_count": 7,
  "page_start": 1,
  "page_end": 1,
  "ayahs": [
    {
      "id": 1,
      "number": 1,
      "text_uthmani": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ١",
      "text_simple": "بسم الله الرحمن الرحيم",
      "juz": 1,
      "page": 1,
      "page_end": null,
      "line_start": 2,
      "line_end": 2
    }
  ]
}
```
</details>

<details>
<summary>نموذج إحداثيات الآية | Ayah polygon sample (<code>quran/hafs/coordinates/001.json</code>)</summary>

```json
[
  {
    "ayahNumber": 1,
    "surahNumber": 1,
    "x": 66.48,
    "y": 34.46,
    "polygon": "181.08,18.31 57.54,18.31 57.54,48.94 181.08,48.94"
  }
]
```
</details>

### مجموعات أخرى | Other datasets

| المجموعة / Dataset | الملف الرئيسي / Main file | الوصف | Description |
| :--- | :--- | :--- | :--- |
| واحة العقيدة / Aqeedah Oasis | [`aqeedah_oasis/STRUCTURE_MAP_AQEEDAH.md`](aqeedah_oasis/STRUCTURE_MAP_AQEEDAH.md) | 5 عقد في 25 ملفاً (`node_01_tawheed/path_01_01.json` …)؛ عربي وإنجليزي | 5 nodes in 25 files (`node_01_tawheed/path_01_01.json` …); Arabic and English |
| واحة الحديث / Hadith Oasis | [`hadith_oasis/STRUCTURE_MAP_HADITH.md`](hadith_oasis/STRUCTURE_MAP_HADITH.md) | 114 عقدة في 3 مستويات: `level_01_nawawi` (42)، `level_02_adab` (30)، `level_03_ahkam` (42)؛ عربي وإنجليزي | 114 nodes in 3 levels: `level_01_nawawi` (42), `level_02_adab` (30), `level_03_ahkam` (42); Arabic and English |
| نظارة القرآن / HEQ Lens | [`heq_lens/index.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/heq_lens/index.json) | 88 مقطعاً من الفاتحة والبقرة وآل عمران والمعوذتين، كلمة كلمة مع شواهد تفسيرية منقولة حرفياً؛ انظر [`heq_lens/README.md`](heq_lens/README.md) | 88 passages from Al-Fatihah, Al-Baqarah, Al Imran, Al-Falaq and An-Nas, word by word with verbatim tafsir excerpts; see [`heq_lens/README.md`](heq_lens/README.md) |
| الأذكار / Adhkar | [`adhkar/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/adhkar/manifest.json) | أذكار الصباح والمساء والنوم والاستيقاظ وبعد الصلاة، والأدعية القرآنية والنبوية، وأسماء الله الحسنى (6 ملفات). المعاني الإنجليزية منقولة من حصن المسلم ومن QuranEnc للآيات، وما لا ترجمة منشورة له يبقى علامة | Morning, evening, sleep and waking, and after-prayer adhkar, Quran and Prophetic duas, and the 99 Names of Allah (6 files). The English meanings are quoted from Hisn al-Muslim, and from QuranEnc for verses; where no published translation exists a marker stays |
| التفسير الميسر / Tafsir al-Muyassar | [`quran_tafseer/tafseer_muyassar/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_tafseer/tafseer_muyassar/manifest.json) | تفسير مجمع الملك فهد لجميع الآيات (6,236)، منقول كما نشره Quran.com، في `surahs/001.json` … `114.json`. لا تشمله رخصة المستودع | The King Fahd Complex tafsir for all 6,236 ayahs, as published by Quran.com, in `surahs/001.json` … `114.json`. Not covered by the repository licence |
| معاني الكلمات / Word by word | [`quran_word_by_word/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_word_by_word/manifest.json) | المعنى الإنجليزي والنطق لكل كلمة (77,429 كلمة) كما نشرها Quran.com، في `surahs/001.en.json` … `114.en.json`. لا تشمله رخصة المستودع | The English meaning and transliteration of every word (77,429 words) as published by Quran.com, in `surahs/001.en.json` … `114.en.json`. Not covered by the repository licence |
| المتشابهات اللفظية / Similar verses | [`quran_mutashabihat/manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_mutashabihat/manifest.json) | الآيات المتشابهة لفظاً في القرآن كله، محسوبة من `quran/hafs/`: مجموعات وفهرس وملف لكل سورة في `by_surah/` | Verbally similar ayat across the whole Quran, computed from `quran/hafs/`: groups, an index and one file per surah in `by_surah/` |
| قراء السور / Surah reciters | [`audio/surah_reciters.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/audio/surah_reciters.json) | 206 قارئاً (256 تلاوة ورواية) على HEQ CDN، مع روابط احتياطية من MP3Quran | 206 reciters (256 recitations and riwayat) on the HEQ CDN, with MP3Quran fallbacks |
| التلاوة آية بآية / Ayah by ayah | [`audio/ayah_reciters.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/audio/ayah_reciters.json) | 40 قارئاً و8 ترجمات صوتية؛ الرابط `{base_url}{surah:03d}/{ayah:03d}.mp3` | 40 reciters and 8 audio translations; URL `{base_url}{surah:03d}/{ayah:03d}.mp3` |
| الأذان / Adhans | [`audio/adhans.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/audio/adhans.json) | 8 تسجيلات أذان | 8 adhan recordings |
| السيرة الصوتية / Seerah audio | [`audio/seerah_audio.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/audio/seerah_audio.json) | 30 حلقة | 30 episodes |
| المكتبة / Library | [`library_books/books_manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/library_books/books_manifest.json) | 46 كتاباً (PDF وJSON) على HEQ CDN مع المؤلفين والتصنيفات | 46 books (PDF and JSON) on the HEQ CDN, with authors and categories |
| نصوص الواجهة / UI strings | [`ui_strings/ar-en.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ui_strings/ar-en.json) | قواميس واجهة التطبيق: `ar-en.json` (3,791)، `ar-de.json` (3,791)، `ar-ru.json` (3,777)؛ انظر [`ui_strings/README.md`](ui_strings/README.md) | App interface dictionaries: `ar-en.json` (3,791), `ar-de.json` (3,791), `ar-ru.json` (3,777); see [`ui_strings/README.md`](ui_strings/README.md) |
| نصوص IslamHouse / IslamHouse texts | [`sources/islamhouse/README.md`](sources/islamhouse/README.md) | ترجمات معاني القرآن من QuranEnc (`quranenc/english_saheeh.json`، `quranenc/german_bubenheim.json`) والأحاديث من HadeethEnc (`hadeethenc/en.json`، `de.json`، `ru.json`)، منقولة حرفياً بمصدرها | Quran translations from QuranEnc (`quranenc/english_saheeh.json`, `quranenc/german_bubenheim.json`) and hadiths from HadeethEnc (`hadeethenc/en.json`, `de.json`, `ru.json`), quoted verbatim with their source |

كتالوجات الصوت والمكتبة لها نسخ مترجمة (`.en`، `.de`، `.ru`) عدا `audio/reciters.json` (قائمة قديمة من 10 قراء محفوظة كما هي). الملفات الصوتية والكتب نفسها ليست في المستودع، بل على HEQ CDN، وروابطها داخل هذه الكتالوجات. The audio and library catalogs have translated versions (`.en`, `.de`, `.ru`), except `audio/reciters.json` (an older list of 10 reciters kept unchanged). The audio files and books themselves are not in the repository; they are on the HEQ CDN, and their links are in these catalogs.

---

## الأصول | Assets

| النوع / Type | الرابط / URL | ملاحظة | Note |
| :--- | :--- | :--- | :--- |
| الخط / Font | `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@{VERSION}/fonts/UthmanicHafs_V20.ttf` | خط مجمع الملك فهد، بشروطه في `fonts/LICENSE_KFGQPC.md` | King Fahd Complex font, under the terms in `fonts/LICENSE_KFGQPC.md` |
| الأيقونات / Icons | `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@{VERSION}/icons/{ICON_NAME}.svg` | ملفات SVG في `icons/` | SVG files in `icons/` |
| الخلفيات / Wallpapers | `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@{VERSION}/wallper/wallpaper_{NN}.jpg` | `wallpaper_03.jpg` إلى `wallpaper_11.jpg`؛ لا تشملها رخصة المستودع | `wallpaper_03.jpg` to `wallpaper_11.jpg`; not covered by the repository licence |

روابط الصوت وأمثلة استدعائها موجودة أيضاً في صفحة الواجهات البرمجية على موقع heqwerdk.com، ويمكن تجربة الرابط هناك قبل نسخه. Audio links and examples are also on the API page of heqwerdk.com, where you can test a link before copying it.

---

## أمثلة الكود | Code samples

### JavaScript (Fetch API)

```javascript
// Fetch any file from the repository, pinned to a release tag.
const VERSION = 'data-v1.6.0';
const BASE_URL = `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@${VERSION}/`;

async function fetchDataset(path) {
  const response = await fetch(BASE_URL + path);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${path}`);
  return response.json();
}

// Example: all 40 hadiths of Nawawi's Forty.
fetchDataset('ALnawoi/nawawi_40_complete.json').then((hadiths) => {
  console.log(`${hadiths.length} hadiths loaded`);
  console.log(hadiths[0].matn);
});
```

### React / Next.js

```tsx
import { useEffect, useState } from 'react';

const BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@data-v1.7.0';

type Track = 'tajweed' | 'fiqh' | 'quran_oasis' | 'ALnawoi' | 'AlSera_Alnabaoia' | 'seerah_map';

export function useManifest(track: Track, lang: '' | 'en' | 'de' | 'ru' = '') {
  const [manifest, setManifest] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const file = lang ? `manifest.${lang}.json` : 'manifest.json';
    setLoading(true);
    fetch(`${BASE_URL}/${track}/${file}`)
      .then((res) => res.json())
      .then(setManifest)
      .catch((err) => console.error('Could not load manifest:', err))
      .finally(() => setLoading(false));
  }, [track, lang]);

  return { manifest, loading };
}
```

مع ملفات مترجمة استخدم وسم الترجمة (مثل `translation-en-v1.6.0`) بدلاً من وسم البيانات. For translated files, use the translation tag (such as `translation-en-v1.6.0`) instead of the data tag.

### Flutter / Dart

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class HeqOpenData {
  static const String baseUrl =
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@data-v1.7.0';

  // Each seerah_map batch is a JSON array of events.
  static Future<List<dynamic>?> seerahEvents(int batch) async {
    final name = 'seerah_major_events_batch_${batch.toString().padLeft(2, '0')}.json';
    final response = await http.get(Uri.parse('$baseUrl/seerah_map/$name'));
    if (response.statusCode != 200) return null;
    return jsonDecode(utf8.decode(response.bodyBytes)) as List<dynamic>;
  }
}
```
