// Trò ghép câu từ mảnh từ — câu ví dụ bị xáo thành các mảnh, người học chạm các mảnh
// theo đúng thứ tự để xếp lại thành câu đúng. Logic thuần JS, kiểm thử offline được.

export const SENTENCE_QUESTIONS = 8;
export const MIN_PIECES = 3;
export const MAX_PIECES = 9;

function shuffle(arr, rand) {
  const a = arr.slice();
  const r = rand || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

// Tách câu chữ Hán thành mảnh: khớp dài nhất với từ vựng, phần còn lại tách từng chữ.
// Dấu câu cuối câu được bỏ để mảnh gọn. Trả [{id, text, wordId|null}].
export function splitSentence(zh, words) {
  const text = String(zh || '').replace(/[。！？.!?]+$/g, '');
  const byHanzi = {};
  (words || []).forEach((w) => { byHanzi[w.hanzi] = w.id; });
  const maxLen = Math.max(1, ...(words || []).map((w) => w.hanzi.length));
  const out = [];
  let i = 0;
  let n = 0;
  while (i < text.length) {
    let matched = null;
    for (let len = Math.min(maxLen, text.length - i); len >= 1; len--) {
      const piece = text.slice(i, i + len);
      if (byHanzi[piece]) { matched = { text: piece, wordId: byHanzi[piece] }; break; }
    }
    if (matched) {
      out.push({ id: 'p' + n, text: matched.text, wordId: matched.wordId });
      i += matched.text.length;
    } else {
      out.push({ id: 'p' + n, text: text[i], wordId: null });
      i += 1;
    }
    n += 1;
  }
  return out;
}

// Một câu ghép: {wordId, zh, pinyin, vi, pieces (đã xáo), answerIds (thứ tự đúng)}.
// Trả null nếu câu ví dụ quá ngắn/dài hoặc xáo trùng thứ tự gốc nhiều lần vẫn trùng.
export function makeSentenceQuestion(word, words, rand) {
  const ex = word && word.example;
  if (!ex || !ex.zh) return null;
  const pieces = splitSentence(ex.zh, words);
  if (pieces.length < MIN_PIECES || pieces.length > MAX_PIECES) return null;
  const answerIds = pieces.map((p) => p.id);
  let shuffled = shuffle(pieces, rand);
  let guard = 0;
  while (shuffled.map((p) => p.id).join(',') === answerIds.join(',') && guard < 10) {
    shuffled = shuffle(pieces, rand);
    guard += 1;
  }
  if (shuffled.map((p) => p.id).join(',') === answerIds.join(',')) return null;
  return {
    wordId: word.id,
    zh: ex.zh,
    pinyin: ex.pinyin || '',
    vi: ex.vi || '',
    pieces: shuffled,
    answerIds,
  };
}

// Một lượt ghép câu gồm count câu, không trùng từ.
export function makeSentenceSession(words, count, rand) {
  const pool = shuffle(words || [], rand);
  const out = [];
  for (let i = 0; i < pool.length && out.length < (count || SENTENCE_QUESTIONS); i++) {
    const q = makeSentenceQuestion(pool[i], words, rand);
    if (q) out.push(q);
  }
  return out;
}

// Câu đã xếp đúng chưa? pickedIds là thứ tự mảnh người học đã chạm.
export function checkSentence(pickedIds, question) {
  if (!question || !pickedIds) return false;
  if (pickedIds.length !== question.answerIds.length) return false;
  return pickedIds.every((id, i) => id === question.answerIds[i]);
}

// Chấm một lượt: answers là mảng boolean đúng/sai theo thứ tự câu.
export function scoreSentence(questions, answers) {
  let correct = 0;
  (questions || []).forEach((q, i) => {
    if (answers && answers[i]) correct += 1;
  });
  const total = (questions || []).length;
  return { correct, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0 };
}
