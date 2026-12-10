# 🧠 Empfohlene Algorithmen für Koran-Quiz- und Wiederholungssysteme
## (Recommended Quranic Quiz & Retention Algorithms for Developers)

> ⚠️ **Wichtiger Hinweis für Entwickler (Important Developer Notice):**  
> Die in diesem Dokument vorgestellten Algorithmen, Formeln und Codebeispiele sind **unverbindliche Standardvorschläge**, die Entwicklern als Orientierung beim Aufbau intelligenter Quiz- und Wiederholungsfunktionen in ihren Koran-Anwendungen dienen sollen.  
> **Diese Modelle entsprechen nicht den internen oder proprietären Algorithmen der App HEQ Werdk**, sondern sind offene Lösungsvorschläge zur optimalen Nutzung der Daten und Knoten der Koran-Oase (`quran_oasis`).

---

## 🎯 Einführung
Die Koran-Oase (`quran_oasis`) umfasst **1.135 interaktive Knoten** und **13.188 Lernaktivitäten** über den gesamten Edlen Koran (114 Suren in 30 Dschuz'). Um diese Daten für eine intelligente Prüfungs- und Hifz-Wiederholungserfahrung zu nutzen, empfehlen wir Entwicklern eine oder beide der folgenden Algorithmen:

1. **Erster Algorithmus:** Adaptives verteiltes Lernen (Adaptive Spaced Repetition) zur Planung von Wiederholungen und Festigung des Auswendiggelernten.
2. **Zweiter Algorithmus:** Adaptiver Quiz- und Distraktor-Generator (Adaptive Quiz & Distractor Generator) für faire, dynamische Tests unter strikter Einhaltung der religiösen Vorgabe (**absolutes Verbot der Wortvertauschung im Edlen Koran**).

---

## 1. Erster empfohlener Algorithmus: Adaptives verteiltes Lernen (Quranic Spaced Repetition)

### 📌 Theoretischer Ansatz
Dieser Algorithmus passt das bekannte **SuperMemo (SM-2)**-Verfahren an die Besonderheiten des Koranauswendiglernens an: Auf Basis der Vergessenskurve (Forgetting Curve) wird der optimale Wiederholungszeitpunkt für jeden Koran-Knoten (`nodeId`) berechnet, wobei eine Obergrenze von 30 Tagen gilt (um die regelmäßige Pflege und monatliche Vollendung des Korans gemäß der prophetischen Leitung sicherzustellen).

### 📐 Empfohlene Berechnungsformeln
Nach Abschluss einer Wiederholung oder Prüfung eines Koran-Knotens wird die Leistung mit einer Note \(q\) von 0 bis 5 bewertet (5 = sichere Beherrschung ohne Zögern, 0 = vollständiges Stocken):

1. **Aktualisierung des Leichtigkeitsfaktors (Ease Factor – \(EF\)):**
   \[
   EF' = \max\left(1.3, \; EF + \left(0.1 - (5 - q) \times (0.08 + (5 - q) \times 0.02)\right)\right)
   \]
2. **Berechnung des nächsten Intervalls in Tagen (\(I\)):**
   - Bei \(q < 3\) (nicht sicher beherrscht): sofortige Neuanplanung:
     \[
     \text{Repetitions} = 0, \quad I = 1
     \]
   - Bei \(q \ge 3\) (sicher beherrscht):
     - Erstes Mal (\(n = 1\)): \(I_1 = 1 \text{ Tag}\)
     - Zweites Mal (\(n = 2\)): \(I_2 = 3 \text{ Tage}\)
     - Weitere Male (\(n > 2\)):
       \[
       I_n = \min\left(30, \; \text{round}(I_{n-1} \times EF')\right)
       \]

### 💻 Beispielimplementierung in Dart (Flutter)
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
        // Obergrenze für Koran-Hifz: keinen Vers länger als 30 Tage ohne Wiederholung lassen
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

---

## 2. Zweiter empfohlener Algorithmus: Adaptiver Quiz-Generator (Adaptive Quiz Generator)

### 📌 Theoretischer Ansatz
Bei der Prüfung des Auswendiglernens eines Knotens oder einer Sure sollten kluge, kontextnahe Ablenkungsoptionen (Distractors) erzeugt werden, unter strikter Beachtung folgender Grundsätze:
1. **Wahrung der Heiligkeit des Korans:** Das Mischen oder Vertauschen von Versen und Wörtern ist strikt untersagt (No Scrambled Sentences).
2. **Intelligente Ablenkungsoptionen (Smart Distractors):** Statt zufälliger, kontextfremder Wörter wählt der Algorithmus Distraktoren aus:
   - Wörtern mit ähnlicher Struktur oder Schreibweise aus derselben Sure oder demselben Hizb-Viertel.
   - Ähnlichen Versschlüssen (z. B. „عَلِيمٌ حَكِيمٌ“ gegenüber „حَكِيمٌ عَلِيمٌ“ oder „غَفُورٌ رَحِيمٌ“).
   - Versanfängen benachbarter Verse derselben Sure bei Fragen zum nächsten Vers.

### 📐 Ablauf des empfohlenen Algorithmus
1. **Analyse des Leistungsniveaus (Skill Level):**
   - **Anfänger (Beginner):** Lücken beschränken sich auf Versschlüsse und markante Wörter, mit nur 3 Antwortoptionen.
   - **Fortgeschritten (Intermediate):** Lücken in der Versmitte mit Optionen aus derselben Sure.
   - **Profi (Advanced):** Lücken bei feinen wörtlichen Ähnlichkeiten (Mutaschābihāt) mit sehr naheliegenden grammatischen und orthografischen Optionen.
2. **Dynamische Fragengenerierung aus der Knoten-JSON-Datei:**
   - Einlesen des Arrays `activities` aus dem Knoten (`node_xxx.json`).
   - Extraktion der Zielfrage und Trennung der richtigen Antwort.
   - Laden der alternativen Wörter aus dem `options`-Array des Knotens oder benachbarter Knoten.

### 💻 Beispielimplementierung in TypeScript / JavaScript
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
    // Antwortoptionen neutral mischen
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

## 💡 Weitere Empfehlungen für Entwickler (Best Practices)
1. **Lokale Zwischenspeicherung (Offline First):** Es empfiehlt sich, die Knotendaten beim ersten Abruf lokal zu speichern (z. B. mit SQLite oder Hive in Flutter), damit Wiederholungen und Tests auch offline funktionieren.
2. **Tafsīr-Einblendung bei Fehlern:** Macht der Nutzer bei einem Vers einen Fehler, sollte der Tafsīr dieses Verses über die gewählte API angeboten werden, um die Bedeutung vor dem nächsten Versuch zu festigen.
3. **Motivation ohne Überforderung:** Ein Punktesystem und tägliche Lernserien (Daily Streaks) unterstützen den Nutzer dabei, sein tägliches Pensum beständig einzuhalten.
