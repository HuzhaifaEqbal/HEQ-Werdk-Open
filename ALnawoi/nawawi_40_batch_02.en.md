# Al-Nawawi's Forty Hadiths — Batch 02

## Scope
Hadiths 11–20 of Al-Nawawi's Forty Hadiths.

## Fields
The file maintains the same JSON schema used in Batch 01: `hadithId`, `number`, `title`, `matn`, `primarySahabi`, `takhrij`, `authenticity`, `isnadChain`, `coreFiqhTopics`, `briefMeaning`, `pedagogicalPoints`. Each item in `isnadChain` includes `step`, `narratorId`, `name`, `role`, `generation`, `grade`, `deathYearHijri`, `city`.

## Notes for developers
- The file is a UTF-8 JSON array; do not rely on key order, and use `hadithId` as a stable identifier.
- The isnad is ordered from the compiler's teacher to the Companion as reported in the chain cited in `takhrij`.
- `deathYearHijri: null` means the year of death is not established here and should not be converted to zero.
- The grading of the hadith is attributed to the cited takhrij; some hadiths have multiple chains, wordings, and gradings.
- The text is vocalized according to the well-known wording in al-Nawawi's compilation, but the vocalization requires scholarly review before it is relied on in published material, especially where narrations differ.
- In the translated versions (`nawawi_40_batch_02.en.json`, `.de.json`, `.ru.json`) the Arabic text stays in `matn`, and a `matn_translation` field holds the translation of the hadith quoted from HadeethEnc.com. See [README.en.md](./README.en.md).
