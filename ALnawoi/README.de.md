> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📜 Die Vierzig Hadithe von an-Nawawi — Entwickler- und Datenabruf-Leitfaden
## (An-Nawawi 40 Hadiths Dataset — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direktlink (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/`  
> **Content Delivery Network (jsDelivr CDN):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/`  
> **Format:** JSON (UTF-8) | **Anzahl geprüfter Hadithe:** 40 Hadithe | **Funktionen:** Überlieferungsketten (Isnad), Quellenangaben (Tachridsch) und Fiqh-Themen

---

## 🌍 Überblick (Overview)

### 🇩🇪 Auf Deutsch
In diesem Verzeichnis sind die **Vierzig Hadithe von an-Nawawi** von Imam an-Nawawi (möge Allah sich seiner erbarmen) in geordneten, strukturierten JSON-Dateien zusammengestellt.
Jeder Hadith enthält den vollständig vokalisierten arabischen Text (Matn), die Quellenangabe (Tachridsch), die Überlieferungskette (`isnadChain`) vom Lehrer des Verfassers bis zum Gefährten, Erläuterungen schwieriger Begriffe sowie die aus dem Hadith abgeleiteten rechtlichen (Fiqh-) und erzieherischen Nutzen.

> 📌 **Hinweis zur Anzahl der Hadithe:**  
> Diese Version umfasst derzeit **40 Hadithe**, aufgeteilt auf 4 Pakete (je 10 Hadithe) oder gebündelt in einer einzigen Gesamtdatei. Die bekannte Sammlung enthält 42 Hadithe; die Hadithe 41 und 42 befinden sich derzeit in der hadithwissenschaftlichen Prüfung und werden nach Abschluss der Überprüfung in das Repository aufgenommen.

### 🇬🇧 In English
This dataset provides a structured digital edition of **Imam Al-Nawawi's Forty Hadiths**. Key features include vocalized Arabic Matn, academic authentication (Takhrij), relational transmission chains (`isnadChain`) with standardized narrator IDs (`narratorId`), extracted jurisprudential subjects (`coreFiqhTopics`), and pedagogical lessons.

> 📌 **Scholarly Note on Hadith Count:**  
> The current release covers **40 hadiths** structured in 4 batches (10 hadiths each). The traditional compilation extends to 42 hadiths; hadiths 41 and 42 are currently undergoing authentication review before inclusion.

---

## ⚡ Direkte Abruf-Endpunkte (Direct Endpoints)

### 1. Vollständige Gesamtausgabe (Complete 40 Hadiths in One File)
* **jsDelivr CDN:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json
  ```
* **Raw GitHub:**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/nawawi_40_complete.json
  ```

### 2. Aufgeteilte Pakete (Batches: 10 Hadiths Each)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json
```

### 3. Gesamtverzeichnis (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json
```

---

## 📐 Struktur eines Hadith-Datensatzes (JSON Hadith Schema)

Die Gesamtdatei ist ein JSON-Array, das die einzelnen Hadith-Objekte enthält:

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "Die Bedeutung der Absicht (Niyya)",
    "matn": "عَنْ أَمِيرِ الْمُؤْمِنِينَ أَبِي حَفْصٍ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ...»",
    "matn_translation": "[[hadith-translation:nawawi_40_01]]",
    "primarySahabi": "Umar ibn al-Chattab (möge Allah mit ihm zufrieden sein)",
    "takhrij": "Überliefert von al-Buchari und Muslim in ihren beiden Sahih-Werken",
    "authenticity": "Authentisch (Sahih), übereinstimmend überliefert (Muttafaq alaih)",
    "isnadChain": [
      {
        "order": 1,
        "narratorId": "sahabi_umar_ibn_alkhattab",
        "name": "Umar ibn al-Chattab (möge Allah mit ihm zufrieden sein)",
        "role": "Gefährte, Überlieferer des Hadith"
      }
    ],
    "coreFiqhTopics": [
      "Die Bedingung der Absicht (Niyya) bei gottesdienstlichen Handlungen",
      "Aufrichtigkeit (Ichlas) und reine Ausrichtung der Absicht auf Allah, den Erhabenen"
    ],
    "briefMeaning": "Darlegung, dass Gültigkeit, Annahme und Lohn der Taten von der Rechtschaffenheit der Absicht abhängen.",
    "pedagogicalPoints": [
      "Die Absicht unterscheidet den Gottesdienst von der bloßen Gewohnheit",
      "Die Auswanderung für Allah und Seinen Gesandten (Allahs Segen und Frieden auf ihm) ist ein gewaltiges Grundprinzip"
    ]
  }
]
```

---

## 💻 Fertige Code-Beispiele zum Abruf (Ready Code Snippets)

### 📱 Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class NawawiHadithService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi';

  static Future<List<dynamic>> fetchAllHadiths() async {
    final response = await http.get(Uri.parse('$baseUrl/nawawi_40_complete.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Nawawi 40 dataset');
  }
}
```

### 🌐 JavaScript / TypeScript
```typescript
const NAWAWI_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json';

async function getFortyHadiths() {
  const response = await fetch(NAWAWI_URL);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Example usage:
getFortyHadiths().then(hadiths => {
  console.log('Total hadiths loaded:', hadiths.length);
  console.log('Hadith 1 Title:', hadiths[0].title);
});
```

### 🐍 Python
```python
import requests

url = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json"
resp = requests.get(url)
resp.raise_for_status()
resp.encoding = 'utf-8'
hadiths = resp.json()

print(f"Successfully loaded {len(hadiths)} hadiths.")
```

---

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in der Datei LICENSE genannten Bestandteile (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
