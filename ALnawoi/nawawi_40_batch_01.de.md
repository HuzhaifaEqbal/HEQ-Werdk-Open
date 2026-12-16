# Die Vierzig Hadithe von an-Nawawi — Teil 01

Diese Seite beschreibt den Aufbau der Datei [`nawawi_40_batch_01.json`](./nawawi_40_batch_01.json) und wie man sie liest. Die Datei enthält die Hadithe 1–10 der Vierzig Hadithe von an-Nawawi.

## Dateistruktur

- Die Datei liegt im Format JSON (UTF-8) vor und besteht aus einem Array (`Array`) von zehn Hadith-Objekten.
- Jeder Hadith ist ein eigenständiges Objekt; es gibt kein umschließendes Wrapper-Objekt um das Array.
- Die Feldnamen sind fest wie in der folgenden Tabelle angegeben; verlassen Sie sich nicht auf ihre Reihenfolge in der Datei.
- Dateinamen und Überlieferer-Kennungen sind in lateinischer Schrift gehalten, um Kodierungsprobleme zwischen verschiedenen Systemen zu vermeiden, während der wissenschaftliche Inhalt auf Arabisch vorliegt.
- In den übersetzten Fassungen (`nawawi_40_batch_01.en.json`, `.de.json`, `.ru.json`) sind die Textfelder übersetzt, der arabische Text bleibt in `matn`, und das Feld `matn_translation` enthält die von HadeethEnc.com übernommene Übersetzung des Hadith. Siehe [README.de.md](./README.de.md).

## Felder eines Hadith

| Feld | Typ | Beschreibung |
|---|---|---|
| `hadithId` | `string` | Feste Kennung des Hadith im Format `nawawi_40_01` bis `nawawi_40_10`. |
| `number` | `integer` | Nummer des Hadith in den Vierzig Hadithen von an-Nawawi, in diesem Teil von 1 bis 10. |
| `title` | `string` | Kurzer Titel des Hadith. |
| `matn` | `string` | Text des Hadith auf Arabisch mit Vokalisierung. Der Wortlaut authentischer Überlieferungen kann variieren; der hier enthaltene Text ist der für dieses Paket gewählte Wortlaut. |
| `primarySahabi` | `string` | Der Gefährte, auf den der Hadith im gewählten Überlieferungsweg zurückgeht, einschließlich der Segensformel. |
| `takhrij` | `string` | Quellenangabe (Tachridsch): Name der Quelle und Hadith-Nummer, gegebenenfalls mit Hinweis darauf, welche Quelle für die detaillierte Überlieferungskette herangezogen wurde. Dies ist ein beschreibender Text und kein maschinell auswertbares Unterobjekt. |
| `authenticity` | `string` | Gesamturteil über den Hadith gemäß der Datei; nicht zu verwechseln mit der Bewertung eines einzelnen Überlieferers in `grade`. |
| `isnadChain` | `array<object>` | Die Überlieferer des gewählten Überlieferungswegs, geordnet vom Lehrer des Verfassers bis zum Gefährten. |
| `coreFiqhTopics` | `array<string>` | Zentrale rechtliche (Fiqh-) oder glaubensbezogene (Aqida-) Themen im Zusammenhang mit dem Hadith. |
| `briefMeaning` | `string` | Kurze Erläuterung der Bedeutung des Hadith. |
| `pedagogicalPoints` | `array<string>` | Knappe lehrreiche und erzieherische Nutzen. |

## Felder eines Überlieferers innerhalb von `isnadChain`

