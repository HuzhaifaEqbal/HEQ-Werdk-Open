# Tajweed: structure map

This file describes the ten tajweed modules, from the principles of tajweed, articulation points (makharij), characteristics (sifat) and the rules of nun and meem through stopping (waqf) and starting (ibtida'), and the structure of the 50 JSON files: the lesson files and the final test (Boss Level) of each module.

## Folders

```
tajweed/
├── 01_Basics_and_Makharij/
├── 02_Sifat_Al_Huroof/
├── 03_Nun_Sakinah_and_Tanween/
├── 04_Meem_Sakinah_and_Mushaddadah/
├── 05_Madd_Rules_Part_1/
├── 06_Madd_Rules_Part_2/
├── 07_Tafkheem_and_Tarqeeq/
├── 08_Relations_Between_Letters/
├── 09_Hamzat_and_Waqf/
└── 10_Maqtoo_Mawsool_and_Conclusion/
```

Each folder contains **5 JSON files** in Arabic (with their translations `.en.json`, `.de.json` and `.ru.json` next to them):
- `01_*.json` to `04_*.json`: short lessons
- `05_boss_level_*.json`: the final test of the module

## Lesson files (`01` to `04`)

Each lesson file has 8 or 10 steps in which explanation cards and questions alternate (4 or 5 of each).

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Concept title",
      "content": "Accurate scholarly explanation of the concept",
      "example": "Quranic or applied example",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "Question",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correct_answer_index": 0,
      "explanation": "Explanation of the correct answer"
    }
  ]
}
```

### Fields
| Field | Type | Description |
|-------|------|-------------|
| `steps` | `Array` | Array of steps (8 or 10 items) |
| `type` | `"concept"` or `"question"` | Step type |
| `title` | `String` | Concept card title (`concept` only) |
| `content` | `String` | Scholarly explanation text (`concept` only) |
| `example` | `String` | Quranic or applied example (`concept` only) |
| `audio_example` | `String` | URL of a recitation audio clip (`concept` only) |
| `question_type` | `"multiple_choice"` | Question type (`question` only) |
| `question_text` | `String` | Question text (`question` only) |
| `options` | `Array[String]` | 4 options (`question` only) |
| `correct_answer_index` | `Number (0-3)` | Index of the correct option (`question` only) |
| `explanation` | `String` | Explanation of the correct answer (`question` only) |

## Final test files (`05`)

Each final test has 10 questions, in a structure different from the lesson files:

```json
[
  {
    "id": "q_unique_id",
    "type": "multiple_choice",
    "question_text": "Question",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correct_answer_index": 0,
    "explanation": "Answer explanation"
  }
]
```

> **For developers:** final test files are read directly as an `Array` (there is no root object), whereas lesson files are read as an `Object` with a `steps` key.

## File list (50 files)

### 01: Basics of tajweed and articulation points of letters
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_intro_and_importance.json` | Introduction to Tajweed and Its Importance | 10 | Lesson |
| `02_makharij_jawf_halq.json` | Articulation Points of al-Jawf and the Throat | 10 | Lesson |
| `03_makharij_lisan.json` | Articulation Points of the Tongue | 10 | Lesson |
| `04_makharij_shafatain_khayshum.json` | Articulation Points of the Lips and al-Khayshum | 10 | Lesson |
| `05_boss_level_makharij.json` | Final test: articulation points | 10 questions | Boss Level |

### 02: Characteristics of letters
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_sifat_intro.json` | Introduction to Characteristics (Sifat) | 10 | Lesson |
| `02_sifat_with_opposites.json` | Characteristics with Opposites | 10 | Lesson |
| `03_sifat_without_opposites_1.json` | Characteristics Without Opposites (Part 1) | 10 | Lesson |
| `04_sifat_without_opposites_2.json` | Characteristics Without Opposites (Part 2) | 10 | Lesson |
| `05_boss_level_sifat.json` | Final test: characteristics | 10 questions | Boss Level |

### 03: Nun sakinah and tanween
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_izhar_halqi.json` | Izhar Halqi (Clear Throat Pronunciation) | 8 | Lesson |
| `02_idgham.json` | Idgham (With and Without Ghunnah) | 8 | Lesson |
| `03_iqlab.json` | Iqlab (Conversion) | 8 | Lesson |
| `04_ikhfa_haqiqi.json` | Ikhfa' Haqiqi (Real Concealment) | 8 | Lesson |
| `05_boss_level_nun.json` | Final test: nun sakinah | 10 questions | Boss Level |

### 04: Meem sakinah and mushaddadah
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_ikhfa_shafawi.json` | Ikhfa' Shafawi (Labial Concealment) | 8 | Lesson |
| `02_idgham_shafawi.json` | Idgham Shafawi (Labial Merging) | 8 | Lesson |
| `03_izhar_shafawi.json` | Izhar Shafawi (Labial Clear Pronunciation) | 8 | Lesson |
| `04_nun_meem_mushaddadah.json` | Doubled Nun and Meem (Mushaddadah) | 8 | Lesson |
| `05_boss_level_meem.json` | Final test: meem sakinah | 10 questions | Boss Level |

### 05: Rules of madd (part 1)
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_madd_tabii.json` | Natural Madd (Original Madd) | 10 | Lesson |
| `02_madd_awad.json` | Madd al-'Iwad (Substitute Prolongation) | 10 | Lesson |
| `03_madd_badal.json` | Madd al-Badal (Exchange Prolongation) | 10 | Lesson |
| `04_madd_silah_sughra.json` | Madd al-Silah al-Sughra (Minor Connecting Prolongation) | 10 | Lesson |
| `05_boss_level_madd_1.json` | Final test: madd (part 1) | 10 questions | Boss Level |

