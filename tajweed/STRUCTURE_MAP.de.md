# 🗺️ Strukturkarte und Curriculum des Tajweed-Lernpfads – HEQ Werdk
## (Tajweed Curriculum Structure Map & Interactive Node Registry)

> ### 📌 Hauptfunktionen und Geltungsbereich dieser Datei (File Functions & Scope):
> * **Übersicht der zehn Tajweed-Module:** Von den Grundlagen des Tajweed, den Artikulationsorten (Makharij), Eigenschaften (Sifat) und Regeln von Nun und Mim bis hin zu Waqf und Ibtida.
> * **Strukturierung der 50 JSON-Dateien:** Dokumentation jeder Lektion sowie Klassifizierung der Erklärungsdateien und Boss-Level-Tests für jeden Abschnitt.
> * **Micro-Learning-Standards für Tajweed:** Wechsel zwischen Konzept, quranischem Beleg und Anwendungsfrage.
> * **Zielgruppe:** Backend-Entwickler, Frontend-Entwickler und Gestalter quranischer Curricula.

---

## 📁 Stammverzeichnis
```
heq_werdk_backend/data/tajweed/
```

---

## 🏗️ Allgemeine Ordnerstruktur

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

Jeder Ordner enthält **5 JSON-Dateien**:
- `01_*.json` → `04_*.json` : Micro-Learning-Lektionen (umgewandelt)
- `05_boss_level_*.json` : Umfassender Abschlusstest (unverändert)

---

## 📐 Struktur der Lektionsdateien (01 → 04)

> **Micro-Learning-Muster** — jede Datei = 10 Schritte (5 Erklärungen + 5 Fragen)

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Titel des Konzepts",
      "content": "Präzise wissenschaftliche Erklärung des Konzepts",
      "example": "Quranisches oder praktisches Beispiel"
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

### Strukturregeln:
| Feld | Typ | Beschreibung |
|------|-----|--------------|
| `steps` | `Array` | Array der Schritte (10 Elemente) |
| `type` | `"concept"` oder `"question"` | Typ des Schritts |
| `title` | `String` | Titel der Konzeptkarte (nur bei `concept`) |
| `content` | `String` | Wissenschaftlicher Erklärungstext (nur bei `concept`) |
| `example` | `String` | Quranisches oder praktisches Beispiel (nur bei `concept`) |
| `question_type` | `"multiple_choice"` | Fragetyp (nur bei `question`) |
| `question_text` | `String` | Fragetext (nur bei `question`) |
| `options` | `Array[String]` | 4 Antwortmöglichkeiten (nur bei `question`) |
| `correct_answer_index` | `Number (0-3)` | Index der richtigen Antwort (nur bei `question`) |
| `explanation` | `String` | Erklärung der richtigen Antwort (nur bei `question`) |

---

## 📐 Struktur der Boss-Level-Dateien (05)

> **Abschlusstest** — unverändert — enthält 10 Fragen mit abweichender Struktur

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

> ⚠️ **Hinweis für Entwickler:** Boss-Dateien werden direkt als `Array` gelesen (es gibt kein übergeordnetes Objekt), während Lektionsdateien als `Object` mit dem Schlüssel `steps` gelesen werden.

---

## 📚 Vollständige Dateiliste (50 Dateien)

