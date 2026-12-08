// Trích danh sách text cần thu giọng Edge TTS cho Chineasy Lab.
// Chạy: node tools/extract-audio-list.mjs [--level N] [--out path]
// Mặc định: chỉ cấp HSK 1 (thí điểm), ghi tools/audio-list-hsk1.json.
// Mỗi mục: { hash, text, voice, kind, wordIds } — hash = sha256(voice + '\0' + text),
// tên file = 16 ký tự đầu của hash + '.mp3'. Cùng một text + giọng chỉ thu một lần.
// Không sửa dữ liệu gốc, chỉ đọc.
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'chineasylab-audio-list-'));

function loadAsEsm(rel, name, rewrites) {
  let src = readFileSync(join(root, rel), 'utf8');
  if (rewrites) for (const [from, to] of rewrites) src = src.split(from).join(to);
  const p = join(tmp, name);
  writeFileSync(p, src);
  return import('file://' + p);
}

const FEMALE = 'zh-CN-XiaoxiaoNeural';

function audioHash(voice, text) {
  return createHash('sha256').update(voice + '\0' + text, 'utf8').digest('hex');
}

const args = process.argv.slice(2);
let level = 1;
let out = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--level') level = Number(args[++i]);
  if (args[i] === '--out') out = args[++i];
}
if (!out) out = join(root, 'tools', `audio-list-hsk${level}.json`);

const vocabMod = await loadAsEsm('src/i18n/meanings.js', 'meanings.mjs');
await loadAsEsm('src/data/script.js', 'script.mjs');
await loadAsEsm('src/data/quiz.js', 'quiz.mjs');
const vocabMod2 = await loadAsEsm('src/data/vocab.js', 'vocab.mjs', [
  ["from '../i18n/meanings'", "from './meanings.mjs'"],
  ["from './script'", "from './script.mjs'"],
]);
const hskMod = await loadAsEsm('src/data/hsk.js', 'hsk.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
]);

const { VOCAB } = vocabMod2;
const { HSK_LEVELS } = hskMod;
const levelOf = (w) => HSK_LEVELS[w.id] || 3;

const byKey = new Map(); // hash -> { hash, text, voice, kind, wordIds }
function addItem(text, voice, kind, wordId) {
  const t = String(text || '').trim();
  if (!t) return;
  const hash = audioHash(voice, t);
  const cur = byKey.get(hash);
  if (cur) {
    if (wordId && !cur.wordIds.includes(wordId)) cur.wordIds.push(wordId);
    return;
  }
  byKey.set(hash, { hash, text: t, voice, kind, wordIds: wordId ? [wordId] : [] });
}

const words = VOCAB.filter((w) => levelOf(w) === level);
let withExample = 0;
let withoutExample = 0;
for (const w of words) {
  addItem(w.hanzi, FEMALE, 'word', w.id);
  const ex = w.example && w.example.zh ? String(w.example.zh).trim() : '';
  if (ex && ex !== w.hanzi) {
    addItem(ex, FEMALE, 'example', w.id);
    withExample += 1;
  } else {
    withoutExample += 1;
  }
}
const items = [...byKey.values()].sort((a, b) => a.hash.localeCompare(b.hash));
writeFileSync(out, JSON.stringify({ level, voice: FEMALE, generatedAt: new Date().toISOString(), items }, null, 2), 'utf8');

// Thống kê toàn bộ để ước tính: tất cả các cấp, từ + ví dụ (không ghi file).
const allByKey = new Map();
for (const w of VOCAB) {
  allByKey.set(audioHash(FEMALE, w.hanzi), 1);
  const ex = w.example && w.example.zh ? String(w.example.zh).trim() : '';
  if (ex && ex !== w.hanzi) allByKey.set(audioHash(FEMALE, ex), 1);
}
let dialogLines = 0;
try {
  const dlgMod = await loadAsEsm('src/data/dialogs.js', 'dialogs.mjs');
  const dialogs = dlgMod.DIALOGS || dlgMod.default || [];
  for (const d of dialogs) for (const line of d.lines || []) if (line.zh) dialogLines += 1;
} catch (e) {
  dialogLines = -1;
}

console.log(`Cap HSK ${level}: ${words.length} tu (${withExample} co vi du, ${withoutExample} khong co vi du)`);
console.log(`Text duy nhat can thu (cap ${level}): ${items.length} (${items.filter((i) => i.kind === 'word').length} tu + ${items.filter((i) => i.kind === 'example').length} vi du)`);
console.log(`Toan bo app (uoc tinh): ${allByKey.size} text duy nhat (tu + vi du, moi cap)`);
console.log(`Hoi thoai: ${dialogLines >= 0 ? dialogLines + ' cau' : 'khong dem duoc'}`);
console.log(`Da ghi: ${out}`);
