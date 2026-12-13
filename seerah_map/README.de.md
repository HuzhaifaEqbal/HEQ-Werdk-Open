> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 🗺️ Geographische und interaktive Karte der Prophetischen Sira — Entwicklerleitfaden
## (Interactive Seerah Geospatial Map & Battles Dataset — Developer Guide)

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direktlink (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/`  
> **Globales schnelles CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/`  
> **Funktionen:** Breiten-/Längengrad-Koordinaten, Koranbezüge, Zeitstrahl, historische Zusammenfassungen

---

## 🌍 Überblick (Overview)

### 🇩🇪 Auf Deutsch
In diesem Verzeichnis sind die Ereignisse und Feldzüge der Prophetischen Sira mitsamt ihren geographischen und räumlichen Daten zusammengestellt.
Jedes Ereignis ist mit seinen Koordinaten (Breitengrad und Längengrad `latitude / longitude`), seinem Datum nach der Hidschra und einer historischen Zusammenfassung des Geschehens verknüpft sowie direkt mit den dazu herabgesandten Koranversen verbunden, damit Entwickler einfach und unkompliziert eine interaktive Karte der Sira in ihrer Anwendung (mit Flutter Mapbox, Google Maps oder Leaflet) erstellen können.

### 🇬🇧 In English
This dataset delivers a verified geospatial and chronological index of major historical events and battles from the Prophetic Seerah. Each event is anchored with GPS coordinates (`latitude`, `longitude`), historical dates (Hijri year, month, and day), participants, and direct thematic connections to relevant Quranic verses (`quranicConnections`), empowering developers to build rich interactive maps using Flutter Mapbox, Google Maps, or Leaflet.

---

## ⚡ Direkte Abruf-Endpunkte (Direct Endpoints)

* **jsDelivr CDN:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Raw GitHub:**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Dynamisches Manifest:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json
  ```

---

## 📐 Datenstruktur eines geographischen Ereignisses (JSON Event Schema)

```json
{
  "eventId": "seerah_001",
  "title": "Die große Schlacht von Badr (Tag der Unterscheidung)",
  "period": "madani",
  "yearHijri": 2,
  "monthHijri": "Ramadan",
  "dayHijri": 17,
  "location": {
    "name": "Schlachtfeld von Badr",
    "modernRegion": "Provinz Medina – Gouvernement Badr",
    "modernCountry": "SA",
    "latitude": 23.77227,
    "longitude": 38.78964
  },
  "summary": "Die Muslime zogen aus, um eine Karawane der Quraisch abzufangen, trafen dann jedoch auf ein Heer, und die Schlacht endete mit dem Sieg der Muslime...",
  "quranicConnections": [
    {
      "surahNumber": 8,
      "surahName": "Al-Anfāl",
      "ayahStart": 5,
      "ayahEnd": 19,
      "context": "Behandelt den Auszug der Gläubigen zur Begegnung mit dem Feind sowie ihr Bittgebet und ihre Unterstützung bei Badr."
    }
  ]
}
```

---

## 💻 Abruf- und Integrationscode für Flutter-Karten (Flutter / Dart)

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

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in der Datei LICENSE genannten Bestandteile (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
