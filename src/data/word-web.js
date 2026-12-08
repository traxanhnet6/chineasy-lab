// Mạng từ (word web) — tìm từ liên quan từ dữ liệu thật của app.
// Tính thuần JS, kiểm thử offline được bằng node.
// Nguồn quan hệ (chỉ dùng từ đã có trong app, không bịa thêm):
//   (a) chung chữ Hán — vd. 爱 → 爱好, 热爱, 喜爱;
//   (b) nghĩa gần — nghĩa tiếng Việt chung từ nội dung (vd. 爱 "yêu thương" ~ 心疼 "thương xót");
//   (c) cùng chủ đề — vd. 爱 ~ 喜欢 cùng chủ đề "Động từ cơ bản 2".
// Chỉ số quan hệ được tính trước một lần (buildWordWebIndex) rồi cache lại,
// màn hình chỉ tra cứu, không tính lại toàn bộ 5.327 từ mỗi lần mở.

import { VOCAB, TOPICS, stripMarks } from './vocab';
import { hskOf } from './hsk';

// Màu theo nhóm cấp — khớp chú thích trong ảnh mẫu Bui gửi (08/12/2026):
// Tiểu học xanh lá, Trung bình xanh dương, Nâng cao cam.
export const LEVEL_GROUPS = {
  1: { key: 'tieu-hoc', label: 'Tiểu học', bg: '#CDEED3', border: '#8FCB9B' },
  2: { key: 'tieu-hoc', label: 'Tiểu học', bg: '#CDEED3', border: '#8FCB9B' },
  3: { key: 'trung-binh', label: 'Trung bình', bg: '#CDEFF5', border: '#8FCFE0' },
  4: { key: 'trung-binh', label: 'Trung bình', bg: '#CDEFF5', border: '#8FCFE0' },
  5: { key: 'nang-cao', label: 'Nâng cao', bg: '#FADFCF', border: '#F0B48C' },
  6: { key: 'nang-cao', label: 'Nâng cao', bg: '#FADFCF', border: '#F0B48C' },
};

export function levelGroup(level) {
  return LEVEL_GROUPS[level] || LEVEL_GROUPS[3];
}

// Màu nút từ theo cấp HSK (1–6).
export function levelColor(level) {
  const g = levelGroup(level);
  return { bg: g.bg, border: g.border, group: g.label, groupKey: g.key };
}

export const DEFAULT_WEB_LIMIT = 14;
export const WEB_LIMIT_STEP = 8;

// Từ dừng tiếng Việt khi so nghĩa — từ chức năng, không mang nghĩa nội dung.
const STOPWORDS = new Set([
  'va', 'cua', 'la', 'mot', 'cac', 'duoc', 'cho', 'voi', 'trong', 'de', 'khi',
  'nhu', 'nay', 'do', 'rat', 'qua', 'hay', 'hoac', 'cung', 'da', 'se', 'khong',
  'co', 'nguoi', 'cai', 'viec', 'thu', 'noi', 'lam', 'di', 'den', 'tu', 've',
  'ra', 'len', 'xuong', 'o', 'tai', 'theo', 'boi', 'vi', 'nen', 'nhung', 'ma',
  'thi', 'kia', 'nao', 'gi', 'ai', 'dau', 'sao', 'bao', 'nhieu', 'it', 'hon',
  'nhat', 'giua', 'truoc', 'sau', 'tren', 'duoi', 'ngoai', 'lai', 'roi', 'nua',
  'chi', 'moi', 'vua', 'dang', 'tung', 'moi', 'tat', 'ca', 'deu', 'rieng',
  'chung', 'khac', 'ay', 'day', 'no', 'ca', 've', 'den', 'tu', 'la', 've',
  'bang', 've', 'dang', 'khi', 'luc', 'ban', 'cung', 'ca', 'nhung', 'thi',
]);

// Tách nghĩa tiếng Việt thành các token nội dung (giữ nguyên thanh điệu, chữ thường).
// Giữ thanh điệu là bắt buộc: bỏ dấu sẽ gộp "yêu" với "yếu" thành "yeu" và kéo
// nhầm 主要 (chủ yếu), 弱 (yếu) vào mạng của 爱. Token khử trùng, giữ thứ tự.
// Vd. "Yêu / yêu thương" → ["yêu", "thương"].
export function meaningTokens(meaning) {
  const seen = new Set();
  const out = [];
  String(meaning || '')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .forEach((tok) => {
      if (tok.length < 2 || STOPWORDS.has(stripMarks(tok))) return;
      if (!seen.has(tok)) { seen.add(tok); out.push(tok); }
    });
  return out;
}

const TOPIC_NAMES = {};
TOPICS.forEach((tp) => { TOPIC_NAMES[tp.id] = tp.name; });

export function topicLabel(topicId) {
  return TOPIC_NAMES[topicId] || topicId;
}

// ---- Chỉ số quan hệ (tính một lần, cache lại) ----
// byHanzi: chữ Hán → từ; charIndex: chữ Hán thành phần → các từ chứa chữ đó;
// topicIndex: chủ đề → các từ; tokenIndex: token nghĩa → các từ.
let cachedIndex = null;

