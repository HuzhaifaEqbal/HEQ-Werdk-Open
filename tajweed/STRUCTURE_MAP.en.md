# 🗺️ Tajweed Track Map & Curriculum — HEQ Werdk
## (Tajweed Curriculum Structure Map & Interactive Node Registry)

> ### 📌 File Functions & Scope:
> * **Map of the Ten Tajweed Modules:** From the principles of tajweed, articulation points (makharij), characteristics (sifat), and rules of nun and meem through stopping (waqf) and starting (ibtida').
> * **Structure of the 50 JSON Files:** Documenting each lesson and classifying the instructional files and Boss Level exams for every section.
> * **Micro-learning Standards for Tajweed:** Alternating between concept, Quranic textual example, and applied question.
> * **Target Audience:** Backend engineers, frontend developers, and Quranic curriculum designers.

---

## 📁 Root Path
```
heq_werdk_backend/data/tajweed/
```

---

## 🏗️ General Directory Structure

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

Each folder contains **5 JSON files**:
- `01_*.json` → `04_*.json` : Micro-learning lessons (converted)
- `05_boss_level_*.json` : Comprehensive final exam (unmodified)

---

## 📐 Lesson File Schema (`01` → `04`)

> **Micro-learning pattern** — Each file = 10 steps (5 explanations + 5 questions)

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Concept title",
      "content": "Accurate scholarly explanation of the concept",
      "example": "Quranic or applied example"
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

### Schema Rules:
| Field | Type | Description |
|-------|------|-------------|
| `steps` | `Array` | Array of steps (10 items) |
| `type` | `"concept"` or `"question"` | Step type |
| `title` | `String` | Concept card title (for `concept` only) |
| `content` | `String` | Scholarly explanation text (for `concept` only) |
| `example` | `String` | Quranic or applied example (for `concept` only) |
| `question_type` | `"multiple_choice"` | Question type (for `question` only) |
| `question_text` | `String` | Question text (for `question` only) |
| `options` | `Array[String]` | 4 options (for `question` only) |
| `correct_answer_index` | `Number (0-3)` | Index of the correct option (for `question` only) |
| `explanation` | `String` | Explanation of the correct answer (for `question` only) |

---

## 📐 Boss Level File Schema (`05`)

> **Final Exam** — Unmodified — Contains 10 questions with a different structure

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

> ⚠️ **Developer Note:** Boss files are parsed directly as an `Array` (there is no root object), whereas lesson files are parsed as an `Object` containing a `steps` key.

---

## 📚 Complete File List (50 Files)

### 📂 01 — Basics of Tajweed and Articulation Points of Letters
| File | Topic | Type |
|------|-------|------|
| `01_intro_and_importance.json` | Introduction to Tajweed and Its Importance | Micro-learning |
| `02_makharij_jawf_halq.json` | Articulation Points of al-Jawf and the Throat | Micro-learning |
| `03_makharij_lisan.json` | Articulation Points of the Tongue | Micro-learning |
| `04_makharij_shafatain_khayshum.json` | Articulation Points of the Lips and al-Khayshum | Micro-learning |
| `05_boss_level_makharij.json` | 🏆 Final Articulation Points Exam | Boss Level |

### 📂 02 — Characteristics of Letters
| File | Topic | Type |
|------|-------|------|
| `01_sifat_intro.json` | Introduction to Characteristics (Sifat) | Micro-learning |
| `02_sifat_with_opposites.json` | Characteristics with Opposites | Micro-learning |
| `03_sifat_without_opposites_1.json` | Characteristics Without Opposites (Part 1) | Micro-learning |
| `04_sifat_without_opposites_2.json` | Characteristics Without Opposites (Part 2) | Micro-learning |
| `05_boss_level_sifat.json` | 🏆 Final Characteristics Exam | Boss Level |

### 📂 03 — Nun Sakinah and Tanween
| File | Topic | Type |
|------|-------|------|
| `01_izhar_halqi.json` | Izhar Halqi (Clear Throat Pronunciation) | Micro-learning |
| `02_idgham.json` | Idgham (With and Without Ghunnah) | Micro-learning |
| `03_iqlab.json` | Iqlab (Conversion) | Micro-learning |
| `04_ikhfa_haqiqi.json` | Ikhfa' Haqiqi (Real Concealment) | Micro-learning |
| `05_boss_level_nun.json` | 🏆 Final Nun Sakinah Exam | Boss Level |

### 📂 04 — Meem Sakinah and Mushaddadah
| File | Topic | Type |
|------|-------|------|
| `01_ikhfa_shafawi.json` | Ikhfa' Shafawi (Labial Concealment) | Micro-learning |
| `02_idgham_shafawi.json` | Idgham Shafawi (Labial Merging) | Micro-learning |
| `03_izhar_shafawi.json` | Izhar Shafawi (Labial Clear Pronunciation) | Micro-learning |
| `04_nun_meem_mushaddadah.json` | Doubled Nun and Meem (Mushaddadah) | Micro-learning |
| `05_boss_level_meem.json` | 🏆 Final Meem Sakinah Exam | Boss Level |

### 📂 05 — Rules of Madd (Part 1)
| File | Topic | Type |
|------|-------|------|
| `01_madd_tabii.json` | Natural Madd (Original Madd) | Micro-learning |
| `02_madd_awad.json` | Madd al-'Iwad (Substitute Prolongation) | Micro-learning |
| `03_madd_badal.json` | Madd al-Badal (Exchange Prolongation) | Micro-learning |
| `04_madd_silah_sughra.json` | Madd al-Silah al-Sughra (Minor Connecting Prolongation) | Micro-learning |
| `05_boss_level_madd_1.json` | 🏆 Madd Exam (Part 1) | Boss Level |

### 📂 06 — Rules of Madd (Part 2)
| File | Topic | Type |
|------|-------|------|
| `01_madd_muttasil.json` | Connected Madd (Madd Muttasil) | Micro-learning |
| `02_madd_munfasil_and_kubra.json` | Separated Madd (Madd Munfasil) and Major Connecting Prolongation (Silah Kubra) | Micro-learning |
| `03_madd_aaridh_and_leen.json` | Temporary Madd for Stopping ('Arid lil-Sukun) and Leen Madd | Micro-learning |
| `04_madd_laazim.json` | Necessary Madd (Madd Lazim) | Micro-learning |
| `05_boss_level_madd_2.json` | 🏆 Madd Exam (Part 2) | Boss Level |

### 📂 07 — Tafkheem and Tarqeeq
| File | Topic | Type |
|------|-------|------|
| `01_tafkheem_and_tarqeeq_basics.json` | Basics of Tafkheem and Tarqeeq | Micro-learning |
| `02_laam_lafth_aljalalah.json` | The Lam of the Divine Name (Lafz al-Jalalah) | Micro-learning |
| `03_raa_tafkheem.json` | Tafkheem of Ra' and Its Cases | Micro-learning |
| `04_raa_tarqeeq_and_jawaaz.json` | Tarqeeq of Ra' and Permissible Cases | Micro-learning |
| `05_boss_level_tafkheem.json` | 🏆 Tafkheem and Tarqeeq Exam | Boss Level |

### 📂 08 — Relationships Between Letters
| File | Topic | Type |
|------|-------|------|
| `01_mutamathilayn.json` | Identical Letters (Al-Mutamathilan) | Micro-learning |
| `02_mutajanisayn.json` | Homogeneous Letters (Al-Mutajanisan) | Micro-learning |
| `03_mutaqaribayn.json` | Close Letters (Al-Mutaqariban) | Micro-learning |
| `04_types_of_relations.json` | Types of Relationships (Small / Large / Absolute) | Micro-learning |
| `05_boss_level_relations.json` | 🏆 Final Letter Relationships Exam | Boss Level |

### 📂 09 — Hamzahs and Stopping (Waqf)
| File | Topic | Type |
|------|-------|------|
| `01_hamzat_wasl_verbs.json` | Hamzat al-Wasl in Verbs | Micro-learning |
| `02_hamzat_wasl_nouns.json` | Hamzat al-Wasl in Nouns | Micro-learning |
| `03_waqf_types.json` | Types of Waqf (Complete / Sufficient / Good / Repulsive) | Micro-learning |
| `04_waqf_signs.json` | Waqf Signs in the Mushaf | Micro-learning |
| `05_boss_level_waqf.json` | 🏆 Hamzahs and Waqf Exam | Boss Level |

### 📂 10 — Al-Maqtoo', al-Mawsool, and Conclusion
| File | Topic | Type |
|------|-------|------|
| `01_maqtoo_and_mawsool_basics.json` | Basics of al-Maqtoo' and al-Mawsool | Micro-learning |
| `02_taat_al_taneeth.json` | Feminine Ta' Forms (Open / Tied) | Micro-learning |
| `03_special_words_and_exceptions.json` | Special Words, Sakt, and Ishmam | Micro-learning |
| `04_tajweed_mastery_final.json` | Tajweed Conclusion: Definition, Recitation Levels, and Rulings | Micro-learning |
| `05_boss_level_grand_finale.json` | 🏆 Grand Finale Exam | Boss Level |

---

## ⚙️ How to Read in Code

### Reading a Standard Lesson File (`01` → `04`):
```javascript
const lesson = JSON.parse(fs.readFileSync('01_izhar_halqi.json'));
const steps = lesson.steps; // Array of 10 steps

steps.forEach(step => {
  if (step.type === 'concept') {
    // Display explanation card
    console.log(step.title, step.content, step.example);
  } else if (step.type === 'question') {
    // Display quiz question
    console.log(step.question_text, step.options, step.correct_answer_index);
  }
});
```

### Reading a Boss Level File (`05`):
```javascript
const bossQuestions = JSON.parse(fs.readFileSync('05_boss_level_nun.json'));
// bossQuestions is a direct Array (no steps key)

bossQuestions.forEach(q => {
  console.log(q.id, q.question_text, q.options, q.correct_answer_index);
});
```

---

## 📊 Statistics

| Metric | Value |
|--------|-------|
| Total folders | 10 folders |
| Total files | 50 JSON files |
| Micro-learning files | 40 files |
| Boss Level files | 10 files |
| Steps per lesson | 10 steps (5 explanations + 5 questions) |
| Questions per Boss | 10 questions |
| Total lesson steps | 400 steps |
| Total Boss questions | 100 questions |

---

## ⚠️ Important Developer Notes

> **1. Structure differs between the two file types:**
> - Lessons (01–04): `{ "steps": [...] }` → Object with a `steps` key
> - Boss (05): `[...]` → Direct Array with no root Object

> **2. Sensitive religious data:**
> Do not manually edit file contents without review by a specialist in the science of tajweed.

> **3. Narration of Hafs:**
> All rules and examples are based on the narration of Hafs from 'Asim (the most widespread narration in the Arab world).

> **4. Logical cumulative order:**
> Folders are ordered pedagogically — each folder builds upon the previous one. Do not change the order.

---

*Last updated: September 2026*
