// Bài học theo bước có hướng dẫn — logic thuần JS, kiểm thử offline được.
// Mỗi từ đi qua chuỗi bước: nghe → nhìn hình + gợi nhớ → chọn nghĩa → ghép chữ/chọn Pinyin
// → viết nét/gõ Pinyin → điền từ vào câu ví dụ. Bước nào không có dữ liệu cho từ đó
// thì tự thay bằng bước tương đương (không bao giờ vỡ bài học).

import { makeQuestion } from './quiz';
import { COMPOUNDS, makeBlockQuestion } from './blocks';
import { STROKE_CHARS } from './strokes';
import { makeFillQuestion } from './typing';

export const LESSON_WORDS = 5; // số từ mỗi bài học theo bước
export const STEP_TYPES = ['listen', 'meaning', 'build', 'write', 'fill'];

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

// Chữ ghép (gạch xây chữ) gắn với từ này, nếu có.
export function compoundForWord(wordId) {
  return COMPOUNDS.find((c) => c.wordId === wordId) || null;
}

// Chữ luyện nét gắn với từ này, nếu có.
export function strokeCharForWord(wordId) {
  return STROKE_CHARS.find((c) => c.wordId === wordId) || null;
}

// Câu "chọn Pinyin đúng" (dùng khi từ không có chữ ghép): 4 lựa chọn Pinyin không trùng.
export function makePinyinQuestion(word, pool, rand) {
  const seen = new Set([word.pinyin]);
  const distractors = [];
  shuffle((pool || []).filter((w) => w.id !== word.id), rand).forEach((w) => {
    if (distractors.length < 3 && !seen.has(w.pinyin)) {
      seen.add(w.pinyin);
      distractors.push(w);
    }
  });
  const options = shuffle([word].concat(distractors), rand).map((w) => ({
    id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning,
  }));
  return { wordId: word.id, hanzi: word.hanzi, pinyin: word.pinyin, options, answerId: word.id };
}

// Dựng chuỗi bước cho 1 từ. Trả về mảng step:
// {type:'listen'} | {type:'meaning', question} | {type:'build', kind:'blocks'|'pinyin', question}
// | {type:'write', kind:'strokes'|'typing', strokeChar?} | {type:'fill', question}
export function buildWordSteps(word, pool, rand) {
  const steps = [{ type: 'listen', wordId: word.id }];
  steps.push({ type: 'meaning', wordId: word.id, question: makeQuestion(word, pool, rand) });

  const compound = compoundForWord(word.id);
  if (compound) {
    steps.push({ type: 'build', kind: 'blocks', wordId: word.id, question: makeBlockQuestion(compound, rand) });
  } else {
    steps.push({ type: 'build', kind: 'pinyin', wordId: word.id, question: makePinyinQuestion(word, pool, rand) });
  }

  const strokeChar = strokeCharForWord(word.id);
  if (strokeChar) {
    steps.push({ type: 'write', kind: 'strokes', wordId: word.id, strokeChar });
  } else {
    steps.push({ type: 'write', kind: 'typing', wordId: word.id });
  }

  const fill = makeFillQuestion(word, pool, rand);
  if (fill) steps.push({ type: 'fill', wordId: word.id, question: fill });
  return steps;
}

// Chọn từ cho bài học: ưu tiên từ chưa học theo thứ tự nhóm (topicId nếu chọn),
// thiếu thì bổ sung từ đã học để ôn. Trả về [{word, steps}].
export function buildLesson(words, learned, topicId, count, rand) {
  const n = count || LESSON_WORDS;
  const map = learned || {};
  let pool = words || [];
  if (topicId && topicId !== 'all') {
    const inTopic = pool.filter((w) => w.topic === topicId);
    if (inTopic.length > 0) pool = inTopic;
  }
  const unlearned = pool.filter((w) => !map[w.id]);
  const learnedWords = pool.filter((w) => map[w.id]);
  const picked = unlearned.slice(0, n);
  if (picked.length < n) picked.push(...learnedWords.slice(0, n - picked.length));
  return picked.map((word) => ({ word, steps: buildWordSteps(word, words, rand) }));
}

// Chấm bài học: results là mảng {wordId, correct} theo từng bước có chấm (meaning/build/write/fill).
export function scoreLesson(lesson, results) {
  const total = (results || []).length;
  let correct = 0;
  const wrongIds = [];
  (results || []).forEach((r) => {
    if (r.correct) correct += 1;
    else if (r.wordId && !wrongIds.includes(r.wordId)) wrongIds.push(r.wordId);
  });
  return {
    correct,
    total,
    pct: total > 0 ? Math.round((correct / total) * 100) : 0,
    wrongIds,
    wordCount: (lesson || []).length,
  };
}
