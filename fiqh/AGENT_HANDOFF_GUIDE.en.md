# 📜 Fiqh & Daily Worship Track Specification and Completion Log
## (Fiqh Curriculum Engineering Specification & Media Status Registry)

> ### 📌 Core Functions and Scope of This File (File Functions & Scope):
> * **Fiqh Curriculum Completion Log (Shafi'i Madhhab):** Documenting the 100% completed lessons for the Taharah (purification), Salah (prayer) (Levels 1 and 2), and Sawm (fasting) nodes.
> * **Strict Operational Rules:** Banning terminal usage to protect Arabic characters, preventing audio duplication, and rules for anatomical image descriptions.
> * **Approved Audio and Link Registry:** Cataloging all audio evidences (verse-by-verse recitations from HEQ CDN and Hisn al-Muslim) to prevent repetition.
> * **Target Audience:** Fiqh curriculum engineers, Islamic content developers, and AI models responsible for building the fiqh tracks.

---

## 🛑 Strict Operational Rules — Must Never Be Violated

### 1. Absolute Zero-Terminal Rule
* ⚠️ **Using any terminal / console command (such as `run_command` or PowerShell) is strictly forbidden.**
* **Reason:** The Windows command prompt (PowerShell / CMD) suffers from severe UTF-8 Arabic encoding bugs, and running any command risks corrupting Arabic text and fiqh diacritics and turning files into question marks `???`.
* **Exclusive Workflow:** Always use direct editing tools: `view_file`, `replace_file_content`, and `write_to_file`.

### 2. Step-by-Step, One File at a Time
* Never process multiple files at once.
* Open the file, review it jurisprudentially, propose and verify suitable audio clips, describe the images anatomically in Arabic, wait for the CDN links from the user, inject them, verify JSON validity, and then move to the next file.

### 3. Absolute Prohibition on Repeating Any Audio Link (No Audio Repetition)
* A strict rule has been adopted: **never repeat any audio clip (ayah or dhikr (remembrance)) that was used in a previous lesson**.
* Consult the audio table below to see what has already been used.

### 4. Image Description Rule (Arabic Physical Descriptions Only)
* ⚠️ **Generating English prompts for image generation is prohibited.**
* **Reason:** Image-generation engines insert distorted random English text and Latin words inside images.
* **What Is Required Instead:** Provide a **precise anatomical physical description in Arabic** for the user to generate them, focusing on **side-by-side comparison images** to distinguish the valid from the invalid or disliked.

### 5. Never Delete Image Placeholders (Preserve Placeholders)
* If the user decides to skip adding images for a given lesson or for Boss Level files, **never delete the `{{CDN_IMAGE_...}}` placeholder**; leave it in place inside the JSON file so it remains preserved for future use.

### 6. Approved Audio Sources
* **Quranic Evidences:** Exclusively verse-by-verse from the HEQ CDN server; any reciter available there may be chosen (default: Mahmoud Khalil al-Husary, murattal). Pattern: `https://heq-cdn.b-cdn.net/quran/{reciter}/{type}/{SURAH_3DIGITS}/{AYAH_3DIGITS}.mp3`
* **Adhkar (Remembrances) and Supplications:** From official Hisn al-Muslim recordings (`hisnmuslim.com`).
* Do not use any other audio server.

---

## 📊 Current Project Status (100% Completed)

### 1. Taharah (Purification) Node (`01_Taharah/`) — 100% Complete ✅
* All lesson files (01 to 05) + the Boss Level file (06).
* Fully injected with cutout images, live audio, and Shafi'i sources.

### 2. Salah (Prayer) Node (`02_Salah/`) — 100% Complete Across Both Levels ✅
* **Level 1 (`level_1/`):** 6 complete files injected with media and sources.
* **Level 2 (`level_2/`):** 6 complete files:
  * `01_congregational_prayer_and_imamate.json` (4 images + 2 audio clips)
  * `02_traveler_prayer.json` (4 images + 2 audio clips)
  * `03_friday_prayer.json` (4 images + 2 audio clips)
  * `04_special_prayers_and_funerals.json` (4 images + 2 audio clips)
  * `05_prostrations_sahw_tilawah_shukr.json` (3 images + 2 audio clips)
### 3. Sawm (Fasting) Node (`04_Sawm/`)
* **Level 1 (`level_1/`):** 100% Complete ✅
  * `01_fasting_definition_and_conditions.json` (4 CDN images + 2 audio clips: al-Husary 2:183 and Hisn al-Muslim 176)
  * `02_moon_sighting_and_laylat_al_qadr.json` (3 CDN images + 2 audio clips: Hisn al-Muslim 175 and al-Husary 97:1)
  * `03_fasting_intention_and_abstinence.json` (3 CDN images + 2 audio clips: al-Husary 98:5 and Hisn al-Muslim 186)
  * `04_fasting_sunnahs_and_etiquette.json` (3 CDN images + 2 audio clips: al-Husary 2:187 and Hisn al-Muslim 184)
  * `05_fasting_invalidators_and_disliked_acts.json` (3 CDN images + 2 audio clips: al-Husary 2:184 and Hisn al-Muslim 250)
* **Level 2 (`level_2/`):** 100% Complete ✅
  * `01_fasting_excuses_and_redemption.json` (3 CDN images + 2 audio clips: al-Husary 4:28 and Hisn al-Muslim 183)
  * `02_fasting_expiation_and_holding_time.json` (3 CDN images + 2 audio clips: al-Husary 58:4 and Hisn al-Muslim 196)
  * `03_fasting_voluntary_and_prohibited_days.json` (3 CDN images + 2 audio clips: al-Husary 33:35 and Hisn al-Muslim 237)
  * `04_fasting_i'tikaf_sunnah_and_invalidators.json` (3 CDN images + 2 audio clips: al-Husary 2:125 and Hisn al-Muslim door 014)
  * `05_fasting_vows_and_continuity_rules.json` (3 CDN images + 2 audio clips: al-Husary 76:7 and Hisn al-Muslim 136)
  * `06_boss_level_sawm_l2.json` (10 jurisprudentially verified questions with all image placeholders preserved)

---

## 🎧 Comprehensive Registry of All Used Audio (Do Not Reuse)

Every link below has been checked and consumed in previous lessons; **it must not be repeated**:

### a. Quranic Evidences (Current Reciter: Mahmoud Khalil al-Husary — Murattal)
Pattern: `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/{SURAH_3DIGITS}/{AYAH_3DIGITS}.mp3`

| Surah and Ayah | Direct Link | Fiqh Topic |
|---|---|---|
| Al-Furqan 48 (25:48) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/025/048.mp3` | Purifying nature of rainwater and sea water |
| Al-Muddaththir 4 (74:4) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/074/004.mp3` | Obligation of purifying garments for prayer |
| Al-Ma'idah 6 (5:6) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/005/006.mp3` | The major verse of wudu (ablution) and its pillars |
| Al-Nisa' 43 (4:43) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/043.mp3` | Tayammum (dry ablution) and causes of ghusl (full ritual bath) |
| Al-Baqarah 185 (2:185) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/185.mp3` | Jurisprudence of concessions (rukhas) and hardship begets ease |
| Al-Isra' 78 (17:78) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/017/078.mp3` | Times of the obligatory prayers |
| Al-A'raf 31 (7:31) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/007/031.mp3` | Condition of covering the awrah and taking adornment |
| Al-Baqarah 144 (2:144) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/144.mp3` | Condition of facing the qiblah (the Noble Ka'bah) |
| Al-Baqarah 238 (2:238) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/238.mp3` | Guarding the prayers and standing devoutly before Allah |
| Aal 'Imran 43 (3:43) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/003/043.mp3` | Qunut and bowing with those who bow |
| Al-Mu'minun 2 (23:2) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/023/002.mp3` | Humility (khushu') and avoiding nullifiers of prayer |
| Al-Baqarah 43 (2:43) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/043.mp3` | Congregational prayer and bowing with those who bow |
| Al-Nisa' 101 (4:101) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/101.mp3` | Concession of shortening prayer while traveling |
| Al-Jumu'ah 9 (62:9) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/062/009.mp3` | Hastening to Friday prayer and leaving trade |
| Al-Kawthar 2 (108:2) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/108/002.mp3` | Eid prayers and sacrifice |
| Al-Inshiqaq 21 (84:21) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/084/021.mp3` | Prostration of recitation (sujud al-tilawah) and its prescription |
| Al-Baqarah 183 (2:183) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/183.mp3` | Obligation and prescription of fasting |
| Al-Qadr 1 (97:1) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/097/001.mp3` | Laylat al-Qadr (the Night of Decree) and the virtue of revealing the Quran |
| Al-Bayyinah 5 (98:5) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/098/005.mp3` | Obligation of intention and sincerity in worship |
| Al-Baqarah 187 (2:187) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/187.mp3` | Time of suhoor (pre-dawn meal) and abstinence until nightfall |
| Al-Baqarah 184 (2:184) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/184.mp3` | Concessions in fasting and rulings on feeding and qada' (making up missed fasts) |
| Al-Nisa' 28 (4:28) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/028.mp3` | Lightening of burdens and excuses in fasting |
| Al-Mujadilah 4 (58:4) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/058/004.mp3` | Sequence of categories in the major kaffarah (expiation) |
| Al-Ahzab 35 (33:35) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/033/035.mp3` | Virtue of voluntary fasting and reward of fasting men and women |
| Al-Baqarah 125 (2:125) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/125.mp3` | I'tikaf (spiritual retreat in the mosque), keeping to mosques, and purifying them for those in retreat |
| Al-Insan 7 (76:7) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/076/007.mp3` | Fulfilling nadhr (vows) (يوفون بالنذر ويخافون يوماً [[quran-meaning:76:7]]) |

