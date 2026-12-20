# Changelog

Each package has its own version, like the IslamHouse translations: the Arabic data and every translation are released separately. Any correction raises the version of the package it touches.

| Package | Current version | Date |
| --- | --- | --- |
| Arabic data | `data-v1.9.0` | 2026-12-20 |
| English | `translation-en-v1.9.0` | 2026-12-20 |
| German | `translation-de-v1.7.0` | 2026-12-20 |
| Russian | `translation-ru-v1.7.0` | 2026-12-20 |
| HEQ Lens translations | `lens-translations-v1.0.0` | 2026-12-15 |

**Every upload to this repository is a new release**, so a mistake can always be traced to the version that brought it.

> Translations: translated with the help of AI and partly reviewed. Report a mistake to support@heqwerdk.com and we will correct it in the next version.
>
> IslamHouse texts in `sources/islamhouse/` are quoted verbatim from QuranEnc.com and HadeethEnc.com, keep their own versions, and are not AI translations.

## data-v1.9.0 — 2026-12-20

Quran oasis exercises (`quran_oasis/juz_*/node_*.json`, and the same activities in the `.en`, `.de` and `.ru` node files) checked against the HEQ Werdk app's own rules: `options[0]` is the right word; words are counted from 1 over `text_uthmani` split on any whitespace, without the ayah number, with a pause mark joined to the word before it; words are compared after the app's Arabic normalising. The Quran text did not change.

- `fill_in_the_blank` (8,074): 2,127 pointed to another word and 200 had a position past the end of the ayah.
  - 1,593: `options[0]` is in the ayah, so `missingWordPosition` now points to it.
  - 32: `options[0]` is the same word in another spelling (for example «مِهَادًا» / «مِهَٰدٗا»), so it now takes the spelling of `text_uthmani` and the position points to it.
  - 696: `options[0]` is not in the ayah, so it is now the word at the position, as written in `text_uthmani`. The wrong options of these exercises are written from `text_uthmani` too, so the right one does not stand out by its spelling.
  - 1 moved to the ayah of the same node that holds its word (`node_040_01`, ayah 1 → 3).
  - 5 removed: a position 0 in a one-word ayah (الٓمٓ, يسٓ, حمٓ), with a word found in no ayah of the node (`node_029_01`, `node_030_01`, `node_032_01`, `node_036_01`, `node_041_01`). `quran_oasis/manifest.json` counts them: `total_activities` is now 13,133 (juz 20, 21, 22 and 24).
  - Wrong options that equal the right word, or each other, after normalising were replaced by words of 3 or more letters from other ayahs of the same surah.
- `next_ayah_sequence` (1,862) is the same exercise as `next_ayah`, so it now uses the `next_ayah` shape: `wrongOptionsAyahNumbers` holds the ayah numbers of its wrong options, and the opening-words `options` are gone. The type `next_ayah_sequence` no longer exists.
- `next_ayah`: wrong options that are not in the surah (ayahs 61 and 62 of Adh-Dhariyat, which has 60), that repeat the current ayah, or that have the same text as another option, were replaced by the nearest other ayah (40 exercises).
- `quran_oasis/README*.md` and `RECOMMENDED_ALGORITHMS*.md`: the word-counting rule and `options[0]` are written in the activity table; `next_ayah_sequence` removed.
- Activity counts in `quran_oasis/README*.md`, `STRUCTURE_MAP*.md`, `RECOMMENDED_ALGORITHMS*.md` and `WEB_DEVELOPER_CDN_GUIDE.md` lowered by the 5 removed activities: 13,133 in all (juz 20, 21, 22 and 24; surahs 29, 30, 32, 36 and 41).

## translation-en-v1.9.0 / translation-de-v1.7.0 / translation-ru-v1.7.0 — 2026-12-20

- The Quran oasis fixes of data-v1.9.0, in the translated node files `quran_oasis/juz_*/node_*.en|de|ru.json`: the same exercises (they hold the Arabic words and ayah numbers), so every exercise points to the right word, and `next_ayah_sequence` now uses the `next_ayah` shape. The translated titles and texts did not change. `quran_oasis/manifest.en|de|ru.json`: `total_activities` is now 13,133.
- `quran_oasis/README.en|de|ru.md` and `RECOMMENDED_ALGORITHMS.en|de|ru.md`: the word-counting rule and `options[0]` in the activity table; `next_ayah_sequence` removed. The activity counts there and in `STRUCTURE_MAP.en|de|ru.md` are now 13,133 in all.

## data-v1.8.2 — 2026-12-17

- age-interfaces/README.md: real screenshots of the three interfaces (youth 16, teens 8, elders 9, and the birth-year gate), served from the HEQ Werdk CDN; the "screenshots will be added later" notes removed.