### 06: Rules of madd (part 2)
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_madd_muttasil.json` | Connected Madd (Madd Muttasil) | 10 | Lesson |
| `02_madd_munfasil_and_kubra.json` | Separated Madd (Madd Munfasil) and Major Connecting Prolongation (Silah Kubra) | 10 | Lesson |
| `03_madd_aaridh_and_leen.json` | Temporary Madd for Stopping ('Arid lil-Sukun) and Leen Madd | 8 | Lesson |
| `04_madd_laazim.json` | Necessary Madd (Madd Lazim) | 8 | Lesson |
| `05_boss_level_madd_2.json` | Final test: madd (part 2) | 10 questions | Boss Level |

### 07: Tafkheem and tarqeeq
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_tafkheem_and_tarqeeq_basics.json` | Basics of Tafkheem and Tarqeeq | 10 | Lesson |
| `02_laam_lafth_aljalalah.json` | The Lam of the Divine Name (Lafz al-Jalalah) | 8 | Lesson |
| `03_raa_tafkheem.json` | Tafkheem of Ra' and Its Cases | 10 | Lesson |
| `04_raa_tarqeeq_and_jawaaz.json` | Tarqeeq of Ra' and Permissible Cases | 8 | Lesson |
| `05_boss_level_tafkheem.json` | Final test: tafkheem and tarqeeq | 10 questions | Boss Level |

### 08: Relationships between letters
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_mutamathilayn.json` | Identical Letters (Al-Mutamathilan) | 8 | Lesson |
| `02_mutajanisayn.json` | Homogeneous Letters (Al-Mutajanisan) | 8 | Lesson |
| `03_mutaqaribayn.json` | Close Letters (Al-Mutaqariban) | 8 | Lesson |
| `04_types_of_relations.json` | Types of Relationships (Small / Large / Absolute) | 8 | Lesson |
| `05_boss_level_relations.json` | Final test: letter relationships | 10 questions | Boss Level |

### 09: Hamzahs and stopping (waqf)
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_hamzat_wasl_verbs.json` | Hamzat al-Wasl in Verbs | 10 | Lesson |
| `02_hamzat_wasl_nouns.json` | Hamzat al-Wasl in Nouns | 10 | Lesson |
| `03_waqf_types.json` | Types of Waqf (Complete / Sufficient / Good / Repulsive) | 10 | Lesson |
| `04_waqf_signs.json` | Waqf Signs in the Mushaf | 10 | Lesson |
| `05_boss_level_waqf.json` | Final test: hamzahs and waqf | 10 questions | Boss Level |

### 10: Al-maqtoo', al-mawsool, and conclusion
| File | Topic | Steps | Kind |
|------|-------|-------|------|
| `01_maqtoo_and_mawsool_basics.json` | Basics of al-Maqtoo' and al-Mawsool | 10 | Lesson |
| `02_taat_al_taneeth.json` | Feminine Ta' Forms (Open / Tied) | 10 | Lesson |
| `03_special_words_and_exceptions.json` | Special Words, Sakt, and Ishmam | 8 | Lesson |
| `04_tajweed_mastery_final.json` | Tajweed Conclusion: Definition, Recitation Levels, and Rulings | 10 | Lesson |
| `05_boss_level_grand_finale.json` | Closing final test | 10 questions | Boss Level |

## Reading the files in code

### Reading a lesson file (`01` to `04`):
```javascript
const lesson = JSON.parse(fs.readFileSync('01_izhar_halqi.json'));
const steps = lesson.steps; // Array of steps (8 in this lesson)

steps.forEach(step => {
  if (step.type === 'concept') {
    // Show the concept card
    console.log(step.title, step.content, step.example);
  } else if (step.type === 'question') {
    // Show the quiz question
    console.log(step.question_text, step.options, step.correct_answer_index);
  }
});
```

### Reading a final test file (`05`):
```javascript
const bossQuestions = JSON.parse(fs.readFileSync('05_boss_level_nun.json'));
// bossQuestions is an Array directly (there is no steps key)

bossQuestions.forEach(q => {
  console.log(q.id, q.question_text, q.options, q.correct_answer_index);
});
```

## Statistics

| Metric | Value |
|--------|-------|
| Folders | 10 |
| Files (Arabic) | 50 JSON files |
| Lesson files | 40 |
| Final test files | 10 |
| Steps per lesson | 8 or 10 (half explanations, half questions) |
| Questions per final test | 10 |
| Total lesson steps | 366 (183 explanations + 183 questions) |
| Total final test questions | 100 |

## Notes

1. **The two file types differ:** lessons (01 to 04) are `{ "steps": [...] }`; the final test (05) is `[...]` directly.
2. **Religious data:** do not change the content of the files without review by a specialist in tajweed.
3. **Narration of Hafs:** all rules and examples follow the narration of Hafs from 'Asim, the most widespread narration in the Arab world.
4. **The order is cumulative:** the folders are ordered for teaching, and each builds on the one before it. Do not change the order.
