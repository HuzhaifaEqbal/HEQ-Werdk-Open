# نظارة القرآن | HEQ Lens

القرآن كلمة كلمة بالرسم العثماني، مع شواهد تفسيرية منقولة حرفياً من كتب التفسير.

The Quran word by word in Uthmani script, with tafsir excerpts quoted verbatim.

[العربية](#بالعربية) · [English](#in-english) · [الفهرس / Index](INDEX.md)

---

## بالعربية

### ما هي النظارة؟

في تطبيق HEQ Werdk يضع المستخدم «النظارة» على مقطع من القرآن، فتصبح كلمات الآيات قابلة للمس. كل كلمة تفتح بطاقة فيها:

- المعنى المختصر (`gloss`) ودور الكلمة في الآية (`role`).
- شرح مبسّط (`simple`) وشرح أعمق (`deep`).
- تشبيه يقرّب المعنى (`analogy`).
- الشواهد التفسيرية (`sources`): مقتطفات حرفية من كتب التفسير، مع اسم الكتاب ورقم الآية لكل مقتطف.

ولكل مقطع رحلة تأمّل (`journey`)، مثل سؤال افتتاحي وخيارات و«سطر النظارة» ومحطات للتأمل وخاتمة. ومع الكاميرا تربط محفّزات العدسة (`lens_triggers`) أشياء من حول المستخدم (الشمس، المطر، النحل) بآيات تتحدث عنها، مع شواهدها.

### الملفات

| الملف | ما فيه |
|---|---|
| `manifest.json` | رقم الإصدار (`version`). يُرفع بمقدار 1 عند كل تحديث، فيحمّل التطبيق الملفات الجديدة. |
| `index.json` | قائمة المقاطع ومساراتها ونطاق آياتها. |
| `custom_motifs.json` | الرسوم الرمزية (motifs) التي تُعرض بجانب الكلمات. |
| `<سورة>/heq_lens_<من>_<إلى>.json` | مقطع من 2 إلى 7 آيات: الكلمات وبطاقاتها، والرحلة، ومحفّزات العدسة. |

بنية الكلمة الواحدة: `i` (ترتيبها) · `text` (الكلمة بالرسم العثماني كما هي في المصدر) · `focus` (كلمة محورية) · `gloss` · `role` · `simple` · `deep` · `interpretations` (أوجه التفسير إن تعددت) · `analogy` و`analogy_editorial` · `motif` · `sources` (لكل شاهد: `book` و`tafsir_id` و`ayah_ref` و`excerpt`) · `confidence`.

صيغتا الملف: ملفات الفاتحة والمعوذتين وستة من مقاطع البقرة تحمل بيانات وصفية كاملة على مستوى الملف (`generated_by` و`fetch_log` و`sources_used` و`flags` و`review`). أما بقية المقاطع (52 من البقرة و27 من آل عمران) فتحمل المقطع نفسه فقط (`verses` و`journey` و`lens_triggers`)، وبنية الكلمة فيها هي نفسها.

### المصادر والشفافية

- نص القرآن: بالرسم العثماني من [api.quran.com](https://api.quran.com)، وسجل الجلب محفوظ في الملفات ذات البيانات الوصفية الكاملة (`fetch_log`).
- الشواهد التفسيرية: منقولة حرفياً من تفسير ابن كثير، والطبري، والسعدي، والتفسير الميسّر، والقرطبي (`sources_used`)، ولا يُعاد صياغتها.
- الشروح المبسّطة والتشبيهات: صياغة تحريرية أُعدّت بمساعدة الذكاء الاصطناعي (`generated_by`)، والتشبيهات موسومة بـ `analogy_editorial: true`. هي توضيح يقرّب المعنى، وليست تفسيراً مستقلاً ولا فتوى.
- حالة المراجعة: حقل `review.status`. الحالة الحالية لكل الملفات `draft`: فُحصت آلياً، وتنتظر المراجعة العلمية البشرية. نرحّب بأي ملاحظة على شاهد أو شرح عبر Issues.
- ملاحظات علمية (`flags`): ما احتاج تنبيهاً، مثل تعدّد القراءات أو تكرار المعنى.

### النطاق الحالي

الفاتحة كاملة، والبقرة كاملة، وآل عمران حتى الآية 135، والمعوذتان: 88 مقطعاً، و91 ملفاً مع ملفات الجذر الثلاثة. التفاصيل في [INDEX.md](INDEX.md).

العمل جارٍ على بقية السور. إن كنت تستطيع المساعدة في المراجعة العلمية أو الترجمة أو غيرها، [تواصل معنا](../README.md#ساهم-معنا--contribute).

### الترجمات (الإنجليزية، الألمانية، الروسية)

لكل ملف نسخ `.en.json` و`.de.json` و`.ru.json` بجانبه، بالبنية نفسها:

- لا يُترجم ولا يتغيّر: كلمات القرآن، ونصوص الشواهد التفسيرية العربية، وأرقام الآيات. تحققنا آلياً من تطابقها حرفاً بحرف في الملفات الـ 273.
- ترجمة الشاهد (`excerpt_translation`): منقولة كما هي من [QuranEnc.com](https://quranenc.com) (بالتعاون مع IslamHouse)، مع المصدر والرابط ورقم النسخة ومستوى المطابقة (`level`):

| اللغة | المصدر | المستوى |
|---|---|---|
| الإنجليزية | ترجمة معاني القرآن، مركز رواد الترجمة (`english_rwwad`) | `meanings`: ترجمة معنى الآية، لا ترجمة لنفس الكتاب |
| الألمانية | ترجمة معاني القرآن، مركز رواد الترجمة (`german_rwwad`) | `meanings` |
| الروسية | تفسير السعدي (`russian_saadi`) لـ 1,017 شاهداً، والمختصر في التفسير (`russian_mokhtasar`) لـ 3,221 | `same_book` (نفس الكتاب) أو `mukhtasar` |

- الشروح والتشبيهات والرحلة: مترجمة بمساعدة الذكاء الاصطناعي، وحالة مراجعتها `draft` أيضاً.
- في التطبيق حالياً: تُعرض النظارة بالعربية فقط. الترجمات منشورة هنا للمطوّرين والمراجعين، وتدخل التطبيق بعد اختبارها.

ملاحظات الترجمة والمراجعة في [reviews/README.md](../reviews/README.md).

---

## In English

### What is the Lens?

In the HEQ Werdk app, the user puts the «glasses» on a passage and its words become tappable. Each word opens a card with:

- a short meaning (`gloss`) and the word's role in the ayah (`role`);
- a simple and a deeper explanation (`simple`, `deep`);
- an analogy that brings the meaning closer (`analogy`);
- tafsir excerpts (`sources`): verbatim quotations from tafsir books, each with the book and ayah reference.

Each passage also has a reflection journey (`journey`), such as an opening question, options, a «glasses line», stops to reflect on, and a closing. With the camera, lens triggers (`lens_triggers`) link things around the user (the sun, rain, bees) to the ayat that speak about them, with their excerpts.

### Files

| File | Contents |
|---|---|
| `manifest.json` | The dataset `version`. It is raised by 1 on every update, and the app then downloads the new files. |
| `index.json` | Every passage, its path and ayah range. |
| `custom_motifs.json` | The symbolic motifs drawn next to words. |
| `<surah>/heq_lens_<from>_<to>.json` | A passage of 2–7 ayat: the words and their cards, the journey, the lens triggers. |

One word: `i` · `text` (Uthmani, as in the source) · `focus` · `gloss` · `role` · `simple` · `deep` · `interpretations` · `analogy` and `analogy_editorial` · `motif` · `sources` (`book`, `tafsir_id`, `ayah_ref`, `excerpt`) · `confidence`.

Two file layouts: Al-Fatiha, the last two surahs and six Al-Baqarah passages carry full file-level metadata (`generated_by`, `fetch_log`, `sources_used`, `flags`, `review`). The other passages (52 in Al-Baqarah, 27 in Al-Imran) hold only the passage itself (`verses`, `journey`, `lens_triggers`); the word structure is the same.

### Sources

- Quran text: Uthmani script from [api.quran.com](https://api.quran.com); the fetch log is kept in the files with full metadata (`fetch_log`).
- Tafsir excerpts: quoted verbatim from Ibn Kathir, al-Tabari, al-Sa'di, al-Muyassar and al-Qurtubi (`sources_used`), never reworded.
- Simple explanations and analogies: editorial wording prepared with AI assistance (`generated_by`); analogies are flagged `analogy_editorial: true`. They explain and bring the meaning closer; they are not an independent tafsir and not a fatwa.
- Review status: `review.status`. All files are currently `draft`: machine-checked, awaiting human scholarly review. Corrections are welcome through Issues.
- Scholarly notes (`flags`): anything that needed a note, such as variant readings.

### Current scope

Al-Fatiha, all of Al-Baqarah, Al-Imran up to 3:135, and the last two surahs (Al-Falaq, An-Nas): 88 passages, 91 files with the three root files. See [INDEX.md](INDEX.md).

More surahs are in progress. If you can help with scholarly review, translation or anything else, [get in touch](../README.md#ساهم-معنا--contribute).

### Translations (English, German, Russian)

Every file has `.en.json`, `.de.json` and `.ru.json` versions next to it, with the same structure:

- Never translated or changed: the Quran words, the Arabic tafsir excerpts and the ayah references, machine-checked to be identical in all 273 files.
- Excerpt translation (`excerpt_translation`): quoted verbatim from [QuranEnc.com](https://quranenc.com) (with IslamHouse), with source, URL, version and match level (`level`):

| Language | Source | Level |
|---|---|---|
| English | Translation of the meanings, Rowwad Translation Center (`english_rwwad`) | `meanings`: the ayah's meaning, not the same book |
| German | Translation of the meanings, Rowwad Translation Center (`german_rwwad`) | `meanings` |
| Russian | Tafsir as-Sa'di (`russian_saadi`) for 1,017 excerpts; Al-Mukhtasar fi at-Tafsir (`russian_mokhtasar`) for 3,221 | `same_book` or `mukhtasar` |

- Explanations, analogies and journeys: translated with AI assistance; their review status is also `draft`.
- In the app today: the Lens is shown in Arabic only. The translations are published here for developers and reviewers and will reach the app after testing.

Translation and review notes are in [reviews/README.md](../reviews/README.md).
