> Dieser Inhalt wurde mit Hilfe von KI übersetzt und teilweise geprüft. Wenn Sie einen Fehler finden, kontaktieren Sie uns bitte direkt, damit wir ihn korrigieren können: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Karte der Prophetischen Sira

> **Repository:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Direktlink (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/`  
> **Inhalt:** 28 Ereignisse in 3 Teilen, mit Koordinaten, Hidschra-Daten und zugehörigen Koranversen | **Format:** JSON (UTF-8)

---

## Überblick

Dieser Ordner enthält Ereignisse und Feldzüge der Prophetischen Sira mit ihren geographischen Daten. Zu jedem Ereignis gehören Koordinaten (`latitude`, `longitude`), ein Datum nach der Hidschra, eine Zusammenfassung, die Beteiligten, Etappen, Lehren, Quellen und die zugehörigen Koranverse (`quranicConnections`). Mit diesen Daten lässt sich eine interaktive Karte der Sira bauen, etwa mit Mapbox, Google Maps oder Leaflet.

Die Dateien der Teile sind auf Arabisch. Übersetzungen tragen denselben Namen mit Sprachendung: `.en.json`, `.de.json` und `.ru.json`; dasselbe gilt für das Manifest (`manifest.de.json` usw.).

---

## Dateien

| Datei | Ereignisse | Anzahl | Inhalt |
|---|---|---|---|
| `seerah_major_events_batch_01.json` | `seerah_001` – `seerah_008` | 8 | Wichtige Feldzüge und Ereignisse, von Badr bis Tabūk |
| `seerah_major_events_batch_02.json` | `seerah_009` – `seerah_018` | 10 | Stationen in Mekka, die Hidschra und die Anfänge in Medina |
| `seerah_major_events_batch_03.json` | `seerah_019` – `seerah_028` | 10 | Spätere Ereignisse in Medina, die Abschiedspilgerfahrt und das Ableben des Propheten ﷺ |
| `manifest.json` | | | Verzeichnis der drei Teile |

---

## Abruf

* **jsDelivr:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/seerah_major_events_batch_01.json
  ```
* **GitHub (Raw):**
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/seerah_map/seerah_major_events_batch_01.json
  ```
* **Manifest:**
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/seerah_map/manifest.json
  ```

Teil 2 und 3 folgen demselben Muster (`seerah_major_events_batch_02.json`, `seerah_major_events_batch_03.json`).

---

## Datenformat

Jede Datei ist ein Array von Ereignissen. Ein kurzes Beispiel:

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

### Felder

- `eventId`: Kennung des Ereignisses, von `seerah_001` bis `seerah_028`.
- `title`: Name des Ereignisses.
- `period`: `makki` oder `madani`.
- `yearHijri`: Jahr nach der Hidschra. Negative Werte bei mekkanischen Ereignissen zählen die Jahre vor der Hidschra (zum Beispiel `-13` für den Beginn der Offenbarung).
- `monthHijri`, `dayHijri`: Monat und Tag nach dem Hidschra-Kalender; `null`, wenn sie nicht gesichert sind (der Tag fehlt bei 20 Ereignissen, der Monat bei einem).
- `location`: Name (`name`), heutige Region (`modernRegion`), Ländercode (`modernCountry`) und Koordinaten (`latitude`, `longitude`). Viele Koordinaten sind ungefähre Markierungen für das Gebiet; der Ortsname weist darauf hin (zum Beispiel „ungefähre Lage“).
- `summary`: Zusammenfassung des Ereignisses.
- `quranicConnections`: zugehörige Verse: Nummer und Name der Sure, erster und letzter Vers und der Bezug (`context`).
- `participants`: muslimische Anführer (`muslimLeaders`), Anführer der Gegenseite (`opposingLeaders`) und Zahlen (`muslimCount`, `opposingCount`); die Zahlen sind `null`, wenn keine gesicherte Angabe vorliegt.
- `timelineMilestones`: Etappen des Ereignisses in Reihenfolge, als Text.
- `lessonsLearned`: Lehren aus dem Ereignis, als Text.
- `sourceReferences`: Quellen, als Text mit Buch- oder Seitenname und Link.

---

## Beispiel: Flutter / Dart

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

Um alle Ereignisse zu laden, die Dateinamen aus `manifest.json` lesen und jeden Teil auf dieselbe Weise abrufen.

---

## Lizenz

Dieser Inhalt steht unter der Lizenz CC BY-NC 4.0, mit Ausnahme der in der Datei LICENSE genannten Bestandteile (Schriftart, Materialien Dritter, visuelle Identität, zusammengestellte Bilder). Einzelheiten finden sich in LICENSE und ATTRIBUTION.md.
