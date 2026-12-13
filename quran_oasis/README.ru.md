> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Оазис Корана — руководство разработчика по интеграции данных микрозаучивания
## (Quran Oasis Micro-Hifz Curriculum — Developer & API Integration Guide)

> **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Прямая ссылка (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/`  
> **Шрифт и орфография:** османское начертание (расм усмани)  
> **Главное правило:** **СТРОГО БЕЗ ПЕРЕМЕШИВАНИЯ (STRICTLY NO SCRAMBLING)**  
> **Формат:** JSON (UTF-8)  
> **Полная карта заданий:** [STRUCTURE_MAP.ru.md](./STRUCTURE_MAP.ru.md) (13 188 интерактивных заданий по всем 30 джузам)  
> **Рекомендуемые алгоритмы тестов и повторения:** [RECOMMENDED_ALGORITHMS.ru.md](./RECOMMENDED_ALGORITHMS.ru.md)

---

## Обзор

### Как использовать коранические узлы

Узлы в данном репозитории сформированы согласно алгоритмам разбиения проекта, поэтому количество узлов и длина каждого узла не являются фиксированными для всех сур и уроков.

Разработчики могут использовать готовые узлы как есть либо адаптировать разбиение под требования своего приложения. Каждый узел можно загружать независимо во Flutter или любом другом фреймворке, не скачивая весь набор данных целиком.

Толкование аятов (тафсир) рекомендуется запрашивать по требованию через внешний API по выбору разработчика, а не дублировать внутри файлов узлов. В примерах ниже `your_API_ForTafseer` используется как условный заполнитель для выбранного разработчиком сервиса тафсира, а не как готовый API данного репозитория.

> **Строгое шариатское правило:** Любые задания на перемешивание или перестановку слов либо аятов Священного Корана категорически запрещены из уважения к священности речи Всевышнего Аллаха. Допускаются только задания на заполнение пропусков на своих местах и определение следующего аята.

---

## Прямые конечные точки (Direct Endpoints)

### 1. Через GitHub Raw API
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
**Примеры:**
* Первый узел суры «Ан-Наба» (джуз 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_078_01.json
  ```
* Узел суры «Аль-Ихляс» (джуз 30):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/quran_oasis/juz_30/node_112_01.json
  ```

### 2. Через jsDelivr CDN
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/{JUZ_FOLDER}/{NODE_FILE}
```
**Пример:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/juz_30/node_112_01.json
```

### 3. Общий манифест (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis/manifest.json
```

---

## Схема данных узла (JSON Node Schema)

```json
{
  "nodeId": "node_112_01",
  "title": "Сура «Аль-Ихляс»: Качества Милостивого и чистое единобожие в сущности и атрибутах",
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
    "surahName": "الإخلاص",
    "juz": 30,
    "theme": "بيان صفة الله تعالى وتوحيده الخالص: الأحد الصمد المنزه عن الولد والوالد والمكافئ والمثيل"
  }
}
```

> **Примечания о структуре узла и `tutorContext`:**
> - Основное поле в `tutorContext` — `theme`, содержащее краткое тематическое описание отрывка; в части файлов также присутствуют поля `surahName` и `juz`.
> - Файлы голосовых испытаний (например, `node_078_09_voice.json`) используют специализированную структуру типа `voice_challenge`, где текст подсказки встроен непосредственно в задание.
> - Тафсиры аятов не хранятся внутри файлов узлов, чтобы избежать дублирования и дать разработчику свободу выбора внешнего API тафсира.

---

## Готовые фрагменты кода

### Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class QuranOasisService {
  static const String baseUrl =
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/quran_oasis';

  // 1. Загрузка манифеста
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Quran Oasis manifest');
  }

  // 2. Загрузка конкретного узла
  static Future<Map<String, dynamic>> fetchNode(String juzFolder, String nodeFile) async {
    final response = await http.get(Uri.parse('$baseUrl/$juzFolder/$nodeFile'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Quran node: $nodeFile');
  }

  // 3. Загрузка тафсира по запросу пользователя через выбранный API
  static Future<String> fetchTafseer(int surah, int ayah) async {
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

node = fetch_quran_node("juz_30", "node_112_01.json")
print("Surah ID:", node['surahId'], "Title:", node['title'])
```

---

## Индекс джузов и сур

| Джуз | Путь | Диапазон сур | Утверждённые файлы | Типы заданий |
|---|---|---|---|---|
| **Джуз «Амма» (Juz 30)** | `juz_30/` | Сура 78 (Ан-Наба) — сура 114 (Ан-Нас) | 108 файлов (107 узлов заучивания + 1 голосовое испытание) | Пропуски + следующий аят + голосовое испытание |
| **Джуз «Табарак» (Juz 29)** | `juz_29/` | Сура 67 (Аль-Мульк) — сура 77 (Аль-Мурсалят) | 84 узла | Пропуски + следующий аят |
| **Джуз «Алиф-Лям-Мим» (Juz 1)** | `juz_01/` | Сура 1 (Аль-Фатиха) и начало суры 2 (Аль-Бакара) | 30 узлов | Пропуски + следующий аят |

> **Примечание:** Остальные папки джузов, присутствующие в репозитории, рассматриваются как рабочие черновики до завершения их полной проверки и аудита.

---

Данный контент распространяется по лицензии CC BY-NC 4.0, за исключением позиций, оговорённых в файле `LICENSE` (шрифты, материалы третьих сторон, визуальная айдентика, сводные изображения). Подробности см. в `LICENSE` и `ATTRIBUTION.md`.