## data-v1.8.1 — 2026-12-16

- Spelling slips fixed in the Arabic Zakah and Hajj lessons: «(ضأن ومَعْز)», «فدفع», «إتيانها», «الترفّه», «العجفاء», «تفاؤلاً» (10 places in 6 files). The same fixes were made on the HEQ Werdk server.

## data-v1.8.0 — 2026-12-16

- `fiqh/manifest.json`: the Zakah (`03_Zakah/`) and Hajj (`05_Hajj/`) nodes were on disk but missing from the manifest; it now lists 7 nodes and 43 files.
- `AlSera_Alnabaoia/`: seven `lesson_id` values normalised to lowercase Latin letters (one had a space, one had Arabic letters, five had capitals), for example `10_al isra_walmiraj` → `10_al_isra_walmiraj` and `02_tadبير_alrihla` → `02_tadbir_alrihla`. Lesson content did not change.
- Documentation updated to match.

## translation-en-v1.8.0 / translation-de-v1.6.0 / translation-ru-v1.6.0 — 2026-12-16

- New: the Zakah and Hajj lessons in English, German and Russian (36 files). Verses and hadiths stay in Arabic with their marker; the verse markers are filled from QuranEnc in English and German.
- `fiqh/04_Sawm/level_1` (English): the hadith «إني صائم» had been translated in two places; it now shows the Arabic with its marker, as in German and Russian.
- `ALnawoi/manifest.en|de|ru.json`: the file links now point to the translated files (`nawawi_40_complete.en.json` …) instead of the Arabic ones.
- The fiqh manifests and the Seerah `lesson_id` changes above, in the translated files.

## data-v1.7.0 — 2026-12-16

Documentation only; no data file changed.

- Every Markdown file was reviewed and rewritten in plain language, without emoji, hype or notes meant for the people and tools that produced the data. Numbers and examples were checked against the JSON files and corrected where they were wrong (for example the quran_oasis counts per juz and surah, the hadith and Seerah schema examples, the HEQ Lens scope up to 3:135, the tajweed and fiqh step counts, the Zakah and Hajj lessons).
- `WEB_DEVELOPER_CDN_GUIDE.md` rewritten: every dataset in the repository, links checked, release tags for pinning.
- Removed files that were working notes, not documentation: the prompts for generating Seerah data, the fiqh agent handoff and media injection guides, the fiqh image prompt catalog, and the per-batch translation logs (`reviews/TRANSLATION_REPORT*`, `heq_lens/TRANSLATION_REPORT.md`). How the translations were made and checked is now summarised in [`reviews/README.md`](reviews/README.md).
- `ATTRIBUTION.md`: the third-party texts (QuranEnc, HadeethEnc, Tafsir al-Muyassar, Quran.com, Hisn al-Muslim) and the audio fallbacks are listed.

## translation-en-v1.7.0 / translation-de-v1.5.0 / translation-ru-v1.5.0 — 2026-12-16

- The translated Markdown files (`*.en.md`, `*.de.md`, `*.ru.md`) rewritten the same way as the Arabic ones. No JSON file changed.

## data-v1.6.0 — 2026-12-16

- New `quran_tafseer/tafseer_muyassar/`: Al-Tafsir al-Muyassar (King Fahd Glorious Quran Printing Complex) for all 6,236 ayahs, verbatim as published by Quran.com, with the source in every file. Where one explanation covers several ayahs, the others point to it (`same_as`).
- New `quran_word_by_word/manifest.json` (the English word meanings are in `translation-en-v1.6.0`).
- New `scripts/build_quran_com_data.cjs`: rebuilds both from Quran.com.
- Both were rebuilt by us from one named source instead of the generated pack's copy, see [`reviews/REVIEW_generated_packs_2026-12.md`](reviews/REVIEW_generated_packs_2026-12.md).

## translation-en-v1.6.0 — 2026-12-16

- New `quran_word_by_word/surahs/*.en.json`: the English meaning and transliteration of every word of the Quran (77,429 words), exactly as published by Quran.com.

## data-v1.5.0 — 2026-12-16

- New `quran_mutashabihat/`: the verbally similar ayat of the whole Quran, computed from `quran/hafs/`: 95 groups of identical ayat (738 pairs) and 336 groups of very similar ayat (747 pairs), with the words that differ, an index, and one lookup file per surah. Every ayah quoted (2,553 places) matches `quran/hafs/` letter for letter.
- Reviewed before publishing; the other Phase 6 packs (Tafsir al-Muyassar, word-by-word meanings and Gharib, Asbab al-Nuzul, the Russian QuranEnc translation) are held until they are fixed, see [`reviews/REVIEW_generated_packs_2026-12.md`](reviews/REVIEW_generated_packs_2026-12.md).

