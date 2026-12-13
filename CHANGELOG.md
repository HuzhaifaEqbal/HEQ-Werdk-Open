# Changelog

Each package has its own version, like the IslamHouse translations: the Arabic data and every translation are released separately. Any correction raises the version of the package it touches.

| Package | Current version | Date |
| --- | --- | --- |
| Arabic data | `data-v1.0.0` | 2026-12-14 |
| English | `translation-en-v1.0.0` | 2026-12-14 |
| German | `translation-de-v1.0.0` | 2026-12-14 |
| Russian | `translation-ru-v1.0.0` | 2026-12-14 |

> Translations: translated with the help of AI and partly reviewed. Report a mistake to support@heqwerdk.com and we will correct it in the next version.
>
> IslamHouse texts in `sources/islamhouse/` are quoted verbatim from QuranEnc.com and HadeethEnc.com, keep their own versions, and are not AI translations.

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
