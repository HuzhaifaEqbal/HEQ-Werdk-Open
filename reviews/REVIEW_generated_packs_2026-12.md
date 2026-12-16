# Review of the generated data packs (December 2026)

> **بالعربية باختصار:** وصلتنا ثلاث حزم بيانات أعدّها نموذج ذكاء اصطناعي (Gemini). راجعناها قبل النشر:
> - قبلنا نصوصنا: أسماء الله الحسنى ومعانيها وشرحها، و«الفضل» والعناوين، وأحداث السيرة، وفهارس الصوتيات والكتب، وقاموس الواجهة الألماني.
> - لم ننشر أي ترجمة لآية أو حديث كتبها النموذج. استبدلناها بترجمات منشورة مع مصدرها (QuranEnc.com وحصن المسلم)، وما لم نجد له ترجمة منشورة بقيت مكانه علامة حتى نجد له مصدراً.
> - النصوص العربية قارنّاها بحصن المسلم: الفروق إملائية (الرسم العثماني للآيات) أو تنظيمية (عدد المرات في حقل مستقل، وفصل صيغة الصباح عن المساء)، وذكر واحد برواية البخاري.

Three data packs were prepared for this repository by an AI model (Gemini) and delivered as `HEQ_Generated_Packs_v1.0.0`. Nothing was published as delivered. This report says what we checked, what we kept, and what we changed, so every published file can be traced to this review and to the release that brought it (`data-v1.4.0`, `translation-en-v1.4.0`, `translation-de-v1.3.0`, `translation-ru-v1.3.0`). The original packs are kept by the HEQ Werdk team.

## Our rule

Our own texts (titles, explanations, notes) may be translated with the help of AI, with the note shown on every translated file. **The meaning of a verse or of a hadith is never an AI translation**: it is quoted from a published translation with its source next to it, or left as a marker (`[[quran-meaning:S:A]]`, `[[hadith-translation:…]]`) until such a translation exists.

## 1. Adhkar, duas and the Names of Allah → `adhkar/`

| File | Items | English | German | Russian |
| --- | --- | --- | --- | --- |
| `adhkar_morning` | 25 | 13 Hisn al-Muslim · 3 QuranEnc · 9 markers | 3 QuranEnc · 22 markers | 25 markers |
| `adhkar_evening` | 24 | 13 Hisn al-Muslim · 4 QuranEnc · 7 markers | 4 QuranEnc · 20 markers | 24 markers |
| `adhkar_sleep_and_waking` | 17 | 13 Hisn al-Muslim · 2 QuranEnc · 2 markers | 2 QuranEnc · 15 markers | 17 markers |
| `adhkar_after_prayer` | 13 | 9 Hisn al-Muslim · 4 markers | 13 markers | 13 markers |
| `quranic_and_prophetic_duas` | 44 | 13 Hisn al-Muslim · 24 QuranEnc · 7 markers | 24 QuranEnc · 20 markers | 44 markers |
| **Total** | **123** | **61 Hisn al-Muslim · 33 QuranEnc · 29 markers** | **33 QuranEnc · 90 markers** | **123 markers** |

