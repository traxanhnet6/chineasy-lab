// "Mỗi ngày 1 từ mới" + 1 thành ngữ — logic thuần JS, kiểm thử offline được.
// - Từ mới mỗi ngày: chọn từ CHƯA HỌC thuộc cấp HSK đang học của người học
//   (cấp đầu tiên chưa học đủ 80%), ổn định trong ngày nhờ lưu {date, wordId}
//   ở tầng lưu trữ — học xong từ đó trong ngày vẫn hiện đúng từ đó (kèm trạng thái đã học).
// - Thành ngữ mỗi ngày: chọn ổn định theo ngày từ kho thành ngữ tự soạn (idioms.js),
//   ưu tiên thành ngữ có cấp tham khảo không vượt quá cấp đang học + 1.
// - Cấu trúc ngữ pháp của từ: suy từ nhóm chủ đề (động từ/tính từ/đại từ/lượng từ/
//   từ chức năng/danh từ) kèm ghi chú cách dùng đủ 5 tiếng.

import { HSK_LEVEL_LIST, hskOf, hskProgress } from './hsk';
import { IDIOMS } from './idioms';

export function hashStr(s) {
  let h = 0;
  const str = String(s || '');
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 1000003;
  return h;
}

// Cấp HSK đang học: cấp đầu tiên (1→6) chưa học đủ 80% số từ của cấp đó.
// Đã học đủ mọi cấp → 6.
export function targetHskLevel(words, learned) {
  const prog = hskProgress(words, learned);
  for (const p of prog) {
    if (p.total > 0 && p.pct < 80) return p.level;
  }
  return HSK_LEVEL_LIST[HSK_LEVEL_LIST.length - 1];
}

// Chọn từ mới cho một ngày: từ chưa học ở cấp đang học; cấp đó hết từ chưa học
// thì leo lên cấp cao hơn; học hết toàn bộ thì chọn một từ để ôn lại.
export function pickDailyWord(words, learned, dateStr) {
  const list = words || [];
  if (list.length === 0) return null;
  const map = learned || {};
  const start = targetHskLevel(list, map);
  for (let level = start; level <= 6; level++) {
    const candidates = list.filter((w) => hskOf(w) === level && !map[w.id]);
    if (candidates.length > 0) return candidates[hashStr(dateStr) % candidates.length];
  }
  // Học hết mọi từ: chọn ổn định một từ trong toàn bộ để ôn lại.
  return list[hashStr(dateStr) % list.length];
}

// Chọn thành ngữ cho một ngày: ưu tiên cấp tham khảo <= cấp đang học + 1
// (sàn 5 để người mới vẫn có kho thành ngữ phổ thông kèm giải thích đầy đủ),
// ổn định theo ngày (cùng ngày luôn ra cùng một thành ngữ).
export function pickDailyIdiom(words, learned, dateStr) {
  const cap = Math.max(5, Math.min(6, targetHskLevel(words, learned) + 1));
  let pool = IDIOMS.filter((x) => (x.level || 6) <= cap);
  if (pool.length === 0) pool = IDIOMS;
  return pool[hashStr(dateStr + '|idiom') % pool.length];
}

// Bảo đảm có từ + thành ngữ của hôm nay.
// saved: {date, wordId, idiomId, idiomDone} đã lưu; nếu đúng ngày hôm nay và
// từ/thành ngữ còn tồn tại thì giữ nguyên (học xong trong ngày không đổi từ).
export function ensureDailyWord(saved, words, learned, dateStr) {
  const list = words || [];
  if (saved && saved.date === dateStr && saved.wordId) {
    const word = list.find((w) => w.id === saved.wordId);
    const idiom = IDIOMS.find((x) => x.id === saved.idiomId);
    if (word) {
      return {
        date: dateStr,
        wordId: word.id,
        idiomId: idiom ? idiom.id : pickDailyIdiom(list, learned, dateStr).id,
        idiomDone: !!saved.idiomDone,
        changed: false,
      };
    }
  }
  const word = pickDailyWord(list, learned, dateStr);
  const idiom = pickDailyIdiom(list, learned, dateStr);
  return {
    date: dateStr,
    wordId: word ? word.id : null,
    idiomId: idiom ? idiom.id : null,
    idiomDone: false,
    changed: true,
  };
}

// ---------- Cấu trúc ngữ pháp của từ (suy từ nhóm chủ đề) ----------

export function posOf(word) {
  const topic = (word && word.topic) || '';
  if (topic.indexOf('dong-tu') === 0 || topic === 'hanh-dong') return 'verb';
  if (topic.indexOf('tinh-tu') === 0) return 'adj';
  if (topic === 'dai-tu') return 'pronoun';
  if (topic.indexOf('luong-tu') === 0) return 'measure';
  if (topic.indexOf('tu-chuc-nang') === 0 || topic === 'cau-hoi') return 'function';
  return 'noun';
}

