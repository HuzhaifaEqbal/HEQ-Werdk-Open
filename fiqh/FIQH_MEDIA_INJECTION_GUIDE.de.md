# 📘 Technische Standards für die Einbindung von Medien und Fiqh-Daten
## (Fiqh Media Assets & Data Injection Architecture Specification)

> ### 📌 Hauptfunktionen und Aufgabenbereich dieser Datei (File Functions & Scope):
> * **Betriebsreferenz für die Fiqh-Lernpfade:** Prüfung, Strukturierung und Medieneinbindung in den Knoten Salāh, Zakāh, Saum und Haddsch.
> * **Strenge technische Regel (Zero-Terminal Rule):** Verbot von Terminalbefehlen zum Schutz arabischer Fiqh-Vokalisierungen und ausschließliche Nutzung direkter Dateibearbeitungswerkzeuge.
> * **JSON-Schemata für Lektionen und Boss Levels:** Spezifikation des abwechselnden Arrays `steps` und der umfassenden Abschlussprüfungen.
> * **Zielgruppe:** Data Engineers, Designer islamischer Medien und KI-Modelle.

---

## 🛑 Die goldene strenge Technikregel (Zero-Terminal Rule)
> [!CAUTION]
> **Die Verwendung jeglicher Terminal- oder Konsolenbefehle (wie `run_command` oder PowerShell) ist technisch und betrieblich strikt untersagt.**
> - Die Windows-Befehlszeile weist gravierende Kodierungsprobleme (Encoding) auf, die arabische Texte und Fiqh-Vokalisierungen beschädigen und in Fragezeichen `???` verwandeln.
> - **Der Umgang mit Dateien erfolgt ausschließlich** über direkte Werkzeuge zum Lesen und Bearbeiten von Dateien: `view_file`, `replace_file_content` und `write_to_file`.

---

## 📐 Verbindliche Dateistruktur (JSON Schemas)

### 1. Tägliche Lektionsdateien (`01_*.json` bis `05_*.json`)
Jede Lektionsdatei ist ein JSON-Objekt mit einem Array `steps` im **strengen Wechsel (Concept -> Question)**:

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Titel des Fiqh-Konzepts",
      "content": "Die anerkannte Fiqh-Erklärung gemäß der Schāfi'ī-Rechtsschule. [Hinweis: Abweichende Meinungen der Rechtsschulen werden hier bei Bedarf genannt].",
      "example": "Ein praktisches Beispiel, das die Frage für den Lernenden veranschaulicht.",
      "image_url": "Link_zum_freigestellten_CDN_Bild",
      "audio_url": "Link_zur_geprueften_direkten_MP3_Audiodatei",
      "sources": [
        {
          "book": "Matn Abī Schudschā' (Ghāyat al-Ichtisār)",
          "link": "https://shamela.ws/book/9780/..."
        }
      ]
    },
    {
      "type": "question",
      "question_type": "multiple_choice | fill_in_the_blanks | scrambled_words | scenario_based",
      ...
    }
  ]
}
```

### 2. Umfassende Abschlussprüfung (`06_boss_level_*.json`)
- Direktes Array `[...]` ohne `steps`-Objekt.
- Enthält **5 anspruchsvolle und umfassende Anwendungsfragen**.
- **Benötigt keinerlei Bilder** (da es sich um eine Notfall-Ersatzprüfung handelt, die angezeigt wird, wenn die Cloud-Generierung nicht verfügbar ist).

---

## 🎧 Strategie und Regeln für Live-Audios (Audio Strategy)

### a. Koranische Belege (Quranic Ayahs)
- **Quelle:** HEQ-CDN-Server (Vers-für-Vers-Rezitationen). Jeder dort verfügbare Rezitator kann gewählt werden; der derzeit in den Lektionen verwendete Rezitator ist **Mahmūd Chalīl al-Husarī (Murattal)**.
- **URL-Muster:**
  `https://heq-cdn.b-cdn.net/quran/{reciter}/{type}/{SURAH_3DIGITS}/{AYAH_3DIGITS}.mp3`
  *(Die Liste der verfügbaren Rezitatoren und ihrer Ordner befindet sich in `audio/ayah_reciters.json`.)*
  - Beispiel Sure al-Mā'ida (005) Vers 6: `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/005/006.mp3`
  - Beispiel Sure an-Nisā' (004) Vers 43: `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/043.mp3`

