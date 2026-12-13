# Master English Translation Report — `HEQ-Werdk-Open`

**Branch:** `translation-en` (local only — **never pushed**, `main` untouched)  
**Total Translated Files:** **1,274 `.en.json`** + **20 `.en.md`** + **`scripts/check_en.py`** + **6 batch reports**  
**Original Arabic & Media Files Modified:** **0** (all original files on `main` remain byte-for-byte untouched)  
**Validation Status:** **PASS — 0 errors** across all 1,274 `.en.json` files

---

## 1. Local Commit Ledger (Branch `translation-en`)

| Batch | Scope | `.en.json` | `.en.md` | Commit Hash | Batch Report & Glossary |
|---|---|---:|---:|---|---|
| **Pilot** | `tajweed/01_Basics_and_Makharij/` + `scripts/check_en.py` | 5 | 0 | `d1a4c65` | `TRANSLATION_REPORT.en.md` (initial pilot) |
| **Batch 1** | `tajweed/` (Modules `02`–`10` + `manifest` + docs) | 46 | 2 | `ddffd16` | `TRANSLATION_REPORT_tajweed.en.md` |
| **Batch 2** | `fiqh/` (Taharah, Salah L1/L2, Sawm L1/L2, enrichment, `manifest`, guides) | 32 | 4 | `9f31498` | `TRANSLATION_REPORT_fiqh.en.md` |
| **Batch 3** | `AlSera_Alnabaoia/` (8 chapters, 29 `sira_asstes/`, `manifest`, docs) | 38 | 4 | `1cc481d` | `TRANSLATION_REPORT_seerah.en.md` |
| **Batch 4** | `seerah_map/` (8 major events, `manifest`, README) | 2 | 1 | `3f04317` | `TRANSLATION_REPORT_seerah_map.en.md` |
| **Batch 5** | `ALnawoi/` (Nawawi's 40 metadata + `matn_translation`, `complete`, `manifest`, docs) | 7 | 6 | `9a6970e` | `TRANSLATION_REPORT_alnawoi.en.md` |
| **Batch 6** | `quran_oasis/` (1,143 node titles across Juz 1–30, `manifest`, docs) | 1,144 | 3 | `10dd932` | `TRANSLATION_REPORT_quran_oasis.en.md` |
| **Total** | **All 6 target learning folders** | **1,274** | **20** | — | **All 6 batch reports** |

*(Untouched folders per Brief Section 3: `quran/`, `audio/`, `images/`, `icons/`, `fonts/`, `logo/`, `map_decorations/`, `wallper/`.)*

---

## 2. Final Repository-Wide Validation (`scripts/check_en.py`)

| Check | Result |
|---|---|
| 1. Valid JSON, UTF-8 without BOM, 2-space indent | **PASS (1,274 / 1,274)** |
| 2. Exact same keys in exact same order at every level (`matn_translation` allowed right after `matn` in `ALnawoi/`) | **PASS (1,274 / 1,274)** |
| 3. Exact same array lengths & value types | **PASS (1,274 / 1,274)** |
| 4. Non-translatable values (4.1: IDs, numbers, booleans, `type`, `question_type`, `timestamp`, `period`, `modernCountry`, URLs, `image_url`, `audio_url`, `audio_example`, `sources[].link`, `file` paths, array orders) | **PASS (1,274 / 1,274)** |
| 5. Quranic quotes, `quran_oasis` activities/options, and Nawawi 40 `matn` byte-for-byte identical | **PASS (1,274 / 1,274)** |
| 6. Fields with kept Arabic text (informational) | 2,142 fields (Quran ayahs, hadith matns, Arabic word/letter examples, `ﷺ`, book titles in brackets) |
| Unresolved markers across all JSON files | **18** (3 `[[quran-meaning:?]]` in `tajweed/` for non-verbatim phrases + 15 `[[hadith-translation:?]]` in `fiqh/` with classical references documented for HadeethEnc mapping) |
| **Total Errors** | **0** |

> **Environment note:** `scripts/check_en.py` is pure Python 3 stdlib (Python 3.7+, zero external dependencies). Because Python 3 was not installed on this Windows machine, the exact same 6 checks plus BOM/indentation/exclamation-mark checks were executed locally via Node.js (`v26.13.1`). Run `python scripts/check_en.py` directly on any Python 3 environment to re-verify.

---

## 3. Approved Style & Rules Summary

- **No Quran or Hadith matn translated:** Every quoted ayah and hadith matn stays byte-for-byte identical in Arabic, followed by `[[quran-meaning:SURAH:AYAH]]` or `[[hadith-translation:ID]]` (or `?` where noted in batch reports). In `ALnawoi/`, `"matn_translation": "[[hadith-translation:<hadithId>]]"` sits directly after `"matn"`.
- **Approved Pilot Conventions Applied Throughout:**
  1. Inline SVG `visual_example` `<text>` labels translated into English while preserving Arabic letter glyphs.
  2. Arabic letter glyphs placed in parentheses alongside transliterated Arabic letter names in tajweed (e.g., `ta' (ط)`, `ta' (ت)`, `ha' (ح)`, `ha' (هـ)`).
  3. All audio/image URLs and paths kept byte-identical.
- **Language & Terminology:** American English, `Allah` (never "God"), `Makkah` / `Madinah` / `Hijrah`, `(peace and blessings be upon him)` on first use in a file then `ﷺ`, `(may Allah be pleased with him/her/them)`, book citations in standard transliteration with Arabic title in brackets, and full per-batch glossaries documented in each batch report.
