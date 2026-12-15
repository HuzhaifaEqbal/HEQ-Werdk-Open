# 👓 نظارة القرآن | HEQ Lens

> القرآن كلمة كلمة بالرسم العثماني، مع شواهد تفسيرية منقولة حرفياً من كتب التفسير.
> The Quran word by word in Uthmani script, with tafsir excerpts quoted verbatim.

[🇸🇦 العربية](#-بالعربية) · [🇬🇧 English](#-in-english) · [📑 الفهرس / Index](INDEX.md)

---

## 🇸🇦 بالعربية

### ما هي النظارة؟

في تطبيق **HEQ Werdk**، تضع «النظارة» على أي مقطع من القرآن فتتحوّل الآيات إلى كلمات قابلة للمس. كل كلمة تفتح بطاقة فيها:

- **المعنى المختصر** (`gloss`) و**دور الكلمة** في الآية (`role`).
- **شرح مبسّط** (`simple`) و**شرح أعمق** (`deep`) لمن يريد التوسّع.
- **تشبيه** يقرّب المعنى (`analogy`).
- **الشواهد التفسيرية** (`sources`): مقتطفات **حرفية** من كتب التفسير، لكل مقتطف اسم الكتاب ورقم الآية.

ولكل سورة **رحلة تأمّل** (`journey`): سؤال افتتاحي، وخيارات، و«سطر النظارة»، ومحطات للتأمل، وخاتمة. ومع الكاميرا، تربط **محفّزات العدسة** (`lens_triggers`) أشياء من حولك (الشمس، المطر، النحل…) بآيات تتحدث عنها، مع شواهدها.

### كيف تعمل البيانات؟

| الملف | ما فيه |
|---|---|
| `manifest.json` | رقم الإصدار (`version`). يرفعه الفريق بمقدار 1 عند أي تحديث، فيحمّل التطبيق الملفات الجديدة تلقائياً. |
| `index.json` | قائمة كل المقاطع ومساراتها ونطاق آياتها. |
| `custom_motifs.json` | الرسوم الرمزية (motifs) التي تُعرض بجانب الكلمات. |
| `<سورة>/heq_lens_<من>_<إلى>.json` | مقطع من 3 إلى 7 آيات: الكلمات وبطاقاتها، والرحلة، ومحفّزات العدسة. |

**بنية الكلمة الواحدة:** `i` (ترتيبها) · `text` (الكلمة بالرسم العثماني كما هي في المصدر) · `focus` (كلمة محورية) · `gloss` · `role` · `simple` · `deep` · `interpretations` (أوجه التفسير إن تعددت) · `analogy` و`analogy_editorial` · `motif` · `sources` (لكل شاهد: `book` و`tafsir_id` و`ayah_ref` و`excerpt`) · `confidence`.

### المصادر والشفافية

- **نص القرآن:** بالرسم العثماني من [api.quran.com](https://api.quran.com)، وسجل الجلب محفوظ في كل ملف (`fetch_log`).
- **الشواهد التفسيرية:** منقولة **حرفياً** من: تفسير ابن كثير، والطبري، والسعدي، والتفسير الميسّر، والقرطبي (`sources_used`)، ولا يُعاد صياغتها.
- **الشروح المبسّطة والتشبيهات:** صياغة تحريرية أُعدّت بمساعدة الذكاء الاصطناعي (`generated_by`)، والتشبيهات موسومة بـ `analogy_editorial: true`. وهي توضيح يقرّب المعنى، **لا تفسير مستقل ولا فتوى**.
- **حالة المراجعة:** حقل `review.status` في كل ملف. الحالة الحالية `draft`: الملفات مفحوصة آلياً، وبانتظار المراجعة العلمية البشرية. وأي ملاحظة على شاهد أو شرح نرحّب بها عبر Issues.
- **ملاحظات علمية** (`flags`): ما احتاج تنبيهاً، مثل تعدّد القراءات أو تكرار المعنى.

### النطاق الحالي

الفاتحة كاملة، والبقرة كاملة، وآل عمران حتى الآية 92، والمعوذتان: **91 ملفاً**. التفاصيل في [INDEX.md](INDEX.md).

> 🛠️ **جارٍ العمل على بقية السور.** إن كانت عندك مهارة في المراجعة العلمية أو الترجمة أو غيرها وتستطيع مساعدتنا، [تواصل معنا](../README.md#-ساهم-معنا--contribute) (فيه رسالة جاهزة للإرسال).

### الترجمات (الإنجليزية، الألمانية، الروسية)

كل ملف له نسخة `.en.json` و`.de.json` و`.ru.json` بجانبه، **بنفس البنية تماماً**. وفيها:

- **لم يُترجم ولم يتغيّر:** كلمات القرآن، ونصوص الشواهد التفسيرية العربية، وأرقام الآيات. تحققنا آلياً من تطابقها حرفاً بحرف في الملفات الـ 273.
- **ترجمة الشاهد** (`excerpt_translation`): منقولة كما هي من [QuranEnc.com](https://quranenc.com) (بالتعاون مع IslamHouse)، مع المصدر والرابط ورقم النسخة ومستوى المطابقة (`level`):

| اللغة | المصدر | المستوى |
|---|---|---|
| الإنجليزية | ترجمة معاني القرآن، مركز رواد الترجمة (`english_rwwad`) | `meanings`: ترجمة معنى الآية، لا ترجمة لنفس الكتاب |
| الألمانية | ترجمة معاني القرآن، مركز رواد الترجمة (`german_rwwad`) | `meanings` |
| الروسية | تفسير السعدي (`russian_saadi`) لـ 1,017 شاهداً، والمختصر في التفسير (`russian_mokhtasar`) لـ 3,221 | `same_book` (نفس الكتاب) أو `mukhtasar` |

- **الشروح والتشبيهات والرحلة:** مترجمة بمساعدة الذكاء الاصطناعي، وتسري عليها حالة المراجعة نفسها (`draft`).
- **في التطبيق حالياً:** تُعرض النظارة بالعربية فقط. الترجمات منشورة هنا للمطوّرين والمراجعين، وتدخل التطبيق بعد اختبارها.

تفاصيل الترجمة والفحص في [TRANSLATION_REPORT.md](TRANSLATION_REPORT.md).

---

## 🇬🇧 In English

### What is the Lens?

In the **HEQ Werdk** app, you put the «glasses» on any passage and its ayat turn into tappable words. Each word opens a card with:

- a **short meaning** (`gloss`) and the word's **role** in the ayah (`role`);
- a **simple** and a **deeper** explanation (`simple`, `deep`);
- an **analogy** that brings the meaning closer (`analogy`);
- **tafsir excerpts** (`sources`): **verbatim** quotations from tafsir books, each with the book and ayah reference.

Each surah also has a **reflection journey** (`journey`): an opening question, options, a «glasses line», stops to reflect on, and a closing. With the camera, **lens triggers** (`lens_triggers`) link things around you (the sun, rain, bees…) to the ayat that speak about them, with their excerpts.

### How the data works

| File | Contents |
|---|---|
| `manifest.json` | The dataset `version`. The team raises it by 1 on every update, and the app then downloads the new files automatically. |
| `index.json` | Every passage, its path and ayah range. |
| `custom_motifs.json` | The symbolic motifs drawn next to words. |
| `<surah>/heq_lens_<from>_<to>.json` | A passage of 3–7 ayat: the words and their cards, the journey, the lens triggers. |

**One word:** `i` · `text` (Uthmani, as in the source) · `focus` · `gloss` · `role` · `simple` · `deep` · `interpretations` · `analogy` and `analogy_editorial` · `motif` · `sources` (`book`, `tafsir_id`, `ayah_ref`, `excerpt`) · `confidence`.

### Sources and transparency

- **Quran text:** Uthmani script from [api.quran.com](https://api.quran.com); the fetch log is kept in each file (`fetch_log`).
- **Tafsir excerpts:** quoted **verbatim** from Ibn Kathir, al-Tabari, al-Sa'di, al-Muyassar and al-Qurtubi (`sources_used`), never reworded.
- **Simple explanations and analogies:** editorial wording prepared with AI assistance (`generated_by`); analogies are flagged `analogy_editorial: true`. They explain and bring the meaning closer; they are **not an independent tafsir and not a fatwa**.
- **Review status:** `review.status` in each file. Currently `draft`: machine-checked, awaiting human scholarly review. Corrections are welcome through Issues.
- **Scholarly notes** (`flags`): anything that needed a note, such as variant readings.

### Current scope

Al-Fatiha, all of Al-Baqarah, Al-Imran up to 3:92, and the last two surahs (Al-Falaq, An-Nas): **91 files**. See [INDEX.md](INDEX.md).

> 🛠️ **More surahs are in progress.** If you can help with scholarly review, translation or anything else, [get in touch](../README.md#-ساهم-معنا--contribute) (a prefilled email is ready).

### Translations (English, German, Russian)

Every file has `.en.json`, `.de.json` and `.ru.json` versions next to it, **with exactly the same structure**:

- **Never translated or changed:** the Quran words, the Arabic tafsir excerpts and the ayah references, machine-checked to be identical in all 273 files.
- **Excerpt translation** (`excerpt_translation`): quoted verbatim from [QuranEnc.com](https://quranenc.com) (with IslamHouse), with source, URL, version and match level (`level`):

| Language | Source | Level |
|---|---|---|
| English | Translation of the meanings, Rowwad Translation Center (`english_rwwad`) | `meanings`: the ayah's meaning, not the same book |
| German | Translation of the meanings, Rowwad Translation Center (`german_rwwad`) | `meanings` |
| Russian | Tafsir as-Sa'di (`russian_saadi`) for 1,017 excerpts; Al-Mukhtasar fi at-Tafsir (`russian_mokhtasar`) for 3,221 | `same_book` or `mukhtasar` |

- **Explanations, analogies and journeys:** translated with AI assistance; the same review status (`draft`) applies.
- **In the app today:** the Lens is shown in Arabic only. The translations are published here for developers and reviewers and will reach the app after testing.

Details in [TRANSLATION_REPORT.md](TRANSLATION_REPORT.md).
