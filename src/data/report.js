// Báo cáo tuần — tổng hợp 7 ngày gần nhất: từ mới đã học, độ chính xác, từ hay sai,
// số lượt học, ngày đạt mục tiêu, chuỗi ngày học + so sánh với 7 ngày trước đó.
// Logic thuần JS, kiểm thử offline được.

import { addDays } from './srs';
import { dayStats, isGoalDay, currentStreak } from './activity';
import { weakestWords } from './mistakes';

// Tổng hợp một khoảng ngày [startStr .. startStr + days - 1].
export function rangeTotals(activity, startStr, days) {
  let words = 0;
  let answers = 0;
  let correct = 0;
  let sessions = 0;
  let goalDays = 0;
  let activeDays = 0;
  for (let i = 0; i < days; i++) {
    const date = addDays(startStr, i);
    const s = dayStats(activity, date);
    words += s.words || 0;
    answers += s.answers || 0;
    correct += s.correct || 0;
    sessions += s.sessions || 0;
    if (isGoalDay(activity, date)) goalDays += 1;
    if ((s.words || 0) > 0 || (s.answers || 0) > 0 || (s.sessions || 0) > 0) activeDays += 1;
  }
  return {
    words,
    answers,
    correct,
    sessions,
    goalDays,
    activeDays,
    accuracy: answers > 0 ? correct / answers : null,
  };
}

// Báo cáo tuần tính tới `today`: 7 ngày gần nhất + 7 ngày trước đó để so sánh.
export function weeklyReport(activity, mistakes, words, today) {
  const thisStart = addDays(today, -6);
  const prevStart = addDays(today, -13);
  const current = rangeTotals(activity, thisStart, 7);
  const previous = rangeTotals(activity, prevStart, 7);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = addDays(today, -i);
    const s = dayStats(activity, date);
    days.push(Object.assign({ date }, s, { goalReached: isGoalDay(activity, date) }));
  }
  const accDelta = current.accuracy !== null && previous.accuracy !== null
    ? Math.round((current.accuracy - previous.accuracy) * 100)
    : null;
  return {
    start: thisStart,
    end: today,
    days,
    current,
    previous,
    wordsDelta: current.words - previous.words,
    accuracyDelta: accDelta,
    streak: currentStreak(activity, today),
    weakest: weakestWords(words, mistakes, 5),
    hasData: current.answers > 0 || current.words > 0 || current.sessions > 0,
  };
}
