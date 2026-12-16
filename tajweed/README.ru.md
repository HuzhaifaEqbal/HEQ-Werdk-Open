> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Таджвид

В этой папке лежит интерактивная программа по таджвиду из **10 разделов** и **50 JSON-файлов**.

- **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Raw-адрес:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/`
- **Адрес CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/`
- **Формат:** JSON, UTF-8
- **Объём:** 10 разделов, 50 файлов

## Обзор

Уроки разбиты на короткие шаги. Каждая часть начинается с карточки понятия (`concept`) с объяснением, примерами и аудиофрагментом чтения, за которой сразу следует интерактивный вопрос (`question`) для закрепления правила. Каждый раздел завершается итоговым тестом (`boss_level`).

## Языки

Оригинал — арабский файл. Рядом с каждым файлом лежат переводы с окончаниями `.en.json`, `.de.json` и `.ru.json`. Переведённые названия находятся в `manifest.en.json`, `manifest.de.json` и `manifest.ru.json`.

## Как загрузить

Файлы можно загружать напрямую, не скачивая репозиторий.

### 1. Raw GitHub
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Пример:**
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 2. jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Пример:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 3. Манифест
Чтобы получить список всех разделов и файлов, не прописывая адреса в приложении вручную:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json
```

## Формат данных

### 1. Файлы уроков (с `01` по `04`)
Каждый файл урока — это JSON-объект с массивом `steps`, в котором чередуются карточки понятий и вопросы. В уроке 8 или 10 шагов (4 или 5 понятий и столько же вопросов):

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Определение науки таджвида",
      "content": "Таджвид терминологически — это извлечение каждой буквы из её точного места образования (махраджа) и предоставление ей её обязательного и производного права...",
      "example": "Чтение (عَسَى) вместо (عَصَى) изменяет смысл.",
      "audio_example": "https://heq-cdn.b-cdn.net/quran/al_husary/murattal/001/001.mp3"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "Каково терминологическое определение науки таджвида у учёных-чтецов?",
      "options": [
        "Извлечение каждой буквы из её места образования с предоставлением ей её обязательного и производного права в свойствах.",
        "Украшение голоса при чтении Священного Корана и подражание известным чтецам.",
        "Знание смыслов редких слов в Коране для облегчения заучивания.",
        "Быстрое чтение Корана с сохранением падежных огласовок."
      ],
      "correct_answer_index": 0,
      "explanation": "Таджвид терминологически — это извлечение каждой буквы из её точного махраджа и предоставление ей её обязательного и производного права."
    }
  ]
}
```

### 2. Файлы итоговых тестов (`05_boss_level_*.json`)
Итоговый тест — это сразу JSON-массив из 10 вопросов:

```json
[
  {
    "id": "q_makharij_01",
    "type": "multiple_choice",
    "question_text": "Сколько общих мест образования букв (махаридж) признано большинством учёных по таджвиду?",
    "options": ["Пять мест образования", "Три места образования", "Семнадцать мест образования", "Четыре места образования"],
    "correct_answer_index": 0,
    "explanation": "Общих мест образования пять: полость рта и горла (джауф), горло (хальк), язык (лисан), губы (шафатайн), носовая полость (хайшум)."
  }
]
```

Все поля и полный список файлов приведены в [STRUCTURE_MAP.ru.md](STRUCTURE_MAP.ru.md).

