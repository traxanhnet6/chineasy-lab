// Chế độ học cho trẻ em — hình to, ít chữ, màu tươi. Chỉ lấy các nhóm gần gũi
// (động vật, màu sắc, số đếm, gia đình, đồ ăn) và bài tập đơn giản chạm nghe + chọn hình.
// Logic thuần JS, kiểm thử offline được.

export const KIDS_TOPICS = ['dong-vat', 'mau-sac', 'so-dem', 'gia-dinh', 'do-an'];

// Bảng màu tươi cho màn trẻ em (nền sáng, nút to nhiều màu).
export const KIDS_COLORS = {
  bg: '#FFF3D6',
  card: '#FFFFFF',
  text: '#5B3A1E',
  accents: ['#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C', '#4DABF7', '#B197FC', '#F783AC'],
};

export const KIDS_QUIZ_QUESTIONS = 6;

export function kidsWords(words) {
  return (words || []).filter((w) => KIDS_TOPICS.includes(w.topic));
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

// Màu nhấn cho một thẻ theo thứ tự (xoay vòng bảng màu tươi).
export function kidsAccent(index) {
  const list = KIDS_COLORS.accents;
  return list[Math.abs(index || 0) % list.length];
}

// Một câu đố trẻ em: nghe/nhìn từ → chọn hình đúng trong 3 lựa chọn to.
export function makeKidsQuestion(word, pool, rand) {
  const others = (pool || []).filter((w) => w.id !== word.id);
  if (others.length < 2) return null;
  const distractors = shuffle(others, rand).slice(0, 2);
  const options = shuffle([word].concat(distractors), rand).map((w) => ({
    id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, icon: w.icon,
  }));
  return { wordId: word.id, hanzi: word.hanzi, pinyin: word.pinyin, icon: word.icon, options, answerId: word.id };
}

// Một lượt đố trẻ em gồm count câu, không trùng từ.
export function makeKidsQuiz(words, count, rand) {
  const pool = kidsWords(words);
  const picked = shuffle(pool, rand).slice(0, Math.min(count || KIDS_QUIZ_QUESTIONS, pool.length));
  return picked.map((w) => makeKidsQuestion(w, pool, rand)).filter(Boolean);
}

// Chấm một lượt đố trẻ em: answers là mảng id đã chọn theo thứ tự câu.
export function scoreKidsQuiz(questions, answers) {
  let correct = 0;
  (questions || []).forEach((q, i) => {
    if (answers && answers[i] === q.answerId) correct += 1;
  });
  const total = (questions || []).length;
  return { correct, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0 };
}
