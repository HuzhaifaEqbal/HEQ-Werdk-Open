# English Translation Report — Batch 1 (`tajweed/` Modules 02–10, Manifest & Guides)

**Branch:** `translation-en` (local only — not pushed)  
**Scope:** Remaining 45 lessons in `tajweed/` (Modules `02`–`10`) + `tajweed/manifest.en.json` + `tajweed/README.en.md` + `tajweed/STRUCTURE_MAP.en.md` (48 new files; together with the 5 pilot lessons in Module `01`, all 51 JSON + 2 Markdown files in `tajweed/` are complete).  
**Approved Style Applied:**
- Inline SVG `visual_example` `<text>` labels translated into English while keeping all Arabic letter glyphs intact.
- Arabic letter glyphs included in parentheses alongside English transliterated letter names (e.g., `ta' (ط)`, `ta' (ت)`, `ha' (ح)`, `ha' (هـ)`).
- All audio/media URLs and original Arabic files kept byte-for-byte untouched.

---

## 1. Files Done in This Batch (48 files)

- **Module 02 (`tajweed/02_Sifat_Al_Huroof/`):** `01_sifat_intro.en.json`, `02_sifat_with_opposites.en.json`, `03_sifat_without_opposites_1.en.json`, `04_sifat_without_opposites_2.en.json`, `05_boss_level_sifat.en.json`
- **Module 03 (`tajweed/03_Nun_Sakinah_and_Tanween/`):** `01_izhar_halqi.en.json`, `02_idgham.en.json`, `03_iqlab.en.json`, `04_ikhfa_haqiqi.en.json`, `05_boss_level_nun.en.json`
- **Module 04 (`tajweed/04_Meem_Sakinah_and_Mushaddadah/`):** `01_ikhfa_shafawi.en.json`, `02_idgham_shafawi.en.json`, `03_izhar_shafawi.en.json`, `04_nun_meem_mushaddadah.en.json`, `05_boss_level_meem.en.json`
- **Module 05 (`tajweed/05_Madd_Rules_Part_1/`):** `01_madd_tabii.en.json`, `02_madd_awad.en.json`, `03_madd_badal.en.json`, `04_madd_silah_sughra.en.json`, `05_boss_level_madd_1.en.json`
- **Module 06 (`tajweed/06_Madd_Rules_Part_2/`):** `01_madd_muttasil.en.json`, `02_madd_munfasil_and_kubra.en.json`, `03_madd_aaridh_and_leen.en.json`, `04_madd_laazim.en.json`, `05_boss_level_madd_2.en.json`
- **Module 07 (`tajweed/07_Tafkheem_and_Tarqeeq/`):** `01_tafkheem_and_tarqeeq_basics.en.json`, `02_laam_lafth_aljalalah.en.json`, `03_raa_tafkheem.en.json`, `04_raa_tarqeeq_and_jawaaz.en.json`, `05_boss_level_tafkheem.en.json`
- **Module 08 (`tajweed/08_Relations_Between_Letters/`):** `01_mutamathilayn.en.json`, `02_mutajanisayn.en.json`, `03_mutaqaribayn.en.json`, `04_types_of_relations.en.json`, `05_boss_level_relations.en.json`
- **Module 09 (`tajweed/09_Hamzat_and_Waqf/`):** `01_hamzat_wasl_verbs.en.json`, `02_hamzat_wasl_nouns.en.json`, `03_waqf_types.en.json`, `04_waqf_signs.en.json`, `05_boss_level_waqf.en.json`
- **Module 10 (`tajweed/10_Maqtoo_Mawsool_and_Conclusion/`):** `01_maqtoo_and_mawsool_basics.en.json`, `02_taat_al_taneeth.en.json`, `03_special_words_and_exceptions.en.json`, `04_tajweed_mastery_final.en.json`, `05_boss_level_grand_finale.en.json`
- **Manifest & Guides:** `tajweed/manifest.en.json`, `tajweed/README.en.md`, `tajweed/STRUCTURE_MAP.en.md`

---

## 2. Validation Results (`scripts/check_en.py` / Node.js Equivalent)

| Check | Result |
|---|---|
| Files checked (entire `tajweed/` incl. pilot + manifest) | **51 `.en.json` files** |
| 1. Valid JSON, UTF-8 without BOM, 2-space indent | **PASS (51/51)** |
| 2. Exact same keys in exact same order at every level | **PASS (51/51)** |
| 3. Same array lengths & value types | **PASS (51/51)** |
| 4. Non-translatable values (4.1: IDs, numbers, types, URLs, file paths, `options` order) | **PASS (51/51)** |
| 5. All quoted Quranic ayahs byte-identical | **PASS (51/51)** |
| 6. Fields with kept Arabic text (informational) | 1,315 fields (Quranic ayahs, Arabic examples, letter glyphs, `ﷺ`, book names in brackets) |
| Unresolved `[[quran-meaning:?]]` markers | **3** (listed in Section 3) |
| **Total Errors** | **0** |

