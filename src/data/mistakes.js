// Thống kê trả lời theo từng từ — nền cho "ôn tập thông minh theo từ hay sai".
// Logic thuần JS, kiểm thử offline được. Trạng thái: { [wordId]: {seen, wrong, lastWrong} }
// seen: số lần gặp trong bài tập; wrong: số lần trả lời sai; lastWrong: ngày sai gần nhất.

export function recordAnswer(map, wordId, correct, today) {
  const next = Object.assign({}, map || {});
  const cur = Object.assign({ seen: 0, wrong: 0, lastWrong: '' }, next[wordId] || {});
  cur.seen += 1;
  if (!correct) {
    cur.wrong += 1;
    if (today) cur.lastWrong = today;
  }
  next[wordId] = cur;
  return next;
}

// Độ chính xác của một từ: 0–1, hoặc null nếu chưa từng gặp.
export function wordAccuracy(stat) {
  if (!stat || !stat.seen) return null;
  return (stat.seen - stat.wrong) / stat.seen;
}

// Điểm yếu của một từ: càng cao càng cần ôn. Sai nhiều + gặp ít mà sai vẫn tính nặng.
// Trả 0 nếu chưa gặp hoặc chưa sai lần nào.
export function weaknessScore(stat) {
  if (!stat || !stat.seen || !stat.wrong) return 0;
  const rate = stat.wrong / stat.seen;
  return Math.round((stat.wrong * 2 + rate * 5) * 100) / 100;
}

// Danh sách từ yếu nhất (đã từng sai), sắp xếp giảm dần theo điểm yếu.
// Trả về [{word, seen, wrong, accuracy, score}].
export function weakestWords(words, map, limit) {
  const m = map || {};
  const out = [];
  (words || []).forEach((w) => {
    const s = m[w.id];
    const score = weaknessScore(s);
    if (score > 0) {
      out.push({ word: w, seen: s.seen, wrong: s.wrong, accuracy: wordAccuracy(s), score });
    }
  });
  out.sort((a, b) => (b.score - a.score) || (b.wrong - a.wrong));
  return limit ? out.slice(0, limit) : out;
}

// Chọn từ cho một lượt ôn thông minh: ưu tiên từ hay sai nhất, rồi từ đến hạn SRS,
// cuối cùng từ chưa học. Không trùng id. Trả về mảng word objects.
export function smartReviewWords(words, map, dueIds, learned, count) {
  const n = count || 10;
  const picked = [];
  const seen = new Set();
  const byId = {};
  (words || []).forEach((w) => { byId[w.id] = w; });

  weakestWords(words, map).forEach((x) => {
    if (picked.length < n && !seen.has(x.word.id)) {
      seen.add(x.word.id);
      picked.push(x.word);
    }
  });
  (dueIds || []).forEach((id) => {
    if (picked.length < n && byId[id] && !seen.has(id)) {
      seen.add(id);
      picked.push(byId[id]);
    }
  });
  (words || []).forEach((w) => {
    if (picked.length < n && !seen.has(w.id) && !(learned && learned[w.id])) {
      seen.add(w.id);
      picked.push(w);
    }
  });
  (words || []).forEach((w) => {
    if (picked.length < n && !seen.has(w.id)) {
      seen.add(w.id);
      picked.push(w);
    }
  });
  return picked;
}

// Thống kê tổng: số từ đã gặp, tổng lượt trả lời, tổng sai, độ chính xác chung.
export function answerStats(words, map) {
  const m = map || {};
  let seenWords = 0;
  let totalSeen = 0;
  let totalWrong = 0;
  (words || []).forEach((w) => {
    const s = m[w.id];
    if (s && s.seen) {
      seenWords += 1;
      totalSeen += s.seen;
      totalWrong += s.wrong;
    }
  });
  return {
    seenWords,
    totalSeen,
    totalWrong,
    accuracy: totalSeen > 0 ? (totalSeen - totalWrong) / totalSeen : null,
  };
}

// Độ chính xác theo nhóm chủ đề: [{topicId, seen, wrong, accuracy}] chỉ tính nhóm đã gặp.
export function accuracyByTopic(words, map) {
  const m = map || {};
  const byTopic = {};
  (words || []).forEach((w) => {
    const s = m[w.id];
    if (!s || !s.seen) return;
    if (!byTopic[w.topic]) byTopic[w.topic] = { topicId: w.topic, seen: 0, wrong: 0 };
    byTopic[w.topic].seen += s.seen;
    byTopic[w.topic].wrong += s.wrong;
  });
  return Object.values(byTopic).map((x) => Object.assign({}, x, {
    accuracy: x.seen > 0 ? (x.seen - x.wrong) / x.seen : null,
  }));
}
