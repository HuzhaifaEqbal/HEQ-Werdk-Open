> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📜 Оазис Пророческого жизнеописания — руководство разработчика и интеграции данных
## (Prophetic Seerah Interactive Curriculum — Developer & API Integration Guide)

> **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Прямая ссылка (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/`  
> **Сеть доставки контента (jsDelivr CDN):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/`  
> **Структура:** 8 хронологических глав, включающих 59 интерактивных уроков | **Формат:** JSON (UTF-8)

---

## 🌍 Обзор (Overview)

### 🇷🇺 На русском языке
Курс Пророческого жизнеописания представляет собой упорядоченную хронологическую последовательность событий жизни Пророка (да благословит его Аллах и приветствует), разделённую на **8 хронологических глав** (всего 59 интерактивных уроков), начиная с положения Мекки до пророчества, рождения и взросления, проходя через Хиджру, построение общества Медины и походы, вплоть до Прощального паломничества и кончины Пророка ﷺ.
Каждый урок содержит карточки объяснения (`concept`), подтверждённые проверенными источниками по сире («Сира Ибн Хишама» и «Жизнь Пророка» / «ар-Рахик аль-Махтум»), а также интерактивные вопросы, исторические сценарии и задания на упорядочивание событий для облегчения понимания и запоминания.

### 🇬🇧 In English
The Prophetic Seerah Curriculum offers a chronological educational pathway through the life of Prophet Muhammad ﷺ, structured across **8 historical chapters** containing 59 interactive lessons from pre-Islamic Mecca to the Farewell Pilgrimage and the passing of the Prophet ﷺ. Concept cards include historical citations, followed by interactive exercises.

---

## ⚡ Прямые точки доступа (Direct Endpoints)

### 1. Через сервер GitHub Raw (Raw GitHub API)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Примеры:**
* Глава 1 (Рождение и взросление):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
  ```
* Глава 4 (Хиджра и построение Медины):
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/04_alhijra_wbina_almadina.json
  ```

### 2. Через облачную сеть доставки (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Пример:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
```

### 3. Сводный манифест (Dynamic Discovery Manifest)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json
```

---

## 📐 Структура данных сиры (JSON Schema)

Каждый файл главы содержит массив интерактивных уроков:

```json
[
  {
    "lesson_id": "01_makka_before_islam",
    "title": "Мекка и Заповедный Дом во времена курайшитов",
    "steps": [
      {
        "type": "concept",
        "title": "Положение Мекки и курайшитов на Аравийском полуострове",
        "content": "Мекка была торговым и религиозным центром благодаря почтенной Каабе и зимнему и летнему торговым походам...",
        "sources": [
          {
            "book": "Ар-Рахик аль-Махтум — аль-Мубаракфури",
            "link": "https://shamela.ws/book/115/15"
          }
        ]
      },
      {
        "type": "question",
        "question_type": "scrambled_words",
        "question_text": "Расположите события восстановления Каабы в правильном порядке:",
        "correct_order": [
          "Сильный поток повреждает стены Каабы",
          "Соглашение курайшитов восстановить её на дозволенные средства",
          "Спор о том, кто установит Чёрный камень",
          "Решение довериться первому вошедшему — правдивому Пророку ﷺ"
        ],
        "explanation": "Курайшиты восстановили Каабу и поспорили об установке Чёрного камня, пока не увидели Мухаммада ﷺ и не согласились с его решением."
      }
    ]
  }
]
```

---

## 💻 Готовые примеры кода (Ready Code Snippets)

### 📱 Flutter / Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class SeerahService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia';

  // 1. Fetch Dynamic Manifest
  static Future<Map<String, dynamic>> fetchManifest() async {
    final response = await http.get(Uri.parse('$baseUrl/manifest.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah manifest');
  }

  // 2. Fetch Specific Seerah Chapter
  static Future<List<dynamic>> fetchChapter(String chapterFile) async {
    final response = await http.get(Uri.parse('$baseUrl/$chapterFile'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Seerah chapter: $chapterFile');
  }
}
```

### 🌐 JavaScript / TypeScript
```typescript
const SEERAH_BASE_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia';

async function getSeerahChapter(chapterFile: string) {
  const response = await fetch(`${SEERAH_BASE_URL}/${chapterFile}`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Example usage:
getSeerahChapter('01_makka_w_wlada_alrasul.json')
  .then(lessons => console.log('Loaded lessons count:', lessons.length));
```

### 🐍 Python
```python
import requests

SEERAH_BASE_URL = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia"

def fetch_seerah_chapter(chapter_file: str) -> list:
    url = f"{SEERAH_BASE_URL}/{chapter_file}"
    resp = requests.get(url)
    resp.raise_for_status()
    resp.encoding = 'utf-8'
    return resp.json()

# Example:
chapter = fetch_seerah_chapter("04_alhijra_wbina_almadina.json")
print("Total lessons in migration chapter:", len(chapter))
```

---

## 🗂️ Указатель хронологических глав (Chronological Chapters Index)

| Глава (#) | Имя файла (File) | Название на русском | English Title | Фактическое число уроков |
|---|---|---|---|---|
| 01 | `01_makka_w_wlada_alrasul.json` | Мекка до пророчества, рождение и взросление | Pre-Islamic Mecca, Birth & Upbringing | 8 уроков |
| 02 | `02_alwahy_waldawa_fi_makka.json` | Начало откровения и призыв в Мекке | Revelation & Meccan Call | 10 уроков |
| 03 | `03_altamhid_lilhijra.json` | Подготовка к Хиджре и присяги | Preparations for Hijrah | 5 уроков |
| 04 | `04_alhijra_wbina_almadina.json` | Хиджра и построение общества Медины | Migration & Establishing Medina | 8 уроков |
| 05 | `05_tathbit_almujtama_waldifaa.json` | Укрепление общества и защита послания | Defending the Message & Battles | 9 уроков |
| 06 | `06_ittisaa_aldawa_wfath_makka.json` | Расширение призыва и открытие Мекки | Spread of Islam & Mecca Conquest | 8 уроков |
| 07 | `07_hajjat_alwadaa_walwufud.json` | Год делегаций и Прощальное паломничество | Delegations & Farewell Pilgrimage | 6 уроков |
| 08 | `08_akhir_hayat_alrasul_wathar_alrisala.json` | Последние дни Пророка ﷺ и наследие послания | Final Days & Enduring Legacy | 5 уроков |
| **Итого** | **8 файлов** | **Полный курс Пророческого жизнеописания** | **Complete Seerah Pathway** | **59 уроков** |

---

Этот контент распространяется по лицензии CC BY-NC 4.0, за исключением указанного в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности в LICENSE и ATTRIBUTION.md.