---

## 3. Unresolved `[[quran-meaning:?]]` Markers (3 total)

All 3 markers correspond to non-verbatim or non-existent phrases attributed with `قوله تعالى` in the Arabic source:

| File | Key | Quoted Arabic | Reason |
|---|---|---|---|
| `tajweed/05_Madd_Rules_Part_1/05_boss_level_madd_1.en.json` | `$[6].question_text` (`q5_boss_7`) | `{جَزَاءً عِنْدَ رَبِّهِمْ}` | Does not occur verbatim in the Quran (likely conflates 98:8 `جَزَاؤُهُمْ عِندَ رَبِّهِمْ` and 78:36 `جَزَاءً مِّن رَّبِّكَ`). |
| `tajweed/07_Tafkheem_and_Tarqeeq/03_raa_tafkheem.en.json` | `$.steps[9].question_text` | `{إِرْتَدَّ مِنكُمْ عَن دِينِهِ}` | Does not occur verbatim in the Quran (closest: 5:54 `مَن يَرْتَدَّ مِنكُمْ عَن دِينِهِ` and 2:217 `وَمَن يَرْتَدِدْ مِنكُمْ عَن دِينِهِ`). |
| `tajweed/08_Relations_Between_Letters/01_mutamathilayn.en.json` | `$.steps[3].question_text` | `{بَلْ لَكُمُ الدُّنْيَا}` | Phrase does not exist in the Quran. |

---

## 4. Flagged Source Arabic Ambiguities / Factual Slips / Typos (Translated Literally per Rule 4)

### Modules 02 & 03
1. `02_Sifat_Al_Huroof/04_sifat_without_opposites_2.en.json` (`$.steps[0].example`): cites the solar merged `ل` in `(الرَّحْمَٰنِ)` as exhibiting *inhiraf* upon pronunciation, though a solar lam is not pronounced.
2. `03_Nun_Sakinah_and_Tanween/01_izhar_halqi.en.json` (`$.steps[7].question_text`): quotes `{مَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ}` (99:7) omitting `فَـ` and truncating before `خَيْرًا`, even though `options[2]` depends on `ذَرَّةٍ خَيْرًا`.
3. `03_Nun_Sakinah_and_Tanween/04_ikhfa_haqiqi.en.json` (`$.steps[2].content`): attributes `صِفْ ذَا ثَنَا...` to "the opening of the Jazariyyah poem" rather than *Tuhfat al-Atfal* by al-Jamzuri.
4. `03_Nun_Sakinah_and_Tanween/04_ikhfa_haqiqi.en.json` (`$.steps[6].example`): says the nun in `(مُنفَكِّينَ)` is followed by kaf (`ك`), whereas it is followed by fa' (`ف`).
5. `03_Nun_Sakinah_and_Tanween/03_iqlab.en.json` (`$.steps[2].content`) vs `05_boss_level_nun.en.json` (`$[5].explanation`): slight gap (`furjah`) vs gentle closure (`itbaq`) — both are known scholarly views; kept faithful in each file.

