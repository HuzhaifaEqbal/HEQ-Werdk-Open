# Daten des Sira-Lernpfads

Diese Datei beschreibt den Aufbau des Sira-Ordners, die Felder der JSON-Dateien, die Fragetypen und das Hinzufügen neuer Lektionen.

## Ordnerstruktur

```text
AlSera_Alnabaoia/
├── README.md                                   # Leitfaden des Ordners und Abruf-Links
├── manifest.json                               # Verzeichnis der Kapitel und Lektionszahlen
├── 01_makka_w_wlada_alrasul.json               # Mekka, Geburt, Familie und Jugend
├── 02_alwahy_waldawa_fi_makka.json             # Offenbarung und der Ruf in Mekka
├── 03_altamhid_lilhijra.json                   # Kontakte zu Yathrib und Treueide
├── 04_alhijra_wbina_almadina.json              # Hidschra und Gesellschaft in Medina
├── 05_tathbit_almujtama_waldifaa.json          # Schlachten, Verträge und Verteidigung
├── 06_ittisaa_aldawa_wfath_makka.json          # Ausbreitung, Feldzüge und die Eroberung Mekkas
├── 07_hajjat_alwadaa_walwufud.json             # Tabūk, Delegationen und Abschiedspilgerfahrt
├── 08_akhir_hayat_alrasul_wathar_alrisala.json # Letzte Krankheit und Vermächtnis
├── Alle_md_File/
│   ├── README_data.md                          # Diese Datei
│   └── seerah_path_plan.md                     # Plan der Kapitel und Lektionen, redaktionelle Regeln
└── sira_asstes/                                # Ergänzende JSON-Dateien: Zusammenfassungen von Sira-Lehreinheiten, nach Zeitmarken gegliedert
```

Zu jeder JSON- und Markdown-Datei im Hauptordner und in `Alle_md_File/` gibt es übersetzte Fassungen mit demselben Namen und einer Sprachendung (`.en`, `.de`, `.ru`). Die übersetzten Dateien enthalten dieselben Lektionen mit denselben `lesson_id`-Werten und derselben Zahl von Schritten.

Dateinamen verwenden kleingeschriebene lateinische Transliteration, Ziffern und Unterstriche, um Unicode-Probleme bei Dateinamen auf Servern zu vermeiden. Titel und Lektionstexte für die Lernenden stehen in der Sprache der jeweiligen Datei.

## Datenformat

Jede Datei ist ein JSON-Array von Lektionen. Jede Lektion besitzt eine stabile `lesson_id`, einen `title` und ein geordnetes `steps`-Array. Alle aktuellen Lektionen (59) haben sechs Schritte, die zwischen `concept` und `question` abwechseln und mit einer Frage enden.

```json
{
  "lesson_id": "01_example_lesson",
  "title": "Titel der Lektion",
  "steps": [
    {
      "type": "concept",
      "title": "Titel der Karte",
      "content": "Erklärungstext",
      "sources": [{ "book": "Name der Quelle", "link": "https://example.org/source" }]
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "Fragetext",
      "options": ["Option 1", "Option 2", "Option 3"],
      "correct_answer_index": 0,
      "explanation": "Begründung der Antwort"
    }
  ]
}
```

## Fragefelder

- `multiple_choice`: `options` und nullbasierter `correct_answer_index`.
- `scenario_based`: `scenario_text`, `options` und nullbasierter `correct_answer_index`.
- `fill_in_the_blanks`: `answer`.
- `scrambled_words`: `correct_order` in chronologischer Reihenfolge.
- Jede Frage enthält `question_type`, `question_text` und `explanation`.

## Quellen, Bilder und die Bewertung von Überlieferungen

- Jede Erklärungskarte enthält ein `sources`-Array mit Quellenname und Link. Beim Hinzufügen von Inhalten sind direkte Hadith- oder Koranbelege oder eine passende Seite einer Sira-Quelle vorzuziehen.
- `image_url` wird nur dort hinzugefügt, wo eine Karte oder Illustration den Lernenden hilft. Die aktuellen Werte sind Platzhalter wie `{{CDN_IMAGE_BADR_MAP}}` (in 8 Karten); sie werden durch Bildlinks ersetzt, sobald die freigegebenen Bilder vorliegen.
- Ein ungesicherter Bericht wird nicht als feststehende Tatsache dargestellt. Wird eine schwache Überlieferung zur Prüfung aufgenommen, steht unmittelbar neben ihrem Text die wörtliche Kennzeichnung **`رواية ضعيفة`** (schwache Überlieferung), und die Quelle des Urteils über die Schwäche wird, sofern verfügbar, angegeben. Die aktuellen Dateien stützen sich nicht auf als schwach bekannte Überlieferungen; umstrittene Einzelheiten werden vorsichtig dargestellt oder weggelassen.
- Umstrittene genaue Daten werden nicht als gesichert angegeben. Genannt wird der bekannte Zeitraum, und Unsicherheiten werden bei Bedarf erläutert.

## Inhalte hinzufügen oder ändern

1. Die Lektion in die passende chronologische Kapiteldatei einfügen und `lesson_id` projektweit eindeutig halten.
2. 5–8 Schritte pro Lektion; eine gerade Anzahl, wenn Erklärungs- und Fragekarten abwechseln und mit einer Erklärungskarte beginnen.
3. Auf jeder Erklärungskarte Quellen angeben und die Fragetypen innerhalb einer Lektion variieren.
4. Für neue Dateinamen und stabile IDs kleingeschriebene lateinische Transliteration verwenden, für Lerntexte die Sprache der Datei.
5. Diese Datei und `seerah_path_plan.md` aktualisieren, wenn sich die Ordnerstruktur oder die Kapitelreihenfolge ändert.

## Verwendung

Jede Kapiteldatei kann als Array von Lektionen geladen werden; `steps` werden in der gespeicherten Reihenfolge dargestellt.
