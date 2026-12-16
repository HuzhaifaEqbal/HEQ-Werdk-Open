# Fiqh and daily worship: structure map

This file describes the folders and files of the fiqh track: the structure of lesson files and final test (Boss Level) files, the fields they use, and a list of every lesson with its topic and number of steps.

## Madhhab

**The Shafi'i school**, with recognized scholarly differences noted inside the `content` field where needed.

## Folders

```
fiqh/
├── 01_Taharah/                 ← Taharah (purification), 6 files
├── 02_Salah/                   ← Salah (prayer)
│   ├── level_1/                ← Level 1, 6 files
│   └── level_2/                ← Level 2, 6 files
├── 03_Zakah/                   ← Zakah, 6 files (Arabic only, not in manifest.json)
├── 04_Sawm/                    ← Sawm (fasting)
│   ├── level_1/                ← Level 1, 6 files
│   └── level_2/                ← Level 2, 6 files + enrichment supplement
├── 05_Hajj/                    ← Hajj and Umrah, 6 files (Arabic only, not in manifest.json)
├── manifest.json
└── STRUCTURE_MAP.md
```

Each folder contains:
- `01_*.json` to `05_*.json`: short interactive lessons
- `06_boss_level_*.json`: the final test for the node

> **Note:** The number of lesson files may vary between nodes depending on the amount of material. The Taharah node, for example: 5 lessons + 1 final test = 6 files.

## Lesson files (01 to 05)

Each lesson file is an `Object` with a `steps` key: an array of steps in which sourced explanation cards (`concept`) alternate with question cards (`question`).

### 1. Concept card with sources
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

### 2. Question types

#### a) Multiple choice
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

#### b) Fill in the blanks
The user drags words into the blanks (a blank is written as `___`).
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

#### c) Ordering (scrambled words)
The user puts actions or steps in the correct order.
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

#### d) Scenario
A short story places the user in a practical fiqh situation, followed by a question.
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

#### e) Matching
The user connects items from two columns. This type is used in the Salah, Zakah and Hajj lessons.
```json
{
  "type": "question",
  "question_type": "matching",
  "question_text": "Match each ... with its ruling ...",
  "pairs": [
    { "item": "Left text", "match": "Matching right text" }
  ],
  "explanation": "..."
}
```
In final test files this type is written as `"type": "matching"` directly (without `question_type`).

### Fields

