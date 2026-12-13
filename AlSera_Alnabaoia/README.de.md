> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📜 Oase der edlen Prophetischen Sira — Entwickler- und Datenabruf-Leitfaden
## (Prophetic Seerah Interactive Curriculum — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direktlink (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/`  
> **Content Delivery Network (jsDelivr CDN):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/`  
> **Struktur:** 8 chronologische Kapitel mit 59 interaktiven Lektionen | **Format:** JSON (UTF-8)

---

## 🌍 Überblick (Overview)

### 🇩🇪 Auf Deutsch
Der Lernpfad der Prophetischen Sira bietet eine geordnete chronologische Abfolge des Lebens des Propheten (Allahs Segen und Frieden auf ihm), unterteilt in **8 chronologische Kapitel** (mit insgesamt 59 interaktiven Lektionen), beginnend mit den Verhältnissen in Mekka vor der Entsendung, der Geburt und dem Aufwachsen, über die Hidschra, den Aufbau Medinas und die Feldzüge bis hin zur Abschiedspilgerfahrt und dem Ableben des Propheten ﷺ.
Jede Lektion enthält Erklärungskarten (`concept`), die durch anerkannte Sira-Quellen (Ibn Hischām und *ar-Rahīq al-Machtūm*) belegt sind, begleitet von interaktiven Fragen, Szenarien und Übungen zur chronologischen Reihenfolge der Ereignisse, um Verständnis und Einprägen zu erleichtern.

### 🇬🇧 In English
The Prophetic Seerah Curriculum offers a chronological educational pathway through the life of Prophet Muhammad ﷺ, structured across **8 historical chapters** containing 59 interactive lessons from pre-Islamic Mecca to the Farewell Pilgrimage and the passing of the Prophet ﷺ. Concept cards include historical citations, followed by interactive exercises.

---

## ⚡ Direkte Abruf-Endpunkte (Direct Endpoints)

### 1. Über GitHub Raw (Raw GitHub API)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Beispiele:**
* Kapitel 1 (Geburt und Aufwachsen):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
  ```
* Kapitel 4 (Die Hidschra und der Aufbau Medinas):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/04_alhijra_wbina_almadina.json
  ```

### 2. Über das Content Delivery Network (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Beispiel:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
```

### 3. Gesamtverzeichnis (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json
```

---

## 📐 Datenstruktur der Sira (JSON Schema)

Jede Kapiteldatei enthält ein Array interaktiver Lektionen:

```json
[
  {
    "lesson_id": "01_makka_before_islam",
    "title": "Mekka und das Heilige Haus zur Zeit der Quraisch",
    "steps": [
      {
        "type": "concept",
        "title": "Die Stellung Mekkas und der Quraisch auf der Arabischen Halbinsel",
        "content": "Mekka war dank der edlen Kaaba sowie der Winter- und Sommerhandelsreisen ein bedeutendes Handels- und Religionszentrum...",
        "sources": [
          {
            "book": "Ar-Rahīq al-Machtūm – al-Mubārakfūrī",
            "link": "https://shamela.ws/book/115/15"
          }
        ]
      },
      {
        "type": "question",
        "question_type": "scrambled_words",
        "question_text": "Ordne die Ereignisse des Wiederaufbaus der edlen Kaaba in der richtigen Reihenfolge:",
        "correct_order": [
          "Eine heftige Flut beschädigt die Mauern der Kaaba",
          "Einigung der Quraisch auf den Wiederaufbau mit rechtmäßigem Vermögen",
          "Streit darüber, wer den Schwarzen Stein einsetzen darf",
          "Schiedsspruch des ersten Eintretenden, des vertrauenswürdigen Propheten ﷺ"
        ],
        "explanation": "Die Quraisch bauten die Kaaba wieder auf und stritten über das Einsetzen des Schwarzen Steins, bis sie Muhammad ﷺ sahen und seinem Urteil zustimmten."
      }
    ]
  }
]
```

---

## 💻 Fertige Code-Beispiele (Ready Code Snippets)

### 📱 Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class SeerahService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia';

  // 1. Dynamisches Manifest abrufen
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah manifest');
  }

  // 2. Bestimmtes Sira-Kapitel abrufen
  static Future<List<dynamic>> fetchChapter(String chapterFile) async {
    final response = await http.get(Uri.parse('$baseUrl/$chapterFile'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah chapter: $chapterFile');
  }
}
```

### 🌐 JavaScript / TypeScript
```typescript
const SEERAH_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia';

async function getSeerahChapter(chapterFile: string) {
  const response = await fetch(`${SEERAH_BASE_URL}/${chapterFile}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Anwendungsbeispiel:
getSeerahChapter('01_makka_w_wlada_alrasul.json')
  .then(lessons => console.log('Loaded lessons count:', lessons.length));
```

### 🐍 Python
```python
import requests

SEERAH_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia"

def fetch_seerah_chapter(chapter_file: str) -> list:
    url = f"{SEERAH_BASE_URL}/{chapter_file}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Beispiel:
chapter = fetch_seerah_chapter("04_alhijra_wbina_almadina.json")
print("Total lessons in migration chapter:", len(chapter))
```

---

## 🗂️ Verzeichnis der chronologischen Kapitel (Chronological Chapters Index)

| Kapitel (#) | Dateiname (File) | Deutscher Titel | Englischer Titel | Tatsächliche Lektionsanzahl |
|---|---|---|---|---|
| 01 | `01_makka_w_wlada_alrasul.json` | Mekka vor der Entsendung, Geburt und Jugend | Pre-Islamic Mecca, Birth & Upbringing | 8 Lektionen |
| 02 | `02_alwahy_waldawa_fi_makka.json` | Beginn der Offenbarung und der Ruf in Mekka | Revelation & Meccan Call | 10 Lektionen |
| 03 | `03_altamhid_lilhijra.json` | Vorbereitung auf die Hidschra und die Treueide | Preparations for Hijrah | 5 Lektionen |
| 04 | `04_alhijra_wbina_almadina.json` | Die Hidschra und der Aufbau der Gesellschaft in Medina | Migration & Establishing Medina | 8 Lektionen |
| 05 | `05_tathbit_almujtama_waldifaa.json` | Festigung der Gemeinschaft und Verteidigung der Botschaft | Defending the Message & Battles | 9 Lektionen |
| 06 | `06_ittisaa_aldawa_wfath_makka.json` | Ausbreitung der Botschaft und Eroberung Mekkas | Spread of Islam & Mecca Conquest | 8 Lektionen |
| 07 | `07_hajjat_alwadaa_walwufud.json` | Das Jahr der Delegationen und die Abschiedspilgerfahrt | Delegations & Farewell Pilgrimage | 6 Lektionen |
| 08 | `08_akhir_hayat_alrasul_wathar_alrisala.json` | Die letzten Tage des Propheten ﷺ und das Erbe der Botschaft | Final Days & Enduring Legacy | 5 Lektionen |
| **Gesamt** | **8 Dateien** | **Vollständiger Lernpfad der Prophetischen Sira** | **Complete Seerah Pathway** | **59 Lektionen** |

---

Dieser Inhalt ist unter der Lizenz CC BY-NC 4.0 lizenziert, mit Ausnahme dessen, was in der Datei LICENSE angegeben ist (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
