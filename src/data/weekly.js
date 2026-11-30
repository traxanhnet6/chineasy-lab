// Thi xếp hạng tuần (trên máy) + từ của ngày + huy hiệu thành tích — logic thuần JS.
// LƯU Ý: xếp hạng hiện chỉ tính trên máy của người học (điểm tuần + hạng theo mốc),
// chưa có máy chủ nên chưa so được với người học khác — khi có máy chủ sẽ nối bảng thật.

import { addDays } from './srs';

// ---------- Điểm tuần & hạng ----------

// Điểm học của một ngày: trả lời đúng là chính, từ mới + lượt học cộng thêm.
export function dayScore(stats) {
  if (!stats) return 0;
  return (stats.correct || 0) * 2 + ((stats.answers || 0) - (stats.correct || 0)) * 1
    + (stats.words || 0) * 5 + (stats.sessions || 0) * 10;
}

// Thứ Hai của tuần chứa ngày dateStr ('YYYY-MM-DD').
export function weekStart(dateStr) {
  const d = new Date(dateStr + 'T00:00:00Z');
  const dow = d.getUTCDay(); // 0 = Chủ Nhật
  const back = dow === 0 ? 6 : dow - 1;
  return addDays(dateStr, -back);
}

// Điểm của tuần bắt đầu từ mondayStr.
export function weekScore(activity, mondayStr) {
  const days = (activity && activity.days) || {};
  let total = 0;
  for (let i = 0; i < 7; i++) total += dayScore(days[addDays(mondayStr, i)]);
  return total;
}

// Các mốc hạng tuần (điểm tối thiểu → hạng). Hạng càng cao càng khó.
export const WEEK_TIERS = [
  { id: 'bronze', min: 0 },
  { id: 'silver', min: 100 },
  { id: 'gold', min: 250 },
  { id: 'platinum', min: 450 },
  { id: 'diamond', min: 700 },
];

export function tierForScore(score) {
  let current = WEEK_TIERS[0];
  WEEK_TIERS.forEach((t) => {
    if (score >= t.min) current = t;
  });
  const idx = WEEK_TIERS.indexOf(current);
  const next = WEEK_TIERS[idx + 1] || null;
  return { tier: current, next, toNext: next ? next.min - score : 0 };
}

// Tổng hợp xếp hạng tuần: điểm tuần này, tuần trước, hạng, điểm 4 tuần gần nhất.
export function weeklySummary(activity, today) {
  const monday = weekStart(today);
  const thisWeek = weekScore(activity, monday);
  const lastWeek = weekScore(activity, addDays(monday, -7));
  const weeks = [];
  for (let i = 3; i >= 0; i--) {
    const start = addDays(monday, -7 * i);
    weeks.push({ start, score: weekScore(activity, start) });
  }
  const t = tierForScore(thisWeek);
  return { monday, thisWeek, lastWeek, weeks, tier: t.tier, next: t.next, toNext: t.toNext };
}

// ---------- Từ của ngày ----------

// Từ của ngày: chọn ổn định theo ngày (cùng một ngày luôn ra cùng một từ).
export function wordOfDay(words, dateStr) {
  if (!words || words.length === 0) return null;
  let h = 0;
  const s = String(dateStr || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003;
  return words[h % words.length];
}

// ---------- Huy hiệu thành tích ----------

// Danh sách huy hiệu: id + điều kiện nhận (kiểm tra bằng hàm badgesEarned).
export const BADGES = [
  { id: 'firstWord' },   // học từ đầu tiên
  { id: 'words10' },     // học 10 từ
  { id: 'words50' },     // học 50 từ
  { id: 'words100' },    // học 100 từ
  { id: 'wordsAll' },    // học đủ mọi từ
  { id: 'streak3' },     // chuỗi 3 ngày
  { id: 'streak7' },     // chuỗi 7 ngày
  { id: 'streak30' },    // chuỗi 30 ngày
  { id: 'answers100' },  // trả lời 100 câu
  { id: 'accuracy90' },  // độ chính xác >= 90% (ít nhất 50 câu)
  { id: 'goal7' },       // đạt mục tiêu ngày 7 lần
  { id: 'sessions10' },  // hoàn thành 10 lượt học
];

// Tính huy hiệu đã nhận từ số liệu tổng hợp.
// input: {learnedCount, totalWords, bestStreak, totalAnswers, accuracy, goalDays, totalSessions}
export function badgesEarned(input) {
  const x = input || {};
  const earned = [];
  const add = (id, cond) => { if (cond) earned.push(id); };
  add('firstWord', (x.learnedCount || 0) >= 1);
  add('words10', (x.learnedCount || 0) >= 10);
  add('words50', (x.learnedCount || 0) >= 50);
  add('words100', (x.learnedCount || 0) >= 100);
  add('wordsAll', (x.totalWords || 0) > 0 && (x.learnedCount || 0) >= x.totalWords);
  add('streak3', (x.bestStreak || 0) >= 3);
  add('streak7', (x.bestStreak || 0) >= 7);
  add('streak30', (x.bestStreak || 0) >= 30);
  add('answers100', (x.totalAnswers || 0) >= 100);
  add('accuracy90', (x.totalAnswers || 0) >= 50 && (x.accuracy || 0) >= 0.9);
  add('goal7', (x.goalDays || 0) >= 7);
  add('sessions10', (x.totalSessions || 0) >= 10);
  return earned;
}

// Đếm số ngày đạt mục tiêu trong nhật ký hoạt động.
export function countGoalDays(activity) {
  const goal = (activity && activity.goal) || 10;
  const days = (activity && activity.days) || {};
  return Object.values(days).filter((s) => (s.words || 0) >= goal).length;
}

export function countSessions(activity) {
  const days = (activity && activity.days) || {};
  return Object.values(days).reduce((a, s) => a + (s.sessions || 0), 0);
}
