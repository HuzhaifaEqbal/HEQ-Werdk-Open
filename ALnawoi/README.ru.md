> Этот материал переведён с помощью ИИ и частично проверен. Если вы нашли ошибку, напишите нам напрямую, чтобы мы её исправили: support@heqwerdk.com
>
> هذا المحتوى مترجم بمساعدة الذكاء الاصطناعي ومراجَع جزئياً. إذا وجدت أي خطأ، تواصل معنا مباشرة لنصحّحه: support@heqwerdk.com

# Сорок хадисов ан-Навави

В этой папке собраны хадисы сборника **«Сорок хадисов»** имама Яхьи ибн Шарафа ан-Навави (да помилует его Аллах) в виде файлов JSON.
Для каждого хадиса приведены полностью огласованный арабский текст (матн), тахридж (указание источника), оценка достоверности, цепочка передатчиков (`isnadChain`) от шейха составителя источника до сподвижника, темы фикха, краткое пояснение и воспитательные пользы.

- **Репозиторий:** [https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open](https://github.com/HuzhaifaEqbal/HEQ-Werdk-Open)
- **Прямая ссылка (Raw):** `https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/`
- **jsDelivr CDN:** `https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/`
- **Формат:** JSON, UTF-8
- **Количество хадисов:** 40

## Количество хадисов

Эта версия содержит **40 хадисов** (с 1 по 40) — в одном общем файле и в 4 частях по 10 хадисов. Известный текст сборника насчитывает 42 хадиса. Хадисы 41 и 42 проходят хадисоведческую проверку и будут добавлены в репозиторий после её завершения.

## Файлы

| Файл | Содержимое |
|---|---|
| `nawawi_40_complete.json` | Хадисы 1–40 в одном файле |
| `nawawi_40_batch_01.json` | Хадисы 1–10 |
| `nawawi_40_batch_02.json` | Хадисы 11–20 |
| `nawawi_40_batch_03.json` | Хадисы 21–30 |
| `nawawi_40_batch_04.json` | Хадисы 31–40 |
| `manifest.json` | Список файлов с диапазоном каждого |
| `*.en.json`, `*.de.json`, `*.ru.json` | Английская, немецкая и русская версии этих файлов |
| `nawawi_40_batch_0N.md`, `nawawi_40_developer_guide.md` | Описание полей и правила импорта |

## Ссылки для загрузки

### Полный файл

- jsDelivr CDN:
  ```http
  https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json
  ```
- Raw GitHub:
  ```http
  https://raw.githubusercontent.com/HuzhaifaEqbal/HEQ-Werdk-Open/main/ALnawoi/nawawi_40_complete.json
  ```

### Части (по 10 хадисов)

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_01.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_02.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_03.json
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_batch_04.json
```

### Манифест

```http
https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/manifest.json
```

## Формат данных

Каждый файл — массив JSON из объектов хадисов. Ниже приведён первый хадис в том виде, в каком он записан в `nawawi_40_complete.ru.json`. Из шести передатчиков цепочки показаны только первый и последний:

```json
[
  {
    "hadithId": "nawawi_40_01",
    "number": 1,
    "title": "Дела оцениваются лишь по намерениям",
    "matn": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.",
    "matn_translation": "Повелитель правоверных Абу Хафс ‘Умар ибн аль-Хаттаб, да будет доволен им Аллах, передал: «Я слышал, как Посланник Аллаха, да благословит его Аллах и приветствует, сказал: “Поистине, все дела [оцениваются] только по намерениям, и, поистине, каждому человеку [достанется] лишь то, что он намеревался [обрести]. Тот, чье переселение было к Аллаху и Его Посланнику, переселится к Аллаху и Его Посланнику, а тот, чье переселение было ради обретения мирских благ или ради женитьбы на женщине, переселится [лишь] к тому, к чему он переселялся”» (HadeethEnc.com — https://hadeethenc.com/ru/browse/hadith/66511)",
    "primarySahabi": "Умар ибн аль-Хаттаб (да будет доволен им Аллах)",
    "takhrij": "Привели аль-Бухари (1) и Муслим (1907); подробная цепочка передатчиков здесь приведена по версии аль-Бухари.",
    "authenticity": "Сахих, согласован аль-Бухари и Муслимом",
    "isnadChain": [
      {
        "step": 1,
        "narratorId": "narr_001",
        "name": "Абдуллах ибн аз-Зубайр аль-Хумайди",
        "role": "Передатчик",
        "generation": "Последователи табиинов (атба' ат-табиин)",
        "grade": "Надёжный, хафиз (сика хафиз)",
        "deathYearHijri": 219,
        "city": "Мекка"
      },
      {
        "step": 6,
        "narratorId": "narr_006",
        "name": "Умар ибн аль-Хаттаб ибн Нуфайль аль-Кураши",
        "role": "Сподвижник (сахаби)",
        "generation": "Сподвижники (сахабы)",
        "grade": "Благородный сподвижник — повелитель правоверных",
        "deathYearHijri": 23,
        "city": "Медина"
      }
    ],
    "coreFiqhTopics": [
      "Намерение и искренность",
      "Хиджра к Аллаху и Его Посланнику",
      "Деяния сердец"
    ],
    "briefMeaning": "Хадис разъясняет, что действительность деяния и награда за него зависят от намерения и цели человека.",
    "pedagogicalPoints": [
      "Намерение — основа принятия деяния",
      "Тот, кто преследовал в своём деле мирскую цель, получит лишь то, к чему стремился"
    ]
  }
]
```

Арабские файлы (`nawawi_40_complete.json` и части) содержат те же поля, но без `matn_translation`. Каждое поле описано в [`nawawi_40_batch_01.ru.md`](./nawawi_40_batch_01.ru.md) и [`nawawi_40_developer_guide.ru.md`](./nawawi_40_developer_guide.ru.md).

## Переведённые файлы и переводы хадисов

В переведённых файлах (`.en.json`, `.de.json`, `.ru.json`) арабский текст в `matn` сохраняется без изменений, и добавляется поле `matn_translation`. Перевод хадиса в этом поле приведён дословно с сайта HadeethEnc.com; после каждого перевода указаны источник и ссылка на него. Тексты хадисов никогда не переводятся машинным способом. Если на HadeethEnc нет текста хадиса на данном языке, в поле стоит метка `[[hadith-translation:nawawi_40_NN]]`; сейчас это относится к хадисам 3, 6, 7, 14, 16, 26 и 32.

## Примеры кода

### Flutter / Dart

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class NawawiHadithService {
  static const String baseUrl = 
      'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi';

  static Future<List<dynamic>> fetchAllHadiths() async {
    final response = await http.get(Uri.parse('$baseUrl/nawawi_40_complete.json'));
    if (response.statusCode == 200) {
      return jsonDecode(utf8.decode(response.bodyBytes));
    }
    throw Exception('Failed to load Nawawi 40 dataset');
  }
}
```

### JavaScript / TypeScript

```typescript
const NAWAWI_URL = 'https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json';

async function getFortyHadiths() {
  const response = await fetch(NAWAWI_URL);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
}

// Example usage:
getFortyHadiths().then(hadiths => {
  console.log('Total hadiths loaded:', hadiths.length);
  console.log('Hadith 1 Title:', hadiths[0].title);
});
```

### Python

```python
import requests

url = "https://cdn.jsdelivr.net/gh/HuzhaifaEqbal/HEQ-Werdk-Open@main/ALnawoi/nawawi_40_complete.json"
resp = requests.get(url)
resp.raise_for_status()
resp.encoding = 'utf-8'
hadiths = resp.json()

print(f"Successfully loaded {len(hadiths)} hadiths.")
```

## Лицензия

Данный контент распространяется по лицензии CC BY-NC 4.0, за исключением элементов, указанных в файле LICENSE (шрифт, материалы третьих сторон, визуальная айдентика, составные изображения). Подробности приведены в файлах LICENSE и ATTRIBUTION.md.
