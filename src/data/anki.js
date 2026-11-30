// Thẻ ghi nhớ kiểu Anki — logic thuần JS, kiểm thử offline được.
// Khác màn Ôn lặp lại cũ (ReviewScreen): bộ thẻ Anki có giới hạn thẻ MỚI mỗi ngày,
// chấm 4 mức (Quên / Khó / Tốt / Dễ) và hiện trước khoảng cách ôn của từng mức.
// Lịch ôn vẫn là SRS chung (src/data/srs.js) — mọi từ đã học đều vào cùng một lịch.

import { gradeSrs, newSrsState } from './srs';

// Số thẻ mới tối đa mỗi lượt Anki (SỐ TẠM, chờ Bui phán).
export const ANKI_NEW_PER_DAY = 10;

export const ANKI_GRADES = ['again', 'hard', 'good', 'easy'];

// Chấm một thẻ theo 4 mức Anki. Trả trạng thái SRS mới (không sửa bản cũ).
// again → quên hẳn (ôn lại hôm nay); hard → nhớ khó; good → nhớ tốt (như 'easy' của SRS);
// easy → nhớ rất dễ: như 'good' nhưng khoảng cách dài hơn ~30% + 1 ngày.
export function gradeAnki(state, grade, today) {
  if (grade === 'again') return gradeSrs(state, 'again', today);
  if (grade === 'hard') return gradeSrs(state, 'hard', today);
  if (grade === 'easy') {
    const s = gradeSrs(state, 'easy', today);
    s.interval = Math.max(1, Math.round(s.interval * 1.3) + 1);
    const d = new Date(today + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + s.interval);
    s.due = d.toISOString().slice(0, 10);
    return s;
  }
  return gradeSrs(state, 'easy', today); // 'good'
}

// Khoảng cách ôn (số ngày) của từng mức chấm, để hiện trên nút chấm.
export function previewAnkiIntervals(state, today) {
  const out = {};
  ANKI_GRADES.forEach((g) => {
    out[g] = gradeAnki(state, g, today).interval;
  });
  return out;
}

// Dựng hàng đợi Anki: từ đã học đến hạn ôn hôm nay trước (theo thứ tự từ vựng),
// rồi tới thẻ mới (chưa vào lịch SRS) tối đa newLimit thẻ.
// Trả [{word, isNew}] — từ chưa học mà chưa đến lượt thẻ mới thì không vào hàng đợi.
export function buildAnkiQueue(words, srsMap, learned, today, newLimit) {
  const map = srsMap || {};
  const learnedMap = learned || {};
  const limit = newLimit === undefined ? ANKI_NEW_PER_DAY : newLimit;
  const due = [];
  const fresh = [];
  (words || []).forEach((w) => {
    const s = map[w.id];
    if (s) {
      if (!s.due || s.due <= today) due.push({ word: w, isNew: false });
    } else if (!learnedMap[w.id]) {
      fresh.push({ word: w, isNew: true });
    } else {
      // Đã đánh dấu học nhưng chưa có lịch SRS → tính là đến hạn.
      due.push({ word: w, isNew: false });
    }
  });
  return due.concat(fresh.slice(0, Math.max(0, limit)));
}

// Thống kê một lượt Anki: grades là mảng mức chấm theo thứ tự thẻ.
export function ankiSessionStats(grades) {
  const out = { again: 0, hard: 0, good: 0, easy: 0, total: 0 };
  (grades || []).forEach((g) => {
    if (out[g] !== undefined) out[g] += 1;
    out.total += 1;
  });
  out.remembered = out.hard + out.good + out.easy;
  out.pct = out.total > 0 ? Math.round((out.remembered / out.total) * 100) : 0;
  return out;
}

// Trạng thái khởi đầu cho thẻ mới (để hiện khoảng cách dự kiến).
export function freshAnkiState() {
  return newSrsState();
}
