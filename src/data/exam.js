// Logic "Thi thử": bài thi trộn 4 loại câu hỏi (chữ Hán→nghĩa, nghĩa→chữ Hán,
// nghe→nghĩa, nghe→chữ Hán), chấm điểm cuối bài + xếp loại.
// Logic thuần JS, kiểm thử offline được bằng node.

export const EXAM_QUESTIONS = 20;
export const EXAM_TYPES = ['h2m', 'm2h', 'listenM', 'listenH'];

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

// Tạo bài thi: count câu, không trùng từ, loại câu hỏi xoay đều 4 loại.
// Mỗi câu: {wordId, type, hanzi, pinyin, meaning, icon, options, answerId}
export function makeExam(words, count, rand) {
  const rng = rand || Math.random;
  if (!words || words.length < 4) return [];
  const n = Math.min(count || EXAM_QUESTIONS, words.length);
  const picked = shuffle(words, rng).slice(0, n);
  return picked.map((w, i) => {
    const sameTopic = words.filter((x) => x.id !== w.id && x.topic === w.topic);
    const others = words.filter((x) => x.id !== w.id && x.topic !== w.topic);
    const distractors = shuffle(sameTopic, rng).concat(shuffle(others, rng)).slice(0, 3);
    const options = shuffle([w].concat(distractors), rng).map((x) => ({
      id: x.id, hanzi: x.hanzi, pinyin: x.pinyin, meaning: x.meaning,
    }));
    return {
      wordId: w.id,
      type: EXAM_TYPES[i % EXAM_TYPES.length],
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      meaning: w.meaning,
      icon: w.icon,
      options,
      answerId: w.id,
    };
  });
}

// Xếp loại theo phần trăm đúng: >=90 'excellent', >=75 'good', >=50 'fair', còn lại 'keepGoing'.
export function examGrade(pct) {
  const p = Math.max(0, Math.min(100, pct || 0));
  if (p >= 90) return 'excellent';
  if (p >= 75) return 'good';
  if (p >= 50) return 'fair';
  return 'keepGoing';
}

// Chấm bài thi: trả về {correct, total, pct, grade, wrongIds, byType}.
export function scoreExam(questions, answers) {
  let correct = 0;
  const wrongIds = [];
  const byType = {};
  questions.forEach((q, i) => {
    if (!byType[q.type]) byType[q.type] = { correct: 0, total: 0 };
    byType[q.type].total += 1;
    if (answers[i] === q.answerId) {
      correct += 1;
      byType[q.type].correct += 1;
    } else {
      wrongIds.push(q.wordId);
    }
  });
  const total = questions.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return { correct, total, pct, grade: examGrade(pct), wrongIds, byType };
}

// ---------- Thi thử HSK có giờ (mới v1.24) ----------
// Bài thi theo cấp HSK với đồng hồ đếm ngược: hết giờ tự nộp bài.
// Thời gian gợi ý: mỗi câu 45 giây (số tạm đội đặt, chờ Bui phán).

export const EXAM_SECONDS_PER_QUESTION = 45;

export function examTimeLimit(count) {
  return Math.max(60, (count || EXAM_QUESTIONS) * EXAM_SECONDS_PER_QUESTION);
}

// Tạo bài thi có giờ từ danh sách từ đã lọc theo cấp HSK (màn hình lọc bằng wordsByHsk).
export function makeTimedExam(words, count, rand) {
  const questions = makeExam(words, count || EXAM_QUESTIONS, rand);
  return { questions, timeLimitSec: examTimeLimit(questions.length) };
}

// Định dạng đồng hồ mm:ss cho màn hình thi.
export function formatExamClock(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
