> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# 📖 Интерактивный оазис таджвида — руководство разработчика и загрузки данных
## (Interactive Tajweed Curriculum — Developer & API Integration Guide)

> **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)  
> **Прямая Raw-точка доступа:** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/`  
> **Быстрая глобальная CDN (jsDelivr):** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/`  
> **Формат:** JSON (UTF-8) | **Всего разделов:** 10 | **Всего файлов:** 50

---

## 🌍 Обзор (Overview)

### 🇷🇺 По-русски
Курс таджвида предоставляет целостную практическую программу, состоящую из **10 учебных разделов** и **50 JSON-файлов**. Уроки построены по принципу микрообучения (Micro-learning), чтобы освоение материала было лёгким и плавным: каждый урок начинается с карточки понятия (`concept`) с наглядными примерами, за которой сразу следует интерактивный вопрос (`question`) для закрепления правила, а каждый раздел завершается полноценным итоговым экзаменом (`boss_level`).

### 🇬🇧 In English
The Open Interactive Tajweed Curriculum provides an educational dataset consisting of **10 structured modules** and **50 JSON files**. Designed using a micro-learning pattern, each lesson alternates between bite-sized instructional concepts with audio references and immediate interactive quiz checkpoints. Every module concludes with a comprehensive "Boss Level" evaluation.

---

## ⚡ Способы прямой загрузки через интернет (Direct Fetch Endpoints)

Вы можете использовать эти наборы данных JSON напрямую, не скачивая репозиторий, через две надёжные точки доступа:

### 1. Через сервер GitHub Raw (Raw GitHub API)
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Пример:**
```http
https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 2. Через быструю сеть доставки контента (jsDelivr CDN)
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/{MODULE_NAME}/{FILE_NAME}
```
**Пример:**
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/01_Basics_and_Makharij/01_intro_and_importance.json
```

### 3. Динамический сводный манифест (Dynamic Discovery Manifest)
Чтобы динамически получить список всех разделов и файлов без жёсткого указания URL в приложении:
```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/tajweed/manifest.json
```

---

## 📐 Структура данных (JSON Data Schemas)

### 1. Файлы ежедневных уроков (Lesson Files: от `01` до `04`)
Каждый файл урока представляет собой JSON-объект с массивом `steps` из 10 чередующихся элементов (5 понятий + 5 вопросов):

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

### 2. Файлы итогового экзамена (Boss Level Files: `05_boss_level_*.json`)
Файлы Boss Level оформлены напрямую как JSON-массив из 10 проверочных вопросов:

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

---

## 💻 Готовые примеры кода для загрузки (Ready Code Snippets)

### 📱 Flutter / Dart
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

### 🌐 JavaScript / TypeScript / Node.js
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

### 🐍 Python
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

---

## 🗂️ Указатель разделов и файлов (Directory Structure Index)

| # | Раздел (Module ID) | Название на русском | English Title | Файлы уроков (Lessons) |
|---|-------------------|-------------------|---------------|-------------------------|
| 1 | `01_Basics_and_Makharij` | Основы и места образования букв | Basics & Articulations | 4 урока + Boss Level |
| 2 | `02_Sifat_Al_Huroof` | Свойства букв (сыфат) | Letter Characteristics | 4 урока + Boss Level |
| 3 | `03_Nun_Sakinah_and_Tanween` | Нун с сукуном и танвин | Nun Sakinah & Tanween | 4 урока + Boss Level |
| 4 | `04_Meem_Sakinah_and_Mushaddadah` | Мим с сукуном и удвоенные буквы | Meem Sakinah Rules | 4 урока + Boss Level |
| 5 | `05_Madd_Rules_Part_1` | Правила мадда (часть 1) | Madd Rules (Part 1) | 4 урока + Boss Level |
| 6 | `06_Madd_Rules_Part_2` | Правила мадда (часть 2) | Madd Rules (Part 2) | 4 урока + Boss Level |
| 7 | `07_Tafkheem_and_Tarqeeq` | Тафхим и таркик | Tafkheem & Tarqeeq | 4 урока + Boss Level |
| 8 | `08_Relations_Between_Letters` | Взаимоотношения между буквами | Letter Relationships | 4 урока + Boss Level |
| 9 | `09_Hamzat_and_Waqf` | Хамзы и остановка (вакф) | Hamzah & Waqf | 4 урока + Boss Level |
| 10 | `10_Maqtoo_Mawsool_and_Conclusion` | Макту‘, маусуль и заключение | Maqtoo, Mawsool & Conclusion | 4 урока + Boss Level |

## 📚 Авторитетные научные источники программы по таджвиду (Scholarly References)

Научное содержание курса таджвида составлено в соответствии с риваятом Хафса от ‘Асыма по пути аш-Шатибийи на основе классических признанных трактатов и трудов:
1. **Аль-Мукаддима аль-Джазарийя (المقدمة الجزرية — «Матн аль-Джазарийя»)** — имам Шамсуддин Мухаммад ибн Мухаммад ибн аль-Джазари (ум. 833 г. х.).
2. **Тухфат аль-атфаль валь-гильман фи таджвид аль-Кур’ан (تحفة الأطفال والغلمان في تجويد القرآن)** — шейх Сулейман ибн Хусайн аль-Джамзури (ум. после 1198 г. х.).
3. **Ат-Тахдид филь-иткан ват-тасдид (التحديد في الإتقان والتسديد)** — имам Абу ‘Амр ‘Усман ибн Са‘ид ад-Дани (ум. 444 г. х.).
4. **Гаят аль-мурид фи ‘ильм ат-таджвид (غاية المريد في علم التجويد)** — шейх ‘Атыйя Кабиль Наср.
5. **Хакк ат-тилява (حق التلاوة)** — шейх Хусни Шейх ‘Усман.
6. **Ахкам кира’ат аль-Кур’ан аль-Карим (أحكام قراءة القرآن الكريم)** — шейх Махмуд Халиль аль-Хусари.

---

Этот контент распространяется под лицензией CC BY-NC 4.0, за исключением указанного в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности в LICENSE и ATTRIBUTION.md.
