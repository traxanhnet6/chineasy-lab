// Kiểm tra cuối cấp độ + học nhanh 5 phút + ôn cuối tuần + thách đấu bạn (mô phỏng trên máy)
// + phát âm chậm từng âm tiết — logic thuần JS, kiểm thử offline được.

import { makeQuiz } from './quiz';
import { weakestWords } from './mistakes';
import { levelWords } from './path';

// ---------- Kiểm tra cuối cấp độ ----------

export const LEVEL_TEST_QUESTIONS = 10;
export const LEVEL_TEST_PASS = 80; // phần trăm đạt để qua cấp

// Đề kiểm tra cuối cấp: 10 câu trộn từ của cấp đó (ít từ hơn thì lấy hết).
export function makeLevelTest(level, vocab, rand) {
  const words = levelWords(level, vocab || []);
  if (words.length < 4) return [];
  return makeQuiz(words, LEVEL_TEST_QUESTIONS, rand);
}

// Chấm kiểm tra cuối cấp: đạt khi >= 80%.
export function gradeLevelTest(questions, answers) {
  let correct = 0;
  (questions || []).forEach((q, i) => {
    if (answers && answers[i] === q.answerId) correct += 1;
  });
  const total = (questions || []).length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { correct, total, pct, passed: pct >= LEVEL_TEST_PASS };
}

// Ghi kết quả kiểm tra vào bản đồ {levelId: {best, passed}} — giữ điểm cao nhất.
export function recordLevelTest(map, levelId, result) {
  const next = Object.assign({}, map || {});
  const cur = next[levelId] || { best: 0, passed: false };
  next[levelId] = {
    best: Math.max(cur.best || 0, result.pct || 0),
    passed: !!cur.passed || !!result.passed,
  };
  return next;
}

export function levelTestPassed(map, levelId) {
  return !!(map && map[levelId] && map[levelId].passed);
}

// ---------- Học nhanh 5 phút ----------

export const QUICK_SECONDS = 300;
export const QUICK_QUESTIONS = 15;

// Lượt học nhanh: trộn câu từ hay sai + từ chưa học + từ đã học, 15 câu.
export function makeQuickSession(words, mistakesMap, learned, rand) {
  const weak = weakestWords(words, mistakesMap).map((x) => x.word);
  const unlearned = (words || []).filter((w) => !(learned && learned[w.id]));
  const rest = (words || []).slice();
  const pool = [];
  const seen = new Set();
  weak.concat(unlearned, rest).forEach((w) => {
    if (!seen.has(w.id)) {
      seen.add(w.id);
      pool.push(w);
    }
  });
  return makeQuiz(pool.slice(0, Math.max(QUICK_QUESTIONS, 4)), QUICK_QUESTIONS, rand);
}

// ---------- Ôn tập cuối tuần ----------

// Ngày có phải cuối tuần không (Thứ Bảy/Chủ Nhật theo giờ máy).
export function isWeekend(dateStr) {
  const d = new Date(dateStr + 'T00:00:00Z');
  const dow = d.getUTCDay();
  return dow === 0 || dow === 6;
}

// Lượt ôn cuối tuần: tổng hợp từ sai trong tuần (lastWrong trong 7 ngày) + từ hay sai nhất.
export function weekendReviewWords(words, mistakesMap, today, count) {
  const n = count || 12;
  const m = mistakesMap || {};
  const weekAgo = (() => {
    const d = new Date(today + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() - 6);
    return d.toISOString().slice(0, 10);
  })();
  const recentWrong = (words || []).filter((w) => {
    const s = m[w.id];
    return s && s.wrong > 0 && s.lastWrong && s.lastWrong >= weekAgo;
  });
  const picked = [];
  const seen = new Set();
  recentWrong.forEach((w) => {
    if (picked.length < n && !seen.has(w.id)) {
      seen.add(w.id);
      picked.push(w);
    }
  });
  weakestWords(words, m).forEach((x) => {
    if (picked.length < n && !seen.has(x.word.id)) {
      seen.add(x.word.id);
      picked.push(x.word);
    }
  });
  return picked;
}

