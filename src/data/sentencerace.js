// Trò ghép câu tốc độ theo chủ đề đời sống — logic thuần JS.
// Khác ghép câu thường (sentence.js): người học chọn một nhóm chủ đề đời sống
// (gia đình, trường học, mua sắm...), rồi ghép càng nhiều câu càng tốt trong thời gian
// giới hạn; điểm cộng thêm theo tốc độ (câu ghép càng nhanh điểm càng cao).

import { makeSentenceQuestion, checkSentence } from './sentence';

export const RACE_SECONDS = 60;
export const RACE_BASE_POINTS = 10; // điểm gốc cho một câu ghép đúng
export const RACE_MAX_BONUS = 10; // điểm thưởng tối đa theo tốc độ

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

// Các chủ đề đời sống dùng cho trò ghép câu tốc độ (id nhóm trong vocab.js).
export const RACE_TOPICS = [
  'gia-dinh', 'truong-hoc', 'do-an', 'mua-sam', 'du-lich',
  'cong-viec', 'tham-quan', 'kinh-doanh', 'y-te', 'cong-nghe',
];

// Một câu ghép tốc độ từ một từ của chủ đề đã chọn (dùng chung cơ chế sentence.js).
export function makeRaceQuestion(words, topicId, usedIds, rand) {
  const used = new Set(usedIds || []);
  const inTopic = (words || []).filter((w) => w.topic === topicId && !used.has(w.id));
  const pool = shuffle(inTopic, rand);
  for (let i = 0; i < pool.length; i++) {
    const q = makeSentenceQuestion(pool[i], words, rand);
    if (q) return q;
  }
  return null;
}

// Điểm một câu ghép đúng theo số giây đã dùng: đúng = điểm gốc + thưởng tốc độ
// (ghép trong 5 giây trở xuống được trọn thưởng, chậm dần về 0 ở 20 giây).
export function racePoints(secondsUsed) {
  const s = Math.max(0, secondsUsed || 0);
  let bonus;
  if (s <= 5) bonus = RACE_MAX_BONUS;
  else if (s >= 20) bonus = 0;
  else bonus = Math.round(RACE_MAX_BONUS * (1 - (s - 5) / 15));
  return RACE_BASE_POINTS + bonus;
}

// Tổng kết một lượt đua: results là mảng {ok, seconds} theo thứ tự câu đã làm.
export function scoreRace(results) {
  const list = results || [];
  let points = 0;
  let correct = 0;
  list.forEach((r) => {
    if (r && r.ok) {
      correct += 1;
      points += racePoints(r.seconds);
    }
  });
  const total = list.length;
  return {
    points,
    correct,
    total,
    pct: total > 0 ? Math.round((correct / total) * 100) : 0,
  };
}

export { checkSentence };
