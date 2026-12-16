// Builds two datasets from the Quran.com API (api.quran.com/api/v4), verbatim, with their source:
//
//   node scripts/build_quran_com_data.cjs
//
// 1. quran_tafseer/tafseer_muyassar/: Al-Tafsir al-Muyassar (King Fahd Glorious Quran Printing
//    Complex), Quran.com resource 16 (ar-tafsir-muyassar). Where one explanation covers several
//    ayahs, the first ayah holds the text and the others point to it with "same_as".
// 2. quran_word_by_word/: the English word-by-word meanings and transliteration of Quran.com.
//    (Quran.com publishes word meanings in English only; no German or Russian word meanings here.)
//
// The texts are not covered by this repository's license; they keep their owners' terms.
// Code license: MIT (scripts/LICENSE).
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const API = 'https://api.quran.com/api/v4';
const AYAHS = [7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6];
const pad = (n) => String(n).padStart(3, '0');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (html) => String(html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').trim();

async function getJson(url) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } catch (e) {
      if (i > 4) throw new Error(`${url}: ${e.message}`);
      await sleep(1500 * (i + 1));
    }
  }
}

async function tafsir() {
  const dir = path.join(ROOT, 'quran_tafseer', 'tafseer_muyassar');
  fs.mkdirSync(path.join(dir, 'surahs'), { recursive: true });
  const meta = (await getJson(`${API}/resources/tafsirs`)).tafsirs.find((t) => t.id === 16);
  let groups = 0, texts = 0;
  for (let s = 1; s <= 114; s++) {
    const j = await getJson(`${API}/tafsirs/16/by_chapter/${s}?per_page=300`);
    const byAyah = {};
    for (const t of j.tafsirs) byAyah[+t.verse_key.split(':')[1]] = clean(t.text);
    const ayahs = [];
    let start = null;
    for (let a = 1; a <= AYAHS[s - 1]; a++) {
      if (byAyah[a]) { ayahs.push({ ayah: a, text: byAyah[a] }); start = a; texts++; }
      else { ayahs.push({ ayah: a, text: null, same_as: `${s}:${start}` }); groups++; }
    }
    fs.writeFileSync(path.join(dir, 'surahs', `${pad(s)}.json`), JSON.stringify({
      surah: s,
      source: 'Al-Tafsir al-Muyassar — King Fahd Glorious Quran Printing Complex; text as published by Quran.com (resource 16, ar-tafsir-muyassar)',
      ayahs,
    }, null, 1) + '\n');
    await sleep(150);
  }
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({
    name: 'التفسير الميسر',
    name_en: 'Al-Tafsir al-Muyassar',
    author: 'نخبة من العلماء — مجمع الملك فهد لطباعة المصحف الشريف',
    source: 'Quran.com API v4, tafsir resource 16 (ar-tafsir-muyassar)',
    source_slug: meta && meta.slug,
    fetchedAt: new Date().toISOString(),
    note: 'Text kept exactly as published (HTML tags removed). Where one explanation covers several ayahs, the first ayah holds the text and the others carry "same_as". Not covered by this repository\'s license.',
    surahs: 114,
    ayahs: 6236,
    ayahs_with_text: texts,
    ayahs_sharing_text: groups,
    files: 'surahs/001.json … surahs/114.json',
  }, null, 1) + '\n');
  console.log(`Tafsir al-Muyassar: ${texts} explanations, ${groups} ayahs sharing the previous one`);
}

async function words() {
  const dir = path.join(ROOT, 'quran_word_by_word');
  fs.mkdirSync(path.join(dir, 'surahs'), { recursive: true });
  let total = 0;
  for (let s = 1; s <= 114; s++) {
    const verses = [];
    for (let page = 1; ; page++) {
      const j = await getJson(`${API}/verses/by_chapter/${s}?words=true&word_fields=text_uthmani&word_translation_language=en&per_page=50&page=${page}`);
      for (const v of j.verses) {
        const ws = v.words.filter((w) => w.char_type_name === 'word');
        total += ws.length;
        verses.push({
          key: v.verse_key,
          words: ws.map((w) => ({ position: w.position, text_uthmani: w.text_uthmani, meaning_en: w.translation && w.translation.text, transliteration: w.transliteration && w.transliteration.text })),
        });
      }
      if (!j.pagination.next_page) break;
      await sleep(150);
    }
    fs.writeFileSync(path.join(dir, 'surahs', `${pad(s)}.en.json`), JSON.stringify({
      surah: s,
      language: 'en',
      source: 'Quran.com word-by-word (English meaning and transliteration), API v4',
      ayahs: verses,
    }) + '\n');
    await sleep(150);
  }
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({
    name: 'معاني كلمات القرآن كلمة كلمة',
    name_en: 'Quran word by word',
    source: 'Quran.com API v4 (words, English word translation and transliteration)',
    fetchedAt: new Date().toISOString(),
    languages: ['en'],
    note: 'English meanings and transliteration exactly as published by Quran.com. The Arabic word text is Quran.com\'s Uthmani text. Quran.com does not publish German or Russian word meanings, so there are none here. Not covered by this repository\'s license.',
    surahs: 114,
    words: total,
    files: 'surahs/001.en.json … surahs/114.en.json',
  }, null, 1) + '\n');
  console.log(`Word by word: ${total} words`);
}

(async () => {
  const only = process.argv[2];
  if (!only || only === 'tafsir') await tafsir();
  if (!only || only === 'words') await words();
})().catch((e) => { console.error('build failed:', e.message); process.exit(1); });
