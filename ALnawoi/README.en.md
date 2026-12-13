> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📜 Al-Nawawi's Forty Hadiths — Developer & Data Integration Guide
## (An-Nawawi 40 Hadiths Dataset — Developer & API Integration Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Link (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/`  
> **Format:** JSON (UTF-8) | **Approved Hadiths:** 40 hadiths | **Features:** Isnad chains, takhrij, and fiqh topics

---

## 🌍 Overview

### Overview (Translated from Arabic)
In this directory, we have compiled the hadiths of **Al-Nawawi's Forty Hadiths** by Imam al-Nawawi (may Allah have mercy on him) in organized, structured JSON files.
Each hadith includes the fully vocalized Arabic matn, takhrij (source authentication), the transmission chain (`isnadChain`) from the compiler's teacher up to the Companion, vocabulary of difficult words, and jurisprudential and pedagogical benefits derived from each hadith.

> 📌 **Note on the Number of Hadiths:**  
> This release currently contains **40 hadiths** distributed across 4 batches (10 hadiths per batch) as well as a single combined file. The well-known collection contains 42 hadiths, and we are currently verifying hadiths 41 and 42 to add them to the repository once their hadith-science review is complete.

### Summary
This dataset provides a structured digital edition of **Imam Al-Nawawi's Forty Hadiths**. Key features include vocalized Arabic Matn, academic authentication (Takhrij), relational transmission chains (`isnadChain`) with standardized narrator IDs (`narratorId`), extracted jurisprudential subjects (`coreFiqhTopics`), and pedagogical lessons.

> 📌 **Scholarly Note on Hadith Count:**  
> The current release covers **40 hadiths** structured in 4 batches (10 hadiths each). The traditional compilation extends to 42 hadiths; hadiths 41 and 42 are currently undergoing authentication review before inclusion.

---

## ⚡ Direct Endpoints

### 1. Complete Unified Text (Complete 40 Hadiths in One File)
* **jsDelivr CDN:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json
  ```
* **Raw GitHub:**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/nawawi_40_complete.json
  ```

### 2. Divided Batches (Batches: 10 Hadiths Each)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json
```

### 3. Unified Index (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json
```

---

## 📐 Hadith Record Structure (JSON Hadith Schema)

The complete file is a JSON array containing hadith objects:

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "Actions Are Only by Intentions",
    "matn": "عَنْ أَمِيرِ الْمُؤْمِنِينَ أَبِي حَفْصٍ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ...» [[hadith-translation:nawawi_40_01]]",
    "primarySahabi": "Umar ibn al-Khattab (may Allah be pleased with him)",
    "takhrij": "Narrated by al-Bukhari and Muslim in their Sahihs",
    "authenticity": "Sahih, Agreed Upon (Muttafaq 'Alayh)",
    "isnadChain": [
      {
        "order": 1,
        "narratorId": "sahabi_umar_ibn_alkhattab",
        "name": "Umar ibn al-Khattab (may Allah be pleased with him)",
        "role": "The Companion narrating the hadith"
      }
    ],
    "coreFiqhTopics": [
      "Requirement of intention in acts of worship",
      "Sincerity and purifying one's intent for Allah Almighty"
    ],
    "briefMeaning": "Clarifying that the validity, acceptance, and reward of deeds depend on the soundness of intention and purpose.",
    "pedagogicalPoints": [
      "Intention distinguishes an act of worship from a habit",
      "Hijrah for Allah and His Messenger is a foundational principle"
    ]
  }
]
```

---

## 💻 Ready Code Snippets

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

This content is licensed under CC BY-NC 4.0, except as noted in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
