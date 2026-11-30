// Nghe chép chính tả câu dài + điền từ thiếu trong đoạn hội thoại — logic thuần JS.
// Nâng cấp từ chính tả cơ bản (dictation.js): chỉ lấy câu ví dụ DÀI (đủ số chữ tối thiểu),
// chấm theo tỉ lệ ký tự đúng (không bắt khớp 100% mới tính), và bài tập điền từ
// còn thiếu vào một câu thoại trong hội thoại mẫu (dialogs.js).

import { normalizeHanzi, checkDictationHanzi, checkDictationPinyin } from './dictation';
import { normalizePinyin } from './typing';

export const LONG_DICTATION_QUESTIONS = 6;
export const LONG_MIN_CHARS = 8; // câu dài: tối thiểu 8 chữ Hán sau khi bỏ dấu câu
export const DIALOG_FILL_QUESTIONS = 6;
export const LONG_PASS_PCT = 80; // chép đúng ≥80% ký tự thì tính là qua câu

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

// Độ dài câu (số chữ Hán sau khi bỏ dấu câu/khoảng trắng).
export function sentenceLength(zh) {
  return normalizeHanzi(zh).length;
}

// Câu ví dụ của từ có đủ dài cho chính tả câu dài không?
export function isLongSentence(word, minChars) {
  const ex = word && word.example;
  if (!ex || !ex.zh) return false;
  return sentenceLength(ex.zh) >= (minChars || LONG_MIN_CHARS);
}

// Một câu chính tả dài từ câu ví dụ của từ: {wordId, hanzi, zh, pinyin, vi, length}.
export function makeLongDictationQuestion(word) {
  const ex = word && word.example;
  if (!ex || !ex.zh || !ex.pinyin) return null;
  return {
    wordId: word.id,
    hanzi: word.hanzi,
    zh: ex.zh,
    pinyin: ex.pinyin,
    vi: ex.vi || '',
    length: sentenceLength(ex.zh),
  };
}

// Một lượt chính tả câu dài: chỉ lấy từ có câu ví dụ đủ dài, không trùng từ.
export function makeLongDictationSession(words, count, rand, minChars) {
  const pool = (words || []).filter((w) => isLongSentence(w, minChars)).map(makeLongDictationQuestion).filter(Boolean);
  const n = Math.min(count || LONG_DICTATION_QUESTIONS, pool.length);
  return shuffle(pool, rand).slice(0, n);
}

// Tỉ lệ ký tự đúng theo vị trí (0–100) khi chép chữ Hán: so từng ký tự sau chuẩn hóa,
// phần thiếu/thừa bị trừ theo độ dài câu gốc.
export function hanziAccuracy(input, question) {
  const a = normalizeHanzi(input);
  const b = normalizeHanzi(question && question.zh);
  if (!b) return 0;
  let same = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) if (a[i] === b[i]) same += 1;
  return Math.round((same / b.length) * 100);
}

// Tỉ lệ đúng khi chép Pinyin: so từng ký tự sau chuẩn hóa khoan dung.
export function pinyinAccuracy(input, question) {
  const a = normalizePinyin(input);
  const b = normalizePinyin(question && question.pinyin);
  if (!b) return 0;
  let same = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) if (a[i] === b[i]) same += 1;
  return Math.round((same / b.length) * 100);
}

// Chấm một câu chính tả dài: khớp toàn câu = đúng tuyệt đối; đạt ngưỡng tỉ lệ cũng tính qua.
// Trả {ok, exact, accuracy}.
export function checkLongDictation(input, question, mode) {
  if (!question) return { ok: false, exact: false, accuracy: 0 };
  const exact = mode === 'pinyin' ? checkDictationPinyin(input, question) : checkDictationHanzi(input, question);
  const accuracy = mode === 'pinyin' ? pinyinAccuracy(input, question) : hanziAccuracy(input, question);
  return { ok: exact || accuracy >= LONG_PASS_PCT, exact, accuracy };
}

// Chấm một lượt chính tả dài từ mảng tỉ lệ đúng từng câu.
export function scoreLongDictation(questions, accuracies) {
  const total = (questions || []).length;
  const list = accuracies || [];
  const passed = list.filter((a) => a >= LONG_PASS_PCT).length;
  const avg = total > 0 ? Math.round(list.reduce((s, a) => s + (a || 0), 0) / total) : 0;
  return { passed, total, avgAccuracy: avg };
}

// ---------- Điền từ thiếu trong đoạn hội thoại ----------

// Tạo một câu điền từ: lấy một câu thoại có chứa từ trong từ vựng, thay chữ Hán của từ
// bằng ＿＿, đưa 4 lựa chọn (từ đúng + 3 từ nhiễu ưu tiên cùng nhóm).
// Trả {dialogId, lineIndex, role, zhBlank, zhFull, pinyin, vi, en, wordId, options, answerId} hoặc null.
export function makeDialogFillQuestion(dialog, lineIndex, words, rand) {
  if (!dialog || !dialog.lines || !dialog.lines[lineIndex]) return null;
  const line = dialog.lines[lineIndex];
  const byId = {};
  (words || []).forEach((w) => { byId[w.id] = w; });
  const candidates = (line.wordIds || []).filter((id) => byId[id] && line.zh.includes(byId[id].hanzi));
  if (candidates.length === 0) return null;
  const word = byId[candidates[0]];
  const sameTopic = (words || []).filter((w) => w.id !== word.id && w.topic === word.topic);
  const others = (words || []).filter((w) => w.id !== word.id && w.topic !== word.topic);
  const distractors = shuffle(sameTopic, rand).concat(shuffle(others, rand)).slice(0, 3);
  if (distractors.length < 3) return null;
  const options = shuffle([word].concat(distractors), rand).map((w) => ({
    id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning,
  }));
  return {
    dialogId: dialog.id,
    lineIndex,
    role: line.role,
    zhBlank: line.zh.split(word.hanzi).join('＿＿'),
    zhFull: line.zh,
    pinyin: line.pinyin || '',
    vi: line.vi || '',
    en: line.en || '',
    wordId: word.id,
    options,
    answerId: word.id,
  };
}

// Một lượt điền từ hội thoại: trộn các hội thoại, mỗi câu lấy một dòng khác nhau.
export function makeDialogFillSession(dialogs, words, count, rand) {
  const pool = [];
  (dialogs || []).forEach((d) => {
    (d.lines || []).forEach((line, i) => {
      const q = makeDialogFillQuestion(d, i, words, rand);
      if (q) pool.push(q);
    });
  });
  const n = Math.min(count || DIALOG_FILL_QUESTIONS, pool.length);
  return shuffle(pool, rand).slice(0, n);
}

// Chấm một lượt điền từ: answers là mảng id đã chọn theo thứ tự câu.
export function scoreDialogFill(questions, answers) {
  let correct = 0;
  const wrongIds = [];
  (questions || []).forEach((q, i) => {
    if ((answers || [])[i] === q.answerId) correct += 1;
    else wrongIds.push(q.wordId);
  });
  const total = (questions || []).length;
  return { correct, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0, wrongIds };
}
