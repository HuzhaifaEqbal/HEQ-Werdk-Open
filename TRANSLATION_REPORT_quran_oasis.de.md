# German Translation Report — Batch 6 (`quran_oasis/`)

- **Target Language:** German (`de`)
- **Branch:** `translation-de` (local-only; `main` and remote untouched)
- **Scope:** Full `quran_oasis/` curriculum (`1,143` memorization node `.de.json` files across `juz_01`–`juz_30`, `manifest.de.json`, `README.de.md`, `RECOMMENDED_ALGORITHMS.de.md`, `STRUCTURE_MAP.de.md`)
- **Files Created:** 1,147 (`1,144` `.de.json` + `3` `.de.md`)
- **Modified Original Files:** `0` (verified via `git diff --name-only`)
- **Validation (`scripts/check_de.py` / `run_check_de.js`):** **0 errors**

---

## 1. Translation Scope & Preservation Rules

- **Memorization Nodes (`juz_01`–`juz_30`, 1,143 files):** Only the `"title"` field was translated into German (`789` template titles `Sure <Name> – Verse <FROM>–<TO>` + `354` descriptive thematic titles). All `nodeId`, `surahId`, `ayahStart`, `ayahEnd`, `activities` (including Arabic Quranic word options and `missingWordPosition`), and `tutorContext` fields remain strictly byte-identical to the Arabic source.
- **Manifest & Guides:** `manifest.de.json`, `README.de.md`, `RECOMMENDED_ALGORITHMS.de.md`, and `STRUCTURE_MAP.de.md` (with 0 remaining Arabic lines) translated into clear Standard German.
- **Source Slip Noted:** `juz_29/node_072_03.json` had `سورة نوح` in the Arabic title for Surah 72 (`al-Dschinn`); translated accurately as `Sure Al-Dschinn`.

---

## 2. German Quran Oasis Glossary

| Arabic Term | German Term |
| :--- | :--- |
| واحة القرآن الكريم | Koran-Oase |
| جزء (جُزْء) | Dschuzʾ |
| سورة / آية | Sure / Vers (Āya) |
| عقدة حفظ | Hifz-Knoten (Mikro-Hifz-Knoten) |
| ملء الفراغات | Lückentext |
| تخمين الآية التالية | Nächster Vers |
| الرسم العثماني | Uthmānī-Schrift |
| ممنوع البعثرة مطلقاً | Streng ohne Wortvertauschung |