- **What the pack had:** a translation of every dhikr and dua in English, German and Russian. The verse meanings came from AlQuran.cloud, and the hadith meanings were written by the model, with no source.
- **What we changed:** every `translation` was rebuilt:
  - **English:** the official English of Hisn al-Muslim ([hisnmuslim.com](https://www.hisnmuslim.com)), used only where every word of our Arabic text is in that Hisn al-Muslim entry.
  - **Verses (English and German):** QuranEnc.com (Saheeh International v1.1.2; Bubenheim v1.1.5).
  - **Everything else:** a marker. Where the Hisn al-Muslim entry is known, the marker names it (`[[hadith-translation:hisnmuslim:ID]]`), so a published German or Russian translation can be added later.
  - Each item now has `translation_source`, and each file a `translation_note`.
- **Arabic text:** compared word by word with Hisn al-Muslim. The differences are:
  - spelling: the verses are in the Uthmani script;
  - layout: "three times" is in the `repeat` field, and the morning and evening wordings are separate items;
  - one narration: the dhikr on waking at night (`adhkar_sleep_and_waking` #15) follows the wording of Sahih al-Bukhari 1154, so it keeps a marker in every language.
- **Kept as our text, translated with the help of AI:** titles, `virtue` notes, and the Names of Allah (`asma_ul_husna`: meaning, explanation, Quran references).
- Hisn al-Muslim's chapter 126 could not be read from its API (invalid JSON there), so nothing was taken from it.

## 2. Seerah map, batches 2 and 3 → `seerah_map/`

- **20 new events** (`seerah_009` … `seerah_028`): coordinates, summaries, Quran links and sources.
- **Changed:** six full quotations translated by the model: five verses (96:1, 3:12, 5:3, 3:144, 39:30) and one hadith, "ما ظنك باثنين الله ثالثهما". In English, German and Russian each is now:
  - the Arabic text, as in the Arabic file;
  - followed by its marker. The verse markers are filled from QuranEnc in English and German; the hadith marker stays until a published translation exists.
- **Kept:** short descriptive mentions such as "the second of two" or "a mosque founded on righteousness", the same style as batch 1.
- `manifest`: the pack's manifest listed only batches 2 and 3; it was merged with ours, so all three batches are listed (`total_batches: 3`).

## 3. Audio and books catalogs, German interface

- `audio/`, `library_books/books_manifest.json` and `ui_strings/ar-de.json` were checked (valid JSON, same keys and order as the English dictionary, every link on our CDN or a named fallback) and published in `data-v1.3.0` / `translation-de-v1.2.0`. They contain no verse or hadith meanings.

## Not published

The pack's own Markdown reports were not published: they describe how the files were generated and hold notes meant for us.

---

# Phase 6 packs (`HEQ_Generated_Packs_Phase6_v1.0.0`)

> **بالعربية باختصار:** نشرنا المتشابهات اللفظية بعد مطابقة كل آياتها (2,553 موضعاً) مع نص حفص في المستودع. وأوقفنا التفسير الميسر ومعاني الكلمات وأسباب النزول والترجمة الروسية حتى تُصلَح: الحزمة حذفت أسماء المصادر عمداً، والتفسير الميسر لم يطابق نسخة مستقلة في 4 من 40 آية فحصناها (إحداها تفسير آية أخرى)، ومعاني الكلمات بلا مصدر معروف، ودرجات أحاديث أسباب النزول بلا أرقام أحاديث يمكن التحقق منها.

| Pack | Decision | Why |
| --- | --- | --- |
| `mutashabihat` → `quran_mutashabihat/` | **Published** (`data-v1.5.0`) | Computed from the Quran text itself. Every ayah it quotes (2,553 places) matches `quran/hafs/` letter for letter. The translations translate only labels. The pack's vague credit ("open authoritative references") was replaced by the real one: computed from `quran/hafs/` (King Fahd Complex). |
| Tafsir al-Muyassar | **Held** | The pack removed the name of its source. Compared with an independent copy, 35 of 40 sampled ayat match exactly. 1:7, 87:11 and 106:3 differ in wording, and 15:51 carries the tafsir of another ayah. It will be rebuilt from one named source and credited to the King Fahd Complex. |
| Word-by-word meanings and Gharib (77,429 words) | **Held** | Word meanings are Quran meanings. The pack names no source for the English, German and Russian meanings or the Arabic Gharib, so their license and accuracy cannot be checked. |
| Asbab al-Nuzul (168 entries) | **Held** | Every entry is graded sahih or hasan, but none gives a hadith number, so no grade can be checked. The entries will be published once each one names its hadith (book and number) and the grades are verified. |
| QuranEnc Russian (`russian_rwwad` v1.0.1) | **Held** | QuranEnc does not list this translation publicly yet. We will publish it once IslamHouse confirms. |
| QuranEnc German (`german_bubenheim` v1.1.5) | Not needed | Already in `sources/islamhouse/` since `data-v1.3.0`. |

### Follow-up (`data-v1.6.0`, `translation-en-v1.6.0`)

The two held datasets were rebuilt by us from one named source, instead of the pack's copy (`scripts/build_quran_com_data.cjs`):

- `quran_tafseer/tafseer_muyassar/`: Al-Tafsir al-Muyassar (King Fahd Complex), all 6,236 ayahs, verbatim from Quran.com (resource 16).
  - Where one explanation covers several ayahs, the first ayah holds the text and the others point to it (`same_as`). There are 5,278 explanations, and 958 ayahs share one.
  - This grouping is what put the wrong text on 15:51 in the pack. In the rebuilt files, 15:49–50 share one explanation and 15:51 has its own.
- `quran_word_by_word/`: the English word meanings and transliteration of Quran.com.
  - Quran.com publishes word meanings in English only, so there are no German or Russian word meanings. Those in the pack named no source and were not used.
  - The Arabic Gharib glosses had no source and were not used either.
- Still held: Asbab al-Nuzul (no hadith references to verify the grades) and the Russian QuranEnc translation (waiting for IslamHouse).

Found a mistake? support@heqwerdk.com
