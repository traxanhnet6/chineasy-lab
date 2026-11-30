// Tạo bộ thẻ từ đoạn văn tự dán — logic thuần JS, kiểm thử offline được.
// Kiểu Laoshi ("word list from your own text"): dán một đoạn chữ Hán bất kỳ,
// ứng dụng tách từ theo kiểu khớp dài nhất (longest-match) dựa trên từ vựng sẵn có,
// trả về danh sách từ đã biết để học + số chữ chưa biết (ngoài từ vựng).
// Chấp nhận cả chữ giản thể lẫn phồn thể (đối chiếu qua bảng ở script.js).

import { toTraditional } from './script';

// Xây bảng tra: dạng chữ (giản + phồn) → từ. Ưu tiên khớp dài nhất khi tách.
export function buildWordIndex(words) {
  const index = new Map();
  (words || []).forEach((w) => {
    if (!w || !w.hanzi) return;
    if (!index.has(w.hanzi)) index.set(w.hanzi, w);
    const trad = toTraditional(w.hanzi);
    if (trad !== w.hanzi && !index.has(trad)) index.set(trad, w);
  });
  const maxLen = Math.max(1, ...Array.from(index.keys()).map((k) => Array.from(k).length));
  return { index, maxLen };
}

const CJK = /[\u3400-\u9FFF\uF900-\uFAFF]/;

// Tách đoạn văn thành các đoạn (token): {type:'word', word} | {type:'unknown', text} | {type:'other', text}
// 'other' = ký tự không phải chữ Hán (dấu câu, khoảng trắng, số, chữ Latin...).
export function segmentText(text, words) {
  const { index, maxLen } = buildWordIndex(words);
  const chars = Array.from(String(text || ''));
  const tokens = [];
  let i = 0;
  const pushOther = (ch) => {
    const last = tokens[tokens.length - 1];
    if (last && last.type === 'other') last.text += ch;
    else tokens.push({ type: 'other', text: ch });
  };
  while (i < chars.length) {
    const ch = chars[i];
    if (!CJK.test(ch)) {
      pushOther(ch);
      i += 1;
      continue;
    }
    let matched = null;
    let matchedLen = 0;
    for (let len = Math.min(maxLen, chars.length - i); len >= 1; len--) {
      const cand = chars.slice(i, i + len).join('');
      if (index.has(cand)) {
        matched = index.get(cand);
        matchedLen = len;
        break;
      }
    }
    if (matched) {
      tokens.push({ type: 'word', word: matched, text: chars.slice(i, i + matchedLen).join('') });
      i += matchedLen;
    } else {
      const last = tokens[tokens.length - 1];
      if (last && last.type === 'unknown') last.text += ch;
      else tokens.push({ type: 'unknown', text: ch });
      i += 1;
    }
  }
  return tokens;
}

// Thống kê đoạn văn: tổng chữ Hán, số chữ thuộc từ đã biết, tỉ lệ bao phủ,
// danh sách từ (không trùng, giữ thứ tự xuất hiện) + số lần mỗi từ xuất hiện.
export function analyzeText(text, words) {
  const tokens = segmentText(text, words);
  let hanziTotal = 0;
  let hanziKnown = 0;
  const deck = [];
  const counts = {};
  tokens.forEach((tok) => {
    if (tok.type === 'word') {
      const len = Array.from(tok.text).length;
      hanziTotal += len;
      hanziKnown += len;
      counts[tok.word.id] = (counts[tok.word.id] || 0) + 1;
      if (!deck.some((w) => w.id === tok.word.id)) deck.push(tok.word);
    } else if (tok.type === 'unknown') {
      hanziTotal += Array.from(tok.text).length;
    }
  });
  return {
    tokens,
    deck,
    counts,
    hanziTotal,
    hanziKnown,
    coverage: hanziTotal > 0 ? Math.round((hanziKnown / hanziTotal) * 100) : 0,
    unknownChars: tokens.filter((t) => t.type === 'unknown').map((t) => t.text).join(''),
  };
}

// Đoạn văn mẫu tự soạn để người học thử ngay (chỉ dùng từ trong từ vựng của ứng dụng).
export const SAMPLE_TEXTS = [
  {
    id: 'sample-1',
    zh: '你好！我是学生。我喜欢汉语，也喜欢中国。我爸爸是老师，妈妈是医生。我家有一只猫和一只狗。',
    vi: 'Xin chào! Tôi là học sinh. Tôi thích tiếng Trung, cũng thích Trung Quốc. Bố tôi là giáo viên, mẹ tôi là bác sĩ. Nhà tôi có một con mèo và một con chó.',
    en: 'Hello! I am a student. I like Chinese, and I also like China. My dad is a teacher, my mom is a doctor. My family has a cat and a dog.',
  },
  {
    id: 'sample-2',
    zh: '今天天气很好。早上我喝牛奶，吃面包。然后我去学校，老师教我们汉语。明天我去旅行，坐飞机去海边。',
    vi: 'Hôm nay thời tiết rất đẹp. Buổi sáng tôi uống sữa, ăn bánh mì. Sau đó tôi đi học, thầy cô dạy chúng tôi tiếng Trung. Ngày mai tôi đi du lịch, đi máy bay ra biển.',
    en: 'The weather is nice today. In the morning I drink milk and eat bread. Then I go to school, and the teacher teaches us Chinese. Tomorrow I will travel, taking a plane to the seaside.',
  },
];
