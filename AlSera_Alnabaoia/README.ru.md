> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Уроки по Пророческому жизнеописанию

> **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Прямая ссылка (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/AlSera_Alnabaoia/`  
> **CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/`  
> **Содержание:** 8 хронологических глав, 59 уроков | **Формат:** JSON (UTF-8)

---

## Обзор

В этой папке жизнь Пророка ﷺ изложена в хронологическом порядке: **8 глав**, всего 59 уроков. Курс начинается с положения Мекки до пророчества, рождения и взросления, проходит через Хиджру, построение общества в Медине и походы и завершается Прощальным паломничеством и кончиной Пророка ﷺ.

Каждый урок состоит из карточек объяснения (`concept`) со ссылками на признанные источники по сире («Сира Ибн Хишама» и «ар-Рахик аль-Махтум»), за которыми следуют вопросы: множественный выбор, сценарии, заполнение пропусков и упорядочивание событий.

Файлы глав написаны на арабском языке. Переводы имеют те же имена с языковым суффиксом: `.en.json`, `.de.json` и `.ru.json`; то же относится к манифесту (`manifest.ru.json` и т. д.).

Описание полей и порядок добавления материала приведены в [`Alle_md_File/README_data.ru.md`](Alle_md_File/README_data.ru.md), план глав и уроков — в [`Alle_md_File/seerah_path_plan.ru.md`](Alle_md_File/seerah_path_plan.ru.md).

---

## Как получить данные

### 1. Напрямую с GitHub (Raw)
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

### 2. Через jsDelivr
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/{CHAPTER_FILE}
```
**Пример:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/01_makka_w_wlada_alrasul.json
```

### 3. Манифест
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/AlSera_Alnabaoia/manifest.json
```

---

## Формат данных

Каждый файл главы — это массив уроков. Короткий пример:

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

## Примеры кода

### Flutter / Dart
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

### JavaScript / TypeScript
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

### Python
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

## Главы

| Глава | Файл | Название на русском | English Title | Уроков |
|---|---|---|---|---|
| 01 | `01_makka_w_wlada_alrasul.json` | Мекка до пророчества, рождение и взросление | Pre-Islamic Mecca, Birth & Upbringing | 8 |
| 02 | `02_alwahy_waldawa_fi_makka.json` | Начало откровения и призыв в Мекке | Revelation & Meccan Call | 10 |
| 03 | `03_altamhid_lilhijra.json` | Подготовка к Хиджре и присяги | Preparations for Hijrah | 5 |
| 04 | `04_alhijra_wbina_almadina.json` | Хиджра и построение общества Медины | Migration & Establishing Medina | 8 |
| 05 | `05_tathbit_almujtama_waldifaa.json` | Укрепление общества и защита послания | Defending the Message & Battles | 9 |
| 06 | `06_ittisaa_aldawa_wfath_makka.json` | Расширение призыва и открытие Мекки | Spread of Islam & Mecca Conquest | 8 |
| 07 | `07_hajjat_alwadaa_walwufud.json` | Год делегаций и Прощальное паломничество | Delegations & Farewell Pilgrimage | 6 |
| 08 | `08_akhir_hayat_alrasul_wathar_alrisala.json` | Последние дни Пророка ﷺ и наследие послания | Final Days & Enduring Legacy | 5 |
| **Итого** | **8 файлов** | | | **59** |

---

## Лицензия

Этот контент распространяется по лицензии CC BY-NC 4.0, за исключением указанного в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности в LICENSE и ATTRIBUTION.md.
