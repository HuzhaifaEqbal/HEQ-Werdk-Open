# 📜 Spezifikation und Fortschrittsregister des Lernpfads Fiqh und tägliche Gottesdienste
## (Fiqh Curriculum Engineering Specification & Media Status Registry)

> ### 📌 Hauptfunktionen und Aufgabenbereich dieser Datei (File Functions & Scope):
> * **Fortschrittsregister des Fiqh-Curriculums (Schāfi'ī-Rechtsschule):** Dokumentation der zu 100 % abgeschlossenen Lektionen für die Knoten Tahāra, Salāh (Stufe 1 und 2) sowie Saum.
> * **Strenge Betriebsregeln:** Verbot von Terminalbefehlen zum Schutz arabischer Zeichen, Verbot von Audio-Wiederholungen sowie Regeln für anatomisch genaue Bildbeschreibungen.
> * **Register der genehmigten Audios und Links:** Vollständige Auflistung aller Audio-Belege (Vers-für-Vers-Rezitationen vom HEQ-CDN-Server) und Hisn-al-Muslim-Aufnahmen zur Vermeidung von Duplikaten.
> * **Zielgruppe:** Fiqh-Curriculum-Ingenieure, Entwickler islamischer Inhalte und KI-Modelle, die für den Aufbau der Fiqh-Lernpfade zuständig sind.

---

## 🛑 Strenge Betriebsregeln (Strict Rules) — Ausnahmslos einzuhalten

### 1. Absolute Null-Terminal-Regel (Zero-Terminal Rule)
* ⚠️ **Die Verwendung jeglicher Terminal- oder Konsolenbefehle (wie `run_command` oder PowerShell) ist strikt untersagt.**
* **Grund:** Die Windows-Eingabeaufforderung (PowerShell / CMD) weist schwerwiegende Fehler bei der Verarbeitung arabischer UTF-8-Zeichen auf; die Ausführung eines Befehls kann arabische Texte und Fiqh-Vokalisierungen beschädigen und Dateien in Fragezeichen `???` verwandeln.
* **Ausschließliche Arbeitsweise:** Verwende immer die direkten Bearbeitungswerkzeuge: `view_file`, `replace_file_content` und `write_to_file`.

### 2. Schrittweises Arbeiten Datei für Datei (One File at a Time)
* Bearbeite niemals mehrere Dateien gleichzeitig in einem Schritt.
* Öffne die Datei, prüfe sie fachlich nach dem Fiqh, schlage geeignete Audios vor und prüfe sie, beschreibe die Bilder anatomisch präzise auf Arabisch, warte auf die CDN-Links vom Nutzer, füge sie ein, prüfe die Gültigkeit des JSON und gehe erst dann zur nächsten Datei über.

### 3. Striktes Verbot der Wiederholung von Audio-Links (No Audio Repetition)
* Es gilt eine strikte Regel: **Kein Audioclip (Koranvers oder Dhikr), der in einer früheren Lektion verwendet wurde, darf jemals wiederholt werden.**
* Ziehe die untenstehende Audiotabelle heran, um zu prüfen, was bereits verwendet wurde.

### 4. Regel für Bildbeschreibungen (Arabic Physical Descriptions Only)
* ⚠️ **Das Erstellen englischer Prompts zur Bildgenerierung ist untersagt.**
* **Grund:** Bildgenerierungs-Engines fügen zufällige englische Texte und entstellte lateinische Wörter in die Bilder ein.
* **Stattdessen erforderlich:** Bereitstellung einer **präzisen, anschaulichen physischen Beschreibung auf Arabisch**, damit der Nutzer die Bilder selbst generieren kann, mit Fokus auf **Vergleichsbilder (Side-by-Side)** zur Unterscheidung von Gültigem gegenüber Ungültigem oder Verpöntem.

### 5. Niemals Bild-Platzhalter löschen (Preserve Placeholders)
* Wenn der Nutzer entscheidet, Bilder für eine bestimmte Lektion oder für Boss-Level-Dateien zu überspringen, **lösche den Platzhalter `{{CDN_IMAGE_...}}` niemals**; belasse ihn an seiner Stelle in der JSON-Datei für die spätere Verwendung.

### 6. Zugelassene Audioquellen
* **Koranische Belege:** Ausschließlich vom HEQ-CDN-Server Vers für Vers; jeder dort verfügbare Rezitator darf gewählt werden (Standard: Mahmūd Chalīl al-Husarī, Murattal). Muster: `https://heq-cdn.b-cdn.net/quran/{reciter}/{type}/{SURAH_3DIGITS}/{AYAH_3DIGITS}.mp3`
* **Bittgebete und Adhkār:** Aus den offiziellen Aufnahmen von Hisn al-Muslim (`hisnmuslim.com`).
* Verwende keinen anderen Audioserver.

---

## 📊 Aktueller Projektstand (zu 100 % abgeschlossen)

### 1. Knoten Tahāra (`01_Taharah/`) — 100 % abgeschlossen ✅
* Alle Lektionsdateien (01 bis 05) + Boss-Level-Datei (06).
* Vollständig versehen mit freigestellten Bildern, Live-Audios und Quellen der Schāfi'ī-Rechtsschule.

### 2. Knoten Salāh (`02_Salah/`) — In beiden Stufen 100 % abgeschlossen ✅
* **Stufe 1 (`level_1/`):** 6 vollständige Dateien mit Medien und Quellen.
* **Stufe 2 (`level_2/`):** 6 vollständige Dateien:
  * `01_congregational_prayer_and_imamate.json` (4 Bilder + 2 Audios)
  * `02_traveler_prayer.json` (4 Bilder + 2 Audios)
  * `03_friday_prayer.json` (4 Bilder + 2 Audios)
  * `04_special_prayers_and_funerals.json` (4 Bilder + 2 Audios)
  * `05_prostrations_sahw_tilawah_shukr.json` (3 Bilder + 2 Audios)
### 3. Knoten Saum (`04_Sawm/`)
* **Stufe 1 (`level_1/`):** 100 % abgeschlossen ✅
  * `01_fasting_definition_and_conditions.json` (4 CDN-Bilder + 2 Audios: al-Husarī 2:183 und Hisn al-Muslim 176)
  * `02_moon_sighting_and_laylat_al_qadr.json` (3 CDN-Bilder + 2 Audios: Hisn al-Muslim 175 und al-Husarī 97:1)
  * `03_fasting_intention_and_abstinence.json` (3 CDN-Bilder + 2 Audios: al-Husarī 98:5 und Hisn al-Muslim 186)
  * `04_fasting_sunnahs_and_etiquette.json` (3 CDN-Bilder + 2 Audios: al-Husarī 2:187 und Hisn al-Muslim 184)
  * `05_fasting_invalidators_and_disliked_acts.json` (3 CDN-Bilder + 2 Audios: al-Husarī 2:184 und Hisn al-Muslim 250)
* **Stufe 2 (`level_2/`):** 100 % abgeschlossen ✅
  * `01_fasting_excuses_and_redemption.json` (3 CDN-Bilder + 2 Audios: al-Husarī 4:28 und Hisn al-Muslim 183)
  * `02_fasting_expiation_and_holding_time.json` (3 CDN-Bilder + 2 Audios: al-Husarī 58:4 und Hisn al-Muslim 196)
  * `03_fasting_voluntary_and_prohibited_days.json` (3 CDN-Bilder + 2 Audios: al-Husarī 33:35 und Hisn al-Muslim 237)
  * `04_fasting_i'tikaf_sunnah_and_invalidators.json` (3 CDN-Bilder + 2 Audios: al-Husarī 2:125 und Hisn al-Muslim Kapitel 014)
  * `05_fasting_vows_and_continuity_rules.json` (3 CDN-Bilder + 2 Audios: al-Husarī 76:7 und Hisn al-Muslim 136)
  * `06_boss_level_sawm_l2.json` (10 fachlich geprüfte Fragen unter vollständiger Beibehaltung der Bild-Platzhalter)

---

## 🎧 Gesamtregister aller verwendeten Audios (Wiederverwendung untersagt)

Jeder untenstehende Link wurde geprüft und in früheren Lektionen verbraucht; **er darf nicht wiederholt werden**:

### a. Koranische Belege (aktueller Rezitator: Mahmūd Chalīl al-Husarī — Murattal)
Muster: `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/{SURAH_3DIGITS}/{AYAH_3DIGITS}.mp3`

| Sure und Vers | Direkter Link | Fiqh-Thema |
|---|---|---|
| al-Furqān 48 (25:48) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/025/048.mp3` | Reinheit des Regen- und Meerwassers |
| al-Muddaththir 4 (74:4) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/074/004.mp3` | Pflicht zur Reinigung der Kleidung für das Gebet |
| al-Mā'ida 6 (5:6) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/005/006.mp3` | Der große Wudū'-Vers und seine Säulen |
| an-Nisā' 43 (4:43) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/043.mp3` | Tayammum und Gründe für Ghusl |
| al-Baqara 185 (2:185) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/185.mp3` | Fiqh der Erleichterungen: Erschwernis zieht Erleichterung nach sich |
| al-Isrā' 78 (17:78) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/017/078.mp3` | Zeiten der Pflichtgebete |
| al-A'rāf 31 (7:31) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/007/031.mp3` | Bedingung des Bedeckens der 'Aura und der angemessenen Kleidung |
| al-Baqara 144 (2:144) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/144.mp3` | Bedingung der Ausrichtung zur Qibla (Ka'ba) |
| al-Baqara 238 (2:238) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/238.mp3` | Wahrung der Gebete und demütiges Stehen vor Allah |
| Āl 'Imrān 43 (3:43) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/003/043.mp3` | Qunūt und Verbeugung mit den sich Verbeugenden |
| al-Mu'minūn 2 (23:2) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/023/002.mp3` | Demut (Chuschū') und Vermeidung von Gebetsungültigmachern |
| al-Baqara 43 (2:43) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/043.mp3` | Gemeinschaftsgebet und Verbeugung mit den sich Verbeugenden |
| an-Nisā' 101 (4:101) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/101.mp3` | Erleichterung der Gebetsverkürzung auf Reisen |
| al-Dschumu'a 9 (62:9) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/062/009.mp3` | Eilen zum Freitagsgebet und Unterlassen des Handels |
| al-Kauthar 2 (108:2) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/108/002.mp3` | Festtagsgebete und Opferung |
| al-Inschiqāq 21 (84:21) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/084/021.mp3` | Niederwerfung der Rezitation und ihre Legitimität |
| al-Baqara 183 (2:183) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/183.mp3` | Pflicht und Verordnung des Fastens |
| al-Qadr 1 (97:1) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/097/001.mp3` | Lailat al-Qadr und Vorzug der Herabsendung des Korans |
| al-Bayyina 5 (98:5) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/098/005.mp3` | Pflicht zur Absicht (Niyya) und Aufrichtigkeit im Gottesdienst |
| al-Baqara 187 (2:187) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/187.mp3` | Zeit des Suhūr und des Imsāk (Enthaltung) bis zur Nacht |
| al-Baqara 184 (2:184) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/184.mp3` | Fastenerleichterungen, Speisung und Qadā' (Nachholen) |
| an-Nisā' 28 (4:28) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/004/028.mp3` | Erleichterung und Entschuldigungen beim Fasten |
| al-Mudschādala 4 (58:4) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/058/004.mp3` | Reihenfolge der Arten der großen Kaffāra (Sühneleistung) |
| al-Ahzāb 35 (33:35) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/033/035.mp3` | Vorzug des Fastens und des freiwilligen Fastens sowie Lohn der Fastenden |
| al-Baqara 125 (2:125) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/002/125.mp3` | I'tikāf, Verweilen in den Moscheen und deren Reinigung für die darin Einkehrenden |
| al-Insān 7 (76:7) | `https://heq-cdn.b-cdn.net/quran/al_husary/murattal/076/007.mp3` | Erfüllung des Nadhr (Gelübdes) |

