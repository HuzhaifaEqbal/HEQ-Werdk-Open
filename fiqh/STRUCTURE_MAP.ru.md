# Фикх и ежедневные виды поклонения: карта структуры

Этот файл описывает папки и файлы курса по фикху: устройство файлов уроков и итоговых тестов (Boss Level), используемые поля и список всех уроков с темой и числом шагов.

## Мазхаб

**Шафиитский мазхаб**, с указанием значимых правовых разногласий в поле `content`, где это нужно.

## Папки

```
fiqh/
├── 01_Taharah/                 ← Очищение (тахарат), 6 файлов
├── 02_Salah/                   ← Молитва (намаз)
│   ├── level_1/                ← Уровень 1, 6 файлов
│   └── level_2/                ← Уровень 2, 6 файлов
├── 03_Zakah/                   ← Закят, 6 файлов (только на арабском, нет в manifest.json)
├── 04_Sawm/                    ← Пост (саум)
│   ├── level_1/                ← Уровень 1, 6 файлов
│   └── level_2/                ← Уровень 2, 6 файлов + дополнительный справочник
├── 05_Hajj/                    ← Хадж и умра, 6 файлов (только на арабском, нет в manifest.json)
├── manifest.json
└── STRUCTURE_MAP.md
```

Каждая папка содержит:
- с `01_*.json` по `05_*.json`: короткие интерактивные уроки
- `06_boss_level_*.json`: итоговый тест по разделу

> **Примечание:** количество файлов уроков может различаться между разделами в зависимости от объёма материала. Например, раздел очищения: 5 уроков + 1 итоговый тест = 6 файлов.

## Файлы уроков (с 01 по 05)

Каждый файл урока — это `Object` с ключом `steps`: массив шагов, в котором карточки объяснения с источниками (`concept`) чередуются с карточками вопросов (`question`).

### 1. Карточка объяснения с источниками
```json
{
  "type": "concept",
  "title": "Заголовок понятия (например: Условия малого омовения)",
  "content": "Точное научное объяснение понятия.",
  "example": "Практический пример для лучшего понимания.",
  "image_url": "{{CDN_IMAGE_WUDU_CONDITIONS}}",
  "sources": [
    {
      "book": "Матн Аби Шуджа‘ («Гаят аль-ихтисар») [متن أبي شجاع (غاية الاختصار)]",
      "link": "https://shamela.ws/book/9780/1"
    }
  ]
}
```

### 2. Типы вопросов

#### а) Выбор ответа (Multiple Choice)
```json
{
  "type": "question",
  "question_type": "multiple_choice",
  "question_text": "Каково постановление о ...?",
  "image_url": "{{CDN_IMAGE_OPTIONAL}}",
  "options": ["Вариант 1", "Вариант 2", "Вариант 3", "Вариант 4"],
  "correct_answer_index": 0,
  "explanation": "Подробное правовое объяснение правильности ответа."
}
```

#### б) Заполнение пропусков (Fill in the Blanks)
Пользователь перетаскивает слова в пропуски (пропуск обозначается `___`).
```json
{
  "type": "question",
  "question_type": "fill_in_the_blanks",
  "question_text": "Малое количество воды становится нечистым при одном лишь ___ с нечистотой, тогда как большое количество воды становится нечистым только при ___ одного из её свойств.",
  "correct_words": ["соприкосновении", "изменении"],
  "distractors": ["отделении", "застое"],
  "explanation": "Правовое правило требует различать малое и большое количество воды по соприкосновению с нечистотой или изменению свойства."
}
```

#### в) Упорядочивание (Scrambled Words)
Пользователь расставляет действия или шаги в правильном порядке.
```json
{
  "type": "question",
  "question_type": "scrambled_words",
  "question_text": "Расположите шаги очищения сосуда, из которого полакала собака, по шафиитскому мазхабу:",
  "correct_order": [
    "Вылить содержимое сосуда и удалить саму нечистоту",
    "Вымыть сосуд шесть раз чистой очищающей водой",
    "Вымыть его седьмой раз водой, смешанной с чистой землёй"
  ],
  "explanation": "Сосуд очищается семикратным мытьём, одно из которых с землёй, после удаления самой нечистоты."
}
```

