// Refreshes sources/islamhouse/ from the QuranEnc.com and HadeethEnc.com APIs, verbatim.
//
//   node scripts/refresh_islamhouse.cjs
//
// Terms (IslamHouse.com): the texts are kept exactly as published, with their source (and the
// QuranEnc translation name and version) next to the data. They are never edited, shortened,
// reworded or machine-translated. Code license: MIT (scripts/LICENSE).
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'sources', 'islamhouse');
// QuranEnc translations kept here (QuranEnc lists no Russian translation at the moment).
const QE_KEYS = ['english_saheeh', 'german_bubenheim'];
// HadeethEnc languages kept here; a new language starts from the hadith list of en.json.
const HE_LANGS = ['en', 'ru', 'de'];

async function getJson(url) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url);
      if (r.status === 404) return null; // not published (e.g. a hadith not yet translated into this language)
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } catch (e) {
      if (i > 4) throw e;
      await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
    }
  }
}

async function refreshQuranEnc(QE_KEY) {
  const list = await getJson('https://quranenc.com/api/v1/translations/list');
  const meta = list.translations.find((t) => t.key === QE_KEY);
  if (!meta) throw new Error(`QuranEnc has no ${QE_KEY}`);
  const ayahs = {};
  for (let s = 1; s <= 114; s++) {
    const j = await getJson(`https://quranenc.com/api/v1/translation/sura/${QE_KEY}/${s}`);
    for (const a of j.result) ayahs[`${a.sura}:${a.aya}`] = a.footnotes ? { t: a.translation, f: a.footnotes } : { t: a.translation };
  }
  if (Object.keys(ayahs).length !== 6236) throw new Error('QuranEnc ayah count is not 6236');
  const out = {
    source: `Source: QuranEnc.com — ${meta.title}, v${meta.version}`,
    url: `https://quranenc.com/${meta.language_iso_code || 'en'}/browse/${QE_KEY}`,
    key: QE_KEY,
    title: meta.title,
    version: meta.version,
    last_update: meta.last_update,
    fetchedAt: new Date().toISOString(),
    note: 'Text kept exactly as published by QuranEnc.com. Do not edit, translate, summarize or regenerate.',
    ayahs,
  };
  fs.writeFileSync(path.join(DIR, 'quranenc', `${QE_KEY}.json`), JSON.stringify(out) + '\n');
  console.log(`QuranEnc ${meta.title} v${meta.version}: ${Object.keys(ayahs).length} ayahs`);
}

async function refreshHadeethEnc(lang) {
  const file = path.join(DIR, 'hadeethenc', `${lang}.json`);
  const cur = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, 'utf8'))
    : (() => {
        const en = JSON.parse(fs.readFileSync(path.join(DIR, 'hadeethenc', 'en.json'), 'utf8'));
        return { ...en, language: lang, items: en.items.map((it) => ({ lesson: it.lesson, id: it.id })) };
      })();
  let changed = 0;
  const items = [];
  const missing = [];
  for (const it of cur.items) {
    const h = await getJson(`https://hadeethenc.com/api/v1/hadeeths/one/?language=${lang}&id=${it.id}`);
    if (!h || !h.hadeeth) {
      missing.push(it.lesson);
      continue;
    }
    const next = {
      lesson: it.lesson,
      id: it.id,
      url: `https://hadeethenc.com/${lang}/browse/hadith/${it.id}`,
      source: 'Source: HadeethEnc.com',
      title: h.title,
      hadeeth: h.hadeeth,
      attribution: h.attribution,
      grade: h.grade,
      explanation: h.explanation,
      hints: h.hints || [],
      words_meaning: h.words_meaning || [],
    };
    if (JSON.stringify(next) !== JSON.stringify(it)) changed++;
    items.push(next);
  }
  const out = { ...cur, fetchedAt: new Date().toISOString(), items };
  if (missing.length) out.not_on_hadeethenc = missing; // lessons whose hadith HadeethEnc has not published in this language
  else delete out.not_on_hadeethenc;
  fs.writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
  console.log(`HadeethEnc (${lang}): ${items.length} items, ${changed} changed${missing.length ? `, ${missing.length} not published` : ''}`);
}

(async () => {
  for (const key of QE_KEYS) await refreshQuranEnc(key);
  for (const lang of HE_LANGS) await refreshHadeethEnc(lang);
})().catch((e) => {
  console.error('refresh failed:', e.message);
  process.exit(1);
});