### 📂 01 — Grundlagen des Tajweed und Artikulationsorte der Buchstaben
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_intro_and_importance.json` | Einführung in den Tajweed und seine Bedeutung | Micro-learning |
| `02_makharij_jawf_halq.json` | Artikulationsorte von Dschawf und Halq | Micro-learning |
| `03_makharij_lisan.json` | Artikulationsorte der Zunge (Lisan) | Micro-learning |
| `04_makharij_shafatain_khayshum.json` | Artikulationsorte der Lippen und der Nasenhöhle (Khayschum) | Micro-learning |
| `05_boss_level_makharij.json` | 🏆 Abschlusstest: Artikulationsorte (Makharij) | Boss Level |

### 📂 02 — Eigenschaften der Buchstaben (Sifat)
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_sifat_intro.json` | Einführung in die Buchstabeneigenschaften | Micro-learning |
| `02_sifat_with_opposites.json` | Eigenschaften mit Gegensätzen | Micro-learning |
| `03_sifat_without_opposites_1.json` | Eigenschaften ohne Gegensatz (Teil 1) | Micro-learning |
| `04_sifat_without_opposites_2.json` | Eigenschaften ohne Gegensatz (Teil 2) | Micro-learning |
| `05_boss_level_sifat.json` | 🏆 Abschlusstest: Buchstabeneigenschaften (Sifat) | Boss Level |

### 📂 03 — Nun Sakinah und Tanwin
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_izhar_halqi.json` | Izhar Halqi | Micro-learning |
| `02_idgham.json` | Idgham (mit Ghunnah und ohne Ghunnah) | Micro-learning |
| `03_iqlab.json` | Iqlab | Micro-learning |
| `04_ikhfa_haqiqi.json` | Ikhfa Haqiqi | Micro-learning |
| `05_boss_level_nun.json` | 🏆 Abschlusstest: Nun Sakinah und Tanwin | Boss Level |

### 📂 04 — Mim Sakinah und verdoppeltes Nun und Mim
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_ikhfa_shafawi.json` | Ikhfa Schafawi | Micro-learning |
| `02_idgham_shafawi.json` | Idgham Schafawi | Micro-learning |
| `03_izhar_shafawi.json` | Izhar Schafawi | Micro-learning |
| `04_nun_meem_mushaddadah.json` | Verdoppeltes Nun (نّ) und Mim (مّ) | Micro-learning |
| `05_boss_level_meem.json` | 🏆 Abschlusstest: Mim Sakinah | Boss Level |

### 📂 05 — Regeln des Madd (Teil 1)
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_madd_tabii.json` | Madd Tabi'i (Natürliche Dehnung) | Micro-learning |
| `02_madd_awad.json` | Madd Iwad | Micro-learning |
| `03_madd_badal.json` | Madd Badal | Micro-learning |
| `04_madd_silah_sughra.json` | Madd Silah Sughra | Micro-learning |
| `05_boss_level_madd_1.json` | 🏆 Abschlusstest: Madd Teil 1 | Boss Level |

### 📂 06 — Regeln des Madd (Teil 2)
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_madd_muttasil.json` | Madd Muttasil | Micro-learning |
| `02_madd_munfasil_and_kubra.json` | Madd Munfasil und Silah Kubra | Micro-learning |
| `03_madd_aaridh_and_leen.json` | Madd Arid lis-Sukun und Madd Lin | Micro-learning |
| `04_madd_laazim.json` | Madd Lazim | Micro-learning |
| `05_boss_level_madd_2.json` | 🏆 Abschlusstest: Madd Teil 2 | Boss Level |

### 📂 07 — Tafkhim und Tarqiq
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_tafkheem_and_tarqeeq_basics.json` | Grundlagen von Tafkhim und Tarqiq | Micro-learning |
| `02_laam_lafth_aljalalah.json` | Das Lam (ل) im Namen Allahs (Lafz al-Dschalalah) | Micro-learning |
| `03_raa_tafkheem.json` | Tafkhim des Ra (ر) und seine Fälle | Micro-learning |
| `04_raa_tarqeeq_and_jawaaz.json` | Tarqiq des Ra (ر) und Fälle beider Möglichkeiten | Micro-learning |
| `05_boss_level_tafkheem.json` | 🏆 Abschlusstest: Tafkhim und Tarqiq | Boss Level |

### 📂 08 — Beziehungen zwischen Buchstaben
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_mutamathilayn.json` | Al-Mutamathilan | Micro-learning |
| `02_mutajanisayn.json` | Al-Mutadschanisan | Micro-learning |
| `03_mutaqaribayn.json` | Al-Mutaqariban | Micro-learning |
| `04_types_of_relations.json` | Arten der Beziehungen (Saghir / Kabir / Mutlaq) | Micro-learning |
| `05_boss_level_relations.json` | 🏆 Abschlusstest: Buchstabenbeziehungen | Boss Level |

