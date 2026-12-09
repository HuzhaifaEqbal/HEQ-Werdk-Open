# English Translation Report — Pilot Batch (`tajweed/01_Basics_and_Makharij/`)

**Branch:** `translation-en` (local only — not pushed)  
**Scope:** Pilot batch (`tajweed/01_Basics_and_Makharij/`, 5 lessons) + `scripts/check_en.py`  
**Status:** Ready for review by owner and Claude. Work paused pending approval before continuing to the rest of `tajweed/`.

---

## 1. Files Done in This Batch

1. `tajweed/01_Basics_and_Makharij/01_intro_and_importance.en.json`
2. `tajweed/01_Basics_and_Makharij/02_makharij_jawf_halq.en.json`
3. `tajweed/01_Basics_and_Makharij/03_makharij_lisan.en.json`
4. `tajweed/01_Basics_and_Makharij/04_makharij_shafatain_khayshum.en.json`
5. `tajweed/01_Basics_and_Makharij/05_boss_level_makharij.en.json`
6. `scripts/check_en.py` (validation script)

All original Arabic files remain byte-for-byte untouched (verified via `git status`).

---

## 2. Validation Results (`scripts/check_en.py`)

> **Environment note:** `scripts/check_en.py` is implemented in pure Python 3 standard library (compatible with Python 3.7+, zero external dependencies). Because Python 3 is not currently installed on this Windows machine (only the Microsoft Store alias stub is present), the exact same 6 checks—plus UTF-8 without BOM, 2-space indentation, and exclamation-mark parity checks—were executed locally via Node.js (`v26.13.1`). Run `python scripts/check_en.py` in any Python 3 environment to verify directly.

