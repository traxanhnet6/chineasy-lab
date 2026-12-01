// Điểm vào i18n: t() chuỗi giao diện, meaningOf(), exampleOf(), hintOf(), topicName().
// Thiếu khóa ở một tiếng → rơi về tiếng Việt (mặc định), không vỡ giao diện.
import { LANGUAGES, DEFAULT_LANG, isSupportedLang } from './languages';
import { UI, TOPIC_NAMES } from './ui';
import { MEANINGS, EXAMPLES_I18N, HINTS_EN, HINTS_ZH, HINTS_KO, HINTS_JA } from './meanings';

export { LANGUAGES, DEFAULT_LANG, isSupportedLang };

function fill(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? String(vars[k]) : m));
}

export function t(lang, key, vars) {
  const table = UI[lang] || UI[DEFAULT_LANG];
  const s = table[key] !== undefined ? table[key] : UI[DEFAULT_LANG][key];
  return typeof s === 'string' ? fill(s, vars) : s;
}

export function guideSections(lang) {
  const table = UI[lang] || UI[DEFAULT_LANG];
  return table.guide || UI[DEFAULT_LANG].guide;
}

export function meaningOf(word, lang) {
  if (lang === 'vi' || !lang) return word.meaning;
  const m = MEANINGS[lang] && MEANINGS[lang][word.id];
  return m !== undefined ? m : word.meaning;
}

// Trả về {zh, pinyin, text} — text là bản dịch câu ví dụ theo tiếng đang chọn.
export function exampleOf(word, lang) {
  const ex = word.example || { zh: '', pinyin: '', vi: '' };
  let text = ex.vi;
  if (lang === 'zh') text = ex.zh;
  else if (lang && lang !== 'vi') {
    const tr = EXAMPLES_I18N[lang] && EXAMPLES_I18N[lang][word.id];
    if (tr !== undefined) text = tr;
  }
  return { zh: ex.zh, pinyin: ex.pinyin, text };
}

// Gợi nhớ: mỗi tiếng có bản riêng (en/zh/ko/ja ở meanings.js); tiếng Việt là
// gốc; tiếng nào thiếu bản dịch thì rơi về tiếng Việt.
const HINT_TABLES = { en: HINTS_EN, zh: HINTS_ZH, ko: HINTS_KO, ja: HINTS_JA };
export function hintOf(word, lang) {
  const table = HINT_TABLES[lang];
  if (table && table[word.id]) return table[word.id];
  return word.hint || '';
}

export function topicName(topicId, lang) {
  const table = TOPIC_NAMES[lang] || TOPIC_NAMES[DEFAULT_LANG];
  return table[topicId] || TOPIC_NAMES[DEFAULT_LANG][topicId] || topicId;
}

// Tìm kiếm theo nghĩa của mọi tiếng (đã chuẩn hóa bỏ dấu ở tầng gọi).
export function allMeanings(word) {
  const out = [word.meaning];
  for (const lang of Object.keys(MEANINGS)) {
    const m = MEANINGS[lang][word.id];
    if (m) out.push(m);
  }
  return out;
}
