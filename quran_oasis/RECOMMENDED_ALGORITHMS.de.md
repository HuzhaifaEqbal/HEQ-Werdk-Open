# Vorschläge für Quiz- und Wiederholungsalgorithmen

Die Algorithmen, Formeln und Codebeispiele in dieser Datei sind Vorschläge für Entwickler, die auf Grundlage der Koran-Oase (`quran_oasis`) Quizze und Wiederholungspläne bauen. Es sind nicht die Algorithmen, die in der App HEQ Werdk verwendet werden. Sie können sie als Ausgangspunkt nehmen und frei verändern.

## Einführung

Die Koran-Oase umfasst 1.137 Knoten und 13.138 Übungen für den gesamten Mushaf (114 Suren in 30 Dschuzʾ). Hier werden zwei Algorithmen beschrieben:

1. **Verteiltes Wiederholen (Spaced Repetition)**, um Wiederholungen zu planen und das Gelernte zu festigen.
2. **Erzeugung von Quizfragen und Distraktoren**, um aus den Knotendaten faire Quizze zu bauen, ohne die Wörter des Korans zu vertauschen.

## 1. Verteiltes Wiederholen

### Idee

Grundlage ist der bekannte Algorithmus SuperMemo (SM-2), angepasst an das Auswendiglernen des Korans. Er berechnet anhand der Vergessenskurve den nächsten Wiederholungstermin für jeden Knoten (`nodeId`). Das Intervall ist auf 30 Tage begrenzt, damit jeder Teil mindestens einmal im Monat wiederholt wird, entsprechend der prophetischen Anleitung, den Koran regelmäßig zu vollenden.

### Formeln

Nach einer Wiederholung oder einem Quiz zu einem Knoten erhält die Leistung eine Note $q$ von 0 bis 5 (5 = sicher und ohne Zögern, 0 = nicht abrufbar).

1. **Neuer Leichtigkeitsfaktor ($EF$):**
   $$
   EF' = \max\left(1.3, \; EF + \left(0.1 - (5 - q) \times (0.08 + (5 - q) \times 0.02)\right)\right)
   $$
2. **Nächstes Intervall in Tagen ($I$):**
   - Wenn $q < 3$ (noch nicht sicher), beginnt die Zählung von vorn:
     $$
     \text{Repetitions} = 0, \quad I = 1
     $$
   - Wenn $q \ge 3$ (sicher):
     - Erstes Mal ($n = 1$): $I_1 = 1$ Tag
     - Zweites Mal ($n = 2$): $I_2 = 3$ Tage
     - Danach ($n > 2$):
       $$
       I_n = \min\left(30, \; \text{round}(I_{n-1} \times EF')\right)
       $$

### Beispiel in Dart (Flutter)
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

  /// Empfohlener Algorithmus zur Aktualisierung des Wiederholungsplans eines Koran-Knotens
  void calculateNextReview(int qualityGrade) {
    // qualityGrade: von 0 bis 5
    assert(qualityGrade >= 0 && qualityGrade <= 5);

    if (qualityGrade < 3) {
      // Bei Unsicherheit für den nächsten Tag neu einplanen
      repetitions = 0;
      intervalDays = 1;
    } else {
      if (repetitions == 0) {
        intervalDays = 1;
      } else if (repetitions == 1) {
        intervalDays = 3;
      } else {
        intervalDays = (intervalDays * easeFactor).round();
        // Obergrenze: keinen Vers länger als 30 Tage ohne Wiederholung lassen
        if (intervalDays > 30) intervalDays = 30;
      }
      repetitions += 1;
    }

    // Neuen Leichtigkeitsfaktor berechnen
    easeFactor = easeFactor + (0.1 - (5 - qualityGrade) * (0.08 + (5 - qualityGrade) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    nextReviewDate = DateTime.now().add(Duration(days: intervalDays));
  }
}
```

## 2. Erzeugung von Quizfragen und Distraktoren

### Idee

Wenn ein Lernender zu einem Knoten oder einer Sure geprüft wird, sollten die falschen Antworten (Distraktoren) nah genug an der richtigen liegen, damit die Prüfung aussagekräftig ist. Dabei gelten zwei Regeln:

1. **Achtung vor dem Korantext:** Verse und Wörter werden nie gemischt oder vertauscht.
2. **Sinnvolle Distraktoren:** Statt zufälliger, unpassender Wörter stammen die Distraktoren aus:
   - Wörtern mit ähnlichem Muster oder ähnlicher Schreibung aus derselben Sure oder demselben Viertel (Rubʿ);
   - ähnlichen Versschlüssen (zum Beispiel `"عَلِيمٌ حَكِيمٌ"` und `"حَكِيمٌ عَلِيمٌ"` oder `"غَفُورٌ رَحِيمٌ"`);
   - den Anfängen benachbarter Verse derselben Sure, bei Fragen zum nächsten Vers.

### Schritte

1. **Schwierigkeit nach dem Niveau des Lernenden wählen:**
   - **Anfänger:** Lücken nur an Versschlüssen und markanten Wörtern, mit 3 Optionen.
   - **Mittelstufe:** Lücken in der Versmitte, mit Optionen aus derselben Sure.
   - **Fortgeschritten:** Lücken an feinen wörtlichen Ähnlichkeiten (Mutaschābihāt), mit Optionen, die sich in Grammatik und Schreibung sehr ähneln.
2. **Fragen aus der Knotendatei bauen:**
   - Das Array `activities` des Knotens (`node_xxx.json`) einlesen.
   - Jede Frage mit ihrer richtigen Antwort übernehmen.
   - Die übrigen Optionen aus dem Array `options` des Knotens oder benachbarter Knoten nehmen.

### Beispiel in TypeScript / JavaScript

`QuizActivity` ist hier ein Modell der App. Die Übungen des Knotens (`fill_in_the_blank`, `next_ayah`, `next_ayah_sequence`) müssen zuerst darauf abgebildet werden.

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
 * Empfohlene Funktion zur Erzeugung von Quiz-Aktivitäten aus einem Koran-Oase-Knoten
 */
export function buildAdaptiveQuiz(
  activities: QuizActivity[],
  maxQuestions: number = 5
): GeneratedQuestion[] {
  // 1. Aktivitäten mischen und ausgewogene Stichprobe auswählen
  const selected = [...activities]
    .sort(() => Math.random() - 0.5)
    .slice(0, maxQuestions);

  // 2. Fragen aufbereiten und nur die Antwortoptionen mischen (ohne den Verstext anzutasten)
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

Gemischt wird nur die Reihenfolge der Antwortoptionen; der Verstext wird nie verändert.

## Weitere Hinweise

1. **Offline arbeiten:** Speichern Sie die Knoten nach dem ersten Abruf lokal (zum Beispiel mit SQLite oder Hive in Flutter), damit Wiederholungen und Quizze auch ohne Verbindung funktionieren.
2. **Tafsīr nach einem Fehler zeigen:** Wenn ein Lernender bei einem Vers einen Fehler macht, bieten Sie vor dem nächsten Versuch den Tafsīr dieses Verses aus Ihrer gewählten API an, damit die Bedeutung das Behalten stützt.
3. **Gleichmäßige Motivation:** Punkte und tägliche Serien (Streaks) können Lernenden helfen, ihr tägliches Pensum beizubehalten.
