> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Оазис Корана: короткие уроки заучивания

Оазис Корана (`quran_oasis/`) — открытый набор коротких уроков заучивания (хифз) по всему мусхафу: 30 джузов, 114 сур, 1 137 узлов и 13 133 заданий. Каждый узел охватывает несколько аятов и содержит к ним задания на заполнение пропуска и на следующий аят.

- Репозиторий: [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- Исходные файлы (raw): `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/`
- CDN (jsDelivr): `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/`
- Начертание: османское начертание мусхафа (расм усмани)
- Формат: JSON (UTF-8)
- Карта всех узлов: [STRUCTURE_MAP.ru.md](./STRUCTURE_MAP.ru.md)
- Предлагаемые алгоритмы тестов и повторения: [RECOMMENDED_ALGORITHMS.ru.md](./RECOMMENDED_ALGORITHMS.ru.md)

## Как устроены узлы

Узлы разбиты по собственным правилам проекта, поэтому число узлов в суре и длина узлов различаются.

Узлы можно использовать как есть или разбить аяты иначе под нужды своего приложения. Каждый узел — отдельный файл, поэтому приложение может загружать узлы по одному, не скачивая весь набор.

Тафсир не хранится в файлах узлов, чтобы не дублировать его. Приложение может загружать его по запросу через выбранный разработчиком API тафсира. В примерах ниже `your_API_ForTafseer` — условное обозначение такого API; репозиторий его не предоставляет.

> **Правило о тексте Корана:** ни одно задание не перемешивает и не переставляет слова или аяты Корана — из уважения к словам Аллаха. Задания ограничиваются вставкой пропущенного слова на его место и определением следующего аята.

## Языки

Каждый файл узла есть в той же папке в четырёх вариантах:

| Файл | Язык текстов узла |
|---|---|
| `node_112_01.json` | арабский |
| `node_112_01.en.json` | английский |
| `node_112_01.de.json` | немецкий |
| `node_112_01.ru.json` | русский |

В переведённых файлах те же задания, что и в арабском. Переведены только тексты узла: заголовок, тема суры и пояснения для наставника. Слова Корана (варианты ответов и текст аятов) во всех языках остаются на арабском. Манифест тоже есть в четырёх вариантах: `manifest.json`, `manifest.en.json`, `manifest.de.json` и `manifest.ru.json`.

## Как загрузить

### Исходные файлы GitHub
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
Примеры:
* Первый узел суры «Ан-Наба» (джуз 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_078_01.json
  ```
* Сура «Аль-Ихлас» (джуз 30), русская версия:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_112_01.ru.json
  ```

### CDN jsDelivr
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
Пример:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json
```

### Манифест
В манифесте перечислены все папки джузов с диапазоном сур, числом узлов и числом заданий.
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json
```

## Формат узла

Пример из `juz_30/node_112_01.ru.json` (сокращён; в файле 9 заданий):

```json
{
  "nodeId": "node_112_01",
  "title": "Сура «Аль-Ихлас»: Описание Милостивого и единство сущности и атрибутов Аллаха",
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
    "surahName": "Аль-Ихлас",
    "juz": 30,
    "theme": "Разъяснение атрибутов Аллаха Всевышнего и Его чистого единства: Единственный, Самодостаточный, превыше того, чтобы иметь сына или отца, равного или подобного"
  }
}
```

Типы заданий:

| `type` | Что делает ученик |
|---|---|
| `fill_in_the_blank` | Выбирает из `options` пропущенное слово в позиции `missingWordPosition` аята `ayahNumber`. Правильный ответ — `options[0]`, поэтому перемешайте варианты перед показом. Позиция считается с 1 по словам `text_uthmani`: разделите аят по любому пробельному символу (номер аята отделён неразрывным пробелом U+00A0), отбросьте номер аята и присоедините знак паузы (например, ۖ ۗ ۞) к предыдущему слову; в начале аята он отбрасывается. |
| `next_ayah` | Выбирает аят, который следует за `currentAyahNumber`; неверные варианты указаны номерами аятов (`wrongOptionsAyahNumbers`). |
| `voice_challenge` | Читает наизусть целую суру. Встречается один раз, в `juz_30/node_078_09_voice.json` (сура «Ан-Наба»). |

Примечания о `tutorContext`:
- В большинстве файлов узлов это объект с полями `surahName`, `juz` и `theme` (краткое содержание отрывка).
- В большинстве файлов джуза 30 это одна строка текста, а не объект.
- В некоторых файлах `tutorContext` нет (джуз 25, часть джуза 26). В файле голосового задания текст подсказки находится внутри самого задания.

## Примеры кода

### Flutter / Dart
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

### JavaScript / TypeScript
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

### Python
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

## Джузы

Числа взяты из `manifest.json`. В столбце «Суры» указаны первая и последняя сура в папке.

| Джуз | Папка | Суры | Узлы | Задания |
|---|---|---|---:|---:|
| 1 | `juz_01/` | 1 - 2 | 30 | 264 |
| 2 | `juz_02/` | 2 | 24 | 198 |
| 3 | `juz_03/` | 2 - 3 | 26 | 226 |
| 4 | `juz_04/` | 3 - 4 | 27 | 235 |
| 5 | `juz_05/` | 4 | 25 | 223 |
| 6 | `juz_06/` | 4 - 5 | 23 | 197 |
| 7 | `juz_07/` | 5 - 6 | 27 | 271 |
| 8 | `juz_08/` | 6 - 7 | 24 | 260 |
| 9 | `juz_09/` | 7 - 8 | 27 | 291 |
| 10 | `juz_10/` | 8 - 9 | 22 | 232 |
| 11 | `juz_11/` | 9 - 11 | 27 | 275 |
| 12 | `juz_12/` | 11 - 12 | 29 | 311 |
| 13 | `juz_13/` | 12 - 14 | 27 | 281 |
| 14 | `juz_14/` | 15 - 16 | 39 | 415 |
| 15 | `juz_15/` | 17 - 18 | 33 | 337 |
| 16 | `juz_16/` | 18 - 20 | 46 | 492 |
| 17 | `juz_17/` | 21 - 22 | 33 | 347 |
| 18 | `juz_18/` | 23 - 25 | 35 | 369 |
| 19 | `juz_19/` | 25 - 27 | 61 | 617 |
| 20 | `juz_20/` | 27 - 29 | 31 | 310 |
| 21 | `juz_21/` | 29 - 33 | 34 | 320 |
| 22 | `juz_22/` | 33 - 36 | 34 | 303 |
| 23 | `juz_23/` | 36 - 39 | 65 | 649 |
| 24 | `juz_24/` | 39 - 41 | 33 | 316 |
| 25 | `juz_25/` | 41 - 45 | 42 | 450 |
| 26 | `juz_26/` | 46 - 50 | 35 | 450 |
| 27 | `juz_27/` | 51 - 57 | 45 | 979 |
| 28 | `juz_28/` | 58 - 66 | 41 | 759 |
| 29 | `juz_29/` | 67 - 77 | 84 | 1 214 |
| 30 | `juz_30/` | 78 - 114 | 108 | 1 542 |
| **Итого** | | **114 сур** | **1 137** | **13 133** |

Числа для джуза 30 включают, помимо 107 узлов заучивания, файл голосового задания (`node_078_09_voice.json`, одно задание).

## Лицензия

Данный контент распространяется по лицензии CC BY-NC 4.0, за исключением позиций, оговорённых в файле `LICENSE` (шрифты, материалы третьих сторон, визуальная айдентика, сводные изображения). Подробности см. в `LICENSE` и `ATTRIBUTION.md`.
