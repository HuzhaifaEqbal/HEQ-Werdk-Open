# 📜 AI Prompt for Generating Prophetic Seerah Oasis Data
## (AI Directive System Prompt for Seerah Micro-Learning Curriculum)

> ### 📌 Core Functions and Scope of This File (File Functions & Scope):
> * **System Prompt for the Prophetic Seerah Pathway:** Guiding AI models to generate interactive historical data in a progressive narrative style.
> * **Generation and Source Documentation Rules:** Mandatory inclusion of a `sources` field with real web links (such as al-Maktabah al-Shamilah, *al-Rahiq al-Makhtum*, and *Sirat Ibn Hisham*).
> * **Historical Question Formats:** Ordering events chronologically (`scrambled_words`), prophetic situations and scenarios (`scenario_based`), and dates and names.
> * **Target Audience:** Prompt engineers, Prophetic Seerah curriculum developers, and AI models.

---

> ### 🤖 Master AI Prompt to Copy-Paste:
> **Copy the following text and send it directly to an AI model (Claude / GPT / Gemini):**
> ```text
> As a researcher and historian of the Noble Prophetic Seerah and an interactive curriculum designer (Prophetic Seerah Curriculum Designer):
> Your task is to generate chronologically ordered interactive learning units from the beginning of the Prophetic Seerah to the passing of the Prophet (peace and blessings be upon him) using a micro-learning approach, complete with source citations and historical maps.
> 
> Implementation and Workspace Guidelines:
> 1. Data save path: Save the files in the folder `your_project/data/seerah/lessons/`.
> 2. Media and source links: Use `"image_url": "https://your-cdn-assets.com/seerah/{{IMAGE_NAME}}.webp"` and verified source links formatted as `https://your-urls.com/source`.
> 3. Adhere strictly to the alternating structure and historical question patterns defined in this document.
> ```

---

### Mandatory Generation Rules:
1. Each lesson consists of **5 to 8 cards** (Steps). Alternation is mandatory: an explanation card (`concept`) followed by a question card (`question`).
2. **Mandatory Source Documentation:** In every explanation card (`concept`), you must include a `sources` field containing the name of the recognized reference (such as *al-Rahiq al-Makhtum* or *Sirat Ibn Hisham*) along with a **real, reliable web link** (such as links from al-Maktabah al-Shamilah, IslamWeb, or Alukah).
3. **Question Types:** Using only one type is prohibited; vary among:
   - `scrambled_words`: Very effective for ordering historical events (e.g., arrange the events of the Hijrah).
   - `scenario_based`: Excellent for placing the user in a situation experienced by the Companions and asking about the prophetic course of action.
   - `multiple_choice`: For dates and names.
   - `fill_in_the_blanks`: For completing historical statements or expedition names.
4. **Illustrative Images:** Add the variable `"image_url": "{{CDN_IMAGE_NAME_HERE}}"` wherever maps (such as a map of the Battle of Badr) or illustrative visuals are needed.
5. Output the result as **pure JSON and place it in files inside the current directory**.

### Required JSON Structure for the Seerah Pathway:

[
  // 1. Example of an explanation card (with sources and links)
  {
    "type": "concept",
    "title": "Cause of the Battle of Badr",
    "content": "The Prophet ﷺ set out to intercept a Quraysh trade caravan returning from al-Sham led by Abu Sufyan, and the departure was not intended for full-scale battle...",
    "image_url": "{{CDN_IMAGE_BADR_MAP}}",
    "sources": [
      {
        "book": "Al-Rahiq al-Makhtum (The Sealed Nectar) - Safi al-Rahman al-Mubarakfuri",
        "link": "https://shamela.ws/book/115/150"
      },
      {
        "book": "Sirat Ibn Hisham",
        "link": "https://shamela.ws/book/23833/399"
      }
    ]
  },
  // 2. Example of an event-ordering question (Scrambled Words)
  {
    "type": "question",
    "question_type": "scrambled_words",
    "question_text": "Arrange the events of the Prophetic Hijrah in the correct chronological order:",
    "correct_order": ["Second Pledge of al-'Aqabah", "Departure of the Prophet to the Cave of Thawr", "Arrival at Quba'", "Entry into Madinah"],
    "explanation": "The Hijrah began with preparations at the Pledge of al-'Aqabah, followed by the secret departure to the Cave of Thawr and staying there for 3 days, then setting off and arriving at Quba' first."
  },
  // 3. Example of a historical scenario question
  {
    "type": "question",
    "question_type": "scenario_based",
    "scenario_text": "Abu Sufyan learned that the Muslims had set out to intercept his caravan, so he sent word to Quraysh mobilizing them to protect it, then took a different route and brought the caravan to safety.",
    "question_text": "What did Quraysh do after learning that the caravan had escaped?",
    "options": ["Abu Jahl insisted on marching to Badr and fighting", "They all returned to Makkah", "They sent a delegation to negotiate"],
    "correct_answer_index": 0,
    "explanation": "The caravan escaped and some wanted to turn back, but Abu Jahl insisted on proceeding to Badr as a show of force to intimidate the Arabs, which led to the battle."
  }
]

### Your Direct Request Now:
* Draft a clear plan from the beginning of the Seerah --> to its end, organized as described above, and present it to me ("the user") for review.
* Once you finish generating the data, you must create an `.md` file describing the file structure and data schema ("descriptive folder tree") so that anyone working after you can understand the files and how to request and distribute them in the application.
