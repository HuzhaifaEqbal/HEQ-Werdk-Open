# Changelog

Each package has its own version, like the IslamHouse translations: the Arabic data and every translation are released separately. Any correction raises the version of the package it touches.

| Package | Current version | Date |
| --- | --- | --- |
| Arabic data | `data-v1.2.0` | 2026-12-16 |
| English | `translation-en-v1.2.0` | 2026-12-16 |
| German | `translation-de-v1.1.0` | 2026-12-16 |
| Russian | `translation-ru-v1.1.0` | 2026-12-16 |
| HEQ Lens translations | `lens-translations-v1.0.0` | 2026-12-15 |

**Every upload to this repository is a new release**, so a mistake can always be traced to the version that brought it.

> Translations: translated with the help of AI and partly reviewed. Report a mistake to support@heqwerdk.com and we will correct it in the next version.
>
> IslamHouse texts in `sources/islamhouse/` are quoted verbatim from QuranEnc.com and HadeethEnc.com, keep their own versions, and are not AI translations.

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
