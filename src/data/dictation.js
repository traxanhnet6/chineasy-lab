// Nghe chép chính tả — nghe câu ví dụ rồi gõ lại chữ Hán hoặc Pinyin, chấm ngay.
// Logic thuần JS, kiểm thử offline được. Chấm Pinyin dùng chung chuẩn hóa khoan dung
// của luyện gõ (bỏ dấu thanh, số thanh, v = ü).

import { normalizePinyin } from './typing';

export const DICTATION_QUESTIONS = 8;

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

// Một câu chính tả từ câu ví dụ của từ: {wordId, zh, pinyin, vi, hanzi}.
export function makeDictationQuestion(word) {
  const ex = word && word.example;
  if (!ex || !ex.zh || !ex.pinyin) return null;
  return {
    wordId: word.id,
    hanzi: word.hanzi,
    zh: ex.zh,
    pinyin: ex.pinyin,
    vi: ex.vi || '',
  };
}

// Một lượt chính tả gồm count câu, không trùng từ.
export function makeDictationSession(words, count, rand) {
  const pool = (words || []).map(makeDictationQuestion).filter(Boolean);
  const n = Math.min(count || DICTATION_QUESTIONS, pool.length);
  return shuffle(pool, rand).slice(0, n);
}

// Chuẩn hóa chữ Hán khi chấm: bỏ khoảng trắng + dấu câu (cả dấu tiếng Trung).
export function normalizeHanzi(s) {
  return String(s || '').replace(/[\s，。！？、；：“”‘’「」『』·…—,.!?;:"'()（）]/g, '');
}

// Chấm chép chữ Hán: khớp toàn câu sau chuẩn hóa.
export function checkDictationHanzi(input, question) {
  if (!question) return false;
  const a = normalizeHanzi(input);
  return a.length > 0 && a === normalizeHanzi(question.zh);
}

// Chấm chép Pinyin: khớp toàn câu sau chuẩn hóa khoan dung.
export function checkDictationPinyin(input, question) {
  if (!question) return false;
  const a = normalizePinyin(input);
  return a.length > 0 && a === normalizePinyin(question.pinyin);
}

// Số ký tự đúng ở đầu (hiện tiến độ gõ gần đúng cho chế độ chữ Hán).
export function hanziPrefixMatch(input, question) {
  const a = normalizeHanzi(input);
  const b = normalizeHanzi(question && question.zh);
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n += 1;
  return n;
}

// Chấm một lượt: answers là mảng boolean đúng/sai theo thứ tự câu.
export function scoreDictation(questions, answers) {
  let correct = 0;
  (questions || []).forEach((q, i) => {
    if (answers && answers[i]) correct += 1;
  });
  const total = (questions || []).length;
  return { correct, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0 };
}
