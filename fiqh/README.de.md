> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# ⚖️ Oase des Fiqh und der täglichen Gottesdienste — Entwickler- und Datenabruf-Leitfaden
## (Interactive Fiqh & Worship Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Raw Endpoint:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/`  
> **Global Fast CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/`  
> **Rechtsschule (Madhhab):** Schāfi'ī-Rechtsschule (verlässliche Position im Schāfi'ī-Fiqh mit Quellenbelegen)  
> **Format:** 100 % UTF-8 JSON | **Knoten gesamt:** 5 | **Dateien gesamt:** 31

---

## 🌍 Überblick (Overview)

### 🇩🇪 Auf Deutsch
Der Fiqh-Lernpfad bietet ein zugängliches und quellenbasiertes Curriculum für die Fragen der rituellen Reinheit (Tahāra), des Gebets (Salāh) und des Fastens (Saum) gemäß der **Schāfi'ī-Rechtsschule**.
Die Lektionen sind nach dem Prinzip des Micro-Learning gegliedert: Jede Erklärungskarte (`concept`) enthält klare Texte und anerkannte Quellen aus den Hauptwerken der Schāfi'ī-Rechtsschule (wie *Matn Abī Schudschā'* und *Fath al-Qarīb*), begleitet von interaktiven Fragen und alltagsnahen Szenarien (Multiple Choice, Szenarien, Lückentexte, Schrittfolgen), und am Ende jedes Knotens steht eine umfassende Abschlussprüfung (`boss_level`).
Du kannst die Lektionsdateien direkt als JSON abrufen und mit minimalem Aufwand in deine Anwendung integrieren.

### 🇬🇧 In English
The Interactive Fiqh & Daily Worship Curriculum is an open-access, verified Islamic jurisprudence educational dataset based on the authoritative **Shafi'i school of jurisprudence**. Built following the gamified micro-learning methodology, every lesson pairs concept cards—referenced with classical jurisprudential sources and electronic library links—with applied interactive questions (multiple choice, real-world case scenarios, fill-in-the-blanks, and step ordering), concluding with comprehensive Boss Level assessments.

---

## ⚡ Direkte Abruf-Endpunkte (Direct Endpoints)

### 1. Über den Raw-GitHub-Server (Raw GitHub API)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Beispiele:**
* Tahāra Lektion 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/01_Taharah/01_water_and_purity.json
  ```
* Salāh Stufe 1 Lektion 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/02_Salah/level_1/01_prayer_times_and_adhan.json
  ```

### 2. Über das Content Delivery Network (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Beispiel:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/01_fasting_definition_and_conditions.json
```

### 3. Dynamisches Gesamtverzeichnis (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json
```

---

## 📐 Datenstrukturen (JSON Schemas)

### 1. Quellenbelegte Erklärungskarte (Referenced Concept Step)
```json
{
  "type": "concept",
  "title": "Arten des Wassers und das Urteil über jede Art",
  "content": "Das Wasser wird im Schāfi'ī-Fiqh in vier Kategorien eingeteilt...",
  "example": "Wasser, das aus Regen oder aus Quellen und Brunnen gesammelt wird, gilt als reines, reinigendes Wasser (Mā' Mutlaq)...",
  "image_url": "https://your-cdn-assets.com/tahara/water_types.png",
  "sources": [
    {
      "book": "Matn Abī Schudschā' (Ghāyat al-Ichtisār)",
      "link": "https://shamela.ws/book/9780/1"
    },
    {
      "book": "Fath al-Qarīb al-Mudschīb fī Scharh Alfāz at-Taqrīb",
      "link": "https://shamela.ws/book/9780"
    }
  ]
}
```

### 2. Anwendungs- / Szenariofrage (Scenario-based Question)
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "Ahmad vollzog das Wudū' mit Wasser, in das viel Safran und Rosenwasser gegeben wurde, sodass sich Farbe und Geruch vollständig veränderten...",
  "question_text": "Wie lautet das Urteil über die Gültigkeit der Reinheit und des Wudū' von Ahmad mit diesem Wasser in der Schāfi'ī-Rechtsschule?",
  "options": [
    "Sein Wudū' ist ungültig, da es sich um reines, aber nicht reinigendes Wasser handelt, das durch eine reine, entbehrliche Beimischung verändert wurde.",
    "Sein Wudū' ist gültig, da die Veränderung durch eine reine und gesegnete Substanz erfolgte.",
    "Sein Wudū' ist mit leichter Verpöntheit gültig.",
    "Es ist ungültig und islamrechtlich strafbar."
  ],
  "correct_answer_index": 0,
  "explanation": "Wasser, das durch eine reine Beimischung so verändert wird, dass es nicht mehr als reines Wasser bezeichnet werden kann, ist in sich rein, aber für anderes nicht reinigend."
}
```

### 3. Lückentext per Drag-and-Drop (Fill in the Blanks)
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

---

## 💻 Fertige Codebeispiele (Ready Code Snippets)

### 📱 Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class FiqhService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh';

  // 1. Dynamisches Manifest laden
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Fiqh manifest');
  }

  // 2. Bestimmte Lektion eines Fiqh-Knotens laden
  static Future<Map<String, dynamic>> fetchLesson(String nodePath, String fileName) async {
    final response = await http.get(Uri.parse('$baseUrl/$nodePath/$fileName'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Fiqh lesson: $fileName');
  }
}
```

### 🌐 JavaScript / TypeScript
```typescript
const FIQH_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh';

async function getFiqhLesson(nodePath: string, fileName: string) {
  const response = await fetch(`${FIQH_BASE_URL}/${nodePath}/${fileName}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Beispielverwendung:
getFiqhLesson('01_Taharah', '01_water_and_purity.json')
  .then(data => console.log('Loaded steps:', data.steps.length));
```

### 🐍 Python
```python
import requests

FIQH_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh"

def fetch_fiqh_file(node_path: str, file_name: str) -> dict:
    url = f"{FIQH_BASE_URL}/{node_path}/{file_name}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Beispiel:
data = fetch_fiqh_file("04_Sawm/level_1", "01_fasting_definition_and_conditions.json")
print("Lesson title:", data['steps'][0]['title'])
```

---

## 🗂️ Verzeichnis der verfügbaren Knoten und Dateien (Nodes & Files Registry)

| Knoten (Node) | Pfad (Path) | Anzahl Dateien | Fachlicher Inhalt |
|---------------|--------------|-------------|----------------|
| **Tahāra (Reinheit)** | `01_Taharah/` | 6 Dateien | Wasserarten, Wudū', Aufheber, Ghusl, Tayammum und Boss Level |
| **Salāh (Gebet – Stufe 1)** | `02_Salah/level_1/` | 6 Dateien | Gebetszeiten, Bedingungen, Säulen, Sunnahs, Ungültigmacher und Boss Level |
| **Salāh (Gebet – Stufe 2)** | `02_Salah/level_2/` | 6 Dateien | Gemeinschaftsgebet, Reisender, Freitagsgebet, Toten- und Festtagsgebete, Niederwerfung der Vergesslichkeit und Boss Level |
| **Saum (Fasten – Stufe 1)** | `04_Sawm/level_1/` | 6 Dateien | Bedingungen, Mondsichtung, Absicht und Säulen, Sunnahs, Fastenbrecher und Boss Level |
| **Saum (Fasten – Stufe 2)** | `04_Sawm/level_2/` | 7 Dateien | Entschuldigungen, Kaffāra, freiwilliges und verbotenes Fasten, I'tikāf, Nadhr, Boss Level und Vertiefungsanhang |

---

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in der Datei LICENSE genannten Bestandteile (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
