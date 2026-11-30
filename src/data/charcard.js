// Thẻ chữ kiểu video giới thiệu app học chữ: chữ lớn + hình tượng hình +
// khối "logic của chữ" (giải thích cấu tạo từ các thành phần) + nghe/luyện nói.
// Dữ liệu thành phần lấy từ Gạch xây chữ (blocks.js) + Bộ thủ nâng cao (radicals.js),
// đều tự soạn nguyên bản. Logic thuần JS, kiểm thử offline được.

import { BLOCKS, COMPOUNDS, blockById, blockMeaning, compoundNote } from './blocks';
import { ADVANCED_CHARS, componentById, componentMeaning, advancedNote } from './radicals';
import { dueWordIds } from './srs';

// Logic của chữ cho một từ: các gạch thành phần chứa từ này, chữ ghép, chữ phức tạp.
export function charLogicForWord(word) {
  if (!word) return { blocks: [], compound: null, advanced: null, hasLogic: false };
  const blocks = BLOCKS.filter((b) => (b.wordIds || []).indexOf(word.id) >= 0);
  const compound = COMPOUNDS.find((c) => c.wordId === word.id) || null;
  const advanced = ADVANCED_CHARS.find((a) => a.wordId === word.id) || null;
  return {
    blocks,
    compound,
    advanced,
    hasLogic: blocks.length > 0 || !!compound || !!advanced,
  };
}

// Các dòng giải thích logic của chữ (tiếng Anh có bản riêng; tiếng khác dùng tiếng Việt
// như blockMeaning/advancedNote hiện có).
export function logicLines(word, lang) {
  const logic = charLogicForWord(word);
  const lines = [];
  if (logic.compound) lines.push(compoundNote(logic.compound, lang));
  if (logic.advanced) lines.push(advancedNote(logic.advanced, lang));
  logic.blocks.forEach((b) => {
    lines.push(b.char + ' ' + b.pinyin + ' — ' + blockMeaning(b, lang));
  });
  return lines;
}

// Thành phần của chữ phức tạp (nếu có): [{char, pinyin, meaning}] để hiện trên thẻ.
// Thành phần có thể là COMPONENTS (radicals.js) hoặc gạch cơ bản (blocks.js) — tra cả hai.
export function advancedParts(word, lang) {
  const logic = charLogicForWord(word);
  if (!logic.advanced) return [];
  return (logic.advanced.parts || [])
    .map((pid) => {
      const comp = componentById(pid);
      if (comp) return { char: comp.char, pinyin: comp.pinyin, meaning: componentMeaning(comp, lang) };
      const block = blockById(pid);
      if (block) return { char: block.char, pinyin: block.pinyin, meaning: blockMeaning(block, lang) };
      return null;
    })
    .filter(Boolean);
}

// Cấu trúc ghép của chữ phức tạp: 'left-right' | 'top-bottom' | 'semi' | null.
export function advancedStructure(word) {
  const logic = charLogicForWord(word);
  return logic.advanced ? logic.advanced.structure : null;
}

// Bộ thẻ cho màn Thẻ chữ: chọn theo chủ đề (topicId) hoặc từ đã học.
// mode = 'learned' → chỉ từ đã học (chưa có thì lấy toàn bộ từ vựng), từ ĐẾN HẠN ÔN
// (SRS) xếp trước để ôn đúng lúc sắp quên; mode = topicId → từ của chủ đề đó;
// mode khác/rỗng → toàn bộ từ vựng.
export function cardDeck(vocab, learned, mode, srsMap, today) {
  const all = vocab || [];
  if (mode === 'learned') {
    const known = all.filter((w) => learned && learned[w.id]);
    if (known.length === 0) return all.slice();
    const dueSet = new Set(dueWordIds(known, srsMap || {}, today || ''));
    return known.filter((w) => dueSet.has(w.id)).concat(known.filter((w) => !dueSet.has(w.id)));
  }
  if (mode) return all.filter((w) => w.topic === mode);
  return all.slice();
}
