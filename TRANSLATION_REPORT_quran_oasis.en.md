# English Translation Report — Batch 6 (`quran_oasis/` Titles, Manifest & Docs)

**Branch:** `translation-en` (local only — not pushed)  
**Scope:** Complete `quran_oasis/` folder — all **1,143** memorization node JSON files across all 30 Ajzaa (`juz_01/`–`juz_30/`, `title` ONLY per Section 4.4), `quran_oasis/manifest.en.json`, and 3 Markdown docs (`README.en.md`, `RECOMMENDED_ALGORITHMS.en.md`, `STRUCTURE_MAP.en.md`) = **1,147 new files**.  
**Rule 4.4 Compliance:** In all 1,143 node `.en.json` files, **ONLY `title` was translated**; every other key (`nodeId`, `surahId`, `ayahStart`, `ayahEnd`, `activities` including all Quranic `options`, and `tutorContext`) remains **byte-for-byte identical** to the Arabic source.

---

## 1. Files Done in This Batch (1,147 files)

- **Memorization Nodes (`quran_oasis/juz_01/` – `juz_30/`):** **1,143** `.en.json` files
  - **789** standard range titles (`سورة <NAME> - الآيات <FROM>-<TO>` → `Surat <Name> - Ayahs <FROM>-<TO>`)
  - **354** descriptive thematic titles (`juz_01/node_001_01.en.json` + all 353 nodes in `juz_25/`–`juz_30/`)
- **Manifest & Documentation (4 files):**
  - `quran_oasis/manifest.en.json`
  - `quran_oasis/README.en.md`
  - `quran_oasis/RECOMMENDED_ALGORITHMS.en.md`
  - `quran_oasis/STRUCTURE_MAP.en.md`

---

## 2. Validation Results (`scripts/check_en.py` / Node.js Equivalent)

| Check | Result |
|---|---|
| Cumulative `.en.json` files checked (entire repository) | **1,274 `.en.json` files** (1,144 in `quran_oasis/`) |
| 1. Valid JSON, UTF-8 without BOM, 2-space indent | **PASS (1,274/1,274)** |
| 2. Exact same keys in exact same order at every level | **PASS (1,274/1,274)** |
| 3. Same array lengths & value types | **PASS (1,274/1,274)** |
| 4. All non-title fields in all 1,143 `quran_oasis/juz_*/*.en.json` byte-identical | **PASS (1,143/1,143)** |
| 5. Unresolved markers in `quran_oasis/` | **0** |
| **Total Errors** | **0** |

---

## 3. Flagged Source Arabic Quirks (Noted for Review)

1. **`juz_29/node_072_03.json` (Surah name copy-paste slip in source):** Arabic title reads `"سورة نوح: أدب الجن في نسبة الخير لله..."` even though the file is Surah 72 (*Surat al-Jinn*, ayahs 10–13). Rendered accurately as `"Surat al-Jinn: The Etiquette of the Jinn in Attributing Good to Allah and the Believer's Security from Loss and Oppression"`.
2. **`juz_29/node_068_10.json`:** Arabic source reads `"الأمر بالصبر كصاحب الحوت"` (compressed phrasing for Q 68:48 *"Be patient... and do not be like the Companion of the Whale"*). Rendered accurately to the Quranic sense as `"Surat al-Qalam: The Command to Be Patient, the Lesson of the Companion of the Whale, the Glances of the Schemers, and a Reminder to the Worlds"`.
3. **`juz_26/node_048_01.json`:** Arabic source reads `"بشارة الفتح المبكر"` ("Early Victory") rather than `"الفتح المبين"`; translated faithfully as `"Early Victory"`.
4. **`juz_29/node_067_05.json`:** Arabic source reads `"مثل الأعمى والسميع"` ("Parable of the Blind and the Hearing"); translated faithfully.
5. **`juz_30/node_096_01.json`:** Arabic source reads `"القراءة والعلم بالبداءة"` ("reading and knowledge from the outset", cf. `بالقلم` in `STRUCTURE_MAP.md`); translated faithfully as `"Reading and Knowledge from the Outset"`.
6. **`quran_oasis/manifest.json` (`notes` vs. `total_nodes`):** `total_nodes` is `1143` while `notes` mentions `1,135` interactive nodes (and `STRUCTURE_MAP.md` ends at `1,135` / `13,116`); kept numbers faithful to each source file without altering them.

---

## 4. `quran_oasis` Terminology & Conventions

- **Title format:** `Surat <StandardTransliteration>: <Thematic Description>` (matching Brief Section 4.4 example `"Surat al-Fatiha: the Mother of the Book and the Seven Oft-Repeated"`) and `Surat <StandardTransliteration> - Ayahs <Start>-<End>` for numeric-range nodes.
- **Section titles (`juz_30`):** `Surat <Name> - Section <N> (<Description>)`.
- **Special nodes:** `juz_30/node_078_09_voice.en.json` → `"Recitation Challenge (Full Surat an-Naba' Test)"`; `juz_30/node_097_01.en.json` → `"Complete Surat al-Qadr (...)"`.
- **Honorifics:** `ﷺ` for Prophet Muhammad (`صلى الله عليه وسلم` / `ﷺ`); `(peace be upon him)` for other prophets (`عليه السلام`).
