// Kiểm thử độc lập cho Mạng từ — chạy: node test/word-web.mjs
// Không đụng test/run-tests.mjs (đang có agent khác sửa). Khi gộp, đăng ký
// thêm vào test/run-tests.mjs bằng cách import module này theo cùng mẫu
// loadAsEsm (xem dòng đăng ký ở cuối file).
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'chineasylab-wordweb-'));

function loadAsEsm(rel, name, rewrites) {
  let src = readFileSync(join(root, rel), 'utf8');
  if (rewrites) for (const [from, to] of rewrites) src = src.split(from).join(to);
  const p = join(tmp, name);
  writeFileSync(p, src);
  return import('file://' + p);
}

let pass = 0;
let fail = 0;
function check(name, cond) {
  if (cond) { pass += 1; console.log('PASS', name); }
  else { fail += 1; console.log('FAIL', name); }
}

await loadAsEsm('src/data/script.js', 'script.mjs');
await loadAsEsm('src/i18n/meanings.js', 'meanings.mjs');
const vocab = await loadAsEsm('src/data/vocab.js', 'vocab.mjs', [
  ["from '../i18n/meanings'", "from './meanings.mjs'"],
  ["from './script'", "from './script.mjs'"],
]);
await loadAsEsm('src/data/quiz.js', 'quiz.mjs');
const hsk = await loadAsEsm('src/data/hsk.js', 'hsk.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
]);
const ww = await loadAsEsm('src/data/word-web.js', 'word-web.mjs', [
  ["from './vocab'", "from './vocab.mjs'"],
  ["from './hsk'", "from './hsk.mjs'"],
]);

const { VOCAB } = vocab;
const { getRelatedWords, getWordByHanzi, levelColor, levelGroup, layoutWeb,
  nodeSizeFor, wordWebIndexStats, DEFAULT_WEB_LIMIT } = ww;

// 1. Chỉ số quan hệ xây được trên toàn bộ từ vựng.
const t0 = Date.now();
const stats = wordWebIndexStats();
const buildMs = Date.now() - t0;
check('wordweb: chỉ số xây trên toàn bộ từ vựng', stats.words === VOCAB.length && stats.words === 5327);
check('wordweb: xây chỉ số dưới 2 giây', buildMs < 2000);

// 2. Mạng của 爱: có từ liên quan thật, không trùng tâm, không trùng nhau, đủ trường.
const aiWeb = getRelatedWords('爱');
check('wordweb: mạng 爱 trả về 8–14 từ', aiWeb.length >= 8 && aiWeb.length <= DEFAULT_WEB_LIMIT);
check('wordweb: mạng 爱 không chứa từ trung tâm', aiWeb.every((w) => w.hanzi !== '爱'));
check('wordweb: mạng 爱 không trùng nhau',
  new Set(aiWeb.map((w) => w.id)).size === aiWeb.length);
check('wordweb: mạng 爱 đủ trường hanzi/pinyin/meaning/level/relation',
  aiWeb.every((w) => w.hanzi && w.pinyin && w.meaning
    && Number.isInteger(w.level) && w.level >= 1 && w.level <= 6
    && typeof w.relation === 'string' && w.relation.length > 0));
check('wordweb: mạng 爱 toàn từ có trong app',
  aiWeb.every((w) => VOCAB.some((v) => v.id === w.id)));

// 3. Tầng chung chữ: các từ ghép chứa 爱 phải có mặt.
const aiHanzi = aiWeb.map((w) => w.hanzi);
for (const expect of ['爱好', '热爱', '喜爱', '爱情']) {
  check(`wordweb: mạng 爱 có ${expect}`, aiHanzi.includes(expect));
}
check('wordweb: mạng 爱 có ít nhất một quan hệ chung chữ',
  aiWeb.some((w) => w.relation.includes('Chung chữ')));

// 4. Giới hạn limit được tôn trọng; limit 0 → rỗng.
check('wordweb: limit 5 trả tối đa 5 từ', getRelatedWords('爱', 5).length <= 5);
check('wordweb: limit 0 trả rỗng', getRelatedWords('爱', 0).length === 0);
check('wordweb: limit mặc định = 14', getRelatedWords('爱').length <= 14);

// 5. Từ lạ / rỗng → [] chứ không crash.
check('wordweb: từ không có trong app trả rỗng', getRelatedWords('不存在的词').length === 0);
check('wordweb: chuỗi rỗng trả rỗng', getRelatedWords('').length === 0);
check('wordweb: null trả rỗng', getRelatedWords(null).length === 0);
check('wordweb: getWordByHanzi lạ trả null', getWordByHanzi('不存在的词') === null);

