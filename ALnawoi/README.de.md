> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Die Vierzig Hadithe von an-Nawawi

Dieser Ordner enthält die **Vierzig Hadithe** von Imam Yahya ibn Scharaf an-Nawawi (möge Allah sich seiner erbarmen) als JSON-Dateien.
Zu jedem Hadith gehören der vollständig vokalisierte arabische Text (Matn), die Quellenangabe (Tachridsch), die Bewertung, die Überlieferungskette (`isnadChain`) vom Lehrer des Quellenverfassers bis zum Gefährten, Fiqh-Themen, eine kurze Erläuterung und erzieherische Nutzen.

- **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Direktlink (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/`
- **jsDelivr CDN:** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/`
- **Format:** JSON, UTF-8
- **Anzahl der Hadithe:** 40

## Anzahl der Hadithe

Diese Version enthält **40 Hadithe** (1 bis 40), in einer Gesamtdatei und in 4 Teilen zu je 10 Hadithen. Der bekannte Text der Sammlung umfasst 42 Hadithe. Die Hadithe 41 und 42 werden derzeit hadithwissenschaftlich geprüft und nach Abschluss der Prüfung in das Repository aufgenommen.

## Dateien

| Datei | Inhalt |
|---|---|
| `nawawi_40_complete.json` | Hadithe 1–40 in einer Datei |
| `nawawi_40_batch_01.json` | Hadithe 1–10 |
| `nawawi_40_batch_02.json` | Hadithe 11–20 |
| `nawawi_40_batch_03.json` | Hadithe 21–30 |
| `nawawi_40_batch_04.json` | Hadithe 31–40 |
| `manifest.json` | Verzeichnis der Dateien mit dem Umfang jeder Datei |
| `*.en.json`, `*.de.json`, `*.ru.json` | Englische, deutsche und russische Fassungen der obigen Dateien |
| `nawawi_40_batch_0N.md`, `nawawi_40_developer_guide.md` | Beschreibung der Felder und Importregeln |

## Download-Links

### Gesamtdatei

- jsDelivr CDN:
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json
  ```
- Raw GitHub:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/nawawi_40_complete.json
  ```

### Teile (je 10 Hadithe)

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json
```

### Verzeichnis (Manifest)

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json
```

## Datenformat

Jede Datei ist ein JSON-Array von Hadith-Objekten. Unten steht der erste Hadith, wie er in `nawawi_40_complete.de.json` vorkommt. Von den sechs Überlieferern der Kette sind nur der erste und der letzte gezeigt:

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "Die Taten sind entsprechend den Absichten",
    "matn": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.",
    "matn_translation": "Vom Führer der Gläubigen Abu Hafs 'Umar Ibn Al-Khattab - möge Allah mit ihm zufrieden sein -, wird überliefert, dass er sagte: „Ich hörte den Gesandten Allahs - Allahs Segen und Frieden auf ihm - sagen: ‚Die Taten sind nur entsprechend der Absichten und jedem (Menschen) gebührt nur das, was er beabsichtigte. Wer also seine Auswanderung zu Allah und Seinem Gesandten vollzog, dessen Auswanderung ist zu Allah und Seinem Gesandten (und wird entsprechend vergolten); und wer seine Auswanderung für einen Teil (einen Vorteil) des diesseitigen Lebens unternimmt oder (für) eine Frau, um sie zu heiraten, so ist seine Auswanderung zu dem, zu dem er ausgewandert ist (und wird entsprechend bewertet).‘“ (HadeethEnc.com — https://hadeethenc.com/de/browse/hadith/66511)",
    "primarySahabi": "Umar ibn al-Chattab (möge Allah mit ihm zufrieden sein)",
    "takhrij": "Überliefert von al-Buchari (1) und Muslim (1907); die hier aufgeführte Überlieferungskette stammt aus der Überlieferung von al-Buchari.",
    "authenticity": "Authentisch (Sahih), übereinstimmend überliefert",
    "isnadChain": [
      {
        "step": 1,
        "narratorId": "narr_001",
        "name": "Abdullah ibn az-Zubair al-Humaidi",
        "role": "Überlieferer",
        "generation": "Nachfolger der Nachfolger (Atba' at-Tabi'in)",
        "grade": "Vertrauenswürdig, Hafiz",
        "deathYearHijri": 219,
        "city": "Mekka"
      },
      {
        "step": 6,
        "narratorId": "narr_006",
        "name": "Umar ibn al-Chattab ibn Nufail al-Quraschi",
        "role": "Gefährte",
        "generation": "Gefährten (Sahaba)",
        "grade": "Ehrwürdiger Gefährte – Befehlshaber der Gläubigen",
        "deathYearHijri": 23,
        "city": "Medina"
      }
    ],
    "coreFiqhTopics": [
      "Absicht und Aufrichtigkeit",
      "Auswanderung zu Allah und Seinem Gesandten",
      "Taten der Herzen"
    ],
    "briefMeaning": "Der Hadith verdeutlicht, dass die Gültigkeit und die Belohnung einer Tat von der Absicht und dem Ziel des Handelnden abhängen.",
    "pedagogicalPoints": [
      "Die Absicht ist die Grundlage für die Annahme einer Tat",
      "Wer mit seiner Tat ein weltliches Ziel verfolgt, erhält nur das, was er beabsichtigt hat"
    ]
  }
]
```

Die arabischen Dateien (`nawawi_40_complete.json` und die Teile) haben dieselben Felder ohne `matn_translation`. Die einzelnen Felder sind in [`nawawi_40_batch_01.de.md`](./nawawi_40_batch_01.de.md) und [`nawawi_40_developer_guide.de.md`](./nawawi_40_developer_guide.de.md) beschrieben.

## Übersetzte Dateien und Hadith-Übersetzungen

In den übersetzten Dateien (`.en.json`, `.de.json`, `.ru.json`) bleibt der arabische Text in `matn` unverändert, und es kommt das Feld `matn_translation` hinzu. Die Übersetzung des Hadith in diesem Feld ist wörtlich von HadeethEnc.com übernommen; nach jeder Übersetzung stehen die Quelle und ihr Link. Hadith-Texte werden nie maschinell übersetzt. Wenn HadeethEnc keinen Text des Hadith in der jeweiligen Sprache hat, steht im Feld die Markierung `[[hadith-translation:nawawi_40_NN]]`; derzeit betrifft das die Hadithe 3, 6, 7, 14, 16, 26 und 32.

## Code-Beispiele

### Flutter / Dart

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

### JavaScript / TypeScript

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

### Python

```python
import requests

url = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json"
resp = requests.get(url)
resp.raise_for_status()
resp.encoding = 'utf-8'
hadiths = resp.json()

print(f"Successfully loaded {len(hadiths)} hadiths.")
```

## Lizenz

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in der Datei LICENSE genannten Bestandteile (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
