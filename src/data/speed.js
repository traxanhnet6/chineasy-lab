// Logic trò chơi "Đua tốc độ": trong 30 giây, nhìn chữ Hán chọn nghĩa đúng càng nhiều càng tốt.
// Logic thuần JS, kiểm thử offline được bằng node.

export const SPEED_SECONDS = 30;
export const SPEED_OPTIONS = 4;

function shuffle(arr, rand) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

// Tạo một câu đua tốc độ: chọn 1 từ chưa dùng trong lượt này (usedIds) làm đáp án,
// thêm 3 từ nhiễu khác. Hết từ chưa dùng thì dùng lại toàn bộ danh sách.
// Trả về {wordId, options: [{id, hanzi, pinyin, meaning}], answerId} hoặc null nếu không đủ từ.
export function makeSpeedQuestion(words, usedIds, rand) {
  const rng = rand || Math.random;
  if (!words || words.length < SPEED_OPTIONS) return null;
  const used = new Set(usedIds || []);
  let pool = words.filter((w) => !used.has(w.id));
  if (pool.length === 0) pool = words.slice();
  const answer = pool[Math.floor(rng() * pool.length)];
  const others = shuffle(words.filter((w) => w.id !== answer.id), rng).slice(0, SPEED_OPTIONS - 1);
  const options = shuffle([answer].concat(others), rng).map((w) => ({
    id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning,
  }));
  return { wordId: answer.id, options, answerId: answer.id };
}

// Chấm điểm một lượt đua: correct = số câu đúng, total = số câu đã trả lời.
export function speedResult(correct, total) {
  const c = Math.max(0, correct || 0);
  const t = Math.max(0, total || 0);
  return { correct: c, total: t, score: c, pct: t ? Math.round((c / t) * 100) : 0 };
}
