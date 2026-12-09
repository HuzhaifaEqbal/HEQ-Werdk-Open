# English Translation Report — Batch 3 (`AlSera_Alnabaoia/` Chapters, Assets, Manifest & Docs)

**Branch:** `translation-en` (local only — not pushed)  
**Scope:** Complete `AlSera_Alnabaoia/` folder — 8 main interactive chapter JSONs + 29 `sira_asstes/` lecture-chapter JSONs + `AlSera_Alnabaoia/manifest.en.json` + 4 Markdown docs (`README.en.md`, `Alle_md_File/README_data.en.md`, `Alle_md_File/promt_for_data.en.md`, `Alle_md_File/seerah_path_plan.en.md`) = **42 new files**.  
**Style Applied:** American English, `Allah` (never "God"), `Makkah` / `Madinah` / `Hijrah`, `(peace and blessings be upon him)` on first use per file then `ﷺ`, `(may Allah be pleased with him/her/them)`, all `sources[].book` transliterated with Arabic book titles in brackets, all Quranic fill-in-the-blank answers and quotes kept byte-identical in Arabic with resolved markers.

---

## 1. Files Done in This Batch (42 files)

- **Main Seerah Chapters (8 files):**
  - `AlSera_Alnabaoia/01_makka_w_wlada_alrasul.en.json` (8 lessons)
  - `AlSera_Alnabaoia/02_alwahy_waldawa_fi_makka.en.json` (10 lessons)
  - `AlSera_Alnabaoia/03_altamhid_lilhijra.en.json` (5 lessons)
  - `AlSera_Alnabaoia/04_alhijra_wbina_almadina.en.json` (8 lessons)
  - `AlSera_Alnabaoia/05_tathbit_almujtama_waldifaa.en.json` (9 lessons)
  - `AlSera_Alnabaoia/06_ittisaa_aldawa_wfath_makka.en.json` (8 lessons)
  - `AlSera_Alnabaoia/07_hajjat_alwadaa_walwufud.en.json` (6 lessons)
  - `AlSera_Alnabaoia/08_akhir_hayat_alrasul_wathar_alrisala.en.json` (5 lessons)
- **Seerah Audio-Chapter Assets (`AlSera_Alnabaoia/sira_asstes/`, 29 files):**
  - `seerah_chapters_1791722600731.en.json` through `seerah_chapters_1791723827562.en.json` (19 files)
  - `sira_chapter_1791724002242.en.json` through `sira_chapter_1791724773201.en.json` (10 files)
- **Manifest & Docs (5 files):**
  - `AlSera_Alnabaoia/manifest.en.json`
  - `AlSera_Alnabaoia/README.en.md`
  - `AlSera_Alnabaoia/Alle_md_File/README_data.en.md`
  - `AlSera_Alnabaoia/Alle_md_File/promt_for_data.en.md`
  - `AlSera_Alnabaoia/Alle_md_File/seerah_path_plan.en.md`

---

## 2. Validation Results (`scripts/check_en.py` / Node.js Equivalent)

| Check | Result |
|---|---|
| Cumulative `.en.json` files checked (`tajweed` + `fiqh` + `AlSera_Alnabaoia`) | **121 `.en.json` files** (38 in `AlSera_Alnabaoia/`) |
| 1. Valid JSON, UTF-8 without BOM, 2-space indent | **PASS (121/121)** |
| 2. Exact same keys in exact same order at every level | **PASS (121/121)** |
| 3. Same array lengths & value types | **PASS (121/121)** |
| 4. Non-translatable values (4.1: `lesson_id`, `id`, `type`, `question_type`, `correct_answer_index`, `timestamp`, `seconds`, `totalChapters`, `sources[].link`, `file`, URLs) | **PASS (121/121)** |
| 5. Quoted Quran ayahs, Quranic fill-in answers, and hadith matns byte-identical | **PASS (121/121)** |
| 6. Unresolved `[[quran-meaning:?]]` or `[[hadith-translation:?]]` in `AlSera_Alnabaoia/` | **0** |
| **Total Errors** | **0** |