### 📂 09 — Hamzahs und Waqf
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_hamzat_wasl_verbs.json` | Hamzat al-Wasl bei Verben | Micro-learning |
| `02_hamzat_wasl_nouns.json` | Hamzat al-Wasl bei Substantiven | Micro-learning |
| `03_waqf_types.json` | Arten des Waqf (Tamm / Kafi / Hasan / Qabih) | Micro-learning |
| `04_waqf_signs.json` | Waqf-Zeichen im Mushaf | Micro-learning |
| `05_boss_level_waqf.json` | 🏆 Abschlusstest: Hamzahs und Waqf | Boss Level |

### 📂 10 — Maqtu, Mawsul und Abschluss
| Datei | Thema | Typ |
|-------|-------|-----|
| `01_maqtoo_and_mawsool_basics.json` | Grundlagen von Maqtu und Mawsul | Micro-learning |
| `02_taat_al_taneeth.json` | Weibliche Ta-Endungen (offen / geschlossen) | Micro-learning |
| `03_special_words_and_exceptions.json` | Besondere Wörter, Saktat und Ischmam | Micro-learning |
| `04_tajweed_mastery_final.json` | Abschluss des Tajweed: Definition, Stufen und Urteile | Micro-learning |
| `05_boss_level_grand_finale.json` | 🏆 Großer königlicher Abschlusstest | Boss Level |

---

## ⚙️ Einlesen im Code

### Einlesen einer regulären Lektionsdatei (01 → 04):
```javascript
const lesson = JSON.parse(fs.readFileSync('01_izhar_halqi.json'));
const steps = lesson.steps; // Array of 10 steps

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

### Einlesen einer Boss-Level-Datei (05):
```javascript
const bossQuestions = JSON.parse(fs.readFileSync('05_boss_level_nun.json'));
// bossQuestions ist direkt ein Array (es gibt keinen Schlüssel steps)

bossQuestions.forEach(q => {
  console.log(q.id, q.question_text, q.options, q.correct_answer_index);
});
```

---

## 📊 Statistiken

| Kennzahl | Wert |
|----------|------|
| Gesamtanzahl der Ordner | 10 Ordner |
| Gesamtanzahl der Dateien | 50 JSON-Dateien |
| Micro-Learning-Dateien | 40 Dateien |
| Boss-Level-Dateien | 10 Dateien |
| Schritte pro Lektion | 10 Schritte (5 Erklärungen + 5 Fragen) |
| Fragen pro Boss Level | 10 Fragen |
| Gesamtanzahl der Lektionsschritte | 400 Schritte |
| Gesamtanzahl der Boss-Fragen | 100 Fragen |

---

## ⚠️ Wichtige Hinweise für Entwickler

> **1. Unterschiedliche Struktur der beiden Dateitypen:**
> - Lektionen (01–04): `{ "steps": [...] }` ← Objekt mit dem Schlüssel `steps`
> - Boss (05): `[...]` ← Direktes Array ohne übergeordnetes Objekt

> **2. Sensible religiöse Daten:**
> Ändern Sie den Inhalt der Dateien nicht manuell ohne Prüfung durch einen Spezialisten für die Wissenschaft des Tajweed.

> **3. Überlieferung von Hafs:**
> Alle Regeln und Beispiele beruhen auf der Überlieferung von Hafs nach Asim (der in der arabischen Welt am weitesten verbreiteten Überlieferung).

> **4. Logische, aufbauende Reihenfolge:**
> Die Ordner sind didaktisch geordnet — jeder Ordner baut auf dem vorherigen auf. Ändern Sie die Reihenfolge nicht.

---

*Letzte Aktualisierung: September 2026*
