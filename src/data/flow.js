// Vòng học 4 phần kiểu video giới thiệu app học chữ: học → ôn → kiểm tra → luyện nói.
// LẶP LẠI NGẮT QUÃNG (SRS) là cốt lõi: mỗi vòng lấy từ ĐẾN HẠN ÔN trước (ôn xong mới
// học mới), rồi mới tới từ chưa học; kết quả kiểm tra + luyện nói của từng từ được
// đổi thành mức chấm SRS ('again' | 'hard' | 'easy') để cập nhật lịch ôn.
// Logic thuần JS, kiểm thử offline được.

import { makeQuestion } from './quiz';
import { dueWordIds } from './srs';

export const FLOW_PHASES = ['learn', 'review', 'quiz', 'speak'];
export const FLOW_WORDS = 5; // số từ mỗi vòng học

// Phần tiếp theo trong vòng học; hết vòng thì trả null.
export function nextPhase(phase) {
  const i = FLOW_PHASES.indexOf(phase);
  if (i < 0 || i >= FLOW_PHASES.length - 1) return null;
  return FLOW_PHASES[i + 1];
}

// Số thứ tự phần (1..4) để hiện tiến trình; phần lạ trả 0.
export function phaseNumber(phase) {
  const i = FLOW_PHASES.indexOf(phase);
  return i >= 0 ? i + 1 : 0;
}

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

// Dựng một vòng học lấy SRS làm trung tâm: chọn count từ theo thứ tự
// (1) từ đã học ĐẾN HẠN ÔN hôm nay — ôn trước, (2) từ chưa học — học mới sau,
// (3) từ đã học chưa đến hạn. Kèm câu kiểm tra cho từng từ (đáp án nhiễu lấy từ
// toàn bộ từ vựng) và danh sách id các từ đến hạn trong vòng (dueWordIds).
export function buildFlow(vocab, learned, srsMap, today, count, rand) {
  const all = vocab || [];
  const n = count || FLOW_WORDS;
  const knownWords = all.filter((w) => learned && learned[w.id]);
  const dueSet = new Set(dueWordIds(knownWords, srsMap || {}, today || ''));
  const due = knownWords.filter((w) => dueSet.has(w.id));
  const fresh = all.filter((w) => !(learned && learned[w.id]));
  const known = knownWords.filter((w) => !dueSet.has(w.id));
  const pool = shuffle(due, rand).concat(shuffle(fresh, rand)).concat(shuffle(known, rand));
  const words = pool.slice(0, Math.min(n, pool.length));
  const quiz = words.map((w) => makeQuestion(w, all, rand));
  return { words, quiz, dueWordIds: words.filter((w) => dueSet.has(w.id)).map((w) => w.id) };
}

// Mức chấm SRS cho một từ sau vòng học, từ kết quả kiểm tra + luyện nói:
// kiểm tra sai → 'again' (ôn lại ngay); đúng nhưng nói yếu (< 50) → 'hard';
// đúng và nói tốt (hoặc chưa có điểm nói) → 'easy'.
export function flowWordGrade(quizCorrect, speakScore) {
  if (!quizCorrect) return 'again';
  if (typeof speakScore === 'number' && !isNaN(speakScore) && speakScore < 50) return 'hard';
  return 'easy';
}

// Tổng kết vòng học: tỉ lệ đúng phần kiểm tra + điểm nói trung bình + xếp loại.
export function gradeFlow(quizCorrect, quizTotal, speakScores) {
  const total = quizTotal || 0;
  const correct = quizCorrect || 0;
  const quizPct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const scores = (speakScores || []).filter((s) => typeof s === 'number' && !isNaN(s));
  const avgSpeak = scores.length > 0
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : 0;
  const grade = quizPct >= 80 ? 'great' : quizPct >= 50 ? 'good' : 'retry';
  return { quizCorrect: correct, quizTotal: total, quizPct, avgSpeak, grade };
}
