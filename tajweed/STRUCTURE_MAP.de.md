# Tajweed: Strukturkarte

Diese Datei beschreibt die zehn Tajweed-Module, von den Grundlagen des Tajweed, den Artikulationsorten (Makharij), den Eigenschaften (Sifat) und den Regeln von Nun und Mim bis hin zu Waqf und Ibtida, sowie den Aufbau der 50 JSON-Dateien: die Lektionsdateien und die Abschlussprüfung (Boss Level) jedes Moduls.

## Ordner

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

Jeder Ordner enthält **5 JSON-Dateien** auf Arabisch (daneben die Übersetzungen `.en.json`, `.de.json` und `.ru.json`):
- `01_*.json` bis `04_*.json`: kurze Lektionen
- `05_boss_level_*.json`: die Abschlussprüfung des Moduls

## Lektionsdateien (01 bis 04)

Jede Lektionsdatei hat 8 oder 10 Schritte, in denen Erklärungskarten und Fragen abwechseln (je 4 oder 5).

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Titel des Konzepts",
      "content": "Präzise wissenschaftliche Erklärung des Konzepts",
      "example": "Quranisches oder praktisches Beispiel",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "Die Frage",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correct_answer_index": 0,
      "explanation": "Erklärung der richtigen Antwort"
    }
  ]
}
```

### Felder
| Feld | Typ | Beschreibung |
|------|-----|--------------|
| `steps` | `Array` | Array der Schritte (8 oder 10 Elemente) |
| `type` | `"concept"` oder `"question"` | Typ des Schritts |
| `title` | `String` | Titel der Konzeptkarte (nur bei `concept`) |
| `content` | `String` | Wissenschaftlicher Erklärungstext (nur bei `concept`) |
| `example` | `String` | Quranisches oder praktisches Beispiel (nur bei `concept`) |
| `audio_example` | `String` | URL eines Audioausschnitts der Rezitation (nur bei `concept`) |
| `question_type` | `"multiple_choice"` | Fragetyp (nur bei `question`) |
| `question_text` | `String` | Fragetext (nur bei `question`) |
| `options` | `Array[String]` | 4 Antwortmöglichkeiten (nur bei `question`) |
| `correct_answer_index` | `Number (0-3)` | Index der richtigen Antwort (nur bei `question`) |
| `explanation` | `String` | Erklärung der richtigen Antwort (nur bei `question`) |

## Abschlussprüfungen (05)

Jede Abschlussprüfung enthält 10 Fragen, in einer anderen Struktur als die Lektionsdateien:

```json
[
  {
    "id": "q_unique_id",
    "type": "multiple_choice",
    "question_text": "Die Frage",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correct_answer_index": 0,
    "explanation": "Erklärung der Antwort"
  }
]
```

> **Für Entwickler:** Abschlussprüfungen werden direkt als `Array` gelesen (es gibt kein übergeordnetes Objekt), Lektionsdateien dagegen als `Object` mit dem Schlüssel `steps`.

## Dateiliste (50 Dateien)

### 01: Grundlagen des Tajweed und Artikulationsorte der Buchstaben
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_intro_and_importance.json` | Einführung in den Tajweed und seine Bedeutung | 10 | Lektion |
| `02_makharij_jawf_halq.json` | Artikulationsorte von Dschawf und Halq | 10 | Lektion |
| `03_makharij_lisan.json` | Artikulationsorte der Zunge (Lisan) | 10 | Lektion |
| `04_makharij_shafatain_khayshum.json` | Artikulationsorte der Lippen und der Nasenhöhle (Khayschum) | 10 | Lektion |
| `05_boss_level_makharij.json` | Abschlussprüfung: Artikulationsorte (Makharij) | 10 Fragen | Boss Level |

