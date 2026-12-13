> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 🕋 Koran-Oase — Entwicklerhandbuch & API-Integration für Mikro-Hifz
## (Quran Oasis Micro-Hifz Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direktlink (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/`  
> **Schriftart & Orthografie:** Uthmānī-Mushaf-Schrift  
> **Grundregel:** **Streng ohne Wortvertauschung (STRICTLY NO SCRAMBLING)**  
> **Format:** JSON (UTF-8)  
> **Vollständige Strukturkarte:** [STRUCTURE_MAP.de.md](./STRUCTURE_MAP.de.md) (13.188 interaktive Übungen über alle 30 Dschuz')  
> **Empfohlene Quiz- & Wiederholungsalgorithmen:** [RECOMMENDED_ALGORITHMS.de.md](./RECOMMENDED_ALGORITHMS.de.md)

---

## 🌍 Überblick (Overview)

### 🇩🇪 Auf Deutsch
### Verwendung der Koran-Knoten

Die Knoten in diesem Repository sind gemäß den Segmentierungsalgorithmen des Projekts aufgebaut. Daher sind Anzahl und Länge der Knoten nicht in allen Suren und Lektionen identisch.

Entwickler können die vorgefertigten Knoten unverändert nutzen oder die Aufteilung an die Anforderungen ihrer Anwendung und Algorithmen anpassen. Jeder Knoten lässt sich in Flutter oder jedem anderen Framework einzeln abrufen, ohne den gesamten Datensatz auf einmal laden zu müssen.

Verserläuterungen (Tafsīr) können bei Bedarf über eine vom Entwickler gewählte externe API abgerufen werden, statt doppelten Text in den Knotendateien zu speichern. In den Beispielen dient `your_API_ForTafseer` als Platzhalter für die vom Entwickler gewählte Tafsīr-Schnittstelle und ist kein im Repository enthaltener Dienst.

> **Strenge religiöse Regel:** Jede Übung, bei der Wörter oder Verse des Edlen Korans vertauscht oder durcheinandergebracht werden, ist aus Ehrfurcht vor dem Wort Allahs (erhaben ist Er) strikt untersagt. Zulässige Übungen beschränken sich auf gezielte Lückentexte und das Erkennen des folgenden Verses.

### 🇬🇧 In English
### How to Use Quranic Nodes

The nodes in this repository are structured according to the project's chunking algorithms. Therefore, the number of nodes and the length of each node are not fixed across all Surahs and lessons.

Developers can use the provided nodes as they are, or adapt the segmentation to match their application requirements and algorithms. Each node can be fetched independently in Flutter or other frameworks without downloading the full dataset at once.

For verse interpretations (Tafseer), applications can fetch them on-demand via a developer-selected API rather than duplicating text within node files. In illustrative examples, `your_API_ForTafseer` serves as a placeholder for the developer's chosen Tafseer endpoint, not a bundled service.

> **Sacred Rule:** Strictly no scrambled words or disordered verses are permitted in any activity, preserving the sanctity and exact order of the Noble Quran.

---

## ⚡ Direkte Endpunkte (Direct Endpoints)

### 1. Über GitHub Raw
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
**Beispiele:**
* Erster Knoten von Sure an-Naba' (Dschuz' 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_078_01.json
  ```
* Knoten von Sure al-Ichlās (Dschuz' 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_112_01.json
  ```

### 2. Über jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
**Beispiel:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json
```

### 3. Zentrales Manifest (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json
```

---

## 📐 Datenstruktur eines Koran-Knotens (JSON Node Schema)

```json
{
  "nodeId": "node_112_01",
  "title": "Sure al-Ichlās: Die Eigenschaft des Allerbarmers und die reine Einheit Allahs",
  "surahId": 112,
  "ayahStart": 1,
  "ayahEnd": 4,
  "activities": [
    {
      "activityId": "act_112_01_01",
      "type": "fill_in_the_blank",
      "ayahNumber": 1,
      "missingWordPosition": 4,
      "options": [
        "أَحَدٌ",
        "وَاحِدٌ",
        "عَلِيمٌ",
        "قَدِيرٌ"
      ]
    },
    {
      "activityId": "act_112_01_02",
      "type": "next_ayah",
      "currentAyahNumber": 1,
      "correctNextAyahNumber": 2,
      "wrongOptionsAyahNumbers": [
        3,
        4
      ]
    }
  ],
  "tutorContext": {
    "surahName": "الإخلاص",
    "juz": 30,
    "theme": "بيان صفة الله تعالى وتوحيده الخالص: الأحد الصمد المنزه عن الولد والوالد والمكافئ والمثيل"
  }
```

> 📌 **Hinweise zur Knotenstruktur und `tutorContext`:**
> - Das Hauptfeld in `tutorContext` ist `theme`, das einen kurzen thematischen Überblick über den Versabschnitt liefert; manche Dateien enthalten zusätzlich Metadaten wie `surahName` und `juz`.
> - Sprachherausforderungen (z. B. `node_078_09_voice.json`) verwenden den speziellen Typ `voice_challenge`, wobei der Anleitungstext direkt in der Aktivität eingebettet ist.
> - Tafsīr-Texte werden nicht in den Knotendateien gespeichert, um Duplikate zu vermeiden und dem Entwickler die freie Wahl der Tafsīr-API zu lassen.

---

## 💻 Fertige Codebeispiele (Ready Code Snippets)

### 📱 Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class QuranOasisService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis';

  // 1. Fetch Dynamic Manifest
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Quran Oasis manifest');
  }

  // 2. Fetch Specific Quran Node
  static Future<Map<String, dynamic>> fetchNode(String juzFolder, String nodeFile) async {
    final response = await http.get(Uri.parse('$baseUrl/$juzFolder/$nodeFile'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Quran node: $nodeFile');
  }

  // 3. Fetch Tafseer upon user demand from developer-chosen API
  static Future<String> fetchTafseer(int surah, int ayah) async {
    // your_API_ForTafseer is a placeholder for your chosen Tafseer service
    final response = await http.get(Uri.parse('https://your_API_ForTafseer?surah=$surah&ayah=$ayah'));
    if (response.statusCode == 200) {
      final data = jsonDecode(utf8.decode(response.bodyBytes));
      return data['text'] ?? '';
    }
    return '';
  }
}
```

### 🌐 JavaScript / TypeScript
```typescript
const QURAN_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis';

async function getQuranNode(juzFolder: string, nodeFile: string) {
  const response = await fetch(`${QURAN_BASE_URL}/${juzFolder}/${nodeFile}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Example usage:
getQuranNode('juz_30', 'node_112_01.json')
  .then(data => console.log('Loaded node activities:', data.activities.length));
```

### 🐍 Python
```python
import requests

QURAN_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis"

def fetch_quran_node(juz_folder: str, node_file: str) -> dict:
    url = f"{QURAN_BASE_URL}/{juz_folder}/{node_file}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Example:
node = fetch_quran_node("juz_30", "node_112_01.json")
print("Surah ID:", node['surahId'], "Title:", node['title'])
```

---

## 🗂️ Übersicht der Dschuz' und Suren (Ajzaa & Surahs Index)

| Dschuz' (Juz) | Pfad (Path) | Surenbereich | Anzahl freigegebener Dateien | Übungstypen |
|---------------|-------------|--------------|------------------------------|-------------|
| **Dschuz' 'Amma (Juz 30)** | `juz_30/` | Sure 78 (an-Naba') bis Sure 114 (an-Nās) | 108 Dateien (107 Hifz-Knoten + 1 Sprachherausforderung) | Lückentext + Nächster Vers + Sprachherausforderung |
| **Dschuz' Tabārak (Juz 29)** | `juz_29/` | Sure 67 (al-Mulk) bis Sure 77 (al-Mursalāt) | 84 Knoten | Lückentext + Nächster Vers |
| **Dschuz' Alif-Lām-Mīm (Juz 1)** | `juz_01/` | Sure 1 (al-Fātiha) und Beginn von Sure 2 (al-Baqara) | 30 Knoten | Lückentext + Nächster Vers |

> 📌 **Hinweis:** Die übrigen Dschuz'-Ordner im Repository gelten als Arbeitsentwürfe außerhalb des offiziellen Index, bis ihre Prüfung abgeschlossen ist.

---

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in `LICENSE` genannten Bestandteile (Schriftart, Drittanbieter-Materialien, visuelle Identität, zusammengestellte Bilder). Einzelheiten in `LICENSE` und `ATTRIBUTION.md`.
