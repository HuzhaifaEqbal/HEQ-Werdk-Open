# English Translation Report — Batch 2 (`fiqh/` Course, Manifest & Guides)

**Branch:** `translation-en` (local only — not pushed)  
**Scope:** Complete `fiqh/` curriculum — 31 lesson/boss/enrichment JSON files + `fiqh/manifest.en.json` + 4 Markdown guides (`README.en.md`, `STRUCTURE_MAP.en.md`, `AGENT_HANDOFF_GUIDE.en.md`, `FIQH_MEDIA_INJECTION_GUIDE.en.md`) = **36 new files**.  
**School of Law:** Shafi'i (*al-Madhhab al-Shafi'i*) — all rulings and madhhab attributions preserved faithfully without adding, dropping, or softening any ruling.  
**Media & Sources:** All `image_url`, `audio_url`, and `sources[].link` kept byte-identical; all `sources[].book` transliterated with the Arabic title in brackets per Section 4.2.

---

## 1. Files Done in This Batch (36 files)

- **`fiqh/01_Taharah/` (6 files):** `01_water_and_purity.en.json`, `02_wudu_fard_and_sunnah.en.json`, `03_nullifiers_of_wudu.en.json`, `04_ghusl_and_major_purification.en.json`, `05_tayammum_and_wiping.en.json`, `06_boss_level_taharah.en.json`
- **`fiqh/02_Salah/level_1/` (6 files):** `01_prayer_times_and_adhan.en.json`, `02_conditions_of_prayer.en.json`, `03_pillars_and_sunnahs.en.json`, `04_abd_hayat_and_sujood.en.json`, `05_nullifiers_and_disliked_acts.en.json`, `06_boss_level_salah.en.json`
- **`fiqh/02_Salah/level_2/` (6 files):** `01_congregational_prayer_and_imamate.en.json`, `02_traveler_prayer.en.json`, `03_friday_prayer.en.json`, `04_special_prayers_and_funerals.en.json`, `05_prostrations_sahw_tilawah_shukr.en.json`, `06_boss_level_salah_l2.en.json`
- **`fiqh/04_Sawm/level_1/` (6 files):** `01_fasting_definition_and_conditions.en.json`, `02_moon_sighting_and_laylat_al_qadr.en.json`, `03_fasting_intention_and_abstinence.en.json`, `04_fasting_sunnahs_and_etiquette.en.json`, `05_fasting_invalidators_and_disliked_acts.en.json`, `06_boss_level_sawm.en.json`
- **`fiqh/04_Sawm/level_2/` (7 files):** `01_fasting_excuses_and_redemption.en.json`, `02_fasting_expiation_and_holding_time.en.json`, `03_fasting_voluntary_and_prohibited_days.en.json`, `04_fasting_i'tikaf_sunnah_and_invalidators.en.json`, `05_fasting_vows_and_continuity_rules.en.json`, `06_boss_level_sawm_l2.en.json`, `fasting_enrichment_misconceptions.en.json`
- **Manifest & Guides (5 files):** `fiqh/manifest.en.json`, `fiqh/README.en.md`, `fiqh/STRUCTURE_MAP.en.md`, `fiqh/AGENT_HANDOFF_GUIDE.en.md`, `fiqh/FIQH_MEDIA_INJECTION_GUIDE.en.md`

---

## 2. Validation Results (`scripts/check_en.py` / Node.js Equivalent)

| Check | Result |
|---|---|
| Cumulative `.en.json` files checked (`tajweed` + `fiqh`) | **83 `.en.json` files** (32 in `fiqh/`) |
| 1. Valid JSON, UTF-8 without BOM, 2-space indent | **PASS (83/83)** |
| 2. Exact same keys in exact same order at every level | **PASS (83/83)** |
| 3. Same array lengths & value types | **PASS (83/83)** |
| 4. Non-translatable values (4.1: IDs, `enrichment_id`, `category_id`, numbers, types, URLs, `sources[].link`, `file`, array orders) | **PASS (83/83)** |
| 5. Quoted Quran ayahs & hadith matns byte-identical | **PASS (83/83)** |
| 6. Unresolved `[[quran-meaning:?]]` in `fiqh/` | **0** (all resolved: `1:1`, `2:187`, `76:7`) |
| 7. Unresolved `[[hadith-translation:?]]` in `fiqh/` JSONs | **15** (for future HadeethEnc ID mapping — listed below) |
| **Total Errors** | **0** |

---