### Modules 04 & 05
6. `04_Meem_Sakinah_and_Mushaddadah/01_ikhfa_shafawi.en.json` (`$.steps[0].content`): states `ikhfa' shafawi` occurs "in one word or two words" (only occurs across two words in the Quran).
7. `04_Meem_Sakinah_and_Mushaddadah/01_ikhfa_shafawi.en.json` (`$.steps[4].content`, `$.steps[5].explanation`): says full lip closure turns `ikhfa' shafawi` into `idgham shafawi`.
8. `04_Meem_Sakinah_and_Mushaddadah/01_ikhfa_shafawi.en.json` (`$.steps[2].content`): calls meem/ba' relationship proximity (`تقارب`) rather than homorganic (`تجانس`).
9. `04_Meem_Sakinah_and_Mushaddadah/02_idgham_shafawi.en.json` (`$.steps[6].content`, `$.steps[7].explanation`) and `03_izhar_shafawi.en.json` (`$.steps[6].content`, `$.steps[7].explanation`): say sukun (or sukun + small meem) appears on meem in `ikhfa' shafawi` (in Uthmani Mushaf, meem is bare in both `idgham` and `ikhfa' shafawi`; small meem is for `iqlab`).
10. `04_Meem_Sakinah_and_Mushaddadah/04_nun_meem_mushaddadah.en.json` (`$.steps[6].example`): cites `(النَّاسِ)` under stopping on a word *ending* in doubled nun/meem (its doubled nun is at the start).
11. `05_Madd_Rules_Part_1/01_madd_tabii.en.json` (`$.steps[8].example`): cites `(إِيلَافِهِمْ)` as natural madd (specifically `madd badal`, a supplement to natural madd).
12. `05_Madd_Rules_Part_1/02_madd_awad.en.json` (`$.steps[8].example`): says tanween in `(جَمْعًا)` before hamzah of `(إِنَّ)` is concealed (`مخفياً`) rather than pronounced clearly (`izhar halqi`).
13. `05_Madd_Rules_Part_1/04_madd_silah_sughra.en.json` (`$.steps[9].explanation`) & `05_boss_level_madd_1.en.json` (`$[5].explanation`): describe `فِيهِ مُهَانًا` silah as unique to Hafs (Ibn Kathir also reads it with silah).