#### г) Ситуационная задача (Scenario Based)
Короткая история ставит пользователя в практическую ситуацию по фикху, после чего следует вопрос.
```json
{
  "type": "question",
  "question_type": "scenario_based",
  "scenario_text": "Ахмад совершил омовение водой, в которую добавили много шафрана, так что её цвет и запах полностью изменились от чистой примеси.",
  "question_text": "Каково постановление о действительности омовения Ахмада этой водой в шафиитском мазхабе?",
  "options": [
    "Омовение недействительно, так как вода стала чистой сама по себе, но не очищающей другое",
    "Омовение полностью действительно, так как изменение вызвано чистым и приятным веществом",
    "Омовение действительно и засчитывается с нежелательностью (макрух танзихан)",
    "Вода полностью нечиста, и пользоваться ею запрещено"
  ],
  "correct_answer_index": 0,
  "explanation": "Вода, изменившаяся от чистой примеси, без которой вода может обойтись, чиста сама по себе, но не очищает другое."
}
```

#### д) Сопоставление (Matching)
Пользователь соединяет элементы двух столбцов. Этот тип используется в уроках о молитве, закяте и хадже.
```json
{
  "type": "question",
  "question_type": "matching",
  "question_text": "Сопоставьте каждый ... с его постановлением ...",
  "pairs": [
    { "item": "Левый текст", "match": "Соответствующий правый текст" }
  ],
  "explanation": "..."
}
```
В файлах итоговых тестов этот тип записывается напрямую как `"type": "matching"` (без `question_type`).

### Поля

| Поле | Тип | Где используется | Описание |
|------|-----|------------------|----------|
| `steps` | `Array` | Файл целиком | Чередующиеся шаги урока |
| `type` | `"concept"` или `"question"` | Оба | Тип шага |
| `title` | `String` | concept | Заголовок карточки объяснения |
| `content` | `String` | concept | Правовое объяснение (шафиитское, с упоминанием разногласий при наличии) |
| `example` | `String` | concept | Прикладной пример или реальный случай |
| `image_url` | `String` | concept / question | Адрес иллюстрации на CDN или заполнитель вида `{{CDN_IMAGE_*}}`, если изображение ещё не добавлено |
| `sources` | `Array[Object]` | concept | Источники по фикху `[{"book": "...", "link": "..."}]` |
| `question_type` | `String` | question | Один из типов: `multiple_choice` / `fill_in_the_blanks` / `scrambled_words` / `scenario_based` / `matching` |
| `question_text` | `String` | question | Текст вопроса или задания |
| `scenario_text` | `String` | scenario_based | Текст истории или ситуации |
| `options` | `Array[String]` | multiple_choice / scenario_based | Варианты ответа для пользователя |
| `correct_answer_index` | `Number (0..n)` | multiple_choice / scenario_based | Индекс правильного ответа в `options` |
| `correct_words` | `Array[String]` | fill_in_the_blanks | Правильные слова для пропусков `___` по порядку |
| `distractors` | `Array[String]` | fill_in_the_blanks | Дополнительные неверные слова |
| `correct_order` | `Array[String]` | scrambled_words | Правильный порядок шагов |
| `pairs` | `Array[Object]` | matching | Пары для сопоставления `[{"item": "...", "match": "..."}]` |
| `explanation` | `String` | question | Почему ответ правильный |

## Файлы итоговых тестов (Boss Level)

Итоговый тест охватывает все уроки раздела и читается напрямую как `Array`, без корневого объекта.

```json
[
  {
    "id": "q1",
    "type": "multiple_choice",
    "question_text": "Комплексный прикладной вопрос, связывающий темы раздела",
    "image_url": "{{CDN_IMAGE_BOSS_WATER_CONTAMINATION}}",
    "options": ["Вариант 1", "Вариант 2", "Вариант 3", "Вариант 4"],
    "correct_answer_index": 0,
    "explanation": "Исчерпывающее объяснение, связывающее темы раздела и обосновывающее правовое решение"
  }
]
```

Во всех итоговых тестах поле `image_url` сейчас содержит заполнитель `{{CDN_IMAGE_*}}`, а не адрес изображения.

> **Для разработчика:**
> - Файлы уроков (с 01 по 05): `Object` с ключом `steps`
> - Файлы итоговых тестов: сразу `Array`, без корневого объекта

## Список файлов

### 01: Очищение (тахарат)