## translation-en-v1.5.0 / translation-de-v1.4.0 / translation-ru-v1.4.0 — 2026-12-16

- `quran_mutashabihat/` in English, German and Russian: the labels and descriptions are translated; the Quran text stays in Arabic.

## data-v1.4.0 — 2026-12-16

Reviewed before publishing: what we kept and what we changed is in [`reviews/REVIEW_generated_packs_2026-12.md`](reviews/REVIEW_generated_packs_2026-12.md).

- New `adhkar/`: morning, evening, sleep and waking, after prayer (79 adhkar), 44 Quran and Prophetic duas, and the 99 Names of Allah with meaning, explanation and Quran references. The Arabic texts were compared word by word with Hisn al-Muslim.
- `seerah_map/`: batches 2 and 3, twenty new events (`seerah_009` … `seerah_028`), from the beginning of the revelation to the passing of the Prophet ﷺ. The manifest now lists all three batches.
- `reviews/REVIEW_generated_packs_2026-12.md`: the public review of the generated packs.
- Fix: the dates of data-v1.3.0 and its translations in this file and in the README said 2026-12-17; they were released on 2026-12-16.

## translation-en-v1.4.0 / translation-de-v1.3.0 / translation-ru-v1.3.0 — 2026-12-16

- `adhkar/` in English, German and Russian. Verse and hadith meanings are never AI translations: English quotes Hisn al-Muslim (61) and QuranEnc (33), German quotes QuranEnc (33); everything else keeps a marker until a published translation exists (English 29, German 90, Russian 123). Titles, virtues and the meanings of the Names of Allah are our text, translated with the help of AI.
- `seerah_map/` batches 2 and 3: six full quotations (five verses, one hadith) that the generator had translated itself now show the Arabic text with a marker; the verses are filled from QuranEnc in English and German.

## data-v1.3.0 — 2026-12-16

Fixes:

- `ALnawoi/`: removed `seerah_major_events_batch_01` (Arabic, English, German, Russian). It was a copy of the file in `seerah_map/` placed there by mistake.
- `quran_oasis/juz_05/`: removed six An-Nisa' nodes (`node_004_31` … `node_004_36`, ayahs 149–176). They belong to Juz 6, which already has them with the right ayahs (148–176); the copies in Juz 5 also skipped ayah 148 and repeated six `nodeId`s.
- `quran_oasis/manifest`: the counts now come from the files: **1,137 nodes** and **13,138 activities** (it said 1,143 in one field and 1,135 in another). Juz 5: 25 nodes, 223 activities. The same numbers in `STRUCTURE_MAP` and `RECOMMENDED_ALGORITHMS`.
- `heq_lens/index.json`: removed a byte-order mark that stopped strict JSON parsers.

New:

- `audio/surah_reciters.json`: all 206 full-surah reciters on the HEQ CDN (256 recitations and riwayat), with MP3Quran fallbacks. `audio/reciters.json` (10 reciters) is kept unchanged.
- `audio/ayah_reciters.json`: 40 ayah-by-ayah reciters (Fares Abbad added) and 8 audio translations (was 5). The old fields (`reciter`, `type`) are kept; each entry now also has `base_url` and `ayah_url_template`.
- `audio/adhans.json` (8 adhans), `audio/seerah_audio.json` (30 episodes), `library_books/books_manifest.json` (46 books).
- `sources/islamhouse/`: the German Quran translation of QuranEnc (Bubenheim, v1.1.5) and the German hadiths of HadeethEnc (59 of the 75; the other 16 are not published in German yet). `scripts/refresh_islamhouse.cjs` now keeps them up to date too.

## translation-en-v1.3.0 / translation-de-v1.2.0 / translation-ru-v1.2.0 — 2026-12-16

- `quran_oasis/`: the surah names, the surah themes and the tutor notes are now translated (720 texts, 2,060 places in each language); before, only the node titles were. Quran words in the activities stay in Arabic.
- Verse and hadith markers filled with the IslamHouse texts, word for word with their source after each one (`scripts/resolve_islamhouse_markers.cjs`): 448 in English, 354 in German, 66 in Russian (hadiths only: QuranEnc lists no Russian Quran translation yet). Markers with no published source stay as they are.
- `ui_strings/ar-de.json`: the German app interface, 3,791 strings.
- Catalog translations: `audio/*.en|de|ru.json` and `library_books/books_manifest.en|de|ru.json`.
- The fixes above also removed the matching translated files (the `ALnawoi/` seerah copy and the six Juz 5 nodes).

## data-v1.2.0 — 2026-12-16

