// Replaces the [[quran-meaning:S:A]] and [[hadith-translation:nawawi_40_NN]] markers in our
// translated files with the IslamHouse texts kept in sources/islamhouse/, word for word, with the
// source written right after each text (IslamHouse.com terms).
//
//   node scripts/resolve_islamhouse_markers.cjs de en
//
// - Quran: QuranEnc.com translation of that language (en: english_saheeh, de: german_bubenheim).
// - Hadith (Forty Nawawi): HadeethEnc.com text of that language, from the hadith of the matching
//   lesson (nawawi_40_NN = lesson hadith_01_NN).
// A marker with no published source text ("?" markers, a hadith HadeethEnc has not translated, or a
// language QuranEnc does not publish) stays as it is. Code license: MIT (scripts/LICENSE).
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'sources', 'islamhouse');
const QE = { en: 'english_saheeh', de: 'german_bubenheim' };
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['de'];

function loadQuran(lang) {
  const key = QE[lang];
  const f = key && path.join(SRC, 'quranenc', `${key}.json`);
  if (!f || !fs.existsSync(f)) return null;
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  return { ayahs: j.ayahs, source: `${j.title}, v${j.version}` };
}

function loadHadith(lang) {
  const f = path.join(SRC, 'hadeethenc', `${lang}.json`);
  if (!fs.existsSync(f)) return null;
  const byLesson = {};
  for (const it of JSON.parse(fs.readFileSync(f, 'utf8')).items) byLesson[it.lesson] = it;
  return byLesson;
}

function quranText(q, ref) {
  const m = ref.match(/^(\d+):(\d+)(?:-(\d+))?$/);
  if (!q || !m) return null;
  const [, s, a, b] = m;
  const parts = [];
  for (let i = +a; i <= +(b || a); i++) {
    const t = q.ayahs[`${s}:${i}`];
    if (!t) return null;
    parts.push(t.t);
  }
  return `${parts.join(' ')} (QuranEnc.com — ${q.source}, ${s}:${b ? `${a}-${b}` : a})`;
}

function hadithText(h, ref, lang) {
  const m = ref.match(/^nawawi_40_(\d+)$/);
  if (!h || !m) return null;
  const it = h[`hadith_01_${m[1].padStart(2, '0')}`];
  if (!it) return null;
  return `${it.hadeeth} (HadeethEnc.com — ${it.url})`;
}

const MARK = /\[\[(quran-meaning|hadith-translation):([^\]]*)\]\]/g;

for (const lang of langs) {
  const q = loadQuran(lang);
  const h = loadHadith(lang);
  let done = 0, left = 0, files = 0;
  const leftKinds = {};
  const walkDir = (d) => {
    for (const f of fs.readdirSync(d)) {
      if (f === '.git' || f === 'node_modules' || f === 'sources' || f === 'reviews') continue;
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) { walkDir(p); continue; }
      if (!f.endsWith(`.${lang}.json`)) continue;
      const raw = fs.readFileSync(p, 'utf8');
      if (!raw.includes('[[')) continue;
      let changed = false;
      const fix = (x) => {
        if (typeof x === 'string') {
          return x.replace(MARK, (all, kind, ref) => {
            const t = kind === 'quran-meaning' ? quranText(q, ref) : hadithText(h, ref, lang);
            if (t == null) { left++; leftKinds[`${kind}:${ref}`] = (leftKinds[`${kind}:${ref}`] || 0) + 1; return all; }
            done++; changed = true;
            // a marker after other words gets a separating space-free bracket already in place
            return t;
          });
        }
        if (Array.isArray(x)) return x.map(fix);
        if (x && typeof x === 'object') { const o = {}; for (const [k, v] of Object.entries(x)) o[k] = fix(v); return o; }
        return x;
      };
      const out = fix(JSON.parse(raw));
      if (!changed) continue;
      const indent = (raw.match(/^[\[{]\r?\n( +)/) || [, '  '])[1].length;
      fs.writeFileSync(p, JSON.stringify(out, null, indent) + (raw.endsWith('\n') ? '\n' : ''));
      files++;
    }
  };
  walkDir(ROOT);
  console.log(`${lang}: ${done} markers filled in ${files} files, ${left} left without a published source`);
  const top = Object.entries(leftKinds).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, n]) => `${k}×${n}`);
  if (top.length) console.log('  left:', top.join(', '));
}
