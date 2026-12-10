# German Translation Report — Batch 2 (`fiqh/`)

- **Target Language:** German (`de`)
- **Branch:** `translation-de` (local-only; `main` and remote untouched)
- **Scope:** Full `fiqh/` course (`01_Taharah/`, `02_Salah/level_1/`, `02_Salah/level_2/`, `04_Sawm/level_1/`, `04_Sawm/level_2/`, `manifest.de.json`, and 4 `.de.md` guides)
- **Files Created:** 36 (`32` `.de.json` + `4` `.de.md`)
- **Modified Original Files:** `0` (verified via `git diff --name-only`)
- **Validation (`scripts/check_de.py` / `run_check_de.js`):**
  - Cumulative files checked: **83** (`51` tajweed + `32` fiqh)
  - Errors: **0**

---

## 1. File Inventory

| Section | Directory | JSON Files | Docs | Status |
| :--- | :--- | :---: | :---: | :--- |
| Taharah | `fiqh/01_Taharah/` | 6 | — | Validated (0 errors) |
| Salah Level 1 | `fiqh/02_Salah/level_1/` | 6 | — | Validated (0 errors) |
| Salah Level 2 | `fiqh/02_Salah/level_2/` | 6 | — | Validated (0 errors) |
| Sawm Level 1 | `fiqh/04_Sawm/level_1/` | 6 | — | Validated (0 errors) |
| Sawm Level 2 | `fiqh/04_Sawm/level_2/` | 7 | — | Validated (0 errors) |
| Root | `fiqh/` | 1 (`manifest.de.json`) | 4 (`README.de.md`, `STRUCTURE_MAP.de.md`, `AGENT_HANDOFF_GUIDE.de.md`, `FIQH_MEDIA_INJECTION_GUIDE.de.md`) | Validated (0 errors) |

---

## 2. Source Slips Logged (Translated Faithfully, Not Altered)

All Shāfi'ī legal rulings were translated faithfully without adding, removing, or softening any ruling. The following source-side slips were preserved literally and documented for editorial review:

1. `fiqh/01_Taharah/02_wudu_fard_and_sunnah.json` (`$.steps[9].explanation`): States `والزيادة على الثلاث أو النقص عن الواحدة بغير عذر يُعدّ من مكروهات الوضوء` (falling short of one wash is invalidating in Shāfi'ī fiqh, not merely makrūh). Translated literally.
2. `fiqh/02_Salah/level_1/05_nullifiers_and_disliked_acts.json` (`$.steps[4].content`): Reads `وكشفها فوراً` ("uncovered it immediately") instead of `وسترها فوراً` ("covered it immediately"). Translated literally.
3. `fiqh/02_Salah/level_2/04_special_prayers_and_funerals.json` (`$.steps[3].question_text`): Reads `تختلف عن الصلوات الإبراهيمية` (likely a slip for `الصلوات الاعتيادية`). Translated literally.
4. `fiqh/02_Salah/level_2/03_friday_prayer.json` (`$.steps[5].pairs[1].match`): Calls sitting between the two Khutbas `ركن وشرط فصل واجب`. Translated faithfully.
5. `fiqh/04_Sawm/level_1/02_moon_sighting_and_laylat_al_qadr.json` (`$.steps[2].content` & `$.steps[4].content`): Contains `إن صامه القاضي` (likely `قضاءً`) and `الأسحار والليالي الفردية` (likely `الأواخر`). Translated literally.
6. `fiqh/04_Sawm/level_2/05_fasting_vows_and_continuity_rules.json` (step 5) & `06_boss_level_sawm_l2.json` (q6): States that vowing to fast on Eid requires fasting a substitute day (Hanafi position; not the relied-upon Shāfi'ī position). Translated faithfully.
7. `fiqh/04_Sawm/level_2/03_fasting_voluntary_and_prohibited_days.json` (step 3): Says "two further days are appended", then lists Day of Doubt and the entire second half of Sha'bān. Translated literally.
8. `fiqh/STRUCTURE_MAP.md`: Lists `fasting_enrichment_misconceptions.json` as 21 cards (file contains 19 cards). Translated literally as 21.

---

## 3. German Fiqh Glossary (Standardized Terms)

| Arabic Term | German Term |
| :--- | :--- |
| الطهارة | Tahāra (rituelle Reinheit) |
| الوضوء | Wudū' (kleine rituelle Waschung) |
| الغسل | Ghusl (Ganzkörperwaschung) |
| التيمم | Tayammum (trockene Reinigung) |
| النجاسة | Nadschāsa (rituelle Unreinheit) |
| الفرض / الركن | Fard / Rukn (Pflicht / Säule) |
| الشرط | Schart (Bedingung) |
| السنة (أبعاض / هيئات) | Sunna (Ab'ād / Hai'āt) |
| المكروه / الحرام / المباح | Makrūh (verpönt) / Harām (verboten) / Mubāh (erlaubt) |
| الصلاة / الركعة | Salāh (Gebet) / Rak'a (Gebetseinheit) |
| القصر / الجمع | Qasr (Kürzung) / Dscham' (Zusammenlegung) |
| سجود السهو / التلاوة / الشكر | Sudschūd as-Sahw / at-Tilāwa / asch-Schukr |
| الصيام / السحور / الإفطار | Saum (Fasten) / Sahūr / Iftār |
| القضاء / الفدية / الكفارة | Qadā' (Nachholen) / Fidya (Ersatzleistung) / Kaffāra (Sühneleistung) |
| الاعتكاف / النذر | I'tikāf (spirituelle Einkehr) / Nadhr (Gelübde) |
| المذهب الشافعي | Schāfi'ī-Rechtsschule |