## Примеры кода

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class TajweedService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed';

  // 1. Загрузка динамического манифеста
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Tajweed manifest');
  }

  // 2. Загрузка конкретного урока
  static Future<Map<String, dynamic>> fetchLesson(String module, String file) async {
    final response = await http.get(Uri.parse('$baseUrl/$module/$file'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load lesson: $file');
  }
}
```

### JavaScript / TypeScript / Node.js
```typescript
const BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed';

// Загрузка данных конкретного урока
async function getTajweedLesson(moduleName: string, fileName: string) {
  try {
    const response = await fetch(`${BASE_URL}/${moduleName}/${fileName}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching Tajweed lesson:', error);
  }
}

// Пример использования:
getTajweedLesson('01_Basics_and_Makharij', '01_intro_and_importance.json')
  .then(lesson => console.log('Loaded steps:', lesson.steps.length));
```

### Python
```python
import requests

BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed"

def load_tajweed_lesson(module_id: str, file_name: str) -> dict:
    url = f"{BASE_URL}/{module_id}/{file_name}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Пример:
lesson = load_tajweed_lesson("03_Nun_Sakinah_and_Tanween", "01_izhar_halqi.json")
print(f"Loaded lesson with {len(lesson['steps'])} steps")
```

## Разделы

| # | Раздел | Название на русском | English title | Файлы |
|---|--------|---------------------|---------------|-------|
| 1 | `01_Basics_and_Makharij` | Основы и места образования букв | Basics & Articulations | 4 урока + итоговый тест |
| 2 | `02_Sifat_Al_Huroof` | Свойства букв (сыфат) | Letter Characteristics | 4 урока + итоговый тест |
| 3 | `03_Nun_Sakinah_and_Tanween` | Нун с сукуном и танвин | Nun Sakinah & Tanween | 4 урока + итоговый тест |
| 4 | `04_Meem_Sakinah_and_Mushaddadah` | Мим с сукуном и удвоенные буквы | Meem Sakinah Rules | 4 урока + итоговый тест |
| 5 | `05_Madd_Rules_Part_1` | Правила мадда (часть 1) | Madd Rules (Part 1) | 4 урока + итоговый тест |
| 6 | `06_Madd_Rules_Part_2` | Правила мадда (часть 2) | Madd Rules (Part 2) | 4 урока + итоговый тест |
| 7 | `07_Tafkheem_and_Tarqeeq` | Тафхим и таркик | Tafkheem & Tarqeeq | 4 урока + итоговый тест |
| 8 | `08_Relations_Between_Letters` | Взаимоотношения между буквами | Letter Relationships | 4 урока + итоговый тест |
| 9 | `09_Hamzat_and_Waqf` | Хамзы и остановка (вакф) | Hamzah & Waqf | 4 урока + итоговый тест |
| 10 | `10_Maqtoo_Mawsool_and_Conclusion` | Макту‘, маусуль и заключение | Maqtoo, Mawsool & Conclusion | 4 урока + итоговый тест |

## Источники

Содержание следует риваяту Хафса от ‘Асыма по пути аш-Шатибийи и опирается на следующие классические трактаты и труды:
1. **Аль-Мукаддима аль-Джазарийя (المقدمة الجزرية — «Матн аль-Джазарийя»)**: имам Шамсуддин Мухаммад ибн Мухаммад ибн аль-Джазари (ум. 833 г. х.).
2. **Тухфат аль-атфаль валь-гильман фи таджвид аль-Кур’ан (تحفة الأطفال والغلمان في تجويد القرآن)**: шейх Сулейман ибн Хусайн аль-Джамзури (ум. после 1198 г. х.).
3. **Ат-Тахдид филь-иткан ват-тасдид (التحديد في الإتقان والتسديد)**: имам Абу ‘Амр ‘Усман ибн Са‘ид ад-Дани (ум. 444 г. х.).
4. **Гаят аль-мурид фи ‘ильм ат-таджвид (غاية المريد في علم التجويد)**: шейх ‘Атыйя Кабиль Наср.
5. **Хакк ат-тилява (حق التلاوة)**: шейх Хусни Шейх ‘Усман.
6. **Ахкам кира’ат аль-Кур’ан аль-Карим (أحكام قراءة القرآن الكريم)**: шейх Махмуд Халиль аль-Хусари.

## Лицензия

Этот контент распространяется под лицензией CC BY-NC 4.0, за исключением указанного в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности в LICENSE и ATTRIBUTION.md.
