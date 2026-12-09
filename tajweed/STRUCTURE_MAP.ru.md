# 🗺️ Карта структуры и программа курса таджвида — HEQ Werdk
## (Tajweed Curriculum Structure Map & Interactive Node Registry)

> ### 📌 Основные функции и задачи данного файла (File Functions & Scope):
> * **Карта десяти разделов таджвида:** от основ таджвида, махариджей, свойств букв, правил нун (ن) и мим (م) до правил остановки и начала чтения (вакф и ибтида).
> * **Структура 50 JSON-файлов:** документация каждого урока, классификация файлов объяснений и итоговых экзаменов Boss Level для каждого раздела.
> * **Стандарты микрообучения (Micro-learning) для таджвида:** чередование понятия, коранического примера и практического вопроса.
> * **Целевая аудитория:** бэкенд-разработчики, фронтенд-разработчики и составители коранических учебных программ.

---

## 📁 Корневой путь
```
heq_werdk_backend/data/tajweed/
```

---

## 🏗️ Общая структура каталогов

```
tajweed/
├── 01_Basics_and_Makharij/
├── 02_Sifat_Al_Huroof/
├── 03_Nun_Sakinah_and_Tanween/
├── 04_Meem_Sakinah_and_Mushaddadah/
├── 05_Madd_Rules_Part_1/
├── 06_Madd_Rules_Part_2/
├── 07_Tafkheem_and_Tarqeeq/
├── 08_Relations_Between_Letters/
├── 09_Hamzat_and_Waqf/
└── 10_Maqtoo_Mawsool_and_Conclusion/
```

Каждый каталог содержит **5 JSON-файлов**:
- `01_*.json` → `04_*.json` : уроки в формате Micro-learning (преобразованы)
- `05_boss_level_*.json` : комплексный итоговый экзамен (без изменений)

---

## 📐 Структура файлов уроков (01 → 04)

> **Формат Micro-learning** — каждый файл = 10 шагов (5 объяснений + 5 вопросов)

```json
{
  "steps": [
    {
      "type": "concept",
      "title": "Заголовок понятия",
      "content": "Точное научное объяснение понятия",
      "example": "Коранический или практический пример"
    },
    {
      "type": "question",
      "question_type": "multiple_choice",
      "question_text": "Текст вопроса",
      "options": ["Вариант 1", "Вариант 2", "Вариант 3", "Вариант 4"],
      "correct_answer_index": 0,
      "explanation": "Объяснение правильного ответа"
    }
  ]
}
```

### Правила структуры:
| Поле | Тип | Описание |
|------|-----|----------|
| `steps` | `Array` | Массив шагов (10 элементов) |
| `type` | `"concept"` или `"question"` | Тип шага |
| `title` | `String` | Заголовок карточки понятия (только для `concept`) |
| `content` | `String` | Текст научного объяснения (только для `concept`) |
| `example` | `String` | Коранический или практический пример (только для `concept`) |
| `question_type` | `"multiple_choice"` | Тип вопроса (только для `question`) |
| `question_text` | `String` | Текст вопроса (только для `question`) |
| `options` | `Array[String]` | 4 варианта ответа (только для `question`) |
| `correct_answer_index` | `Number (0-3)` | Индекс правильного варианта (только для `question`) |
| `explanation` | `String` | Объяснение правильного ответа (только для `question`) |

---

## 📐 Структура файлов Boss Level (05)

> **Итоговый экзамен** — без изменений — содержит 10 вопросов в иной структуре

```json
[
  {
    "id": "q_unique_id",
    "type": "multiple_choice",
    "question_text": "Текст вопроса",
    "options": ["Вариант 1", "Вариант 2", "Вариант 3", "Вариант 4"],
    "correct_answer_index": 0,
    "explanation": "Объяснение ответа"
  }
]
```

> ⚠️ **Важно для разработчика:** файлы Boss читаются напрямую как `Array` (корневого объекта нет), тогда как файлы уроков читаются как `Object`, содержащий ключ `steps`.

---

## 📚 Полный список файлов (50 файлов)

