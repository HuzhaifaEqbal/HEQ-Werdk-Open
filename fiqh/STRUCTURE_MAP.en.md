# 🗺️ Map and Structure of the Fiqh & Daily Worship Track
## (Fiqh Curriculum Structure Map & Interactive Node Registry)

> ### 📌 Core Functions and Scope of This File (File Functions & Scope):
> * **Map of Fiqh folders and files:** Indexing completed nodes (Taharah (purification), Salah (prayer) across both levels, Sawm (fasting) across both levels) and upcoming nodes (Zakah (obligatory almsgiving) and Hajj (pilgrimage)).
> * **Documentation of lessons and Boss Level:** Classifying alternating lesson files (`01` to `05`) and Royal Challenge files (`06`).
> * **Relied-upon Shafi'i curriculum blueprint:** Index of each lesson, its verified content, and its evidences.
> * **Target audience:** Backend engineers, app developers, and fiqh content engineers.

---

## 📁 Root Path
```
heq_werdk_backend/data/fiqh/
```

---

## ⚖️ Adopted Madhhab (School of Law)
**The Shafi'i school** — noting recognized scholarly differences inside the `content` field when necessary.

---

## 🏗️ Overall Directory Structure

```
fiqh/
├── 01_Taharah/                 ← Taharah Node (completed and interactively updated ✅)
├── 02_Salah/                   ← Salah Node (completed and interactively updated ✅) #Claude
│   ├── level_1/                ← Level 1 (6 complete files ✅)
│   └── level_2/                ← Level 2 (6 complete files ✅)
├── 03_Zakah/                   ← Zakah Node (in preparation)
├── 04_Sawm/                    ← Sawm Node (completed and interactively updated across both levels ✅) #Gemini
│   ├── (Level 1)               ← 6 complete files (01→05 + Boss) ✅
│   └── level_2/                ← Level 2 (6 complete files + enrichment supplement) ✅
├── 05_Hajj/                    ← Hajj & Umrah Node (pending generation)
├── AGENT_HANDOFF_GUIDE.md      ← Handoff and continuation document for AI agents 📜
└── STRUCTURE_MAP.md
```

Each folder contains:
- `01_*.json` → `05_*.json` : Interactive micro-learning lessons
- `06_boss_level_*.json` : Comprehensive Royal Exam for the node

> ⚠️ **Note:** The number of lesson files may vary between nodes depending on the size of the scholarly material.
> The Taharah node, for example: 5 lessons + 1 boss = 6 files.

---

## 📐 Lesson File Structure (01 → 05)

> **Interactive Micro-learning Pattern** — Each file consists of steps strictly alternating between a sourced explanation card (`concept`) and a question card (`question`) of one of the four interactive types.

### 1. Sourced Concept Card
```json
{
  "type": "concept",
  "title": "Concept Title (example: Conditions of Wudu)",
  "content": "Precise scholarly explanation of the concept.",
  "example": "A practical example to aid understanding.",
  "image_url": "{{CDN_IMAGE_WUDU_CONDITIONS}}",
  "sources": [
    {
      "book": "Matn Abi Shuja' (Ghayat al-Ikhtisar) [متن أبي شجاع (غاية الاختصار)]",
      "link": "https://shamela.ws/book/9780/1"
    }
  ]
}
```

### 2. Interactive Question Card Types

#### a) Multiple Choice
```json
{
  "type": "question",
  "question_type": "multiple_choice",
  "question_text": "What is the ruling on ...?",
  "image_url": "{{CDN_IMAGE_OPTIONAL}}",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correct_answer_index": 0,
  "explanation": "Detailed fiqh explanation of why the answer is correct."
}
```

