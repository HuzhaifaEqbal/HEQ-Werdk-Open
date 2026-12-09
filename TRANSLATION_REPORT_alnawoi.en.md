# English Translation Report — Batch 5 (`ALnawoi/` Nawawi's 40 Metadata, Manifest & Docs)

**Branch:** `translation-en` (local only — not pushed)  
**Scope:** Complete `ALnawoi/` folder — 7 `.en.json` files (`nawawi_40_batch_01..04.en.json`, `nawawi_40_complete.en.json`, `seerah_major_events_batch_01.en.json`, `manifest.en.json`) + 6 `.en.md` files (`README.en.md`, `nawawi_40_developer_guide.en.md`, `nawawi_40_batch_01..04.en.md`) = **13 new files**.  
**Rule 4.3 Compliance:** Every `matn` in all 40 hadiths stays **byte-for-byte identical in Arabic**, with `"matn_translation": "[[hadith-translation:<hadithId>]]"` added immediately after `matn` in the English JSON files only. All metadata (`title`, `primarySahabi`, `takhrij`, `authenticity`, `isnadChain` fields, `coreFiqhTopics`, `briefMeaning`, `pedagogicalPoints`) translated/transliterated faithfully.

---

## 1. Files Done in This Batch (13 files)

- **Hadith Batches & Complete Dataset (5 JSONs):**
  - `ALnawoi/nawawi_40_batch_01.en.json` (Hadiths 1–10)
  - `ALnawoi/nawawi_40_batch_02.en.json` (Hadiths 11–20)
  - `ALnawoi/nawawi_40_batch_03.en.json` (Hadiths 21–30)
  - `ALnawoi/nawawi_40_batch_04.en.json` (Hadiths 31–40)
  - `ALnawoi/nawawi_40_complete.en.json` (exact concatenation of batches 01–04, all 40 hadiths)
- **Additional Data & Manifest (2 JSONs):**
  - `ALnawoi/seerah_major_events_batch_01.en.json` (identical copy of `seerah_map/seerah_major_events_batch_01.en.json`, matching identical Arabic sources)
  - `ALnawoi/manifest.en.json`
- **Documentation & Batch Guides (6 MDs):**
  - `ALnawoi/README.en.md`
  - `ALnawoi/nawawi_40_developer_guide.en.md`
  - `ALnawoi/nawawi_40_batch_01.en.md` through `nawawi_40_batch_04.en.md`

---

## 2. Validation Results (`scripts/check_en.py` / Node.js Equivalent)

| Check | Result |
|---|---|
| Cumulative `.en.json` files checked (Batches 1–5 + Pilot) | **130 `.en.json` files** (7 in `ALnawoi/`) |
| 1. Valid JSON, UTF-8 without BOM, 2-space indent | **PASS (130/130)** |
| 2. Exact key order (with `matn_translation` right after `matn`) | **PASS (130/130)** |
| 3. Same array lengths & value types | **PASS (130/130)** |
| 4. Non-translatable values (`hadithId`, `number`, `step`, `narratorId`, `deathYearHijri`, `file`, URLs) | **PASS (130/130)** |
| 5. Every Arabic `matn` byte-for-byte identical | **PASS (40/40 hadiths × 2)** |
| 6. Unresolved markers in `ALnawoi/` | **0** (all 40 `[[hadith-translation:nawawi_40_XX]]` resolved) |
| **Total Errors** | **0** |

---

## 3. Unresolved Markers in `ALnawoi/`

**None (0).** All 40 hadiths carry resolved `[[hadith-translation:nawawi_40_01]]` through `[[hadith-translation:nawawi_40_40]]` placeholders.

---

## 4. Flagged Source Arabic Ambiguities / Slips (Translated Faithfully per Rule 4)

