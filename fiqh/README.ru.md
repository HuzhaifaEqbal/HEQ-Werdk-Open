> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Фикх и ежедневные виды поклонения

В этой папке лежат интерактивные уроки по фикху согласно **шафиитскому мазхабу**: очищение (тахарат), молитва (намаз) и пост (саум), в формате JSON.

- **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Raw-адрес:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/`
- **Адрес CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/`
- **Мазхаб:** шафиитский (принятое мнение, с указанием источников)
- **Формат:** JSON, UTF-8
- **Объём:** 7 разделов и 43 файла, перечисленные в `manifest.json`

## Обзор

Уроки разбиты на короткие шаги. Каждая карточка объяснения (`concept`) содержит ясный текст и ссылки на признанные труды шафиитов (например, «Матн Аби Шуджа‘» и «Фатх аль-Кариб») со ссылками на библиотеку аш-Шамиля. За ними следуют прикладные вопросы из повседневной жизни: выбор ответа, ситуационные задачи, заполнение пропусков, расстановка шагов и сопоставление. Каждый раздел завершается итоговым тестом (`boss_level`).

Файлы уроков можно загружать напрямую в формате JSON и использовать в любом приложении.

## Языки

Оригинал — арабский файл. Рядом с каждым файлом лежат переводы с окончаниями `.en.json`, `.de.json` и `.ru.json`. Переведённые названия находятся в `manifest.en.json`, `manifest.de.json` и `manifest.ru.json`.

## Как загрузить

### 1. Raw GitHub
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Примеры:**
* Очищение (тахарат), урок 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/01_Taharah/01_water_and_purity.json
  ```
* Молитва (намаз), уровень 1, урок 1:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/fiqh/02_Salah/level_1/01_prayer_times_and_adhan.json
  ```

### 2. jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/{NODE_PATH}/{FILE_NAME}
```
**Пример:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/04_Sawm/level_1/01_fasting_definition_and_conditions.json
```

### 3. Манифест
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh/manifest.json
```

## Формат данных

### 1. Карточка объяснения с источниками
```json
{
  "type": "concept",
  "title": "Виды воды и постановление о каждом виде",
  "content": "Вода в шафиитском фикхе делится на четыре категории...",
  "example": "Вода, собранная от дождя, родников и колодцев, считается чистой абсолютной водой...",
  "image_url": "https://your-cdn-assets.com/tahara/water_types.png",
  "sources": [
    {
      "book": "Матн Аби Шуджа‘ («Гаят аль-ихтисар») [متن أبي شجاع (غاية الاختصار)]",
      "link": "https://shamela.ws/book/9780/1"
    },
    {
      "book": "Фатх аль-Кариб аль-Муджиб фи шарх альфаз ат-Такриб [فتح القريب المجيب في شرح ألفاظ التقريب]",
      "link": "https://shamela.ws/book/9780"
    }
  ]
}
```

### 2. Ситуационный вопрос
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "Ахмад совершил омовение водой, в которую добавили много шафрана и роз, так что её цвет и запах полностью изменились...",
  "question_text": "Каково постановление о действительности омовения Ахмада этой водой в шафиитском мазхабе?",
  "options": [
    "Его омовение недействительно, так как это чистая, но не очищающая вода, изменившаяся от чистой примеси, без которой вода может обойтись.",
    "Его омовение действительно, поскольку изменение произошло от чистого и благословенного вещества.",
    "Его омовение действительно с нежелательностью (макрух танзихан).",
    "Омовение недействительно и влечёт шариатское наказание."
  ],
  "correct_answer_index": 0,
  "explanation": "Вода, изменившаяся от чистой примеси настолько, что её уже нельзя назвать просто водой, чиста сама по себе, но не очищает другое."
}
```

### 3. Заполнение пропусков (перетаскиванием)
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "Малое количество воды становится нечистым при одном лишь ___ с нечистотой, тогда как большое количество воды становится нечистым только при ___ одного из её свойств.",
  "correct_words": ["соприкосновении", "изменении"],
  "distractors": ["отделении", "застое"],
  "explanation": "Правовое правило различает малое и большое количество воды по соприкосновению с нечистотой или изменению её свойств."
}
```

Все поля и типы вопросов описаны в [STRUCTURE_MAP.ru.md](STRUCTURE_MAP.ru.md).

## Примеры кода

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class FiqhService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh';

  // 1. Загрузка динамического манифеста
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Fiqh manifest');
  }

  // 2. Загрузка конкретного урока по фикху
  static Future<Map<String, dynamic>> fetchLesson(String nodePath, String fileName) async {
    final response = await http.get(Uri.parse('$baseUrl/$nodePath/$fileName'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Fiqh lesson: $fileName');
  }
}
```

### JavaScript / TypeScript
```typescript
const FIQH_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh';

async function getFiqhLesson(nodePath: string, fileName: string) {
  const response = await fetch(`${FIQH_BASE_URL}/${nodePath}/${fileName}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Пример использования:
getFiqhLesson('01_Taharah', '01_water_and_purity.json')
  .then(data => console.log('Loaded steps:', data.steps.length));
```

### Python
```python
import requests

FIQH_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/fiqh"

def fetch_fiqh_file(node_path: str, file_name: str) -> dict:
    url = f"{FIQH_BASE_URL}/{node_path}/{file_name}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Пример:
data = fetch_fiqh_file("04_Sawm/level_1", "01_fasting_definition_and_conditions.json")
print("Lesson title:", data['steps'][0]['title'])
```

## Разделы и файлы

| Раздел | Путь | Файлов | Содержание |
|--------|------|--------|------------|
| **Очищение (тахарат)** | `01_Taharah/` | 6 файлов | Вода, малое омовение, нарушающие его действия, большое омовение, таяммум и итоговый тест |
| **Молитва, уровень 1** | `02_Salah/level_1/` | 6 файлов | Времена молитв, условия, столпы, сунны, нарушающие действия и итоговый тест |
| **Молитва, уровень 2** | `02_Salah/level_2/` | 6 файлов | Коллективная молитва, молитва путника, пятничная молитва, заупокойная и праздничные молитвы, суджуд ас-сахв и итоговый тест |
| **Пост, уровень 1** | `04_Sawm/level_1/` | 6 файлов | Условия, видение месяца, намерение и столпы, сунны, нарушающие пост действия и итоговый тест |
| **Пост, уровень 2** | `04_Sawm/level_2/` | 7 файлов | Уважительные причины, каффара, добровольный и запретный пост, и‘тикаф, обет, итоговый тест и дополнительный справочник |

В папке также есть `03_Zakah/` (закят) и `05_Hajj/` (хадж и умра), по 6 файлов в каждой (5 уроков и итоговый тест). Обе перечислены в `manifest.json` и переведены на английский, немецкий и русский языки.

## Лицензия

Данный контент распространяется по лицензии CC BY-NC 4.0, за исключением позиций, указанных в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности в файлах LICENSE и ATTRIBUTION.md.