| Feld | Typ | Beschreibung |
|---|---|---|
| `step` | `integer` | Position des Überlieferers in der Kette. Beginnt bei dem Überlieferer, von dem der Verfasser unmittelbar überliefert hat, und endet beim Gefährten. |
| `narratorId` | `string` | Kennung des Überlieferers zur Verwendung als Knoten in einem Graphen und zur Verknüpfung über mehrere Hadithe hinweg. Dieselbe Kennung wird wiederverwendet, wenn derselbe Überlieferer in mehreren Überlieferungsketten vorkommt. |
| `name` | `string` | Standardisierter oder bekanntester Name des Überlieferers. |
| `role` | `string` | Rolle des Überlieferers; die in diesem Teil verwendeten Werte sind `Überlieferer` (`راوٍ`) oder `Gefährte` (`صحابي`). |
| `generation` | `string` | Generation bzw. Schicht (Tabaqa). Verwendete Werte: `Gefährten` (`الصحابة`), `Ältere Nachfolger` (`كبار التابعين`), `Mittlere Nachfolger` (`أوساط التابعين`), `Jüngere Nachfolger` (`صغار التابعين`), `Nachfolger der Nachfolger` (`أتباع التابعين`). |
| `grade` | `string` | Kurze Aussage zur Zuverlässigkeitsbewertung (al-Dscharh wa-t-Ta'dil). Beschreibender Text und kein einheitlicher Standardwert, der ohne eigenes Zuordnungswörterbuch automatisch sortiert werden könnte. |
| `deathYearHijri` | `integer \| null` | Todesjahr nach der Hidschra. `null` bedeutet, dass das Jahr in diesem Paket nicht hinreichend gesichert belegt ist, und nicht, dass der Überlieferer unbekannt wäre. |
| `city` | `string` | Land oder Stadt, die in den Biografiewerken mit dem Aufenthalt oder der Überlieferungstätigkeit des Überlieferers verbunden wird. Der Wohnort kann sich im Laufe seines Lebens geändert haben. |

## Lesen der Überlieferungskette als Graph

Jeder Eintrag in `isnadChain` stellt einen Überlieferer-Knoten dar. Verbinden Sie benachbarte Knoten gemäß `step` innerhalb desselben Hadith; so verbindet sich beispielsweise der Knoten mit `step: 1` mit dem Knoten `step: 2`, und der Pfad setzt sich bis zum Gefährten im letzten Eintrag fort. Verwenden Sie `narratorId` als Knotenschlüssel und `hadithId` zur Kennzeichnung des zugehörigen Überlieferungspfads.

Die dargestellte Überlieferungskette ist **ein einzelner ausgewählter Weg** aus der im Tachridsch genannten Quelle und keine vollständige Aufzählung aller Überlieferungswege des Hadith oder aller Überlieferer anderer Varianten. Das Feld `takhrij` kann sowohl al-Buchari als auch Muslim nennen, während `isnadChain` nur den Weg eines der beiden im Einzelnen aufführt; der Text weist darauf hin, sofern diese Angabe vorliegt. Fügen Sie den Verfasser selbst nicht als Knoten in die Kette ein: Der erste Überlieferer hier ist sein unmittelbar genannter Lehrer in diesem Weg.

## Paketumfang und Quellen

Dieses Paket enthält die Kennungen `nawawi_40_01` bis `nawawi_40_10`. Die Nummern im Feld `takhrij` sind die Hadith-Nummern in den jeweiligen Sammlungen und keine buchübergreifend einheitlichen Nummern. Das Paket stützt sich auf authentische Überlieferungen aus *Sahih al-Buchari* und *Sahih Muslim* gemäß der bei jedem Hadith angegebenen Quellenangabe.

An-Nawawi hat die Überlieferungsketten aus dem Text der Vierzig Hadithe gestrichen, um das Auswendiglernen zu erleichtern; daher stammen die hier im Einzelnen aufgeführten Überlieferungsketten aus den Wegen der Tachridsch-Quellen und nicht aus dem Text der Vierzig Hadithe selbst. Ebenso sind Abweichungen im Wortlaut des Matn zwischen verschiedenen Wegen zu erwarten; vermischen Sie daher keine Wortlaute aus unterschiedlichen Überlieferungen in einem einzigen Text ohne entsprechende Dokumentation.

## JavaScript-Verwendungsbeispiel

```js
import { readFile } from "node:fs/promises";

const hadiths = JSON.parse(
  await readFile("nawawi_40_batch_01.json", "utf8")
);

for (const hadith of hadiths) {
  const chain = [...hadith.isnadChain].sort((a, b) => a.step - b.step);
  console.log(hadith.hadithId, chain.map((narrator) => narrator.narratorId));
}
```

## Hinweise zur Erweiterung

- Behalten Sie Feldnamen und Datentypen beim Hinzufügen neuer Pakete bei.
- Leiten Sie aus `null` kein Todesjahr ab und wandeln Sie textuelle Bewertungen nicht ohne definierte Umrechnungsmethodik in numerische Skalen um.
- Wenn ein weiterer Überlieferungsweg für denselben Hadith hinzugefügt wird, dokumentieren Sie ihn als eigenständigen Pfad in einer späteren Versionsstruktur oder in einer separaten Datei; vermischen Sie seine Überlieferer nicht ohne Unterscheidung im selben Array mit dem bestehenden Weg.
- Wenn eine als schwach eingestufte Überlieferung hinzugefügt wird, geben Sie den Ausdruck `schwache Überlieferung` (`رواية ضعيفة`) ausdrücklich in den Urteils- oder Quellenangaben an und belassen Sie es nicht bei der Bewertung eines einzelnen Überlieferers.