### Modules 06 & 07
14. `06_Madd_Rules_Part_2/03_madd_aaridh_and_leen.en.json` (`$.steps[6].content`, `$.steps[7].explanation`): say leen letters return to 2 harakat upon continuing (actually 0 prolongation upon continuing, as stated in `05_boss_level_madd_2.json`).
15. `06_Madd_Rules_Part_2/03_madd_aaridh_and_leen.en.json` (`$.steps[6].example`) & `04_madd_laazim.en.json` (`$.steps[2].example`): quotes span two ayahs (`1:2-3` and `69:1-2`) while Arabic brackets cite single ayah (`[الفاتحة: 2]`, `[الحاقة: 1]`).
16. `06_Madd_Rules_Part_2/04_madd_laazim.en.json` (`$.steps[4].content`, `$.steps[5]`): lists `{آلذَّكَرَيْنِ}` as in Surah Yunus and *mukhaffaf* (actually in Al-An'am 6:143–144 and *muthaqqal*).
17. `06_Madd_Rules_Part_2/04_madd_laazim.en.json` (`$.steps[6].content`, `$.steps[7]`): places `يا` and `طا` under 3-letter spellings and `الألف` under 2-letter spellings (reversed).
18. `06_Madd_Rules_Part_2/05_boss_level_madd_2.en.json` (`$[7].question_text`): quotes `{خَوْفٌ}` connected to `{وَأَمَنَهُم}` (in 106:4 the order is `وَآمَنَهُم مِّنْ خَوْفٍ`).
19. `07_Tafkheem_and_Tarqeeq/02_laam_lafth_aljalalah.en.json` (`$.steps[6]`, `$.steps[7].options[2]`): says `ثم` starts with hamzat al-wasl, mentions silah on `له، به، فيه` before `الله`, and attributes the dammah in `رسولُ الله` to waw (`و`) instead of lam (`ل`).
20. `07_Tafkheem_and_Tarqeeq/03_raa_tafkheem.en.json` (`$.steps[3]`, `$.steps[4]–[5]`, `$.steps[6]–[7]`, `$.steps[8]–[9]`): states `مِرْصَادٌ = ترقيق` (self-contradicted in step 4), calls the following isti'la' letter `ساكن` (unvowelled), says stopping on `{الْفَجْرِ}` gives tarqeeq (contradicting step 6 example), writes `{إِرْجِهْ}` instead of `أَرْجِهْ` (7:111), and cites non-Quranic `(إِرْتَادَ)`.
21. `07_Tafkheem_and_Tarqeeq/04_raa_tarqeeq_and_jawaaz.en.json` (`$.steps[0]–[7]`): lists `فِرْقَة` under tarqeeq, puts `قِرْطاس` under jawaz, states qaf in `فِرْق` is `ساكنة`, misdescribes letter order in `مِصْر`, writes `{قِطْرًا}` (18:96) instead of `الْقِطْرِ`, and says stopping on `خَبِير / كَبِير / بَصِير` allows two ways (contradicting step 6 example).
22. `07_Tafkheem_and_Tarqeeq/05_boss_level_tafkheem.en.json` (`$[9].question_text`): quotes `{وَقَالُوا اللَّهُمَّ إِنْ كَانَ هَذَا هُوَ الْحَقَّ}` (8:32 begins `وَإِذْ قَالُوا`).

### Modules 08, 09 & 10
23. `08_Relations_Between_Letters/01_mutamathilayn.en.json`: `$.steps[2].content` cites `(مَنْ يَعْمَلْ مِثْقَالَ)` as having a vowelled first lam; `$.steps[3].options[1]` typo `الوجوبي وجوباً`; `$.steps[6].content` typo `داراً مشددة` for `دالاً مشددة`; `$.steps[7]` writes `مَالَيَهْ` instead of `مَالِيَهْ` (69:28) and `مَالَيَهْ+هُ= مَالَيَهُ`.
24. `08_Relations_Between_Letters/02_mutajanisayn.en.json`: diacritic slips `(بَسَطَتَّ)` and `(لَهِمَّتْ طَائِفَةٌ)`; `$.steps[6].content` calls `إِذْ ظَلَمُوا` incomplete idgham, places `قُل رَّبِّ` under mutajanisan, and calls `اركب معنا` unvowelled lam + ra'; `$.steps[7]` typo `الذاء` for `الذال` and attributes `الاستطالة` to `ظ`.
25. `08_Relations_Between_Letters/03_mutaqaribayn.en.json`: `$.steps[4].title` typo `بَلَّا رَانَ` for `بَلْ رَانَ`; `$.steps[6].content` says "complete idgham with tafkheem".
26. `08_Relations_Between_Letters/04_types_of_relations.en.json`: `$.steps[0].content` overgeneralizes obligatory idgham; `$.steps[1].explanation` says `تحريكاً` instead of `تسكيناً`; `$.steps[4].content` gives `إِنَّ اللَّهَ` as an example of `mutlaq`.
27. `09_Hamzat_and_Waqf/01_hamzat_wasl_verbs.en.json` (`$.steps[6].content`, `$.steps[9].explanation`): calls `د` the 3rd letter of `اُدْعُ` and `ت` the 3rd letter of `اُتْلُ`.
28. `09_Hamzat_and_Waqf/02_hamzat_wasl_nouns.en.json`: `$.steps[6].content` says `الكلمة الأولى` instead of `الهمزة الأولى`; `$.steps[9].question_text` asks about `{ائْتُونِي}` inside `(ثُمَّ ائْتُوا صَفًّا)` (20:64).
29. `09_Hamzat_and_Waqf/05_boss_level_waqf.en.json`: `$[4].options[0]` contains stray Hebrew letters `اُמשوا` (intended `اُمشوا`); `$[9].question_text` spells `اسْطَفَى` with seen instead of sad.
30. `10_Maqtoo_Mawsool_and_Conclusion/01_maqtoo_and_mawsool_basics.en.json` (`$.steps[9].question_text`): source quotes `{فَإِلَّمْ تَسْتَجِيبُوا}` instead of `يَسْتَجِيبُوا` (11:14).
31. `10_Maqtoo_Mawsool_and_Conclusion/02_taat_al_taneeth.en.json`: `$.steps[0].content` writes `رَحْمَتَ` for Surah Maryam (19:2 is `رَحْمَتِ`); `$.steps[5].explanation` writes `امْرَأَتُ` with dammah (66:10 is `امْرَأَتَ`).
32. `10_Maqtoo_Mawsool_and_Conclusion/03_special_words_and_exceptions.en.json` (`$.steps[7].options[2]`): describes ishmam in `لَا تَأْمَنَّا` as occurring *after* the doubled nun rather than simultaneously during ghunnah.
33. `10_Maqtoo_Mawsool_and_Conclusion/04_tajweed_mastery_final.en.json` (`$.steps[4]–[5]`): prose states learning tajweed is `fard 'ayn`, differing from Module 1 and the step's own SVG (`fard kifayah` for theory, `fard 'ayn` for application).
34. `10_Maqtoo_Mawsool_and_Conclusion/05_boss_level_grand_finale.en.json`: `$[3].options[1]` typo `المادية` for `المدية`; `$[5].explanation` autocorrect typo `كالطاولة` ("like the table") instead of `كالطاء`; `$[6]` writes `{اسْتَحْفِظُوا}` (fathah instead of dammah `اسْتُحْفِظُوا` in 5:44) and `واستمحفظوا` (extra meem).

---

## 5. Unified Tajweed Glossary (Modules 02–10 Additions)

| Arabic | English Term (first use) | Subsequent Use |
|---|---|---|
| صفة / صفات الحروف | sifah (characteristic) / sifat (characteristics) | characteristic(s) / sifat |
| الهمس / الجهر | hams (whisperedness) / jahr (voicedness) | hams / jahr |
| الشدة / البينية (التوسط) / الرخاوة | shiddah (strength) / bayniyyah or tawassut (moderate flow) / rakhawah (softness) | shiddah / tawassut / rakhawah |
| الاستعلاء / الاستفال | isti'la' (elevation) / istifal (lowering) | isti'la' / istifal |
| الإطباق / الانفتاح | itbaq (adhesion/covering) / infitah (openness) | itbaq / infitah |
| الإذلاق / الإصمات | idhlaq (fluency) / ismat (restraint) | idhlaq / ismat |
| القلقلة (صغرى / كبرى) | qalqalah (echoing bounce: minor / major) | qalqalah |
| الصفير / اللين / الانحراف / التكرير / التفشي / الاستطالة | safir (whistling) / leen (softness) / inhiraf (deflection) / takrir (trilling) / tafashshi (spreading of air) / istitalah (elongation) | safir / leen / inhiraf / takrir / tafashshi / istitalah |
| الإظهار (الحلقي / المطلق / الشفوي) | izhar halqi / izhar mutlaq / izhar shafawi (clear pronunciation) | izhar halqi / mutlaq / shafawi |
| الإدغام (بغنة / بغير غنة / كامل / ناقص / شفوي) | idgham (merging: with/without ghunnah, complete/incomplete, labial) | idgham |
| الإقلاب | iqlab (conversion) | iqlab |
| الإخفاء (الحقيقي / الشفوي) | ikhfa' haqiqi (true concealment) / ikhfa' shafawi (labial concealment) | ikhfa' haqiqi / shafawi |
| المد الطبيعي / العوض / البدل / الصلة (الصغرى / الكبرى) | madd tabi'i (natural) / 'iwad (substitute) / badal (exchange) / silah sughra & kubra (minor/major connecting) | madd tabi'i / 'iwad / badal / silah |
| المد المتصل / المنفصل / العارض للسكون / اللين / اللازم | madd muttasil (connected) / munfasil (separated) / 'arid lil-sukun (temporary due to stopping) / leen (soft) / lazim (compulsory) | madd muttasil / munfasil / 'arid / leen / lazim |
| كلمي مثقل / كلمي مخفف / حرفي مثقل / حرفي مخفف | kalimi muthaqqal (word-based heavy) / mukhaffaf (light) / harfi muthaqqal (letter-based heavy) / mukhaffaf (light) | kalimi / harfi muthaqqal / mukhaffaf |
| القصر / التوسط / فويق التوسط / الإشباع | qasr (shortening) / tawassut (moderate) / fuwayq al-tawassut (slightly above moderate) / ishba' (full extension) | qasr / tawassut / ishba' |
| لفظ الجلالة / التغليظ | lafz al-jalalah (the Name of Majesty, Allah) / taghliz (heaviness) | lafz al-jalalah / taghliz |
| المتماثلان / المتجانسان / المتقاربان / المتباعدان | mutamathilan (identical) / mutajanisan (homogeneous) / mutaqariban (close) / mutaba'idan (distant) | mutamathilan / mutajanisan / mutaqariban / mutaba'idan |
| الصغير / الكبير / المطلق | saghir (small) / kabir (large) / mutlaq (unrestricted) | saghir / kabir / mutlaq |
| همزة الوصل / همزة القطع | hamzat al-wasl (connecting hamzah) / hamzat al-qat' (cutting hamzah) | hamzat al-wasl / hamzat al-qat' |
| الوقف (تام / كافٍ / حسن / قبيح / لازم / اضطراري / تعانق) | waqf: tamm (complete) / kafi (sufficient) / hasan (good) / qabih (repugnant) / lazim (obligatory) / idtirari (involuntary) / ta'anuq (interlocking) | waqf tamm / kafi / hasan / qabih / lazim |
| المقطوع والموصول | al-maqtoo' (separated words) and al-mawsool (joined words) | al-maqtoo' / al-mawsool |
| التاء المفتوحة / المربوطة | open ta' (ت) / tied ta' (ta' marbutah, ة) | open ta' / ta' marbutah |
| السكت / السكتة | sakt / saktah (brief breathless pause) | sakt / saktah |
| الإشمام / الروم / التسهيل / الإبدال / النبر | ishmam (lip-rounding) / rawm (subtle vowel hint) / tasheel (softening) / ibdal (conversion) / nabr (vocal stress) | ishmam / rawm / tasheel / ibdal / nabr |
| التحقيق / التدوير / الحدر / الترتيل | tahqiq (slow, measured) / tadwir (moderate) / hadr (fast) / tartil (measured recitation) | tahqiq / tadwir / hadr / tartil |
