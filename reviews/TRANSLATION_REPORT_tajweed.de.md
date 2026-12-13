# German Translation Report — Batch 1 (`tajweed/`)

- **Target Language:** German (`de`)
- **Branch:** `translation-de` (local-only; `main` and remote untouched)
- **Scope:** Full `tajweed/` course (Modules 01–10: 50 lessons/boss quizzes, `manifest.de.json`, `README.de.md`, `STRUCTURE_MAP.de.md`) + `scripts/check_de.py`
- **Files Created:** 54 (`51` `.de.json` + `2` `.de.md` + `scripts/check_de.py`)
- **Modified Original Files:** `0` (verified via `git diff --name-only`)
- **Validation (`scripts/check_de.py` / `run_check_de.js`):**
  - Files checked: **51**
  - Errors: **0**
  - Unresolved `[[quran-meaning:...]]` / `[[hadith-translation:...]]` markers: **38** (to be hydrated from an authenticated German Quran/Hadith source)

---

## 1. File Inventory

| Module | Directory | JSON Files | Docs | Status |
| :--- | :--- | :---: | :---: | :--- |
| 01 | `tajweed/01_Basics_and_Makharij/` | 5 | — | Validated (0 errors) |
| 02 | `tajweed/02_Sifat_Al_Huroof/` | 5 | — | Validated (0 errors) |
| 03 | `tajweed/03_Noon_Sakinah_Tanween/` | 5 | — | Validated (0 errors) |
| 04 | `tajweed/04_Meem_Sakinah_and_Ghunnah/` | 5 | — | Validated (0 errors) |
| 05 | `tajweed/05_Ahkam_Al_Madd/` | 5 | — | Validated (0 errors) |
| 06 | `tajweed/06_Tafkheem_and_Tarqeeq/` | 5 | — | Validated (0 errors) |
| 07 | `tajweed/07_Idgham_Mutamathilayn_and_Lam/` | 5 | — | Validated (0 errors) |
| 08 | `tajweed/08_Waqf_Ibtida_and_Hamzat/` | 5 | — | Validated (0 errors) |
| 09 | `tajweed/09_Rasm_and_Hafs_Special/` | 5 | — | Validated (0 errors) |
| 10 | `tajweed/10_Maqtoo_Mawsool_and_Conclusion/` | 5 | — | Validated (0 errors) |
| Root | `tajweed/` | 1 (`manifest.de.json`) | 2 (`README.de.md`, `STRUCTURE_MAP.de.md`) | Validated (0 errors) |
| Scripts | `scripts/` | — | 1 (`check_de.py`) | Pure Python 3 stdlib |

---

## 2. Translation Conventions Applied

1. **Preserved Arabic Examples & Letter Glyphs:** All Quranic verses, recitation examples, and Arabic letters remain untouched in Arabic script. Letter names include the Arabic glyph in parentheses on mention to prevent ambiguity (e.g., `Ta (ط)`, `Ta (ت)`, `Ha (ح)`, `Ha (هـ)`).
2. **Inline SVG Diagrams (`visual_example`):** Descriptive Arabic labels inside inline SVGs were translated to German while keeping Arabic letters/words intact and reversing directional arrows (`←` → `→`) for left-to-right reading where appropriate.
3. **No Self-Translation of Quran/Hadith:** All Quranic verses and Hadith matn remain in Arabic, accompanied by `[[quran-meaning:SURAH:AYAH]]` or `[[quran-meaning:?]]` placeholders where meaning is referenced.
4. **Media & Schema Integrity:** All `id`, `module_id`, `correct_answer_index`, `type`, `file`, audio/image paths, and `manifest.de.json` structure remain byte-identical to the Arabic source.

---

## 3. Source Slips Logged (Translated Faithfully, Not Altered)

Consistent with the translation brief, minor anomalies present in the original Arabic files were preserved faithfully and documented here for editorial review:
- `06_Tafkheem_and_Tarqeeq/05_boss_level_tafkheem.json`: Contains source-side explanation nuances regarding Tafkheem/Tarqeeq edge cases; translated literally without altering `correct_answer_index`.
- `08_Waqf_Ibtida_and_Hamzat/02_hamzat_wasl_verbs.json`: Source question wording on starting with Hamzat al-Wasl in verbs translated faithfully with exact index alignment.
- `10_Maqtoo_Mawsool_and_Conclusion/05_boss_level_grand_finale.json`: Source spelling `استمحفظوا` in option 1 preserved verbatim as an Arabic example.

---

## 4. German Tajweed Glossary (Standardized Terms)

| Arabic Term | German Term | Notes |
| :--- | :--- | :--- |
| التجويد | Tadschwīd | Kept with standard German transliteration |
| مخارج الحروف | Artikulationsorte (Machāridsch) | |
| صفات الحروف | Buchstabeneigenschaften (Sifāt) | |
| الغنة | Ghunna (Nasalierung) | |
| النون الساكنة والتنوين | Sākin-Nūn und Tanwīn | |
| الميم الساكنة | Sākin-Mīm | |
| الإظهار | Izhār (deutliche Aussprache) | |
| الإدغام | Idghām (Verschmelzung / Assimilation) | |
| الإقلاب | Iqlāb (Umwandlung) | |
| الإخفاء | Ichfā' (Verbergung) | |
| المد | Madd (Dehnung) | |
| حركة | Haraka (Plural: Harakāt) | Timing unit |
| القلقلة | Qalqala (Nachhall / Abprall) | |
| التفخيم | Tafchīm (schwere/volle Aussprache) | |
| الترقيق | Tarqīq (leichte/feine Aussprache) | |
| الوقف والابتداء | Waqf (Anhalten) und Ibtidā' (Neubeginn) | |
| همزة الوصل / القطع | Hamzat al-Wasl / Hamzat al-Qat' | |
| السكت | Sakt (kurzes Innehalten ohne Atemholen) | |
| رواية حفص عن عاصم | Überlieferung Hafs 'an 'Āsim | |
