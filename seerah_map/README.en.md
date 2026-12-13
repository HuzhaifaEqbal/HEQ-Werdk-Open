> This content was translated with the help of AI and is partly reviewed. If you find a mistake, please contact us directly so we can fix it: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 🗺️ Interactive Geospatial Map of the Prophetic Seerah — Developer Guide
## (Interactive Seerah Geospatial Map & Battles Dataset — Developer Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direct Raw Endpoint:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/`  
> **Global Fast CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/`  
> **Features:** Latitude/Longitude Coordinates, Quranic Connections, Timeline, Historical Summaries

---

## 🌍 Overview

### Overview (Translated from Arabic)
In this track, we have gathered the events and expeditions of the Prophetic Seerah along with their geographic and spatial data.
Each event is linked to its coordinates (`latitude / longitude`), its Hijri date, and a historical summary of the event, with a direct connection to the Quranic verses revealed concerning it, so you can build an interactive Seerah map in your app using Flutter Mapbox, Google Maps, or Leaflet easily and without complexity.

### In English
This dataset delivers a verified geospatial and chronological index of major historical events and battles from the Prophetic Seerah. Each event is anchored with GPS coordinates (`latitude`, `longitude`), historical dates (Hijri year, month, and day), participants, and direct thematic connections to relevant Quranic verses (`quranicConnections`), empowering developers to build rich interactive maps using Flutter Mapbox, Google Maps, or Leaflet.

---

## ⚡ Direct Endpoints

* **jsDelivr CDN:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Raw GitHub:**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Dynamic Manifest:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json
  ```

---

## 📐 Geospatial Event Data Schema (JSON Event Schema)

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

---

## 💻 Fetch & Flutter Maps Integration Code (Flutter / Dart)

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

This content is licensed under CC BY-NC 4.0, except as noted in the LICENSE file (fonts, third-party materials, visual identity, and compiled images). See LICENSE and ATTRIBUTION.md for details.