---

## 3. Unresolved Markers in `AlSera_Alnabaoia/`

**None (0).** Every quoted Quranic ayah (`2:256`, `3:139`, `3:144`, `3:169`, `5:3`, `7:128`, `9:108`, `17:81`, `22:39`, `26:214`, `29:2`, `96:1`, `105:3-5`, `110:3`) and quoted hadith (`muslim:1162e`, `bukhari:3`) was preserved byte-for-byte in Arabic with a resolved marker.

---

## 4. Flagged Source Arabic Ambiguities / Historical Slips / Typos (Translated Faithfully per Rule 4)

### Main Chapters (`01`–`08`)
1. `01_makka_w_wlada_alrasul.en.json`: All 9 citations of `الرحيق المختوم` link to Islamweb's URL for *Ibn Hisham* (`.../content/58/0/`). URLs kept untouched per Rule 4.1.
2. `02_alwahy_waldawa_fi_makka.en.json`: Protected `lesson_id` `"10_al isra_walmiraj"` contains a space (kept verbatim); Lesson 7 Step 6 calls `أسد الله` a `كنية` (technically a *laqab*).
3. `04_alhijra_wbina_almadina.en.json`: Protected `lesson_id` `"02_tadبير_alrihla"` contains Arabic letters `بير` (kept verbatim); Lesson 4 Step 2 cites Bukhari 428 for Abu Ayyub's house (Bukhari 428 names Banu al-Najjar; Abu Ayyub appears in Bukhari 3911/3932); Lesson 8 Step 3 has `بعد أن ____ عليهم` with `ظلموا`.
4. `06_ittisaa_aldawa_wfath_makka.en.json`: Lesson 5 Step 0 calls Quraysh "another ally" (`حليف آخر`) backing Banu Bakr; Lesson 8 Step 5 is a prose paraphrase referencing 110:2 (`أفواجًا`, translated as `"in crowds"` — flagged in case reviewer prefers keeping `"أفواجًا"` in Arabic).
5. `08_akhir_hayat_alrasul_wathar_alrisala.en.json`: Lesson 1 Step 4 has feminine verb `تروي أنس` (translated accurately as `"Anas ... narrates"`).

### Audio-Chapter Assets (`sira_asstes/`)
6. `seerah_chapters_1791723244578.en.json` (`chapters[1].title`): Arabic writes `دفاعاً عن الوليد بن المغيرة` ("in defense of al-Walid") contradicting the summary (`تتوعده بسقر`); translated neutrally as `"Regarding Al-Walid ibn Al-Mughirah"`.
7. `seerah_chapters_1791723286266.en.json` (`chapters[3].summary`): Arabic writes `إنقاذ وتعذيب المستضعفين` (slip for `من التعذيب`); translated per clear intent as `"rescuing the vulnerable from torture"`.
8. `seerah_chapters_1791723326970.en.json` (`chapters[1].title`): writes `إسلام المشركين` while the summary describes their prostration (`سجود المشركين`); kept faithful to title.
9. `seerah_chapters_1791723380154.en.json` & `1791723429658.en.json`: call non-Muslim Qurayshi mediators / questioners `"Companions"` (`الصحابة`) in two summaries — kept faithful and flagged.
10. `seerah_chapters_1791723784538.en.json`: `chapters[2]` says Hamra' al-Asad was named after a moral victory (actually a place name); `chapters[3]` says `بئر الرجيع` (traditionally `الرجيع`).
11. `sira_chapter_1791724586825.en.json` (`chapters[3]`): **Notable historical slip in Arabic source** — says the Muslim army was led by Malik ibn 'Awf (`بقيادة مالك بن عوف`), who historically commanded the opposing Hawazin army. Kept faithful to source for owner cleanup.
12. `sira_chapter_1791724718441.en.json`: says the Prophet ﷺ resolved to perform Hajj in 9 AH (actual Farewell Pilgrimage was 10 AH), and titles the Farewell Sermon `خطبة الاستخلاف` ("Sermon of Succession").
13. `sira_chapter_1791724388017.json` & `1791724486817.json`: duplicate/variant chapter summaries of the same lecture.
14. Minor Arabic typos across `sira_asstes/` noted during translation: `وغاضه`, `استخت`, `الوعيدة`, `الأداء` (for `الأذى`), `تبيت`, `يجللبان`, `وبركة الناقة` (for `وبروك`), `أقدمهم`, `بالسباب`, `من كل حارب`, `الصحابة رضي الله عنها`, `استأصال`, `فببارزه`, `نسائه`.

