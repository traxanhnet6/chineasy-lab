// Xuất dữ liệu app ra JSON cho trình dựng video (tools-video/render.py).
// Chạy: node tools-video/dump-data.mjs  → ghi tools-video/data.json
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'chineasylab-video-'));

function loadAsEsm(rel, name, rewrites) {
  let src = readFileSync(join(root, rel), 'utf8');
  if (rewrites) for (const [from, to] of rewrites) src = src.split(from).join(to);
  const p = join(tmp, name);
  writeFileSync(p, src);
  return import('file://' + p);
}

await loadAsEsm('src/i18n/meanings.js', 'meanings.mjs');
await loadAsEsm('src/data/script.js', 'script.mjs');
const vocab = await loadAsEsm('src/data/vocab.js', 'vocab.mjs', [
  ["from '../i18n/meanings'", "from './meanings.mjs'"],
  ["from './script'", "from './script.mjs'"],
]);
await loadAsEsm('src/data/quiz.js', 'quiz.mjs');
const hsk = await loadAsEsm('src/data/hsk.js', 'hsk.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
]);
const pinyin = await loadAsEsm('src/data/pinyin.js', 'pinyin.mjs');
const films = await loadAsEsm('src/data/films.js', 'films.mjs');

const words = vocab.VOCAB.map((w) => ({
  id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning,
  topic: w.topic, icon: w.icon, hsk: hsk.hskOf(w),
  example: w.example || { zh: '', pinyin: '', vi: '' },
}));

const out = {
  initials: pinyin.INITIALS,
  finals: pinyin.FINALS,
  toneChart: pinyin.TONE_CHART,
  toneBank: pinyin.TONE_BANK,
  tongueByInitial: pinyin.TONGUE_BY_INITIAL,
  aspirated: pinyin.ASPIRATED,
  tongueDesc: pinyin.TONGUE_DESC,
  words,
  films: films.FILMS,
};

writeFileSync(join(root, 'tools-video/data.json'), JSON.stringify(out, null, 1));
console.log('data.json:', words.length, 'tu,', out.initials.length, 'thanh mau,', out.finals.length, 'van mau,', out.films.length, 'phim');