| Файл | Тема | Шаги | Типы вопросов | Вид |
|------|------|------|---------------|-----|
| `01_water_and_purity.json` | Виды воды, постановления о нечистотах и истинджа | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + источники | Урок |
| `02_wudu_fard_and_sunnah.json` | Шесть обязательных столпов малого омовения и его сунны | 10 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + источники | Урок |
| `03_nullifiers_of_wudu.json` | Четыре действия, нарушающие малое омовение | 8 | Multiple Choice + Scenario + Fill in Blanks + Scrambled + источники | Урок |
| `04_ghusl_and_major_purification.json` | Причины обязательности большого омовения (гусль), его столпы и сунны | 6 | Scenario + Fill in Blanks + Scrambled + источники | Урок |
| `05_tayammum_and_wiping.json` | Протирание кожаных носков (хуффов) и таяммум | 6 | Scenario + Fill in Blanks + Scrambled + источники | Урок |
| `06_boss_level_taharah.json` | Итоговый тест: очищение | 5 вопросов | Multiple Choice | Boss Level |

### 02: Молитва (намаз), уровень 1

Путь: `fiqh/02_Salah/level_1/`

| Файл | Тема | Шаги | Типы вопросов | Вид |
|------|------|------|---------------|-----|
| `01_prayer_times_and_adhan.json` | Времена пяти молитв, постановления об азане, икамате и возмещении | 11 | Multiple Choice + источники | Урок |
| `02_conditions_of_prayer.json` | Условия действительности молитвы (прикрытие аурата, чистота от нечистот, кибла, наступление времени) | 11 | Multiple Choice + источники | Урок |
| `03_pillars_and_sunnahs.json` | Столпы молитвы и её сунны (стояние, намерение, такбир, аль-Фатиха, руку‘, суджуд, порядок) | 12 | Multiple Choice + Matching + источники | Урок |
| `04_abd_hayat_and_sujood.json` | Сунны аб‘ад (первый ташаххуд, кунут), сунны хайат и постановления о суджуде ас-сахв | 12 | Multiple Choice + Matching + источники | Урок |
| `05_nullifiers_and_disliked_acts.json` | Нарушающие молитву действия, нежелательное в ней, желательные средства смиренности и искупление грехов | 13 | Multiple Choice + Matching + источники | Урок |
| `06_boss_level_salah.json` | Итоговый тест: молитва, уровень 1 | 10 вопросов | Multiple Choice + Matching | Boss Level |

Вопросы на сопоставление (`matching`) на этом уровне: 4 в уроках и 1 в итоговом тесте; остальные — выбор ответа.

### 02: Молитва (намаз), уровень 2

Путь: `fiqh/02_Salah/level_2/`. Охватывает углублённые темы: коллективная молитва, молитва путника, пятничная молитва, особые молитвы, а также земные поклоны забывчивости, чтения Корана и благодарности.

| Файл | Тема | Шаги | Типы вопросов | Вид |
|------|------|------|---------------|-----|
| `01_congregational_prayer_and_imamate.json` | Коллективная молитва и условия действительности следования и имамата | 8 | Multiple Choice + Matching + источники | Урок |
| `02_traveler_prayer.json` | Молитва путника (сокращение, объединение, их условия и объединение из-за дождя) | 8 | Multiple Choice + Matching + источники | Урок |
| `03_friday_prayer.json` | Пятничная молитва (условия, столпы двух хутб, присоединение опоздавшего) | 8 | Multiple Choice + Matching + источники | Урок |
| `04_special_prayers_and_funerals.json` | Праздничные молитвы, молитва затмения, молитва испрашивания дождя и заупокойная молитва | 8 | Multiple Choice + Matching + источники | Урок |
| `05_prostrations_sahw_tilawah_shukr.json` | Постановления о суджуде ас-сахв и его причинах, суджуде тилява и суджуде шукр | 6 | Multiple Choice + Matching + источники | Урок |
| `06_boss_level_salah_l2.json` | Итоговый тест: молитва, уровень 2 | 10 вопросов | Multiple Choice + Matching | Boss Level |

### 03: Закят

Путь: `fiqh/03_Zakah/`. Эти файлы есть только на арабском языке и пока не перечислены в `manifest.json`.

| Файл | Тема | Шаги | Типы вопросов | Вид |
|------|------|------|---------------|-----|
| `01_zakat_conditions_and_eligible_wealth.json` | Условия закята, виды имущества, с которых он выплачивается, и закят со скота | 6 | Multiple Choice + Matching + источники | Урок |
| `02_zakat_trade_goods_minerals_and_co_ownership.json` | Закят с товаров для торговли, клада (рикяз) и ископаемых, правила совместного владения (хульта) | 6 | Multiple Choice + Matching + источники | Урок |
| `03_zakat_nisab_and_rates.json` | Нисаб золота, серебра и денег, посевов и плодов, скота | 6 | Multiple Choice + Matching + источники | Урок |
| `04_zakat_al_fitr.json` | Закят аль-фитр: условия, размер и время выплаты | 6 | Multiple Choice + Matching + источники | Урок |
| `05_zakat_recipients_and_etiquettes.json` | Восемь категорий получателей, условия распределения и правила выплаты | 6 | Multiple Choice + Matching + источники | Урок |
| `06_boss_level_zakat.json` | Итоговый тест: закят | 10 вопросов | Multiple Choice + Matching | Boss Level |