// 6. Từ ít quan hệ vẫn trả về hợp lệ (không crash, không trùng).
const rareWeb = getRelatedWords('瀑布');
check('wordweb: từ hiếm vẫn trả danh sách hợp lệ (có thể rỗng)',
  Array.isArray(rareWeb)
  && new Set(rareWeb.map((w) => w.id)).size === rareWeb.length
  && rareWeb.every((w) => w.hanzi !== '瀑布'));

// 7. Màu theo cấp: đúng 3 nhóm, màu khác nhau.
check('wordweb: cấp 1–2 là Tiểu học (xanh lá)',
  levelGroup(1).label === 'Tiểu học' && levelGroup(2).label === 'Tiểu học');
check('wordweb: cấp 3–4 là Trung bình (xanh dương)',
  levelGroup(3).label === 'Trung bình' && levelGroup(4).label === 'Trung bình');
check('wordweb: cấp 5–6 là Nâng cao (cam)',
  levelGroup(5).label === 'Nâng cao' && levelGroup(6).label === 'Nâng cao');
check('wordweb: 3 nhóm có màu nền khác nhau',
  levelColor(1).bg !== levelColor(3).bg
  && levelColor(3).bg !== levelColor(5).bg
  && levelColor(1).bg !== levelColor(5).bg);
check('wordweb: cấp lạ rơi về mặc định', levelGroup(99).label === 'Trung bình');

// 8. Bố cục: nút nằm trong khung, không chồng lên nhau, không chồng tâm.
function layoutOk(words, width, centerHanzi) {
  const lay = layoutWeb(words, width, centerHanzi);
  const nodes = lay.nodes;
  if (nodes.length !== words.length) return false;
  const cx = lay.cx; const cy = lay.cy;
  const centerR = 54; // nửa nút trung tâm (108/2)
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    if (a.x < 0 || a.y < 0 || a.x + a.size > lay.width || a.y + a.size > lay.height) return false;
    const dc = Math.hypot(a.x + a.size / 2 - cx, a.y + a.size / 2 - cy);
    if (dc < centerR + a.size / 2 + 4) return false;
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(
        a.x + a.size / 2 - (b.x + b.size / 2),
        a.y + a.size / 2 - (b.y + b.size / 2),
      );
      if (d < (a.size + b.size) / 2 - 2) return false;
    }
  }
  return true;
}
check('wordweb: bố cục 14 nút (390px) không chồng lấn', layoutOk(aiWeb, 390, '爱'));
check('wordweb: bố cục 14 nút (360px) không chồng lấn', layoutOk(aiWeb, 360, '爱'));
check('wordweb: bố cục ổn định (gọi 2 lần giống nhau)',
  JSON.stringify(layoutWeb(aiWeb, 390, '爱')) === JSON.stringify(layoutWeb(aiWeb, 390, '爱')));
check('wordweb: bố cục 0 nút vẫn hợp lệ',
  layoutWeb([], 390, '爱').nodes.length === 0);
check('wordweb: kích thước nút theo độ dài chữ',
  nodeSizeFor('爱') < nodeSizeFor('喜欢') && nodeSizeFor('喜欢') < nodeSizeFor('爱不释手'));

// 9. Quan hệ nghĩa gần không kéo nhiễu: các từ chỉ chung âm Hán-Việt
// ("thương" trong 商场/商量, "yêu" trong 要求, "yếu" trong 主要/弱)
// không được nằm trong mạng của 爱; 心疼 vẫn tới được qua chữ chung 疼.
for (const bad of ['商场', '商量', '要求', '主要', '弱', '必然']) {
  check(`wordweb: mạng 爱 không chứa nhiễu ${bad}`, !aiHanzi.includes(bad));
}
const tengWeb = getRelatedWords('疼');
check('wordweb: 心疼 nằm trong mạng 疼 qua chữ chung',
  tengWeb.some((w) => w.hanzi === '心疼'));

// 10. Một từ trung tâm khác (水) cũng có mạng hợp lệ.
const shuiWeb = getRelatedWords('水');
check('wordweb: mạng 水 trả về từ hợp lệ, không trùng tâm',
  shuiWeb.length > 0
  && shuiWeb.every((w) => w.hanzi !== '水')
  && new Set(shuiWeb.map((w) => w.id)).size === shuiWeb.length);

console.log(`\nKết quả: ${pass} PASS / ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);

// Đăng ký vào test/run-tests.mjs (thêm sau, khi gộp — không tự sửa file đó ở đây):
// const wordWeb = await loadAsEsm('src/data/word-web.js', 'word-web.mjs', [
//   ["from './vocab'", "from './vocab.mjs'"],
//   ["from './hsk'", "from './hsk.mjs'"],
// ]);
// ... rồi chép các check trên vào sau khối confusables.
