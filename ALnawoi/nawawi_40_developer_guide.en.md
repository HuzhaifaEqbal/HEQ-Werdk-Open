# Al-Nawawi's Forty Hadiths — Developer Data

## Files
- `nawawi_40_complete.json`: Unified file for hadiths 1–40.
- `nawawi_40_batch_01.json` through `nawawi_40_batch_04.json`: Four standalone arrays, each containing ten hadiths.
- The corresponding `.md` batch files explain the scope and fields.
- Each of these files has English, German and Russian versions (`.en.json`, `.de.json`, `.ru.json`).

## Record schema
Each JSON item contains the following exact keys: `hadithId`, `number`, `title`, `matn`, `primarySahabi`, `takhrij`, `authenticity`, `isnadChain`, `coreFiqhTopics`, `briefMeaning`, `pedagogicalPoints`. The translated files add the key `matn_translation` after `matn`.

Items in `isnadChain` are ordered from the compiler's teacher ascending to the Companion, and each narrator object contains: `step`, `narratorId`, `name`, `role`, `generation`, `grade`, `deathYearHijri`, `city`. The `narratorId` identifiers link narrator nodes when building a graph; do not rely on the Arabic name alone.

## Import Rules
- Encoding is UTF-8, and the files are valid JSON arrays.
- `hadithId` is fixed in the format `nawawi_40_NN`; `number` is an integer.
- `deathYearHijri: null` indicates that the year has not been established in this release.
- `matn` is vocalized Arabic text, and narration wording may differ across sources. Keep `takhrij` paired with the selected matn and isnad.
- The `authenticity` field should not be interpreted as scholarly consensus; some hadiths were graded *hasan* by al-Nawawi, and certain specific chains are *mursal* or have disagreement regarding their connectedness.
- The texts and biographical (*rijal*) narrator data are preliminary material for scholarly editing and require review by a hadith specialist before final publication, especially isnads where source narrations do not match or where the `takhrij` field notes variation.
- Hadith no. 14 contains judicial rulings; it must not be understood as authorizing individuals to enforce legal penalties.

## Matn and Takhrij Sources
- [Al-Nawawi's Forty Hadiths Collection — Sunnah.com](https://sunnah.com/nawawi40)
- [Sunan Ibn Majah 3976, Hadith «من حسن إسلام المرء»](https://hadithprophet.com/hadith-45294.html) (hadith 12)
- Hadith translations in `matn_translation`: quoted verbatim from [HadeethEnc.com](https://hadeethenc.com), with the link to each hadith after its translation. Hadith texts are never machine-translated; where HadeethEnc has no translation, the marker `[[hadith-translation:nawawi_40_NN]]` remains.
- Book titles and hadith numbers cited in `takhrij` follow the digital editions referenced above; page numbers are not consistent across print editions and were therefore not used.
