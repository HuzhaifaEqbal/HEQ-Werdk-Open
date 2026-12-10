# 📚 Leitfaden und Datenstruktur des Sira-Lernpfads (Seerah Learning Path Data)
## (Seerah Chronological Learning Path Schema & Integration Guide)

> ### 📌 Hauptfunktionen und Aufgaben dieser Datei (File Functions & Scope):
> * **Integrationsleitfaden für die Sira-Daten:** Dokumentation des Dateibaums und der acht Kapitel im Format UTF-8 JSON.
> * **Datenschema (JSON Schema):** Details zur Lektionskennung (`lesson_id`), zu den Titeln und zum Array der alternierenden Schritte (`steps`).
> * **Dokumentation der Fragetypen:** Multiple Choice, historische Szenarien, Lückentexte und Ordnen von Ereignissen.
> * **Zielgruppe:** Backend-Entwickler, App-Entwickler und Data Engineers.

---

## Ordnerstruktur

```text
Alsira_Alnabauia/
├── promt_for_data.md                     # Ursprüngliche Projektvorgabe
├── seerah_path_plan.md                   # Kursplan und redaktionelle Regeln
├── README_data.md                        # Dieser Daten- und Integrationsleitfaden
└── data/
    ├── 01_makka_w_wlada_alrasul.json      # Mekka, Geburt, Familie und Jugend
    ├── 02_alwahy_waldawa_fi_makka.json    # Offenbarung und mekkanische Mission
    ├── 03_altamhid_lilhijra.json          # Kontakte zu Yathrib und Treueide
    ├── 04_alhijra_wbina_almadina.json    # Hidschra und Gesellschaft in Medina
    ├── 05_tathbit_almujtama_waldifaa.json # Schlachten, Verträge und Verteidigung
    ├── 06_ittisaa_aldawa_wfath_makka.json # Ausbreitung, Feldzüge und Mekka
    ├── 07_hajjat_alwadaa_walwufud.json   # Tabūk, Delegationen und Abschiedspilgerfahrt
    └── 08_akhir_hayat_alrasul_wathar_alrisala.json # Letzte Krankheit und Vermächtnis
```

Dateinamen verwenden kleingeschriebene lateinische Transliteration, Ziffern und Unterstriche, um Unicode-Dateinamenprobleme auf Servern zu vermeiden. In den für die Nutzer sichtbaren Titeln und Lektionstexten wird die Zielsprache (im Original Arabisch) verwendet.

## Datenformat

Jede Datei ist ein JSON-Array von Lektionen. Jede Lektion besitzt eine stabile `lesson_id`, einen `title` und ein geordnetes `steps`-Array. Die aktuellen Lektionen umfassen sechs Schritte, die zwischen `concept` und `question` abwechseln und mit einer Frage enden.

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

## Quellen, Bilder und Überlieferungsprüfung

- Jede Erklärungskarte enthält ein `sources`-Array mit Quellenname und Link. Beim Hinzufügen von Inhalten sind direkte Hadithe, Koranstellen oder eine einschlägige Sira-Quellenseite zu bevorzugen.
- Füge `image_url` nur dort hinzu, wo eine Karte oder Illustration dem Lernenden hilft, und verwende einen vereinbarten CDN-Platzhalter wie `{{CDN_IMAGE_BADR_MAP}}`. Ersetze Platzhalter, sobald die freigegebenen Assets verfügbar sind.
- Stelle keinen ungesicherten Bericht als feststehende Tatsache dar. Wenn eine schwache Überlieferung zur redaktionellen Prüfung aufgenommen wird, setze die exakte Kennzeichnung **`رواية ضعيفة`** (schwache Überlieferung) unmittelbar neben ihren Text und gib, sofern verfügbar, die Quelle des Urteils über die Schwäche an. Die aktuellen Dateien vermeiden es, sich auf als schwach erkannte Überlieferungen zu stützen; umstrittene Einzelheiten werden vorsichtig dargestellt oder weggelassen.
- Vermeide es, umstrittene genaue Daten als gesichert anzugeben. Nenne den bekannten Zeitraum und erläutere Unsicherheiten, wo dies nötig ist.

## Inhalte hinzufügen oder ändern

1. Füge die Lektion in die passende chronologische Kapiteldatei ein und halte `lesson_id` projektweit eindeutig.
2. Behalte 5–8 Schritte pro Lektion bei; verwende eine gerade Anzahl, wenn `concept`- und `question`-Karten ausgehend von einer `concept`-Karte abwechseln.
3. Gib auf jeder Erklärungskarte Quellen an und variiere die Fragetypen innerhalb einer Lektion.
4. Verwende kleingeschriebene lateinische Transliteration für neue Dateinamen und stabile IDs sowie die Zielsprache (im Original Arabisch) für lernendensichtbare Inhalte.
5. Aktualisiere diese README und `seerah_path_plan.md`, wenn sich die Ordnerstruktur oder die Kapitelreihenfolge ändert.

Die JSON-Dateien wurden nach der Generierung erfolgreich geparst. Integratoren können jede Datei als Lektions-Array laden und `steps` in der gespeicherten Reihenfolge darstellen.