export function buildWordWebIndex() {
  if (cachedIndex) return cachedIndex;
  const byHanzi = new Map();
  const byId = new Map();
  const charIndex = new Map();
  const topicIndex = new Map();
  const tokenIndex = new Map();
  VOCAB.forEach((w) => {
    byHanzi.set(w.hanzi, w);
    byId.set(w.id, w);
    const chars = Array.from(new Set(w.hanzi.split('')));
    chars.forEach((ch) => {
      if (!charIndex.has(ch)) charIndex.set(ch, []);
      charIndex.get(ch).push(w);
    });
    if (!topicIndex.has(w.topic)) topicIndex.set(w.topic, []);
    topicIndex.get(w.topic).push(w);
    const toks = new Set(meaningTokens(w.meaning));
    toks.forEach((tok) => {
      if (!tokenIndex.has(tok)) tokenIndex.set(tok, []);
      tokenIndex.get(tok).push(w);
    });
  });
  cachedIndex = {
    byHanzi, byId, charIndex, topicIndex, tokenIndex,
    words: VOCAB.length,
    chars: charIndex.size,
    topics: topicIndex.size,
    tokens: tokenIndex.size,
  };
  return cachedIndex;
}

export function wordWebIndexStats() {
  const idx = buildWordWebIndex();
  return { words: idx.words, chars: idx.chars, topics: idx.topics, tokens: idx.tokens };
}

export function getWordByHanzi(hanzi) {
  if (!hanzi) return null;
  return buildWordWebIndex().byHanzi.get(String(hanzi).trim()) || null;
}

function sharedChars(a, b) {
  const setB = new Set(b.split(''));
  return Array.from(new Set(a.split(''))).filter((ch) => setB.has(ch));
}

// Token nghĩa chung "đáng tin": token phải mang nghĩa phân biệt, không phải
// động từ nhẹ đứng đầu cụm nghĩa (vd. "yêu" trong 要求 "yêu cầu" khác hẳn
// "yêu" trong 爱 "yêu thương"). Một token chung được tính khi nó không đứng
// đầu nghĩa ở cả hai bên, hoặc nó hiếm (xuất hiện ở ≤ 5 từ trong app).
function qualifyingTokens(center, cand, idx) {
  const cToks = meaningTokens(center.meaning);
  const wToks = meaningTokens(cand.meaning);
  const setW = new Set(wToks);
  return cToks.filter((t) => {
    if (!setW.has(t)) return false;
    if (cToks.indexOf(t) >= 1 && wToks.indexOf(t) >= 1) return true;
    return (idx.tokenIndex.get(t) || []).length <= 5;
  });
}

function sharedTokens(a, b) {
  const setB = new Set(meaningTokens(b));
  return meaningTokens(a).filter((tok) => setB.has(tok));
}

function makeItem(word, score, relation) {
  return {
    id: word.id,
    hanzi: word.hanzi,
    pinyin: word.pinyin,
    meaning: word.meaning,
    topic: word.topic,
    level: hskOf(word),
    score,
    relation,
  };
}