### 02: Eigenschaften der Buchstaben (Sifat)
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_sifat_intro.json` | Einführung in die Buchstabeneigenschaften | 10 | Lektion |
| `02_sifat_with_opposites.json` | Eigenschaften mit Gegensätzen | 10 | Lektion |
| `03_sifat_without_opposites_1.json` | Eigenschaften ohne Gegensatz (Teil 1) | 10 | Lektion |
| `04_sifat_without_opposites_2.json` | Eigenschaften ohne Gegensatz (Teil 2) | 10 | Lektion |
| `05_boss_level_sifat.json` | Abschlussprüfung: Buchstabeneigenschaften (Sifat) | 10 Fragen | Boss Level |

### 03: Nun Sakinah und Tanwin
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_izhar_halqi.json` | Izhar Halqi | 8 | Lektion |
| `02_idgham.json` | Idgham (mit Ghunnah und ohne Ghunnah) | 8 | Lektion |
| `03_iqlab.json` | Iqlab | 8 | Lektion |
| `04_ikhfa_haqiqi.json` | Ikhfa Haqiqi | 8 | Lektion |
| `05_boss_level_nun.json` | Abschlussprüfung: Nun Sakinah und Tanwin | 10 Fragen | Boss Level |

### 04: Mim Sakinah und verdoppeltes Nun und Mim
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_ikhfa_shafawi.json` | Ikhfa Schafawi | 8 | Lektion |
| `02_idgham_shafawi.json` | Idgham Schafawi | 8 | Lektion |
| `03_izhar_shafawi.json` | Izhar Schafawi | 8 | Lektion |
| `04_nun_meem_mushaddadah.json` | Verdoppeltes Nun (نّ) und Mim (مّ) | 8 | Lektion |
| `05_boss_level_meem.json` | Abschlussprüfung: Mim Sakinah | 10 Fragen | Boss Level |

### 05: Regeln des Madd (Teil 1)
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_madd_tabii.json` | Madd Tabi'i (Natürliche Dehnung) | 10 | Lektion |
| `02_madd_awad.json` | Madd Iwad | 10 | Lektion |
| `03_madd_badal.json` | Madd Badal | 10 | Lektion |
| `04_madd_silah_sughra.json` | Madd Silah Sughra | 10 | Lektion |
| `05_boss_level_madd_1.json` | Abschlussprüfung: Madd Teil 1 | 10 Fragen | Boss Level |

### 06: Regeln des Madd (Teil 2)
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_madd_muttasil.json` | Madd Muttasil | 10 | Lektion |
| `02_madd_munfasil_and_kubra.json` | Madd Munfasil und Silah Kubra | 10 | Lektion |
| `03_madd_aaridh_and_leen.json` | Madd Arid lis-Sukun und Madd Lin | 8 | Lektion |
| `04_madd_laazim.json` | Madd Lazim | 8 | Lektion |
| `05_boss_level_madd_2.json` | Abschlussprüfung: Madd Teil 2 | 10 Fragen | Boss Level |

### 07: Tafkhim und Tarqiq
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_tafkheem_and_tarqeeq_basics.json` | Grundlagen von Tafkhim und Tarqiq | 10 | Lektion |
| `02_laam_lafth_aljalalah.json` | Das Lam (ل) im Namen Allahs (Lafz al-Dschalalah) | 8 | Lektion |
| `03_raa_tafkheem.json` | Tafkhim des Ra (ر) und seine Fälle | 10 | Lektion |
| `04_raa_tarqeeq_and_jawaaz.json` | Tarqiq des Ra (ر) und Fälle beider Möglichkeiten | 8 | Lektion |
| `05_boss_level_tafkheem.json` | Abschlussprüfung: Tafkhim und Tarqiq | 10 Fragen | Boss Level |