## 3. Unresolved Markers in `fiqh/` (15 `[[hadith-translation:?]]` in JSON, 0 `[[quran-meaning:?]]`)

All Arabic hadith matns were kept byte-for-byte identical. Classical references are listed to simplify HadeethEnc mapping:

1. `01_Taharah/02_wudu_fard_and_sunnah.en.json` (`$.steps[9].content`): `أشهد أن لا إله إلا الله وحده لا شريك له وأشهد أن محمداً عبده ورسوله...` *(Sahih Muslim 234)*
2. `04_Sawm/level_1/02_moon_sighting_and_laylat_al_qadr.en.json` (`$.steps[0].content`): `«صُومُوا لِرُؤْيَتِهِ وَأَفْطِرُوا لِرُؤْيَتِهِ، فَإِنْ غُمَّ عَلَيْكُمْ فَأَكْمِلُوا عِدَّةَ شَعْبَانَ ثَلَاثِينَ»` *(Sahih al-Bukhari 1909)*
3. `04_Sawm/level_1/02_moon_sighting_and_laylat_al_qadr.en.json` (`$.steps[4].content`): `«اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي»` *(al-Tirmidhi 3513 / Ibn Majah 3850)*
4. `04_Sawm/level_1/03_fasting_intention_and_abstinence.en.json` (`$.steps[1].explanation`): `«مَنْ لَمْ يُبَيِّتِ الصِّيَامَ قَبْلَ الْفَجْرِ فَلَا صِيَامَ لَهُ»` *(al-Nasa'i 2331 / Abu Dawud 2454)*
5. `04_Sawm/level_1/04_fasting_sunnahs_and_etiquette.en.json` (`$.steps[0].content`): `«تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً»` *(al-Bukhari 1923, Muslim 1095)*
6. `04_Sawm/level_1/04_fasting_sunnahs_and_etiquette.en.json` (`$.steps[2].content`): `«لَا يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ»` *(al-Bukhari 1957, Muslim 1098)*
7. `04_Sawm/level_1/04_fasting_sunnahs_and_etiquette.en.json` (`$.steps[2].content`): `«ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ»` *(Abu Dawud 2357)*
8. `04_Sawm/level_1/04_fasting_sunnahs_and_etiquette.en.json` (`$.steps[4].content`): `«مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ»` *(al-Bukhari 1903)*
9. `04_Sawm/level_1/05_fasting_invalidators_and_disliked_acts.en.json` (`$.steps[3].explanation`): `«مَنْ ذَرَعَهُ الْقَيْءُ فَلَيْسَ عَلَيْهِ قَضَاءٌ، وَمَنْ اسْتَقَاءَ عَمْداً فَلْيَقْضِ»` *(Abu Dawud 2380, al-Tirmidhi 720)*
10. `04_Sawm/level_1/06_boss_level_sawm.en.json` (`$[6].explanation`): `«فَإِنْ سَابَّهُ أَحَدٌ أَوْ قَاتَلَهُ فَلْيَقُلْ إِنِّي صَائِمٌ»` *(al-Bukhari 1904, Muslim 1151)*
11. `04_Sawm/level_2/03_fasting_voluntary_and_prohibited_days.en.json` (`$.steps[5].explanation`): `«إِذَا بَقِيَ نِصْفٌ مِنْ شَعْبَانَ فَلَا تَصُومُوا»` *(al-Tirmidhi 738 / Abu Dawud 2337)*
12. `04_Sawm/level_2/06_boss_level_sawm_l2.en.json` (`$[4].explanation`): same hadith (`إِذَا بَقِيَ نِصْفٌ مِنْ شَعْبَانَ...`)
13. `04_Sawm/level_2/fasting_enrichment_misconceptions.en.json` (`c11_induced_vomiting`): `«ومَن استقاء عمداً فليقضِ»` *(Abu Dawud 2380)*
14. `04_Sawm/level_2/fasting_enrichment_misconceptions.en.json` (`c17_iftar_supplication`): `«ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ»` *(Abu Dawud 2357)*
15. `04_Sawm/level_2/fasting_enrichment_misconceptions.en.json` (`c18_restraining_tongue`): `«إِنِّي صَائِمٌ»` *(al-Bukhari 1904, Muslim 1151)*

*(Additional short Prophetic dhikr/hadith incipits in `AGENT_HANDOFF_GUIDE.en.md` and `FIQH_MEDIA_INJECTION_GUIDE.en.md` were likewise kept verbatim with `[[hadith-translation:?]]`.)*

---

## 4. Flagged Source Arabic Ambiguities / Slips (Translated Literally per Rule 4)

### Taharah (`01_Taharah/`)
1. `02_wudu_fard_and_sunnah.en.json` (`$.steps[10].explanation`): says "exceeding three or doing less than one" (`أو النقص عن الواحدة`) is *makruh* (less than one invalidates wudu; likely intended `عن الثلاث`).
2. `01_water_and_purity.en.json` (`$.steps[8].explanation`): says "one of which (the first or the last) is mixed with pure earth" (in Shafi'i mu'tamad, making it the last wash is disfavored).
3. `06_boss_level_taharah.en.json` (`q4`): `question_text` refers to "inner part of the ear canal" (`الجزء الباطن من صماخ الأذن`) while `explanation` says "visible part" (`ما ظهر`).
4. `05_tayammum_and_wiping.en.json` (`$.steps[2]`): `الساعة 11:00 ظهراً` rendered as `11:00 a.m.` for clarity in English.
5. Minor typos noted: `أنَفاً` (`02_wudu`), `للمؤمن` for `للرجل` (`02_wudu`), `كولادة الجافة` (`04_ghusl`).

### Salah Level 1 (`02_Salah/level_1/`)
6. `05_nullifiers_and_disliked_acts.en.json` (`$.steps[4]`): source says `وكشفها فوراً` ("and he uncovers it immediately") instead of `وسترها فوراً` ("covers it immediately") — translated literally with `[sic; intended: covers it]`.
7. `06_boss_level_salah.en.json` (`q4`): contrasts `ليقين العين` with `لجهة القبلة بالظن والاجتهاد` (translated faithfully to source wording).
8. Minor typos noted: `المكرهة`, `نهي النهي`, `لم يصلي` (`01_prayer_times`), `انشكل`, `أو بالمعين البعيد`, `واليدور` (`02_conditions`), `يقلون`, `فوق أسفله` (`03_pillars`), `أبعاد` for `أبعاض`, `فينبني` (`04_abd_hayat`), `إفراش` (`05_nullifiers`), `أطرش`, `سنة أبعاد`, `تابعه لغيره` (`06_boss`).

### Salah Level 2 (`02_Salah/level_2/`)
9. `02_traveler_prayer.en.json` (`$.steps[0].content`): `بمقتدٍ بمتَمّ` (drafting duplication for `بمتم`). `$.steps[4].content`: `لعادة أو حاجة` (translated literally).
10. `03_friday_prayer.en.json` (`$.steps[6].content`): `واعتدل` ("straightened up") instead of `واطمأن` ("attained stillness").
11. `04_special_prayers_and_funerals.en.json` (`$.steps[3].question_text`): typo `الصلوات الإبراهيمية` ("Ibrahimiyyah prayers") intended as `الصلوات الاعتيادية` ("ordinary prayers") — translated literally.
12. `05_prostrations_sahw_tilawah_shukr.en.json` (`$.steps[0].content`): typo `أبعاد` for `أبعاض`.

### Sawm Levels 1 & 2 & Guides (`04_Sawm/`, `fiqh/*.md`)
13. `04_Sawm/level_1/02_moon_sighting_and_laylat_al_qadr.en.json`: `$.steps[2].content` has `إن صامه القاضي أو صامه لشخص` (likely typos for `لقضاء` / `شخص`); `$.steps[4].content` has `الأسحار` (likely typo for `الأوتار`).
14. `04_Sawm/level_1/06_boss_level_sawm.en.json` (`q2`, `options[0]`): states a non-Muslim who accepts Islam during Ramadan daytime owes `qada'` (contrasting with `01_fasting_definition_and_conditions.json` and the Shafi'i mu'tamad) — translated literally without altering the ruling.
15. `04_Sawm/level_2/05_fasting_vows_and_continuity_rules.en.json` (`$.steps[0].example`): vow of "three days" mentions fasting two days (Monday and Thursday) — translated literally.
16. `04_Sawm/level_2/03_fasting_voluntary_and_prohibited_days.en.json` (`$.steps[2].content`): calls the appended items "two days" (`يومان`) then lists the Day of Doubt and the entire second half of Sha'ban.
17. `04_Sawm/level_2/05_fasting_vows_and_continuity_rules.en.json` (`$.steps[4]`) & `06_boss_level_sawm_l2.en.json` (`q6`): states vowing to fast Eid requires fasting a substitute day (kept faithfully to source text).
18. `04_Sawm/level_2/fasting_enrichment_misconceptions.en.json` (`c13_kissing_with_desire`): uses `مكروه تحريماً أو تنزيهاً` (kept literally).
19. `fiqh/STRUCTURE_MAP.en.md`: keeps source statement of `21` cards (actual file has 19) and `fiqh/04_Sawm/` path as written in the Arabic doc.

---

## 5. Unified Fiqh Glossary

| Arabic | English Term |
|---|---|
| طهارة / وضوء / غسل / تيمم / استنجاء | taharah (ritual purification) / wudu (ablution) / ghusl (full ritual bath) / tayammum (dry ablution) / istinja' (cleansing after relieving oneself) |
| نجاسة (مغلظة / مخففة / متوسطة) | najasah (physical impurity: heavy / light / medium) |
| حدث (أصغر / أكبر) / جنابة / حيض / نفاس | hadath (minor / major ritual impurity) / janabah (major sexual impurity) / hayd (menstruation) / nifas (postnatal bleeding) |
| القلتان / الماء المطلق / المشمس | two qullat (qullatan) / unrestricted water / sun-heated water |
| فرض / فرض عين / فرض كفاية / واجب / ركن / شرط | fard (obligatory) / fard 'ayn / fard kifayah / wajib / rukn (pillar) / shart (condition) |
| سنة / سنة مؤكدة / مستحب / مباح / مكروه / حرام | sunnah / emphasized sunnah (sunnah mu'akkadah) / mustahabb (recommended) / mubah (permissible) / makruh (disliked) / haram (forbidden) |
| مذهب / الأظهر / الأصح / رخصة / مكلف | madhhab (school of law) / al-azhar / al-asahh / rukhsah (concession) / mukallaf (legally responsible person) |
| نية / ترتيب / موالاة / طمأنينة / قضاء / أداء | niyyah (intention) / tartib (sequence) / muwalat (continuity) / tuma'ninah (stillness) / qada' (making up) / ada' (on-time performance) |
| صلاة / أذان / إقامة / ترجيع / تثويب / عورة / قبلة | salah (prayer) / adhan / iqamah / tarji' / tathwib / 'awrah / qiblah |
| تكبيرة الإحرام / ركعة / ركوع / اعتدال / سجود / تشهد / قنوت / سلام | takbirat al-ihram / rak'ah / ruku' (bowing) / i'tidal / sujud (prostration) / tashahhud / qunut / salam |
| سنن الأبعاض / سنن الهيئات / سجود السهو / التلاوة / الشكر | sunan al-ab'ad / sunan al-hay'at / sujud al-sahw (forgetfulness) / al-tilawah (recitation) / al-shukr (gratitude) |
| جماعة / إمام / مأموم / مسبوق / قصر / جمع التقديم والتأخير | jama'ah (congregation) / imam / ma'mum (follower) / masbuq (latecomer) / qasr (shortening) / jam' al-taqdim & al-ta'khir (combining early/late) |
| جمعة / خطبة / عيد / كسوف / خسوف / استسقاء / جنازة | Jumu'ah (Friday prayer) / khutbah (sermon) / 'Eid / kusuf & khusuf (eclipse prayers) / istisqa' (rain prayer) / janazah (funeral prayer) |
| صوم / إمساك / مفطرات / سحور / إفطار / تبييت / تعيين / زوال | sawm (fasting) / imsak (abstinence) / mufattirat (fast-invalidators) / suhoor / iftar / tabyit / ta'yin / zawal |
| هلال / يوم الشك / ليلة القدر / أيام التشريق / الأيام البيض | hilal (crescent moon) / Yawm al-Shakk (Day of Doubt) / Laylat al-Qadr / Ayyam al-Tashriq / al-Ayyam al-Bid (White Days) |
| فدية / كفارة / مُدّ / اعتكاف / نذر / جوف / حجامة / سواك | fidyah (redemption feeding) / kaffarah (expiation) / mudd / i'tikaf (spiritual retreat) / nadhr (vow) / jawf (body cavity) / hijamah (cupping) / siwak |

### Primary Fiqh Book Citations (`sources[].book`)
- `Matn Abi Shuja' (Ghayat al-Ikhtisar) (متن أبي شجاع)`
- `Fath al-Qarib al-Mujib fi Sharh Alfaz al-Taqrib (فتح القريب المجيب في شرح ألفاظ التقريب)`
- `Kifayat al-Akhyar fi Hall Ghayat al-Ikhtisar (كفاية الأخيار في حل غاية الاختصار)`
- `Minhaj al-Talibin wa 'Umdat al-Muftin by al-Nawawi (منهاج الطالبين وعمدة المفتين)`
