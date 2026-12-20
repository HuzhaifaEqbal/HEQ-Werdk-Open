# Quran Oasis structure map

This file lists the memorization nodes of `quran_oasis/`: for each surah the node ID, file name, thematic section, ayah range and number of activities, followed by totals per surah and per juz. The whole set has 1,137 nodes and 13,133 activities in 30 ajzaa and 114 surahs; `manifest.json` gives the counts per juz.

Notes:
- The sections are not in Mushaf order. Juz 30 comes first, then Juz 29 down to Juz 25, then Juz 1 to 5, then surah by surah from Surat al-Ma'idah to Surat Fussilat. The table at the end lists all 30 ajzaa in order.
- Node-by-node tables exist for Juz 26 to 30 only. For the other ajzaa the map gives totals per surah; the node files themselves are the reference.
- Every node file has four versions in the same folder: `node_SSS_NN.json` (Arabic), `.en.json`, `.de.json` and `.ru.json`. Only the node texts (title, surah theme, tutor notes) are translated; Quran words stay in Arabic.
- Juz 30 also holds the recitation challenge file `node_078_09_voice.json` (1 activity). It is not counted in the Juz 30 surah tables (107 nodes, 1,541 activities) but is counted in the juz total (108 nodes, 1,542 activities).

## Folder layout

```
quran_oasis/
├── manifest.json            # counts per juz (also .en, .de, .ru)
└── juz_01/ ... juz_30/
    ├── node_078_01.json     # one node: Arabic
    ├── node_078_01.en.json  # English
    ├── node_078_01.de.json  # German
    └── node_078_01.ru.json  # Russian
```

---

## Node Table for Complete Surah 78: An-Naba — 40 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_078_01` | `node_078_01.json` | Surat an-Naba' - Section 1 (The Great News) | 1 - 5 | 7 activities (4 blanks + 3 next-ayah) | Verified |
| `hifz_078_02` | `node_078_02.json` | Surat an-Naba' - Section 2 (Signs of Power and Favor) | 6 - 11 | 10 activities (6 blanks + 4 next-ayah) | Verified |
| `hifz_078_03` | `node_078_03.json` | Surat an-Naba' - Section 3 (Wonders of the Sky, Water, and Gardens) | 12 - 16 | 10 activities (6 blanks + 4 next-ayah) | Verified |
| `hifz_078_04` | `node_078_04.json` | Surat an-Naba' - Section 4 (Terrors of the Day of Decision and the Blowing of the Trumpet) | 17 - 20 | 9 activities (6 blanks + 3 next-ayah) | Verified |
| `hifz_078_05` | `node_078_05.json` | Surat an-Naba' - Section 5 (The Fate of the Transgressors in Hell) | 21 - 26 | 14 activities (9 blanks + 5 next-ayah) | Verified |
| `hifz_078_06` | `node_078_06.json` | Surat an-Naba' - Section 6 (The Causes of Punishment and the Divine Record) | 27 - 30 | 10 activities (7 blanks + 3 next-ayah) | Verified |
| `hifz_078_07` | `node_078_07.json` | Surat an-Naba' - Section 7 (The Bliss of the Righteous in Paradise) | 31 - 36 | 15 activities (10 blanks + 5 next-ayah) | Verified |
| `hifz_078_08` | `node_078_08.json` | Surat an-Naba' - Section 8 (The Awe-Inspiring Standing and the Disbeliever's Regret) | 37 - 40 | 13 activities (10 blanks + 3 next-ayah) | Verified |

---

