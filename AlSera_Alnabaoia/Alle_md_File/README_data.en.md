# Seerah learning path data

This file describes the layout of the Seerah folder, the fields of the JSON files, the question types, and how to add new lessons.

## Folder tree

```text
AlSera_Alnabaoia/
├── README.md                                   # Folder guide and fetch links
├── manifest.json                               # Index of chapters and lesson counts
├── 01_makka_w_wlada_alrasul.json               # Makkah, birth, family and upbringing
├── 02_alwahy_waldawa_fi_makka.json             # Revelation and the call in Makkah
├── 03_altamhid_lilhijra.json                   # Contacts with Yathrib and the pledges
├── 04_alhijra_wbina_almadina.json              # Hijrah and the Madinah community
├── 05_tathbit_almujtama_waldifaa.json          # Battles, treaties and defence
├── 06_ittisaa_aldawa_wfath_makka.json          # Outreach, campaigns and the conquest of Makkah
├── 07_hajjat_alwadaa_walwufud.json             # Tabuk, delegations and the Farewell Pilgrimage
├── 08_akhir_hayat_alrasul_wathar_alrisala.json # Final illness and legacy
├── Alle_md_File/
│   ├── README_data.md                          # This file
│   └── seerah_path_plan.md                     # Chapter and lesson plan, editorial rules
└── sira_asstes/                                # Supporting JSON files: summaries of Seerah lesson episodes, split by timestamp
```

Every JSON and Markdown file in the root and in `Alle_md_File/` has translated copies with the same name and a language suffix (`.en`, `.de`, `.ru`). The translated files contain the same lessons, with the same `lesson_id` values and the same number of steps.

File names use lowercase Latin transliteration, digits and underscores to avoid Unicode filename issues on servers. Titles and lesson text shown to the learner are in the language of the file.

## Data format

Each file is a JSON array of lessons. Each lesson has a stable `lesson_id`, a `title`, and an ordered `steps` array. All current lessons (59) have six steps, alternating `concept` and `question`, and end with a question.

```json
{
  "lesson_id": "01_example_lesson",
  "title": "Lesson Title",
  "steps": [
    {
      "type": "concept",
      "title": "Card Title",
      "content": "Explanation text",
      "sources": [{ "book": "Source Name", "link": "https://example.org/source" }]
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "Question text",
      "options": ["Option 1", "Option 2", "Option 3"],
      "correct_answer_index": 0,
      "explanation": "Reason for the answer"
    }
  ]
}
```

## Question fields

- `multiple_choice`: `options` and zero-based `correct_answer_index`.
- `scenario_based`: `scenario_text`, `options`, and zero-based `correct_answer_index`.
- `fill_in_the_blanks`: `answer`.
- `scrambled_words`: `correct_order` in chronological order.
- Every question has `question_type`, `question_text`, and `explanation`.

## Sources, images and the grading of reports

- Every concept card has a `sources` array with a source name and link. When adding material, prefer a direct hadith or Quran reference, or a relevant page of a Seerah source.
- Add `image_url` only where a map or illustration helps the learner. The current values are placeholders such as `{{CDN_IMAGE_BADR_MAP}}` (in 8 cards); they are replaced with image links once the approved images are available.
- Do not present an unverified report as established fact. If a weak report is included for review, put the exact label **`رواية ضعيفة`** ("weak narration") right beside its text and cite the source of the weakness judgment when available. The current files do not rely on reports known to be weak; disputed details are described cautiously or left out.
- Do not assert disputed exact dates. Give the well-known period and explain the uncertainty where needed.

## Adding or changing content

1. Add the lesson to the right chronological chapter file, keeping `lesson_id` unique across the project.
2. Keep 5–8 steps per lesson; use an even count if concept and question cards alternate starting with a concept card.
3. Give sources on every concept card and vary the question types within a lesson.
4. Use lowercase Latin transliteration for new file names and stable IDs, and the language of the file for learner-facing text.
5. Update this file and `seerah_path_plan.md` if the folder structure or the chapter order changes.

## Usage

Load each chapter file as an array of lessons and render `steps` in their stored order.
