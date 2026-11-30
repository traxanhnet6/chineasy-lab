// Thống kê phát âm theo âm tiết hay sai nhất — logic thuần JS.
// Mỗi lần luyện nói ghi lại một bản ghi:
//   {wordId, hanzi, pinyin, score, syllables: [{text, tone, score}], date}
// Module tổng hợp: âm tiết nào điểm thấp nhất, thanh điệu nào yếu nhất,
// và danh sách từ chứa các âm tiết yếu để luyện lại.

export const SPEAK_STATS_MAX = 200; // giữ tối đa số lần nói gần nhất
export const SPEAK_WEAK_THRESHOLD = 60; // điểm dưới mức này coi là âm yếu

// Thêm một lần nói vào lịch sử (mới nhất ở đầu, cắt phần thừa ở cuối).
export function recordSpeakingAttempt(list, attempt) {
  const next = [attempt].concat(list || []);
  return next.slice(0, SPEAK_STATS_MAX);
}

// Thống kê theo âm tiết: [{text, count, avgScore, weakCount}] sắp xếp điểm thấp trước.
export function syllableStats(list) {
  const map = {};
  (list || []).forEach((a) => {
    ((a && a.syllables) || []).forEach((s) => {
      const key = s.text || '';
      if (!key) return;
      if (!map[key]) map[key] = { text: key, count: 0, sum: 0, weakCount: 0 };
      map[key].count += 1;
      map[key].sum += s.score || 0;
      if ((s.score || 0) < SPEAK_WEAK_THRESHOLD) map[key].weakCount += 1;
    });
  });
  return Object.keys(map).map((k) => {
    const v = map[k];
    return { text: v.text, count: v.count, avgScore: Math.round(v.sum / v.count), weakCount: v.weakCount };
  }).sort((a, b) => (a.avgScore - b.avgScore) || (b.weakCount - a.weakCount));
}

// Các âm tiết hay sai nhất (điểm trung bình thấp nhất), tối đa `limit` âm.
export function weakestSyllables(list, limit) {
  return syllableStats(list).slice(0, limit || 10);
}

// Thống kê theo thanh điệu 1–5: [{tone, count, avgScore}] (thanh 5 = thanh nhẹ).
export function toneStats(list) {
  const out = [1, 2, 3, 4, 5].map((tone) => ({ tone, count: 0, sum: 0 }));
  (list || []).forEach((a) => {
    ((a && a.syllables) || []).forEach((s) => {
      const t = s.tone;
      if (t >= 1 && t <= 5) {
        out[t - 1].count += 1;
        out[t - 1].sum += s.score || 0;
      }
    });
  });
  return out.map((v) => ({ tone: v.tone, count: v.count, avgScore: v.count > 0 ? Math.round(v.sum / v.count) : 0 }));
}

// Tổng quan luyện nói: số lần nói, điểm trung bình, lần gần nhất.
export function speakingSummary(list) {
  const attempts = list || [];
  const total = attempts.length;
  const avg = total > 0 ? Math.round(attempts.reduce((s, a) => s + ((a && a.score) || 0), 0) / total) : 0;
  return { attempts: total, avgScore: avg, lastDate: total > 0 ? (attempts[0].date || null) : null };
}

// Các từ chứa âm tiết yếu (để đưa vào bộ thẻ học lại): trả mảng id từ, không trùng.
export function wordsWithWeakSyllables(list, words, limit) {
  const weakTexts = new Set(weakestSyllables(list, limit || 10).map((s) => s.text));
  if (weakTexts.size === 0) return [];
  const byId = {};
  (words || []).forEach((w) => { byId[w.id] = w; });
  const out = [];
  const seen = new Set();
  (list || []).forEach((a) => {
    if (!a || !a.wordId || seen.has(a.wordId) || !byId[a.wordId]) return;
    const hasWeak = ((a.syllables || []).some((s) => weakTexts.has(s.text) && (s.score || 0) < SPEAK_WEAK_THRESHOLD));
    if (hasWeak) {
      seen.add(a.wordId);
      out.push(a.wordId);
    }
  });
  return out;
}