---

## 5. Seerah Glossary

| Arabic | English Term |
|---|---|
| السيرة النبوية | Prophetic Seerah |
| مكة / المدينة / الهجرة | Makkah / Madinah / Hijrah |
| الجاهلية / التوحيد / الشرك / الفطرة | Jahiliyyah (pre-Islamic era of ignorance) / tawhid (monotheism) / shirk (associating partners with Allah) / fitrah (natural disposition) |
| الدعوة / البيعة / بيعة العقبة / النقباء | da'wah (call to Islam) / bay'ah (pledge of allegiance) / Pledge of al-'Aqabah / nuqaba' (representatives) |
| المهاجرون / الأنصار / المؤاخاة / وثيقة المدينة | the Muhajirun (emigrants) / the Ansar (helpers) / brotherhood (mu'akhat) / Charter of Madinah (Sahifat al-Madinah) |
| عام الفيل / غار حراء / غار ثور / دار الأرقم / عام الحزن | Year of the Elephant / Cave of Hira' / Cave of Thawr / Dar al-Arqam / Year of Sorrow |
| الإسراء والمعراج / القبلة / بيت المقدس | Al-Isra' and al-Mi'raj (Night Journey and Ascension) / qiblah / Bayt al-Maqdis (Jerusalem) |
| غزوة بدر الكبرى / أحد / الخندق (الأحزاب) / خيبر / مؤتة / فتح مكة / حنين / تبوك | Major Battle of Badr / Uhud / Trench (al-Khandaq / Confederates) / Khaybar / Mu'tah / Conquest of Makkah / Hunayn / Tabuk |
| صلح الحديبية / بيعة الرضوان / عمرة القضاء | Treaty of al-Hudaybiyah / Pledge of al-Ridwan / 'Umrat al-Qada' (Compensatory 'Umrah) |
| عام الوفود / حجة الوداع / يوم عرفة / يوم النحر | Year of Delegations / Farewell Pilgrimage (Hajjat al-Wada') / Day of 'Arafah / Day of Sacrifice (Yawm al-Nahr) |
| المغازي / السرايا / الشورى / التوكل / التقوى | maghazi (military campaigns) / saraya (expeditions) / shura (consultation) / tawakkul (reliance upon Allah) / taqwa (piety) |
| رواية ضعيفة | weak narration |

### Primary Seerah Book Citations (`sources[].book`)
- `The Noble Quran, <Surah & verses> (القرآن الكريم)`
- `Sahih al-Bukhari, <details> (صحيح البخاري)`
- `Sahih Muslim, <details> (صحيح مسلم)`
- `Al-Sirah al-Nabawiyyah by Ibn Hisham, <details> (السيرة النبوية لابن هشام)`
- `Al-Rahiq al-Makhtum (The Sealed Nectar) by al-Mubarakfuri, <details> (الرحيق المختوم)`
- `Al-Mawsu'ah al-Hadithiyyah (The Hadith Encyclopedia), al-Durar al-Saniyyah (الموسوعة الحديثية، الدرر السنية)`