// Tìm từ liên quan của một từ (theo chữ Hán).
// Trả về tối đa `limit` từ, xếp theo 3 tầng: chung chữ → nghĩa gần → cùng chủ đề.
// Từ nào hết tầng trên thì tầng dưới lấp đầy (spillover), không bao giờ trùng
// từ trung tâm hay trùng nhau. Từ lạ / không có trong app → [] (không crash).
export function getRelatedWords(hanzi, limit) {
  const n = limit == null ? DEFAULT_WEB_LIMIT : Math.max(0, Math.floor(limit));
  if (n === 0) return [];
  const center = getWordByHanzi(hanzi);
  if (!center) return [];
  const idx = buildWordWebIndex();
  const centerToks = new Set(meaningTokens(center.meaning));

  // Tầng 1 — chung chữ Hán (tín hiệu mạnh nhất, lấy tới n−2, chừa chỗ cho nghĩa gần).
  const charCands = new Map();
  sharedChars(center.hanzi, center.hanzi).forEach((ch) => {
    (idx.charIndex.get(ch) || []).forEach((w) => {
      if (w.id === center.id) return;
      const shared = sharedChars(center.hanzi, w.hanzi);
      const toks = qualifyingTokens(center, w, idx);
      const prev = charCands.get(w.id);
      const score = 3 * shared.length + 2 * toks.length;
      const relationParts = [`Chung chữ “${shared.slice(0, 2).join('') }”`];
      if (toks.length > 0) relationParts.push(`nghĩa gần “${toks.slice(0, 2).join('”, “')}”`);
      const item = makeItem(w, score, relationParts.join(' · '));
      if (!prev || score > prev.score) charCands.set(w.id, item);
    });
  });
  const charList = Array.from(charCands.values()).sort(
    (a, b) => b.score - a.score || a.level - b.level || a.hanzi.length - b.hanzi.length,
  );

  // Tầng 2 — nghĩa gần (chung token nghĩa đáng tin, chưa có ở tầng 1).
  const pickedIds = new Set(charList.map((w) => w.id));
  const meanCands = new Map();
  centerToks.forEach((tok) => {
    (idx.tokenIndex.get(tok) || []).forEach((w) => {
      if (w.id === center.id || pickedIds.has(w.id)) return;
      const toks = qualifyingTokens(center, w, idx);
      if (toks.length === 0) return;
      const score = 2 * toks.length + (w.topic === center.topic ? 1 : 0);
      const item = makeItem(
        w, score, `Nghĩa gần “${toks.slice(0, 2).join('”, “')}”`,
      );
      const prev = meanCands.get(w.id);
      if (!prev || score > prev.score) meanCands.set(w.id, item);
    });
  });
  const meanList = Array.from(meanCands.values()).sort(
    (a, b) => b.score - a.score || a.level - b.level || a.hanzi.length - b.hanzi.length,
  );

  // Tầng 3 — cùng chủ đề (chưa có ở 2 tầng trên), ưu tiên cấp thấp + từ ngắn.
  const topicList = (idx.topicIndex.get(center.topic) || [])
    .filter((w) => w.id !== center.id && !pickedIds.has(w.id)
      && !meanCands.has(w.id))
    .map((w) => makeItem(w, 1, `Cùng chủ đề “${topicLabel(center.topic)}”`))
    .sort((a, b) => a.level - b.level || a.hanzi.length - b.hanzi.length);

  // Ghép 3 tầng theo độ ưu tiên nghiêm ngặt: chung chữ lấp đầy trước (tín hiệu
  // mạnh và sạch nhất), rồi nghĩa gần (tối đa 6), còn lại cùng chủ đề.
  // Vd. 爱 có 15 từ chung chữ nên 14 suất mặc định đều là từ chung chữ;
  // từ ít họ chữ thì tầng nghĩa/chủ đề mới có chỗ.
  const out = [];
  const take0 = charList.slice(0, n);
  out.push(...take0);
  const take1 = meanList.slice(0, Math.min(6, n - out.length));
  take1.forEach((item) => { if (out.length < n) out.push(item); });
  const take2 = topicList.slice(0, n - out.length);
  take2.forEach((item) => { if (out.length < n) out.push(item); });
  return out.slice(0, n);
}

// ---- Bố cục vòng tròn cho màn hình ----
// Kích thước nút theo độ dài chữ Hán.
export function nodeSizeFor(hanzi) {
  const len = String(hanzi || '').length;
  if (len <= 1) return 58;
  if (len === 2) return 74;
  return 88;
}

export function centerNodeSizeFor(hanzi) {
  return String(hanzi || '').length <= 2 ? 108 : 122;
}

// Băm chuỗi thành số seed ổn định để bố cục không nhảy mỗi lần vẽ lại.
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed;
  return function rand() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Xếp các nút quanh từ trung tâm bằng lấy mẫu loại trừ (rejection sampling):
// thử điểm ngẫu nhiên đều khắp khung, chỉ nhận điểm cách tâm và các nút đã
// xếp đủ xa; nút lớn xếp trước cho dễ lấp đầy. Bố cục ổn định theo
// (chữ trung tâm + số nút) nhờ seed cố định.
// Trả về { width, height, cx, cy, nodes: [{ x, y, size }] } (x, y là góc trái-trên).
export function layoutWeb(words, width, centerHanzi) {
  const list = words || [];
  const w = Math.max(280, width || 360);
  const count = list.length;
  const height = count <= 14 ? 460 : count <= 22 ? 520 : 580;
  const cx = w / 2;
  const cy = height / 2;
  const centerSize = centerNodeSizeFor(centerHanzi);
  const centerR = centerSize / 2;
  const rand = mulberry32(hashSeed(String(centerHanzi || '') + ':' + count));
  const order = list.map((word, i) => ({ word, i }))
    .sort((a, b) => nodeSizeFor(b.word.hanzi) - nodeSizeFor(a.word.hanzi));
  const placed = [];
  const byIndex = new Array(count);

  order.forEach(({ word, i }) => {
    const size = nodeSizeFor(word.hanzi);
    const r = size / 2;
    let best = null;
    let bestBad = Infinity;
    for (let attempt = 0; attempt < 400; attempt++) {
      const x = 4 + rand() * (w - size - 8);
      const y = 4 + rand() * (height - size - 8);
      let bad = 0;
      const dc = Math.hypot(x + r - cx, y + r - cy);
      if (dc < centerR + r + 10) bad += centerR + r + 10 - dc;
      for (const p of placed) {
        const d = Math.hypot(x + r - (p.x + p.r), y + r - (p.y + p.r));
        if (d < r + p.r + 8) bad += r + p.r + 8 - d;
      }
      if (bad === 0) { best = { x: Math.round(x), y: Math.round(y), size }; break; }
      if (bad < bestBad) { bestBad = bad; best = { x: Math.round(x), y: Math.round(y), size }; }
    }
    placed.push({ x: best.x, y: best.y, r });
    byIndex[i] = best;
  });

  return { width: w, height, cx, cy, nodes: byIndex };
}
