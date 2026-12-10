# German Translation Report — Batch 3 (`AlSera_Alnabaoia/`)

- **Target Language:** German (`de`)
- **Branch:** `translation-de` (local-only; `main` and remote untouched)
- **Scope:** Full `AlSera_Alnabaoia/` curriculum (8 main chapters, 29 `sira_asstes/` files, `manifest.de.json`, and 4 `.de.md` docs)
- **Files Created:** 42 (`38` `.de.json` + `4` `.de.md`)
- **Modified Original Files:** `0` (verified via `git diff --name-only`)
- **Validation (`scripts/check_de.py` / `run_check_de.js`):**
  - Cumulative files checked: **121** (`51` tajweed + `32` fiqh + `38` seerah)
  - Errors: **0**

---

## 1. File Inventory

| Component | Directory | JSON Files | Docs | Status |
| :--- | :--- | :---: | :---: | :--- |
| Main Chapters (`01`–`08`) | `AlSera_Alnabaoia/` | 8 | — | Validated (0 errors) |
| Audio/Chapter Assets | `AlSera_Alnabaoia/sira_asstes/` | 29 | — | Validated (0 errors) |
| Root & Docs | `AlSera_Alnabaoia/` + `Alle_md_File/` | 1 (`manifest.de.json`) | 4 (`README.de.md`, `promt_for_data.de.md`, `README_data.de.md`, `seerah_path_plan.de.md`) | Validated (0 errors) |

---

## 2. Protected Edge Cases Preserved

- `AlSera_Alnabaoia/02_alwahy_waldawa_fi_makka.de.json`: `"lesson_id": "10_al isra_walmiraj"` (with space) preserved byte-identically.
- `AlSera_Alnabaoia/04_alhijra_wbina_almadina.de.json`: `"lesson_id": "02_tadبير_alrihla"` (mixed Latin/Arabic) preserved byte-identically.
- All Quranic fill-in-the-blank verses and answer words (`خلق`, `يفتنون`, `تحزنوا`, `الباطل`, `أفواجًا`, `التقوى`, `نعمتي`, `الرسل`) kept verbatim in Arabic with `[[quran-meaning:SURAH:AYAH]]` markers.

---

## 3. Source Slips Logged (Original Files Untouched)

1. `01_makka_w_wlada_alrasul.json`: Several `sources` entries citing *Ar-Rahīq al-Machtūm* link to Ibn Hishām's Sīra URL (`islamweb.net/ar/library/content/58/0/`); URLs preserved byte-identically.
2. `04_alhijra_wbina_almadina.json`: Step 3 of lesson 8 contains `"بعد أن ____ عليهم"` with answer `"ظلموا"`; rendered naturally in German.
3. `08_akhir_hayat_alrasul_wathar_alrisala.json`: Lesson 1 step 4 has `"تروي أنس"` instead of `"يروي أنس"`.
4. `sira_asstes/seerah_chapters_1791723244578.json` (ch. 2): Title says `دفاعاً عن الوليد بن المغيرة` (instead of `في شأن / ردّاً على`); translated accurately in context.
5. `sira_asstes/sira_chapter_1791724586825.json` (ch. 3): Attributes command of the Muslim army to Mālik ibn ʿAuf (commander of Hawāzin); translated faithfully to source.
6. `sira_asstes/sira_chapter_1791724718441.json` (ch. 0): Dates the Prophet's intention for Hajj to 9 AH (while ch. 3 states 10 AH); translated faithfully to source.

---

## 4. German Seerah Glossary (Standardized Terms)

| Arabic Term | German Term |
| :--- | :--- |
| السيرة النبوية | Sīra (Prophetenbiografie) |
| مكة / المدينة / الهجرة | Mekka / Medina / Hidschra |
| قريش / الكعبة | Quraisch / Kaaba |
| المهاجرون / الأنصار | Muhādschirūn (Auswanderer) / Ansār (Helfer) |
| الوحي / غار حراء | Offenbarung (Wahy) / Höhle Hirā' |
| الإسراء والمعراج | Nachtreise (Isrā') und Himmelfahrt (Mi'rādsch) |
| غزوة بدر / أحد / الخندق | Schlacht von Badr / Uhud / Grabenkrieg (Chandaq) |
| صلح الحديبية / فتح مكة | Vertrag von Hudaibiya / Eroberung Mekkas |
| حجة الوداع | Abschiedspilgerfahrt |
| صلى الله عليه وسلم | `(Allahs Segen und Frieden auf ihm)` (first use), then `ﷺ` |
| رضي الله عنه / عنها / عنهم | `(möge Allah mit ihm/ihr/ihnen zufrieden sein)` |
