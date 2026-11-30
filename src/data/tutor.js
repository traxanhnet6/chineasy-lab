// Gia sư hỏi đáp bằng dữ liệu trong app (mới v1.24) — logic thuần JS.
// Trả lời từ kho từ vựng + điểm ngữ pháp sẵn có, KHÔNG gọi dịch vụ ngoài.
// Người học gõ câu hỏi (chữ Hán / Pinyin / nghĩa / từ khóa ngữ pháp),
// gia sư tìm mục khớp nhất và trả về thẻ trả lời có cấu trúc.

import { searchWords, stripMarks } from './vocab';
import { GRAMMAR_POINTS } from './grammar';

export const TUTOR_MAX_RESULTS = 5;

// Từ khóa gợi ý câu hỏi mẫu (hiển thị trên màn hình gia sư).
export const TUTOR_SUGGESTIONS = [
  { vi: 'Từ "cảm ơn" tiếng Trung là gì?', en: 'How do you say "thank you" in Chinese?', q: 'cảm ơn' },
  { vi: 'Chữ 学习 nghĩa là gì?', en: 'What does 学习 mean?', q: '学习' },
  { vi: 'Ngữ pháp 是 dùng thế nào?', en: 'How is the grammar 是 used?', q: '是' },
  { vi: 'Từ nào nghĩa là "mèo"?', en: 'Which word means "cat"?', q: 'mèo' },
];

function grammarScore(point, q, qn) {
  const texts = [
    point.pattern,
    point.title && point.title.vi, point.title && point.title.en,
    point.explain && point.explain.vi, point.explain && point.explain.en,
  ].filter(Boolean);
  let score = 0;
  for (const tx of texts) {
    if (tx.includes(q)) score += 2;
    else if (stripMarks(tx).includes(qn)) score += 1;
  }
  return score;
}

// Hỏi gia sư: trả {words: [...từ khớp], grammar: [...điểm ngữ pháp khớp], found: bool}
export function askTutor(question) {
  const q = String(question || '').trim();
  if (!q) return { words: [], grammar: [], found: false };
  const qn = stripMarks(q);
  const words = searchWords(q).slice(0, TUTOR_MAX_RESULTS);
  const grammar = GRAMMAR_POINTS
    .map((p) => ({ point: p, score: grammarScore(p, q, qn) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.point);
  return { words, grammar, found: words.length > 0 || grammar.length > 0 };
}

// Câu trả lời dạng chữ (cho hiển thị nhanh / đọc bằng TTS).
export function tutorAnswerText(result, lang) {
  const r = result || { words: [], grammar: [] };
  const en = lang === 'en';
  if (!r.found) {
    return en
      ? 'I could not find that in the app data yet. Try a Chinese word, Pinyin, or a meaning.'
      : 'Chưa tìm thấy trong dữ liệu của app. Hãy thử gõ chữ Hán, Pinyin hoặc nghĩa của từ.';
  }
  const lines = [];
  for (const w of r.words) {
    lines.push(`${w.hanzi} (${w.pinyin}) — ${w.meaning}`);
  }
  for (const p of r.grammar) {
    const title = (p.title && (p.title[lang] || p.title.vi)) || p.pattern;
    const explain = (p.explain && (p.explain[lang] || p.explain.vi)) || '';
    lines.push(`${title}: ${explain}`);
  }
  return lines.join('\n');
}
