# Fiqh und tägliche Gottesdienste: Strukturkarte

Diese Datei beschreibt die Ordner und Dateien des Fiqh-Lernpfads: den Aufbau der Lektionsdateien und der Abschlussprüfungen (Boss Level), die verwendeten Felder und eine Liste aller Lektionen mit Thema und Anzahl der Schritte.

## Rechtsschule

**Schāfi'ī-Rechtsschule**, mit Hinweis auf relevante abweichende Gelehrtenmeinungen im Feld `content`, wo nötig.

## Ordner

```
fiqh/
├── 01_Taharah/                 ← Tahāra (Reinheit), 6 Dateien
├── 02_Salah/                   ← Salāh (Gebet)
│   ├── level_1/                ← Stufe 1, 6 Dateien
│   └── level_2/                ← Stufe 2, 6 Dateien
├── 03_Zakah/                   ← Zakāh, 6 Dateien (nur Arabisch, nicht in manifest.json)
├── 04_Sawm/                    ← Saum (Fasten)
│   ├── level_1/                ← Stufe 1, 6 Dateien
│   └── level_2/                ← Stufe 2, 6 Dateien + Vertiefungsanhang
├── 05_Hajj/                    ← Haddsch und 'Umra, 6 Dateien (nur Arabisch, nicht in manifest.json)
├── manifest.json
└── STRUCTURE_MAP.md
```

Jeder Ordner enthält:
- `01_*.json` bis `05_*.json`: kurze interaktive Lektionen
- `06_boss_level_*.json`: die Abschlussprüfung des Knotens

> **Hinweis:** Die Anzahl der Lektionsdateien kann je nach Umfang des Stoffes zwischen den Knoten variieren. Knoten Tahāra zum Beispiel: 5 Lektionen + 1 Abschlussprüfung = 6 Dateien.

## Lektionsdateien (01 bis 05)

Jede Lektionsdatei ist ein `Object` mit dem Schlüssel `steps`: ein Array von Schritten, in dem quellenbelegte Erklärungskarten (`concept`) und Fragenkarten (`question`) abwechseln.

### 1. Erklärungskarte mit Quellen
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

### 2. Fragetypen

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
Der Nutzer zieht Wörter in die Lücken (eine Lücke wird als `___` geschrieben).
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

#### c) Reihenfolge (Scrambled Words)
Der Nutzer bringt Handlungen oder Schritte in die richtige Reihenfolge.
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

#### d) Fallbeispiel (Scenario Based)
Eine kurze Geschichte versetzt den Nutzer in eine praktische Fiqh-Situation, danach folgt eine Frage.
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

#### e) Zuordnung (Matching)
Der Nutzer verbindet Elemente aus zwei Spalten. Dieser Typ wird in den Lektionen zu Salāh, Zakāh und Haddsch verwendet.
```json
{
  "type": "question",
  "question_type": "matching",
  "question_text": "Ordne jedes ... seinem Urteil zu ...",
  "pairs": [
    { "item": "Linker Text", "match": "Passender rechter Text" }
  ],
  "explanation": "..."
}
```
In den Abschlussprüfungen steht dieser Typ direkt als `"type": "matching"` (ohne `question_type`).

### Felder

