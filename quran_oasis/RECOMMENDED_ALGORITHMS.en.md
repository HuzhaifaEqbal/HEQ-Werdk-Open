# Suggested quiz and review algorithms

The algorithms, formulas and code in this file are suggestions for developers who build quizzes and review schedules on top of Quran Oasis (`quran_oasis`). They are not the algorithms used inside the HEQ Werdk app. Use them as a starting point and change them freely.

## Introduction

Quran Oasis has 1,137 nodes and 13,138 activities covering the whole Mushaf (114 surahs in 30 ajzaa). Two algorithms are described here:

1. **Spaced repetition**, to schedule reviews and keep what has been memorized.
2. **Quiz and distractor generation**, to build fair quizzes from the node data without scrambling the words of the Quran.

## 1. Spaced repetition

### Idea

This is the well-known SuperMemo (SM-2) algorithm, adapted to Quran memorization. It uses the forgetting curve to compute the next review date of each node (`nodeId`). The interval is capped at 30 days, so that every part is reviewed at least once a month, in line with the Prophetic guidance on completing the Quran regularly.

### Formulas

After a review or quiz on a node, the learner's performance gets a grade $q$ from 0 to 5 (5 = perfect recall without hesitation, 0 = could not recall).

1. **New ease factor ($EF$):**
   $$
   EF' = \max\left(1.3, \; EF + \left(0.1 - (5 - q) \times (0.08 + (5 - q) \times 0.02)\right)\right)
   $$
2. **Next interval in days ($I$):**
   - If $q < 3$ (not yet memorized), start again:
     $$
     \text{Repetitions} = 0, \quad I = 1
     $$
   - If $q \ge 3$ (memorized):
     - First time ($n = 1$): $I_1 = 1 \text{ day}$
     - Second time ($n = 2$): $I_2 = 3 \text{ days}$
     - Later ($n > 2$):
       $$
       I_n = \min\left(30, \; \text{round}(I_{n-1} \times EF')\right)
       $$

### Dart (Flutter) example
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

## 2. Quiz and distractor generation

### Idea

When testing a learner on a node or a surah, the wrong options (distractors) should be close enough to be a real test. Two rules apply:

1. **Respect for the Quran text:** ayahs and words are never mixed or scrambled.
2. **Meaningful distractors:** instead of random unrelated words, take distractors from:
   - words of similar pattern or spelling from the same surah or quarter (rub');
   - similar ayah endings (for example `"عَلِيمٌ حَكِيمٌ"` and `"حَكِيمٌ عَلِيمٌ"` or `"غَفُورٌ رَحِيمٌ"`);
   - the openings of nearby ayahs in the same surah, for next-ayah questions.

### Steps

1. **Choose the difficulty from the learner's level:**
   - **Beginner:** blanks only at ayah endings and distinctive words, with 3 options.
   - **Intermediate:** blanks in the middle of ayahs, with options from the same surah.
   - **Advanced:** blanks at fine verbal similarities (mutashabihat), with options very close in grammar and spelling.
2. **Build the questions from the node file:**
   - Read the `activities` array of the node (`node_xxx.json`).
   - Take each question and its correct answer.
   - Take the other options from the node's `options` array or from nearby nodes.

### TypeScript / JavaScript example

`QuizActivity` below is an app-side model. Map the node activities (`fill_in_the_blank`, `next_ayah`, `next_ayah_sequence`) to it first.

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

Only the order of the answer options is shuffled; the ayah text is never changed.

## Other tips

1. **Work offline:** store the nodes locally after the first download (for example with SQLite or Hive in Flutter), so reviews and quizzes also work without a connection.
2. **Show the tafseer after a mistake:** when a learner gets an ayah wrong, offer its tafseer from your chosen API before the next try, so the meaning helps the memory.
3. **Keep motivation steady:** points and daily streaks can help learners keep up their daily portion.
