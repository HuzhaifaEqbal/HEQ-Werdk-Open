# IslamHouse content (QuranEnc.com · HadeethEnc.com)

This folder holds a copy of the IslamHouse texts that the HEQ Werdk app shows, **exactly as published**, with their source next to every item. They are kept apart from our own translations.

| Data | Source | Translation / language | Version |
| --- | --- | --- | --- |
| `quranenc/english_saheeh.json` (6236 ayahs) | [QuranEnc.com](https://quranenc.com/en/browse/english_saheeh) | English Translation — Saheeh International | v1.1.2 |
| `quranenc/german_bubenheim.json` (6236 ayahs) | [QuranEnc.com](https://quranenc.com/de/browse/german_bubenheim) | German Translation — Frank Bubenheim | v1.1.5 |
| `hadeethenc/en.json` (75 hadiths) | [HadeethEnc.com](https://hadeethenc.com/en/home) | English | as fetched (`fetchedAt` in the file) |
| `hadeethenc/de.json` (59 hadiths) | [HadeethEnc.com](https://hadeethenc.com/de/home) | German | as fetched; the 16 lessons HadeethEnc has not published in German are listed in `not_on_hadeethenc` |
| `hadeethenc/ru.json` (75 hadiths) | [HadeethEnc.com](https://hadeethenc.com/ru/home) | Russian | as fetched (`fetchedAt` in the file) |

QuranEnc.com does not list a Russian Quran translation at the moment, so there is no Russian Quran file here yet.

### Markers in our translations

Our translated files never translate a verse or a hadith themselves. Where a meaning is needed they carry a marker, `[[quran-meaning:S:A]]` or `[[hadith-translation:nawawi_40_NN]]`, and `node scripts/resolve_islamhouse_markers.cjs de en ru` replaces it with the text from this folder, word for word, with its source written right after it. Markers with no published source text (a `?` marker, a hadith not on HadeethEnc in that language, or a Russian Quran meaning) stay as they are until one exists.

Every QuranEnc file carries `source` ("Source: QuranEnc.com — <translation>, v<version>"), and every hadith item carries `source` ("Source: HadeethEnc.com") and its `url` on HadeethEnc.com. Each hadith item also names the HEQ Werdk lesson it belongs to (`lesson`).

## Terms (IslamHouse.com)

- The texts are kept **word for word** as published: no edits, no shortening, no rewording, no machine translation.
- The source (and, for QuranEnc, the translation name and version) stays next to the data wherever it is shown.
- These texts are **not** covered by this repository's license. They remain under the terms of [IslamHouse.com](https://islamhouse.com), [QuranEnc.com](https://quranenc.com/en/home) and [HadeethEnc.com](https://hadeethenc.com).
- They are **not** AI translations. The "translated with the help of AI" note in this repository applies only to our own translations, never to these texts.
- Report a mistake in these texts to IslamHouse: admin@islamhouse.com

## Updating

The copy is refreshed with every release of this repository:

```bash
node scripts/refresh_islamhouse.cjs
```

The script downloads the current texts from the QuranEnc and HadeethEnc APIs, keeps them verbatim, and rewrites the files in this folder. If a version changes, bump the data release (see `CHANGELOG.md`).