| Feld | Typ | Gilt für | Beschreibung |
|------|-----|----------|--------------|
| `steps` | `Array` | Gesamte Datei | Die abwechselnden Schritte der Lektion |
| `type` | `"concept"` oder `"question"` | Beide | Typ des Schritts |
| `title` | `String` | concept | Titel der Erklärungskarte |
| `content` | `String` | concept | Fiqh-Erklärung (Schāfi'ī, mit abweichenden Meinungen, wo vorhanden) |
| `example` | `String` | concept | Praktisches Beispiel oder realer Fall |
| `image_url` | `String` | concept / question | URL eines Bildes auf dem CDN oder ein Platzhalter im Format `{{CDN_IMAGE_*}}`, wo noch kein Bild eingefügt ist |
| `sources` | `Array[Object]` | concept | Fiqh-Referenzen `[{"book": "...", "link": "..."}]` |
| `question_type` | `String` | question | Einer der Typen: `multiple_choice` / `fill_in_the_blanks` / `scrambled_words` / `scenario_based` / `matching` |
| `question_text` | `String` | question | Fragetext oder Aufgabe |
| `scenario_text` | `String` | scenario_based | Text des Fallbeispiels |
| `options` | `Array[String]` | multiple_choice / scenario_based | Antwortmöglichkeiten für den Nutzer |
| `correct_answer_index` | `Number (0..n)` | multiple_choice / scenario_based | Index der richtigen Antwort in `options` |
| `correct_words` | `Array[String]` | fill_in_the_blanks | Die richtigen Wörter für die Lücken `___`, in Reihenfolge |
| `distractors` | `Array[String]` | fill_in_the_blanks | Zusätzliche falsche Wörter |
| `correct_order` | `Array[String]` | scrambled_words | Richtige Reihenfolge der Schritte |
| `pairs` | `Array[Object]` | matching | Zuordnungspaare `[{"item": "...", "match": "..."}]` |
| `explanation` | `String` | question | Begründung, warum die Antwort richtig ist |

## Abschlussprüfungen (Boss Level)

Die Abschlussprüfung deckt alle Lektionen des Knotens ab und wird direkt als `Array` ohne übergeordnetes Objekt gelesen.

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

In allen Abschlussprüfungen enthält `image_url` derzeit einen Platzhalter `{{CDN_IMAGE_*}}`, keine Bild-URL.

> **Für Entwickler:**
> - Lektionsdateien (01 bis 05): ein `Object` mit dem Schlüssel `steps`
> - Abschlussprüfungen: direkt ein `Array`, ohne übergeordnetes Objekt

## Dateiliste

### 01: Tahāra (Reinheit)

| Datei | Thema | Schritte | Fragetypen | Art |
|-------|-------|----------|------------|-----|
| `01_water_and_purity.json` | Arten des Wassers, Bestimmungen der Unreinheiten und Istindschā' | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + Quellen | Lektion |
| `02_wudu_fard_and_sunnah.json` | Die sechs Pflichten des Wudū' und seine Sunnahs | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + Quellen | Lektion |
| `03_nullifiers_of_wudu.json` | Die vier Aufheber des Wudū' | 8 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + Quellen | Lektion |
| `04_ghusl_and_major_purification.json` | Gründe, Säulen und Sunnahs des Ghusl | 6 | Scenario + Fill in Blanks + Scrambled + Quellen | Lektion |
| `05_tayammum_and_wiping.json` | Das Streichen über die Ledersocken (Chuffain) und Tayammum | 6 | Scenario + Fill in Blanks + Scrambled + Quellen | Lektion |
| `06_boss_level_taharah.json` | Abschlussprüfung: Tahāra | 5 Fragen | Multiple Choice | Boss Level |

### 02: Salāh (Gebet), Stufe 1

Pfad: `fiqh/02_Salah/level_1/`

| Datei | Thema | Schritte | Fragetypen | Art |
|-------|-------|----------|------------|-----|
| `01_prayer_times_and_adhan.json` | Zeiten der fünf Gebete, Bestimmungen von Adhān, Iqāma und Nachholen | 11 | Multiple Choice + Quellen | Lektion |
| `02_conditions_of_prayer.json` | Gültigkeitsbedingungen des Gebets (Bedecken der 'Aura, Reinheit von Unreinheit, Qibla, Eintritt der Zeit) | 11 | Multiple Choice + Quellen | Lektion |
| `03_pillars_and_sunnahs.json` | Säulen und Sunnahs des Gebets (Stehen, Absicht, Takbīr, Fātiha, Rukū', Sudschūd, Reihenfolge) | 12 | Multiple Choice + Matching + Quellen | Lektion |
| `04_abd_hayat_and_sujood.json` | Sunan al-Ab'ād (erster Taschahhud, Qunūt), Sunan al-Hai'āt und Bestimmungen der Niederwerfung der Vergesslichkeit | 12 | Multiple Choice + Matching + Quellen | Lektion |
| `05_nullifiers_and_disliked_acts.json` | Ungültigmacher und verpönte Handlungen im Gebet, Empfehlungen für Demut (Chuschū') und Sündentilger | 13 | Multiple Choice + Matching + Quellen | Lektion |
| `06_boss_level_salah.json` | Abschlussprüfung: Salāh, Stufe 1 | 10 Fragen | Multiple Choice + Matching | Boss Level |

Zuordnungsfragen (`matching`) in dieser Stufe: 4 in den Lektionen und 1 in der Abschlussprüfung; die übrigen sind Multiple Choice.

### 02: Salāh (Gebet), Stufe 2

Pfad: `fiqh/02_Salah/level_2/`. Behandelt fortgeschrittene Gebetsthemen: Gemeinschaftsgebet, Gebet des Reisenden, Freitagsgebet, besondere Gebete sowie die Niederwerfung der Vergesslichkeit, der Rezitation und des Dankes.

| Datei | Thema | Schritte | Fragetypen | Art |
|-------|-------|----------|------------|-----|
| `01_congregational_prayer_and_imamate.json` | Gemeinschaftsgebet sowie Bedingungen für das Folgen des Imams und das Vorbeteramt | 8 | Multiple Choice + Matching + Quellen | Lektion |
| `02_traveler_prayer.json` | Gebet des Reisenden (Verkürzung, Zusammenlegung, Bedingungen und Zusammenlegung bei Regen) | 8 | Multiple Choice + Matching + Quellen | Lektion |
| `03_friday_prayer.json` | Freitagsgebet (Bedingungen, Säulen der beiden Predigten, Einholen durch den Nachzügler) | 8 | Multiple Choice + Matching + Quellen | Lektion |
| `04_special_prayers_and_funerals.json` | Festtagsgebete, Finsternisgebet, Regengebet und Totengebet | 8 | Multiple Choice + Matching + Quellen | Lektion |
| `05_prostrations_sahw_tilawah_shukr.json` | Bestimmungen und Gründe der Niederwerfung der Vergesslichkeit, Niederwerfung der Rezitation und des Dankes | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `06_boss_level_salah_l2.json` | Abschlussprüfung: Salāh, Stufe 2 | 10 Fragen | Multiple Choice + Matching | Boss Level |

### 03: Zakāh

Pfad: `fiqh/03_Zakah/`. Diese Dateien liegen nur auf Arabisch vor und sind noch nicht in `manifest.json` aufgeführt.

| Datei | Thema | Schritte | Fragetypen | Art |
|-------|-------|----------|------------|-----|
| `01_zakat_conditions_and_eligible_wealth.json` | Bedingungen der Zakāh, zakātpflichtige Vermögensarten und Zakāh auf Vieh | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `02_zakat_trade_goods_minerals_and_co_ownership.json` | Zakāh auf Handelswaren, Schatzfunde (Rikāz) und Bodenschätze sowie Regeln des gemeinsamen Besitzes (Chulta) | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `03_zakat_nisab_and_rates.json` | Nisāb für Gold, Silber und Währungen, für Feldfrüchte und Früchte sowie für Vieh | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `04_zakat_al_fitr.json` | Zakāt al-Fitr: Bedingungen, Menge und Zeitpunkt der Entrichtung | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `05_zakat_recipients_and_etiquettes.json` | Die acht Empfängergruppen, Bedingungen der Verteilung und Etikette der Entrichtung | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `06_boss_level_zakat.json` | Abschlussprüfung: Zakāh | 10 Fragen | Multiple Choice + Matching | Boss Level |

### 04: Saum (Fasten), Stufe 1

Pfad: `fiqh/04_Sawm/level_1/`. Behandelt die Grundlagen, Bedingungen, Säulen und Ungültigmacher des Fastens in der Schāfi'ī-Rechtsschule.

| Datei | Thema | Schritte | Fragetypen | Art |
|-------|-------|----------|------------|-----|
| `01_fasting_definition_and_conditions.json` | Definition und Urteil des Fastens, Pflicht- und Gültigkeitsbedingungen sowie das Fasten des Kindes | 8 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `02_moon_sighting_and_laylat_al_qadr.json` | Feststellung des Monats Ramadan, Sichtung durch eine Einzelperson, Tag des Zweifels und Lailat al-Qadr | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `03_fasting_intention_and_abstinence.json` | Säulen des Fastens (nächtliche Absicht, freiwilliges Fasten und Imsāk) | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `04_fasting_sunnahs_and_etiquette.json` | Sunnahs des Fastens (Suhūr, Beschleunigen des Fastenbrechens, Schutz der Zunge, Freigebigkeit) | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `05_fasting_invalidators_and_disliked_acts.json` | Ungültigmacher des Fastens (offene Körperöffnungen, Erbrechen, Geschlechtsverkehr) und verpönte Handlungen | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `06_boss_level_sawm.json` | Abschlussprüfung: Saum, Stufe 1 | 10 Fragen | Multiple Choice + Scenario | Boss Level |

### 04: Saum (Fasten), Stufe 2

Pfad: `fiqh/04_Sawm/level_2/`. Behandelt fortgeschrittene Themen: Entschuldigungen, große Kaffāra (Sühneleistung), freiwilliges und verbotenes Fasten, I'tikāf (Einkehr in der Moschee) und Gelübde (Nadhr).

| Datei | Thema | Schritte | Fragetypen | Art |
|-------|-------|----------|------------|-----|
| `01_fasting_excuses_and_redemption.json` | Entschuldigungen zum Fastenbrechen, Qadā' (Nachholen) und Fidya (Krankheit, Reise, Schwangere und Stillende, hohes Alter) | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `02_fasting_expiation_and_holding_time.json` | Die große Kaffāra (Gründe, Reihenfolge der Arten) und Imsāk (Enthaltung) aus Achtung vor der Zeit | 6 | Multiple Choice + Scrambled + Scenario + Quellen | Lektion |
| `03_fasting_voluntary_and_prohibited_days.json` | Freiwilliges Fasten, verbotene und verpönte Tage sowie das Fasten in der zweiten Hälfte des Scha'bān | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `04_fasting_i'tikaf_sunnah_and_invalidators.json` | Bestimmungen des I'tikāf, Säulen, Ungültigmacher, entschuldigtes Verlassen sowie empfohlene und verpönte Handlungen | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `05_fasting_vows_and_continuity_rules.json` | Bestimmungen des uneingeschränkten und gebundenen Nadhr (Gelübdes), Unterbrechung der Aufeinanderfolge mit/ohne Entschuldigung und Bedingung des Fastens | 6 | Multiple Choice + Fill in Blanks + Scenario + Quellen | Lektion |
| `06_boss_level_sawm_l2.json` | Abschlussprüfung: Saum, Stufe 2 | 10 Fragen | Multiple Choice, mit Quellen | Boss Level |
| `fasting_enrichment_misconceptions.json` | Vertiefungsanhang: häufige Missverständnisse und Empfehlungen beim Fasten | 19 Karten | 3 Kategorien (keine Fastenbrecher, Fastenbrecher oder verpönt, wichtigste Sunnahs) | Anhang |

Der Anhang hat einen anderen Aufbau: ein Objekt mit `enrichment_id`, `enrichment_title` und `categories`; jede Kategorie hat `category_id`, `category_title` und `cards`.

### 05: Haddsch und 'Umra

Pfad: `fiqh/05_Hajj/`. Diese Dateien liegen nur auf Arabisch vor und sind noch nicht in `manifest.json` aufgeführt.

| Datei | Thema | Schritte | Fragetypen | Art |
|-------|-------|----------|------------|-----|
| `01_hajj_conditions_and_pillars.json` | Bedingungen von Haddsch und 'Umra und ihre Säulen | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `02_hajj_miqats_and_duties.json` | Zeitliche und örtliche Mīqāt, Pflichten des Haddsch, Steinigung der Dschamarāt und Übernachten in Minā | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `03_hajj_prohibitions_and_penalties.json` | Verbote im Ihrām und die Fidya bei ihrer Übertretung | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `04_hajj_fidyah_and_missed_or_blocked.json` | Pflichtopfer bei den Riten sowie Bestimmungen bei verpasstem oder verhindertem Haddsch | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `05_hajj_udhiyah_aqiqah_and_visitation.json` | Opfertier (Udhiya), 'Aqīqa und der Besuch von Medina und der Prophetenmoschee | 6 | Multiple Choice + Matching + Quellen | Lektion |
| `06_boss_level_hajj.json` | Abschlussprüfung: Haddsch und 'Umra | 10 Fragen | Multiple Choice + Matching | Boss Level |

## Einlesen im Code (Dart)

### Einlesen einer Lektion mit ihren Fragetypen:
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

### Einlesen einer Abschlussprüfung:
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

## Statistik

| Kennzahl | Wert |
|----------|------|
| Knoten in `manifest.json` | 5 (Tahāra, Salāh in zwei Stufen, Saum in zwei Stufen) |
| Dateien in `manifest.json` | 31 (6 Tahāra + 6 Salāh S1 + 6 Salāh S2 + 6 Saum S1 + 7 Saum S2) |
| Lektionsschritte in diesen Dateien | 199 Schritte + 19 Vertiefungskarten |
| Fragen der Abschlussprüfungen in diesen Dateien | 45 (5 Tahāra + 10 Salāh S1 + 10 Salāh S2 + 10 Saum S1 + 10 Saum S2) |
| Zusätzliche Dateien nur auf Arabisch | 12 (6 Zakāh + 6 Haddsch), mit 60 Lektionsschritten und 20 Prüfungsfragen |
| Fragetypen | 5 (Multiple Choice, Fill in Blanks, Scrambled, Scenario, Matching) |
| Rechtsschule | Schāfi'ī |

## Quellen

Die Erklärungskarten zitieren Werke der Schāfi'ī-Rechtsschule. Am häufigsten sind *Matn Abī Schudschā'* (*Ghāyat al-Ichtisār*), *Kifāyat al-Achyār*, an-Nawawīs *Minhādsch at-Tālibīn* und *Fath al-Qarīb al-Mudschīb*. Jede Referenz in `sources` hat einen Link zur al-Maktaba asch-Schāmila.

## Hinweise

1. **Religiöse Daten:** Alle Urteile folgen der Schāfi'ī-Rechtsschule. Jede Änderung muss von einem Fiqh-Spezialisten geprüft werden. Abweichende Meinungen der Rechtsschulen werden, wo erwähnt, im Feld `content` vermerkt.
2. **Zwei Dateiformen:** Lektionen (01 bis 05) sind `{ "steps": [...] }`, Abschlussprüfungen direkt `[...]`.
3. **Die Reihenfolge ist kumulativ:** Jeder Knoten baut auf dem vorherigen auf, und Tahāra ist die Grundlage für Salāh. Ändere die Reihenfolge nicht.

## Verwandte Dateien

- [Strukturkarte Tadschwīd](../tajweed/STRUCTURE_MAP.de.md)