### b. Adhkār und Bittgebete aus Hisn al-Muslim (direkte Kapitel)
Muster: `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_{DOOR_3DIGITS}.mp3` oder direkte Audiodatei aus dem Index `.../ar/{ID}.mp3`

| Kapitelnummer / ID | Direkter Link | Fiqh-Dhikr |
|---|---|---|
| `006` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_006.mp3` | Dhikr nach Abschluss des Wudū' |
| `014` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_014.mp3` | Bittgebet beim Betreten der Moschee (I'tikāf und Verweilen in der Moschee) |
| `016` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_016.mp3` | Antworten auf den Mu'adhdhin und Adhān-Adhkār |
| `018` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_018.mp3` | Bittgebet in der Verbeugung (Rukū') |
| `019` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_019.mp3` | Bittgebet beim Aufrichten aus dem Rukū' |
| `020` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_020.mp3` | Bittgebet in der Niederwerfung (Sudschūd) |
| `022` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_022.mp3` | Bittgebet der Niederwerfung der Rezitation und des Dankes |
| `023` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_023.mp3` | Überlieferte Wortlaute des Taschahhud |
| `024` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_024.mp3` | Das Ibrāhīm-Segensgebet im letzten Taschahhud |
| `044` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_044.mp3` | Bittgebet für den Verstorbenen im Totengebet |
| `096` | `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_096.mp3` | Reisebittgebet und beim Besteigen des Reittiers |
| `136` | `https://www.hisnmuslim.com/audio/ar/136.mp3` | Bittgebet zur Begleichung von Schulden und Erfüllung von Verpflichtungen |
| `175` | `https://www.hisnmuslim.com/audio/ar/175.mp3` | Bittgebet bei Sichtung der Neumondsichel |
| `176` | `https://www.hisnmuslim.com/audio/ar/176.mp3` | Bittgebet beim Fastenbrechen |
| `183` | `https://www.hisnmuslim.com/audio/ar/183.mp3` | Bittgebet für denjenigen, der einen Fastenden oder Bedürftigen speist (Fidya-Speisung) |
| `184` | `https://www.hisnmuslim.com/audio/ar/184.mp3` | Bittgebet für denjenigen, bei dem man das Fasten bricht |
| `186` | `https://www.hisnmuslim.com/audio/ar/186.mp3` | Was der Fastende sagt, wenn ihn jemand beschimpft |
| `196` | `https://www.hisnmuslim.com/audio/ar/196.mp3` | Bittgebet der Sühne einer Versammlung sowie Bitte um Vergebung und Reue |
| `237` | `https://www.hisnmuslim.com/audio/ar/237.mp3` | Das beste Bittgebet: das Bittgebet am Tag von 'Arafa |
| `250` | `https://www.hisnmuslim.com/audio/ar/250.mp3` | Adhkār der Vergebungsbitte und Reue (Schutz des Fastens vor unnützem Gerede und Verpöntem) |

### c. Programmatische Adhkār-Schnittstelle für Text und Audio (Hisn Muslim JSON API)
* **Gesamtverzeichnis aller Kapitel und ihrer IDs:** `https://www.hisnmuslim.com/api/ar/husn_ar.json`
* **Abrufformat für Text und Audio eines Dhikr:** `https://www.hisnmuslim.com/api/ar/{SECTION_ID}.json`
  - Diese Schnittstelle liefert ein JSON-Objekt mit vollständig vokalisiertem Text (`ARABIC_TEXT`), direktem Link zur klaren Audiodatei (`AUDIO`) und Anzahl der Wiederholungen (`REPEAT`).
  - **Beispiel Bittgebet beim Fastenbrechen:** `https://www.hisnmuslim.com/api/ar/68.json`
  - **Beispiel Was der Fastende sagt, wenn ihn jemand beschimpft:** `https://www.hisnmuslim.com/api/ar/75.json`
* **Verwendung in der Flutter-App:** Die App prüft den Link `audio_url`; endet er auf `.mp3`, spielt sie ihn direkt als Audio ab, und endet er auf `.json`, ruft sie den vokalisierten Bittgebetstext ab und zeigt ihn an, wandelt ihn per TTS um oder spielt den darin enthaltenen Audiolink ab!

---

## 🖼️ Bilder-Workflow und CDN (Bunny CDN)
* **Basispfad zum Hochladen von Bildern:** `https://werdk-cdn.b-cdn.net/assets/{themenordner}/{dateiname}.png`
* **Bisher verwendete Ordner:**
  * Tahāra: `assets/taharah/`
  * Salāh Stufe 1: `assets/salah4/` u. a.
  * Gemeinschaftsgebet: `assets/salah5/`
  * Gebet des Reisenden: `assets/mosafer/`
  * Freitagsgebet: `assets/jumah/`
  * Totengebet und Niederwerfung der Vergesslichkeit: `assets/janazaa/`
* **Programmatische Linkprüfung:**
  * Verwende das Werkzeug `read_url_content`, um jeden Link zu prüfen.
  * *Technischer Hinweis:* Beim Prüfen direkter `.png`-Bilddateien kann das Werkzeug eine Meldung wie `failed to parse HTML: html: open stack of elements exceeds 512 nodes` ausgeben; dies bedeutet, dass der Abruf erfolgreich war und eine gültige HTTP-200-Antwort vorliegt, da es sich um eine binäre Bilddatei und nicht um HTML-Code handelt.

---

## 📚 Anerkannte Fiqh-Quellen (Schāfi'ī-Rechtsschule)
Jede `concept`-Karte muss mit offiziellen Schāfi'ī-Referenzen aus al-Maktaba asch-Schāmila belegt werden:
1. **Matn Abī Schudschā' (Ghāyat al-Ichtisār):** `https://shamela.ws/book/9780/1`
2. **Fath al-Qarīb al-Mudschīb von Ibn Qāsim al-Ghazzī:** `https://shamela.ws/book/9780`
3. **Kifāyat al-Achyār von al-Hisnī:** `https://shamela.ws/book/21571/1`
4. **Minhādsch at-Tālibīn wa-'Umdat al-Muftīn von an-Nawawī:** `https://shamela.ws/book/11818`

---

## 🚀 Nächster Arbeitsplan: Der dritte Knoten (Knoten Zakāh `03_Zakah`)

* **Speicherort:** `heq_werdk_backend/data/fiqh/03_Zakah/`
* **Aktueller Stand:** Der Knoten wird derzeit vom Nutzer vorbereitet; die Rohdaten werden später bereitgestellt.
* **Aufgaben für den nächsten Agenten nach Erhalt der Daten:**
  1. Dateiweises Arbeiten (Micro-Learning) mit dem Array `steps` im strengen Wechsel (`concept` ⬅️ `question`).
  2. Fachliche Prüfung der Fragen nach der verlässlichen Position der Schāfi'ī-Rechtsschule und Belegung mit den vier oben genannten Quellen.
  3. Auswahl passender Zakāh-Verse aus den Suren at-Tauba und al-Baqara ohne Wiederholung früherer Audios.
  4. Verfassen präziser arabischer anatomischer Beschreibungen für Vergleichsbilder (ohne englische Prompts).
  5. Prüfen und Einfügen der Links nach dem Hochladen durch den Nutzer unter Beibehaltung der Platzhalter `{{CDN_IMAGE_...}}` in jedem Schritt.
