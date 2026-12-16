# Die Vierzig Hadithe von an-Nawawi — Entwicklerdaten

## Dateien
- `nawawi_40_complete.json`: Gesamtdatei für die Hadithe 1–40.
- `nawawi_40_batch_01.json` bis `nawawi_40_batch_04.json`: Vier eigenständige Arrays mit jeweils zehn Hadithen.
- Die zugehörigen `.md`-Dateien der Teile erläutern Umfang und Felder.
- Zu jeder dieser Dateien gibt es eine englische, deutsche und russische Fassung (`.en.json`, `.de.json`, `.ru.json`).

## Datensatz-Schema
Jedes JSON-Element enthält exakt die folgenden Schlüssel: `hadithId`, `number`, `title`, `matn`, `primarySahabi`, `takhrij`, `authenticity`, `isnadChain`, `coreFiqhTopics`, `briefMeaning`, `pedagogicalPoints`. In den übersetzten Dateien kommt nach `matn` der Schlüssel `matn_translation` hinzu.

Die Einträge in `isnadChain` sind vom Lehrer des Verfassers aufsteigend bis zum Gefährten geordnet. Jeder Überlieferer enthält: `step`, `narratorId`, `name`, `role`, `generation`, `grade`, `deathYearHijri`, `city`. Die Kennungen `narratorId` verknüpfen die Überlieferer-Knoten beim Aufbau eines Graphen; verlassen Sie sich nicht allein auf den arabischen Namen.

## Importregeln
- Die Kodierung ist UTF-8, und die Dateien sind gültige JSON-Arrays.
- `hadithId` ist fest im Format `nawawi_40_NN`; `number` ist eine Ganzzahl.
- `deathYearHijri: null` bedeutet, dass das Todesjahr in dieser Version nicht gesichert belegt ist.
- `matn` ist ein vokalisierter arabischer Text; der Wortlaut der Überlieferung kann zwischen verschiedenen Quellen abweichen. Halten Sie `takhrij` stets mit dem gewählten Matn und Isnad verknüpft.
- Das Feld `authenticity` ist nicht als allgemeiner Konsens (Idschma) zu verstehen; einige Hadithe wurden von an-Nawawi als gut (Hasan) eingestuft, und bestimmte einzelne Überlieferungswege sind Mursal oder hinsichtlich ihrer Verbundenheit umstritten.
- Die Texte und biografischen Überliefererdaten stellen eine wissenschaftliche Arbeitsgrundlage dar und bedürfen vor einer endgültigen Veröffentlichung der Prüfung durch einen Hadith-Spezialisten, insbesondere bei Überlieferungsketten, deren Quellenvarianten voneinander abweichen oder bei denen das Feld `takhrij` auf Unterschiede hinweist.
- Hadith Nr. 14 enthält richterliche Bestimmungen; daraus darf keine Befugnis für Einzelpersonen zur Vollstreckung von Strafen abgeleitet werden.

## Quellen der Texte und des Tachridsch
- [Sammlung der Vierzig Hadithe von an-Nawawi — Sunnah.com](https://sunnah.com/nawawi40)
- [Sunan Ibn Madscha 3976, Hadith «من حسن إسلام المرء»](https://hadithprophet.com/hadith-45294.html) (Hadith 12)
- Hadith-Übersetzungen in `matn_translation`: wörtlich übernommen von [HadeethEnc.com](https://hadeethenc.com), mit dem Link zu jedem Hadith nach seiner Übersetzung. Hadith-Texte werden nie maschinell übersetzt; wo HadeethEnc keine Übersetzung hat, bleibt die Markierung `[[hadith-translation:nawawi_40_NN]]` stehen.
- Die im Tachridsch genannten Buchtitel und Hadith-Nummern folgen den angegebenen digitalen Ausgaben; Seitenzahlen variieren zwischen Druckausgaben und wurden daher nicht verwendet.
