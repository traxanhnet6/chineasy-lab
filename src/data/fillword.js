// Bài tập "Nhập từ bị thiếu" — mới v1.34.
// Lấy câu từ truyện/hội thoại/truyện tranh tự soạn sẵn trong app, khuyết một từ
// vựng trong câu; người học nghe câu (TTS zh-CN), rồi chọn chữ Hán đúng hoặc gõ
// pinyin của từ còn thiếu. Trả lời đúng/sai được đưa vào SRS qua onAnswer của app.
// Logic thuần JS, kiểm thử offline được bằng node.

import { VOCAB } from './vocab';
import { STORIES } from './stories';
import { DIALOGS } from './dialogs';
import { COMICS } from './comic';
import { checkPinyin } from './typing';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

export const BLANK = '＿＿';

function shuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function collectPool() {
  const items = [];
  STORIES.forEach((s) => (s.sentences || []).forEach((sn) => items.push(sn)));
  DIALOGS.forEach((d) => (d.lines || []).forEach((ln) => items.push(ln)));
  COMICS.forEach((c) => (c.panels || []).forEach((p) => items.push(p)));
  return items.filter((it) => it && it.zh && Array.isArray(it.wordIds) && it.wordIds.length > 0
    && it.wordIds.some((id) => wordById[id] && countOccurrences(it.zh, wordById[id].hanzi) === 1));
}

export const FILLWORD_POOL = collectPool();

// Đếm số lần một chữ Hán xuất hiện trong câu — chỉ khuyết từ xuất hiện đúng 1 lần
// để chỗ trống không bị lộ đáp án bởi lần xuất hiện còn lại.
export function countOccurrences(zh, hanzi) {
  if (!zh || !hanzi) return 0;
  let n = 0;
  let i = String(zh).indexOf(hanzi);
  while (i >= 0) {
    n += 1;
    i = String(zh).indexOf(hanzi, i + hanzi.length);
  }
  return n;
}

export function blankOut(zh, hanzi) {
  const idx = String(zh || '').indexOf(hanzi);
  if (idx < 0) return zh;
  return zh.slice(0, idx) + BLANK + zh.slice(idx + hanzi.length);
}

function pickDistractors(answerWord, rand, n) {
  const sameTopic = VOCAB.filter((w) => w.id !== answerWord.id && w.topic === answerWord.topic);
  const sameLen = sameTopic.filter((w) => w.hanzi.length === answerWord.hanzi.length);
  let pool = sameLen.length >= n ? sameLen : sameTopic;
  if (pool.length < n) pool = VOCAB.filter((w) => w.id !== answerWord.id);
  return shuffle(pool, rand).slice(0, n);
}

// Một câu hỏi điền từ: khuyết 1 từ trong câu, 4 lựa chọn chữ Hán (1 đúng + 3 nhiễu).
export function makeFillWordQuestion(item, rand) {
  const r = typeof rand === 'function' ? rand : Math.random;
  if (!item || !item.zh) return null;
  const candidates = (item.wordIds || [])
    .map((id) => wordById[id])
    .filter((w) => w && countOccurrences(item.zh, w.hanzi) === 1);
  if (!candidates.length) return null;
  // Ưu tiên từ dài hơn (rõ nghĩa hơn khi khuyết), vẫn có yếu tố ngẫu nhiên.
  candidates.sort((a, b) => b.hanzi.length - a.hanzi.length);
  const top = candidates.slice(0, Math.min(3, candidates.length));
  const answerWord = top[Math.floor(r() * top.length)];
  const distractors = pickDistractors(answerWord, r, 3);
  const options = shuffle([answerWord, ...distractors], r)
    .map((w) => ({ wordId: w.id, hanzi: w.hanzi, pinyin: w.pinyin }));
  return {
    zh: item.zh,
    blankZh: blankOut(item.zh, answerWord.hanzi),
    pinyin: item.pinyin || '',
    vi: item.vi || '',
    en: item.en || '',
    answerWordId: answerWord.id,
    answerHanzi: answerWord.hanzi,
    answerPinyin: answerWord.pinyin,
    options,
    answerIndex: options.findIndex((o) => o.wordId === answerWord.id),
  };
}

export function makeFillWordSession(count, rand) {
  const r = typeof rand === 'function' ? rand : Math.random;
  const n = Math.max(1, Math.min(count || 8, FILLWORD_POOL.length));
  const items = shuffle(FILLWORD_POOL, r).slice(0, n * 2);
  const questions = [];
  for (const item of items) {
    if (questions.length >= n) break;
    const q = makeFillWordQuestion(item, r);
    if (q) questions.push(q);
  }
  return questions;
}

export function checkFillWordChoice(question, pickedWordId) {
  return !!question && pickedWordId === question.answerWordId;
}

// Gõ tay: chấp nhận gõ đúng chữ Hán hoặc gõ pinyin (khoan dung bỏ dấu thanh).
export function checkFillWordTyping(question, input) {
  if (!question) return false;
  const text = String(input || '').trim();
  if (!text) return false;
  if (text === question.answerHanzi) return true;
  const word = wordById[question.answerWordId];
  return word ? checkPinyin(text, word) : false;
}

export function scoreFillWord(questions, pickedIds) {
  const qs = questions || [];
  let correct = 0;
  qs.forEach((q, i) => { if (checkFillWordChoice(q, (pickedIds || [])[i])) correct += 1; });
  return { correct, total: qs.length, pct: qs.length ? Math.round((correct / qs.length) * 100) : 0 };
}
