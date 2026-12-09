# 📘 Engineering Standards for Injecting Fiqh Media and Data
## (Fiqh Media Assets & Data Injection Architecture Specification)

> ### 📌 Core Functions and Scope of This File (File Functions & Scope):
> * **Operational reference for fiqh tracks:** Reviewing, structuring, and injecting media into the Salah (prayer), Zakah (obligatory almsgiving), Sawm (fasting), and Hajj (pilgrimage) nodes.
> * **Strict technical rule (Zero-Terminal Rule):** Prohibiting terminal commands to protect Arabic fiqh diacritics and relying on direct editing tools.
> * **JSON schemas for lessons and Boss Level:** Specifications of the alternating `steps` array and comprehensive Royal Exams.
> * **Target audience:** Data engineers, Islamic media designers, and AI models.

---

## 🛑 The Strict Golden Technical Rule (Zero-Terminal Rule)
> [!CAUTION]
> **Using any terminal / console command (such as `run_command` or PowerShell) is strictly and operationally forbidden.**
> - The Windows command line has severe encoding issues that corrupt Arabic text and fiqh diacritics, turning them into question marks `???`.
> - **Interact with files exclusively** through direct file reading and editing tools: `view_file`, `replace_file_content`, and `write_to_file`.

---

## 📐 Approved File Structures (JSON Schemas)

### 1. Daily Lesson Files (`01_*.json` to `05_*.json`)
Each lesson file is a JSON object containing a `steps` array following a **strict alternation system (Concept -> Question)**:

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Fiqh Concept Title",
      "content": "Fiqh explanation based on the Shafi'i school. [Note: Inter-madhhab differences are mentioned here if any].",
      "example": "A practical example illustrating the issue for the learner.",
      "image_url": "cutout_CDN_image_url",
      "audio_url": "verified_direct_MP3_audio_url",
      "sources": [
        {
          "book": "Matn Abi Shuja' (Ghayat al-Ikhtisar) [متن أبي شجاع (غاية الاختصار)]",
          "link": "https://shamela.ws/book/9780/..."
        }
      ]
    },
    {
      "type": "question",
      "question_type": "multiple_choice | fill_in_the_blanks | scrambled_words | scenario_based",
      ...
    }
  ]
}
```

### 2. Comprehensive Royal Exam (`06_boss_level_*.json`)
- A direct array `[...]` without a `steps` object.
- Contains **5 strong, comprehensive deductive questions**.
- **Does not require images at all** (because it is an emergency fallback exam displayed when cloud generation is unavailable).

---

## 🎧 Live Audio Strategy and Rules

### a. Quranic Ayahs
- **Source:** HEQ CDN server (verse-by-verse recitations). Any reciter available there may be chosen; the reciter currently used in the lessons is: **Mahmoud Khalil al-Husary (Murattal)**.
- **URL Path Pattern:**
  `https://heq-cdn.b-cdn.net/quran/{reciter}/{type}/{SURAH_3DIGITS}/{AYAH_3DIGITS}.mp3`
  *(The list of available reciters and their folders is in `audio/ayah_reciters.json`).*
  - Example Surah al-Ma'idah (005), Ayah 6: `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/005/006.mp3`
  - Example Surah al-Nisa' (004), Ayah 43: `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/043.mp3`

### b. Prophetic Adhkar (Remembrances) and Supplications (Hisn al-Muslim API)
- **Approved Source:** Official direct Hisn al-Muslim recordings (HTTPS).
- **URL Pattern:**
  `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_{DOOR_3DIGITS}.mp3`
- **Table of Approved Fiqh Doors (100% Text Match):**

