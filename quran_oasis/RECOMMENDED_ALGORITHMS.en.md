# Recommended Quranic Quiz & Retention Algorithms for Developers

> **Important Developer Notice:**  
> The algorithms, formulas, and code samples presented in this document are **standard illustrative suggestions** offered to developers for building smart quiz engines and interactive review scheduling in Quranic applications.  
> **These models do not represent or match the internal proprietary algorithms of the HEQ Werdk application**; rather, they are open reference solutions for making full use of the Quran Oasis (`quran_oasis`) node dataset.

---

## Introduction

Quran Oasis (`quran_oasis`) contains **1,135 interactive nodes** and **13,188 educational activities** covering the complete Noble Mushaf (114 Surahs distributed across 30 Ajzaa). To leverage this data for an intelligent testing and memorization-retention experience, we recommend implementing one or both of the following algorithms:

1. **Algorithm 1:** Adaptive Spaced Repetition for scheduling reviews and strengthening memorization.
2. **Algorithm 2:** Adaptive Quiz & Smart Distractor Generator for creating fair, dynamic quizzes while strictly upholding the Islamic legal rule (**strictly prohibiting the scrambling of Quranic words**).

---

## 1. Recommended Algorithm 1: Quranic Spaced Repetition

### Conceptual Overview

This algorithm adapts the well-known **SuperMemo (SM-2)** algorithm to fit the unique nature of Quran memorization. It uses the forgetting curve to calculate the optimal review date for each Quranic node (`nodeId`), while capping the maximum interval at 30 days (to ensure regular monthly revision and completion of the Quran in line with Prophetic guidance).

### Suggested Formulas

When the user completes reviewing or testing a Quranic node, their performance is graded with a score $q$ from 0 to 5 (where 5 = complete mastery without hesitation, 0 = complete difficulty):

1. **Update Ease Factor ($EF$):**
   $$
   EF' = \max\left(1.3, \; EF + \left(0.1 - (5 - q) \times (0.08 + (5 - q) \times 0.02)\right)\right)
   $$
2. **Calculate Next Interval in Days ($I$):**
   - If $q < 3$ (not yet mastered), reset repetition immediately:
     $$
     \text{Repetitions} = 0, \quad I = 1
     $$
   - If $q \ge 3$ (mastered):
     - First time ($n = 1$): $I_1 = 1 \text{ day}$
     - Second time ($n = 2$): $I_2 = 3 \text{ days}$
     - Subsequent times ($n > 2$):
       $$
       I_n = \min\left(30, \; \text{round}(I_{n-1} \times EF')\right)
       $$

### Dart (Flutter) Reference Implementation
```dart
class QuranReviewItem {
  final String nodeId;
  int repetitions;
  double easeFactor;
  int intervalDays;
  DateTime nextReviewDate;

  QuranReviewItem({
    required this.nodeId,
    this.repetitions = 0,
    this.easeFactor = 2.5,
    this.intervalDays = 0,
    required this.nextReviewDate,
  });

  /// Suggested algorithm to update the review schedule of a Quranic node
  void calculateNextReview(int qualityGrade) {
    // qualityGrade: from 0 to 5
    assert(qualityGrade >= 0 && qualityGrade <= 5);

    if (qualityGrade < 3) {
      // Reschedule for the next day upon difficulty
      repetitions = 0;
      intervalDays = 1;
    } else {
      if (repetitions == 0) {
        intervalDays = 1;
      } else if (repetitions == 1) {
        intervalDays = 3;
      } else {
        intervalDays = (intervalDays * easeFactor).round();
        // Quran retention cap: do not leave any ayah unreviewed for more than 30 days
        if (intervalDays > 30) intervalDays = 30;
      }
      repetitions += 1;
    }

    // Calculate new ease factor
    easeFactor = easeFactor + (0.1 - (5 - qualityGrade) * (0.08 + (5 - qualityGrade) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    nextReviewDate = DateTime.now().add(Duration(days: intervalDays));
  }
}
```

---

## 2. Recommended Algorithm 2: Adaptive Quiz & Distractor Generator

### Conceptual Overview

When testing a user's memorization of a node or Surah, smart and accurate distractors should be generated while strictly observing the following Islamic legal rules:

1. **Upholding the Sanctity of the Quran:** Mixing or scrambling ayahs is strictly forbidden (No Scrambled Sentences).
2. **Smart Distractors:** Rather than inserting unrelated random words, the algorithm selects distractors from:
   - Words with similar morphological weight or script from the same Surah or quarter (rub').
   - Similar ayah endings (e.g., `"عَلِيمٌ حَكِيمٌ"` vs. `"حَكِيمٌ عَلِيمٌ"` or `"غَفُورٌ رَحِيمٌ"`).
   - Openings of neighboring ayahs in the same Surah for next-ayah recall questions.

### Suggested Workflow

1. **Analyze the User's Skill Level:**
   - **Beginner:** Blanks are limited to ayah endings and distinctive words, with 3 options only.
   - **Intermediate:** Blanks in the middle of ayahs, with options drawn from the same Surah.
   - **Advanced:** Blanks targeting subtle verbal similarities (mutashabihat), with options very close in grammatical inflection and script.
2. **Dynamically Generate Questions from the Node JSON File:**
   - Read the `activities` array inside the node (`node_xxx.json`).
   - Extract the target question and separate the correct answer.
   - Pull alternative words from the attached `options` array in the node or from adjacent nodes.

### TypeScript / JavaScript Reference Implementation
```typescript
interface QuizActivity {
  id: string;
  type: 'fill_blank' | 'next_ayah';
  prompt: string;
  correctAnswer: string;
  options: string[];
}

interface GeneratedQuestion {
  questionId: string;
  type: string;
  prompt: string;
  shuffledOptions: string[];
  correctAnswerIndex: number;
}

/**
 * Suggested function to generate and prepare quiz activities from a Quran Oasis node
 */
export function buildAdaptiveQuiz(
  activities: QuizActivity[],
  maxQuestions: number = 5
): GeneratedQuestion[] {
  // 1. Shuffle activities and select a balanced random sample
  const selected = [...activities]
    .sort(() => Math.random() - 0.5)
    .slice(0, maxQuestions);

  // 2. Format each question and shuffle only the answer options (without altering ayah text)
  return selected.map((act, index) => {
    const uniqueOptions = Array.from(new Set([act.correctAnswer, ...act.options]));
    const shuffled = uniqueOptions.sort(() => Math.random() - 0.5);

    return {
      questionId: `q_${index + 1}_${act.id}`,
      type: act.type,
      prompt: act.prompt,
      shuffledOptions: shuffled,
      correctAnswerIndex: shuffled.indexOf(act.correctAnswer),
    };
  });
}
```

---

## Additional Developer Best Practices

1. **Offline-First Local Caching:** Cache Quranic node data locally (using SQLite or Hive in Flutter) on first fetch so reviews and quizzes work seamlessly offline.
2. **Link Tafseer on Mistakes:** When a user misses a question on a particular ayah, offer to display its Tafseer from the chosen API to reinforce meaning before retrying.
3. **Balanced Motivation:** Use points and daily streaks to encourage consistent daily Quran recitation and revision.