### b. Hisn al-Muslim Adhkar and Supplications (Direct Doors)
Pattern: `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_{DOOR_3DIGITS}.mp3` or the direct audio file from the index `.../ar/{ID}.mp3`

| Door Number / ID | Direct Link | Fiqh Dhikr |
|---|---|---|
| `006` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_006.mp3` | Remembrance after completing wudu |
| `014` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_014.mp3` | Supplication upon entering the mosque (i'tikaf and keeping to mosques) |
| `016` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_016.mp3` | Responding to the muezzin and adhkar of the adhan |
| `018` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_018.mp3` | Supplication of bowing (سبحان ربي العظيم [[hadith-translation:?]]) |
| `019` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_019.mp3` | Supplication upon rising from bowing and standing straight |
| `020` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_020.mp3` | Supplication of prostration (سبحان ربي الأعلى [[hadith-translation:?]]) |
| `022` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_022.mp3` | Supplication of the prostration of recitation and gratitude |
| `023` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_023.mp3` | Transmitted wordings of the tashahhud |
| `024` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_024.mp3` | Al-Salah al-Ibrahimiyyah in the final tashahhud |
| `044` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_044.mp3` | Supplication for the deceased in the funeral prayer |
| `096` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_096.mp3` | Supplication for travel and mounting a ride |
| `136` | `https://www.hisnmuslim.com/audio/ar/136.mp3` | Supplication for settling debt and fulfilling obligations (دين الله أحق أن يقضى [[hadith-translation:?]]) |
| `175` | `https://www.hisnmuslim.com/audio/ar/175.mp3` | Supplication upon sighting the crescent (اللهم أهله علينا [[hadith-translation:?]]) |
| `176` | `https://www.hisnmuslim.com/audio/ar/176.mp3` | Supplication when the fasting person breaks the fast (ذهب الظمأ [[hadith-translation:?]]) |
| `183` | `https://www.hisnmuslim.com/audio/ar/183.mp3` | Supplication for one who feeds a fasting or poor person (fidyah (redemption feeding)) |
| `184` | `https://www.hisnmuslim.com/audio/ar/184.mp3` | Supplication for one who provides food to break a fasting person's fast (أفطر عندكم الصائمون [[hadith-translation:?]]) |
| `186` | `https://www.hisnmuslim.com/audio/ar/186.mp3` | What a fasting person says if someone insults him (إني صائم [[hadith-translation:?]]) |
| `196` | `https://www.hisnmuslim.com/audio/ar/196.mp3` | Supplication for expiation of a gathering, seeking forgiveness, and repentance |
| `237` | `https://www.hisnmuslim.com/audio/ar/237.mp3` | The best supplication is the supplication of the Day of Arafah (لا إله إلا الله وحده لا شريك له [[hadith-translation:?]]) |
| `250` | `https://www.hisnmuslim.com/audio/ar/250.mp3` | Adhkar of seeking forgiveness and repentance (guarding fasting from idle talk and disliked acts) |

### c. Text and Audio Adhkar API (Hisn Muslim JSON API)
* **Master index of all doors and their IDs:** `https://www.hisnmuslim.com/api/ar/husn_ar.json`
* **Format for fetching dhikr text and audio:** `https://www.hisnmuslim.com/api/ar/{SECTION_ID}.json`
  - This API returns a JSON object containing: the fully vocalized text (`ARABIC_TEXT`), the clean audio file link (`AUDIO`), and the repetition count (`REPEAT`).
  - **Example of the supplication upon breaking the fast (ذهب الظمأ [[hadith-translation:?]]):** `https://www.hisnmuslim.com/api/ar/68.json`
  - **Example of what a fasting person says if someone insults him (إني صائم [[hadith-translation:?]]):** `https://www.hisnmuslim.com/api/ar/75.json`
* **How it is used in the Flutter app:** The app checks the `audio_url` link; if it ends with `.mp3`, it plays it as direct audio, and if it ends with `.json`, it fetches the vocalized supplication text and displays it, converts it to speech (TTS), or plays the audio link embedded inside it!

---

## 🖼️ Image Workflow and CDN Network (Bunny CDN)
* **Base path for uploading images:** `https://werdk-cdn.b-cdn.net/assets/{topic_folder}/{file_name}.png`
* **Previously used folders:**
  * Taharah: `assets/taharah/`
  * Salah Level 1: `assets/salah4/` and others.
  * Congregational prayer: `assets/salah5/`
  * Traveler's prayer: `assets/mosafer/`
  * Friday prayer: `assets/jumah/`
  * Funerals and prostration of forgetfulness: `assets/janazaa/`
* **How to verify links programmatically:**
  * Use the `read_url_content` tool to check each link.
  * *Technical note:* When checking direct `.png` image files, the tool may return a message such as: `failed to parse HTML: html: open stack of elements exceeds 512 nodes`; this means the fetch succeeded with a valid HTTP 200 response because the file is a binary image rather than HTML code.

---

## 📚 Approved Fiqh References (Shafi'i Madhhab)
Every `concept` card must be documented with official Shafi'i references from Al-Maktabah al-Shamilah:
1. **Matn Abi Shuja' (Ghayat al-Ikhtisar) [متن أبي شجاع (غاية الاختصار)]:** `https://shamela.ws/book/9780/1`
2. **Fath al-Qarib al-Mujib by Ibn Qasim al-Ghazzi [فتح القريب المجيب لابن قاسم الغزي]:** `https://shamela.ws/book/9780`
3. **Kifayat al-Akhyar by al-Hisni [كفاية الأخيار للحصني]:** `https://shamela.ws/book/21571/1`
4. **Minhaj al-Talibin wa Umdat al-Muftin by al-Nawawi [منهاج الطالبين وعمدة المفتين للنووي]:** `https://shamela.ws/book/11818`

---

## 🚀 Upcoming Work Plan: The Third Node (Zakah Node `03_Zakah`)

* **Location:** `heq_werdk_backend/data/fiqh/03_Zakah/`
* **Current Status:** The node is being prepared by the user; its raw data will be completed later.
* **Required from the next agent immediately upon receiving the data:**
  1. Work file by file (Micro-learning) with a `steps` array in strict alternation (`concept` ⬅️ `question`).
  2. Verify rulings according to the relied-upon Shafi'i school and document them with the four sources above.
  3. Select corresponding Zakah verses from Surahs al-Tawbah and al-Baqarah without repeating previous audio clips.
  4. Write precise Arabic anatomical physical descriptions for comparison images (no English prompts).
  5. Verify and inject links after the user uploads them, while preserving `{{CDN_IMAGE_...}}` placeholders in every step.
