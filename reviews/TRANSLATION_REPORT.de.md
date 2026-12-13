# Master German Translation Report (`HEQ-Werdk-Open-de`)

- **Repository (local sibling):** `C:\Users\amirm\Downloads\HEQ-Werdk-Open-de`
- **Branch:** `translation-de` (local-only; never pushed, `main` and remote untouched)
- **Target Language:** German (`de`, clear Standard German)
- **Total Translated Data Files:** **1,274** `.de.json` + **20** `.de.md`
- **Validation Script:** `scripts/check_de.py` (pure Python 3 stdlib; verified locally via `run_check_de.js`)
- **Final Validation Summary:**
  - Files checked: **1,274**
  - Errors: **0**
  - Modified/deleted original Arabic or media files: **0** (`git diff --diff-filter=MD --name-only main..HEAD` is empty)
  - Unresolved `[[quran-meaning:...]]` / `[[hadith-translation:...]]` markers: **57** (ready for hydration from authenticated German Quran/Hadith sources)

---

## 1. Local Commit Ledger (`translation-de`)

| Batch | Scope | `.de.json` | `.de.md` | Batch Report | Local Commit |
| :---: | :--- | :---: | :---: | :--- | :---: |
| **1** | `tajweed/` (Modules 01–10 + manifest + docs) + `scripts/check_de.py` | 51 | 2 | `TRANSLATION_REPORT_tajweed.de.md` | `a03c530` |
| **2** | `fiqh/` (Taharah, Salah L1–2, Sawm L1–2 + manifest + 4 guides) | 32 | 4 | `TRANSLATION_REPORT_fiqh.de.md` | `7d2df48` |
| **3** | `AlSera_Alnabaoia/` (8 chapters + 29 `sira_asstes/` + manifest + 4 docs) | 38 | 4 | `TRANSLATION_REPORT_seerah.de.md` | `294302b` |
| **4** | `seerah_map/` (major events + manifest + README) | 2 | 1 | `TRANSLATION_REPORT_seerah_map.de.md` | `61a865c` |
| **5** | `ALnawoi/` (40 Nawawi Hadiths batches 01–04 + complete + map + manifest + 6 docs) | 7 | 6 | `TRANSLATION_REPORT_alnawoi.de.md` | `1746a3f` |
| **6** | `quran_oasis/` (1,143 nodes across `juz_01`–`juz_30` + manifest + 3 docs) | 1,144 | 3 | `TRANSLATION_REPORT_quran_oasis.de.md` | `e149259` |
| **Total** | **All 6 learning data folders** | **1,274** | **20** | **6 batch reports + master report** | **6 commits (+ master)** |

---

## 2. Core Integrity Guarantees

1. **Zero Modifications to Original Files:** Every Arabic `.json`, `.md`, `quran/`, `audio/`, `images/`, `icons/`, `fonts/`, `logo/`, `map_decorations/`, and `wallper/` file remains 100% untouched.
2. **Sacred Text Protection:** No Quranic verse or Hadith `matn` was self-translated. All 40 Nawawi Hadiths preserve `"matn"` byte-for-byte in Arabic with `"matn_translation": "[[hadith-translation:<hadithId>]]"` immediately following.
3. **Schema & Media Fidelity:** All JSON keys, types, indices (`correct_answer_index`), IDs (including edge-case IDs `10_al isra_walmiraj` and `02_tadبير_alrihla`), Quranic fill-in-the-blank Arabic answer words, coordinates, audio/image paths, and URLs match the Arabic source byte-for-byte.
4. **Standardized German Style:** Always **"Allah"** (never "Gott"), **Mekka**, **Medina**, **Hidschra**, `(Allahs Segen und Frieden auf ihm)` on first use per file then `ﷺ`, `(möge Allah mit ihm/ihr/ihnen zufrieden sein)`, translated inline SVG `<text>` labels with Arabic glyphs preserved, and UTF-8 without BOM with 2-space JSON indentation.
