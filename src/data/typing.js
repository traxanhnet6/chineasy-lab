// Luyện gõ Pinyin + điền từ vào câu ví dụ — logic thuần JS, kiểm thử offline được.
// Chấm gõ Pinyin khoan dung: bỏ dấu thanh, bỏ khoảng trắng, chấp nhận số thanh (ni3 hao3),
// chấp nhận "v" thay "ü" (lv = lü), không phân biệt hoa thường.

export function normalizePinyin(s) {
  let out = (s || '').toLowerCase().trim();
  out = out.replace(/[üǖǘǚǜ]/g, 'v').replace(/u:/g, 'v'); // thay ü (kể cả ü có dấu thanh) trước khi bỏ dấu
  out = out.normalize('NFD').replace(/[̀-ͯ]/g, '');
  out = out.replace(/[1-5]/g, ''); // bỏ số thanh nếu người học gõ kèm
  out = out.replace(/[^a-z]/g, ''); // bỏ khoảng trắng + dấu câu
  return out;
}

// Đúng khi Pinyin gõ vào khớp Pinyin của từ sau khi chuẩn hóa cả hai phía.
export function checkPinyin(input, word) {
  if (!word) return false;
  const a = normalizePinyin(input);
  const b = normalizePinyin(word.pinyin);
  return a.length > 0 && a === b;
}

// Gợi ý từng âm tiết: trả danh sách âm tiết Pinyin của từ (theo khoảng trắng).
export function pinyinSyllables(word) {
  return (word && word.pinyin ? word.pinyin.trim().split(/\s+/) : []);
}

// Số ký tự đúng ở đầu (để hiện tiến độ gõ gần đúng).
export function pinyinPrefixMatch(input, word) {
  const a = normalizePinyin(input);
  const b = normalizePinyin(word && word.pinyin);
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n += 1;
  return n;
}

// ---------- Điền từ vào câu ví dụ ----------

// Tạo câu khuyết: thay chữ Hán của từ trong câu ví dụ bằng "＿＿".
// Trả về {zhBlank, zhFull, pinyin, vi} hoặc null nếu câu ví dụ không chứa từ.
export function makeFillBlank(word) {
  const ex = word && word.example;
  if (!ex || !ex.zh || !ex.zh.includes(word.hanzi)) return null;
  return {
    wordId: word.id,
    zhBlank: ex.zh.split(word.hanzi).join('＿＿'),
    zhFull: ex.zh,
    pinyin: ex.pinyin || '',
    vi: ex.vi || '',
  };
}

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

// Một câu điền từ: câu khuyết + 4 lựa chọn chữ Hán (ưu tiên cùng nhóm).
export function makeFillQuestion(word, pool, rand) {
  const blank = makeFillBlank(word);
  if (!blank) return null;
  const sameTopic = (pool || []).filter((w) => w.id !== word.id && w.topic === word.topic);
  const others = (pool || []).filter((w) => w.id !== word.id && w.topic !== word.topic);
  const distractors = shuffle(sameTopic, rand).concat(shuffle(others, rand)).slice(0, 3);
  const options = shuffle([word].concat(distractors), rand).map((w) => ({
    id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning,
  }));
  return Object.assign({}, blank, { options, answerId: word.id });
}

// Một lượt luyện gõ/điền gồm count câu, không trùng từ. mode: 'pinyin' | 'fill'.
export function makeTypingSession(words, mode, count, rand) {
  const n = Math.min(count || 10, (words || []).length);
  const picked = shuffle(words || [], rand).slice(0, n);
  if (mode === 'fill') {
    return picked.map((w) => makeFillQuestion(w, words, rand)).filter(Boolean);
  }
  return picked.map((w) => ({
    wordId: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning, icon: w.icon,
  }));
}

// Chấm một lượt luyện gõ: answers là mảng boolean đúng/sai theo thứ tự câu.
export function scoreTyping(questions, answers) {
  let correct = 0;
  (questions || []).forEach((q, i) => {
    if (answers && answers[i]) correct += 1;
  });
  return { correct, total: (questions || []).length };
}

// Danh sách id các từ làm sai trong lượt (để ôn lại).
export function wrongTypingWordIds(questions, answers) {
  const out = [];
  (questions || []).forEach((q, i) => {
    if (!(answers && answers[i])) out.push(q.wordId);
  });
  return out;
}
