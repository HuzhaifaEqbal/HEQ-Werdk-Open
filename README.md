# 🌟 الوقف التقني الإسلامي — بيانات للاستخدام غير التجاري
# Islamic Tech Waqf — Datasets for Non-Commercial Use (CC BY-NC 4.0)

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)
[![Format](https://img.shields.io/badge/format-JSON%20UTF--8-blue.svg)]()
[![CDN](https://img.shields.io/badge/CDN-jsDelivr%20Global-orange.svg)]()
[![Platform](https://img.shields.io/badge/supports-Flutter%20%7C%20Web%20%7C%20AI%20Models-purple.svg)]()

> **المستودع الرسمي:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **شبكة التوزيع (jsDelivr CDN):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/`  
> **الرابط المباشر (Raw GitHub):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/`  

---

## 🌐 الترجمات والإصدارات | Translations & Releases

> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com
>
> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com

The Arabic data is the source. English, German and Russian files sit next to each Arabic file with the language code before the extension (`01_intro.json` → `01_intro.en.json`, `01_intro.de.json`, `01_intro.ru.json`). Interface dictionaries for the HEQ Werdk app are in [`ui_strings/`](ui_strings/), and the translation review reports are in [`reviews/`](reviews/).

| الحزمة · Package | الإصدار الحالي · Current version | التاريخ · Date | الملفات · Files |
| --- | --- | --- | --- |
| Arabic data (`data`) | `data-v1.6.0` | 2026-12-16 | all Arabic datasets; full audio and books catalogs (206 surah reciters, 40 ayah reciters, adhans, Seerah audio, 46 books); German IslamHouse texts; adhkar, duas and the 99 Names of Allah; Seerah map batches 2-3; Quran mutashabihat; Tafsir al-Muyassar |
| English (`translation-en`) | `translation-en-v1.6.0` | 2026-12-16 | 1468 files + `ui_strings/ar-en.json` (3791 strings) |
| German (`translation-de`) | `translation-de-v1.4.0` | 2026-12-16 | 1299 files + `ui_strings/ar-de.json` (3791 strings) |
| Russian (`translation-ru`) | `translation-ru-v1.4.0` | 2026-12-16 | 1299 files + `ui_strings/ar-ru.json` (3777 strings) |
| HEQ Lens (`lens-translations`) | `lens-translations-v1.0.0` | 2026-12-15 | 273 files: [`heq_lens/`](heq_lens/) in English, German and Russian |

Every release is a GitHub Release with its notes and a zip to download. **Every upload to this repository is a new release**, so any mistake can be traced to the version that brought it. See [`CHANGELOG.md`](CHANGELOG.md).

> 🛠️ **جارٍ العمل على بقية الأجزاء** (بقية سور النظارة، وترجمات العقيدة والحديث، ومراجعة الشروح). إن كانت عندك مهارة تقدّمها أو ترى أنك تستطيع مساعدتنا، [تواصل معنا](#-ساهم-معنا--contribute).
> **Work on the remaining parts is in progress** (more Lens surahs, Aqeedah and Hadith translations, review of the explanations). If you have a skill to offer, [get in touch](#-ساهم-معنا--contribute).

> Quran verses and hadith texts are never machine-translated here. Wherever a meaning in another language is needed, it is quoted from a published source with its version (see **Sources** below).

## 📖 مقدمة عامة | General Introduction

### 🇸🇦 بالعربية
السلام عليكم.. هلق شو شغلة هالمستودع؟  
فيك تقول هذا وقف تقني ومستودع عام ومتاح للاستخدام غير التجاري (CC BY-NC 4.0)، عملناه لنوفر لكل مطور ومهندس برمجيات حابب يبني تطبيق إسلامي بيانات مرتبة ومناهج تفاعلية بنظام الحفظ والتعلم المصغر (Micro-learning)؛ من تحفيظ القرآن الكريم بالرسم العثماني، للفقه الشافعي الميسر، لأحكام ومخارج التجويد، وللسيرة النبوية مرتبة زمنياً.

فيك تسحب أي ملف وتستدعي البيانات بتطبيقك أو موقعك فوراً عبر الـ CDN أو روابط GitHub المباشرة، بدون ما توجع راسك بسيرفرات باك إند للبيانات الثابتة. وطبعاً متل ما وضحتلك، ملفات الـ JSON هون هي الأساس ومدققة ومجربة وبتعتمد عليها تطبيقاتنا، أما ملفات التوجيه والـ md فموجودة لتاخد منها الفكرة وتوظف الـ AI بمشروعك بطريقتك وبلا وجع راس.

### 🇬🇧 In English
Welcome to the **Open Islamic Tech Architecture & Datasets Ecosystem (Digital Waqf)**.  
This open repository serves as a Digital Waqf providing structured educational datasets for Islamic and Quranic application developers. Built with micro-learning principles, the datasets encompass Quranic micro-memorization in Uthmanic script, simplified Fiqh, Tajweed phonetics, and chronological Prophetic Seerah.

Developers can consume these datasets directly in mobile and web applications via CDN or direct raw endpoints.

---

## 🤝 الشراكات | Partnerships

### 🇸🇦 بالعربية
**مبادرة HEQ غير تجارية.** نبني البنية التقنية والأدوات، ومستعدون للعمل مع منظمات ومبادرات ومدرّسين موثوقين يملكون العلم والمحتوى ولا يملكون تطبيقاً أو بنية تقنية، حتى يصل التعليم الإسلامي إلى مجتمعات مسلمة أكثر، في أي مكان من العالم.

**📄 الملف التعريفي**
- [الشراكة التعليمية](partnerships/HEQ_Werdk_International_Educational_Partnership_AR.pdf)
- [النسخة الإنجليزية – HEQ Werdk International Educational Partnership (PDF)](partnerships/HEQ_Werdk_International_Educational_Partnership_EN.pdf)

**شريكنا: [IslamHouse.com](https://islamhouse.com)**

بادرت IslamHouse.com بمراسلتنا في 9 ديسمبر 2026 ودعتنا إلى الانضمام إلى شركائها، فأرسلنا أسئلتنا عن شروط استخدام محتواها، وجاء ردّها:
> «جزاكم الله خيرًا على رسالتكم الطيّبة، ويسعدنا أن يكون HEQ Werdk من شركاء IslamHouse.com. ولا مانع من استعمال ترجمات QuranEnc»
> — IslamHouse.com، 11 ديسمبر 2026

**📨 المراسلة كاملة:** ردّنا على دعوتهم، وجوابهم وشروطهم، وكيف التزمنا بكل شرط، منشورة في [partnerships/islamhouse.md](partnerships/islamhouse.md).

**ما نستخدمه من بياناتهم بالضبط:**

| البيانات | المصدر | النسخة |
| --- | --- | --- |
| ترجمة معاني القرآن الكريم بالإنجليزية (Saheeh International) | [QuranEnc.com](https://quranenc.com/en/browse/english_saheeh) | v1.1.2 |
| 75 حديثاً مع شرحها بالإنجليزية | [HadeethEnc.com](https://hadeethenc.com/en/home) | رابط كل حديث داخل ملفه |
| 75 حديثاً مع شرحها بالروسية | [HadeethEnc.com](https://hadeethenc.com/ru/home) | رابط كل حديث داخل ملفه |
| ترجمات شواهد [النظارة](heq_lens/): ترجمة المعاني بالإنجليزية والألمانية (مركز رواد الترجمة)، وتفسير السعدي والمختصر في التفسير بالروسية | [QuranEnc.com](https://quranenc.com) | النسخة ورابطها داخل كل شاهد |

**كيف نتعامل مع محتواهم:**
- **منسوب إليهم لا إلينا:** يظهر المصدر واسم الترجمة ونسختها بجانب كل نص، داخل التطبيق وهنا في المستودع.
- **كما هو حرفياً:** لا نعدّل نصوصهم، ولا يترجمها الذكاء الاصطناعي أو يلخّصها أو يعيد صياغتها.
- **دورنا التوزيع فقط:** نوصل نصوصهم إلى مستخدمي HEQ Werdk باللغات المدعومة حالياً (الإنجليزية والروسية، والألمانية في بيانات النظارة)، ونحدّث النسخة مع كل إصدار.
- **نسخة مستقلة يمكنك فحصها:** [`sources/islamhouse/`](sources/islamhouse/)، منفصلة عن ترجماتنا نحن، وتبقى تحت شروط IslamHouse لا تحت رخصة هذا المستودع.

**وهكذا سنتعامل مع محتوى أي منظمة شريكة:**
- محتوى المنظمة ملكها، ولا يُعرض إلا باتفاق واضح معها.
- يُنسب إليها عند كل نص، ولا يعدّله الذكاء الاصطناعي.
- يُحذف عند طلبها.
- HEQ تملك البنية التقنية فقط، والعمل كله غير تجاري.

**تحقّق بنفسك:**
- [تطبيق HEQ Werdk على Google Play](https://play.google.com/store/apps/details?id=com.heqwerdk.app)
- [تطبيق الويب](https://heqwerdk.com/app/)
- [الإصدارات المرقّمة](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open/releases)
- [سجل التغييرات](CHANGELOG.md)
- [تقارير مراجعة الترجمة](reviews/)

**للتواصل:** [info@heqwerdk.com](mailto:info@heqwerdk.com) · [heqwerdk.com](https://heqwerdk.com)

### 🇬🇧 In English
**HEQ is a non-commercial initiative.** We build the technical infrastructure and tools, and we are ready to work with organizations, local initiatives and trusted teachers who hold knowledge and content but have no app or real technical platform, so that Islamic learning reaches more Muslim communities, anywhere in the world.

**📄 Partnership profile:** [English PDF](partnerships/HEQ_Werdk_International_Educational_Partnership_EN.pdf) · [Arabic PDF](partnerships/HEQ_Werdk_International_Educational_Partnership_AR.pdf)

**Our partner: [IslamHouse.com](https://islamhouse.com)**

IslamHouse.com wrote to us first on 9 December 2026 and invited HEQ Werdk to join its partners. We replied with our questions about using their content, and they answered:
> "May Allah reward you for your kind message. We are pleased to have HEQ Werdk among the partners of IslamHouse.com, and there is no objection to using the QuranEnc translations."
> — IslamHouse.com, 11 December 2026 (our translation of their Arabic reply, quoted above)

**📨 Full correspondence:** our reply to their invitation, their answer and conditions, and how we follow each one: [partnerships/islamhouse.md](partnerships/islamhouse.md).

**What we use:**
- The Saheeh International English translation of the meanings of the Quran (QuranEnc, v1.1.2).
- 75 hadiths with explanations in English and Russian (HadeethEnc).
- For the [HEQ Lens](heq_lens/) excerpts: QuranEnc's English and German translations of the meanings (Rowwad Translation Center), and Tafsir as-Sa'di and Al-Mukhtasar in Russian, each with its version and link.

The full list with links is in the table above.

**How we handle it:**
- Every text is credited to its source, with the translation name and version, next to the text.
- It is shown word for word, and never translated, summarized or rewritten by AI.
- Our role is distribution only, to HEQ Werdk users in the languages we currently support (English and Russian, plus German in the Lens data).
- The verbatim copy lives in [`sources/islamhouse/`](sources/islamhouse/) under IslamHouse's terms, not this repository's license.

**The same applies to any partner organization:**
- Its content stays its own and is shown only under a clear agreement.
- It is credited at every text and never rewritten by AI.
- It is removed on request.
- HEQ owns only the technology, and the work is non-commercial.

**Verify for yourself:** [Google Play](https://play.google.com/store/apps/details?id=com.heqwerdk.app) · [Web app](https://heqwerdk.com/app/) · [Releases](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open/releases) · [Changelog](CHANGELOG.md) · [Translation reviews](reviews/)

**Contact:** [info@heqwerdk.com](mailto:info@heqwerdk.com) · [heqwerdk.com](https://heqwerdk.com)

---

## 🛠️ ساهم معنا | Contribute

### 🇸🇦 بالعربية
**جارٍ العمل على بقية الأجزاء:** بقية سور [النظارة](heq_lens/)، وترجمات العقيدة والحديث إلى الألمانية والروسية، والمراجعة العلمية للشروح المبسّطة. إن كانت عندك مهارة تقدّمها، أو ترى أنك تستطيع مساعدتنا في المراجعة العلمية أو الترجمة أو التصميم أو البرمجة، فراسلنا.

**[✉️ اضغط هنا لفتح رسالة جاهزة](mailto:info@heqwerdk.com?subject=%D9%85%D8%B3%D8%A7%D9%87%D9%85%D8%A9%20%D9%81%D9%8A%20HEQ%20Werdk%20Open%20%7C%20Contribution&body=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%88%D8%B1%D8%AD%D9%85%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%D8%8C%0A%0A%D8%A7%D9%84%D8%A7%D8%B3%D9%85%3A%0A%D8%A7%D9%84%D8%A8%D9%84%D8%AF%3A%0A%D8%A7%D9%84%D9%85%D9%87%D8%A7%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%8A%20%D8%A3%D9%82%D8%AF%D9%91%D9%85%D9%87%D8%A7%20(%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%B9%D9%84%D9%85%D9%8A%D8%A9%20%2F%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%2F%20%D8%AA%D8%B5%D9%85%D9%8A%D9%85%20%2F%20%D8%A8%D8%B1%D9%85%D8%AC%D8%A9%20%2F%20%D8%AA%D8%B3%D8%AC%D9%8A%D9%84%20%D8%B5%D9%88%D8%AA%D9%8A%20%2F%20%D8%BA%D9%8A%D8%B1%20%D8%B0%D9%84%D9%83)%3A%0A%D8%A7%D9%84%D9%84%D8%BA%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AA%D9%8A%20%D8%A3%D8%AA%D9%82%D9%86%D9%87%D8%A7%3A%0A%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A9%20%D9%81%D9%8A%D9%87%20(%D9%85%D8%AB%D9%84%D8%A7%D9%8B%3A%20%D8%B3%D9%88%D8%B1%20%D8%A7%D9%84%D9%86%D8%B8%D8%A7%D8%B1%D8%A9%D8%8C%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%AF%D8%A9%D8%8C%20%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B1%D9%88%D8%AD)%3A%0A%D8%A7%D9%84%D9%88%D9%82%D8%AA%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A3%D8%B3%D8%AA%D8%B7%D9%8A%D8%B9%20%D8%AA%D9%82%D8%AF%D9%8A%D9%85%D9%87%3A%0A%D8%B1%D8%A7%D8%A8%D8%B7%20%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D8%B3%D8%A7%D8%A8%D9%82%D8%A9%20(%D8%A7%D8%AE%D8%AA%D9%8A%D8%A7%D8%B1%D9%8A)%3A%0A%0A---%0AName%3A%0ACountry%3A%0ASkill%20I%20can%20offer%20(scholarly%20review%20%2F%20translation%20%2F%20design%20%2F%20programming%20%2F%20audio%20%2F%20other)%3A%0ALanguages%3A%0APart%20I%20would%20like%20to%20help%20with%3A%0ATime%20I%20can%20give%3A%0ALink%20to%20previous%20work%20(optional)%3A)** أو انسخ القالب وأرسله إلى **info@heqwerdk.com**:

```text
الموضوع: مساهمة في HEQ Werdk Open | Contribution

السلام عليكم ورحمة الله،

الاسم:
البلد:
المهارة التي أقدّمها (مراجعة علمية / ترجمة / تصميم / برمجة / تسجيل صوتي / غير ذلك):
اللغات التي أتقنها:
الجزء الذي أريد المساعدة فيه (مثلاً: سور النظارة، ترجمة العقيدة، مراجعة الشروح):
الوقت الذي أستطيع تقديمه:
رابط لأعمال سابقة (اختياري):

---
Name:
Country:
Skill I can offer (scholarly review / translation / design / programming / audio / other):
Languages:
Part I would like to help with:
Time I can give:
Link to previous work (optional):
```

### 🇬🇧 In English
**Work on the remaining parts is in progress:** more [HEQ Lens](heq_lens/) surahs, German and Russian translations of Aqeedah and Hadith, and scholarly review of the simplified explanations. If you can help with scholarly review, translation, design or programming, write to us: **[open a prefilled email](mailto:info@heqwerdk.com?subject=%D9%85%D8%B3%D8%A7%D9%87%D9%85%D8%A9%20%D9%81%D9%8A%20HEQ%20Werdk%20Open%20%7C%20Contribution&body=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D9%88%D8%B1%D8%AD%D9%85%D8%A9%20%D8%A7%D9%84%D9%84%D9%87%D8%8C%0A%0A%D8%A7%D9%84%D8%A7%D8%B3%D9%85%3A%0A%D8%A7%D9%84%D8%A8%D9%84%D8%AF%3A%0A%D8%A7%D9%84%D9%85%D9%87%D8%A7%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D9%8A%20%D8%A3%D9%82%D8%AF%D9%91%D9%85%D9%87%D8%A7%20(%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%B9%D9%84%D9%85%D9%8A%D8%A9%20%2F%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%2F%20%D8%AA%D8%B5%D9%85%D9%8A%D9%85%20%2F%20%D8%A8%D8%B1%D9%85%D8%AC%D8%A9%20%2F%20%D8%AA%D8%B3%D8%AC%D9%8A%D9%84%20%D8%B5%D9%88%D8%AA%D9%8A%20%2F%20%D8%BA%D9%8A%D8%B1%20%D8%B0%D9%84%D9%83)%3A%0A%D8%A7%D9%84%D9%84%D8%BA%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AA%D9%8A%20%D8%A3%D8%AA%D9%82%D9%86%D9%87%D8%A7%3A%0A%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A9%20%D9%81%D9%8A%D9%87%20(%D9%85%D8%AB%D9%84%D8%A7%D9%8B%3A%20%D8%B3%D9%88%D8%B1%20%D8%A7%D9%84%D9%86%D8%B8%D8%A7%D8%B1%D8%A9%D8%8C%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%AF%D8%A9%D8%8C%20%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B1%D9%88%D8%AD)%3A%0A%D8%A7%D9%84%D9%88%D9%82%D8%AA%20%D8%A7%D9%84%D8%B0%D9%8A%20%D8%A3%D8%B3%D8%AA%D8%B7%D9%8A%D8%B9%20%D8%AA%D9%82%D8%AF%D9%8A%D9%85%D9%87%3A%0A%D8%B1%D8%A7%D8%A8%D8%B7%20%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D8%B3%D8%A7%D8%A8%D9%82%D8%A9%20(%D8%A7%D8%AE%D8%AA%D9%8A%D8%A7%D8%B1%D9%8A)%3A%0A%0A---%0AName%3A%0ACountry%3A%0ASkill%20I%20can%20offer%20(scholarly%20review%20%2F%20translation%20%2F%20design%20%2F%20programming%20%2F%20audio%20%2F%20other)%3A%0ALanguages%3A%0APart%20I%20would%20like%20to%20help%20with%3A%0ATime%20I%20can%20give%3A%0ALink%20to%20previous%20work%20(optional)%3A)**, or send the template above to **info@heqwerdk.com**.

---

## 🗂️ خريطة المناهج والبيانات المتاحة | Curriculum Catalog

| المسار (Path) | الوصف بالعربية | English Description | رابط الفهرس (Manifest) | الدليل الكامل (Guide) |
|---|---|---|---|---|
| [`/tajweed`](./tajweed/) | **10 أبواب و 50 ملف JSON** لأحكام ومخارج وصفات التجويد | 10 modules (50 files) covering phonetics, makharij, and rules | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json) | [دليل التجويد](./tajweed/README.md) |
| [`/fiqh`](./fiqh/) | **أحكام الطهارة والصلاة والزكاة والصيام** (معتمدة على المذهب الشافعي حالياً) | Fiqh dataset covering Taharah, Salah, Zakah and Sawm (Shafi'i madhhab) | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json) | [دليل الفقه](./fiqh/README.md) |
| [/quran_oasis](./quran_oasis/) | **عقد قرآنية للحفظ المصغر** بالرسم العثماني (30 جزءاً، 114 سورة كاملة) | Complete 30-Juz bite-sized Quran memorization nodes | [manifest.json](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json) | [دليل القرآن](./quran_oasis/README.md) |
| [`/quran/hafs`](./quran/hafs/) | **القرآن كاملاً برواية حفص عن عاصم** (نصوص، مضلعات إحداثيات 604 صفحة) | Complete Quran text & 604 page coordinate polygons (Hafs) | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran/hafs/manifest.json) | [دليل المصحف](./quran/README.md) |
| [`/quran/warsh`](./quran/warsh/) | **القرآن كاملاً برواية ورش عن نافع** (نصوص، مضلعات إحداثيات 604 صفحة) | Complete Quran text & 604 page coordinate polygons (Warsh) | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran/warsh/manifest.json) | [دليل المصحف](./quran/README.md) |
| [`/AlSera_Alnabaoia`](./AlSera_Alnabaoia/) | **8 أبواب زمنية تضم 59 درساً** لأحداث السيرة النبوية مرتبة تاريخياً | Chronological Seerah curriculum containing 59 interactive lessons | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json) | [دليل السيرة](./AlSera_Alnabaoia/README.md) |
| [`/ALnawoi`](./ALnawoi/) | **أحاديث الأربعين النووية** مع سلاسل الأسانيد والفوائد الفقهية والتخريج | Imam Al-Nawawi's Hadiths with transmission chains & Fiqh points | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json) | [دليل الحديث](./ALnawoi/README.md) |
| [`/seerah_map`](./seerah_map/) | **خريطة السيرة النبوية الجغرافية** مع إحداثيات GPS والربط القرآني | Geospatial Prophetic Seerah map with GPS coordinates | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json) | [دليل الخريطة](./seerah_map/README.md) |
| [`/aqeedah_oasis`](./aqeedah_oasis/) | **25 مساراً في العقيدة** (التوحيد، أركان الإيمان، المراقبة، القدر…) بدروس تفاعلية | 25 Aqeedah paths (tawhid, pillars of faith, muraqaba, qadar…) | — | [خريطة البنية](./aqeedah_oasis/STRUCTURE_MAP_AQEEDAH.md) |
| [`/hadith_oasis`](./hadith_oasis/) | **واحة الحديث بثلاثة مستويات** (الأربعون النووية، الآداب، أحاديث الأحكام) مع الراوي والتخريج والمفردات | Hadith oasis in three levels (Nawawi 40, manners, rulings), with narrator, references and vocabulary | — | [خريطة البنية](./hadith_oasis/STRUCTURE_MAP_HADITH.md) |
| [`/heq_lens`](./heq_lens/) | **نظارة القرآن:** القرآن كلمة كلمة مع شواهد تفسيرية حرفية (الفاتحة، البقرة، آل عمران حتى 92، المعوذتان) + ترجمات EN/DE/RU | HEQ Lens: the Quran word by word with verbatim tafsir excerpts, plus EN/DE/RU | [`manifest.json`](https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/heq_lens/manifest.json) | [دليل النظارة](./heq_lens/README.md) |
| [`/library_books`](./library_books/) | **متون المكتبة** (العقيدة الواسطية) وفهرس الكتب | Library texts (Al-Aqeedah al-Wasitiyyah) and the books catalog | — | — |
| [`/quran_tafseer`](./quran_tafseer/) | **التفسير الميسر** (مجمع الملك فهد) لكل الآيات، منقولاً حرفياً | Al-Tafsir al-Muyassar for every ayah, verbatim | — | — |
| [`/quran_word_by_word`](./quran_word_by_word/) | **معاني الكلمات كلمة كلمة** بالإنجليزية مع النطق (77,429 كلمة) | English word-by-word meanings and transliteration (Quran.com) | — | — |
| [`/quran_mutashabihat`](./quran_mutashabihat/) | **المتشابهات اللفظية** في القرآن كله: الآيات المتطابقة والمتقاربة مع الكلمات المختلفة، وملف لكل سورة | Verbally similar ayat across the Quran, with the differing words and a file per surah | — | — |
| [`/adhkar`](./adhkar/) | **الأذكار والأدعية وأسماء الله الحسنى**: الصباح والمساء والنوم وبعد الصلاة، 44 دعاءً قرآنياً ونبوياً، والأسماء الـ 99 | Adhkar, duas and the 99 Names of Allah (meanings quoted from Hisn al-Muslim and QuranEnc, see [`reviews/REVIEW_generated_packs_2026-12.md`](reviews/REVIEW_generated_packs_2026-12.md)) | — | — |
| [`/age-interfaces`](./age-interfaces/) | **ثلاث واجهات حسب العمر** في التطبيق: لماذا، ولماذا نسأل عن العمر، والمسؤولية | The app's three age-based interfaces: why, the birth year, responsibility | — | [الصفحة](./age-interfaces/README.md) |

---

## ⚡ كيف تستدعي البيانات في مشروعك؟ | How to Consume the Data

### 1. عبر الروابط المباشرة (Instant Endpoints)

* **رابط الـ CDN (jsDelivr):**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@{VERSION}/{DIRECTORY}/{PATH_TO_JSON}
  ```
  > 💡 **نصيحة للمطورين:** في تطبيقات الإنتاج (Production) ننصحك باستخدام إصدار ثابت مثل `@v1.1.0` بدلاً من `@main`، لتضمن استقرار التخزين المؤقت وتتجنب أي تغيير مفاجئ في هيكل البيانات.
* **رابط GitHub الخام (Raw GitHub):**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/{DIRECTORY}/{PATH_TO_JSON}
  ```

---

## 💻 أكواد الاستدعاء التوضيحية | Integration Snippets

### 📱 1. في تطبيقات Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class IslamicDataService {
  static const String cdnBase = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main';

  /// استدعاء فهرس أي مسار ديناميكياً (tajweed / fiqh / quran_oasis / AlSera_Alnabaoia)
  static Future<Map<String, dynamic>> fetchManifest(String track) async {
    final response = await http.get(Uri.parse('$cdnBase/$track/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load $track manifest');
  }

  /// استدعاء أي درس JSON محدد
  static Future<Map<String, dynamic>> fetchLesson(String path) async {
    final response = await http.get(Uri.parse('$cdnBase/$path'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load lesson from $path');
  }
}

// مثال عملي للاستخدام:
void loadSample() async {
  final lesson = await IslamicDataService.fetchLesson(
    'tajweed/03_Nun_Sakinah_and_Tanween/01_izhar_halqi.json'
  );
  print('عنوان المفهوم: ${lesson['steps'][0]['title']}');
}
```

---

### 🌐 2. في تطبيقات الويب (JavaScript / TypeScript / React / Next.js / Vue)
```typescript
const CDN_BASE = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main';

// دالة عامة لجلب البيانات
export async function getIslamicCurriculum(filePath: string) {
  try {
    const response = await fetch(`${CDN_BASE}/${filePath}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch dataset:', error);
    throw error;
  }
}

// مثال: جلب درس الطهارة الأول
getIslamicCurriculum('fiqh/01_Taharah/01_water_and_purity.json')
  .then(data => console.log('Loaded Steps Count:', data.steps.length));
```

---

### 🐍 3. في لغة بايثون (Python Backend / Data Processing)
```python
import requests

CDN_BASE = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main"

def fetch_json(file_path: str) -> dict:
    url = f"{CDN_BASE}/{file_path}"
    response = requests.get(url)
    response.raise_for_status()
    response.encoding = 'utf-8'
    return response.json()

# مثال: جلب عقدة من جزء عم
node = fetch_json("quran_oasis/juz_30/node_078_01.json")
print(f"Surah ID: {node['surahId']} - Title: {node['title']}")
print(f"Activities: {len(node['activities'])}")
```

---

### 📟 4. عبر أوامر cURL (Terminal / Testing)
```bash
# Fetch Tajweed Manifest
curl -s "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json"

# Fetch Seerah Chapter 1
curl -s "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json"
```

---

## 🎧 التلاوات آية بآية | Verse-by-Verse Recitations

ملف [`audio/ayah_reciters.json`](./audio/ayah_reciters.json) فيه 45 مصحف آية بآية لـ 40 قارئاً (حفص وورش، ومعهم فارس عباد) و8 ترجمات صوتية، كلها على سيرفر HEQ. لكل مصحف `base_url` و`ayah_url_template`:

```http
https://heq-cdn.b-cdn.net/quran/{reciter}/{type}/{surah:03d}/{ayah:03d}.mp3
```

مثال آية الكرسي بصوت الحصري: `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/255.mp3`

### فهارس الصوتيات والكتب | Audio and books catalogs

| الملف · File | المحتوى · Content |
| --- | --- |
| [`audio/surah_reciters.json`](./audio/surah_reciters.json) | 206 قارئاً للسور الكاملة (256 مصحفاً ورواية) مع رابط احتياطي من MP3Quran · 206 full-surah reciters |
| [`audio/ayah_reciters.json`](./audio/ayah_reciters.json) | 40 قارئاً آية بآية و8 ترجمات صوتية · ayah-by-ayah reciters and audio translations |
| [`audio/adhans.json`](./audio/adhans.json) | 8 أذانات (2 للفجر) · 8 adhans |
| [`audio/seerah_audio.json`](./audio/seerah_audio.json) | 30 حلقة صوتية للسيرة النبوية · 30 Seerah audio episodes |
| [`library_books/books_manifest.json`](./library_books/books_manifest.json) | 46 كتاباً (PDF وJSON) · 46 books |

كل فهرس له نسخة بالإنجليزية والألمانية والروسية (`.en.json` · `.de.json` · `.ru.json`). The older [`audio/reciters.json`](./audio/reciters.json) (10 reciters) stays as it is for apps that already use it.

---

## 🤖 مهارة Claude Code لبناء تطبيق إسلامي | Claude Code Skill

المستودع فيه مهارة جاهزة اسمها `heq-app-builder`. بتخلي Claude Code يبني تطبيق أو موقع إسلامي كامل من بيانات هالمستودع، وبيلتزم بالقواعد الشرعية وشروط الرخصة.
The repo ships a Claude Code skill, `heq-app-builder`, that builds a complete Islamic app or website from these datasets.

**التثبيت | Install** (داخل Claude Code):

```
/plugin marketplace add HuzhaifaEqbal/HEQ-Werdk-Open
/plugin install heq-app-builder@heq-werdk-open
```

وبعدها قلّه بس: «ابنيلي تطبيق إسلامي». | Then just ask: "Build me an Islamic app."

الملفات: [`skills/heq-app-builder/SKILL.md`](./skills/heq-app-builder/SKILL.md) (English) — [`SKILL.ar.md`](./skills/heq-app-builder/SKILL.ar.md) (العربية).

---

## 🛡️ المبادئ والضوابط المتبعة | Core Principles

1. **حظر بعثرة القرآن الكريم (Strictly No Scrambled Verses):** التزاماً بقدسية كلام الله عز وجل، لا تحتوي الأنشطة القرآنية على أي خلط أو بعثرة للآيات، بل تعتمد على الحفظ بالتكرار، ملء الفراغات الموضعية، ومعرفة الآية التالية.
2. **الاعتماد المذهبي في الفقه:** المحتوى الفقهي المتوفر حالياً في المستودع مبني وفق معتمد المذهب الشافعي مع توثيق المسائل من كتب المذهب المعتمدة (متن أبي شجاع، فتح القريب، كفاية الأخيار).
3. **التوثيق التاريخي في السيرة:** التسلسل الزمني للأحداث مبني وفق المشهور والمحقق في مصادر السيرة النبوية (الرحيق المختوم، سيرة ابن هشام).

---

## 👤 من نحن | About

> **نذكر أسماء المطوّرين لأن ترخيص البيانات والخدمات التي نعتمد عليها تتطلّب جهةً معروفة مسؤولة عنها.**
>
> **The developers are named because the data license and the services we rely on require a known, accountable owner.**

- **Hothaifa Eqbal** — مؤسّس المشروع ومطوّره الرئيسي | Founder & Lead Developer
  [LinkedIn](https://www.linkedin.com/in/hothaifa-eqbal-913662397) · [GitHub](https://github.com/HuzhaifaEqbal)

التفاصيل الكاملة بملف [AUTHORS.md](./AUTHORS.md)، وبيانات الاستشهاد بملف [CITATION.cff](./CITATION.cff).

---

## 📚 المصادر | Sources (IslamHouse)

[`sources/islamhouse/`](sources/islamhouse/) holds a verbatim copy of the IslamHouse texts the HEQ Werdk app shows, kept apart from our own translations:

| Data | Source | Translation | Version |
| --- | --- | --- | --- |
| Meanings of the Quran (English) | [QuranEnc.com](https://quranenc.com/en/browse/english_saheeh) | English Translation — Saheeh International | v1.1.2 |
| 75 hadiths with explanations (English) | [HadeethEnc.com](https://hadeethenc.com/en/home) | English | per item (link in each entry) |
| 75 hadiths with explanations (Russian) | [HadeethEnc.com](https://hadeethenc.com/ru/home) | Russian | per item (link in each entry) |

Provided by [IslamHouse.com](https://islamhouse.com). These texts are shown word for word as published, with their source next to each item, and stay under IslamHouse's terms, not this repository's license. They are not AI translations. The copy is refreshed with every release: `node scripts/refresh_islamhouse.cjs`.

## 📄 الترخيص وحقوق الاستخدام | License & Rights

هذا المستودع مرخص بموجب رخصة المشاع الإبداعي: **نسب المصنف - غير تجاري 4.0 دولي (CC BY-NC 4.0)**.  
المشروع متاح كوقف تقني عام ومتاح للاستخدام غير التجاري (CC BY-NC 4.0) لأغراض التعلم والتطوير غير الربحي لخدمة المحتوى الإسلامي والقرآني. الاستخدام التجاري المباشر غير مصرح به بدون إذن مسبق.  
للاطلاع على تفاصيل الترخيص، راجع ملف [LICENSE](./LICENSE)، ولتفاصيل مصادر البيانات ونسبها راجع [ATTRIBUTION.md](./ATTRIBUTION.md).
يخضع مجلد scripts/ لرخصة MIT (انظر scripts/LICENSE)، بينما البيانات والمحتوى التعليمي يخضعان لرخصة المشاع الإبداعي CC BY-NC 4.0.
للاستخدام التجاري، تواصل معنا للحصول على إذن مكتوب: developers@heqwerdk.com

الصور الموجودة في images/reciters/ وwallper/ وأي صور مجمّعة من الإنترنت جُمعت من مصادر متاحة على الإنترنت وأُجريت عليها تعديلات من فريق HEQ Werdk. حقوق الصور الأصلية تعود لأصحابها، ولا تشملها رخصة CC BY-NC 4.0 الخاصة بالمستودع. إن كنت صاحب حق وترغب بإزالة صورة، راسلنا على info@heqwerdk.com وسنزيلها فوراً.

---

*Waqf initiative for Islamic tech development and open educational resources.*
