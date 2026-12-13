> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📜 Сорок хадисов ан-Навави — руководство разработчика и работа с данными
## (An-Nawawi 40 Hadiths Dataset — Developer & API Integration Guide)

> **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Прямая ссылка (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/`  
> **Сеть доставки контента (jsDelivr CDN):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/`  
> **Формат:** JSON (UTF-8) | **Количество утверждённых хадисов:** 40 хадисов | **Особенности:** иснады, тахридж и вопросы фикха

---

## 🌍 Обзор (Overview)

### 🇷🇺 На русском языке
В этом разделе собраны хадисы сборника **«Сорок хадисов»** имама ан-Навави (да помилует его Аллах) в виде упорядоченных и структурированных файлов JSON.
Каждый хадис содержит полностью огласованный арабский текст (матн), тахридж (указание источников), цепочку передатчиков (`isnadChain`) от шейха составителя до сподвижника, пояснение сложных слов, а также извлечённые из хадиса правовые (фикх) и воспитательные пользы.

> 📌 **Примечание о количестве хадисов:**  
> Текущая версия содержит **40 хадисов**, распределённых по 4 частям (по 10 хадисов в каждой) или объединённых в одном файле. Известный сборник насчитывает 42 хадиса; в настоящее время ведётся хадисоведческая проверка хадисов 41 и 42, после завершения которой они будут добавлены в репозиторий.

### 🇬🇧 In English
This dataset provides a structured digital edition of **Imam Al-Nawawi's Forty Hadiths**. Key features include vocalized Arabic Matn, academic authentication (Takhrij), relational transmission chains (`isnadChain`) with standardized narrator IDs (`narratorId`), extracted jurisprudential subjects (`coreFiqhTopics`), and pedagogical lessons.

> 📌 **Scholarly Note on Hadith Count:**  
> The current release covers **40 hadiths** structured in 4 batches (10 hadiths each). The traditional compilation extends to 42 hadiths; hadiths 41 and 42 are currently undergoing authentication review before inclusion.

---

## ⚡ Прямые ссылки для запросов (Direct Endpoints)

### 1. Полный объединённый текст (Complete 40 Hadiths in One File)
* **jsDelivr CDN:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json
  ```
* **Raw GitHub:**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/nawawi_40_complete.json
  ```

### 2. Разделённые части (Batches: 10 Hadiths Each)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json
```

### 3. Сводный манифест (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json
```

---

## 📐 Структура записи хадиса (JSON Hadith Schema)

Полный файл представляет собой массив JSON, содержащий объекты хадисов:

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "Дела оцениваются по намерениям",
    "matn": "عَنْ أَمِيرِ الْمُؤْمِنِينَ أَبِي حَفْصٍ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ...» [[hadith-translation:nawawi_40_01]]",
    "primarySahabi": "Умар ибн аль-Хаттаб, да будет доволен им Аллах",
    "takhrij": "Привели аль-Бухари и Муслим в своих сборниках «Сахих»",
    "authenticity": "Достоверный, согласованный (муттафакун алейхи)",
    "isnadChain": [
      {
        "order": 1,
        "narratorId": "sahabi_umar_ibn_alkhattab",
        "name": "Умар ибн аль-Хаттаб, да будет доволен им Аллах",
        "role": "Сподвижник — передатчик хадиса"
      }
    ],
    "coreFiqhTopics": [
      "Обязательность намерения в актах поклонения",
      "Искренность и очищение намерения ради Всевышнего Аллаха"
    ],
    "briefMeaning": "Разъяснение того, что действительность, принятие и награда за деяния зависят от праведности намерения и цели.",
    "pedagogicalPoints": [
      "Намерение отличает поклонение от обычного действия",
      "Хиджра ради Аллаха и Его Посланника — великая основа"
    ]
  }
]
```

---

## 💻 Готовые примеры кода (Ready Code Snippets)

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

Данный контент распространяется по лицензии CC BY-NC 4.0, за исключением элементов, указанных в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности приведены в файлах LICENSE и ATTRIBUTION.md.
