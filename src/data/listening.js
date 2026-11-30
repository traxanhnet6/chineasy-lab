// Logic "Luyện nghe": nghe phát âm rồi chọn chữ Hán đúng hoặc chọn Pinyin đúng.
// Logic thuần JS, kiểm thử offline được bằng node.

export const LISTEN_MODES = ['hanzi', 'pinyin', 'sentence'];
export const LISTEN_QUESTIONS = 10;
export const LISTEN_OPTIONS = 4;

function shuffle(arr, rand) {
  const a = arr.slice();
  const r = rand || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

// Chọn 3 từ nhiễu: ưu tiên cùng nhóm, không trùng Pinyin với đáp án (chế độ nghe→Pinyin không bị hai lựa chọn giống hệt).
function pickDistractors(words, answer, rng) {
  const seenPinyin = new Set([answer.pinyin]);
  const sameTopic = shuffle(words.filter((w) => w.id !== answer.id && w.topic === answer.topic), rng);
  const others = shuffle(words.filter((w) => w.id !== answer.id && w.topic !== answer.topic), rng);
  const out = [];
  for (const w of sameTopic.concat(others)) {
    if (out.length >= LISTEN_OPTIONS - 1) break;
    if (seenPinyin.has(w.pinyin)) continue;
    seenPinyin.add(w.pinyin);
    out.push(w);
  }
  return out;
}

// Tạo 1 câu luyện nghe: chọn 1 từ chưa dùng trong lượt (usedIds) làm đáp án,
// thêm 3 từ nhiễu (ưu tiên cùng nhóm cho khó vừa). Hết từ chưa dùng thì dùng lại.
// Trả về {wordId, hanzi, pinyin, meaning, icon, options: [{id, hanzi, pinyin}], answerId}
// hoặc null nếu không đủ từ.
export function makeListenQuestion(words, usedIds, rand) {
  const rng = rand || Math.random;
  if (!words || words.length < LISTEN_OPTIONS) return null;
  const used = new Set(usedIds || []);
  let pool = words.filter((w) => !used.has(w.id));
  if (pool.length === 0) pool = words.slice();
  const answer = pool[Math.floor(rng() * pool.length)];
  const distractors = pickDistractors(words, answer, rng);
  const options = shuffle([answer].concat(distractors), rng).map((w) => ({
    id: w.id, hanzi: w.hanzi, pinyin: w.pinyin,
  }));
  return {
    wordId: answer.id,
    hanzi: answer.hanzi,
    pinyin: answer.pinyin,
    meaning: answer.meaning,
    icon: answer.icon,
    options,
    answerId: answer.id,
  };
}

// Tạo 1 lượt luyện nghe gồm count câu, không trùng từ.
export function makeListenSession(words, count, rand) {
  const rng = rand || Math.random;
  const n = Math.min(count || LISTEN_QUESTIONS, words.length);
  const picked = shuffle(words, rng).slice(0, n);
  return picked.map((w) => {
    const distractors = pickDistractors(words, w, rng);
    const options = shuffle([w].concat(distractors), rng).map((x) => ({
      id: x.id, hanzi: x.hanzi, pinyin: x.pinyin,
    }));
    return {
      wordId: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      meaning: w.meaning,
      icon: w.icon,
      options,
      answerId: w.id,
    };
  });
}

// Chấm điểm một lượt luyện nghe.
export function scoreListen(questions, answers) {
  let correct = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answerId) correct += 1;
  });
  return { correct, total: questions.length };
}

// Danh sách id các từ nghe sai (để ôn lại bằng thẻ học).
export function wrongListenWordIds(questions, answers) {
  const out = [];
  questions.forEach((q, i) => {
    if (answers[i] !== q.answerId) out.push(q.wordId);
  });
  return out;
}

// ---------- Nghe câu dài chọn câu đúng ----------

// Một lượt nghe câu: nghe câu ví dụ của một từ, chọn đúng câu đó trong 4 câu.
// Trả về [{wordId, sentence, pinyin, options: [{id, sentence}], answerId}].
export function makeSentenceSession(words, count, rand) {
  const rng = rand || Math.random;
  const withEx = (words || []).filter((w) => w.example && w.example.zh);
  const n = Math.min(count || LISTEN_QUESTIONS, withEx.length);
  const picked = shuffle(withEx, rng).slice(0, n);
  return picked.map((w) => {
    const distractors = shuffle(withEx.filter((x) => x.id !== w.id), rng).slice(0, LISTEN_OPTIONS - 1);
    const options = shuffle([w].concat(distractors), rng).map((x) => ({
      id: x.id, sentence: x.example.zh,
    }));
    return {
      wordId: w.id,
      sentence: w.example.zh,
      pinyin: w.example.pinyin || '',
      options,
      answerId: w.id,
    };
  });
}
