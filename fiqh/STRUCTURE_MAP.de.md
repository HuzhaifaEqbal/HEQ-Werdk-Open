# 🗺️ Strukturkarte des Lernpfads Fiqh und tägliche Gottesdienste
## (Fiqh Curriculum Structure Map & Interactive Node Registry)

> ### 📌 Hauptfunktionen und Aufgabenbereich dieser Datei (File Functions & Scope):
> * **Verzeichnis- und Dateikarte des Fiqh-Lernpfads:** Katalogisierung der abgeschlossenen Knoten (Tahāra, Salāh in beiden Stufen, Saum in beiden Stufen) sowie der künftigen Knoten (Zakāh und Haddsch).
> * **Dokumentation der Lektionen und Boss Levels:** Einordnung der abwechselnden Lektionsdateien (`01` bis `05`) und der umfassenden Abschlussprüfungen (`06`).
> * **Übersicht des anerkannten Schāfi'ī-Curriculums:** Verzeichnis jeder Lektion mit ihrem anerkannten Inhalt und ihren Belegen.
> * **Zielgruppe:** Backend-Entwickler, App-Entwickler und Fiqh-Content-Engineers.

---

## 📁 Wurzelpfad
```
heq_werdk_backend/data/fiqh/
```

---

## ⚖️ Zugrunde gelegte Rechtsschule
**Schāfi'ī-Rechtsschule** — mit Hinweis auf relevante abweichende Gelehrtenmeinungen im Feld `content`, sofern erforderlich.

---

## 🏗️ Allgemeine Ordnerstruktur

```
fiqh/
├── 01_Taharah/                 ← Knoten Tahāra (abgeschlossen und interaktiv aktualisiert ✅)
├── 02_Salah/                   ← Knoten Salāh (abgeschlossen und interaktiv aktualisiert ✅) #Claude
│   ├── level_1/                ← Stufe 1 (6 vollständige Dateien ✅)
│   └── level_2/                ← Stufe 2 (6 vollständige Dateien ✅)
├── 03_Zakah/                   ← Knoten Zakāh (in Vorbereitung)
├── 04_Sawm/                    ← Knoten Saum (in beiden Stufen abgeschlossen und interaktiv aktualisiert ✅) #Gemini
│   ├── (Stufe 1)               ← 6 vollständige Dateien (01→05 + Boss) ✅
│   └── level_2/                ← Stufe 2 (6 vollständige Dateien + Vertiefungsanhang) ✅
├── 05_Hajj/                    ← Knoten Haddsch und 'Umra (in Erstellung)
├── AGENT_HANDOFF_GUIDE.md      ← Übergabe- und Fortführungsdokument für KI-Agenten 📜
└── STRUCTURE_MAP.md
```

Jeder Ordner enthält:
- `01_*.json` → `05_*.json` : Interaktive Micro-Learning-Lektionen
- `06_boss_level_*.json` : Umfassende Abschlussprüfung (Boss Level) für den Knoten

> ⚠️ **Hinweis:** Die Anzahl der Lektionsdateien kann je nach Umfang des Stoffes zwischen den Knoten variieren.
> Knoten Tahāra zum Beispiel: 5 Lektionen + 1 Boss = 6 Dateien.

---

## 📐 Struktur der Lektionsdateien (01 → 05)

> **Interaktives Micro-Learning-Muster** — jede Datei besteht aus Schritten im strengen Wechsel zwischen einer quellenbelegten Erklärungskarte (`concept`) und einer Fragenkarte (`question`) in einem der vier interaktiven Fragetypen.

### 1. Quellenbelegte Erklärungskarte (Concept)
```json
{
  "type": "concept",
  "title": "Titel des Konzepts (Beispiel: Bedingungen des Wudū')",
  "content": "Präzise fachliche Erklärung des Konzepts.",
  "example": "Praktisches Beispiel zur Veranschaulichung.",
  "image_url": "{{CDN_IMAGE_WUDU_CONDITIONS}}",
  "sources": [
    {
      "book": "Matn Abī Schudschā' (Ghāyat al-Ichtisār)",
      "link": "https://shamela.ws/book/9780/1"
    }
  ]
}
```