#### b) Fill in the Blanks
The user is asked to drag and drop words into blanks (a blank is represented by `___`).
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "A small quantity of water becomes impure merely upon ___ impurity, whereas a large quantity of water does not become impure except by ___ one of its attributes.",
  "correct_words": ["contacting", "changing"],
  "distractors": ["separating from", "stagnating"],
  "explanation": "The jurisprudential rule distinguishes between small and large quantities of water by contact with impurity versus alteration of an attribute."
}
```

#### c) Scrambled Words / Ordering
The user is asked to arrange actions or steps in the correct, logical jurisprudential order.
```json
{
  "type": "question",
  "question_type": "scrambled_words",
  "question_text": "Arrange the legal steps for purifying a vessel licked by a dog in the Shafi'i school:",
  "correct_order": [
    "Pour out what is in the vessel and remove the substance of the impurity",
    "Wash the vessel six times with purifying water",
    "Wash it a seventh time mixed with pure soil"
  ],
  "explanation": "The vessel is purified with seven washings, one of them with soil, after removing the substance of the impurity."
}
```

#### d) Realistic Story or Scenario (Scenario Based)
A short story placing the user in a practical fiqh situation followed by a deductive question.
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "Ahmad performed wudu (ablution) with water into which a large amount of saffron had been placed, completely altering its color and fragrance with a pure mixing substance.",
  "question_text": "What is the ruling on the validity of Ahmad's purification and wudu with this water in the Shafi'i school?",
  "options": [
    "The wudu is invalid because the water became pure in itself but not purifying for other things",
    "The wudu is completely valid because the change occurred through a pure, pleasant substance",
    "The wudu is valid and suffices with mild dislike (karahah tanzihiyyah)",
    "The water is completely impure and using it is prohibited"
  ],
  "correct_answer_index": 0,
  "explanation": "Water altered by a pure mixing substance that water can do without is pure in itself but does not purify other things."
}
```

---

### Comprehensive Fields Table:

