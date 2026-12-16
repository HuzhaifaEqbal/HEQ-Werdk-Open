> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Карта пророческой Сиры

> **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Прямая ссылка (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/`  
> **Содержание:** 28 событий в 3 частях, с координатами, датами по Хиджре и связанными аятами | **Формат:** JSON (UTF-8)

---

## Обзор

В этой папке собраны события и походы пророческой Сиры с их географическими данными. У каждого события есть координаты (`latitude`, `longitude`), дата по Хиджре, краткое описание, участники, этапы, уроки, источники и связанные аяты Корана (`quranicConnections`). На основе этих данных можно построить интерактивную карту Сиры, например с помощью Mapbox, Google Maps или Leaflet.

Файлы частей написаны на арабском языке. Переводы имеют те же имена с языковым суффиксом: `.en.json`, `.de.json` и `.ru.json`; то же относится к манифесту (`manifest.ru.json` и т. д.).

---

## Файлы

| Файл | События | Число | Содержание |
|---|---|---|---|
| `seerah_major_events_batch_01.json` | `seerah_001` – `seerah_008` | 8 | Основные походы и события, от Бадра до Табука |
| `seerah_major_events_batch_02.json` | `seerah_009` – `seerah_018` | 10 | Мекканские вехи, Хиджра и начало жизни в Медине |
| `seerah_major_events_batch_03.json` | `seerah_019` – `seerah_028` | 10 | Поздние мединские события, Прощальное паломничество и кончина Пророка ﷺ |
| `manifest.json` | | | Указатель трёх частей |

---

## Как получить данные

* **jsDelivr:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json
  ```
* **GitHub (Raw):**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Манифест:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json
  ```

Части 2 и 3 доступны по тому же шаблону (`seerah_major_events_batch_02.json`, `seerah_major_events_batch_03.json`).

---

## Формат данных

Каждый файл — это массив событий. Короткий пример:

```json
{
  "eventId": "seerah_001",
  "title": "Великая битва при Бадре (День Различения)",
  "period": "madani",
  "yearHijri": 2,
  "monthHijri": "Рамадан",
  "dayHijri": 17,
  "location": {
    "name": "Поле битвы при Бадре",
    "modernRegion": "Провинция Лучезарная Медина — мухафаза Бадр",
    "modernCountry": "SA",
    "latitude": 23.77227,
    "longitude": 38.78964
  },
  "summary": "Мусульмане выступили для перехвата каравана курайшитов, затем столкнулись с их войском, и сражение завершилось победой мусульман...",
  "quranicConnections": [
    {
      "surahNumber": 8,
      "surahName": "Аль-Анфаль (Трофеи)",
      "ayahStart": 5,
      "ayahEnd": 19,
      "context": "Повествуют о выступлении верующих навстречу врагу, их мольбах и поддержке при Бадре."
    }
  ]
}
```

### Поля

- `eventId`: идентификатор события, от `seerah_001` до `seerah_028`.
- `title`: название события.
- `period`: `makki` или `madani`.
- `yearHijri`: год по Хиджре. Отрицательные значения у мекканских событий означают число лет до Хиджры (например, `-13` для начала откровения).
- `monthHijri`, `dayHijri`: месяц и день по хиджре; `null`, если они точно не установлены (день отсутствует у 20 событий, месяц — у одного).
- `location`: название (`name`), современный регион (`modernRegion`), код страны (`modernCountry`) и координаты (`latitude`, `longitude`). Многие координаты — примерные метки района; это указано в названии места (например, «примерное расположение»).
- `summary`: краткое описание события.
- `quranicConnections`: связанные аяты: номер и название суры, первый и последний аят и пояснение связи (`context`).
- `participants`: предводители мусульман (`muslimLeaders`) и противной стороны (`opposingLeaders`) и численность (`muslimCount`, `opposingCount`); численность равна `null`, если надёжной цифры нет.
- `timelineMilestones`: этапы события по порядку, в виде текста.
- `lessonsLearned`: уроки события, в виде текста.
- `sourceReferences`: источники, в виде текста с названием книги или сайта и ссылкой.

---

## Пример: Flutter / Dart

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class SeerahMapService {
  static const String endpoint = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json';

  static Future<List<dynamic>> fetchEvents() async {
    final response = await http.get(Uri.parse(endpoint));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah map events');
  }
}
```

Чтобы загрузить все события, прочитайте имена файлов из `manifest.json` и загрузите каждую часть тем же способом.

---

## Лицензия

Этот контент распространяется по лицензии CC BY-NC 4.0, за исключением указанного в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности в LICENSE и ATTRIBUTION.md.
