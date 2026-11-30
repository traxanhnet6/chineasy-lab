// Luyện thanh điệu — logic thuần JS, kiểm thử offline được.
// Kiểu Laoshi: bài tập riêng cho thanh điệu (nghe → nhận diện thanh, cặp thanh,
// cặp tối thiểu cùng âm khác thanh). Dữ liệu lấy từ Pinyin có dấu thanh trong vocab.js.
//
// Thanh: 1 (ngang ā), 2 (sắc á), 3 (hỏi ǎ), 4 (nặng à), 0 (nhẹ/không dấu).

export const TONE_QUESTIONS = 10;

// Bảng nguyên âm có dấu → thanh. Bao phủ a e i o u ü (v) và dạng viết hoa.
const TONE_MARKS = {
  'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4,
  'ē': 1, 'é': 2, 'ě': 3, 'è': 4,
  'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4,
  'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4,
  'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4,
  'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4,
  'Ā': 1, 'Á': 2, 'Ǎ': 3, 'À': 4,
  'Ē': 1, 'É': 2, 'Ě': 3, 'È': 4,
  'Ī': 1, 'Í': 2, 'Ǐ': 3, 'Ì': 4,
  'Ō': 1, 'Ó': 2, 'Ǒ': 3, 'Ò': 4,
  'Ū': 1, 'Ú': 2, 'Ǔ': 3, 'Ù': 4,
  'Ǖ': 1, 'Ǘ': 2, 'Ǚ': 3, 'Ǜ': 4,
};

// Bỏ dấu thanh khỏi một âm tiết: 'mǎi' → 'mai', 'lǜ' → 'lv'.
const STRIP = {
  'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
  'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
  'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
  'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
  'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
  'ǖ': 'v', 'ǘ': 'v', 'ǚ': 'v', 'ǜ': 'v', 'ü': 'v',
};

export function stripTones(syllable) {
  return Array.from(String(syllable || ''))
    .map((ch) => STRIP[ch] || STRIP[ch.toLowerCase()] || ch)
    .join('')
    .toLowerCase();
}

// Thanh của một âm tiết Pinyin (1–4, 0 = thanh nhẹ/không dấu).
export function toneOfSyllable(syllable) {
  for (const ch of Array.from(String(syllable || ''))) {
    if (TONE_MARKS[ch]) return TONE_MARKS[ch];
  }
  return 0;
}

// Mảng thanh của một từ: 'nǐ hǎo' → [3, 3].
export function tonesOfWord(word) {
  if (!word || !word.pinyin) return [];
  return word.pinyin.trim().split(/\s+/).map(toneOfSyllable);
}

// Âm gốc (bỏ dấu, nối các âm tiết): 'mǎi' → 'mai'; 'péng you' → 'pengyou'.
export function basePinyin(word) {
  if (!word || !word.pinyin) return '';
  return word.pinyin.trim().split(/\s+/).map(stripTones).join('');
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

// --- Chế độ 1: nghe một âm tiết → chọn đúng thanh (1/2/3/4) ---
// Chỉ lấy từ 1 âm tiết có thanh 1–4 (bỏ thanh nhẹ cho rõ ràng).
export function singleSyllableWords(words) {
  return (words || []).filter((w) => {
    const tones = tonesOfWord(w);
    return tones.length === 1 && tones[0] >= 1 && tones[0] <= 4;
  });
}

export function makeToneIdentifySession(words, count, rand) {
  const pool = shuffle(singleSyllableWords(words), rand);
  const n = Math.min(count || TONE_QUESTIONS, pool.length);
  return pool.slice(0, n).map((w) => ({
    kind: 'identify',
    wordId: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    answer: tonesOfWord(w)[0],
    options: [1, 2, 3, 4],
  }));
}

// --- Chế độ 2: nghe từ 2 âm tiết → chọn đúng cặp thanh (vd "3-3") ---
export function twoSyllableWords(words) {
  return (words || []).filter((w) => {
    const tones = tonesOfWord(w);
    return tones.length === 2 && tones.every((t) => t >= 1 && t <= 4);
  });
}

export function tonePattern(word) {
  return tonesOfWord(word).join('-');
}

export function makeTonePairSession(words, count, rand) {
  const pool = shuffle(twoSyllableWords(words), rand);
  const n = Math.min(count || TONE_QUESTIONS, pool.length);
  const ALL_PATTERNS = [];
  for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) ALL_PATTERNS.push(a + '-' + b);
  return pool.slice(0, n).map((w) => {
    const answer = tonePattern(w);
    const wrong = shuffle(ALL_PATTERNS.filter((p) => p !== answer), rand).slice(0, 3);
    return {
      kind: 'pair',
      wordId: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      answer,
      options: shuffle([answer].concat(wrong), rand),
    };
  });
}

// --- Chế độ 3: cặp tối thiểu — cùng âm gốc, khác thanh (买 mǎi / 卖 mài) ---
// Nhóm các từ theo âm gốc; nhóm hợp lệ khi có ≥2 từ khác thanh nhau.
export function minimalPairGroups(words) {
  const groups = {};
  (words || []).forEach((w) => {
    const base = basePinyin(w);
    if (!base) return;
    if (!groups[base]) groups[base] = [];
    groups[base].push(w);
  });
  return Object.keys(groups)
    .map((base) => ({ base, words: groups[base] }))
    .filter((g) => {
      if (g.words.length < 2) return false;
      const tones = new Set(g.words.map((w) => tonesOfWord(w).join('-')));
      return tones.size >= 2;
    });
}

export function makeMinimalPairSession(words, count, rand) {
  const groups = shuffle(minimalPairGroups(words), rand);
  const questions = [];
  groups.forEach((g) => {
    const target = shuffle(g.words, rand)[0];
    questions.push({
      kind: 'minimal',
      wordId: target.id,
      hanzi: target.hanzi,
      pinyin: target.pinyin,
      options: shuffle(g.words, rand).map((w) => ({ id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning })),
      answerId: target.id,
    });
  });
  return questions.slice(0, count || TONE_QUESTIONS);
}

// Chấm một lượt luyện thanh: answers là mảng đáp án người học chọn theo từng câu.
export function scoreTones(questions, answers) {
  const qs = questions || [];
  let correct = 0;
  const wrongIds = [];
  qs.forEach((q, i) => {
    const a = (answers || [])[i];
    const ok = q.kind === 'minimal' ? a === q.answerId : a === q.answer;
    if (ok) correct += 1;
    else if (q.wordId && !wrongIds.includes(q.wordId)) wrongIds.push(q.wordId);
  });
  return {
    correct,
    total: qs.length,
    pct: qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0,
    wrongIds,
  };
}