| Field | Type | Used in | Description |
|-------|------|---------|-------------|
| `steps` | `Array` | Whole file | The alternating steps of the lesson |
| `type` | `"concept"` or `"question"` | Both | Step type |
| `title` | `String` | concept | Concept card title |
| `content` | `String` | concept | Fiqh explanation (Shafi'i, noting differences where they exist) |
| `example` | `String` | concept | Applied example or real-life case |
| `image_url` | `String` | concept / question | URL of an illustration on the CDN, or a placeholder in the form `{{CDN_IMAGE_*}}` where no image has been added yet |
| `sources` | `Array[Object]` | concept | Fiqh references `[{"book": "...", "link": "..."}]` |
| `question_type` | `String` | question | One of: `multiple_choice` / `fill_in_the_blanks` / `scrambled_words` / `scenario_based` / `matching` |
| `question_text` | `String` | question | Question text or task |
| `scenario_text` | `String` | scenario_based | Text of the story or situation |
| `options` | `Array[String]` | multiple_choice / scenario_based | Options shown to the user |
| `correct_answer_index` | `Number (0..n)` | multiple_choice / scenario_based | Index of the correct answer in `options` |
| `correct_words` | `Array[String]` | fill_in_the_blanks | Correct words for the `___` blanks, in order |
| `distractors` | `Array[String]` | fill_in_the_blanks | Extra incorrect words |
| `correct_order` | `Array[String]` | scrambled_words | Correct order of the steps |
| `pairs` | `Array[Object]` | matching | Matching pairs `[{"item": "...", "match": "..."}]` |
| `explanation` | `String` | question | Why the answer is correct |

## Final test files (Boss Level)

The final test covers all lessons of the node and is read directly as an `Array`, with no wrapper object.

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

In all final test files, `image_url` currently holds a `{{CDN_IMAGE_*}}` placeholder, not an image URL.

> **For developers:**
> - Lesson files (01 to 05): an `Object` with a `steps` key
> - Final test files: an `Array` directly, with no root object

## File list

### 01: Taharah (purification)

| File | Topic | Steps | Question types | Kind |
|------|-------|-------|----------------|------|
| `01_water_and_purity.json` | Types of water, rulings on impurities, and istinja' (cleansing after relieving oneself) | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + references | Lesson |
| `02_wudu_fard_and_sunnah.json` | The six obligatory acts of wudu (ablution) and its sunnahs | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + references | Lesson |
| `03_nullifiers_of_wudu.json` | The four nullifiers of wudu | 8 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + references | Lesson |
| `04_ghusl_and_major_purification.json` | Causes, pillars, and sunnahs of ghusl (full ritual bath) | 6 | Scenario + Fill in Blanks + Scrambled + references | Lesson |
| `05_tayammum_and_wiping.json` | Wiping over leather socks (khuffayn) and tayammum (dry ablution) | 6 | Scenario + Fill in Blanks + Scrambled + references | Lesson |
| `06_boss_level_taharah.json` | Final test: Taharah | 5 questions | Multiple Choice | Boss Level |

### 02: Salah (prayer), level 1

Path: `fiqh/02_Salah/level_1/`

| File | Topic | Steps | Question types | Kind |
|------|-------|-------|----------------|------|
| `01_prayer_times_and_adhan.json` | Times of the five prayers and rulings on adhan (call to prayer), iqamah (call to commence prayer), and qada' (making up missed prayers) | 11 | Multiple Choice + references | Lesson |
| `02_conditions_of_prayer.json` | Conditions for the validity of prayer (covering the awrah, purity from physical impurity, facing the qiblah, entry of prayer time) | 11 | Multiple Choice + references | Lesson |
| `03_pillars_and_sunnahs.json` | Pillars and sunnahs of prayer (standing, intention, takbir, al-Fatihah, bowing, prostration, sequence) | 12 | Multiple Choice + Matching + references | Lesson |
| `04_abd_hayat_and_sujood.json` | Ab'ad sunnahs (first tashahhud, qunut), hay'at sunnahs, and rulings on sujud al-sahw (prostration of forgetfulness) | 12 | Multiple Choice + Matching + references | Lesson |
| `05_nullifiers_and_disliked_acts.json` | Nullifiers of prayer, disliked acts, recommended acts of humility (khushu'), and expiations for sins | 13 | Multiple Choice + Matching + references | Lesson |
| `06_boss_level_salah.json` | Final test: Salah, level 1 | 10 questions | Multiple Choice + Matching | Boss Level |

Matching questions (`matching`) at this level: 4 in the lessons and 1 in the final test; the rest are multiple choice.

### 02: Salah (prayer), level 2

Path: `fiqh/02_Salah/level_2/`. Covers advanced prayer topics: congregational prayer, the traveler's prayer, Friday prayer, special prayers, and the prostrations of forgetfulness, recitation and gratitude.

| File | Topic | Steps | Question types | Kind |
|------|-------|-------|----------------|------|
| `01_congregational_prayer_and_imamate.json` | Congregational prayer and conditions for valid following and leading (imamate) | 8 | Multiple Choice + Matching + references | Lesson |
| `02_traveler_prayer.json` | The traveler's prayer (shortening, combining, their conditions, and combining due to rain) | 8 | Multiple Choice + Matching + references | Lesson |
| `03_friday_prayer.json` | Friday prayer (Jumu'ah) (its conditions, pillars of the two sermons, catching up for the latecomer) | 8 | Multiple Choice + Matching + references | Lesson |
| `04_special_prayers_and_funerals.json` | Eid prayers, eclipse prayer, rain-seeking prayer (istisqa'), and funeral prayer | 8 | Multiple Choice + Matching + references | Lesson |
| `05_prostrations_sahw_tilawah_shukr.json` | Rulings and causes of the prostration of forgetfulness (sahw), prostration of recitation (tilawah), and prostration of gratitude (shukr) | 6 | Multiple Choice + Matching + references | Lesson |
| `06_boss_level_salah_l2.json` | Final test: Salah, level 2 | 10 questions | Multiple Choice + Matching | Boss Level |

### 03: Zakah

Path: `fiqh/03_Zakah/`. These files are in Arabic only and are not listed in `manifest.json` yet.

| File | Topic | Steps | Question types | Kind |
|------|-------|-------|----------------|------|
| `01_zakat_conditions_and_eligible_wealth.json` | Conditions of zakah, the kinds of wealth it is due on, and zakah on livestock | 6 | Multiple Choice + Matching + references | Lesson |
| `02_zakat_trade_goods_minerals_and_co_ownership.json` | Zakah on trade goods, buried treasure (rikaz) and minerals, and rules of joint ownership (khultah) | 6 | Multiple Choice + Matching + references | Lesson |
| `03_zakat_nisab_and_rates.json` | Nisab of gold, silver and currency, crops and fruits, and livestock | 6 | Multiple Choice + Matching + references | Lesson |
| `04_zakat_al_fitr.json` | Zakat al-Fitr: conditions, amount, and times of payment | 6 | Multiple Choice + Matching + references | Lesson |
| `05_zakat_recipients_and_etiquettes.json` | The eight categories of recipients, conditions of distribution, and etiquette of giving | 6 | Multiple Choice + Matching + references | Lesson |
| `06_boss_level_zakat.json` | Final test: Zakah | 10 questions | Multiple Choice + Matching | Boss Level |

### 04: Sawm (fasting), level 1

Path: `fiqh/04_Sawm/level_1/`. Covers the basics, conditions, pillars and invalidators of fasting in the Shafi'i school.

| File | Topic | Steps | Question types | Kind |
|------|-------|-------|----------------|------|
| `01_fasting_definition_and_conditions.json` | Definition and ruling of fasting, conditions of obligation and validity, and fasting of a child | 8 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `02_moon_sighting_and_laylat_al_qadr.json` | Establishing the month of Ramadan, sighting by a single person, the Day of Doubt, and Laylat al-Qadr (the Night of Decree) | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `03_fasting_intention_and_abstinence.json` | Pillars of fasting (intention and forming it at night, voluntary fasting, and abstinence) | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `04_fasting_sunnahs_and_etiquette.json` | Sunnahs of fasting (suhoor (pre-dawn meal), hastening iftar (breaking the fast), guarding the tongue, generosity) | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `05_fasting_invalidators_and_disliked_acts.json` | Invalidators of fasting (open passageways, vomiting, intercourse) and disliked acts | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `06_boss_level_sawm.json` | Final test: Sawm, level 1 | 10 questions | Multiple Choice + Scenario | Boss Level |

### 04: Sawm (fasting), level 2

Path: `fiqh/04_Sawm/level_2/`. Covers advanced topics: excuses, the major kaffarah (expiation), voluntary and prohibited fasting, i'tikaf (retreat in the mosque), and nadhr (vows).

| File | Topic | Steps | Question types | Kind |
|------|-------|-------|----------------|------|
| `01_fasting_excuses_and_redemption.json` | Excuses permitting breaking the fast, qada' (making up missed fasts), and fidyah (redemption feeding) (illness, travel, pregnant and nursing women, old age) | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `02_fasting_expiation_and_holding_time.json` | The major kaffarah (causes and sequence of categories) and abstaining out of respect for the time | 6 | Multiple Choice + Scrambled + Scenario + references | Lesson |
| `03_fasting_voluntary_and_prohibited_days.json` | Voluntary fasting, prohibited and disliked days, and fasting the second half of Sha'ban | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `04_fasting_i'tikaf_sunnah_and_invalidators.json` | Rulings on i'tikaf, its pillars, invalidators, excused exits, and its recommended and disliked acts | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `05_fasting_vows_and_continuity_rules.json` | Rulings on unrestricted and conditioned vows, breaking continuity with and without an excuse, and stipulating fasting | 6 | Multiple Choice + Fill in Blanks + Scenario + references | Lesson |
| `06_boss_level_sawm_l2.json` | Final test: Sawm, level 2 | 10 questions | Multiple Choice, with references | Boss Level |
| `fasting_enrichment_misconceptions.json` | Enrichment supplement: misconceptions and recommended acts in fasting | 19 cards | 3 categories (does not break the fast, breaks the fast or is disliked, key sunnahs) | Supplement |

The supplement has a different structure: an object with `enrichment_id`, `enrichment_title` and `categories`; each category has `category_id`, `category_title` and `cards`.

### 05: Hajj and Umrah

Path: `fiqh/05_Hajj/`. These files are in Arabic only and are not listed in `manifest.json` yet.

| File | Topic | Steps | Question types | Kind |
|------|-------|-------|----------------|------|
| `01_hajj_conditions_and_pillars.json` | Conditions of Hajj and Umrah and their pillars | 6 | Multiple Choice + Matching + references | Lesson |
| `02_hajj_miqats_and_duties.json` | Time and place miqats, the obligatory acts of Hajj, stoning the jamarat and staying overnight at Mina | 6 | Multiple Choice + Matching + references | Lesson |
| `03_hajj_prohibitions_and_penalties.json` | Prohibitions of ihram and the fidyah for committing them | 6 | Multiple Choice + Matching + references | Lesson |
| `04_hajj_fidyah_and_missed_or_blocked.json` | Sacrifices due in the rites, and rulings on missing Hajj or being prevented from completing it | 6 | Multiple Choice + Matching + references | Lesson |
| `05_hajj_udhiyah_aqiqah_and_visitation.json` | Udhiyah, aqiqah, and visiting Madinah and the Prophet's Mosque | 6 | Multiple Choice + Matching + references | Lesson |
| `06_boss_level_hajj.json` | Final test: Hajj and Umrah | 10 questions | Multiple Choice + Matching | Boss Level |

## Reading the files in code (Dart)

### Reading a lesson with its question types:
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

### Reading a final test:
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

## Statistics

| Metric | Value |
|--------|-------|
| Nodes listed in `manifest.json` | 5 (Taharah, Salah in two levels, Sawm in two levels) |
| Files listed in `manifest.json` | 31 (6 Taharah + 6 Salah L1 + 6 Salah L2 + 6 Sawm L1 + 7 Sawm L2) |
| Lesson steps in these files | 199 steps + 19 enrichment cards |
| Final test questions in these files | 45 (5 Taharah + 10 Salah L1 + 10 Salah L2 + 10 Sawm L1 + 10 Sawm L2) |
| Extra Arabic-only files | 12 (6 Zakah + 6 Hajj), with 60 lesson steps and 20 final test questions |
| Question types | 5 (Multiple Choice, Fill in Blanks, Scrambled, Scenario, Matching) |
| Madhhab | Shafi'i |

## Sources

The concept cards cite Shafi'i works. The most frequent are *Matn Abi Shuja'* (*Ghayat al-Ikhtisar*), *Kifayat al-Akhyar*, al-Nawawi's *Minhaj al-Talibin*, and *Fath al-Qarib al-Mujib*. Every reference in `sources` comes with its link to al-Maktaba al-Shamela.

## Notes

1. **Religious data:** All rulings follow the Shafi'i school. Any change needs review by a fiqh specialist. Differences between schools, where mentioned, are noted in the `content` field.
2. **Two file shapes:** lessons (01 to 05) are `{ "steps": [...] }`; final tests are `[...]` directly.
3. **The order is cumulative:** each node builds on the one before it, and Taharah is the basis of Salah. Do not change the order.

## Related files

- [Tajweed structure map](../tajweed/STRUCTURE_MAP.en.md)
