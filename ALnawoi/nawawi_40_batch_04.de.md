# Die Vierzig Hadithe von an-Nawawi — Teil 04

## Umfang
Die Hadithe 31–40 der Sammlung der Vierzig Hadithe von an-Nawawi.

## Felder
Die Datei behält das JSON-Schema aus Teil 1 bei: `hadithId`, `number`, `title`, `matn`, `primarySahabi`, `takhrij`, `authenticity`, `isnadChain`, `coreFiqhTopics`, `briefMeaning`, `pedagogicalPoints`. Jeder Eintrag in `isnadChain` umfasst `step`, `narratorId`, `name`, `role`, `generation`, `grade`, `deathYearHijri`, `city`.

## Hinweise für Entwickler
- Die Datei ist ein JSON-Array in UTF-8; verlassen Sie sich nicht auf die Reihenfolge der Schlüssel und verwenden Sie `hadithId` als feste Kennung.
- Die Reihenfolge der Überlieferungskette verläuft vom Lehrer des Verfassers bis zum Gefährten gemäß dem in `takhrij` genannten Weg.
- `deathYearHijri: null` bedeutet, dass das Todesjahr hier nicht gesichert belegt ist und nicht in Null umgewandelt werden sollte.
- Das Urteil über den Hadith bezieht sich auf die angegebene Quellenangabe (Tachridsch); manche Hadithe besitzen mehrere Überlieferungswege, Wortlaute und Bewertungen.
- Der Text ist nach dem bekannten Wortlaut der Sammlung an-Nawawis vokalisiert, bedarf jedoch vor einer Veröffentlichung einer wissenschaftlichen Prüfung, insbesondere an Stellen mit abweichenden Überlieferungsvarianten.
- In den übersetzten Fassungen (`nawawi_40_batch_04.en.json`, `.de.json`, `.ru.json`) bleibt der arabische Text in `matn`, und das Feld `matn_translation` enthält die von HadeethEnc.com übernommene Übersetzung des Hadith. Siehe [README.de.md](./README.de.md).
