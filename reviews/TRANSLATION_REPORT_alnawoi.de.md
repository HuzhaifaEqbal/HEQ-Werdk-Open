# German Translation Report — Batch 5 (`ALnawoi/`)

- **Target Language:** German (`de`)
- **Branch:** `translation-de` (local-only; `main` and remote untouched)
- **Scope:** Full `ALnawoi/` curriculum (40 Nawawi Hadiths across `nawawi_40_batch_01..04.de.json`, assembled `nawawi_40_complete.de.json`, `seerah_major_events_batch_01.de.json`, `manifest.de.json`, and 6 `.de.md` docs)
- **Files Created:** 13 (`7` `.de.json` + `6` `.de.md`)
- **Modified Original Files:** `0` (verified via `git diff --name-only`)
- **Validation (`scripts/check_de.py` / `run_check_de.js`):** **0 errors**

---

## 1. File Inventory

| File | Type | Status |
| :--- | :--- | :--- |
| `ALnawoi/nawawi_40_batch_01.de.json` (Hadiths 1–10) | JSON | Validated (0 errors) |
| `ALnawoi/nawawi_40_batch_02.de.json` (Hadiths 11–20) | JSON | Validated (0 errors) |
| `ALnawoi/nawawi_40_batch_03.de.json` (Hadiths 21–30) | JSON | Validated (0 errors) |
| `ALnawoi/nawawi_40_batch_04.de.json` (Hadiths 31–40) | JSON | Validated (0 errors) |
| `ALnawoi/nawawi_40_complete.de.json` (All 40 Hadiths) | JSON | Assembled & Validated (0 errors) |
| `ALnawoi/seerah_major_events_batch_01.de.json` | JSON | Synced from `seerah_map/` (0 errors) |
| `ALnawoi/manifest.de.json` | JSON | Validated (0 errors) |
| `ALnawoi/README.de.md`, `nawawi_40_developer_guide.de.md`, `nawawi_40_batch_01..04.de.md` | Markdown (6) | Complete |

---

## 2. Hadith Matn Preservation Rule

- Every `"matn"` field across all 40 Hadiths is preserved **byte-for-byte in Arabic**, with `"matn_translation": "[[hadith-translation:<hadithId>]]"` inserted immediately after `"matn"` for hydration from an authenticated German Hadith translation.
- All `hadithId`, `number`, `step`, `narratorId`, and `deathYearHijri` values remain untouched.

---

## 3. German Hadith Sciences Glossary

| Arabic Term | German Term |
| :--- | :--- |
| الأربعون النووية | Die Vierzig Hadithe von Imam an-Nawawī |
| المتن | Matn (Hadith-Wortlaut) |
| الإسناد / السند | Isnād (Überlieferungskette) |
| التخريج | Tachrīdsch (Quellennachweis) |
| صحيح / حسن | Sahīh (authentisch) / Hasan (gut) |
| متفق عليه | Übereinstimmend überliefert (al-Buchārī und Muslim) |
| الراوي / الصحابي | Überlieferer / Gefährte (Sahābī) |