| Field | Type | Specific To | Description |
|-------|------|-------------|-------------|
| `steps` | `Array` | Entire file | Array of alternating steps in the lesson |
| `type` | `"concept"` or `"question"` | Both | Step type |
| `title` | `String` | concept | Concept card title |
| `content` | `String` | concept | Precise fiqh explanation (Shafi'i, noting differences if any) |
| `example` | `String` | concept | Applied fiqh example or real-life case |
| `image_url` | `String (URL/Token)` | concept / question | Illustrative CDN image token in the format `{{CDN_IMAGE_*}}` |
| `sources` | `Array[Object]` | concept | List of verified fiqh references `[{"book": "...", "link": "..."}]` |
| `question_type` | `String` | question | One of: `multiple_choice` / `fill_in_the_blanks` / `scrambled_words` / `scenario_based` |
| `question_text` | `String` | question | Question text or challenge prompt |
| `scenario_text` | `String` | scenario_based | Text of the story or practical fiqh scenario |
| `options` | `Array[String]` | multiple_choice / scenario_based | List of options presented to the user |
| `correct_answer_index` | `Number (0..n)` | multiple_choice / scenario_based | Index of the correct answer in the options array |
| `correct_words` | `Array[String]` | fill_in_the_blanks | Correct words to drop into the `___` blanks in order |
| `distractors` | `Array[String]` | fill_in_the_blanks | Additional incorrect distractor words |
| `correct_order` | `Array[String]` | scrambled_words | Correct sequence of scrambled steps or words |
| `explanation` | `String` | question | Detailed fiqh explanation of why the answer is correct |

---

## 📐 Boss Level File Structure

> **Comprehensive Royal Exam** — Covers all lessons of the node — parsed directly as an `Array` with no wrapper object.

```json
[
  {
    "id": "q1",
    "type": "multiple_choice",
    "question_text": "Comprehensive applied question connecting topics across the node",
    "image_url": "{{CDN_IMAGE_BOSS_WATER_CONTAMINATION}}",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correct_answer_index": 0,
    "explanation": "Thorough explanation connecting the node's topics and grounding the fiqh ruling"
  }
]
```

> ⚠️ **Developer Notice:**
> - Lesson files (01→05): Parsed as an `Object` with a `steps` key
> - Boss files: Parsed directly as an `Array` — there is no root object

---

## 📚 Complete File List

### 📂 01 — Taharah (Purification) Node ✅ 100% Completed and Interactively Updated

| File | Topic | Steps | Interactive Variety | Type |
|------|-------|-------|---------------------|------|
| `01_water_and_purity.json` | Types of water, rulings on impurities, and istinja' (cleansing after relieving oneself) | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + References | Micro-learning |
| `02_wudu_fard_and_sunnah.json` | The six obligatory acts of wudu (ablution) and its sunnahs | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + References | Micro-learning |
| `03_nullifiers_of_wudu.json` | The four nullifiers of wudu | 8 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + References | Micro-learning |
| `04_ghusl_and_major_purification.json` | Causes, pillars, and sunnahs of ghusl (full ritual bath) | 6 | Scenario + Fill in Blanks + Scrambled + References | Micro-learning |
| `05_tayammum_and_wiping.json` | Wiping over leather socks (khuffayn) and tayammum (dry ablution) | 6 | Scenario + Fill in Blanks + Scrambled + References | Micro-learning |
| `06_boss_level_taharah.json` | 🏆 Royal Exam — Taharah Node | 5 questions | Comprehensive Multiple Choice with CDN images | Boss Level |

---

### 📂 02 — Salah (Prayer) Node ✅ 100% Completed and Interactively Updated #Claude

> **Structural Note:** The Salah node contains a `level_1/` subfolder because the content is divided into levels.
> Path: `fiqh/02_Salah/level_1/`

| File | Topic | Steps | Interactive Variety | Type |
|------|-------|-------|---------------------|------|
| `01_prayer_times_and_adhan.json` | Times of the five prayers and rulings on adhan (call to prayer), iqamah (call to commence prayer), and qada' (making up missed prayers) | 11 | Multiple Choice + References | Micro-learning |
| `02_conditions_of_prayer.json` | Conditions for the validity of prayer (covering the awrah, purity from physical impurity, facing the qiblah, entry of prayer time) | 11 | Multiple Choice + References | Micro-learning |
| `03_pillars_and_sunnahs.json` | Pillars and sunnahs of prayer (standing, intention, takbir, al-Fatihah, bowing, prostration, sequence) | 12 | Multiple Choice + Matching + References | Micro-learning |
| `04_abd_hayat_and_sujood.json` | Ab'ad sunnahs (first tashahhud, qunut), hay'at sunnahs, and rulings on sujud al-sahw (prostration of forgetfulness) | 12 | Multiple Choice + Matching + References | Micro-learning |
| `05_nullifiers_and_disliked_acts.json` | Nullifiers of prayer, disliked acts, recommended acts of humility (khushu'), and expiations for sins | 13 | Multiple Choice + Matching + References | Micro-learning |
| `06_boss_level_salah.json` | 🏆 Comprehensive Royal Exam — Salah Node (Level 1) | 10 questions | Comprehensive Multiple Choice + Matching with CDN images | Boss Level |

#### Question Types Used in the Salah Node:

| Type | Description | Usage Count |
|------|-------------|-------------|
| `multiple_choice` | Classic multiple choice | Majority |
| `matching` | Matching/connecting between two columns (`pairs`) | 5 questions in lessons + 1 in Boss |

> ⚠️ **Developer Notice:** The `matching` type is not mentioned in the original `GEMINI_DATA_STRUCTURING_GUIDE.md`, but it is used in the raw data. Structure:
> ```json
> {
>   "type": "question",
>   "question_type": "matching",
>   "question_text": "Match each ... with its ruling ...",
>   "pairs": [
>     { "item": "Left text", "match": "Matching right text" }
>   ],
>   "explanation": "..."
> }
> ```
> In the Boss Level file, `matching` uses `"type": "matching"` directly (without `question_type`).

#### Transformations Applied to the Raw Data:

| Transformation | Details |
|----------------|---------|
| `fill_in_the_blank` → `multiple_choice` | Original questions used `options` + `correct_answer_index` (actually an MC structure) |
| `concept_illustration` → `concept` | Converted to standard concept cards with `sources` and `image_url` added |
| Adding `sources` | Verified Shafi'i references added to every concept card (*Matn Abi Shuja'*, *Fath al-Qarib*, *Kifayat al-Akhyar*, *Minhaj al-Talibin*) |
| Adding `image_url` | CDN tokens added in the format `{{CDN_IMAGE_SALAH_*}}` |

---

### 📂 02 — Salah (Prayer) Node (Level 2) ✅ 100% Completed and Interactively Updated #Claude

> **Path:** `fiqh/02_Salah/level_2/`
> Level 2 covers advanced prayer topics (congregational prayer, traveler's prayer, Friday prayer, special prayers, and prostrations of forgetfulness, recitation, and gratitude).

| File | Topic | Steps | Interactive Variety | Type |
|------|-------|-------|---------------------|------|
| `01_congregational_prayer_and_imamate.json` | Congregational prayer and conditions for valid following and leading (imamate) | 8 | Multiple Choice + Matching + References | Micro-learning |
| `02_traveler_prayer.json` | The traveler's prayer (shortening, combining, their conditions, and combining due to rain) | 8 | Multiple Choice + Matching + References | Micro-learning |
| `03_friday_prayer.json` | Friday prayer (Jumu'ah) (its conditions, pillars of the two sermons, catching up for the latecomer) | 8 | Multiple Choice + Matching + References | Micro-learning |
| `04_special_prayers_and_funerals.json` | Eid prayers, eclipse prayer, rain-seeking prayer (istisqa'), and funeral prayer | 8 | Multiple Choice + Matching + References | Micro-learning |
| `05_prostrations_sahw_tilawah_shukr.json` | Rulings and causes of the prostration of forgetfulness (sahw), prostration of recitation (tilawah), and prostration of gratitude (shukr) | 6 | Multiple Choice + Matching + References | Micro-learning |
| `06_boss_level_salah_l2.json` | 🏆 Comprehensive Royal Exam — Salah Node (Level 2) | 10 questions | Comprehensive Multiple Choice + Matching with CDN images | Boss Level |

#### Transformations Applied to the Raw Data (Level 2):

| Transformation | Details |
|----------------|---------|
| `fill_in_the_blank` → `multiple_choice` | Original questions used `options` + `correct_answer_index` (actually an MC structure) |
| Adding `sources` | Verified Shafi'i references in the format `{"book": "...", "link": "..."}` |
| Adding `image_url` | CDN tokens in the format `{{CDN_IMAGE_SALAH_*}}` |

---

### 📂 04 — Sawm (Fasting) Node (Level 1) ✅ 100% Completed and Interactively Updated #Gemini

> **Path:** `fiqh/04_Sawm/`
> Level 1 covers the fundamentals, conditions, pillars, and invalidators of fasting in the Shafi'i school.

| File | Topic | Steps | Interactive Variety | Type |
|------|-------|-------|---------------------|------|
| `01_fasting_definition_and_conditions.json` | Definition and ruling of fasting, conditions of obligation and validity, and fasting of a child | 8 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `02_moon_sighting_and_laylat_al_qadr.json` | Establishing the month of Ramadan, sighting by a single person, the Day of Doubt, and Laylat al-Qadr (the Night of Decree) | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `03_fasting_intention_and_abstinence.json` | Pillars of fasting (intention and forming it at night, voluntary fasting, and abstinence) | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `04_fasting_sunnahs_and_etiquette.json` | Sunnahs of fasting (suhoor (pre-dawn meal), hastening iftar (breaking the fast), guarding the tongue, generosity) | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `05_fasting_invalidators_and_disliked_acts.json` | Invalidators of fasting (open passageways, vomiting, intercourse) and disliked acts | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `06_boss_level_sawm.json` | 🏆 Comprehensive Royal Exam — Sawm Node (Level 1) | 10 questions | Comprehensive Multiple Choice + Scenario with CDN images | Boss Level |

---

### 📂 04 — Sawm (Fasting) Node (Level 2) ✅ 100% Completed and Interactively Updated #Gemini

> **Path:** `fiqh/04_Sawm/level_2/`
> Level 2 covers advanced topics: excuses, the major kaffarah (expiation), voluntary and prohibited fasting, i'tikaf (spiritual retreat in the mosque), and nadhr (vows).

| File | Topic | Steps | Interactive Variety | Type |
|------|-------|-------|---------------------|------|
| `01_fasting_excuses_and_redemption.json` | Excuses permitting breaking the fast, qada' (making up missed fasts), and fidyah (redemption feeding) (illness, travel, pregnant and nursing women, old age) | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `02_fasting_expiation_and_holding_time.json` | The major kaffarah (causes and sequence of categories) and abstaining out of respect for the time | 6 | Multiple Choice + Scrambled + Scenario + References | Micro-learning |
| `03_fasting_voluntary_and_prohibited_days.json` | Voluntary fasting, prohibited and disliked days, and fasting the second half of Sha'ban | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `04_fasting_i'tikaf_sunnah_and_invalidators.json` | Rulings on i'tikaf, its pillars, invalidators, excused exits, and its recommended and disliked acts | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `05_fasting_vows_and_continuity_rules.json` | Rulings on unrestricted and conditioned vows, breaking continuity with and without an excuse, and stipulating fasting | 6 | Multiple Choice + Fill in Blanks + Scenario + References | Micro-learning |
| `06_boss_level_sawm_l2.json` | 🏆 Comprehensive Royal Exam — Sawm Node (Level 2) | 10 questions | Comprehensive, sourced Multiple Choice with CDN images | Boss Level |
| `fasting_enrichment_misconceptions.json` | 💎 Enrichment Supplement: Misconceptions and Recommended Acts in Fasting (21 curated cards) | 21 cards | 3 categories (not invalidating, invalidating/disliked, key sunnahs) | Enrichment |

---

## ⚙️ How to Read in Code (Dart)

### Reading a Standard Lesson Handling All Four Interactive Types:
```dart
// lib/services/fiqh_service.dart
import 'dart:convert';
import 'package:flutter/services.dart';

final jsonStr = await rootBundle.loadString('data/fiqh/01_Taharah/01_water_and_purity.json');
final lesson = jsonDecode(jsonStr);
final steps = lesson['steps'] as List;

for (var step in steps) {
  final type = step['type'];
  
  if (type == 'concept') {
    // Display the sourced concept card
    final title     = step['title'] as String;
    final content   = step['content'] as String;
    final example   = step['example'] as String?;
    final imageUrl  = step['image_url'] as String?;
    final sources   = (step['sources'] as List?)?.map((s) => {
      'book': s['book'],
      'link': s['link'],
    }).toList();
  } else if (type == 'question') {
    // Display the interactive question according to its type
    final qType        = step['question_type'] as String;
    final qText        = step['question_text'] as String;
    final explanation  = step['explanation'] as String;
    final imageUrl     = step['image_url'] as String?;

    switch (qType) {
      case 'multiple_choice':
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // Build multiple-choice UI
        break;

      case 'fill_in_the_blanks':
        final correctWords = List<String>.from(step['correct_words']);
        final distractors  = List<String>.from(step['distractors'] ?? []);
        // Build drag-and-drop fill-in-the-blanks UI
        break;

      case 'scrambled_words':
        final correctOrder = List<String>.from(step['correct_order']);
        // Build reordering UI
        break;

      case 'scenario_based':
        final scenarioText = step['scenario_text'] as String;
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // Build fiqh scenario UI with deductive question
        break;
    }
  }
}
```

### Reading Boss Level:
```dart
final jsonStr = await rootBundle.loadString('data/fiqh/01_Taharah/06_boss_level_taharah.json');
final questions = jsonDecode(jsonStr) as List; // Direct Array

for (var q in questions) {
  final id          = q['id'];
  final questionText = q['question_text'];
  final imageUrl    = q['image_url'];
  final options     = q['options'] as List;
  final correctIndex = q['correct_answer_index'];
  final explanation  = q['explanation'];
}
```

---

## 📊 Current Track Statistics

| Metric | Value |
|--------|-------|
| Completed and Updated Nodes | 3 of 5 (Taharah ✅, Salah ✅ 2 levels, Sawm ✅ 2 levels + enrichment) |
| Total Current Files | 31 files (6 Taharah + 6 Salah L1 + 6 Salah L2 + 6 Sawm L1 + 7 Sawm L2) |
| Total Current Steps | ~201 steps + 21 enrichment cards |
| Active Question Types | 5 types (Multiple Choice, Fill in Blanks, Scrambled, Scenario, Matching) |
| Current Boss Questions | 45 questions (5 Taharah + 10 Salah L1 + 10 Salah L2 + 10 Sawm L1 + 10 Sawm L2) ✅ |
| Adopted Madhhab | Shafi'i |

---

## ⚠️ Important Notes for Developers

> **1. The New Interactive Structure:**
> The strict `GEMINI_DATA_STRUCTURING_GUIDE.md` has been applied, mandating `sources` for every concept card, inserting CDN images, and full diversification across the four interactive question types instead of relying solely on multiple choice.

> **2. Religious Data Is Highly Sensitive:**
> All rulings are based on the Shafi'i school. Any modification requires review by a fiqh specialist. Inter-madhhab differences are explicitly indicated in the `content` field with a [Note] marker.

> **3. Difference Between the Two File Types:**
> Lessons (01→05): `{ "steps": [...] }` ← Object with a `steps` key
> Boss Level: `[...]` ← Direct Array with no wrapper Object

> **4. Educational Order Is Cumulative:**
> Each node builds on the one before it. Taharah is the foundation of Salah—do not alter the order.

---

## 🔗 Other Reference Files in the Project

| File | Topic |
|------|-------|
| `GEMINI_DATA_STRUCTURING_GUIDE.md` | AI guide for restructuring fiqh data (updated edition) |
| `heq_werdk_backend/data/fiqh/FIQH_MEDIA_INJECTION_GUIDE.md` | AI guide for media injection (images and live audio) |
| `data/tajweed/STRUCTURE_MAP.md` | Tajweed track map |
| `FIQH_CONTENT_PROMPT.md` | Content generation prompts |
| `MASCOT_ANIMATIONS_GUIDE.md` | App mascot guide |
| `DESIGN_3D_GUIDE.md` | 3D assets guide |

---

*Last updated: September 2026 — HEQ Werdk Content Team | Salah Node: #Claude*
