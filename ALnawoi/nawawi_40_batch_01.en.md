# Nawawi Forty Hadith — Batch 01

This page describes the structure of [`nawawi_40_batch_01.json`](./nawawi_40_batch_01.json) and how to read it. The file holds hadiths 1–10 of Al-Nawawi's Forty Hadiths.

## File structure

- The file is UTF-8 JSON, and its content is an `Array` of ten hadith objects.
- Each hadith is a standalone object, with no wrapper layer around the array.
- Field names are fixed as shown in the table below; do not depend on the order in which they appear in the file.
- File names and narrator IDs use Latin characters to avoid encoding issues across different systems, whereas the scholarly content is in Arabic.
- In the translated versions (`nawawi_40_batch_01.en.json`, `.de.json`, `.ru.json`) the text fields are translated, the Arabic text stays in `matn`, and a `matn_translation` field holds the translation of the hadith quoted from HadeethEnc.com. See [README.en.md](./README.en.md).

## Hadith Fields

| Field | Type | Description |
|---|---|---|
| `hadithId` | `string` | Fixed identifier for the hadith in the format `nawawi_40_01` through `nawawi_40_10`. |
| `number` | `integer` | Number of the hadith in Al-Nawawi's Forty Hadiths, from 1 to 10 in this batch. |
| `title` | `string` | Brief title of the hadith. |
| `matn` | `string` | The text of the hadith in Arabic with diacritical vocalization. Authentic narrations may vary in wording; the text here is the wording selected for this batch. |
| `primarySahabi` | `string` | The Companion to whom the hadith is attributed in the adopted chain, together with the blessing formula (*taraddi*). |
| `takhrij` | `string` | Takhrij (source citation): source name and hadith number, and it may specify which source was used for the detailed isnad chain. This is descriptive text rather than a structured sub-object for automated parsing. |
| `authenticity` | `string` | Overall grading of the hadith as reported by the file; do not confuse it with an individual narrator's grading in `grade`. |
| `isnadChain` | `array<object>` | Narrators of the selected isnad chain ordered from the compiler's teacher up to the Companion. |
| `coreFiqhTopics` | `array<string>` | Core jurisprudential or creedal topics associated with the hadith. |
| `briefMeaning` | `string` | Concise explanation of the meaning of the hadith. |
| `pedagogicalPoints` | `array<string>` | Brief educational takeaways. |

## Narrator Fields Inside `isnadChain`

| Field | Type | Description |
|---|---|---|
| `step` | `integer` | Position of the narrator in the chain. Starts from the narrator from whom the compiler narrated directly and ends with the Companion. |
| `narratorId` | `string` | Narrator identifier used as a graph node to link across hadiths. The same ID is reused whenever the same narrator appears in more than one isnad. |
| `name` | `string` | Standard or best-known name of the narrator. |
| `role` | `string` | Narrator type; values present in this batch: `راوٍ` (narrator) or `صحابي` (Companion). |
| `generation` | `string` | Biographical tier (*tabaqah*) or generation. Values used: `الصحابة` (Companions), `كبار التابعين` (Senior Successors), `أوساط التابعين` (Middle Successors), `صغار التابعين` (Junior Successors), `أتباع التابعين` (Followers of the Successors). |
| `grade` | `string` | Brief statement of narrator reliability (*al-jarh wa-l-ta'dil*). Descriptive text, not a single standardized value that can be ranked programmatically without a separate mapping dictionary. |
| `deathYearHijri` | `integer \| null` | Hijri year of death. `null` means the year was not established with sufficient certainty in this batch and does not imply that the narrator is unknown. |
| `city` | `string` | Region or city associated with the narrator's residence or transmission in biographical works. Residence may vary across stages of life. |

## Reading the Isnad as a Graph

Each element in `isnadChain` represents a narrator node. Connect adjacent nodes according to `step` within the same hadith; for example, the node with `step: 1` connects to the node with `step: 2`, and the path continues until the Companion in the last element. Use `narratorId` as the node key and `hadithId` to identify which path it belongs to.

The displayed isnad is **a single selected chain** from the takhrij source, not an exhaustive enumeration of all chains of the hadith or all narrators in other narrations. `takhrij` may cite both al-Bukhari and Muslim while `isnadChain` details the chain of only one of them; the text clarifies this where available. Do not add the compiler himself as a node in the chain: the first narrator here is his direct teacher named in the chain.

## Batch and Sources

Includes IDs `nawawi_40_01` through `nawawi_40_10`. The takhrij numbers inside `takhrij` are hadith numbers within their respective collections, not unified numbers across books. This batch relies on authentic narrations from Sahih al-Bukhari and Sahih Muslim according to the takhrij recorded for each hadith.

Al-Nawawi omitted the isnads from the text of *The Forty* to make memorization easier; therefore, the detailed isnads here are drawn from the chains in the takhrij sources rather than from the text of *The Forty* itself. Furthermore, variation in matn wording across chains is expected, so do not merge wordings from different narrations into a single text without documenting it.

## JavaScript Usage Example

```js
import { readFile } from "node:fs/promises";

const hadiths = JSON.parse(
  await readFile("nawawi_40_batch_01.json", "utf8")
);

for (const hadith of hadiths) {
  const chain = [...hadith.isnadChain].sort((a, b) => a.step - b.step);
  console.log(hadith.hadithId, chain.map((narrator) => narrator.narratorId));
}
```

## Extension Notes

- Preserve field names and types when adding new batches.
- Do not infer a death date from `null`, and do not convert textual gradings into numeric scores without defining a conversion methodology.
- If another chain is added for the same hadith, document it as an independent path in a future schema version or separate file; do not mix its narrators with the current chain inside a single array without distinguishing the chains.
- When adding a narration graded as weak, explicitly include the phrase `رواية ضعيفة` (weak narration) in the grading or documentation metadata, rather than relying solely on an individual narrator's evaluation.