| Door | Door Number | Direct Link | Fiqh Usage |
|---|---|---|---|
| Adhkar upon waking up | `002` | `.../ar_7esn_AlMoslem_by_Doors_002.mp3` | Firmly seated sleep / nullifiers of wudu (ablution) |
| Entering the restroom | `007` | `.../ar_7esn_AlMoslem_by_Doors_007.mp3` | Etiquette of the restroom and istinja' (cleansing after relieving oneself) |
| Leaving the restroom | `008` | `.../ar_7esn_AlMoslem_by_Doors_008.mp3` | Conclusion of restroom etiquette |
| Dhikr before wudu | `009` | `.../ar_7esn_AlMoslem_by_Doors_009.mp3` | Basmalah (in wudu and ghusl (full ritual bath)) |
| Completing wudu | `010` | `.../ar_7esn_AlMoslem_by_Doors_010.mp3` | Exclusively concluding sunnahs of wudu |
| Adhkar of the adhan | `016` | `.../ar_7esn_AlMoslem_by_Doors_016.mp3` | Responding to the muezzin and supplication afterward |
| Opening supplication | `017` | `.../ar_7esn_AlMoslem_by_Doors_017.mp3` | Opening of prayer (وجهت وجهي... [[hadith-translation:?]]) |
| Supplication of bowing | `018` | `.../ar_7esn_AlMoslem_by_Doors_018.mp3` | Glorification in bowing (سبحان ربي العظيم [[hadith-translation:?]]) |
| Rising from bowing | `019` | `.../ar_7esn_AlMoslem_by_Doors_019.mp3` | Rising straight (سمع الله لمن حمده... [[hadith-translation:?]]) |
| Supplication of prostration | `020` | `.../ar_7esn_AlMoslem_by_Doors_020.mp3` | Glorification in prostration (سبحان ربي الأعلى [[hadith-translation:?]]) |
| Between the two prostrations | `021` | `.../ar_7esn_AlMoslem_by_Doors_021.mp3` | Sitting (رب اغفر لي وارحمني... [[hadith-translation:?]]) |
| Tashahhud | `023` | `.../ar_7esn_AlMoslem_by_Doors_023.mp3` | التحيات المباركات... [[hadith-translation:?]] |
| Al-Salah al-Ibrahimiyyah | `024` | `.../ar_7esn_AlMoslem_by_Doors_024.mp3` | Sending blessings upon the Prophet (peace and blessings be upon him) after the tashahhud |
| Adhkar after salam | `026` | `.../ar_7esn_AlMoslem_by_Doors_026.mp3` | Concluding prayer and transmitted adhkar |

> ⚠️ **Strict Rule:** Do not place any audio link in a fiqh step that does not contain the explicit text of the dhikr. If an issue has no prescribed dhikr (such as tayammum (dry ablution)), do not insert a random link.

---

## 🎨 Image Prompt Engineering Guide (Google Flow Prompts Guide)

### 1. Approved Visual Style
- **Style:** `A clean minimalist Islamic vector art illustration`.
- **Shading and lines:** `Smooth digital vector lines, elegant flat cel-shading with warm earthy tones, no room elements`.
- **Strictly prohibited:** Using the words `3D`, `Claymation`, `Pixar`, `Hyper-realistic` to guarantee complete visual identity consistency.

### 2. Character Identity and Religious Compliance (Faceless & Branding)
- **Character:** A Muslim man wearing a beige/earthy thobe, a white prayer cap (kufi), and a neatly trimmed beard.
- **Islamic compliance for obscuring facial features (Faceless):**
  `The character's face has absolutely no facial features (no eyes, no nose, no mouth)`.
- **Rights and branding banner:**
  `across the eye level is a modern horizontal textured paint brush stroke banner neatly inscribed with the clean white text "HEQ Werdk"`.
  *(This banner ensures the app name remains visible when the background is cut out and achieves complete religious obscuring of features).*

### 3. Uniform Cutout Ready Background
- The background must be flat in a uniform neutral grey color:
  `Completely isolated subject on a solid uniform flat grey background (#E2E8F0) for background removal cutout, zero background room elements, no windows, no walls`.

### 4. Fiqh and Anatomical Precision
The prompt must describe the finest jurisprudential details of the pillar or posture:
- **In wudu:** Washing the hands/arms including the elbows with sleeves rolled up, wiping the head within the hairline boundaries.
- **In khuffayn (leather socks):** Wiping the **top of the sock** (its upper surface) with fingers spread, not wiping the underside of the sole.
- **In tayammum:** Placing the palms on pure earth, wiping the hands and arms up to **encompassing the entire elbow joints**.
- **In prayer:** Straight back in bowing, prostrating on the seven bodily members, pointing with the index finger during the tashahhud.

---

## 🔄 Step-by-Step Operational Workflow

1. **Step 1: Inspect the Fiqh File:**
   - Read the target file and extract the key steps needing images and audio.
2. **Step 2: Present Audio and Prompts to the User:**
   - Prepare 100% matching audio links.
   - Prepare English Flow prompts conforming to the rules above.
3. **Step 3: Inject Audio:**
   - Immediately upon user approval, inject the audio links into the file via `replace_file_content`.
4. **Step 4: Receive and Inject Image Links:**
   - The user generates images on Flow, removes the background, and uploads them to Bunny CDN (`werdk-cdn.b-cdn.net/tahara/...`).
   - Verify the links via `read_url_content` to ensure they are reachable.
   - Inject the image links into `image_url` in place of the temporary placeholders `{{CDN_IMAGE_...}}`.
5. **Step 5: Final Inspection and Sign-off:**
   - Review the entire file and verify valid JSON syntax, no unreplaced placeholders, and consistency of numbers and sources.

---
*This guide was created to serve as the gold standard for all phases of the HEQ Werdk project — September 2026*