### b. Prophetische Adhkār und Bittgebete (Hisn al-Muslim API)
- **Zugelassene Quelle:** Offizielle direkte Aufnahmen von Hisn al-Muslim (HTTPS).
- **URL-Muster:**
  `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_{DOOR_3DIGITS}.mp3`
- **Tabelle der zugelassenen Fiqh-Kapitel (100 % Übereinstimmung mit dem Text):**

| Kapitel | Kapitelnummer | Direkter Link | Fiqh-Verwendung |
|---|---|---|---|
| Adhkār beim Aufwachen | `002` | `.../ar_7esn_AlMoslem_by_Doors_002.mp3` | Schlaf im festen Sitz / Aufheber des Wudū' |
| Betreten der Toilette | `007` | `.../ar_7esn_AlMoslem_by_Doors_007.mp3` | Etikette der Toilette und Istindschā' |
| Verlassen der Toilette | `008` | `.../ar_7esn_AlMoslem_by_Doors_008.mp3` | Abschluss der Etikette bei der Notdurft |
| Dhikr vor dem Wudū' | `009` | `.../ar_7esn_AlMoslem_by_Doors_009.mp3` | Basmala (Wudū' und Ghusl) |
| Abschluss des Wudū' | `010` | `.../ar_7esn_AlMoslem_by_Doors_010.mp3` | Ausschließlich Sunnahs zum Abschluss des Wudū' |
| Adhān-Adhkār | `016` | `.../ar_7esn_AlMoslem_by_Doors_016.mp3` | Antworten auf den Mu'adhdhin und Bittgebet danach |
| Eröffnungsbittgebet (Istiftāh) | `017` | `.../ar_7esn_AlMoslem_by_Doors_017.mp3` | Eröffnung des Gebets |
| Bittgebet im Rukū' | `018` | `.../ar_7esn_AlMoslem_by_Doors_018.mp3` | Lobpreisung im Rukū' |
| Aufrichten aus dem Rukū' | `019` | `.../ar_7esn_AlMoslem_by_Doors_019.mp3` | Aufrechtes Stehen nach der Verbeugung (I'tidāl) |
| Bittgebet im Sudschūd | `020` | `.../ar_7esn_AlMoslem_by_Doors_020.mp3` | Lobpreisung im Sudschūd |
| Zwischen den beiden Niederwerfungen | `021` | `.../ar_7esn_AlMoslem_by_Doors_021.mp3` | Sitzen zwischen den beiden Niederwerfungen |
| Taschahhud | `023` | `.../ar_7esn_AlMoslem_by_Doors_023.mp3` | Wortlaut des Taschahhud |
| Ibrāhīm-Segensgebet | `024` | `.../ar_7esn_AlMoslem_by_Doors_024.mp3` | Segensgebet auf den Propheten nach dem Taschahhud |
| Adhkār nach dem Salām | `026` | `.../ar_7esn_AlMoslem_by_Doors_026.mp3` | Abschluss des Gebets und überlieferte Adhkār |

> ⚠️ **Strenge Regel:** Füge keinen Audiolink in einen Fiqh-Schritt ein, der keinen ausdrücklichen Dhikr-Text enthält. Wenn für eine Frage kein überlieferter Dhikr vorgesehen ist (wie beim Tayammum), füge keinen beliebigen Link hinzu.

---

## 🎨 Leitfaden für Bild-Prompts (Google Flow Prompts Guide)