### 📂 01 — Основы таджвида и места образования букв (махаридж)
| Файл | Тема | Тип |
|------|------|-----|
| `01_intro_and_importance.json` | Введение в таджвид и его важность | Micro-learning |
| `02_makharij_jawf_halq.json` | Махаридж полости рта (джауф) и горла (хальк) | Micro-learning |
| `03_makharij_lisan.json` | Махаридж языка (лисан) | Micro-learning |
| `04_makharij_shafatain_khayshum.json` | Махаридж губ (шафатайн) и носовой полости (хайшум) | Micro-learning |
| `05_boss_level_makharij.json` | 🏆 Итоговый экзамен по махариджам | Boss Level |

### 📂 02 — Свойства букв (сыфат)
| Файл | Тема | Тип |
|------|------|-----|
| `01_sifat_intro.json` | Введение в свойства букв | Micro-learning |
| `02_sifat_with_opposites.json` | Парные свойства (имеющие противоположность) | Micro-learning |
| `03_sifat_without_opposites_1.json` | Непарные свойства (часть 1) | Micro-learning |
| `04_sifat_without_opposites_2.json` | Непарные свойства (часть 2) | Micro-learning |
| `05_boss_level_sifat.json` | 🏆 Итоговый экзамен по свойствам букв | Boss Level |

### 📂 03 — Нун с сукуном и танвин
| Файл | Тема | Тип |
|------|------|-----|
| `01_izhar_halqi.json` | Гортанный изхар (изхар хальки) | Micro-learning |
| `02_idgham.json` | Идгам (с гунной и без гунны) | Micro-learning |
| `03_iqlab.json` | Икляб | Micro-learning |
| `04_ikhfa_haqiqi.json` | Истинная ихфа (ихфа хакики) | Micro-learning |
| `05_boss_level_nun.json` | 🏆 Итоговый экзамен по правилам нун | Boss Level |

### 📂 04 — Мим с сукуном и удвоенные нун и мим
| Файл | Тема | Тип |
|------|------|-----|
| `01_ikhfa_shafawi.json` | Губная ихфа (ихфа шафави) | Micro-learning |
| `02_idgham_shafawi.json` | Губной идгам (идгам шафави) | Micro-learning |
| `03_izhar_shafawi.json` | Губной изхар (изхар шафави) | Micro-learning |
| `04_nun_meem_mushaddadah.json` | Удвоенные нун и мим | Micro-learning |
| `05_boss_level_meem.json` | 🏆 Итоговый экзамен по правилам мим | Boss Level |

### 📂 05 — Правила мадда (часть 1)
| Файл | Тема | Тип |
|------|------|-----|
| `01_madd_tabii.json` | Естественный мадд (мадд таби‘и) | Micro-learning |
| `02_madd_awad.json` | Мадд ‘ивад | Micro-learning |
| `03_madd_badal.json` | Мадд бадаль | Micro-learning |
| `04_madd_silah_sughra.json` | Мадд сыля сугра (малый) | Micro-learning |
| `05_boss_level_madd_1.json` | 🏆 Итоговый экзамен по мадду (часть 1) | Boss Level |

### 📂 06 — Правила мадда (часть 2)
| Файл | Тема | Тип |
|------|------|-----|
| `01_madd_muttasil.json` | Слитный мадд (мадд муттасиль) | Micro-learning |
| `02_madd_munfasil_and_kubra.json` | Раздельный мадд (мунфасиль) и сыля кубра | Micro-learning |
| `03_madd_aaridh_and_leen.json` | Мадд ‘арид лис-сукун и мадд лин | Micro-learning |
| `04_madd_laazim.json` | Обязательный мадд (мадд лязим) | Micro-learning |
| `05_boss_level_madd_2.json` | 🏆 Итоговый экзамен по мадду (часть 2) | Boss Level |

### 📂 07 — Тафхим и таркик
| Файл | Тема | Тип |
|------|------|-----|
| `01_tafkheem_and_tarqeeq_basics.json` | Основы тафхима и таркика | Micro-learning |
| `02_laam_lafth_aljalalah.json` | Буква лям в имени Всевышнего (ляфз аль-джаляля) | Micro-learning |
| `03_raa_tafkheem.json` | Твёрдое произнесение ра (тафхим) и его случаи | Micro-learning |
| `04_raa_tarqeeq_and_jawaaz.json` | Мягкое произнесение ра (таркик) и допустимые случаи | Micro-learning |
| `05_boss_level_tafkheem.json` | 🏆 Итоговый экзамен по тафхиму и таркику | Boss Level |

