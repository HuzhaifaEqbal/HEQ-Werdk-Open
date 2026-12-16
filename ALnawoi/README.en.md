> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Al-Nawawi's Forty Hadiths

This folder holds the hadiths of **Al-Nawawi's Forty Hadiths** by Imam Yahya ibn Sharaf al-Nawawi (may Allah have mercy on him) as JSON files.
Each hadith has the fully vocalized Arabic matn, the takhrij (source reference), the grading, the chain of narration (`isnadChain`) from the teacher of the source's compiler up to the Companion, fiqh topics, a short explanation, and educational points.

- **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Raw link:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/`
- **jsDelivr CDN:** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/`
- **Format:** JSON, UTF-8
- **Number of hadiths:** 40

## Number of hadiths

This release has **40 hadiths** (1 to 40), in one combined file and in 4 batches of 10 hadiths each. The well-known text of the collection has 42 hadiths. Hadiths 41 and 42 are under hadith review and will be added to the repository once that review is complete.

## Files

| File | Contents |
|---|---|
| `nawawi_40_complete.json` | Hadiths 1–40 in one file |
| `nawawi_40_batch_01.json` | Hadiths 1–10 |
| `nawawi_40_batch_02.json` | Hadiths 11–20 |
| `nawawi_40_batch_03.json` | Hadiths 21–30 |
| `nawawi_40_batch_04.json` | Hadiths 31–40 |
| `manifest.json` | List of the files and the range of each |
| `*.en.json`, `*.de.json`, `*.ru.json` | English, German and Russian versions of the files above |
| `nawawi_40_batch_0N.md`, `nawawi_40_developer_guide.md` | Field descriptions and import rules |

## Download links

### Complete file

- jsDelivr CDN:
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json
  ```
- Raw GitHub:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/nawawi_40_complete.json
  ```

### Batches (10 hadiths each)

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json
```

### Manifest

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json
```

## Data format

Each file is a JSON array of hadith objects. Below is the first hadith as it appears in `nawawi_40_complete.en.json`. Only the first and the last of the six narrators in the chain are shown:

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "Actions Are Judged by Intentions",
    "matn": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.",
    "matn_translation": "The Commander of the Believers, Abu Hafs ‘Umar ibn al-Khattāb (may Allah be pleased with him) reported: I heard the Messenger of Allah (ﷺ) say: \"Verily, the reward of deeds depends on intentions, and each person will be rewarded according to what he intended. So, he whose emigration is for the sake of Allah and His Messenger, his emigration will be for the sake of Allah and His Messenger, and he whose emigration is to achieve some worldly gain or take some woman in marriage, his migration will be for what he has migrated for.\" (HadeethEnc.com — https://hadeethenc.com/en/browse/hadith/66511)",
    "primarySahabi": "Umar ibn al-Khattab (may Allah be pleased with him)",
    "takhrij": "Narrated by al-Bukhari (1) and Muslim (1907); the detailed isnad path shown here is from al-Bukhari's narration.",
    "authenticity": "Sahih, agreed upon by al-Bukhari and Muslim",
    "isnadChain": [
      {
        "step": 1,
        "narratorId": "narr_001",
        "name": "Abdullah ibn al-Zubayr al-Humaydi",
        "role": "Narrator",
        "generation": "Successors of the Followers (Atba' al-Tabi'in)",
        "grade": "Trustworthy, Master Memorizer (Thiqah Hafiz)",
        "deathYearHijri": 219,
        "city": "Makkah"
      },
      {
        "step": 6,
        "narratorId": "narr_006",
        "name": "Umar ibn al-Khattab ibn Nufayl al-Qurashi",
        "role": "Companion (Sahabi)",
        "generation": "Companions (Sahabah)",
        "grade": "Noble Companion - Commander of the Faithful",
        "deathYearHijri": 23,
        "city": "Madinah"
      }
    ],
    "coreFiqhTopics": [
      "Intention and sincerity",
      "Hijrah (migration) for Allah and His Messenger",
      "Actions of the heart"
    ],
    "briefMeaning": "The hadith explains that the validity and reward of an action depend on the doer's intention and purpose.",
    "pedagogicalPoints": [
      "Intention is the foundation for the acceptance of deeds",
      "Whoever intends a worldly aim by their deed receives only what they intended"
    ]
  }
]
```

The Arabic files (`nawawi_40_complete.json` and the batches) have the same fields without `matn_translation`. Each field is described in [`nawawi_40_batch_01.en.md`](./nawawi_40_batch_01.en.md) and [`nawawi_40_developer_guide.en.md`](./nawawi_40_developer_guide.en.md).

## Translated files and hadith translations

In the translated files (`.en.json`, `.de.json`, `.ru.json`) the Arabic text in `matn` is kept as it is, and a `matn_translation` field is added. The translation of the hadith in that field is quoted verbatim from HadeethEnc.com, with the source and its link after each translation. Hadith texts are never machine-translated. Where HadeethEnc has no text of the hadith in that language, the field holds the marker `[[hadith-translation:nawawi_40_NN]]`; at present this is the case for hadiths 3, 6, 7, 14, 16, 26 and 32.

## Code examples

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

## Licence

This content is licensed under CC BY-NC 4.0, except as noted in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
