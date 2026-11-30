// Ôn lặp lại (spaced repetition) kiểu SM-2 rút gọn — logic thuần JS, kiểm thử offline được.
// Trạng thái mỗi từ: {reps, interval, ease, due, lapses}
//   reps: số lần nhớ đúng liên tiếp; interval: số ngày tới lần ôn kế;
//   ease: hệ số dễ (1.3–2.8); due: ngày đến hạn 'YYYY-MM-DD'; lapses: số lần quên.
// Chấm điểm 3 mức: 'again' (quên) | 'hard' (nhớ khó) | 'easy' (dễ).

export const MIN_EASE = 1.3;
export const MAX_EASE = 2.8;

export function newSrsState() {
  return { reps: 0, interval: 0, ease: 2.5, due: '', lapses: 0 };
}

// Cộng n ngày vào ngày 'YYYY-MM-DD', trả về 'YYYY-MM-DD'.
export function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function todayStr(now) {
  const d = now ? new Date(now) : new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

// Chấm một từ sau khi ôn. grade: 'again' | 'hard' | 'easy'. today: 'YYYY-MM-DD'.
export function gradeSrs(state, grade, today) {
  const s = Object.assign(newSrsState(), state || {});
  if (grade === 'again') {
    s.reps = 0;
    s.interval = 0;
    s.lapses += 1;
    s.ease = Math.max(MIN_EASE, Math.round((s.ease - 0.2) * 100) / 100);
  } else if (grade === 'hard') {
    s.interval = s.reps === 0 ? 1 : Math.max(1, Math.round(s.interval * 1.2));
    s.reps += 1;
    s.ease = Math.max(MIN_EASE, Math.round((s.ease - 0.15) * 100) / 100);
  } else {
    // easy
    if (s.reps === 0) s.interval = 1;
    else if (s.reps === 1) s.interval = 3;
    else s.interval = Math.max(1, Math.round(s.interval * s.ease));
    s.reps += 1;
    s.ease = Math.min(MAX_EASE, Math.round((s.ease + 0.1) * 100) / 100);
  }
  s.due = addDays(today, s.interval);
  return s;
}

// Từ đến hạn ôn hôm nay: từ chưa có trạng thái (mới) + từ có due <= today.
// Trả về mảng id giữ thứ tự của danh sách từ truyền vào.
export function dueWordIds(words, srsMap, today) {
  const map = srsMap || {};
  return words
    .filter((w) => {
      const s = map[w.id];
      if (!s) return true;
      return !s.due || s.due <= today;
    })
    .map((w) => w.id);
}

// Thống kê nhanh: số từ đến hạn, số từ đã vào vòng ôn, số từ nhớ tốt (reps >= 3).
export function srsStats(words, srsMap, today) {
  const map = srsMap || {};
  const due = dueWordIds(words, map, today).length;
  const inReview = words.filter((w) => !!map[w.id]).length;
  const mastered = words.filter((w) => map[w.id] && map[w.id].reps >= 3).length;
  return { due, inReview, mastered, total: words.length };
}