New example images for the fiqh lessons (purification, prayer, zakah, fasting, i'tikaf, hajj):

- 123 images, redrawn in one unified 3D style:
  - always the same character, with a featureless face covered by the HEQ Werdk strip;
  - a transparent background;
  - the lesson's own words on the cards, copied letter for letter (no generated text).
- Served from `https://werdk-cdn.b-cdn.net/app-assets/v2/lessons/fiqh/001.webp` … `123.webp`. The `image_url` of every fiqh lesson now points there: 125 links in the Arabic files.
- Only the `image_url` lines changed; the lesson texts did not.
- The old images (v1) stay online, unchanged.

## translation-en-v1.2.0 / translation-de-v1.1.0 / translation-ru-v1.1.0 — 2026-12-16

- The same switch to the v2 images in the translated fiqh files: 95 links in each language. No translated text changed.

## data-v1.1.0 — 2026-12-15

New Arabic datasets, exactly as the HEQ Werdk server serves them (no existing file changed):

- `aqeedah_oasis/`: 25 Aqeedah paths, with `STRUCTURE_MAP_AQEEDAH.md`.
- `hadith_oasis/`: the hadith oasis in three levels (Nawawi 40, manners, rulings), with narrator, references and vocabulary, and `STRUCTURE_MAP_HADITH.md`. Hadith texts are quoted, never machine-translated.
- `heq_lens/`: HEQ Lens, the Quran word by word with verbatim tafsir excerpts (Al-Fatiha, Al-Baqarah, Al-Imran to 3:92, Al-Falaq, An-Nas; 91 files), with `README.md` explaining how it works and its review status (`draft`).
- `fiqh/03_Zakah/`: the Zakah lessons.
- `AlSera_Alnabaoia/sira_asstes/`: the Seerah audio episodes data.
- `library_books/matn_wasitiyyah.json`.
- `age-interfaces/`: why the app has three age-based interfaces, why it asks for the birth year, and who is responsible for the declared age.
- README: catalog rows for the new folders, a Contribute section with a prefilled email, and "every upload is a release".

## translation-en-v1.1.0 — 2026-12-15

- 169 new English files next to their Arabic originals: Aqeedah (25), Hadith (114) and Seerah episodes (30). In the hadith files the hadith text itself is left empty in English (never machine-translated); the Arabic text is quoted.

## lens-translations-v1.0.0 — 2026-12-15

- `heq_lens/*.en.json`, `*.de.json`, `*.ru.json`: 273 files with exactly the structure of the Arabic ones.
- Never translated or changed: the Quran words (25,323) and the Arabic tafsir excerpts (12,714), machine-checked identical in every file.
- Excerpt translations quoted verbatim from QuranEnc.com with source, URL, version and match level: English and German at the translation-of-meanings level (Rowwad Translation Center); Russian from Tafsir as-Sa'di (1,017, same book) and Al-Mukhtasar (3,221).
- Explanations, analogies and journeys translated with AI assistance (review status `draft`). Report in `heq_lens/TRANSLATION_REPORT.md`.
- In the app the Lens is shown in Arabic only for now; these translations reach the app after testing.

## data-v1.0.0 — 2026-12-14

First versioned release of the Arabic datasets (it continues the earlier `v1.0.0` and `v1.1.0` tags, which stay in place).

- Tajweed, fiqh, Quran oasis (30 juz), Seerah chapters and map, and the Nawawi 40: the Arabic JSON files as served to the HEQ Werdk app.
- `sources/islamhouse/`: verbatim copy of QuranEnc.com (English Translation — Saheeh International, v1.1.2, 6236 ayahs) and HadeethEnc.com (75 hadiths in English and in Russian), each with its source; refreshed with `scripts/refresh_islamhouse.cjs`.
- Repository history cleaned of tool attribution lines; the content of every file is unchanged.

## translation-en-v1.0.0 — 2026-12-14

- 1301 English files next to their Arabic originals (`*.en.json`, `*.en.md`) for tajweed, fiqh, Quran oasis, Seerah, Seerah map and the Nawawi 40.
- `ui_strings/ar-en.json`: 3791 strings of the HEQ Werdk app interface.
- Review reports in `reviews/TRANSLATION_REPORT*.en.md`.

## translation-de-v1.0.0 — 2026-12-14

- 1301 German files next to their Arabic originals (`*.de.json`, `*.de.md`).
- Review reports in `reviews/TRANSLATION_REPORT*.de.md`.

## translation-ru-v1.0.0 — 2026-12-14

- 1301 Russian files next to their Arabic originals (`*.ru.json`, `*.ru.md`).
- `ui_strings/ar-ru.json`: 3777 strings of the HEQ Werdk app interface. A few strings that quote a hadith or a verse are deliberately left untranslated.
- Review reports in `reviews/TRANSLATION_REPORT*.ru.md`.