// ---------- Thách đấu bạn qua mã phòng (mô phỏng trên máy) ----------
// LƯU Ý: chưa có máy chủ nên đối thủ là bot mô phỏng trên máy; mã phòng chỉ là mã
// để chia sẻ cùng bộ câu hỏi (cùng mã = cùng đề). Khi có máy chủ sẽ nối trận thật.

export function makeRoomCode(rand) {
  const r = rand || Math.random;
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(r() * chars.length)];
  return code;
}

// Rand ổn định từ mã phòng: cùng mã → cùng đề thi cho cả hai bên.
export function randFromCode(code) {
  let seed = 7;
  const s = String(code || '');
  for (let i = 0; i < s.length; i++) seed = (seed * 31 + s.charCodeAt(i)) % 2147483647;
  return () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
}

export const DUEL_QUESTIONS = 10;

// Đề thách đấu từ mã phòng.
export function makeDuelQuiz(words, code) {
  return makeQuiz(words, DUEL_QUESTIONS, randFromCode(code));
}

// Bot mô phỏng trả lời: đúng với xác suất theo độ khó (0.5–0.85), trả mảng đáp án.
export function botAnswers(questions, skill, rand) {
  const r = rand || Math.random;
  const p = Math.min(0.95, Math.max(0.1, skill == null ? 0.65 : skill));
  return (questions || []).map((q) => {
    if (r() < p) return q.answerId;
    const wrong = q.options.filter((o) => o.id !== q.answerId);
    return wrong.length ? wrong[Math.floor(r() * wrong.length)].id : q.answerId;
  });
}

export function duelResult(myCorrect, botCorrect) {
  if (myCorrect > botCorrect) return 'win';
  if (myCorrect < botCorrect) return 'lose';
  return 'draw';
}

// ---------- Phát âm chậm từng âm tiết + dấu thanh ----------

// Tách Pinyin thành âm tiết kèm số thanh (1–4, 5 = thanh nhẹ) từ dấu thanh trên nguyên âm.
const TONE_MARKS = {
  'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4,
  'ē': 1, 'é': 2, 'ě': 3, 'è': 4,
  'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4,
  'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4,
  'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4,
  'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4,
};

export function syllableTone(syllable) {
  const s = String(syllable || '');
  for (const ch of s) {
    if (TONE_MARKS[ch]) return TONE_MARKS[ch];
  }
  return 5; // thanh nhẹ (không dấu)
}

// Danh sách âm tiết của một từ: [{text, tone}].
export function wordSyllables(word) {
  if (!word || !word.pinyin) return [];
  return word.pinyin.trim().split(/\s+/).map((text) => ({ text, tone: syllableTone(text) }));
}

// ---------- Đấu trí nhớ 2 người cùng một máy (mới v1.24) ----------
// Hai người chơi luân phiên lật thẻ trên cùng thiết bị: lật đúng một cặp được
// đi tiếp và ghi điểm, lật sai thì chuyển lượt. Logic thuần JS.

export const DUEL2P_PAIRS = 6;

export function newDuel2PState() {
  return { turn: 0, scores: [0, 0], moves: [0, 0], matched: [] };
}

// Xử lý một lượt lật cặp: pairFound = hai thẻ vừa lật có phải một cặp không.
// Trả trạng thái mới (không sửa trạng thái cũ).
export function duel2PTurn(state, pairFound, pairKey) {
  const s = state || newDuel2PState();
  const scores = s.scores.slice();
  const moves = s.moves.slice();
  const matched = (s.matched || []).slice();
  moves[s.turn] += 1;
  let turn = s.turn;
  if (pairFound) {
    scores[s.turn] += 1;
    if (pairKey && !matched.includes(pairKey)) matched.push(pairKey);
  } else {
    turn = s.turn === 0 ? 1 : 0;
  }
  return { turn, scores, moves, matched };
}

export function duel2PWinner(state, totalPairs) {
  const s = state || newDuel2PState();
  if ((s.matched || []).length < (totalPairs || DUEL2P_PAIRS)) return null;
  if (s.scores[0] > s.scores[1]) return 0;
  if (s.scores[1] > s.scores[0]) return 1;
  return 'draw';
}
