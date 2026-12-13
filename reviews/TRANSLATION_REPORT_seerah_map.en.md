# English Translation Report — Batch 4 (`seerah_map/` Major Events, Manifest & Docs)

**Branch:** `translation-en` (local only — not pushed)  
**Scope:** Complete `seerah_map/` folder — `seerah_major_events_batch_01.en.json` (8 events: `seerah_001`–`seerah_008`), `manifest.en.json`, and `README.en.md` = **3 new files**.

---

## 1. Files Done in This Batch (3 files)

1. `seerah_map/seerah_major_events_batch_01.en.json`
2. `seerah_map/manifest.en.json`
3. `seerah_map/README.en.md`

---

## 2. Validation Results (`scripts/check_en.py` / Node.js Equivalent)

| Check | Result |
|---|---|
| `seerah_map/` `.en.json` files checked | **2 `.en.json` files** (`seerah_major_events_batch_01.en.json`, `manifest.en.json`) |
| 1. Valid JSON, UTF-8 without BOM, 2-space indent | **PASS (2/2)** |
| 2. Exact same keys in exact same order at every level | **PASS (2/2)** |
| 3. Same array lengths & value types | **PASS (2/2)** |
| 4. Non-translatable values (`eventId`, `period`, `yearHijri`, `dayHijri`, `modernCountry`, `latitude`, `longitude`, `surahNumber`, `ayahStart`, `ayahEnd`, `muslimCount`, `opposingCount`, `version`, `file`, URLs) | **PASS (2/2)** |
| 5. Unresolved `[[quran-meaning:?]]` or `[[hadith-translation:?]]` markers | **0** |
| **Total Errors** | **0** |

---

## 3. Unresolved Markers

**None (0).** No direct quoted Quranic ayahs or hadith matns appear in `seerah_map/` (all entries are structured event summaries and references).

---

## 4. Flagged Source Arabic Ambiguities / Historical Slips (Translated Faithfully per Rule 4)

1. **`seerah_002` & `seerah_003` (`sourceReferences[1]`):** Attributes *Subul al-Huda wa al-Rashad* (`سبل الهدى والرشاد`) to `الصفدي` (`Al-Safadi`); the actual author is Muhammad ibn Yusuf **al-Salihi al-Shami** (`الصالحي الشامي`). Kept faithfully as `Al-Safadi`.
2. **`seerah_001`, `002`, `004`, `006`, `007`, `008` (`sourceReferences`):** Six distinct chapter citations of *Zad al-Ma'ad* reuse the same Islamweb URL (`https://islamweb.net/ar/library/content/127/34/`). URLs kept untouched per Rule 4.1.
3. **`seerah_005` (`participants.opposingLeaders`):** Lists `بديل بن ورقاء الخزاعي` (`Budayl ibn Warqa' al-Khuza'i`, a Khuza'ah envoy/mediator) under `opposingLeaders`; preserved as in the source.
4. **`seerah_004` (`quranicConnections[0].context`):** Uses `وإجلاء بني قريظة` ("the expulsion of Banu Qurayzah"); translated faithfully as written.

---

## 5. `seerah_map` Glossary

| Arabic | English |
|---|---|
| غزوة بدر الكبرى (يوم الفرقان) | Major Battle of Badr (Day of al-Furqan) |
| غزوة أحد / إجلاء بني النضير / غزوة الأحزاب (الخندق) | Battle of Uhud / Expulsion of Banu al-Nadir / Battle of the Confederates (al-Ahzab / the Trench) |
| صلح الحديبية / بيعة الرضوان / غزوة خيبر / فتح مكة / غزوة تبوك | Treaty of al-Hudaybiyah / Pledge of al-Ridwan / Battle of Khaybar / Conquest of Makkah / Expedition of Tabuk |
| عمرة القضاء / سنة العسرة | 'Umrat al-Qada' (Compensatory 'Umrah) / Year of Hardship |
| مكة المكرمة / المدينة المنورة / الشام | Makkah / Madinah / al-Sham (the Levant) |
| المهاجرون / الأنصار / الفيء / الشورى / السكينة / الهدي | the Muhajirun / the Ansar / fay' / shura / sakinah / hady |
| السيرة النبوية / زاد المعاد / سبل الهدى والرشاد / البداية والنهاية / صحيح البخاري | Al-Sirah al-Nabawiyyah / Zad al-Ma'ad / Subul al-Huda wa al-Rashad / Al-Bidayah wa al-Nihayah / Sahih al-Bukhari |