### 04: Пост (саум), уровень 1

Путь: `fiqh/04_Sawm/level_1/`. Охватывает основы, условия, столпы и нарушающие действия поста в шафиитском мазхабе.

| Файл | Тема | Шаги | Типы вопросов | Вид |
|------|------|------|---------------|-----|
| `01_fasting_definition_and_conditions.json` | Определение поста, его постановление, условия обязательности и действительности, пост ребёнка | 8 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `02_moon_sighting_and_laylat_al_qadr.json` | Установление месяца Рамадан, свидетельство одного человека, день сомнения и Ночь предопределения | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `03_fasting_intention_and_abstinence.json` | Столпы поста (намерение и его совершение ночью, добровольный пост и воздержание) | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `04_fasting_sunnahs_and_etiquette.json` | Сунны поста (сухур, поспешность с ифтаром, сдерживание языка, щедрость) | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `05_fasting_invalidators_and_disliked_acts.json` | Нарушающие пост действия (открытые проходы, рвота, половой акт) и нежелательное в посте | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `06_boss_level_sawm.json` | Итоговый тест: пост, уровень 1 | 10 вопросов | Multiple Choice + Scenario | Boss Level |

### 04: Пост (саум), уровень 2

Путь: `fiqh/04_Sawm/level_2/`. Охватывает углублённые вопросы: уважительные причины, великая каффара (искупление), добровольный и запретный пост, и‘тикаф (уединение в мечети) и обеты (назр).

| Файл | Тема | Шаги | Типы вопросов | Вид |
|------|------|------|---------------|-----|
| `01_fasting_excuses_and_redemption.json` | Уважительные причины для разговения, возмещение и фидья (болезнь, путешествие, беременная и кормящая, дряхлость) | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `02_fasting_expiation_and_holding_time.json` | Великая каффара (причины, очерёдность видов) и воздержание из уважения к времени | 6 | Multiple Choice + Scrambled + Scenario + источники | Урок |
| `03_fasting_voluntary_and_prohibited_days.json` | Добровольный пост, запретные и нежелательные дни, пост во второй половине ша‘бана | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `04_fasting_i'tikaf_sunnah_and_invalidators.json` | Постановления об и‘тикафе, его столпы, нарушающие действия, прощаемые выходы, желательное и нежелательное | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `05_fasting_vows_and_continuity_rules.json` | Постановления о безусловном и обусловленном обете, прерывании непрерывности по причине и без неё, условии поста | 6 | Multiple Choice + Fill in Blanks + Scenario + источники | Урок |
| `06_boss_level_sawm_l2.json` | Итоговый тест: пост, уровень 2 | 10 вопросов | Multiple Choice, с источниками | Boss Level |
| `fasting_enrichment_misconceptions.json` | Дополнительный справочник: ошибочные представления и желательные действия в посте | 19 карточек | 3 категории (не нарушают пост, нарушают или нежелательны, важнейшие сунны) | Справочник |

У справочника другая структура: объект с полями `enrichment_id`, `enrichment_title` и `categories`; у каждой категории есть `category_id`, `category_title` и `cards`.

### 05: Хадж и умра

Путь: `fiqh/05_Hajj/`. Эти файлы есть только на арабском языке и пока не перечислены в `manifest.json`.

| Файл | Тема | Шаги | Типы вопросов | Вид |
|------|------|------|---------------|-----|
| `01_hajj_conditions_and_pillars.json` | Условия хаджа и умры и их столпы | 6 | Multiple Choice + Matching + источники | Урок |
| `02_hajj_miqats_and_duties.json` | Временные и пространственные микаты, обязательные действия хаджа, бросание камней и ночёвка в Мине | 6 | Multiple Choice + Matching + источники | Урок |
| `03_hajj_prohibitions_and_penalties.json` | Запреты ихрама и фидья за их нарушение | 6 | Multiple Choice + Matching + источники | Урок |
| `04_hajj_fidyah_and_missed_or_blocked.json` | Обязательные жертвоприношения в обрядах, постановления о пропуске хаджа и о препятствии к нему | 6 | Multiple Choice + Matching + источники | Урок |
| `05_hajj_udhiyah_aqiqah_and_visitation.json` | Жертвоприношение (удхия), акыка и посещение Медины и Мечети Пророка | 6 | Multiple Choice + Matching + источники | Урок |
| `06_boss_level_hajj.json` | Итоговый тест: хадж и умра | 10 вопросов | Multiple Choice + Matching | Boss Level |

