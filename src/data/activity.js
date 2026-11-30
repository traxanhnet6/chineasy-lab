// Nhật ký hoạt động học theo ngày — nền cho mục tiêu ngày + chuỗi ngày học (streak).
// Logic thuần JS, kiểm thử offline được.
// Trạng thái: { goal: số từ mục tiêu mỗi ngày, days: { 'YYYY-MM-DD': {words, answers, correct, sessions} } }
// words: số từ mới đánh dấu đã học trong ngày; answers/correct: lượt trả lời bài tập;
// sessions: số lượt học hoàn thành (bài học theo bước, truyện, thi thử...).

import { addDays } from './srs';

export const DEFAULT_DAILY_GOAL = 10;
export const GOAL_OPTIONS = [5, 10, 15, 20];

export function emptyActivity() {
  return { goal: DEFAULT_DAILY_GOAL, days: {} };
}

function dayOf(activity, dateStr) {
  const days = (activity && activity.days) || {};
  const d = Object.assign({ words: 0, answers: 0, correct: 0, sessions: 0 }, days[dateStr] || {});
  d.hours = Object.assign({}, d.hours || {});
  return d;
}

// Ghi thêm hoạt động cho một ngày. patch: {words, answers, correct, sessions} (cộng dồn),
// patch.hour (0–23) ghi giờ học để nhắc ôn thông minh đoán giờ học quen thuộc (v1.18).
// Trả bản sao mới, không sửa bản cũ.
export function recordActivity(activity, dateStr, patch) {
  const base = activity && typeof activity === 'object' ? activity : emptyActivity();
  const days = Object.assign({}, base.days || {});
  const cur = dayOf(base, dateStr);
  const p = patch || {};
  cur.words += p.words || 0;
  cur.answers += p.answers || 0;
  cur.correct += p.correct || 0;
  cur.sessions += p.sessions || 0;
  if (typeof p.hour === 'number' && p.hour >= 0 && p.hour <= 23) {
    cur.hours[p.hour] = (cur.hours[p.hour] || 0) + 1;
  }
  days[dateStr] = cur;
  return Object.assign({}, base, { days });
}

export function setDailyGoal(activity, goal) {
  const base = activity && typeof activity === 'object' ? activity : emptyActivity();
  const g = GOAL_OPTIONS.includes(goal) ? goal : DEFAULT_DAILY_GOAL;
  return Object.assign({}, base, { goal: g });
}

export function dayStats(activity, dateStr) {
  return dayOf(activity, dateStr);
}

// Một ngày được tính là "có học" khi có từ mới, hoặc có trả lời bài tập, hoặc có lượt học.
export function isActiveDay(stats) {
  return !!stats && (stats.words > 0 || stats.answers > 0 || stats.sessions > 0);
}

// Ngày đạt mục tiêu khi số từ mới >= mục tiêu ngày.
export function isGoalDay(activity, dateStr) {
  const goal = (activity && activity.goal) || DEFAULT_DAILY_GOAL;
  return dayOf(activity, dateStr).words >= goal;
}

// Chuỗi ngày học liên tiếp tính tới hôm nay (hôm nay chưa học vẫn tính chuỗi tới hôm qua).
export function currentStreak(activity, today) {
  const days = (activity && activity.days) || {};
  let cursor = today;
  if (!isActiveDay(days[cursor])) cursor = addDays(cursor, -1);
  let streak = 0;
  while (isActiveDay(days[cursor])) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

// Chuỗi ngày học dài nhất từng có.
export function bestStreak(activity) {
  const days = (activity && activity.days) || {};
  const dates = Object.keys(days).filter((d) => isActiveDay(days[d])).sort();
  let best = 0;
  let run = 0;
  let prev = null;
  dates.forEach((d) => {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    if (run > best) best = run;
    prev = d;
  });
  return best;
}

// Tiến độ mục tiêu hôm nay: {done, goal, ratio, reached}.
export function todayGoalProgress(activity, today) {
  const goal = (activity && activity.goal) || DEFAULT_DAILY_GOAL;
  const done = dayOf(activity, today).words;
  return { done, goal, ratio: goal > 0 ? Math.min(1, done / goal) : 0, reached: done >= goal };
}

// Hoạt động 7 ngày gần nhất (cũ → mới): [{date, words, answers, correct, sessions, active, goalReached}].
export function last7Days(activity, today) {
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const date = addDays(today, -i);
    const s = dayOf(activity, date);
    out.push(Object.assign({ date }, s, {
      active: isActiveDay(s),
      goalReached: isGoalDay(activity, date),
    }));
  }
  return out;
}

// Tổng số ngày đã học + tổng từ mới mọi thời gian.
export function activityTotals(activity) {
  const days = (activity && activity.days) || {};
  let activeDays = 0;
  let totalWords = 0;
  let totalAnswers = 0;
  let totalCorrect = 0;
  Object.values(days).forEach((s) => {
    if (isActiveDay(s)) activeDays += 1;
    totalWords += s.words || 0;
    totalAnswers += s.answers || 0;
    totalCorrect += s.correct || 0;
  });
  return { activeDays, totalWords, totalAnswers, totalCorrect };
}