## Node Table for Complete Surah 79: An-Nazi'at — 46 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_079_01` | `node_079_01.json` | Surat an-Nazi'at - Section 1 (The Oath by the Noble Angels) | 1 - 5 | 12 activities (8 blanks + 4 next-ayah) | Verified |
| `hifz_079_02` | `node_079_02.json` | Surat an-Nazi'at - Section 2 (The First and Second Blasts and Trembling Hearts) | 6 - 9 | 11 activities (8 blanks + 3 next-ayah) | Verified |
| `hifz_079_03` | `node_079_03.json` | Surat an-Nazi'at - Section 3 (Denial of Resurrection and the Single Shout) | 10 - 14 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_079_04` | `node_079_04.json` | Surat an-Nazi'at - Section 4 (The Call to Musa in the Sacred Valley of Tuwa) | 15 - 19 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_079_05` | `node_079_05.json` | Surat an-Nazi'at - Section 5 (Pharaoh's Tyranny and the Exemplary Punishment of the Hereafter and This Life) | 20 - 26 | 20 activities (14 blanks + 6 next-ayah) | Verified |
| `hifz_079_06` | `node_079_06.json` | Surat an-Nazi'at - Section 6 (The Majesty of Creating the Heaven and Spreading the Earth) | 27 - 33 | 18 activities (12 blanks + 6 next-ayah) | Verified |
| `hifz_079_07` | `node_079_07.json` | Surat an-Nazi'at - Section 7 (The Greatest Overwhelming Calamity and the Ends of the Transgressor and the Righteous) | 34 - 41 | 22 activities (15 blanks + 7 next-ayah) | Verified |
| `hifz_079_08` | `node_079_08.json` | Surat an-Nazi'at - Section 8 (Questioning About the Hour and the Brevity of Worldly Life) | 42 - 46 | 13 activities (9 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 80: 'Abasa — 42 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_080_01` | `node_080_01.json` | Surat 'Abasa - Section 1 (Allah's Gentle Admonition to His Messenger Regarding the Blind Man) | 1 - 10 | 21 activities (12 blanks + 9 next-ayah) | Verified |
| `hifz_080_02` | `node_080_02.json` | Surat 'Abasa - Section 2 (The Status of the Quran and the Sanctity of the Scrolls and Angels) | 11 - 16 | 14 activities (9 blanks + 5 next-ayah) | Verified |
| `hifz_080_03` | `node_080_03.json` | Surat 'Abasa - Section 3 (The Stages of Human Creation and Man's Ingratitude) | 17 - 23 | 20 activities (14 blanks + 6 next-ayah) | Verified |
| `hifz_080_04` | `node_080_04.json` | Surat 'Abasa - Section 4 (Allah's Blessings in Human Food and the Growth of the Earth) | 24 - 32 | 26 activities (18 blanks + 8 next-ayah) | Verified |
| `hifz_080_05` | `node_080_05.json` | Surat 'Abasa - Section 5 (The Terrors of the Deafening Blast and Man Fleeing from His Family) | 33 - 37 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_080_06` | `node_080_06.json` | Surat 'Abasa - Section 6 (Faces of Joy and Faces of Misery) | 38 - 42 | 13 activities (9 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 81: At-Takwir — 29 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_081_01` | `node_081_01.json` | Surat at-Takwir - Section 1 (The Cosmic Upheaval and Scenes of the Resurrection) | 1 - 6 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_081_02` | `node_081_02.json` | Surat at-Takwir - Section 2 (Questioning the Buried Infant Girl, Unfolding the Scrolls, and Recompense) | 7 - 14 | 23 activities (16 blanks + 7 next-ayah) | Verified |
| `hifz_081_03` | `node_081_03.json` | Surat at-Takwir - Section 3 (The Oath by the Stars and the Qualities of Trustworthy Jibril) | 15 - 21 | 20 activities (14 blanks + 6 next-ayah) | Verified |
| `hifz_081_04` | `node_081_04.json` | Surat at-Takwir - Section 4 (The Vindication of the Prophet ﷺ and the Will of the Lord of the Worlds) | 22 - 29 | 23 activities (16 blanks + 7 next-ayah) | Verified |

---

## Node Table for Complete Surah 82: Al-Infitar — 19 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_082_01` | `node_082_01.json` | Surat al-Infitar - Section 1 (The Splitting of the Sky and the Overturning of the Graves) | 1 - 5 | 14 activities (10 blanks + 4 next-ayah) | Verified |
| `hifz_082_02` | `node_082_02.json` | Surat al-Infitar - Section 2 (Reproaching Man and the Blessing of Balanced Creation) | 6 - 9 | 12 activities (9 blanks + 3 next-ayah) | Verified |
| `hifz_082_03` | `node_082_03.json` | Surat al-Infitar - Section 3 (The Noble Recording Angels and the Recompense of the Righteous and the Wicked) | 10 - 14 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_082_04` | `node_082_04.json` | Surat al-Infitar - Section 4 (The Greatness of the Day of Judgment and Command Belonging to Allah Alone) | 15 - 19 | 15 activities (11 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 83: Al-Mutaffifin — 36 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_083_01` | `node_083_01.json` | Surat al-Mutaffifin - Section 1 (Warning to Those Who Give Less in Measure and Standing Before the Lord of the Worlds) | 1 - 6 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_083_02` | `node_083_02.json` | Surat al-Mutaffifin - Section 2 (The Record of the Wicked in Sijjin and the Fate of the Deniers) | 7 - 12 | 14 activities (9 blanks + 5 next-ayah) | Verified |
| `hifz_083_03` | `node_083_03.json` | Surat al-Mutaffifin - Section 3 (The Rust Upon Hearts and the Veiling of the Disbelievers from Their Lord) | 13 - 17 | 14 activities (10 blanks + 4 next-ayah) | Verified |
| `hifz_083_04` | `node_083_04.json` | Surat al-Mutaffifin - Section 4 (The Record of the Righteous in 'Illiyyin and the Witness of Those Brought Near) | 18 - 22 | 12 activities (8 blanks + 4 next-ayah) | Verified |
| `hifz_083_05` | `node_083_05.json` | Surat al-Mutaffifin - Section 5 (The Bliss of the Righteous, the Sealed Nectar, and Competing in Good Deeds) | 23 - 28 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_083_06` | `node_083_06.json` | Surat al-Mutaffifin - Section 6 (The Criminals' Mockery of the Believers in Worldly Life) | 29 - 33 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_083_07` | `node_083_07.json` | Surat al-Mutaffifin - Section 7 (The Honor of the Believers on the Day of Resurrection and the Just Recompense of the Disbelievers) | 34 - 36 | 10 activities (8 blanks + 2 next-ayah) | Verified |

---

## Node Table for Complete Surah 84: Al-Inshiqaq — 25 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_084_01` | `node_084_01.json` | Surat al-Inshiqaq - Section 1 (The Splitting of the Sky, the Stretching of the Earth, and Man's Toil) | 1 - 6 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_084_02` | `node_084_02.json` | Surat al-Inshiqaq - Section 2 (The Companions of the Right and the Easy Reckoning) | 7 - 10 | 12 activities (9 blanks + 3 next-ayah) | Verified |
| `hifz_084_03` | `node_084_03.json` | Surat al-Inshiqaq - Section 3 (The Fate of the Disbeliever and His False Assumption About Resurrection) | 11 - 15 | 14 activities (10 blanks + 4 next-ayah) | Verified |
| `hifz_084_04` | `node_084_04.json` | Surat al-Inshiqaq - Section 4 (The Cosmic Oath and the Stages of Man) | 16 - 20 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_084_05` | `node_084_05.json` | Surat al-Inshiqaq - Section 5 (Prostration of Recitation, Warning to the Deniers, and the Unending Reward) | 21 - 25 | 16 activities (12 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 85: Al-Buruj — 22 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_085_01` | `node_085_01.json` | Surat al-Buruj - Section 1 (The Oath by the Constellations and the Curse Upon the Companions of the Trench) | 1 - 5 | 14 activities (10 blanks + 4 next-ayah) | Verified |
| `hifz_085_02` | `node_085_02.json` | Surat al-Buruj - Section 2 (The Crime of the Trench and the Believers' Steadfastness in Monotheism) | 6 - 9 | 14 activities (11 blanks + 3 next-ayah) | Verified |
| `hifz_085_03` | `node_085_03.json` | Surat al-Buruj - Section 3 (Warning to the Persecutors and Glad Tidings of the Great Triumph for the Believers) | 10 - 11 | 9 activities (8 blanks + 1 next-ayah) | Verified |
| `hifz_085_04` | `node_085_04.json` | Surat al-Buruj - Section 4 (The Severity of Allah's Grip and the Vastness of His Forgiveness and Perfection) | 12 - 16 | 14 activities (10 blanks + 4 next-ayah) | Verified |
| `hifz_085_05` | `node_085_05.json` | Surat al-Buruj - Section 5 (The Lesson of the Tyrants and the Preservation of the Quran in the Preserved Tablet) | 17 - 22 | 16 activities (11 blanks + 5 next-ayah) | Verified |

---

## Node Table for Complete Surah 86: At-Tariq — 17 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_086_01` | `node_086_01.json` | Surat at-Tariq - Section 1 (The Oath by the Piercing Star and the Guardianship Over Every Soul) | 1 - 4 | 11 activities (8 blanks + 3 next-ayah) | Verified |
| `hifz_086_02` | `node_086_02.json` | Surat at-Tariq - Section 2 (The Stages of Human Creation and the Day Secrets Are Tested) | 5 - 10 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_086_03` | `node_086_03.json` | Surat at-Tariq - Section 3 (The Oath by the Sky and Earth and the Rank of the Decisive Word) | 11 - 14 | 10 activities (7 blanks + 3 next-ayah) | Verified |
| `hifz_086_04` | `node_086_04.json` | Surat at-Tariq - Section 4 (The Plotting of the Disbelievers and Granting Them Respite for a While) | 15 - 17 | 10 activities (8 blanks + 2 next-ayah) | Verified |

---

## Node Table for Complete Surah 87: Al-A'la — 19 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_087_01` | `node_087_01.json` | Surat al-A'la - Section 1 (Glorifying the Most High Lord and the Signs of His Power in Creation) | 1 - 5 | 14 activities (10 blanks + 4 next-ayah) | Verified |
| `hifz_087_02` | `node_087_02.json` | Surat al-A'la - Section 2 (Glad Tidings of Preserving the Revelation and Easing the Path to Ease) | 6 - 9 | 13 activities (10 blanks + 3 next-ayah) | Verified |
| `hifz_087_03` | `node_087_03.json` | Surat al-A'la - Section 3 (The Reverence of the Righteous, the Wretchedness of Those Who Turn Away, and the Fate of the Great Fire) | 10 - 13 | 11 activities (8 blanks + 3 next-ayah) | Verified |
| `hifz_087_04` | `node_087_04.json` | Surat al-A'la - Section 4 (The Success of Purification, Preferring the Hereafter, and the Scrolls of Ibrahim and Musa) | 14 - 19 | 17 activities (12 blanks + 5 next-ayah) | Verified |

---

## Node Table for Complete Surah 88: Al-Ghashiyah — 26 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_088_01` | `node_088_01.json` | Surat al-Ghashiyah - Section 1 (The Terrors of Resurrection and the Fate of the Disbelievers in the Fire) | 1 - 7 | 21 activities (15 blanks + 6 next-ayah) | Verified |
| `hifz_088_02` | `node_088_02.json` | Surat al-Ghashiyah - Section 2 (The Bliss of the People of Paradise and Descriptions of Its Palaces and Furnishings) | 8 - 16 | 25 activities (17 blanks + 8 next-ayah) | Verified |
| `hifz_088_03` | `node_088_03.json` | Surat al-Ghashiyah - Section 3 (Signs of the Creator's Power in the Camels and the Universe) | 17 - 20 | 12 activities (9 blanks + 3 next-ayah) | Verified |
| `hifz_088_04` | `node_088_04.json` | Surat al-Ghashiyah - Section 4 (The Mission of the Messenger and the Inevitability of Return and Reckoning Before Allah) | 21 - 26 | 17 activities (12 blanks + 5 next-ayah) | Verified |

---

## Node Table for Complete Surah 89: Al-Fajr — 30 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_089_01` | `node_089_01.json` | Surat al-Fajr - Section 1 (The Oath by the Dawn, the Ten Nights, and the Even and the Odd) | 1 - 5 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_089_02` | `node_089_02.json` | Surat al-Fajr - Section 2 (The Downfall of 'Ad, Thamud, and Pharaoh, and Your Lord Is Ever Watchful) | 6 - 14 | 25 activities (17 blanks + 8 next-ayah) | Verified |
| `hifz_089_03` | `node_089_03.json` | Surat al-Fajr - Section 3 (The Measure of Trial, Devouring Inheritance, and Love of Wealth) | 15 - 20 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_089_04` | `node_089_04.json` | Surat al-Fajr - Section 4 (The Crushing of the Earth, the Coming of the Angels, and Remorse on the Day of Resurrection) | 21 - 24 | 15 activities (12 blanks + 3 next-ayah) | Verified |
| `hifz_089_05` | `node_089_05.json` | Surat al-Fajr - Section 5 (The Severity of the Disbelievers' Punishment and Glad Tidings for the Reassured Soul) | 25 - 30 | 17 activities (12 blanks + 5 next-ayah) | Verified |

---

## Node Table for Complete Surah 90: Al-Balad — 20 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_090_01` | `node_090_01.json` | Surat al-Balad - Section 1 (The Oath by Makkah and Man's Struggle and Self-Delusion) | 1 - 7 | 19 activities (13 blanks + 6 next-ayah) | Verified |
| `hifz_090_02` | `node_090_02.json` | Surat al-Balad - Section 2 (Allah's Blessings, Undertaking the Steep Path, and Freeing Captives) | 8 - 16 | 25 activities (17 blanks + 8 next-ayah) | Verified |
| `hifz_090_03` | `node_090_03.json` | Surat al-Balad - Section 3 (Qualities of the Believers and the Companions of the Right and the Left) | 17 - 20 | 12 activities (9 blanks + 3 next-ayah) | Verified |

---

## Node Table for Complete Surah 91: Ash-Shams — 15 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_091_01` | `node_091_01.json` | Surat ash-Shams - Section 1 (The Great Cosmic Oath by the Signs of Day, Night, Heaven, and Earth) | 1 - 6 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_091_02` | `node_091_02.json` | Surat ash-Shams - Section 2 (Creating and Inspiring the Soul, the Success of Purification, and the Ruin of Corruption) | 7 - 10 | 12 activities (9 blanks + 3 next-ayah) | Verified |
| `hifz_091_03` | `node_091_03.json` | Surat ash-Shams - Section 3 (The Story of Thamud, Hamstringing the She-Camel, and Their Utter Destruction) | 11 - 15 | 17 activities (13 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 92: Al-Layl — 21 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_092_01` | `node_092_01.json` | Surat al-Layl - Section 1 (The Oath by the Night and Day, Divergent Efforts, and the Path of Ease) | 1 - 7 | 20 activities (14 blanks + 6 next-ayah) | Verified |
| `hifz_092_02` | `node_092_02.json` | Surat al-Layl - Section 2 (The Path of Hardship, Stinginess, and the Consequence of Falling Into Ruin) | 8 - 13 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_092_03` | `node_092_03.json` | Surat al-Layl - Section 3 (Warning of the Blazing Fire and the Fate of the Most Wretched) | 14 - 16 | 8 activities (6 blanks + 2 next-ayah) | Verified |
| `hifz_092_04` | `node_092_04.json` | Surat al-Layl - Section 4 (Qualities of the Most Righteous and Giving Wealth Seeking Allah's Countenance and Pleasure) | 17 - 21 | 14 activities (10 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 93: Ad-Duha — 11 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_093_01` | `node_093_01.json` | Surat ad-Duha - Section 1 (The Oath by the Morning Brightness and Night, Allah's Care for His Prophet, and Glad Tidings of Bounty) | 1 - 5 | 13 activities (9 blanks + 4 next-ayah) | Verified |
| `hifz_093_02` | `node_093_02.json` | Surat ad-Duha - Section 2 (Reminding the Prophet of His Lord's Favors and Guiding Toward Mercy and Gratitude) | 6 - 11 | 17 activities (12 blanks + 5 next-ayah) | Verified |

---

## Node Table for Complete Surah 94: Ash-Sharh — 8 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_094_01` | `node_094_01.json` | Surat ash-Sharh - Section 1 (Expanding the Chest, Lifting the Burden, and Exalting Renown) | 1 - 4 | 11 activities (8 blanks + 3 next-ayah) | Verified |
| `hifz_094_02` | `node_094_02.json` | Surat ash-Sharh - Section 2 (Ease Accompanying Hardship, Devotion to Worship, and Turning Eagerly to Allah) | 5 - 8 | 11 activities (8 blanks + 3 next-ayah) | Verified |

---

## Node Table for Complete Surah 95: At-Tin — 8 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_095_01` | `node_095_01.json` | Surat at-Tin - Section 1 (The Oath by the Sacred Places and Creating Man in the Best of Stature) | 1 - 5 | 16 activities (12 blanks + 4 next-ayah) | Verified |
| `hifz_095_02` | `node_095_02.json` | Surat at-Tin - Section 2 (The Exception of the Believers, the Recompense of Judgment, and the Most Just of Judges) | 6 - 8 | 9 activities (7 blanks + 2 next-ayah) | Verified |

---

## Node Table for Complete Surah 96: Al-Alaq — 19 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_096_01` | `node_096_01.json` | Surat al-'Alaq - Section 1 (The First Revelation of the Quran: Reading and Knowledge from the Outset) | 1 - 5 | 14 activities (10 blanks + 4 next-ayah) | Verified |
| `hifz_096_02` | `node_096_02.json` | Surat al-'Alaq - Section 2 (Man's Transgression in Self-Sufficiency and the Inevitable Return to Allah) | 6 - 8 | 8 activities (6 blanks + 2 next-ayah) | Verified |
| `hifz_096_03` | `node_096_03.json` | Surat al-'Alaq - Section 3 (The Gravity of Forbidding a Worshipper from Prayer and Allah's Sight of Servants' Deeds) | 9 - 14 | 17 activities (12 blanks + 5 next-ayah) | Verified |
| `hifz_096_04` | `node_096_04.json` | Surat al-'Alaq - Section 4 (Seizing by the Forelock, Summoning the Angels of Hell, and the Prostration of Nearness) | 15 - 19 | 16 activities (12 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 97: Al-Qadr — 5 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_097_01` | `node_097_01.json` | Complete Surat al-Qadr (The Revelation of the Noble Quran, the Virtue of Laylat al-Qadr, and the Descent of the Angels) | 1 - 5 | 17 activities (13 blanks + 4 next-ayah) | Verified |

---

## Node Table for Complete Surah 98: Al-Bayyinah — 8 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `hifz_098_01` | `node_098_01.json` | Surat al-Bayyinah - Section 1 (The Coming of Clear Proof Through the Messenger and the Quran, and Sincere Devotion to Allah) | 1 - 5 | 17 activities (13 blanks + 4 next-ayah) | Verified |
| `hifz_098_02` | `node_098_02.json` | Surat al-Bayyinah - Section 2 (The Recompense of the Worst of Creation, the End of the Best of Creation, and Allah's Pleasure) | 6 - 8 | 13 activities (11 blanks + 2 next-ayah) | Verified |

---

## Node Table for Complete Surah 99: Az-Zalzalah — 8 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_099_01` | `node_099_01.json` | Surat az-Zalzalah - Section 1 (The Great Quaking of the Earth, Casting Out Its Burdens, and Its Testimony) | 1 - 5 | 14 activities | Verified |
| `node_099_02` | `node_099_02.json` | Surat az-Zalzalah - Section 2 (People Proceeding in Separate Groups and an Atom's Weight of Good and Evil) | 6 - 8 | 11 activities | Verified |

---

## Node Table for Complete Surah 100: Al-Adiyat — 11 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_100_01` | `node_100_01.json` | Surat al-'Adiyat - Section 1 (The Oath by the Charging Battle Steeds, Their Speed, and the Clouds of Dust They Raise) | 1 - 5 | 14 activities | Verified |
| `node_100_02` | `node_100_02.json` | Surat al-'Adiyat - Section 2 (Man's Ingratitude, His Love of Wealth, and the Scattering of What Is in the Graves) | 6 - 11 | 16 activities | Verified |

---

## Node Table for Complete Surah 101: Al-Qari'ah — 11 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_101_01` | `node_101_01.json` | Surat al-Qari'ah: The Terror of the Day of Resurrection | 1 - 5 | 11 activities | Verified |
| `node_101_02` | `node_101_02.json` | Surat al-Qari'ah: The Scales and Recompense | 6 - 11 | 13 activities | Verified |

---

## Node Table for Complete Surah 102: At-Takathur — 8 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_102_01` | `node_102_01.json` | Surat at-Takathur: Distraction by Worldly Rivalry and Being Questioned About Blessings | 1 - 8 | 17 activities | Verified |

---

## Node Table for Complete Surah 103: Al-Asr — 3 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_103_01` | `node_103_01.json` | Surat al-'Asr: The Oath by Time and the Conditions for Salvation from Loss | 1 - 3 | 8 activities | Verified |

---

## Node Table for Complete Surah 104: Al-Humazah — 9 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_104_01` | `node_104_01.json` | Surat al-Humazah: Warning to the Backbiter and the Hoarder of Wealth | 1 - 5 | 12 activities | Verified |
| `node_104_02` | `node_104_02.json` | Surat al-Humazah: Description of the Enclosing Crusher Fire | 6 - 9 | 9 activities | Verified |

---

## Node Table for Complete Surah 105: Al-Fil — 5 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_105_01` | `node_105_01.json` | Surat al-Fil: The Destruction of the Companions of the Elephant and the Protection of the Ka'bah | 1 - 5 | 13 activities | Verified |

---

## Node Table for Complete Surah 106: Quraysh — 4 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_106_01` | `node_106_01.json` | Surat Quraysh: The Blessings of Security and Sustenance and the Duty to Worship the Lord of the Sacred House | 1 - 4 | 13 activities | Verified |

---

## Node Table for Complete Surah 107: Al-Ma'un — 7 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_107_01` | `node_107_01.json` | Surat al-Ma'un: Traits of Those Who Deny Recompense and the State of Those Heedless of Prayer | 1 - 7 | 17 activities | Verified |

---

## Node Table for Complete Surah 108: Al-Kawthar — 3 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_108_01` | `node_108_01.json` | Surat al-Kawthar: Allah's Abundant Gift to the Prophet ﷺ and the Rebuttal of His Enemies | 1 - 3 | 8 activities | Verified |

---

## Node Table for Complete Surah 109: Al-Kafirun — 6 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_109_01` | `node_109_01.json` | Surat al-Kafirun: Clear and Complete Disavowal of Polytheism and Its People | 1 - 6 | 13 activities | Verified |

---

## Node Table for Complete Surah 110: An-Nasr — 3 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_110_01` | `node_110_01.json` | Surat an-Nasr: The Conquest of Makkah and People Entering Allah's Religion in Multitudes | 1 - 3 | 9 activities | Verified |

---

## Node Table for Complete Surah 111: Al-Masad — 5 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_111_01` | `node_111_01.json` | Surat al-Masad: The Ruin and Loss of Abu Lahab and the Punishment of His Wife, the Carrier of Firewood | 1 - 5 | 14 activities | Verified |

---

## Node Table for Complete Surah 112: Al-Ikhlas — 4 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_112_01` | `node_112_01.json` | Surat al-Ikhlas: The Attributes of the Most Merciful and the Oneness of Essence and Attributes | 1 - 4 | 9 activities | Verified |

---

## Node Table for Complete Surah 113: Al-Falaq — 5 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_113_01` | `node_113_01.json` | Surat al-Falaq: Seeking Refuge in the Lord of Daybreak from the Evils of Creation, Darkness, Magic, and Envy | 1 - 5 | 12 activities | Verified |

---

## Node Table for Complete Surah 114: An-Nas — 6 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_114_01` | `node_114_01.json` | Surat an-Nas: Seeking Refuge in the Lord and Sovereign of Mankind from the Retreating Whisperer | 1 - 6 | 13 activities | Verified |

---

## Juz 'Amma statistics (Juz 30: Surahs 78 to 114)

| Surah | Ayahs | Nodes | Interactive Activities | Completion |
| :--- | :---: | :---: | :---: | :---: |
| **Surat An-Naba' (78)** | 40 | 8 | 88 activities | Complete |
| **Surat An-Nazi'at (79)** | 46 | 8 | 122 activities | Complete |
| **Surat 'Abasa (80)** | 42 | 6 | 107 activities | Complete |
| **Surat At-Takwir (81)** | 29 | 4 | 83 activities | Complete |
| **Surat Al-Infitar (82)** | 19 | 4 | 54 activities | Complete |
| **Surat Al-Mutaffifin (83)** | 36 | 7 | 97 activities | Complete |
| **Surat Al-Inshiqaq (84)** | 25 | 5 | 72 activities | Complete |
| **Surat Al-Buruj (85)** | 22 | 5 | 67 activities | Complete |
| **Surat At-Tariq (86)** | 17 | 4 | 48 activities | Complete |
| **Surat Al-A'la (87)** | 19 | 4 | 55 activities | Complete |
| **Surat Al-Ghashiyah (88)** | 26 | 4 | 75 activities | Complete |
| **Surat Al-Fajr (89)** | 30 | 5 | 87 activities | Complete |
| **Surat Al-Balad (90)** | 20 | 3 | 56 activities | Complete |
| **Surat Ash-Shams (91)** | 15 | 3 | 46 activities | Complete |
| **Surat Al-Layl (92)** | 21 | 4 | 59 activities | Complete |
| **Surat Ad-Duha (93)** | 11 | 2 | 30 activities | Complete |
| **Surat Ash-Sharh (94)** | 8 | 2 | 22 activities | Complete |
| **Surat At-Tin (95)** | 8 | 2 | 25 activities | Complete |
| **Surat Al-'Alaq (96)** | 19 | 4 | 55 activities | Complete |
| **Surat Al-Qadr (97)** | 5 | 1 | 17 activities | Complete |
| **Surat Al-Bayyinah (98)** | 8 | 2 | 30 activities | Complete |
| **Surat Az-Zalzalah (99)** | 8 | 2 | 25 activities | Complete |
| **Surat Al-'Adiyat (100)** | 11 | 2 | 30 activities | Complete |
| **Surat Al-Qari'ah (101)** | 11 | 2 | 24 activities | Complete |
| **Surat At-Takathur (102)** | 8 | 1 | 17 activities | Complete |
| **Surat Al-'Asr (103)** | 3 | 1 | 8 activities | Complete |
| **Surat Al-Humazah (104)** | 9 | 2 | 21 activities | Complete |
| **Surat Al-Fil (105)** | 5 | 1 | 13 activities | Complete |
| **Surat Quraysh (106)** | 4 | 1 | 13 activities | Complete |
| **Surat Al-Ma'un (107)** | 7 | 1 | 17 activities | Complete |
| **Surat Al-Kawthar (108)** | 3 | 1 | 8 activities | Complete |
| **Surat Al-Kafirun (109)** | 6 | 1 | 13 activities | Complete |
| **Surat An-Nasr (110)** | 3 | 1 | 9 activities | Complete |
| **Surat Al-Masad (111)** | 5 | 1 | 14 activities | Complete |
| **Surat Al-Ikhlas (112)** | 4 | 1 | 9 activities | Complete |
| **Surat Al-Falaq (113)** | 5 | 1 | 12 activities | Complete |
| **Surat An-Nas (114)** | 6 | 1 | 13 activities | Complete |
| **Grand Total for Juz 'Amma** | **564 ayahs** | **107 nodes** | **1,541 activities** | **37 surahs** |

---

## Data format rules
- Surah and ayah numbers are stored numerically (`surahId`, `ayahStart`, `ayahEnd`).
- Missing word positions are specified numerically (`missingWordPosition`) without altering the sacred Quranic text.
- Distractor ayahs use ayah numbers only (`wrongOptionsAyahNumbers`) so Uthmanic script is fetched officially via API.
- Smart, well-formed distractors (`options`) drawn from Quranic vocabulary without scrambling or reordering letters.
- Thematic guidance for the interactive tutor is ready (`tutorContext`).

---

# Juz 29 (Juz Tabarak)

Dedicated directory: `quran_oasis/juz_29/`

## Node Table for Complete Surah 67: Al-Mulk — 30 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_067_01` | `node_067_01.json` | Surat al-Mulk: Blessedness of the Creator, Creation of Death and Life, and Perfection of the Heavens | 1 - 5 | 18 activities | Verified |
| `node_067_02` | `node_067_02.json` | Surat al-Mulk: Fate of the Disbelievers and Their Confession in Hell | 6 - 10 | 16 activities | Verified |
| `node_067_03` | `node_067_03.json` | Surat al-Mulk: Reward of Those Who Fear Allah Unseen, Knowledge of Secrets, and Allah's Subservient Earth | 11 - 15 | 16 activities | Verified |
| `node_067_04` | `node_067_04.json` | Surat al-Mulk: Warning of Punishment from the Sky and Birds Outspreading Their Wings by the Most Merciful's Command | 16 - 20 | 14 activities | Verified |
| `node_067_05` | `node_067_05.json` | Surat al-Mulk: The Sole Provider, Parable of the Blind and the Hearing, and the Disbelievers' Question Hastening the Promise | 21 - 25 | 16 activities | Verified |
| `node_067_06` | `node_067_06.json` | Surat al-Mulk: Allah's Exclusive Knowledge of the Hour, Distress on Disbelievers' Faces, and the Reality of Flowing Spring Water | 26 - 30 | 14 activities | Verified |

---

## Node Table for Complete Surah 68: Al-Qalam — 52 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_068_01` | `node_068_01.json` | Surat al-Qalam: Oath by the Pen and Affirmation of the Prophet's ﷺ Exalted Character | 1 - 6 | 13 activities | Verified |
| `node_068_02` | `node_068_02.json` | Surat al-Qalam: Prohibition of Compromising with Deniers and Traits of the Contemptible Swearer | 7 - 11 | 13 activities | Verified |
| `node_068_03` | `node_068_03.json` | Surat al-Qalam: Vices of the Cruel Pretender and Branding Upon the Snout | 12 - 16 | 13 activities | Verified |
| `node_068_04` | `node_068_04.json` | Surat al-Qalam: Story of the Owners of the Garden and Their Oath to Deprive the Poor | 17 - 22 | 16 activities | Verified |
| `node_068_05` | `node_068_05.json` | Surat al-Qalam: Depriving the Needy and the Garden Owners' Shock and Remorse | 23 - 28 | 13 activities | Verified |
| `node_068_06` | `node_068_06.json` | Surat al-Qalam: Mutual Blame of the Garden Owners, Confession of Wrongdoing, and the Lesson of Punishment | 29 - 33 | 11 activities | Verified |
| `node_068_07` | `node_068_07.json` | Surat al-Qalam: Bliss of the Righteous and Refuting Any Equality Between the Muslim and the Criminal | 34 - 38 | 12 activities | Verified |
| `node_068_08` | `node_068_08.json` | Surat al-Qalam: Refuting the Polytheists' Claimed Covenants and the Terror of the Day the Shin Is Bared | 39 - 43 | 13 activities | Verified |
| `node_068_09` | `node_068_09.json` | Surat al-Qalam: Gradual Entrapment of Deniers, Allah's Firm Plan, and Refuting the Claim of Financial Burden | 44 - 47 | 13 activities | Verified |
| `node_068_10` | `node_068_10.json` | Surat al-Qalam: The Command to Be Patient, the Lesson of the Companion of the Whale, the Glances of the Schemers, and a Reminder to the Worlds | 48 - 52 | 17 activities | Verified |

---

## Node Table for Complete Surah 69: Al-Haqqah — 52 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_069_01` | `node_069_01.json` | Surat al-Haqqah: The Terror of the Day of Resurrection and the Downfall of Thamud and 'Ad | 1 - 6 | 13 activities | Verified |
| `node_069_02` | `node_069_02.json` | Surat al-Haqqah: The Fallen of 'Ad, the Destruction of Pharaoh, and the Deliverance of Nuh's Ark | 7 - 12 | 14 activities | Verified |
| `node_069_03` | `node_069_03.json` | Surat al-Haqqah: The Blowing of the Trumpet, the Crushing of the Mountains, and the Presentation of Creation | 13 - 18 | 13 activities | Verified |
| `node_069_04` | `node_069_04.json` | Surat al-Haqqah: The Believer's Joy at Receiving His Record and the Bliss of the Lofty Paradise | 19 - 24 | 14 activities | Verified |
| `node_069_05` | `node_069_05.json` | Surat al-Haqqah: The Regret of the Companions of the Left and the Loss of Authority and Wealth | 25 - 29 | 11 activities | Verified |
| `node_069_06` | `node_069_06.json` | Surat al-Haqqah: The Command to Seize the Disbeliever and the Chain of Seventy Cubits | 30 - 33 | 12 activities | Verified |
| `node_069_07` | `node_069_07.json` | Surat al-Haqqah: The Recompense for Hard-Heartedness and the Food of Ghislin in the Fire | 34 - 37 | 8 activities | Verified |
| `node_069_08` | `node_069_08.json` | Surat al-Haqqah: Allah's Oath by What Is Seen and Unseen on the Truth of the Revelation | 38 - 43 | 15 activities | Verified |
| `node_069_09` | `node_069_09.json` | Surat al-Haqqah: The Impossibility of Fabricating Against Allah and the Severing of the Aorta | 44 - 47 | 10 activities | Verified |
| `node_069_10` | `node_069_10.json` | Surat al-Haqqah: A Reminder for the Righteous, Absolute Certainty, and Glorifying the Name of the Most Great Lord | 48 - 52 | 13 activities | Verified |

---

## Node Table for Complete Surah 70: Al-Ma'arij — 44 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_070_01` | `node_070_01.json` | Surat al-Ma'arij: The Inevitable Punishment and Gracious Patience | 1 - 5 | 12 activities | Verified |
| `node_070_02` | `node_070_02.json` | Surat al-Ma'arij: The Nearness of the Resurrection, the Sky Like Molten Brass, and the Mountains Like Carded Wool | 6 - 10 | 10 activities | Verified |
| `node_070_03` | `node_070_03.json` | Surat al-Ma'arij: The Sinner's Wish to Ransom Himself with His Children, Family, and All on Earth | 11 - 14 | 11 activities | Verified |
| `node_070_04` | `node_070_04.json` | Surat al-Ma'arij: The Raging Flame That Strips Away the Scalp and Calls to the Hoarders | 15 - 18 | 11 activities | Verified |
| `node_070_05` | `node_070_05.json` | Surat al-Ma'arij: The Nature of Human Creation and Steadfastness in Prayer | 19 - 23 | 9 activities | Verified |
| `node_070_06` | `node_070_06.json` | Surat al-Ma'arij: The Right of the Needy and the Deprived and Fear of Allah's Punishment | 24 - 28 | 12 activities | Verified |
| `node_070_07` | `node_070_07.json` | Surat al-Ma'arij: The Chastity of the Believers, Guarding Modesty, and the Bounds of the Lawful | 29 - 31 | 7 activities | Verified |
| `node_070_08` | `node_070_08.json` | Surat al-Ma'arij: Upholding Trusts and Testimonies and the Honor of the Gardens of Bliss | 32 - 35 | 11 activities | Verified |
| `node_070_09` | `node_070_09.json` | Surat al-Ma'arij: The Mockery of the Disbelievers and Their False Hope of Entering Paradise | 36 - 39 | 10 activities | Verified |
| `node_070_10` | `node_070_10.json` | Surat al-Ma'arij: The Lord of the Easts and the Wests and the Day of Racing Forth from the Graves | 40 - 44 | 16 activities | Verified |

---

## Node Table for Complete Surah 71: Nuh — 28 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_071_01` | `node_071_01.json` | Surat Nuh: The Mission of Nuh and His Call to His People Toward Monotheism and Forgiveness | 1 - 4 | 13 activities | Verified |
| `node_071_02` | `node_071_02.json` | Surat Nuh: Nuh's Appeal and His Patience in Calling His People Night and Day | 5 - 9 | 14 activities | Verified |
| `node_071_03` | `node_071_03.json` | Surat Nuh: The Blessings of Seeking Forgiveness and the Stages of Human Creation | 10 - 14 | 11 activities | Verified |
| `node_071_04` | `node_071_04.json` | Surat Nuh: The Signs of the Seven Heavens, the Sun, the Moon, and the Growth of the Earth | 15 - 20 | 14 activities | Verified |
| `node_071_05` | `node_071_05.json` | Surat Nuh: The Plotting of the Leaders and Clinging to the Idols of Polytheism and Misguidance | 21 - 24 | 10 activities | Verified |
| `node_071_06` | `node_071_06.json` | Surat Nuh: The Drowning of the Disbelievers and Nuh's Comprehensive Supplication for the Believers | 25 - 28 | 11 activities | Verified |

---

## Node Table for Complete Surah 72: Al-Jinn — 28 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_072_01` | `node_072_01.json` | Surat al-Jinn: The Faith of the Jinn in the Quran and Exalting Allah Above Having a Consort or Child | 1 - 5 | 13 activities | Verified |
| `node_072_02` | `node_072_02.json` | Surat al-Jinn: Humans Seeking Refuge with the Jinn and the Guarding of the Heaven with Shooting Stars | 6 - 9 | 11 activities | Verified |
| `node_072_03` | `node_072_03.json` | Surat al-Jinn: The Etiquette of the Jinn in Attributing Good to Allah and the Believer's Security from Loss and Oppression | 10 - 13 | 11 activities | Verified |
| `node_072_04` | `node_072_04.json` | Surat al-Jinn: The Submitters and the Deviators and the Blessing of Steadfastness on the Right Path | 14 - 17 | 10 activities | Verified |
| `node_072_05` | `node_072_05.json` | Surat al-Jinn: Dedicating the Mosques Exclusively to Allah and the Prophet's Lack of Power Over Harm or Benefit | 18 - 21 | 10 activities | Verified |
| `node_072_06` | `node_072_06.json` | Surat al-Jinn: The Duty of Conveying the Message, the Consequence of Disobedience, and Knowledge of the Promised Hour | 22 - 25 | 11 activities | Verified |
| `node_072_07` | `node_072_07.json` | Surat al-Jinn: Allah's Exclusive Knowledge of the Unseen, the Guarding of the Messengers, and the Comprehensive Count | 26 - 28 | 10 activities | Verified |

---

## Node Table for Complete Surah 73: Al-Muzzammil — 20 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_073_01` | `node_073_01.json` | Surat al-Muzzammil: The Command to Stand in Night Prayer, Measured Recitation of the Quran, and the Weighty Word | 1 - 5 | 14 activities | Verified |
| `node_073_02` | `node_073_02.json` | Surat al-Muzzammil: The Virtue of Rising at Night, Wholehearted Devotion to Allah, and Reliance Upon Him | 6 - 9 | 12 activities | Verified |
| `node_073_03` | `node_073_03.json` | Surat al-Muzzammil: Gracious Patience and the Terrors of the Disbelievers' Punishment on the Day the Earth Quakes | 10 - 14 | 15 activities | Verified |
| `node_073_04` | `node_073_04.json` | Surat al-Muzzammil: Warning the Disbelievers of Makkah with Pharaoh's Fate and the Day Children Turn Gray-Haired | 15 - 19 | 13 activities | Verified |
| `node_073_05` | `node_073_05.json` | Surat al-Muzzammil: Easing the Night Prayer, Establishing Salah, Giving Zakah, and Seeking Forgiveness | 20 | 16 activities | Verified |

---

## Node Table for Complete Surah 74: Al-Muddathir — 56 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_074_01` | `node_074_01.json` | Surat al-Muddaththir: The Call to the Cloaked One and the Charge to Warn, Purify, and Be Patient | 1 - 7 | 17 activities | Verified |
| `node_074_02` | `node_074_02.json` | Surat al-Muddaththir: The Sounding of the Horn and the Difficult Day for the Disbelievers | 8 - 10 | 7 activities | Verified |
| `node_074_03` | `node_074_03.json` | Surat al-Muddaththir: Al-Walid ibn al-Mughirah's Ingratitude for Blessings and His Threat of an Arduous Ascent | 11 - 17 | 15 activities | Verified |
| `node_074_04` | `node_074_04.json` | Surat al-Muddaththir: The Disbeliever's Deliberation, Plotting, and Slander Against the Quran | 18 - 25 | 17 activities | Verified |
| `node_074_05` | `node_074_05.json` | Surat al-Muddaththir: Description of the Fire of Saqar and Its Nineteen Keepers | 26 - 30 | 13 activities | Verified |
| `node_074_06` | `node_074_06.json` | Surat al-Muddaththir: The Wisdom Behind the Number of Saqar's Angels and the Hosts of the Lord Known Only to Him | 31 | 10 activities | Verified |
| `node_074_07` | `node_074_07.json` | Surat al-Muddaththir: The Oath by the Moon, the Retreating Night, and the Brightening Dawn on the Magnitude of Saqar | 32 - 37 | 12 activities | Verified |
| `node_074_08` | `node_074_08.json` | Surat al-Muddaththir: The Dialogue Between the People of Paradise and the Criminals in Saqar | 38 - 47 | 20 activities | Verified |
| `node_074_09` | `node_074_09.json` | Surat al-Muddaththir: The Futility of Intercessors' Intercession and the Parable of the Frightened Wild Donkeys | 48 - 53 | 15 activities | Verified |
| `node_074_10` | `node_074_10.json` | Surat al-Muddaththir: The Quran as a Reminder, the Will of Allah, and the One Worthy of Reverence and Forgiveness | 54 - 56 | 7 activities | Verified |

---

## Node Table for Complete Surah 75: Al-Qiyamah — 40 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_075_01` | `node_075_01.json` | Surat al-Qiyamah: The Oath by the Day of Resurrection and the Self-Reproaching Soul, and the Power to Restore the Fingertips | 1 - 5 | 17 activities | Verified |
| `node_075_02` | `node_075_02.json` | Surat al-Qiyamah: Questioning the Time of Resurrection, the Eclipse of the Moon, and No Place of Refuge | 6 - 12 | 20 activities | Verified |
| `node_075_03` | `node_075_03.json` | Surat al-Qiyamah: Man's Awareness of His Deeds and the Preservation and Explanation of the Quran | 13 - 19 | 21 activities | Verified |
| `node_075_04` | `node_075_04.json` | Surat al-Qiyamah: Preferring the Fleeting Life, the Radiant Faces, and the Gloomy Faces | 20 - 25 | 16 activities | Verified |
| `node_075_05` | `node_075_05.json` | Surat al-Qiyamah: The Agonies of Death, Leg Entwined with Leg, and the Driving to Allah | 26 - 30 | 15 activities | Verified |
| `node_075_06` | `node_075_06.json` | Surat al-Qiyamah: Denial, Turning Away, and the Warning of Impending Woe | 31 - 35 | 15 activities | Verified |
| `node_075_07` | `node_075_07.json` | Surat al-Qiyamah: The Stages of Human Creation and Allah's Power to Revive the Dead | 36 - 40 | 19 activities | Verified |

---

## Node Table for Complete Surah 76: Al-Insan — 31 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_076_01` | `node_076_01.json` | Surat al-Insan: Creating Man from a Mingled Drop, Guiding Him to the Path, and Rewarding the Righteous with Camphor | 1 - 5 | 23 activities | Verified |
| `node_076_02` | `node_076_02.json` | Surat al-Insan: The Spring of Allah's Servants, Feeding the Needy for Allah's Sake, and Fear of the Grim Day | 6 - 10 | 21 activities | Verified |
| `node_076_03` | `node_076_03.json` | Surat al-Insan: Allah's Protection of the Righteous and Paradise's Bliss of Silk, Couches, and Silver Vessels | 11 - 16 | 25 activities | Verified |
| `node_076_04` | `node_076_04.json` | Surat al-Insan: The Drink of Ginger and Salsabil, Immortal Youths, and Adornments of Silver | 17 - 22 | 28 activities | Verified |
| `node_076_05` | `node_076_05.json` | Surat al-Insan: The Revelation of the Quran, Patience for the Lord's Decree, and Glorification Through the Long Night | 23 - 26 | 16 activities | Verified |
| `node_076_06` | `node_076_06.json` | Surat al-Insan: Love of the Fleeting Life, Neglecting the Heavy Day, Divine Will, and Mercy | 27 - 31 | 26 activities | Verified |

---

## Node Table for Complete Surah 77: Al-Mursalat — 50 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_077_01` | `node_077_01.json` | Surat al-Mursalat: The Oath by the Winds of Decree and the Angels, and the Certainty of What Is Promised | 1 - 7 | 17 activities | Verified |
| `node_077_02` | `node_077_02.json` | Surat al-Mursalat: The Signs of Resurrection, the Splitting of the Sky, and the Day of Decision | 8 - 15 | 20 activities | Verified |
| `node_077_03` | `node_077_03.json` | Surat al-Mursalat: The Destruction of the Deniers and the Beginning of Human Creation from a Humble Fluid | 16 - 24 | 26 activities | Verified |
| `node_077_04` | `node_077_04.json` | Surat al-Mursalat: The Earth as a Receptacle, the Blessing of Mountains, the Shadows of Hell, and Sparks Like Fortresses | 25 - 34 | 30 activities | Verified |
| `node_077_05` | `node_077_05.json` | Surat al-Mursalat: The Day of Silence, the End of Excuses, and Gathering the First and the Last for Judgment | 35 - 40 | 15 activities | Verified |
| `node_077_06` | `node_077_06.json` | Surat al-Mursalat: The Bliss of the Righteous Amid Shades, Springs, and Desired Fruits | 41 - 45 | 16 activities | Verified |
| `node_077_07` | `node_077_07.json` | Surat al-Mursalat: A Brief Enjoyment for the Criminals, Refusing to Bow, and Belief in the Clear Quran | 46 - 50 | 16 activities | Verified |

---

## Statistics for Juz 29

| Surah | Surah # | Ayahs | Nodes | Interactive Activities | Completion | Audit Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Surat Al-Mulk** | 67 | 30 | 6 | 94 | Complete | Verified |
| **Surat Al-Qalam** | 68 | 52 | 10 | 134 | Complete | Verified |
| **Surat Al-Haqqah** | 69 | 52 | 10 | 123 | Complete | Verified |
| **Surat Al-Ma'arij** | 70 | 44 | 10 | 109 | Complete | Verified |
| **Surat Nuh** | 71 | 28 | 6 | 73 | Complete | Verified |
| **Surat Al-Jinn** | 72 | 28 | 7 | 76 | Complete | Verified |
| **Surat Al-Muzzammil** | 73 | 20 | 5 | 70 | Complete | Verified |
| **Surat Al-Muddaththir** | 74 | 56 | 10 | 133 | Complete | Verified |
| **Surat Al-Qiyamah** | 75 | 40 | 7 | 123 | Complete | Verified |
| **Surat Al-Insan** | 76 | 31 | 6 | 139 | Complete | Verified |
| **Surat Al-Mursalat** | 77 | 50 | 7 | 140 | Complete | Verified |
| **Total for Juz 29** | **11 surahs** | **431 ayahs** | **84 nodes** | **1,214 activities** | **Complete** | **Verified** |

---

# Juz Qad Sami'a (Juz 28) — Complete Surahs 58 to 66

## Node Table for Complete Surah 58: Al-Mujadila — 22 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_058_01` | `node_058_01.json` | Surat al-Mujadilah: Complaint of Khawlah bint Tha'labah and the Rulings on Zihar and Its Expiation | 1 - 4 | 28 activities | Verified |
| `node_058_02` | `node_058_02.json` | Surat al-Mujadilah: Disgrace of Those Who Oppose Allah and His Messenger and the Reckoning of Deeds on Resurrection Day | 5 - 6 | 14 activities | Verified |
| `node_058_03` | `node_058_03.json` | Surat al-Mujadilah: Allah's Knowledge of Secret Counsel and Hypocrites Conspiring in Sin and Aggression | 7 - 8 | 17 activities | Verified |
| `node_058_04` | `node_058_04.json` | Surat al-Mujadilah: Etiquette of Believers' Private Counsel and Satanic Whispering of Illusions | 9 - 10 | 15 activities | Verified |
| `node_058_05` | `node_058_05.json` | Surat al-Mujadilah: Etiquette of Gatherings, Elevation of People of Knowledge, and Charity Before Private Consultation with the Messenger | 11 - 13 | 20 activities | Verified |
| `node_058_06` | `node_058_06.json` | Surat al-Mujadilah: Exposing the Hypocrites, Their Alliance with the Jews, and Satan's Mastery Over Them | 14 - 19 | 29 activities | Verified |
| `node_058_07` | `node_058_07.json` | Surat al-Mujadilah: Triumph of Allah's Messengers, Believers' Disavowal of Allah's Enemies, and the Successful Party of Allah | 20 - 22 | 17 activities | Verified |

---

## Node Table for Complete Surah 59: Al-Hashr — 24 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_059_01` | `node_059_01.json` | Surat al-Hashr: Glorification by All Creation, Expulsion of Banu an-Nadir, and Consequence of Opposing Allah | 1 - 4 | 20 activities | Verified |
| `node_059_02` | `node_059_02.json` | Surat al-Hashr: Wisdom of Cutting Down Palm Trees, Rulings on Distributing Fay' Spoils, and Obeying the Messenger's Command | 5 - 7 | 20 activities | Verified |
| `node_059_03` | `node_059_03.json` | Surat al-Hashr: Virtues of the Emigrants, Selflessness of the Helpers, and Believers' Supplication for Pure Hearts | 8 - 10 | 19 activities | Verified |
| `node_059_04` | `node_059_04.json` | Surat al-Hashr: False Promises of the Hypocrites, Their Cowardice, and Their Divided Hearts | 11 - 14 | 20 activities | Verified |
| `node_059_05` | `node_059_05.json` | Surat al-Hashr: Example of Banu Qaynuqa', Satan's Deception of Humankind, and Eternal Abiding in the Fire | 15 - 17 | 13 activities | Verified |
| `node_059_06` | `node_059_06.json` | Surat al-Hashr: Self-Accountability, Warning Against Forgetting Allah, and the Destiny of the Two Groups | 18 - 20 | 12 activities | Verified |
| `node_059_07` | `node_059_07.json` | Surat al-Hashr: Humbling of Mountains Before the Qur'an and the Majesty of Allah's Beautiful Names and Lofty Attributes | 21 - 24 | 24 activities | Verified |

---

## Node Table for Complete Surah 60: Al-Mumtahanah — 13 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_060_01` | `node_060_01.json` | Surat al-Mumtahanah: Prohibition of Taking Disbelievers as Allies, Enmity of the Polytheists, and Kinship Availing Nothing on Judgment Day | 1 - 3 | 18 activities | Verified |
| `node_060_02` | `node_060_02.json` | Surat al-Mumtahanah: The Good Example of Ibrahim (peace be upon him) and Disavowal of Polytheism | 4 - 6 | 20 activities | Verified |
| `node_060_03` | `node_060_03.json` | Surat al-Mumtahanah: Hope for Affection, Guidelines for Kindness to Peaceful Non-Muslims, and Prohibiting Alliance with Aggressors | 7 - 9 | 16 activities | Verified |
| `node_060_04` | `node_060_04.json` | Surat al-Mumtahanah: Examining Emigrating Women, Dowry Rulings, and Dissolving Marriage Ties with Disbelieving Spouses | 10 - 11 | 17 activities | Verified |
| `node_060_05` | `node_060_05.json` | Surat al-Mumtahanah: Terms of the Women's Pledge of Allegiance and Closing Prohibition on Taking as Allies Those Under Wrath | 12 - 13 | 16 activities | Verified |

---

## Node Table for Complete Surah 61: As-Saff — 14 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_061_01` | `node_061_01.json` | Surat as-Saff: Cosmic Glorification, Allah's Hatred of Words Without Action, and Ranks Like a Solid Structure | 1 - 4 | 14 activities | Verified |
| `node_061_02` | `node_061_02.json` | Surat as-Saff: Harm Inflicted on Musa by the Children of Israel and Isa's Glad Tidings of Prophet Ahmad ﷺ | 5 - 6 | 13 activities | Verified |
| `node_061_03` | `node_061_03.json` | Surat as-Saff: Fabricating Falsehood, Perfecting Allah's Light, and the Triumph of the Religion of Truth | 7 - 9 | 15 activities | Verified |
| `node_061_04` | `node_061_04.json` | Surat as-Saff: The Profitable Trade Through Faith and Striving, Forgiveness of Sins, and Imminent Victory | 10 - 13 | 19 activities | Verified |
| `node_061_05` | `node_061_05.json` | Surat as-Saff: Command to Support Allah's Religion as the Disciples Supported Isa (peace be upon him) | 14 | 9 activities | Verified |

---

## Node Table for Complete Surah 62: Al-Jumu'ah — 11 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_062_01` | `node_062_01.json` | Surat al-Jumu'ah: Cosmic Glorification, Sending of the Unlettered Prophet, and Allah's Great Bounty | 1 - 4 | 18 activities | Verified |
| `node_062_02` | `node_062_02.json` | Surat al-Jumu'ah: Parable of Those Entrusted with the Torah, the Challenge to Wish for Death, and Their Fleeing from It | 5 - 8 | 21 activities | Verified |
| `node_062_03` | `node_062_03.json` | Surat al-Jumu'ah: Rulings on the Friday Call, Hastening to Allah's Remembrance, and the Danger of Dispersing for Trade | 9 - 11 | 19 activities | Verified |

---

## Node Table for Complete Surah 63: Al-Munafiqun — 11 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_063_01` | `node_063_01.json` | Surat al-Munafiqun: Lies of the Hypocrites, False Oaths, and Bodies Like Propped-Up Timber | 1 - 4 | 21 activities | Verified |
| `node_063_02` | `node_063_02.json` | Surat al-Munafiqun: Arrogance of the Hypocrites, Withholding Charity, and False Claim to Honor | 5 - 8 | 19 activities | Verified |
| `node_063_03` | `node_063_03.json` | Surat al-Munafiqun: Warning Against Distraction by Wealth and Spending Before One's Appointed Term Expires | 9 - 11 | 16 activities | Verified |

---

## Node Table for Complete Surah 64: At-Taghabun — 18 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_064_01` | `node_064_01.json` | Surat at-Taghabun: Cosmic Glorification, Creation and Perfection of Human Form, and Knowledge of Secrets | 1 - 4 | 18 activities | Verified |
| `node_064_02` | `node_064_02.json` | Surat at-Taghabun: Lesson of Earlier Nations, Oath of Resurrection, and Faith in the Revealed Light | 5 - 8 | 20 activities | Verified |
| `node_064_03` | `node_064_03.json` | Surat at-Taghabun: Day of Gathering and Mutual Loss and Gain, Success of Believers, and Loss of Disbelievers | 9 - 10 | 10 activities | Verified |
| `node_064_04` | `node_064_04.json` | Surat at-Taghabun: Patience in Calamities, Obedience to the Messenger, and Reliance Upon Allah | 11 - 13 | 14 activities | Verified |
| `node_064_05` | `node_064_05.json` | Surat at-Taghabun: Trial of Spouses and Children, Fearing Allah as Much as Able, and the Goodly Loan | 14 - 18 | 25 activities | Verified |

---

## Node Table for Complete Surah 65: At-Talaq — 12 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_065_01` | `node_065_01.json` | Surat at-Talaq: Rulings on Sunnah Divorce, Counting the Waiting Period, and Allah Making a Way Out for Those Who Fear Him | 1 - 3 | 20 activities | Verified |
| `node_065_02` | `node_065_02.json` | Surat at-Talaq: Waiting Period for Postmenopausal and Pregnant Women, Housing Rights, Nursing Compensation, and Maintenance According to Means | 4 - 7 | 24 activities | Verified |
| `node_065_03` | `node_065_03.json` | Surat at-Talaq: Fate of Rebellious Towns, Message of Light, and Majesty of Creating the Heavens | 8 - 12 | 23 activities | Verified |

---

## Node Table for Complete Surah 66: At-Tahrim — 12 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_066_01` | `node_066_01.json` | Surat at-Tahrim: Reproach of the Prophet Over Self-Prohibition, Guarding Secrets, and Allah's Support for His Messenger | 1 - 5 | 27 activities | Verified |
| `node_066_02` | `node_066_02.json` | Surat at-Tahrim: Protecting One's Family from the Fire, Sincere Repentance, and the Light of the Believers | 6 - 8 | 19 activities | Verified |
| `node_066_03` | `node_066_03.json` | Surat at-Tahrim: Striving Against Hypocrites and the Examples of the Wives of Nuh and Lut Alongside Asiyah and Maryam | 9 - 12 | 20 activities | Verified |

---

## Statistics for Juz 28

| Surah | Surah # | Ayahs | Nodes | Interactive Activities | Completion | Audit Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Surat Al-Mujadilah** | 58 | 22 | 7 | 140 | Complete | Verified |
| **Surat Al-Hashr** | 59 | 24 | 7 | 128 | Complete | Verified |
| **Surat Al-Mumtahanah** | 60 | 13 | 5 | 87 | Complete | Verified |
| **Surat As-Saff** | 61 | 14 | 5 | 70 | Complete | Verified |
| **Surat Al-Jumu'ah** | 62 | 11 | 3 | 58 | Complete | Verified |
| **Surat Al-Munafiqun** | 63 | 11 | 3 | 56 | Complete | Verified |
| **Surat At-Taghabun** | 64 | 18 | 5 | 87 | Complete | Verified |
| **Surat At-Talaq** | 65 | 12 | 3 | 67 | Complete | Verified |
| **Surat At-Tahrim** | 66 | 12 | 3 | 66 | Complete | Verified |
| **Total for Juz 28** | **9 surahs** | **137 ayahs** | **41 nodes** | **759 activities** | **Complete** | **Verified** |

---

## File Tree Structure (Juz 27: Juz Adh-Dhariyat)

```
quran_oasis/
└── juz_27/
    ├── node_051_01.json ... node_051_08.json   # Complete Surat Adh-Dhariyat (Ayahs 1 - 60) [8 nodes]
    ├── node_052_01.json ... node_052_06.json   # Complete Surat At-Tur (Ayahs 1 - 49) [6 nodes]
    ├── node_053_01.json ... node_053_07.json   # Complete Surat An-Najm (Ayahs 1 - 62) [7 nodes]
    ├── node_054_01.json ... node_054_06.json   # Complete Surat Al-Qamar (Ayahs 1 - 55) [6 nodes]
    ├── node_055_01.json ... node_055_06.json   # Complete Surat Ar-Rahman (Ayahs 1 - 78) [6 nodes]
    ├── node_056_01.json ... node_056_06.json   # Complete Surat Al-Waqi'ah (Ayahs 1 - 96) [6 nodes]
    └── node_057_01.json ... node_057_06.json   # Complete Surat Al-Hadid (Ayahs 1 - 29) [6 nodes]
```

---

## Node Table for Complete Surah 51: Adh-Dhariyat — 60 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_051_01` | `node_051_01.json` | Surat adh-Dhariyat: Oath by the Winds and Clouds on the Truth of Resurrection and Recompense | 1 - 6 | 14 activities | Verified |
| `node_051_02` | `node_051_02.json` | Surat adh-Dhariyat: Conflicting Claims of the Deniers and Severe Warning to the Speculators | 7 - 14 | 20 activities | Verified |
| `node_051_03` | `node_051_03.json` | Surat adh-Dhariyat: Reward of the Doers of Good and Allah's Signs Within Themselves and on the Horizons | 15 - 23 | 23 activities | Verified |
| `node_051_04` | `node_051_04.json` | Surat adh-Dhariyat: Honored Guests of Ibrahim and Glad Tidings of a Knowledgeable Boy | 24 - 30 | 22 activities | Verified |
| `node_051_05` | `node_051_05.json` | Surat adh-Dhariyat: Destruction of the People of Lut by Stones of Clay and Salvation of the Believers | 31 - 37 | 17 activities | Verified |
| `node_051_06` | `node_051_06.json` | Surat adh-Dhariyat: Ruin of Deniers Throughout History (Pharaoh, 'Ad, Thamud, and the People of Nuh) | 38 - 46 | 25 activities | Verified |
| `node_051_07` | `node_051_07.json` | Surat adh-Dhariyat: Expansion of the Heaven, Fleeing to Allah, and How Reminders Benefit the Believers | 47 - 55 | 25 activities | Verified |
| `node_051_08` | `node_051_08.json` | Surat adh-Dhariyat: Purpose of Creating Jinn and Humankind and the Bounty of the Provider, Possessor of Firm Might | 56 - 60 | 16 activities | Verified |

---

## Node Table for Complete Surah 52: At-Tur — 49 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_052_01` | `node_052_01.json` | Surat at-Tur: Oath by Mount Tur and the Frequented House on the Certainty of Punishment | 1 - 10 | 23 activities | Verified |
| `node_052_02` | `node_052_02.json` | Surat at-Tur: Woe to the Deniers and Their Humiliating Thrust into the Fire of Hell | 11 - 16 | 16 activities | Verified |
| `node_052_03` | `node_052_03.json` | Surat at-Tur: Honoring the Righteous by Uniting Their Offspring, Fair Companions, and Guarded Youthful Attendants | 17 - 24 | 24 activities | Verified |
| `node_052_04` | `node_052_04.json` | Surat at-Tur: Discourse of the People of Paradise and Refuting Claims of Soothsaying and Poetry Against the Prophet | 25 - 34 | 24 activities | Verified |
| `node_052_05` | `node_052_05.json` | Surat at-Tur: Compelling Rational Proofs and the Collapse of Polytheistic Illusions About Lordship | 35 - 43 | 24 activities | Verified |
| `node_052_06` | `node_052_06.json` | Surat at-Tur: Obstinacy of the Deniers, Allah's Watchful Care Over His Messenger, and the Command to Be Patient and Glorify Him | 44 - 49 | 19 activities | Verified |

---

## Node Table for Complete Surah 53: An-Najm — 62 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_053_01` | `node_053_01.json` | Surat an-Najm: Truthfulness of Revelation and Seeing Jibril (peace be upon him) on the Highest Horizon | 1 - 10 | 24 activities | Verified |
| `node_053_02` | `node_053_02.json` | Surat an-Najm: The Lote Tree of the Utmost Boundary, the Garden of Refuge, and the Mighty Scenes of the Ascension | 11 - 18 | 18 activities | Verified |
| `node_053_03` | `node_053_03.json` | Surat an-Najm: Falsehood of Pre-Islamic Idols and Invalidity of Attributing Daughters to Allah | 19 - 25 | 19 activities | Verified |
| `node_053_04` | `node_053_04.json` | Surat an-Najm: Conditions of Intercession, Vastness of Forgiveness, and Avoiding Major Sins | 26 - 32 | 22 activities | Verified |
| `node_053_05` | `node_053_05.json` | Surat an-Najm: Scriptures of Musa and Ibrahim and the Principles of Justice and Full Recompense | 33 - 42 | 20 activities | Verified |
| `node_053_06` | `node_053_06.json` | Surat an-Najm: The Creator's Power Over Death and Life and the Destruction of 'Ad, Thamud, and the People of Nuh | 43 - 55 | 30 activities | Verified |
| `node_053_07` | `node_053_07.json` | Surat an-Najm: Approach of the Imminent Hour, the Final Warning, and the Command to Prostrate and Worship Allah | 56 - 62 | 18 activities | Verified |

---

## Node Table for Complete Surah 54: Al-Qamar — 55 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_054_01` | `node_054_01.json` | Surat al-Qamar: Miracle of the Splitting of the Moon, Turning Away of Deniers, and Their Emerging Like Scattered Locusts | 1 - 8 | 22 activities | Verified |
| `node_054_02` | `node_054_02.json` | Surat al-Qamar: Flood of the People of Nuh, Salvation of the Ark of Planks and Nails, and Making the Qur'an Easy for Remembrance | 9 - 17 | 21 activities | Verified |
| `node_054_03` | `node_054_03.json` | Surat al-Qamar: A Furious Freezing Wind Uprooting the People of 'Ad Like Trunks of Torn Palm Trees | 18 - 22 | 14 activities | Verified |
| `node_054_04` | `node_054_04.json` | Surat al-Qamar: Thamud's Hamstringing of the She-Camel and Their Destruction by the Blast Like Dry Fence-Builder's Stubble | 23 - 32 | 24 activities | Verified |
| `node_054_05` | `node_054_05.json` | Surat al-Qamar: Stone Storm Upon the People of Lut, Blinding Their Eyes, and Seizing Pharaoh's People with Almighty Power | 33 - 42 | 23 activities | Verified |
| `node_054_06` | `node_054_06.json` | Surat al-Qamar: Defeat of Quraysh's Host at Badr, Creation of Everything in Due Measure, and the Seat of Truth for the Righteous | 43 - 55 | 29 activities | Verified |

---

## Node Table for Complete Surah 55: Ar-Rahman — 78 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_055_01` | `node_055_01.json` | Surat ar-Rahman: Teaching the Qur'an, Perfection of Cosmic Creation, the Balance, and the Bounties of the Earth | 1 - 13 | 25 activities | Verified |
| `node_055_02` | `node_055_02.json` | Surat ar-Rahman: Creation of Humankind and Jinn, Lord of the Two Easts and Two Wests, and the Meeting of the Two Seas | 14 - 25 | 24 activities | Verified |
| `node_055_03` | `node_055_03.json` | Surat ar-Rahman: Mortality of All Creation, Endurance of the Possessor of Majesty and Honor, and Challenging the Bounds of the Heavens | 26 - 36 | 23 activities | Verified |
| `node_055_04` | `node_055_04.json` | Surat ar-Rahman: Splitting of the Sky Like Rosy Leather and Seizing Criminals by Forelocks and Feet | 37 - 45 | 18 activities | Verified |
| `node_055_05` | `node_055_05.json` | Surat ar-Rahman: Two Gardens for Whoever Fears Standing Before His Lord, Their Springs and Fruits, and Modest-Gazed Companions | 46 - 61 | 27 activities | Verified |
| `node_055_06` | `node_055_06.json` | Surat ar-Rahman: The Other Two Gardens, Good and Fair Companions Sheltered in Pavilions, and Blessedness of Your Lord's Name | 62 - 78 | 28 activities | Verified |

---

## Node Table for Complete Surah 56: Al-Waqi'ah — 96 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_056_01` | `node_056_01.json` | Surat al-Waqi'ah: Coming of the Resurrection, Violent Shaking of the Earth, and the Three Classes of Humankind | 1 - 10 | 24 activities | Verified |
| `node_056_02` | `node_056_02.json` | Surat al-Waqi'ah: Bliss of the Foremost Brought Near, Woven Thrones, Immortal Youths, and Fair Companions of Paradise | 11 - 26 | 27 activities | Verified |
| `node_056_03` | `node_056_03.json` | Surat al-Waqi'ah: Bliss of the Companions of the Right, Extended Shade, and Loving Companions of Equal Age | 27 - 40 | 25 activities | Verified |
| `node_056_04` | `node_056_04.json` | Surat al-Waqi'ah: Torment of the Companions of the Left in Scorching Wind and Boiling Water, Trees of Zaqqum, and Drinking Like Thirsty Camels | 41 - 56 | 27 activities | Verified |
| `node_056_05` | `node_056_05.json` | Surat al-Waqi'ah: Proofs of Divine Power (Human Creation, Growing Crops, Sending Down Water, and Kindling Fire) | 57 - 74 | 29 activities | Verified |
| `node_056_06` | `node_056_06.json` | Surat al-Waqi'ah: Majesty of the Qur'an in a Well-Guarded Book, the Moment of Dying, and Absolute Certainty | 75 - 96 | 39 activities | Verified |

---

## Node Table for Complete Surah 57: Al-Hadid — 29 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_057_01` | `node_057_01.json` | Surat al-Hadid: Cosmic Glorification of Allah and His Beautiful Names (the First, the Last, the Ascendant, and the Intimate) | 1 - 3 | 13 activities | Verified |
| `node_057_02` | `node_057_02.json` | Surat al-Hadid: The Most Merciful's Rising Over the Throne, His All-Encompassing Presence, and Merging Night and Day | 4 - 6 | 12 activities | Verified |
| `node_057_03` | `node_057_03.json` | Surat al-Hadid: Call to Generous Spending and the Virtue of Striving Before the Conquest | 7 - 10 | 12 activities | Verified |
| `node_057_04` | `node_057_04.json` | Surat al-Hadid: The Goodly Loan, Light of the Believers, and Regret of the Hypocrites Behind the Wall | 11 - 15 | 16 activities | Verified |
| `node_057_05` | `node_057_05.json` | Surat al-Hadid: Humbling of Hearts to Allah's Remembrance, the Deceptive Enjoyment of This World, and Racing Toward Paradise | 16 - 21 | 16 activities | Verified |
| `node_057_06` | `node_057_06.json` | Surat al-Hadid: Divine Decree, Sending Down Iron and Messengers, and the Perfection of Allah's Bounty | 22 - 29 | 18 activities | Verified |

---

## Statistics for Juz 27

| Surah | Surah # | Ayahs | Nodes | Interactive Activities | Completion | Audit Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Surat Adh-Dhariyat** | 51 | 60 | 8 | 162 | Complete | Verified |
| **Surat At-Tur** | 52 | 49 | 6 | 130 | Complete | Verified |
| **Surat An-Najm** | 53 | 62 | 7 | 151 | Complete | Verified |
| **Surat Al-Qamar** | 54 | 55 | 6 | 133 | Complete | Verified |
| **Surat Ar-Rahman** | 55 | 78 | 6 | 145 | Complete | Verified |
| **Surat Al-Waqi'ah** | 56 | 96 | 6 | 171 | Complete | Verified |
| **Surat Al-Hadid** | 57 | 29 | 6 | 87 | Complete | Verified |
| **Total for Juz 27** | **7 surahs** | **429 ayahs** | **45 nodes** | **979 activities** | **Complete** | **Verified** |

---

# Juz Al-Ahqaf (Juz 26: Surahs 46 - 50)

## File Path for Juz 26
```
quran_oasis/juz_26/
```

---

## Node Table for Complete Surah 46: Al-Ahqaf — 35 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_046_01` | `node_046_01.json` | Surat al-Ahqaf: Revelation of the Book in Truth and Challenging the Polytheists Over Creation of the Heavens and the Earth | 1 - 6 | 17 activities | Verified |
| `node_046_02` | `node_046_02.json` | Surat al-Ahqaf: Polytheists' Accusations Against the Qur'an and Affirming the Prophet Is No Novelty Among Messengers | 7 - 10 | 12 activities | Verified |
| `node_046_03` | `node_046_03.json` | Surat al-Ahqaf: The Qur'an Confirming the Scripture of Musa and Glad Tidings of Security and Paradise for the Doers of Good | 11 - 14 | 10 activities | Verified |
| `node_046_04` | `node_046_04.json` | Surat al-Ahqaf: Kindness to Parents, Hardship of Pregnancy, Reaching Forty Years of Age, and Acceptance of Righteous Deeds | 15 - 16 | 10 activities | Verified |
| `node_046_05` | `node_046_05.json` | Surat al-Ahqaf: Disobedience of the Undutiful Son, Denial of Resurrection, and Disgrace of the Arrogant on Judgment Day | 17 - 20 | 10 activities | Verified |
| `node_046_06` | `node_046_06.json` | Surat al-Ahqaf: Hud's Warning to the People of 'Ad in the Sand Dunes of Al-Ahqaf and the Destructive Storm Cloud | 21 - 25 | 12 activities | Verified |
| `node_046_07` | `node_046_07.json` | Surat al-Ahqaf: Destruction of Past Generations, Acceptance of Islam by a Band of Jinn, and Their Calling Their People to Faith | 26 - 32 | 15 activities | Verified |
| `node_046_08` | `node_046_08.json` | Surat al-Ahqaf: Allah's Power to Give Life and Commanding the Prophet to Be Patient Like the Messengers of Firm Resolve | 33 - 35 | 12 activities | Verified |

---

## Node Table for Complete Surah 47: Muhammad — 38 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_047_01` | `node_047_01.json` | Surat Muhammad: Nullification of Disbelievers' Deeds and Expiation of Sins for Those Who Believe in What Was Revealed to Muhammad | 1 - 3 | 9 activities | Verified |
| `node_047_02` | `node_047_02.json` | Surat Muhammad: Rulings on Encountering Enemies in Battle, Securing Captives, and the Virtue of the Martyrs | 4 - 6 | 10 activities | Verified |
| `node_047_03` | `node_047_03.json` | Surat Muhammad: Condition for Allah's Victory and Steadfast Foothold, and Contrasting Believers with Disbelievers Who Graze Like Cattle | 7 - 12 | 13 activities | Verified |
| `node_047_04` | `node_047_04.json` | Surat Muhammad: Support for the Prophet, the Four Rivers of Paradise, the Word of Monotheism, and Seeking Forgiveness | 13 - 19 | 18 activities | Verified |
| `node_047_05` | `node_047_05.json` | Surat Muhammad: Panic of the Hypocrites at Verses of Fighting, Warning Against Severing Kinship Ties, and Reflecting on the Qur'an | 20 - 28 | 17 activities | Verified |
| `node_047_06` | `node_047_06.json` | Surat Muhammad: Exposing Hypocrites by the Tone of Their Speech, Testing Those Who Strive, and the Call to Spend Generously | 29 - 38 | 15 activities | Verified |

---

## Node Table for Complete Surah 48: Al-Fath — 29 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_048_01` | `node_048_01.json` | Surat al-Fath: Glad Tidings of the Early Victory, Forgiveness of Sins, and Sending Down Tranquility | 1 - 5 | 15 activities | Verified |
| `node_048_02` | `node_048_02.json` | Surat al-Fath: Warning to Hypocrites and Polytheists and the Pledge of Ridwan to Allah and His Messenger | 6 - 10 | 15 activities | Verified |
| `node_048_03` | `node_048_03.json` | Surat al-Fath: Excuses of Those Who Stayed Behind, Their Evil Assumptions, and Their Desire for War Spoils | 11 - 15 | 15 activities | Verified |
| `node_048_04` | `node_048_04.json` | Surat al-Fath: Testing of the Bedouins, Exemption for Those with Disabilities, and the Pledge Beneath the Tree | 16 - 19 | 14 activities | Verified |
| `node_048_05` | `node_048_05.json` | Surat al-Fath: Promise of Abundant Spoils, Restraining People's Hands, and Allah's Unchanging Way in Granting Victory | 20 - 24 | 14 activities | Verified |
| `node_048_06` | `node_048_06.json` | Surat al-Fath: Barring Access to the Sacred Mosque, Zealotry of Ignorance, and Tranquility of the Believers | 25 - 26 | 9 activities | Verified |
| `node_048_07` | `node_048_07.json` | Surat al-Fath: Fulfillment of the Prophet's ﷺ Vision and the Description of the Companions in the Torah and the Gospel | 27 - 29 | 14 activities | Verified |

---

## Node Table for Complete Surah 49: Al-Hujurat — 18 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_049_01` | `node_049_01.json` | Surat al-Hujurat: Etiquette Toward Allah and His Messenger and Lowering One's Voice Before the Prophet | 1 - 5 | 15 activities | Verified |
| `node_049_02` | `node_049_02.json` | Surat al-Hujurat: Verifying News and the Grace of Faith Made Beloved in the Hearts | 6 - 8 | 12 activities | Verified |
| `node_049_03` | `node_049_03.json` | Surat al-Hujurat: Reconciliation Between Believers, Fighting the Aggressing Group, and the Brotherhood of Faith | 9 - 10 | 9 activities | Verified |
| `node_049_04` | `node_049_04.json` | Surat al-Hujurat: Prohibition of Mockery, Defamation, Spying, and Backbiting, and Piety as the Measure of Honor | 11 - 13 | 13 activities | Verified |
| `node_049_05` | `node_049_05.json` | Surat al-Hujurat: True Faith Versus Outward Submission, Allah's Favor in Guiding to Faith, and Knowledge of the Unseen | 14 - 18 | 14 activities | Verified |

---

## Node Table for Complete Surah 50: Qaf — 45 Ayahs

| Node ID (`nodeId`) | File | Thematic Section | Ayah Range | Activities | Status |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `node_050_01` | `node_050_01.json` | Surat Qaf: Oath by the Glorious Qur'an and the Polytheists' Denial of Resurrection After Death | 1 - 5 | 12 activities | Verified |
| `node_050_02` | `node_050_02.json` | Surat Qaf: Proofs of Power in Creating Heaven, Earth, and Vegetation, and Reviving the Dead | 6 - 11 | 14 activities | Verified |
| `node_050_03` | `node_050_03.json` | Surat Qaf: Ruin of Denying Nations and Complete Power Over Both First and Renewed Creation | 12 - 15 | 9 activities | Verified |
| `node_050_04` | `node_050_04.json` | Surat Qaf: Allah's Closeness to Humankind, the Two Recording Angels, the Agony of Death, and the Blowing of the Trumpet | 16 - 20 | 12 activities | Verified |
| `node_050_05` | `node_050_05.json` | Surat Qaf: Every Soul Coming with a Driver and a Witness and the Fate of Disbelievers and Transgressors in Hell | 21 - 26 | 15 activities | Verified |
| `node_050_06` | `node_050_06.json` | Surat Qaf: Disavowal by the Companion Devil, Allah's Justice, and Asking Hell Whether It Is Full | 27 - 30 | 10 activities | Verified |
| `node_050_07` | `node_050_07.json` | Surat Qaf: Bringing Paradise Near to the Righteous, Their Qualities, and the Bliss of the Day of Eternity | 31 - 35 | 13 activities | Verified |
| `node_050_08` | `node_050_08.json` | Surat Qaf: Taking Lesson from Past Generations, Creation of the Heavens and Earth, and the Command to Glorify Allah | 36 - 40 | 12 activities | Verified |
| `node_050_09` | `node_050_09.json` | Surat Qaf: Call of the Blast in Truth, the Day of Emergence, and Reminding by the Qur'an | 41 - 45 | 14 activities | Verified |

---

## Statistics for Juz 26

| Surah | Surah # | Ayahs | Nodes | Interactive Activities | Completion | Audit Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Surat Al-Ahqaf** | 46 | 35 | 8 | 98 | Complete | Verified |
| **Surat Muhammad** | 47 | 38 | 6 | 82 | Complete | Verified |
| **Surat Al-Fath** | 48 | 29 | 7 | 96 | Complete | Verified |
| **Surat Al-Hujurat** | 49 | 18 | 5 | 63 | Complete | Verified |
| **Surat Qaf** | 50 | 45 | 9 | 111 | Complete | Verified |
| **Total for Juz 26** | **5 surahs** | **165 ayahs** | **35 nodes** | **450 activities** | **Complete** | **Verified** |

---

## Summary of Ajzaa 26 to 30

| Juz | Surahs | Surah Count | Ayahs | Nodes | Interactive Activities | Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 30 (Juz 'Amma)** | An-Naba' (78) - An-Nas (114) | 37 | 564 | 108 | 1,542 | Complete |
| **Juz 29 (Juz Tabarak)** | Al-Mulk (67) - Al-Mursalat (77) | 11 | 431 | 84 | 1,214 | Complete |
| **Juz 28 (Juz Qad Sami'a)** | Al-Mujadilah (58) - At-Tahrim (66) | 9 | 137 | 41 | 759 | Complete |
| **Juz 27 (Juz Adh-Dhariyat)** | Adh-Dhariyat (51) - Al-Hadid (57) | 7 | 429 | 45 | 979 | Complete |
| **Juz 26 (Juz Al-Ahqaf)** | Al-Ahqaf (46) - Qaf (50) | 5 | 165 | 35 | 450 | Complete |

---

# Juz Al-Jathiyah (Juz 25: Surahs 41 - 45)

## File Path for Juz 25
```
quran_oasis/juz_25/
```

## Juz Al-Jathiyah (25) Statistics by Surah

| Surah | Surah # | Ayahs | Nodes | Interactive Activities | Ayah Range | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Surat Fussilat** | 41 | 8 | 4 | 36 | 47 - 54 | Verified |
| **Surat Ash-Shura** | 42 | 53 | 10 | 116 | 1 - 53 | Verified |
| **Surat Az-Zukhruf** | 43 | 89 | 14 | 149 | 1 - 89 | Verified |
| **Surat Ad-Dukhan** | 44 | 59 | 7 | 81 | 1 - 59 | Verified |
| **Surat Al-Jathiyah** | 45 | 37 | 7 | 68 | 1 - 37 | Verified |
| **Total for Complete Juz Al-Jathiyah (25)** | **5 surahs** | **246 ayahs** | **42 nodes** | **450 activities** | **Complete Juz 25** | **Verified** |

---

# First Five Ajzaa (Juz 1 to 5: Surahs 1 - 4)

## File Path for Ajzaa 1 to 5
```
quran_oasis/
├── juz_01/   # Al-Fatihah (1 - 7) + Al-Baqarah (1 - 141) [30 nodes, 264 activities]
├── juz_02/   # Al-Baqarah (142 - 252) [24 nodes, 198 activities]
├── juz_03/   # Al-Baqarah (253 - 286) + Al 'Imran (1 - 92) [26 nodes, 226 activities]
├── juz_04/   # Al 'Imran (93 - 200) + An-Nisa' (1 - 23) [27 nodes, 235 activities]
└── juz_05/   # An-Nisa' (24 - 147) [25 nodes, 223 activities]
```

## Statistics for Ajzaa 1 to 5 by Surah

| Surah | Surah # | Ayahs | Nodes | Interactive Activities | Juz Distribution | Status |
| :--- | :---: | :---: | :---: | :---: | :--- | :---: |
| **Surat Al-Fatihah** | 1 | 7 | 1 | 11 | Juz 1 | Verified |
| **Surat Al-Baqarah** | 2 | 286 | 60 | 512 | Ajzaa 1, 2, 3 | Verified |
| **Surat Al 'Imran** | 3 | 200 | 41 | 359 | Ajzaa 3, 4 | Verified |
| **Surat An-Nisa'** | 4 | 176 | 36 | 316 | Ajzaa 4, 5, 6 | Verified |
| **Total for Ajzaa (1 - 5)** | **4 surahs** | **669 ayahs** | **138 nodes** | **1,198 activities** | **5 ajzaa** | **Verified** |

---

# Surah 05: Al-Ma'idah

## File Path for Surat Al-Ma'idah (Distributed across Ajzaa 6 and 7)
```
quran_oasis/
├── juz_06/   # Al-Ma'idah (1 - 81) [17 nodes, 145 activities]
└── juz_07/   # Al-Ma'idah (82 - 120) [8 nodes, 70 activities]
```

## Statistics for Surat Al-Ma'idah (5)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 6 (juz_06)** | 1 - 81 | 81 | 17 | 145 (81 blanks + 64 next-ayah) | Verified |
| **Juz 7 (juz_07)** | 82 - 120 | 39 | 8 | 70 (39 blanks + 31 next-ayah) | Verified |
| **Total Surat Al-Ma'idah** | **1 - 120** | **120 ayahs** | **25 nodes** | **215 activities** | **Verified** |

---

# Surah 06: Al-An'am

## File Path for Surat Al-An'am (Distributed across Ajzaa 7 and 8)
```
quran_oasis/
├── juz_07/   # Al-An'am (1 - 110) [19 nodes, 201 activities]
└── juz_08/   # Al-An'am (111 - 165) [9 nodes, 101 activities]
```

## Statistics for Surat Al-An'am (6)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 7 (juz_07)** | 1 - 110 | 110 | 19 | 201 (110 blanks + 91 next-ayah) | Verified |
| **Juz 8 (juz_08)** | 111 - 165 | 55 | 9 | 101 (55 blanks + 46 next-ayah) | Verified |
| **Total Surat Al-An'am** | **1 - 165** | **165 ayahs** | **28 nodes** | **302 activities** | **Verified** |

---

# Surah 07: Al-A'raf

## File Path for Surat Al-A'raf (Distributed across Ajzaa 8 and 9)
```
quran_oasis/
├── juz_08/   # Al-A'raf (1 - 87) [15 nodes, 159 activities]
└── juz_09/   # Al-A'raf (88 - 206) [20 nodes, 218 activities]
```

## Statistics for Surat Al-A'raf (7)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 8 (juz_08)** | 1 - 87 | 87 | 15 | 159 (87 blanks + 72 next-ayah) | Verified |
| **Juz 9 (juz_09)** | 88 - 206 | 119 | 20 | 218 (119 blanks + 99 next-ayah) | Verified |
| **Total Surat Al-A'raf** | **1 - 206** | **206 ayahs** | **35 nodes** | **377 activities** | **Verified** |

---

# Surah 08: Al-Anfal

## File Path for Surat Al-Anfal (Distributed across Ajzaa 9 and 10)
```
quran_oasis/
├── juz_09/   # Al-Anfal (1 - 40) [7 nodes, 73 activities]
└── juz_10/   # Al-Anfal (41 - 75) [6 nodes, 64 activities]
```

## Statistics for Surat Al-Anfal (8)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 9 (juz_09)** | 1 - 40 | 40 | 7 | 73 (40 blanks + 33 next-ayah) | Verified |
| **Juz 10 (juz_10)** | 41 - 75 | 35 | 6 | 64 (35 blanks + 29 next-ayah) | Verified |
| **Total Surat Al-Anfal** | **1 - 75** | **75 ayahs** | **13 nodes** | **137 activities** | **Verified** |

---

# Surah 09: At-Tawbah

## File Path for Surat At-Tawbah (Distributed across Ajzaa 10 and 11)
```
quran_oasis/
├── juz_10/   # At-Tawbah (1 - 92) [16 nodes, 168 activities]
└── juz_11/   # At-Tawbah (93 - 129) [7 nodes, 67 activities]
```

## Statistics for Surat At-Tawbah (9)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 10 (juz_10)** | 1 - 92 | 92 | 16 | 168 (92 blanks + 76 next-ayah) | Verified |
| **Juz 11 (juz_11)** | 93 - 129 | 37 | 7 | 67 (37 blanks + 30 next-ayah) | Verified |
| **Total Surat At-Tawbah** | **1 - 129** | **129 ayahs** | **23 nodes** | **235 activities** | **Verified** |

---

# Surah 10: Yunus

## File Path for Surat Yunus (Entirely within Juz 11)
```
quran_oasis/
└── juz_11/   # Yunus (1 - 109) [19 nodes, 199 activities]
```

## Statistics for Surat Yunus (10)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 11 (juz_11)** | 1 - 109 | 109 | 19 | 199 (109 blanks + 90 next-ayah) | Verified |
| **Total Surat Yunus** | **1 - 109** | **109 ayahs** | **19 nodes** | **199 activities** | **Verified** |

---

# Surah 11: Hud

## File Path for Surat Hud (Distributed across Ajzaa 11 and 12)
```
quran_oasis/
├── juz_11/   # Hud (1 - 5) [1 node, 9 activities]
└── juz_12/   # Hud (6 - 123) [20 nodes, 216 activities]
```

## Statistics for Surat Hud (11)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 11 (juz_11)** | 1 - 5 | 5 | 1 | 9 (5 blanks + 4 next-ayah) | Verified |
| **Juz 12 (juz_12)** | 6 - 123 | 118 | 20 | 216 (118 blanks + 98 next-ayah) | Verified |
| **Total Surat Hud** | **1 - 123** | **123 ayahs** | **21 nodes** | **225 activities** | **Verified** |

---

# Surah 12: Yusuf

## File Path for Surat Yusuf (Distributed across Ajzaa 12 and 13)
```
quran_oasis/
├── juz_12/   # Yusuf (1 - 52) [9 nodes, 95 activities]
└── juz_13/   # Yusuf (53 - 111) [10 nodes, 108 activities]
```

## Statistics for Surat Yusuf (12)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 12 (juz_12)** | 1 - 52 | 52 | 9 | 95 (52 blanks + 43 next-ayah) | Verified |
| **Juz 13 (juz_13)** | 53 - 111 | 59 | 10 | 108 (59 blanks + 49 next-ayah) | Verified |
| **Total Surat Yusuf** | **1 - 111** | **111 ayahs** | **19 nodes** | **203 interactive activities** | **Verified** |

---

# Surah 13: Ar-Ra'd

## File Path for Surat Ar-Ra'd (Entirely within Juz 13)
```
quran_oasis/
└── juz_13/   # Ar-Ra'd (1 - 43) [8 nodes, 78 activities]
```

## Statistics for Surat Ar-Ra'd (13)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 13 (juz_13)** | 1 - 43 | 43 | 8 | 78 (43 blanks + 35 next-ayah) | Verified |
| **Total Surat Ar-Ra'd** | **1 - 43** | **43 ayahs** | **8 nodes** | **78 activities** | **Verified** |

---

# Surah 14: Ibrahim

## File Path for Surat Ibrahim (Entirely within Juz 13)
```
quran_oasis/
└── juz_13/   # Ibrahim (1 - 52) [9 nodes, 95 activities]
```

## Statistics for Surat Ibrahim (14)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 13 (juz_13)** | 1 - 52 | 52 | 9 | 95 (52 blanks + 43 next-ayah) | Verified |
| **Total Surat Ibrahim** | **1 - 52** | **52 ayahs** | **9 nodes** | **95 activities** | **Verified** |

---

# Surah 15: Al-Hijr

## File Path for Surat Al-Hijr (Entirely within Juz 14)
```
quran_oasis/
└── juz_14/   # Al-Hijr (1 - 99) [17 nodes, 181 activities]
```

## Statistics for Surat Al-Hijr (15)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 14 (juz_14)** | 1 - 99 | 99 | 17 | 181 (99 blanks + 82 next-ayah) | Verified |
| **Total Surat Al-Hijr** | **1 - 99** | **99 ayahs** | **17 nodes** | **181 activities** | **Verified** |

---

# Surah 16: An-Nahl

## File Path for Surat An-Nahl (Entirely within Juz 14)
```
quran_oasis/
└── juz_14/   # An-Nahl (1 - 128) [22 nodes, 234 activities]
```

## Statistics for Surat An-Nahl (16)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 14 (juz_14)** | 1 - 128 | 128 | 22 | 234 (128 blanks + 106 next-ayah) | Verified |
| **Total Surat An-Nahl** | **1 - 128** | **128 ayahs** | **22 nodes** | **234 activities** | **Verified** |

---

# Surah 17: Al-Isra

## File Path for Surat Al-Isra' (Entirely within Juz 15)
```
quran_oasis/
└── juz_15/   # Al-Isra' (1 - 111) [20 nodes, 202 activities]
```

## Statistics for Surat Al-Isra' (17)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 15 (juz_15)** | 1 - 111 | 111 | 20 | 202 (111 blanks + 91 next-ayah) | Verified |
| **Total Surat Al-Isra'** | **1 - 111** | **111 ayahs** | **20 nodes** | **202 activities** | **Verified** |

---

# Surah 18: Al-Kahf

## File Path for Surat Al-Kahf (Distributed across Ajzaa 15 and 16)
```
quran_oasis/
├── juz_15/   # Al-Kahf (1 - 74) [13 nodes, 135 activities]
└── juz_16/   # Al-Kahf (75 - 110) [6 nodes, 66 activities]
```

## Statistics for Surat Al-Kahf (18)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 15 (juz_15)** | 1 - 74 | 74 | 13 | 135 (74 blanks + 61 next-ayah) | Verified |
| **Juz 16 (juz_16)** | 75 - 110 | 36 | 6 | 66 (36 blanks + 30 next-ayah) | Verified |
| **Total Surat Al-Kahf** | **1 - 110** | **110 ayahs** | **19 nodes** | **201 activities** | **Verified** |

---

# Surah 19: Maryam

## File Path for Surat Maryam (Entirely within Juz 16)
```
quran_oasis/
└── juz_16/   # Maryam (1 - 98) [17 nodes, 179 activities]
```

## Statistics for Surat Maryam (19)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 16 (juz_16)** | 1 - 98 | 98 | 17 | 179 (98 blanks + 81 next-ayah) | Verified |
| **Total Surat Maryam** | **1 - 98** | **98 ayahs** | **17 nodes** | **179 activities** | **Verified** |

---

# Surah 20: Taha

## File Path for Surat Ta-Ha (Entirely within Juz 16)
```
quran_oasis/
└── juz_16/   # Ta-Ha (1 - 135) [23 nodes, 247 activities]
```

## Statistics for Surat Ta-Ha (20)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 16 (juz_16)** | 1 - 135 | 135 | 23 | 247 (135 blanks + 112 next-ayah) | Verified |
| **Total Surat Ta-Ha** | **1 - 135** | **135 ayahs** | **23 nodes** | **247 activities** | **Verified** |

---

# Surah 21: Al-Anbiya

## File Path for Surat Al-Anbiya' (Entirely within Juz 17)
```
quran_oasis/
└── juz_17/   # Al-Anbiya' (1 - 112) [19 nodes, 205 activities]
```

## Statistics for Surat Al-Anbiya' (21)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 17 (juz_17)** | 1 - 112 | 112 | 19 | 205 (112 blanks + 93 next-ayah) | Verified |
| **Total Surat Al-Anbiya'** | **1 - 112** | **112 ayahs** | **19 nodes** | **205 activities** | **Verified** |

---

# Surah 22: Al-Hajj

## File Path for Surat Al-Hajj (Entirely within Juz 17)
```
quran_oasis/
└── juz_17/   # Al-Hajj (1 - 78) [14 nodes, 142 activities]
```

## Statistics for Surat Al-Hajj (22)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 17 (juz_17)** | 1 - 78 | 78 | 14 | 142 (78 blanks + 64 next-ayah) | Verified |
| **Total Surat Al-Hajj** | **1 - 78** | **78 ayahs** | **14 nodes** | **142 activities** | **Verified** |

---

# Surah 23: Al-Mu'minun

## File Path for Surat Al-Mu'minun (Entirely within Juz 18)
```
quran_oasis/
└── juz_18/   # Al-Mu'minun (1 - 118) [20 nodes, 216 activities]
```

## Statistics for Surat Al-Mu'minun (23)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 18 (juz_18)** | 1 - 118 | 118 | 20 | 216 (118 blanks + 98 next-ayah) | Verified |
| **Total Surat Al-Mu'minun** | **1 - 118** | **118 ayahs** | **20 nodes** | **216 activities** | **Verified** |

---

# Surah 24: An-Nur

## File Path for Surat An-Nur (Entirely within Juz 18)
```
quran_oasis/
└── juz_18/   # An-Nur (1 - 64) [11 nodes, 117 activities]
```

## Statistics for Surat An-Nur (24)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 18 (juz_18)** | 1 - 64 | 64 | 11 | 117 (64 blanks + 53 next-ayah) | Verified |
| **Total Surat An-Nur** | **1 - 64** | **64 ayahs** | **11 nodes** | **117 activities** | **Verified** |

---

# Surah 25: Al-Furqan

## File Path for Surat Al-Furqan (Distributed across Ajzaa 18 and 19)
```
quran_oasis/
├── juz_18/   # Al-Furqan (1 - 20) [4 nodes, 36 activities]
└── juz_19/   # Al-Furqan (21 - 77) [10 nodes, 104 activities]
```

## Statistics for Surat Al-Furqan (25)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 18 (juz_18)** | 1 - 20 | 20 | 4 | 36 (20 blanks + 16 next-ayah) | Verified |
| **Juz 19 (juz_19)** | 21 - 77 | 57 | 10 | 104 (57 blanks + 47 next-ayah) | Verified |
| **Total Surat Al-Furqan** | **1 - 77** | **77 ayahs** | **14 nodes** | **140 activities** | **Verified** |

---

# Ash-Shu'ara' (Surah 26: Ash-Shu'ara)

## File Path for Surat Ash-Shu'ara' (Entirely within Juz 19)
```
quran_oasis/
└── juz_19/   # Ash-Shu'ara' (1 - 227) [41 nodes, 413 activities]
```

## Statistics for Surat Ash-Shu'ara' (26)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 19 (juz_19)** | 1 - 227 | 227 | 41 | 413 (227 blanks + 186 next-ayah) | Verified |
| **Total Surat Ash-Shu'ara'** | **1 - 227** | **227 ayahs** | **41 nodes** | **413 activities** | **Verified** |

---

# Surah 27: An-Naml

## File Path for Surat An-Naml (Distributed across Ajzaa 19 and 20)
```
quran_oasis/
├── juz_19/   # An-Naml (1 - 55) [10 nodes, 100 activities]
└── juz_20/   # An-Naml (56 - 93) [7 nodes, 69 activities]
```

## Statistics for Surat An-Naml (27)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 19 (juz_19)** | 1 - 55 | 55 | 10 | 100 (55 blanks + 45 next-ayah) | Verified |
| **Juz 20 (juz_20)** | 56 - 93 | 38 | 7 | 69 (38 blanks + 31 next-ayah) | Verified |
| **Total Surat An-Naml** | **1 - 93** | **93 ayahs** | **17 nodes** | **169 activities** | **Verified** |

---

# Surah 28: Al-Qasas

## File Path for Surat Al-Qasas (Entirely within Juz 20)
```
quran_oasis/
└── juz_20/   # Al-Qasas (1 - 88) [15 nodes, 161 activities]
```

## Statistics for Surat Al-Qasas (28)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 20 (juz_20)** | 1 - 88 | 88 | 15 | 161 (88 blanks + 73 next-ayah) | Verified |
| **Total Surat Al-Qasas** | **1 - 88** | **88 ayahs** | **15 nodes** | **161 activities** | **Verified** |

---

# Surah 29: Al-Ankabut

## File Path for Surat Al-'Ankabut (Distributed across Ajzaa 20 and 21)
```
quran_oasis/
├── juz_20/   # Al-'Ankabut (1 - 45) [9 nodes, 80 activities]
└── juz_21/   # Al-'Ankabut (46 - 69) [5 nodes, 43 activities]
```

## Statistics for Surat Al-'Ankabut (29)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 20 (juz_20)** | 1 - 45 | 45 | 9 | 80 (44 blanks + 36 next-ayah) | Verified |
| **Juz 21 (juz_21)** | 46 - 69 | 24 | 5 | 43 (24 blanks + 19 next-ayah) | Verified |
| **Total Surat Al-'Ankabut** | **1 - 69** | **69 ayahs** | **14 nodes** | **123 activities** | **Verified** |

---

# Surah 30: Ar-Rum

## File Path for Surat Ar-Rum (Entirely within Juz 21)
```
quran_oasis/
└── juz_21/   # Ar-Rum (1 - 60) [11 nodes, 108 activities]
```

## Statistics for Surat Ar-Rum (30)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 21 (juz_21)** | 1 - 60 | 60 | 11 | 108 (59 blanks + 49 next-ayah) | Verified |
| **Total Surat Ar-Rum** | **1 - 60** | **60 ayahs** | **11 nodes** | **108 interactive activities** | **Verified** |

---

# Surah 31: Luqman

## File Path for Surat Luqman (Entirely within Juz 21)
```
quran_oasis/
└── juz_21/   # Luqman (1 - 34) [6 nodes, 62 activities]
```

## Statistics for Surat Luqman (31)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 21 (juz_21)** | 1 - 34 | 34 | 6 | 62 (34 blanks + 28 next-ayah) | Verified |
| **Total Surat Luqman** | **1 - 34** | **34 ayahs** | **6 nodes** | **62 activities** | **Verified** |

---

# Surah 32: As-Sajdah

## File Path for Surat As-Sajdah (Entirely within Juz 21)
```
quran_oasis/
└── juz_21/   # As-Sajdah (1 - 30) [6 nodes, 53 activities]
```

## Statistics for Surat As-Sajdah (32)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + NextAyah) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 21 (juz_21)** | 1 - 30 | 30 | 6 | 53 (29 blanks + 24 next-ayah) | Verified |
| **Total Surat As-Sajdah** | **1 - 30** | **30 ayahs** | **6 nodes** | **53 activities** | **Verified** |

---

# Surah 33: Al-Ahzab

## File Path for Surat Al-Ahzab
```
quran_oasis/
├── juz_21/   # Al-Ahzab (1 - 30) [6 nodes, 54 activities]
└── juz_22/   # Al-Ahzab (31 - 73) [9 nodes, 77 activities]
```

## Statistics for Surat Al-Ahzab (33)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 21 (juz_21)** | 1 - 30 | 30 | 6 | 54 (30 blanks + 24 next-ayah) | Verified |
| **Juz 22 (juz_22)** | 31 - 73 | 43 | 9 | 77 (43 blanks + 34 next-ayah) | Verified |
| **Total Surat Al-Ahzab** | **1 - 73** | **73 ayahs** | **15 nodes** | **131 activities** | **Verified** |

---

# Surah 34: Saba

## File Path for Surat Saba' (Entirely within Juz 22)
```
quran_oasis/
└── juz_22/   # Saba' (1 - 54) [11 nodes, 97 activities]
```

## Statistics for Surat Saba' (34)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 22 (juz_22)** | 1 - 54 | 54 | 11 | 97 (54 blanks + 43 next-ayah) | Verified |
| **Total Surat Saba'** | **1 - 54** | **54 ayahs** | **11 nodes** | **97 activities** | **Verified** |

---

# Surah 35: Fatir

## File Path for Surat Fatir (Entirely within Juz 22)
```
quran_oasis/
└── juz_22/   # Fatir (1 - 45) [9 nodes, 81 activities]
```

## Statistics for Surat Fatir (35)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 22 (juz_22)** | 1 - 45 | 45 | 9 | 81 (45 blanks + 36 next-ayah) | Verified |
| **Total Surat Fatir** | **1 - 45** | **45 ayahs** | **9 nodes** | **81 activities** | **Verified** |

---

# Surah 36: Ya-Sin

## File Path for Surat Ya-Sin
```
quran_oasis/
├── juz_22/   # Ya-Sin (1 - 27) [5 nodes, 48 activities]
└── juz_23/   # Ya-Sin (28 - 83) [10 nodes, 102 activities]
```

## Statistics for Surat Ya-Sin (36)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 22 (juz_22)** | 1 - 27 | 27 | 5 | 48 (26 blanks + 22 next-ayah) | Verified |
| **Juz 23 (juz_23)** | 28 - 83 | 56 | 10 | 102 (56 blanks + 46 next-ayah) | Verified |
| **Total Surat Ya-Sin** | **1 - 83** | **83 ayahs** | **15 nodes** | **150 activities** | **Verified** |

---

# Surah 37: As-Saffat

## File Path for Surat As-Saffat (Entirely within Juz 23)
```
quran_oasis/
└── juz_23/   # As-Saffat (1 - 182) [33 nodes, 331 activities]
```

## Statistics for Surat As-Saffat (37)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 23 (juz_23)** | 1 - 182 | 182 | 33 | 331 (182 blanks + 149 next-ayah) | Verified |
| **Total Surat As-Saffat** | **1 - 182** | **182 ayahs** | **33 nodes** | **331 activities** | **Verified** |

---

# Surah 38: Sad

## File Path for Surat Sad (Entirely within Juz 23)
```
quran_oasis/
└── juz_23/   # Sad (1 - 88) [16 nodes, 160 activities]
```

## Statistics for Surat Sad (38)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 23 (juz_23)** | 1 - 88 | 88 | 16 | 160 (88 blanks + 72 next-ayah) | Verified |
| **Total Surat Sad** | **1 - 88** | **88 ayahs** | **16 nodes** | **160 activities** | **Verified** |

---

# Surah 39: Az-Zumar

## File Path for Surat Az-Zumar
```
quran_oasis/
├── juz_23/   # Az-Zumar (1 - 31) [6 nodes, 56 activities]
└── juz_24/   # Az-Zumar (32 - 75) [9 nodes, 79 activities]
```

## Statistics for Surat Az-Zumar (39)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 23 (juz_23)** | 1 - 31 | 31 | 6 | 56 (31 blanks + 25 next-ayah) | Verified |
| **Juz 24 (juz_24)** | 32 - 75 | 44 | 9 | 79 (44 blanks + 35 next-ayah) | Verified |
| **Total Surat Az-Zumar** | **1 - 75** | **75 ayahs** | **15 nodes** | **135 activities** | **Verified** |

---

# Surah 40: Ghafir

## File Path for Surat Ghafir (Entirely within Juz 24)
```
quran_oasis/
└── juz_24/   # Ghafir (1 - 85) [15 nodes, 155 activities]
```

## Statistics for Surat Ghafir (40)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 24 (juz_24)** | 1 - 85 | 85 | 15 | 155 (85 blanks + 70 next-ayah) | Verified |
| **Total Surat Ghafir** | **1 - 85** | **85 ayahs** | **15 nodes** | **155 activities** | **Verified** |

---

# Surah 41: Fussilat

## File Path for Surat Fussilat
```
quran_oasis/
├── juz_24/   # Fussilat (1 - 46) [9 nodes, 82 activities]
└── juz_25/   # Fussilat (47 - 54) [4 nodes, 36 activities]
```

## Statistics for Surat Fussilat (41)
| Juz | Ayah Range | Ayahs | Nodes | Activities (FITB + Sequence) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Juz 24 (juz_24)** | 1 - 46 | 46 | 9 | 82 (45 blanks + 37 next-ayah) | Verified |
| **Juz 25 (juz_25)** | 47 - 54 | 8 | 4 | 36 (24 blanks + 12 next-ayah) | Verified |
| **Total Surat Fussilat** | **1 - 54** | **54 ayahs** | **13 nodes** | **118 activities** | **Verified** |

---

## Summary of all 30 ajzaa (Juz 01 - Juz 30)

| Juz # | Included Surahs | Nodes | Interactive Activities | Completion & Verification |
| :---: | :--- | :---: | :---: | :---: |
| **Juz 01** | Al-Fatihah (1-7), Al-Baqarah (1-141) | 30 | 264 | Complete |
| **Juz 02** | Al-Baqarah (142-252) | 24 | 198 | Complete |
| **Juz 03** | Al-Baqarah (253-286), Al 'Imran (1-92) | 26 | 226 | Complete |
| **Juz 04** | Al 'Imran (93-200), An-Nisa' (1-23) | 27 | 235 | Complete |
| **Juz 05** | An-Nisa' (24-147) | 25 | 223 | Complete |
| **Juz 06** | An-Nisa' (148-176), Al-Ma'idah (1-81) | 23 | 197 | Complete |
| **Juz 07** | Al-Ma'idah (82-120), Al-An'am (1-110) | 27 | 271 | Complete |
| **Juz 08** | Al-An'am (111-165), Al-A'raf (1-87) | 24 | 260 | Complete |
| **Juz 09** | Al-A'raf (88-206), Al-Anfal (1-40) | 27 | 291 | Complete |
| **Juz 10** | Al-Anfal (41-75), At-Tawbah (1-92) | 22 | 232 | Complete |
| **Juz 11** | At-Tawbah (93-129), Yunus (1-109), Hud (1-5) | 27 | 275 | Complete |
| **Juz 12** | Hud (6-123), Yusuf (1-52) | 29 | 311 | Complete |
| **Juz 13** | Yusuf (53-111), Ar-Ra'd (1-43), Ibrahim (1-52) | 27 | 281 | Complete |
| **Juz 14** | Al-Hijr (1-99), An-Nahl (1-128) | 39 | 415 | Complete |
| **Juz 15** | Al-Isra' (1-111), Al-Kahf (1-74) | 33 | 337 | Complete |
| **Juz 16** | Al-Kahf (75-110), Maryam (1-98), Ta-Ha (1-135) | 46 | 492 | Complete |
| **Juz 17** | Al-Anbiya' (1-112), Al-Hajj (1-78) | 33 | 347 | Complete |
| **Juz 18** | Al-Mu'minun (1-118), An-Nur (1-64), Al-Furqan (1-20) | 35 | 369 | Complete |
| **Juz 19** | Al-Furqan (21-77), Ash-Shu'ara' (1-227), An-Naml (1-55) | 61 | 617 | Complete |
| **Juz 20** | An-Naml (56-93), Al-Qasas (1-88), Al-'Ankabut (1-45) | 31 | 310 | Complete |
| **Juz 21** | Al-'Ankabut (46-69), Ar-Rum (1-60), Luqman (1-34), As-Sajdah (1-30), Al-Ahzab (1-30) | 34 | 320 | Complete |
| **Juz 22** | Al-Ahzab (31-73), Saba' (1-54), Fatir (1-45), Ya-Sin (1-27) | 34 | 303 | Complete |
| **Juz 23** | Ya-Sin (28-83), As-Saffat (1-182), Sad (1-88), Az-Zumar (1-31) | 65 | 649 | Complete |
| **Juz 24** | Az-Zumar (32-75), Ghafir (1-85), Fussilat (1-46) | 33 | 316 | Complete |
| **Juz 25** | Fussilat (47-54), Ash-Shura (1-53), Az-Zukhruf (1-89), Ad-Dukhan (1-59), Al-Jathiyah (1-37) | 42 | 450 | Complete |
| **Juz 26** | Al-Ahqaf (1-35), Muhammad (1-38), Al-Fath (1-29), Al-Hujurat (1-18), Qaf (1-45) | 35 | 450 | Complete |
| **Juz 27** | Adh-Dhariyat (1-60), At-Tur (1-49), An-Najm (1-62), Al-Qamar (1-55), Ar-Rahman (1-78), Al-Waqi'ah (1-96), Al-Hadid (1-29) | 45 | 979 | Complete |
| **Juz 28** | Al-Mujadilah (1-22) to At-Tahrim (1-12) [9 surahs] | 41 | 759 | Complete |
| **Juz 29** | Al-Mulk (1-30) to Al-Mursalat (1-50) [11 surahs] | 84 | 1,214 | Complete |
| **Juz 30** | An-Naba' (1-40) to An-Nas (1-6) [37 surahs] | 108 | 1,542 | Complete |
| **Complete Grand Total** | **Complete Noble Mushaf (114 surahs / 6,236 ayahs)** | **1,137 nodes** | **13,133 activities** | **Verified** |