1. **`nawawi_40_11` (`takhrij` & `isnadChain`):** Source lists al-Tirmidhi 2518's chain as `Qutaybah -> Malik -> Nafi' -> Ibn Umar -> al-Hasan ibn Ali`, whereas al-Tirmidhi 2518 actually narrates via `Abu Musa -> Wahb ibn Jarir -> Shu'bah -> Burayd ibn Abi Maryam -> Abu al-Hawra' al-Sa'di -> al-Hasan ibn Ali`.
2. **`nawawi_40_14` (`isnadChain`):** Missing intermediaries relative to Bukhari 6878 / Muslim 1676; generation labels assign Mansur (d. 132 H) to `Atba' al-Tabi'in` and Ibrahim al-Nakha'i (d. 96 H) to `Sighar al-Tabi'in`.
3. **`nawawi_40_17` (`isnadChain[5].city`):** Lists `Homs` (`حمص`) for Shaddad ibn Aws (historically associated with Bayt al-Maqdis).
4. **`nawawi_40_18` (`primarySahabi` vs. `isnadChain`):** `primarySahabi` is Mu'adh ibn Jabal while `isnadChain` is Abu Dharr al-Ghifari (noted in `takhrij`).
5. **`nawawi_40_27` (`matn` vs. `primarySahabi`/`isnadChain`):** `matn` is al-Nawwas ibn Sam'an's wording while `primarySahabi`/`isnadChain` belong to Wabisah ibn Ma'bad (noted in `takhrij`).
6. **`nawawi_40_29` & `nawawi_40_36` (`takhrij`):** Notes say the text is abridged / full text includes items that are actually already present in `matn`.
7. **`nawawi_40_33` (`isnadChain[6..7].generation`):** Ja'far al-Sadiq (d. 148 H) is labeled `Senior Followers` while his father Muhammad al-Baqir (d. 114 H) is labeled `Junior Followers`; several 3rd/4th-century narrators are labeled `Atba' al-Tabi'in`.
8. **`ALnawoi/README.md`:** Arabic overview mentions "vocabulary of difficult words" (`ومفردات الكلمات الصعبة`) not present in the actual JSON schema, and uses an older example snippet (`"order": 1`) than the actual dataset (`"step": 1`). Preserved faithfully in `README.en.md`.

---

## 5. Hadith & Isnad Glossary

| Category | Arabic | English |
|---|---|---|
| **Roles** | راوٍ / صحابي | Narrator / Companion (Sahabi) |
| **Generations** | الصحابة / كبار التابعين / أوساط التابعين / صغار التابعين / أتباع التابعين / أتباع الأتباع | Companions (Sahabah) / Senior / Middle / Junior Followers (Tabi'in) / Successors of the Followers (Atba' al-Tabi'in) / Successors of the Successors (Atba' al-Atba') |
| **Authenticity** | صحيح متفق عليه / صحيح / حسن / حسن صحيح / حسن بمجموع طرقه | Sahih, agreed upon by al-Bukhari and Muslim / Sahih / Hasan / Hasan Sahih / Hasan based on the totality of its chains |
| **Grades** | ثقة / ثقة ثبت / ثقة حافظ / ثقة حجة / ثقة متقن / صدوق / مقبول / مدلس / مخضرم | Trustworthy (Thiqah) / Firm (Thabt) / Master Memorizer (Hafiz) / Authoritative Proof (Hujjah) / Precise (Mutqin) / Truthful (Saduq) / Acceptable (Maqbul) / Mudallis (tadlis) / Mukhadram |
| **Cities** | مكة / المدينة المنورة / الكوفة / البصرة / بغداد / دمشق / حمص / الشام / بيت المقدس / مصر / الطائف / مرو / نيسابور / صنعاء / واسط / بيروت / الري / الربذة / اليمامة / بغلان | Makkah / Madinah / Kufa / Basra / Baghdad / Damascus / Homs / Al-Sham / Bayt al-Maqdis (Jerusalem) / Egypt / Ta'if / Merv / Nishapur / Sana'a / Wasit / Beirut / Rayy / Al-Rabadhah / Al-Yamamah / Baghlan |
