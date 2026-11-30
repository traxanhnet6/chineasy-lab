// Logic tạo quiz 4 lựa chọn — thuần JS, kiểm thử offline được bằng node.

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

// Tạo 1 câu hỏi: cho chữ Hán, chọn nghĩa đúng trong 4 đáp án.
// Ưu tiên đáp án nhiễu cùng nhóm chủ đề cho khó vừa phải.
// Mỗi đáp án mang đủ chữ Hán + Pinyin + nghĩa để dùng cho 3 chế độ bài tập:
// (1) nhìn chữ Hán chọn nghĩa, (2) nhìn nghĩa chọn chữ Hán, (3) nghe phát âm chọn nghĩa.
export function makeQuestion(word, pool, rand) {
  const sameTopic = pool.filter((w) => w.id !== word.id && w.topic === word.topic);
  const others = pool.filter((w) => w.id !== word.id && w.topic !== word.topic);
  const distractors = shuffle(sameTopic, rand)
    .concat(shuffle(others, rand))
    .slice(0, 3);
  const options = shuffle([word].concat(distractors), rand);
  return {
    wordId: word.id,
    hanzi: word.hanzi,
    pinyin: word.pinyin,
    meaning: word.meaning,
    options: options.map((w) => ({ id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning })),
    answerId: word.id,
  };
}

// Tạo 1 lượt quiz gồm count câu, không trùng từ.
export function makeQuiz(pool, count, rand) {
  const n = Math.min(count || 10, pool.length);
  const picked = shuffle(pool, rand).slice(0, n);
  return picked.map((w) => makeQuestion(w, pool, rand));
}

export function scoreQuiz(questions, answers) {
  let correct = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answerId) correct += 1;
  });
  return { correct, total: questions.length };
}

// Trộn thứ tự thẻ học (trả bản sao đã trộn, không sửa mảng gốc).
export function shuffleWords(words, rand) {
  return shuffle(words, rand);
}

// Danh sách id các từ trả lời sai trong một lượt quiz (để ôn lại).
export function wrongWordIds(questions, answers) {
  const out = [];
  questions.forEach((q, i) => {
    if (answers[i] !== q.answerId) out.push(q.wordId);
  });
  return out;
}