const POS_NOTES = {
  verb: {
    vi: 'Động từ: đứng sau chủ ngữ làm vị ngữ. Thêm 了/过/着 sau động từ để chỉ thời thái; phủ định bằng 不 (chưa xảy ra) hoặc 没 (đã không xảy ra).',
    en: 'Verb: follows the subject as the predicate. Add 了/过/着 for aspect; negate with 不 (not yet) or 没 (did not happen).',
    zh: '动词：作谓语，可加“了/过/着”，用“不/没”否定。',
    ko: '동사: 주어 뒤에서 서술어. 了/过/着를 붙이고 不/没로 부정한다.',
    ja: '動詞：主語の後ろで述語になる。「了/过/着」を付け、「不/没」で否定する。',
  },
  adj: {
    vi: 'Tính từ: làm vị ngữ thường kèm 很 (他很高), không dùng 是 trước tính từ. Đặt trước danh từ kèm 的 để bổ nghĩa (高的人).',
    en: 'Adjective: as a predicate it usually takes 很 (他很高), never 是 before it. Before a noun use 的 (高的人).',
    zh: '形容词：作谓语常用“很”，不用“是”；作定语加“的”。',
    ko: '형용사: 서술어일 때 很를 쓰고 是는 쓰지 않는다. 명사 앞에서는 的.',
    ja: '形容詞：述語では「很」を使い「是」は使わない。名詞の前では「的」。',
  },
  pronoun: {
    vi: 'Đại từ: thay thế danh từ/cụm danh từ trong câu, đứng ở vị trí chủ ngữ hoặc tân ngữ. Đại từ sở hữu thêm 的 (我的 = của tôi).',
    en: 'Pronoun: replaces a noun phrase as subject or object. Possessive adds 的 (我的 = mine).',
    zh: '代词：代替名词作主语或宾语；所有格加“的”。',
    ko: '대명사: 명사를 대신해 주어·목적어가 된다. 소유격은 的를 붙인다.',
    ja: '代詞：名詞の代わりに主語や目的語になる。所有格は「的」。',
  },
  measure: {
    vi: 'Lượng từ: đứng giữa số từ và danh từ (三本书 = ba quyển sách), không bỏ qua được khi đếm danh từ.',
    en: 'Measure word: goes between a number and a noun (三本书 = three books); required when counting nouns.',
    zh: '量词：放在数词和名词之间，如“三本书”。',
    ko: '양사: 숫자와 명사 사이에 온다 (三本书).',
    ja: '量詞：数詞と名詞の間に置く（三本书）。',
  },
  function: {
    vi: 'Từ chức năng: không mang nghĩa từ vựng riêng mà giúp nối câu/chỉ quan hệ ngữ pháp. Học theo mẫu câu cố định kèm ví dụ.',
    en: 'Function word: carries grammar rather than content meaning. Learn it inside fixed sentence patterns.',
    zh: '虚词：表示语法关系，要放在句型里学。',
    ko: '기능어: 문법 관계를 나타내며 문장 패턴으로 익힌다.',
    ja: '機能語：文法関係を示すので文型の中で覚える。',
  },
  noun: {
    vi: 'Danh từ: làm chủ ngữ hoặc tân ngữ. Đếm danh từ phải dùng lượng từ (một + lượng từ + danh từ); bổ nghĩa đặt trước kèm 的.',
    en: 'Noun: subject or object. Counting needs a measure word (number + measure + noun); modifiers come before it with 的.',
    zh: '名词：作主语或宾语；计数要用量词，定语在前加“的”。',
    ko: '명사: 주어·목적어. 셀 때는 양사가 필요하고 수식어는 的와 함께 앞에 온다.',
    ja: '名詞：主語や目的語。数える時は量詞が必要で、修飾語は「的」と前に置く。',
  },
};

export function posNote(word, lang) {
  const table = POS_NOTES[posOf(word)] || POS_NOTES.noun;
  return table[lang] || table.en || table.vi;
}

// Câu trắc nghiệm nhỏ cho từ của ngày: 3 đáp án nghĩa, đáp án nhiễu lấy từ
// cùng nhóm chủ đề (thiếu thì lấy từ cùng cấp HSK), thứ tự ổn định theo ngày.
export function dailyQuizOptions(word, words, dateStr, meaningFn) {
  if (!word) return [];
  const sameTopic = (words || []).filter((w) => w.id !== word.id && w.topic === word.topic);
  const sameLevel = (words || []).filter((w) => w.id !== word.id && hskOf(w) === hskOf(word));
  const pool = sameTopic.length >= 2 ? sameTopic : sameLevel;
  const distractors = [];
  const used = new Set([word.id]);
  let seed = hashStr(dateStr + '|quiz|' + word.id);
  let guard = 0;
  while (distractors.length < 2 && pool.length > 0 && guard < 50) {
    seed = (seed * 31 + 7) % 1000003;
    const cand = pool[seed % pool.length];
    guard += 1;
    if (used.has(cand.id)) continue;
    used.add(cand.id);
    distractors.push(cand);
  }
  const options = distractors.map((w) => ({ id: w.id, text: meaningFn ? meaningFn(w) : w.meaning, correct: false }));
  options.push({ id: word.id, text: meaningFn ? meaningFn(word) : word.meaning, correct: true });
  // Trộn ổn định theo ngày để đáp án đúng không luôn ở cuối.
  const pos = hashStr(dateStr + '|pos|' + word.id) % options.length;
  const correctOpt = options.pop();
  options.splice(pos, 0, correctOpt);
  return options;
}
