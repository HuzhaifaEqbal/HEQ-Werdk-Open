> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 🗺️ Интерактивная географическая карта пророческой Сиры — руководство разработчика
## (Interactive Seerah Geospatial Map & Battles Dataset — Developer Guide)

> **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Прямая ссылка (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/`  
> **Глобальная сеть доставки контента (jsDelivr CDN):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/`  
> **Возможности:** координаты широты и долготы, коранические связи, хронология, исторические сводки

---

## 🌍 Обзор (Overview)

### 🇷🇺 На русском языке
В этом разделе собраны основные события и походы пророческой Сиры вместе с их географическими и пространственными данными.
Каждое событие привязано к координатам (широта и долгота `latitude / longitude`), дате по Хиджре, историческому описанию события и прямой связи с ниспосланными в его контексте аятами Корана, что позволяет без лишних сложностей создать интерактивную карту Сиры в вашем приложении (на базе Flutter Mapbox, Google Maps или Leaflet).

### 🇬🇧 In English
This dataset delivers a verified geospatial and chronological index of major historical events and battles from the Prophetic Seerah. Each event is anchored with GPS coordinates (`latitude`, `longitude`), historical dates (Hijri year, month, and day), participants, and direct thematic connections to relevant Quranic verses (`quranicConnections`), empowering developers to build rich interactive maps using Flutter Mapbox, Google Maps, or Leaflet.

---

## ⚡ Прямые точки доступа (Direct Endpoints)

* **jsDelivr CDN:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Raw GitHub:**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Динамический манифест:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json
  ```

---

## 📐 Структура данных географического события (JSON Event Schema)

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

---

## 💻 Пример кода и интеграции с картами Flutter (Flutter / Dart)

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

---

Этот контент распространяется по лицензии CC BY-NC 4.0, за исключением указанного в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности в LICENSE и ATTRIBUTION.md.