| Check | Result |
|---|---|
| 1. Valid JSON & UTF-8 without BOM (2-space indent) | PASS (5/5 files) |
| 2. Exact same keys in exact same order at every level | PASS (5/5 files) |
| 3. Same array lengths and value types at every level | PASS (5/5 files) |
| 4. Non-translatable values (4.1: `id`, `type`, `question_type`, `correct_answer_index`, `audio_example` URLs, `options` order) | PASS (5/5 files) |
| 5. All quoted Quranic ayahs byte-identical to Arabic source | PASS (16/16 quotes verified) |
| 6. Remaining Arabic text in English fields (informational) | 112 fields reported — all intentional (Quranic ayahs, Arabic word examples, letter glyphs, `ﷺ`, isti'adhah/basmalah formulas) |
| Unresolved `[[quran-meaning:?]]` markers | 0 |
| **Total Errors** | **0** |

### Quranic Meaning Markers Inserted (16 total, 0 unresolved)

| File | Key | Marker |
|---|---|---|
| `01_intro_and_importance.en.json` | `$.steps[4].example` | `[[quran-meaning:19:48]]` |
| `01_intro_and_importance.en.json` | `$.steps[6].example` | `[[quran-meaning:1:5]]` |
| `01_intro_and_importance.en.json` | `$.steps[8].example` | `[[quran-meaning:2:121]]` |
| `02_makharij_jawf_halq.en.json` | `$.steps[0].example` | `[[quran-meaning:16:98]]` |
| `02_makharij_jawf_halq.en.json` | `$.steps[2].example` | `[[quran-meaning:11:49]]` |
| `02_makharij_jawf_halq.en.json` | `$.steps[4].example` | `[[quran-meaning:96:1]]` |
| `02_makharij_jawf_halq.en.json` | `$.steps[6].example` | `[[quran-meaning:112:1]]` |
| `03_makharij_lisan.en.json` | `$.steps[2].example` | `[[quran-meaning:112:1]]` |
| `03_makharij_lisan.en.json` | `$.steps[4].example` | `[[quran-meaning:91:1]]` |
| `03_makharij_lisan.en.json` | `$.steps[6].example` | `[[quran-meaning:1:7]]` |
| `03_makharij_lisan.en.json` | `$.steps[8].example` | `[[quran-meaning:95:1]]` |
| `04_makharij_shafatain_khayshum.en.json` | `$.steps[2].example` | `[[quran-meaning:89:1]]` |
| `04_makharij_shafatain_khayshum.en.json` | `$.steps[4].example` | `[[quran-meaning:78:1]]` |
| `04_makharij_shafatain_khayshum.en.json` | `$.steps[6].example` | `[[quran-meaning:110:1]]` |
| `04_makharij_shafatain_khayshum.en.json` | `$.steps[8].example` | `[[quran-meaning:73:4]]` |
| `05_boss_level_makharij.en.json` | `$[0].options[1]` | `[[quran-meaning:1:7]]` |

*(16 ayah quotes in total across the 5 files, all resolved and matched against the corresponding `audio_example` surah/ayah paths where present.)*

---

## 3. Unresolved `[[quran-meaning:?]]` Markers

None. All 16 Quranic quotes were unambiguously identified.

---

## 4. Places Requiring Review / Uncertainties

### A. Source Arabic Ambiguities or Factual Slips (Translated Literally per Rule 4)

1. **File:** `tajweed/01_Basics_and_Makharij/04_makharij_shafatain_khayshum.en.json`  
   **Key:** `$.steps[8].example`  
   **Arabic:** `... لا يستطيع نطق النون في (القرآن) والميم في (ترتيلا) بشكل صحيح.`  
   **English:** `... cannot pronounce the nun (ن) in (القرآن) and the meem (م) in (ترتيلا) properly.`  
   **Why flagged:** The word `ترتيلا` does not contain the letter meem (`م`). Per Rule 4, translated literally without altering or "improving" the source text.

2. **File:** `tajweed/01_Basics_and_Makharij/02_makharij_jawf_halq.en.json` (`$.steps[6].example`) and `tajweed/01_Basics_and_Makharij/03_makharij_lisan.en.json` (`$.steps[2].example`)  
   **Arabic:** `... وستشعر أن القاف أعمق في الحلق من الكاف ...`  
   **English:** `... and you will feel that qaf (ق) is deeper in the throat than kaf (ك) ...`  
   **Why flagged:** Anatomically, both qaf and kaf are tongue letters (`أقصى اللسان`), not throat letters (`الحلق`); the Arabic says `أعمق في الحلق` (meaning deeper back toward the throat). Translated literally per Rule 4.

3. **File:** `tajweed/01_Basics_and_Makharij/02_makharij_jawf_halq.en.json`  
   **Key:** `$.steps[2].example`  
   **Arabic:** `في كلمة (نُوحِيهَا): الواو حرف مد من الجوف، والياء حرف مد من الجوف.`  
   **English:** `In the word (نُوحِيهَا): the waw (و) is a madd letter from al-jawf, and the ya' (ي) is a madd letter from al-jawf.`  
   **Why flagged:** `نُوحِيهَا` is classically cited because it contains all three madd letters (waw, ya', and alif), though the Arabic source only mentions waw and ya'. Translated strictly without adding alif.

4. **File:** `tajweed/01_Basics_and_Makharij/02_makharij_jawf_halq.en.json`  
   **Keys:** `$.steps[6].content`, `$.steps[7].options[1]`, `$.steps[7].explanation`  
   **Arabic:** `ندخل عليه همزة وصل متحركة (مثل: أَبْ، أَقْ)`  
   **English:** `place a vowelled hamzat al-wasl (connecting hamzah) before it (such as: أَبْ، أَقْ)`  
   **Why flagged:** The Arabic says `همزة وصل متحركة` while the examples `(أَبْ، أَقْ)` are written with hamzat al-qat'. Kept literal (`vowelled hamzat al-wasl`).

### B. Pilot Style Decisions for Confirmation

5. **Inline SVG `visual_example` fields**  
   **Files & Keys:**
   - `02_makharij_jawf_halq.en.json`: `$.steps[2].visual_example`, `$.steps[4].visual_example`
   - `03_makharij_lisan.en.json`: `$.steps[0].visual_example`, `$.steps[6].visual_example`
   - `04_makharij_shafatain_khayshum.en.json`: `$.steps[0].visual_example`, `$.steps[2].visual_example`  
   **What we did:** Translated the human-readable Arabic `<text>` labels inside the SVGs into English while preserving all Arabic letter symbols verbatim. In `02_makharij_jawf_halq.en.json` `$.steps[4].visual_example`, widened the three `<rect>` containers (`x="25" width="150"` instead of `x="45" width="110"`) and used `font-size="11"` so English labels fit comfortably inside the boxes; in `03_makharij_lisan.en.json` `$.steps[6].visual_example`, changed the RTL arrow `←` to LTR `→`.  
   **Please confirm:** Should we continue translating SVG `<text>` labels in later batches, or leave `visual_example` untouched?

6. **Arabic letter glyphs in parentheses alongside English letter names**  
   **Example:** `ta' (ط)` vs `ta' (ت)`, `ha' (ح)` vs `ha' (هـ)`, `qaf (ق)`, `dad (ض)`.  
   **Why:** Avoids confusion between Arabic letters that share similar Latin transliterations and aids tajweed learners.  
   **Please confirm:** Keep this convention across the rest of `tajweed/`?

7. **Isti'adhah and Basmalah formulas**  
   **Files & Keys:** `02_makharij_jawf_halq.en.json` (`$.steps[0].content`, `$.steps[1].explanation`), `05_boss_level_makharij.en.json` (`$[1].explanation`)  
   **What we did:** Kept `(أعوذ بالله من الشيطان الرجيم)` and `(بسم الله الرحمن الرحيم)` in Arabic rather than writing our own English translations of these formulas.

---

## 5. Glossary of Term Choices (for Consistency in Later Batches)

| Arabic | English Rendering (first use in file) | Subsequent Use |
|---|---|---|
| التجويد | tajweed | tajweed |
| مخرج / مخارج | makhraj (articulation point) / makharij (articulation points) | makhraj / articulation point(s) |
| مخرج عام / مخارج عامة | general articulation point(s) / general makharij | general articulation point(s) |
| مخرج خاص / مخارج خاصة | specific articulation point(s) | specific articulation point(s) |
| مخرج مقدر | estimated articulation point | estimated articulation point |
| مخرج محقق | defined letter / defined articulation point | defined articulation point |
| الصفات اللازمة | permanent characteristics | permanent characteristics |
| الصفات العارضة | temporary characteristics | temporary characteristics |
| الجهر | jahr (voicedness) | jahr |
| الشدة | shiddah (strength) | shiddah |
| التفخيم | tafkheem (heaviness) | tafkheem |
| الترقيق | tarqeeq (lightness) | tarqeeq |
| الغنة | ghunnah (nasalization) | ghunnah |
| المد / حروف المد | madd (prolongation) / madd letters | madd / madd letters |
| المد الطبيعي | natural madd (madd tabi'i) | natural madd |
| المد المتصل | connected madd (madd muttasil) | connected madd |
| الإدغام | idgham (merging) | idgham |
| الإخفاء | ikhfa' (concealment) | ikhfa' |
| الإظهار الحلقي | izhar halqi (clear pronunciation at the throat) | izhar halqi |
| التنوين | tanween (nunation) | tanween |
| النون الساكنة | nun sakinah (unvowelled nun) | nun sakinah |
| مشدد / مشددة | doubled (mushaddad) | doubled |
| ساكن | unvowelled (sakin) | unvowelled |
| حركة / حركتان | harakah (vowel count) / two harakat (vowel counts) | harakah / harakat |
| اللحن الجلي | lahn jali (clear mistake) | lahn jali / clear mistake |
| اللحن الخفي | lahn khafi (hidden mistake) | lahn khafi / hidden mistake |
| فرض كفاية | fard kifayah (communal obligation) | fard kifayah |
| فرض عين | fard 'ayn (individual obligation) | fard 'ayn |
| سنة مؤكدة | emphasized sunnah (sunnah mu'akkadah) | emphasized sunnah |
| مستحب | mustahabb (recommended) | mustahabb |
| التلقي والمشافهة | direct oral transmission (talaqqi and mushafahah) | direct oral transmission (talaqqi and mushafahah) |
| السند المتواتر | unbroken mass-transmitted chain (sanad mutawatir) | unbroken mass-transmitted chain |
| علم توقيفي | revealed, transmitted science (tawqifi) | revealed, transmitted science |
| الاستعاذة | isti'adhah (seeking refuge) | isti'adhah |
| البسملة | basmalah | basmalah |
| الجوف | al-jawf (the empty cavity) | al-jawf |
| الحلق | the throat (al-halq) | the throat |
| أقصى / وسط / أدنى الحلق | deepest / middle / closest part of the throat | deepest / middle / closest part of the throat |
| اللسان | the tongue (al-lisan) | the tongue |
| أقصى / وسط / حافة / طرف اللسان | deepest part / middle / edge / tip of the tongue | deepest part / middle / edge / tip of the tongue |
| الشفتان | the two lips (al-shafatan) | the two lips |
| الخيشوم | al-khayshum (the nasal cavity) | al-khayshum |
| الحنك اللحمي (الرخو) | the soft (fleshy) palate | the soft palate |
| الحنك العظمي (الصلب) | the hard (bony) palate | the hard palate |
| الثنايا العليا / السفلى | the upper / lower front incisors | the upper / lower front incisors |
| الأضراس العليا | the upper molars | the upper molars |
| الحروف الشجرية | shajariyyah letters | shajariyyah letters |
| الحروف النطعية | nit'iyyah letters | nit'iyyah letters |
| الحروف اللثوية | lithawiyyah (interdental) letters | lithawiyyah letters |
| الحروف الأسلية | asaliyyah letters | asaliyyah letters |
| الحروف الذلقية | dhalaqiyyah letters | dhalaqiyyah letters |
| حروف الصفير | safir (whistling) letters | safir letters |
| قوله تعالى | Allah the Exalted says: | Allah the Exalted says: |
| النبي صلى الله عليه وسلم / ﷺ | the Prophet (peace and blessings be upon him) [first use in lesson] | the Prophet ﷺ |