## Как читать данные в коде (Dart)

### Чтение урока с его типами вопросов:
```dart
// lib/services/fiqh_service.dart
import 'dart:convert';
import 'package:flutter/services.dart';

final jsonStr = await rootBundle.loadString('data/fiqh/01_Taharah/01_water_and_purity.json');
final lesson = jsonDecode(jsonStr);
final steps = lesson['steps'] as List;

for (var step in steps) {
  final type = step['type'];
  
  if (type == 'concept') {
    // Отображение карточки объяснения с источниками
    final title     = step['title'] as String;
    final content   = step['content'] as String;
    final example   = step['example'] as String?;
    final imageUrl  = step['image_url'] as String?;
    final sources   = (step['sources'] as List?)?.map((s) => {
      'book': s['book'],
      'link': s['link'],
    }).toList();
  } else if (type == 'question') {
    // Отображение интерактивного вопроса в зависимости от его типа
    final qType        = step['question_type'] as String;
    final qText        = step['question_text'] as String;
    final explanation  = step['explanation'] as String;
    final imageUrl     = step['image_url'] as String?;

    switch (qType) {
      case 'multiple_choice':
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // Построение интерфейса множественного выбора
        break;

      case 'fill_in_the_blanks':
        final correctWords = List<String>.from(step['correct_words']);
        final distractors  = List<String>.from(step['distractors'] ?? []);
        // Построение интерфейса перетаскивания слов в пропуски
        break;

      case 'scrambled_words':
        final correctOrder = List<String>.from(step['correct_order']);
        // Построение интерфейса упорядочивания
        break;

      case 'scenario_based':
        final scenarioText = step['scenario_text'] as String;
        final options      = List<String>.from(step['options']);
        final correctIndex = step['correct_answer_index'] as int;
        // Построение интерфейса ситуационной задачи с вопросом на вывод
        break;
    }
  }
}
```

### Чтение итогового теста:
```dart
final jsonStr = await rootBundle.loadString('data/fiqh/01_Taharah/06_boss_level_taharah.json');
final questions = jsonDecode(jsonStr) as List; // Прямой массив Array

for (var q in questions) {
  final id          = q['id'];
  final questionText = q['question_text'];
  final imageUrl    = q['image_url'];
  final options     = q['options'] as List;
  final correctIndex = q['correct_answer_index'];
  final explanation  = q['explanation'];
}
```

## Статистика

| Показатель | Значение |
|------------|----------|
| Разделов в `manifest.json` | 5 (очищение, молитва в двух уровнях, пост в двух уровнях) |
| Файлов в `manifest.json` | 31 (6 очищение + 6 молитва У1 + 6 молитва У2 + 6 пост У1 + 7 пост У2) |
| Шагов уроков в этих файлах | 199 шагов + 19 дополнительных карточек |
| Вопросов итоговых тестов в этих файлах | 45 (5 очищение + 10 молитва У1 + 10 молитва У2 + 10 пост У1 + 10 пост У2) |
| Дополнительные файлы только на арабском | 12 (6 закят + 6 хадж), в них 60 шагов уроков и 20 вопросов итоговых тестов |
| Типов вопросов | 5 (Multiple Choice, Fill in Blanks, Scrambled, Scenario, Matching) |
| Мазхаб | шафиитский |

## Источники

Карточки объяснения ссылаются на труды шафиитов. Чаще всего встречаются «Матн Аби Шуджа‘» («Гаят аль-ихтисар»), «Кифаят аль-ахьяр», «Минхадж ат-талибин» ан-Навави и «Фатх аль-Кариб аль-Муджиб». У каждого источника в `sources` есть ссылка на библиотеку аш-Шамиля.

## Замечания

1. **Религиозные данные:** все постановления даны по шафиитскому мазхабу. Любое изменение должен проверить специалист по фикху. Разногласия мазхабов, где они упомянуты, отмечены в поле `content`.
2. **Две формы файлов:** уроки (с 01 по 05) — `{ "steps": [...] }`, итоговые тесты — сразу `[...]`.
3. **Порядок накопительный:** каждый раздел опирается на предыдущий, очищение — основа молитвы. Не меняйте порядок.

## Связанные файлы

- [Карта курса по таджвиду](../tajweed/STRUCTURE_MAP.ru.md)