### 08: Beziehungen zwischen Buchstaben
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_mutamathilayn.json` | Al-Mutamathilan | 8 | Lektion |
| `02_mutajanisayn.json` | Al-Mutadschanisan | 8 | Lektion |
| `03_mutaqaribayn.json` | Al-Mutaqariban | 8 | Lektion |
| `04_types_of_relations.json` | Arten der Beziehungen (Saghir / Kabir / Mutlaq) | 8 | Lektion |
| `05_boss_level_relations.json` | Abschlussprüfung: Buchstabenbeziehungen | 10 Fragen | Boss Level |

### 09: Hamzahs und Waqf
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_hamzat_wasl_verbs.json` | Hamzat al-Wasl bei Verben | 10 | Lektion |
| `02_hamzat_wasl_nouns.json` | Hamzat al-Wasl bei Substantiven | 10 | Lektion |
| `03_waqf_types.json` | Arten des Waqf (Tamm / Kafi / Hasan / Qabih) | 10 | Lektion |
| `04_waqf_signs.json` | Waqf-Zeichen im Mushaf | 10 | Lektion |
| `05_boss_level_waqf.json` | Abschlussprüfung: Hamzahs und Waqf | 10 Fragen | Boss Level |

### 10: Maqtu, Mawsul und Abschluss
| Datei | Thema | Schritte | Art |
|-------|-------|----------|-----|
| `01_maqtoo_and_mawsool_basics.json` | Grundlagen von Maqtu und Mawsul | 10 | Lektion |
| `02_taat_al_taneeth.json` | Weibliche Ta-Endungen (offen / geschlossen) | 10 | Lektion |
| `03_special_words_and_exceptions.json` | Besondere Wörter, Saktat und Ischmam | 8 | Lektion |
| `04_tajweed_mastery_final.json` | Abschluss des Tajweed: Definition, Stufen und Urteile | 10 | Lektion |
| `05_boss_level_grand_finale.json` | Letzte Abschlussprüfung | 10 Fragen | Boss Level |

## Einlesen im Code

### Einlesen einer Lektionsdatei (01 bis 04):
```javascript
const lesson = JSON.parse(fs.readFileSync('01_izhar_halqi.json'));
const steps = lesson.steps; // Array of steps (8 in this lesson)

steps.forEach(step => {
  if (step.type === 'concept') {
    // Konzeptkarte anzeigen
    console.log(step.title, step.content, step.example);
  } else if (step.type === 'question') {
    // Quizfrage anzeigen
    console.log(step.question_text, step.options, step.correct_answer_index);
  }
});
```

### Einlesen einer Abschlussprüfung (05):
```javascript
const bossQuestions = JSON.parse(fs.readFileSync('05_boss_level_nun.json'));
// bossQuestions ist direkt ein Array (es gibt keinen Schlüssel steps)

bossQuestions.forEach(q => {
  console.log(q.id, q.question_text, q.options, q.correct_answer_index);
});
```

## Statistik

| Kennzahl | Wert |
|----------|------|
| Ordner | 10 |
| Dateien (Arabisch) | 50 JSON-Dateien |
| Lektionsdateien | 40 |
| Abschlussprüfungen | 10 |
| Schritte pro Lektion | 8 oder 10 (je zur Hälfte Erklärungen und Fragen) |
| Fragen pro Abschlussprüfung | 10 |
| Lektionsschritte insgesamt | 366 (183 Erklärungen + 183 Fragen) |
| Prüfungsfragen insgesamt | 100 |

## Hinweise

1. **Die beiden Dateitypen unterscheiden sich:** Lektionen (01 bis 04) sind `{ "steps": [...] }`, die Abschlussprüfung (05) ist direkt `[...]`.
2. **Religiöse Daten:** Ändern Sie den Inhalt der Dateien nicht ohne Prüfung durch einen Spezialisten für Tajweed.
3. **Überlieferung von Hafs:** Alle Regeln und Beispiele beruhen auf der Überlieferung von Hafs nach Asim, der in der arabischen Welt am weitesten verbreiteten Überlieferung.
4. **Die Reihenfolge ist aufbauend:** Die Ordner sind didaktisch geordnet, jeder baut auf dem vorherigen auf. Ändern Sie die Reihenfolge nicht.