### 2. Typen interaktiver Fragenkarten (Question Types)

#### a) Multiple Choice
```json
{
  "type": "question",
  "question_type": "multiple_choice",
  "question_text": "Wie lautet das Urteil über ...?",
  "image_url": "{{CDN_IMAGE_OPTIONAL}}",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correct_answer_index": 0,
  "explanation": "Ausführliche Fiqh-Erklärung, warum die Antwort korrekt ist."
}
```

#### b) Lückentext (Fill in the Blanks)
Der Nutzer wird aufgefordert, Wörter in die Lücken zu ziehen (eine Lücke wird durch `___` dargestellt).
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "Wenig Wasser wird bereits durch ___ mit Unreinheit unrein, während viel Wasser erst durch ___ einer seiner Eigenschaften unrein wird.",
  "correct_words": ["Berührung", "Veränderung"],
  "distractors": ["Trennung", "Stillstand"],
  "explanation": "Die Fiqh-Regel unterscheidet zwischen wenig und viel Wasser anhand der bloßen Berührung mit Unreinheit beziehungsweise der Veränderung einer Eigenschaft."
}
```

#### c) Reihenfolge / Geordnete Schritte (Scrambled Words / Ordering)
Der Nutzer wird aufgefordert, Handlungen oder Schritte fachlich logisch und korrekt anzuordnen.
```json
{
  "type": "question",
  "question_type": "scrambled_words",
  "question_text": "Ordne die Schritte zur islamrechtlichen Reinigung eines Gefäßes, aus dem ein Hund geleckt hat, gemäß der Schāfi'ī-Rechtsschule:",
  "correct_order": [
    "Ausgießen des Inhalts und Entfernen der Substanz der Unreinheit",
    "Sechsmaliges Waschen des Gefäßes mit reinigendem Wasser",
    "Siebtes Waschen vermischt mit reiner Erde"
  ],
  "explanation": "Das Gefäß wird nach Entfernung der Unreinheitssubstanz mit sieben Waschungen gereinigt, davon eine mit Erde."
}
```

#### d) Fallbeispiel / Szenario (Scenario Based)
Eine kurze Geschichte versetzt den Nutzer in eine praktische Fiqh-Situation und stellt anschließend eine Anwendungsfrage.
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "Ahmad vollzog das Wudū' mit Wasser, in das viel Safran gegeben wurde, sodass sich Farbe und Geruch durch eine reine Beimischung vollständig veränderten.",
  "question_text": "Wie lautet das Urteil über die Gültigkeit der Reinheit und des Wudū' von Ahmad mit diesem Wasser in der Schāfi'ī-Rechtsschule?",
  "options": [
    "Das Wudū' ist ungültig, da das Wasser in sich rein, aber für anderes nicht mehr reinigend ist",
    "Das Wudū' ist vollständig gültig, da die Veränderung durch eine reine und angenehme Substanz erfolgte",
    "Das Wudū' ist gültig und ausreichend mit leichter Verpöntheit",
    "Das Wasser ist vollständig unrein und seine Verwendung verboten"
  ],
  "correct_answer_index": 0,
  "explanation": "Wasser, das durch eine reine, für das Wasser entbehrliche Beimischung verändert wurde, ist in sich rein, aber für anderes nicht reinigend."
}
```

---

### Umfassende Feldtabelle:

| Feld | Typ | Gilt für | Beschreibung |
|-------|-------|--------|-------|
| `steps` | `Array` | Gesamte Datei | Array der abwechselnden Schritte in der Lektion |
| `type` | `"concept"` oder `"question"` | Beide | Typ des Schritts |
| `title` | `String` | concept | Titel der Erklärungskarte |
| `content` | `String` | concept | Präzise Fiqh-Erklärung (Schāfi'ī mit Erwähnung abweichender Meinungen bei Bedarf) |
| `example` | `String` | concept | Praktisches Fiqh-Beispiel oder realer Fall |
| `image_url` | `String (URL/Token)` | concept / question | Platzhalter oder URL für das erklärende CDN-Bild im Format `{{CDN_IMAGE_*}}` |
| `sources` | `Array[Object]` | concept | Liste quellenbelegter Fiqh-Referenzen `[{"book": "...", "link": "..."}]` |
| `question_type` | `String` | question | Einer der Typen: `multiple_choice` / `fill_in_the_blanks` / `scrambled_words` / `scenario_based` |
| `question_text` | `String` | question | Fragetext oder Aufgabenstellung |
| `scenario_text` | `String` | scenario_based | Text des Fallbeispiels bzw. der praktischen Fiqh-Situation |
| `options` | `Array[String]` | multiple_choice / scenario_based | Liste der dem Nutzer angebotenen Antwortmöglichkeiten |
| `correct_answer_index` | `Number (0..n)` | multiple_choice / scenario_based | Index der richtigen Antwort im Options-Array |
| `correct_words` | `Array[String]` | fill_in_the_blanks | Die richtigen Wörter für die mit `___` markierten Lücken in der richtigen Reihenfolge |
| `distractors` | `Array[String]` | fill_in_the_blanks | Zusätzliche falsche Ablenkungswörter |
| `correct_order` | `Array[String]` | scrambled_words | Die richtige Reihenfolge der Schritte oder gemischten Elemente |
| `explanation` | `String` | question | Ausführliche Fiqh-Begründung für die Richtigkeit der Antwort |

---

## 📐 Struktur der Boss-Level-Dateien

> **Umfassende Abschlussprüfung** — deckt alle Lektionen des Knotens ab — wird direkt als `Array` ohne übergeordnetes Objekt gelesen.

```json
[
  {
    "id": "q1",
    "type": "multiple_choice",
    "question_text": "Umfassende Anwendungsfrage, die die Themen des Knotens verknüpft",
    "image_url": "{{CDN_IMAGE_BOSS_WATER_CONTAMINATION}}",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correct_answer_index": 0,
    "explanation": "Ausführliche Erklärung, die die Themen des Knotens verbindet und das Fiqh-Urteil begründet"
  }
]
```

> ⚠️ **Hinweis für Entwickler:**
> - Lektionsdateien (01→05): werden als `Object` mit dem Schlüssel `steps` gelesen
> - Boss-Dateien: werden direkt als `Array` gelesen — es gibt kein übergeordnetes Objekt

---

## 📚 Vollständige Dateiliste

### 📂 01 — Knoten Tahāra ✅ 100 % abgeschlossen und interaktiv aktualisiert

| Datei | Thema | Steps | Interaktive Vielfalt | Typ |
|-------|---------|-------|------------------|-------|
| `01_water_and_purity.json` | Arten des Wassers, Bestimmungen der Unreinheiten und Istindschā' | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + Quellen | Micro-learning |
| `02_wudu_fard_and_sunnah.json` | Die sechs Pflichten des Wudū' und seine Sunnahs | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + Quellen | Micro-learning |
| `03_nullifiers_of_wudu.json` | Die vier Aufheber des Wudū' | 8 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + Quellen | Micro-learning |
| `04_ghusl_and_major_purification.json` | Gründe, Säulen und Sunnahs des Ghusl | 6 | Scenario + Fill in Blanks + Scrambled + Quellen | Micro-learning |
| `05_tayammum_and_wiping.json` | Das Streichen über die Ledersocken (Chuffain) und Tayammum | 6 | Scenario + Fill in Blanks + Scrambled + Quellen | Micro-learning |
| `06_boss_level_taharah.json` | 🏆 Umfassende Abschlussprüfung — Knoten Tahāra | 5 Fragen | Umfassendes Multiple Choice mit CDN-Bildern | Boss Level |

---

### 📂 02 — Knoten Salāh ✅ 100 % abgeschlossen und interaktiv aktualisiert #Claude

> **Strukturhinweis:** Der Knoten Salāh enthält den Unterordner `level_1/`, da der Inhalt in Stufen unterteilt ist.
> Pfad: `fiqh/02_Salah/level_1/`

| Datei | Thema | Steps | Interaktive Vielfalt | Typ |
|-------|---------|-------|------------------|-------|
| `01_prayer_times_and_adhan.json` | Zeiten der fünf Gebete, Bestimmungen von Adhān, Iqāma und Nachholen | 11 | Multiple Choice + Quellen | Micro-learning |
| `02_conditions_of_prayer.json` | Gültigkeitsbedingungen des Gebets (Bedecken der 'Aura, Reinheit von Unreinheit, Qibla, Eintritt der Zeit) | 11 | Multiple Choice + Quellen | Micro-learning |
| `03_pillars_and_sunnahs.json` | Säulen und Sunnahs des Gebets (Stehen, Absicht, Takbīr, Fātiha, Rukū', Sudschūd, Reihenfolge) | 12 | Multiple Choice + Matching + Quellen | Micro-learning |
| `04_abd_hayat_and_sujood.json` | Sunan al-Ab'ād (erster Taschahhud, Qunūt), Sunan al-Hai'āt und Bestimmungen der Niederwerfung der Vergesslichkeit | 12 | Multiple Choice + Matching + Quellen | Micro-learning |
| `05_nullifiers_and_disliked_acts.json` | Ungültigmacher und verpönte Handlungen im Gebet, Empfehlungen für Demut (Chuschū') und Sündentilger | 13 | Multiple Choice + Matching + Quellen | Micro-learning |
| `06_boss_level_salah.json` | 🏆 Umfassende Abschlussprüfung — Knoten Salāh (Stufe 1) | 10 Fragen | Umfassendes Multiple Choice + Matching mit CDN-Bildern | Boss Level |

#### Im Knoten Salāh verwendete Fragetypen:

| Typ | Beschreibung | Verwendungshäufigkeit |
|-------|-------|----------------|
| `multiple_choice` | Klassisches Multiple Choice | Mehrheit |
| `matching` | Zuordnung zwischen zwei Spalten (`pairs`) | 5 Fragen in Lektionen + 1 im Boss Level |

> ⚠️ **Hinweis für Entwickler:** Der Typ `matching` ist im ursprünglichen `GEMINI_DATA_STRUCTURING_GUIDE.md` nicht erwähnt, wird aber in den Rohdaten verwendet. Struktur:
> ```json
> {
>   "type": "question",
>   "question_type": "matching",
>   "question_text": "Ordne jedes ... seinem Urteil zu ...",
>   "pairs": [
>     { "item": "Linker Text", "match": "Passender rechter Text" }
>   ],
>   "explanation": "..."
> }
> ```
> In der Boss-Level-Datei verwendet `matching` direkt `"type": "matching"` (ohne `question_type`).

#### Durchgeführte Umwandlungen an den Rohdaten:

| Umwandlung | Details |
|---------|----------|
| `fill_in_the_blank` → `multiple_choice` | Die ursprünglichen Fragen nutzten `options` + `correct_answer_index` (faktisch eine MC-Struktur) |
| `concept_illustration` → `concept` | In reguläre Erklärungskarten mit `sources` und `image_url` umgewandelt |
| Hinzufügen von `sources` | Quellenbelegte Schāfi'ī-Referenzen für jede Concept-Karte ergänzt (Matn Abī Schudschā', Fath al-Qarīb, Kifāyat al-Achyār, Minhādsch at-Tālibīn) |
| Hinzufügen von `image_url` | CDN-Platzhalter im Format `{{CDN_IMAGE_SALAH_*}}` ergänzt |

---

### 📂 02 — Knoten Salāh (Stufe 2) ✅ 100 % abgeschlossen und interaktiv aktualisiert #Claude

> **Pfad:** `fiqh/02_Salah/level_2/`
> Stufe 2 deckt fortgeschrittene Gebetsthemen ab (Gemeinschaftsgebet, Reisender, Freitagsgebet, besondere Gebete sowie Niederwerfung der Vergesslichkeit, der Rezitation und des Dankes).

| Datei | Thema | Steps | Interaktive Vielfalt | Typ |
|-------|---------|-------|------------------|-------|
| `01_congregational_prayer_and_imamate.json` | Gemeinschaftsgebet sowie Bedingungen für das Folgen des Imams und das Vorbeteramt | 8 | Multiple Choice + Matching + Quellen | Micro-learning |
| `02_traveler_prayer.json` | Gebet des Reisenden (Verkürzung, Zusammenlegung, Bedingungen und Zusammenlegung bei Regen) | 8 | Multiple Choice + Matching + Quellen | Micro-learning |
| `03_friday_prayer.json` | Freitagsgebet (Bedingungen, Säulen der beiden Predigten, Einholen durch den Nachzügler) | 8 | Multiple Choice + Matching + Quellen | Micro-learning |
| `04_special_prayers_and_funerals.json` | Festtagsgebete, Finsternisgebet, Regengebet und Totengebet | 8 | Multiple Choice + Matching + Quellen | Micro-learning |
| `05_prostrations_sahw_tilawah_shukr.json` | Bestimmungen und Gründe der Niederwerfung der Vergesslichkeit, Niederwerfung der Rezitation und des Dankes | 6 | Multiple Choice + Matching + Quellen | Micro-learning |
| `06_boss_level_salah_l2.json` | 🏆 Umfassende Abschlussprüfung — Knoten Salāh (Stufe 2) | 10 Fragen | Umfassendes Multiple Choice + Matching mit CDN-Bildern | Boss Level |

#### Durchgeführte Umwandlungen an den Rohdaten (Stufe 2):

| Umwandlung | Details |
|---------|----------|
| `fill_in_the_blank` → `multiple_choice` | Die ursprünglichen Fragen nutzten `options` + `correct_answer_index` (faktisch eine MC-Struktur) |
| Hinzufügen von `sources` | Quellenbelegte Schāfi'ī-Referenzen im Format `{"book": "...", "link": "..."}` |
| Hinzufügen von `image_url` | CDN-Platzhalter im Format `{{CDN_IMAGE_SALAH_*}}` |

---

### 📂 04 — Knoten Saum (Stufe 1) ✅ 100 % abgeschlossen und interaktiv aktualisiert #Gemini

> **Pfad:** `fiqh/04_Sawm/`
> Stufe 1 deckt die Grundlagen, Bedingungen, Säulen und Ungültigmacher des Fastens in der Schāfi'ī-Rechtsschule ab.

| Datei | Thema | Steps | Interaktive Vielfalt | Typ |
|-------|---------|-------|------------------|-------|
| `01_fasting_definition_and_conditions.json` | Definition und Urteil des Fastens, Pflicht- und Gültigkeitsbedingungen sowie das Fasten des Kindes | 8 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `02_moon_sighting_and_laylat_al_qadr.json` | Feststellung des Monats Ramadan, Sichtung durch eine Einzelperson, Tag des Zweifels und Lailat al-Qadr | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `03_fasting_intention_and_abstinence.json` | Säulen des Fastens (nächtliche Absicht, freiwilliges Fasten und Imsāk) | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `04_fasting_sunnahs_and_etiquette.json` | Sunnahs des Fastens (Suhūr, Beschleunigen des Fastenbrechens, Schutz der Zunge, Freigebigkeit) | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `05_fasting_invalidators_and_disliked_acts.json` | Ungültigmacher des Fastens (offene Körperöffnungen, Erbrechen, Geschlechtsverkehr) und verpönte Handlungen | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `06_boss_level_sawm.json` | 🏆 Umfassende Abschlussprüfung — Knoten Saum (Stufe 1) | 10 Fragen | Umfassendes Multiple Choice + Scenario mit CDN-Bildern | Boss Level |

---

### 📂 04 — Knoten Saum (Stufe 2) ✅ 100 % abgeschlossen und interaktiv aktualisiert #Gemini

> **Pfad:** `fiqh/04_Sawm/level_2/`
> Stufe 2 deckt die fortgeschrittenen Themen ab: Entschuldigungen, große Kaffāra (Sühneleistung), freiwilliges und verbotenes Fasten, I'tikāf (spirituelle Einkehr in der Moschee) und Gelübde (Nadhr).

| Datei | Thema | Steps | Interaktive Vielfalt | Typ |
|-------|---------|-------|------------------|-------|
| `01_fasting_excuses_and_redemption.json` | Entschuldigungen zum Fastenbrechen, Qadā' (Nachholen) und Fidya (Krankheit, Reise, Schwangere und Stillende, hohes Alter) | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `02_fasting_expiation_and_holding_time.json` | Die große Kaffāra (Gründe, Reihenfolge der Arten) und Imsāk (Enthaltung) aus Achtung vor der Zeit | 6 | Multiple Choice + Scrambled + Scenario + Quellen | Micro-learning |
| `03_fasting_voluntary_and_prohibited_days.json` | Freiwilliges Fasten, verbotene und verpönte Tage sowie das Fasten in der zweiten Hälfte des Scha'bān | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `04_fasting_i'tikaf_sunnah_and_invalidators.json` | Bestimmungen des I'tikāf, Säulen, Ungültigmacher, entschuldigtes Verlassen sowie empfohlene und verpönte Handlungen | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `05_fasting_vows_and_continuity_rules.json` | Bestimmungen des uneingeschränkten und gebundenen Nadhr (Gelübdes), Unterbrechung der Aufeinanderfolge mit/ohne Entschuldigung und Bedingung des Fastens | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Micro-learning |
| `06_boss_level_sawm_l2.json` | 🏆 Umfassende Abschlussprüfung — Knoten Saum (Stufe 2) | 10 Fragen | Umfassendes und quellenbasiertes Multiple Choice mit CDN-Bildern | Boss Level |
| `fasting_enrichment_misconceptions.json` | 💎 Vertiefungsanhang: Häufige Missverständnisse und Empfehlungen beim Fasten (21 Themenkarten) | 21 Karten | 3 Kategorien (keine Fastenbrecher, Fastenbrecher/verpönt, wichtigste Sunnahs) | Vertiefung |

---

## ⚙️ Einlesen im Code (Dart)

### Einlesen einer regulären Lektion mit Verarbeitung der vier interaktiven Fragetypen:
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
    // Anzeige der quellenbelegten Erklärungskarte
    final title     = step['title'] as String;
    final content   = step['content'] as String;
    final example   = step['example'] as String?;
    final imageUrl  = step['image_url'] as String?;
    final sources   = (step['sources'] as List?)?.map((s) => {
      'book': s['book'],
      'link': s['link'],
    }).toList();
  } else if (type == 'question') {
    // Anzeige der interaktiven Frage je nach Typ
    final qType        = step['question_type'] as String;
    final qText        = step['question_text'] as String;
    final explanation  = step['explanation'] as String;
    final imageUrl     = step['image_url'] as String?;

    switch (qType) {
      case 'multiple_choice':
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // Aufbau der Multiple-Choice-Oberfläche
        break;

      case 'fill_in_the_blanks':
        final correctWords = List<String>.from(step['correct_words']);
        final distractors  = List<String>.from(step['distractors'] ?? []);
        // Aufbau der Drag-and-Drop-Lückentext-Oberfläche
        break;

      case 'scrambled_words':
        final correctOrder = List<String>.from(step['correct_order']);
        // Aufbau der Sortier-Oberfläche
        break;

      case 'scenario_based':
        final scenarioText = step['scenario_text'] as String;
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // Aufbau der Szenario-Oberfläche mit Anwendungsfrage
        break;
    }
  }
}
```

### Einlesen eines Boss Levels:
```dart
final jsonStr = await rootBundle.loadString('data/fiqh/01_Taharah/06_boss_level_taharah.json');
final questions = jsonDecode(jsonStr) as List; // Direktes Array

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

## 📊 Aktuelle Statistiken des Lernpfads

| Kennzahl | Wert |
|---------|-------|
| Abgeschlossene und aktualisierte Knoten | 3 von 5 (Tahāra ✅, Salāh ✅ 2 Stufen, Saum ✅ 2 Stufen + Vertiefung) |
| Aktuelle Gesamtdateien | 31 Dateien (6 Tahāra + 6 Salāh L1 + 6 Salāh L2 + 6 Saum L1 + 7 Saum L2) |
| Aktuelle Gesamt-Steps | ~201 Steps + 21 Vertiefungskarten |
| Aktivierte Fragetypen | 5 Typen (Multiple Choice, Fill in Blanks, Scrambled, Scenario, Matching) |
| Aktuelle Boss-Fragen | 45 Fragen (5 Tahāra + 10 Salāh L1 + 10 Salāh L2 + 10 Saum L1 + 10 Saum L2) ✅ |
| Zugrunde gelegte Rechtsschule | Schāfi'ī-Rechtsschule |

---

## ⚠️ Wichtige Hinweise für Entwickler

> **1. Neue interaktive Struktur:**
> Der verbindliche Leitfaden `GEMINI_DATA_STRUCTURING_GUIDE.md` wurde angewendet: verpflichtende Ergänzung von `sources` für jede Concept-Karte, Einbindung von CDN-Bildern sowie vollständige Abwechslung zwischen den vier interaktiven Fragetypen statt Beschränkung auf Multiple Choice.

> **2. Religiöse Daten sind hochsensibel:**
> Alle Urteile beruhen auf der Schāfi'ī-Rechtsschule. Jede Änderung erfordert die Prüfung durch einen Fiqh-Spezialisten. Abweichende Meinungen der Rechtsschulen werden ausdrücklich im Feld `content` mit der Kennzeichnung [Hinweis] vermerkt.

> **3. Unterschied zwischen den beiden Dateitypen:**
> Lektionen (01→05): `{ "steps": [...] }` ← Objekt mit dem Schlüssel `steps`
> Boss Level: `[...]` ← Direktes Array ohne übergeordnetes Objekt

> **4. Kumulative Lernreihenfolge:**
> Jeder Knoten baut auf dem vorherigen auf. Tahāra ist die Grundlage für Salāh; ändere die Reihenfolge nicht.

---

## 🔗 Weitere Referenzdateien im Projekt

| Datei | Thema |
|-------|---------|
| `GEMINI_DATA_STRUCTURING_GUIDE.md` | KI-Leitfaden zur Neustrukturierung der Fiqh-Daten (aktualisierte Version) |
| `heq_werdk_backend/data/fiqh/FIQH_MEDIA_INJECTION_GUIDE.md` | KI-Leitfaden zur Einbindung von Medien (Bilder und Live-Audios) |
| `data/tajweed/STRUCTURE_MAP.md` | Strukturkarte des Tadschwīd-Lernpfads |
| `FIQH_CONTENT_PROMPT.md` | Prompts zur Inhaltserstellung |
| `MASCOT_ANIMATIONS_GUIDE.md` | Leitfaden für das App-Maskottchen |
| `DESIGN_3D_GUIDE.md` | Leitfaden für 3D-Assets |

---

*Letzte Aktualisierung: September 2026 — HEQ Werdk Content Team | Knoten Salāh: #Claude*
