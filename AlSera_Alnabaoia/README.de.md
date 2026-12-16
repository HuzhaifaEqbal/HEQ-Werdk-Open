> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Lektionen zur Prophetischen Sira

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direktlink (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/`  
> **Inhalt:** 8 chronologische Kapitel mit 59 Lektionen | **Format:** JSON (UTF-8)

---

## Überblick

Dieser Ordner stellt das Leben des Propheten ﷺ in chronologischer Reihenfolge dar, gegliedert in **8 Kapitel** mit 59 Lektionen. Der Lernpfad beginnt mit den Verhältnissen in Mekka vor der Entsendung, der Geburt und dem Aufwachsen, führt über die Hidschra, den Aufbau der Gemeinschaft in Medina und die Feldzüge und endet mit der Abschiedspilgerfahrt und dem Ableben des Propheten ﷺ.

Jede Lektion besteht aus Erklärungskarten (`concept`), die anerkannte Sira-Quellen angeben (etwa Ibn Hischām und *ar-Rahīq al-Machtūm*), gefolgt von Fragen: Multiple Choice, Szenarien, Lückentexte und das Ordnen von Ereignissen.

Die Kapiteldateien sind auf Arabisch. Übersetzungen tragen denselben Namen mit Sprachendung: `.en.json`, `.de.json` und `.ru.json`; dasselbe gilt für das Manifest (`manifest.de.json` usw.).

Die Felder und das Hinzufügen von Inhalten sind in [`Alle_md_File/README_data.de.md`](Alle_md_File/README_data.de.md) beschrieben, der Plan der Kapitel und Lektionen in [`Alle_md_File/seerah_path_plan.de.md`](Alle_md_File/seerah_path_plan.de.md).

---

## Abruf

### 1. Direkt von GitHub (Raw)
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

### 2. Über jsDelivr
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Beispiel:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
```

### 3. Manifest
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json
```

---

## Datenformat

Jede Kapiteldatei ist ein Array von Lektionen. Ein kurzes Beispiel:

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

## Code-Beispiele

### Flutter / Dart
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

### JavaScript / TypeScript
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

### Python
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

## Kapitel

| Kapitel | Datei | Deutscher Titel | Englischer Titel | Lektionen |
|---|---|---|---|---|
| 01 | `01_makka_w_wlada_alrasul.json` | Mekka vor der Entsendung, Geburt und Jugend | Pre-Islamic Mecca, Birth & Upbringing | 8 |
| 02 | `02_alwahy_waldawa_fi_makka.json` | Beginn der Offenbarung und der Ruf in Mekka | Revelation & Meccan Call | 10 |
| 03 | `03_altamhid_lilhijra.json` | Vorbereitung auf die Hidschra und die Treueide | Preparations for Hijrah | 5 |
| 04 | `04_alhijra_wbina_almadina.json` | Die Hidschra und der Aufbau der Gesellschaft in Medina | Migration & Establishing Medina | 8 |
| 05 | `05_tathbit_almujtama_waldifaa.json` | Festigung der Gemeinschaft und Verteidigung der Botschaft | Defending the Message & Battles | 9 |
| 06 | `06_ittisaa_aldawa_wfath_makka.json` | Ausbreitung der Botschaft und Eroberung Mekkas | Spread of Islam & Mecca Conquest | 8 |
| 07 | `07_hajjat_alwadaa_walwufud.json` | Das Jahr der Delegationen und die Abschiedspilgerfahrt | Delegations & Farewell Pilgrimage | 6 |
| 08 | `08_akhir_hayat_alrasul_wathar_alrisala.json` | Die letzten Tage des Propheten ﷺ und das Erbe der Botschaft | Final Days & Enduring Legacy | 5 |
| **Gesamt** | **8 Dateien** | | | **59** |

---

## Lizenz

Dieser Inhalt ist unter der Lizenz CC BY-NC 4.0 lizenziert, mit Ausnahme dessen, was in der Datei LICENSE angegeben ist (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