### 1. Verbindlicher Kunststil (Visual Style)
- **Stil:** `A clean minimalist Islamic vector art illustration`.
- **Schattierung und Linienführung:** `Smooth digital vector lines, elegant flat cel-shading with warm earthy tones, no room elements`.
- **Strikt untersagt:** Verwendung der Begriffe `3D`, `Claymation`, `Pixar`, `Hyper-realistic`, um die vollständige Einheitlichkeit der visuellen Identität zu wahren.

### 2. Figurenidentität und islamrechtliche Konformität (Faceless & Branding)
- **Figur:** Ein muslimischer Mann in einem beigefarbenen/erdfarbenen Gewand mit weißer Gebetskappe (Kūfiyya) und gepflegtem Bart.
- **Islamrechtliche Konformität durch Ausblendung der Gesichtszüge (Faceless):**
  `The character's face has absolutely no facial features (no eyes, no nose, no mouth)`.
- **Marken- und Rechtebanner:**
  `across the eye level is a modern horizontal textured paint brush stroke banner neatly inscribed with the clean white text "HEQ Werdk"`.
  *(Dieses Banner stellt sicher, dass der App-Name beim Freistellen des Hintergrunds erhalten bleibt und zugleich die vollständige Ausblendung der Gesichtszüge gewährleistet ist.)*

### 3. Einheitlicher Freistellungs-Hintergrund (Cutout Ready Background)
- Der Hintergrund muss ein flaches, einheitliches neutrales Grau sein:
  `Completely isolated subject on a solid uniform flat grey background (#E2E8F0) for background removal cutout, zero background room elements, no windows, no walls`.

### 4. Fiqh-spezifische und anatomische Präzision (Fiqh Anatomical Precision)
Der Prompt muss die genauesten Fiqh-Details der jeweiligen Säule oder Haltung beschreiben:
- **Beim Wudū':** Waschen der Arme einschließlich der Ellenbogen mit hochgekrempeltem Gewand, Streichen über den Kopf im Bereich des Haaransatzes.
- **Bei den Ledersocken (Chuffain):** Streichen über die **Oberseite der Ledersocke** mit gespreizten Fingern, nicht über die Sohle.
- **Beim Tayammum:** Auflegen der Handflächen auf reinen Staub/Erde, Bestreichen der Arme bis zur **vollständigen Einbeziehung der Ellenbogengelenke**.
- **Beim Gebet:** Gerader Rücken im Rukū', Niederwerfung auf die sieben Körperglieder, Zeigen mit dem Zeigefinger im Taschahhud.

---

## 🔄 Schrittweiser Arbeitsablauf (Operational Workflow)

1. **Schritt 1: Prüfung der Fiqh-Datei:**
   - Lesen der Zieldatei und Herausarbeiten der zentralen Schritte, die Bilder und Audios benötigen.
2. **Schritt 2: Vorstellung der Audios und Prompts gegenüber dem Nutzer:**
   - Vorbereitung zu 100 % passender Audiolinks.
   - Vorbereitung englischer Flow-Prompts gemäß den oben genannten Regeln.
3. **Schritt 3: Einfügen der Audios:**
   - Unmittelbar nach Zustimmung des Nutzers werden die Audiolinks per `replace_file_content` in die Datei eingefügt.
4. **Schritt 4: Empfang und Einfügen der Bildlinks:**
   - Der Nutzer generiert die Bilder in Flow, stellt den Hintergrund frei und lädt sie auf Bunny CDN hoch (`werdk-cdn.b-cdn.net/tahara/...`).
   - Prüfung der Links mittels `read_url_content` zur Sicherstellung der Erreichbarkeit.
   - Einfügen der Bildlinks in `image_url` anstelle der temporären Platzhalter `{{CDN_IMAGE_...}}`.
5. **Schritt 5: Abschließende Prüfung und Freigabe:**
   - Vollständige Durchsicht der Datei sowie Prüfung der JSON-Validität, des Fehlens unersetzter Platzhalter und der Korrektheit von Zahlen und Quellen.

---
*Dieser Leitfaden wurde als verbindlicher Standard für alle Phasen des Projekts HEQ Werdk erstellt — September 2026*
