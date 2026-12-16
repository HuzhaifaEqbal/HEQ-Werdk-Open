> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Seerah map

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Raw link:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/`  
> **Content:** 28 events in 3 batches, with coordinates, Hijri dates and related Quran verses | **Format:** JSON (UTF-8)

---

## Overview

This folder holds events and expeditions from the Prophetic Seerah together with their geographic data. Each event has coordinates (`latitude`, `longitude`), a Hijri date, a summary, participants, milestones, lessons learned, sources, and the related Quran verses (`quranicConnections`). The data can be used to build an interactive Seerah map with tools such as Mapbox, Google Maps or Leaflet.

The batch files are in Arabic. Translations use the same names with a language suffix: `.en.json`, `.de.json` and `.ru.json`; the same applies to the manifest (`manifest.en.json` and so on).

---

## Files

| File | Events | Count | Content |
|---|---|---|---|
| `seerah_major_events_batch_01.json` | `seerah_001` – `seerah_008` | 8 | Major expeditions and events, from Badr to Tabuk |
| `seerah_major_events_batch_02.json` | `seerah_009` – `seerah_018` | 10 | Makkan milestones, the Hijrah and early Madinah |
| `seerah_major_events_batch_03.json` | `seerah_019` – `seerah_028` | 10 | Later Madinah events, the Farewell Pilgrimage and the passing of the Prophet ﷺ |
| `manifest.json` | | | Index of the three batches |

---

## How to fetch

* **jsDelivr:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json
  ```
* **GitHub (raw):**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Manifest:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json
  ```

Batches 2 and 3 follow the same pattern (`seerah_major_events_batch_02.json`, `seerah_major_events_batch_03.json`).

---

## Data format

Each batch file is an array of events. A short example:

```json
{
  "eventId": "seerah_001",
  "title": "Major Battle of Badr (Day of al-Furqan)",
  "period": "madani",
  "yearHijri": 2,
  "monthHijri": "Ramadan",
  "dayHijri": 17,
  "location": {
    "name": "Battlefield of Badr",
    "modernRegion": "Madinah Region - Badr Governorate",
    "modernCountry": "SA",
    "latitude": 23.77227,
    "longitude": 38.78964
  },
  "summary": "The Muslims set out to intercept a Qurayshi caravan, then confronted an army, and the battle ended in a Muslim victory...",
  "quranicConnections": [
    {
      "surahNumber": 8,
      "surahName": "Al-Anfal",
      "ayahStart": 5,
      "ayahEnd": 19,
      "context": "Addresses the believers setting out to meet the enemy, their supplication, and the support granted to them at Badr."
    }
  ]
}
```

### Fields

- `eventId`: event ID, from `seerah_001` to `seerah_028`.
- `title`: name of the event.
- `period`: `makki` or `madani`.
- `yearHijri`: Hijri year. Negative values for Makkan events count the years before the Hijrah (for example `-13` for the beginning of revelation).
- `monthHijri`, `dayHijri`: Hijri month and day; `null` when they are not established (the day is missing in 20 events, the month in one).
- `location`: name (`name`), modern region (`modernRegion`), country code (`modernCountry`) and coordinates (`latitude`, `longitude`). Many coordinates are approximate pins for the area; the place name says so (for example "approximate site").
- `summary`: summary of the event.
- `quranicConnections`: related verses: surah number and name, first and last verse, and how they relate (`context`).
- `participants`: Muslim leaders (`muslimLeaders`), leaders of the other side (`opposingLeaders`) and numbers (`muslimCount`, `opposingCount`); the numbers are `null` when no figure is established.
- `timelineMilestones`: stages of the event in order, as text.
- `lessonsLearned`: lessons drawn from the event, as text.
- `sourceReferences`: sources, as text with the book or site name and a link.

---

## Example: Flutter / Dart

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

To load all events, read the file names from `manifest.json` and fetch each batch the same way.

---

## Licence

This content is licensed under CC BY-NC 4.0, except as noted in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