### 📂 08 — Взаимоотношения между буквами
| Файл | Тема | Тип |
|------|------|-----|
| `01_mutamathilayn.json` | Одинаковые буквы (мутамасилян) | Micro-learning |
| `02_mutajanisayn.json` | Однородные буквы (мутаджанисан) | Micro-learning |
| `03_mutaqaribayn.json` | Сближенные буквы (мутакарибан) | Micro-learning |
| `04_types_of_relations.json` | Виды отношений (малые / большие / свободные) | Micro-learning |
| `05_boss_level_relations.json` | 🏆 Итоговый экзамен по отношениям букв | Boss Level |

### 📂 09 — Хамзы и остановка (вакф)
| Файл | Тема | Тип |
|------|------|-----|
| `01_hamzat_wasl_verbs.json` | Хамза васль в глаголах | Micro-learning |
| `02_hamzat_wasl_nouns.json` | Хамза васль в именах | Micro-learning |
| `03_waqf_types.json` | Виды остановки (полная / достаточная / хорошая / недопустимая) | Micro-learning |
| `04_waqf_signs.json` | Знаки остановки в мусхафе | Micro-learning |
| `05_boss_level_waqf.json` | 🏆 Итоговый экзамен по хамзам и вакфу | Boss Level |

### 📂 10 — Макту‘, маусуль и заключение
| Файл | Тема | Тип |
|------|------|-----|
| `01_maqtoo_and_mawsool_basics.json` | Основы раздельного и слитного написания (макту‘ и маусуль) | Micro-learning |
| `02_taat_al_taneeth.json` | Буквы та женского рода (открытая / закрытая) | Micro-learning |
| `03_special_words_and_exceptions.json` | Особые слова, сакты и ишмам | Micro-learning |
| `04_tajweed_mastery_final.json` | Заключение таджвида: определение, темпы и постановления | Micro-learning |
| `05_boss_level_grand_finale.json` | 🏆 Большой итоговый экзамен | Boss Level |

---

## ⚙️ Как читать в коде

### Чтение файла обычного урока (01 → 04):
```javascript
const lesson = JSON.parse(fs.readFileSync('01_izhar_halqi.json'));
const steps = lesson.steps; // Массив из 10 шагов

steps.forEach(step => {
  if (step.type === 'concept') {
    // Отображение карточки объяснения
    console.log(step.title, step.content, step.example);
  } else if (step.type === 'question') {
    // Отображение тестового вопроса
    console.log(step.question_text, step.options, step.correct_answer_index);
  }
});
```

### Чтение файла Boss Level (05):
```javascript
const bossQuestions = JSON.parse(fs.readFileSync('05_boss_level_nun.json'));
// bossQuestions — это напрямую Array (ключа steps нет)

bossQuestions.forEach(q => {
  console.log(q.id, q.question_text, q.options, q.correct_answer_index);
});
```

---

## 📊 Статистика

| Показатель | Значение |
|------------|----------|
| Всего каталогов | 10 каталогов |
| Всего файлов | 50 JSON-файлов |
| Файлов Micro-learning | 40 файлов |
| Файлов Boss Level | 10 файлов |
| Шагов в каждом уроке | 10 шагов (5 объяснений + 5 вопросов) |
| Вопросов в каждом Boss | 10 вопросов |
| Всего шагов в уроках | 400 шагов |
| Всего вопросов Boss | 100 вопросов |

---

## ⚠️ Важные примечания для разработчика

> **1. Разная структура двух типов файлов:**
> - Уроки (01–04): `{ "steps": [...] }` ← Object с ключом `steps`
> - Boss (05): `[...]` ← прямой Array без корневого Object

> **2. Религиозно чувствительные данные:**
> Не изменяйте содержимое файлов вручную без проверки специалистом по науке таджвида.

> **3. Риваят Хафса:**
> Все правила и примеры основаны на риваяте Хафса от ‘Асыма (наиболее распространённый риваят в арабском мире).

> **4. Логический накопительный порядок:**
> Каталоги упорядочены методически — каждый следующий опирается на предыдущий. Не меняйте порядок.

---

*Последнее обновление: сентябрь 2026*
