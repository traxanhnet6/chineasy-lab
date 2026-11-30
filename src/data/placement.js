// Kiểm tra xếp lớp — logic thuần JS, kiểm thử offline được.
// Kiểu SuperChinese: bài kiểm tra ngắn để biết nên bắt đầu học từ đâu.
// Đề gồm 3 băng độ khó theo cấp HSK (mỗi băng 5 câu chọn nghĩa), chấm theo băng
// rồi gợi ý: cấp HSK nên học tiếp + cấp lộ trình nên bắt đầu.

import { makeQuestion } from './quiz';
import { wordsByHsk } from './hsk';
import { LEVELS, levelWords } from './path';

export const PLACEMENT_PER_BAND = 5;
export const PLACEMENT_PASS_PCT = 70; // đạt ≥70% một băng = đã vững băng đó
// Xếp lớp chỉ đo 3 băng đầu (HSK 1–3) để gợi ý điểm bắt đầu; từ vựng đã có tới HSK 5
// nhưng người mới xếp lớp chỉ cần biết nên bắt đầu ở băng cơ bản nào.
export const PLACEMENT_BANDS = [1, 2, 3];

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

// Đề xếp lớp: mỗi câu gắn band (cấp HSK của từ). Băng nào ít từ thì lấy hết số có.
export function makePlacementTest(words, perBand, rand) {
  const n = perBand || PLACEMENT_PER_BAND;
  const questions = [];
  PLACEMENT_BANDS.forEach((band) => {
    const bandWords = shuffle(wordsByHsk(words, band), rand).slice(0, n);
    bandWords.forEach((w) => {
      const q = makeQuestion(w, words, rand);
      questions.push(Object.assign({}, q, { band }));
    });
  });
  return questions;
}

// Chấm xếp lớp: điểm từng băng + gợi ý điểm bắt đầu.
// - hskStart: cấp HSK nên học tiếp (băng đầu tiên chưa đạt; đạt hết → 3).
// - pathStartIndex: chỉ số cấp lộ trình (0-based) đầu tiên còn nhiều từ chưa vững,
//   ước lượng bằng tỉ lệ từ của cấp thuộc băng chưa đạt.
export function gradePlacement(questions, answers, words) {
  const bands = {};
  PLACEMENT_BANDS.forEach((b) => { bands[b] = { correct: 0, total: 0, pct: 0 }; });
  let correct = 0;
  (questions || []).forEach((q, i) => {
    const band = bands[q.band] || (bands[q.band] = { correct: 0, total: 0, pct: 0 });
    band.total += 1;
    if ((answers || [])[i] === q.answerId) {
      band.correct += 1;
      correct += 1;
    }
  });
  PLACEMENT_BANDS.forEach((b) => {
    const band = bands[b];
    band.pct = band.total > 0 ? Math.round((band.correct / band.total) * 100) : 0;
  });

  let hskStart = PLACEMENT_BANDS[PLACEMENT_BANDS.length - 1];
  for (const b of PLACEMENT_BANDS) {
    if (bands[b].total > 0 && bands[b].pct < PLACEMENT_PASS_PCT) {
      hskStart = b;
      break;
    }
  }

  // Cấp lộ trình gợi ý: cấp đầu tiên mà quá nửa số từ thuộc băng ≥ hskStart.
  let pathStartIndex = 0;
  if (words) {
    const idx = LEVELS.findIndex((level) => {
      const ws = levelWords(level, words);
      if (ws.length === 0) return false;
      const hard = ws.filter((w) => {
        const band = (questions || []).find((q) => q.wordId === w.id);
        return band ? band.band >= hskStart : true;
      }).length;
      return hard / ws.length >= 0.5;
    });
    pathStartIndex = idx >= 0 ? idx : 0;
  }

  const total = (questions || []).length;
  return {
    correct,
    total,
    pct: total > 0 ? Math.round((correct / total) * 100) : 0,
    bands,
    hskStart,
    pathStartIndex,
  };
}
