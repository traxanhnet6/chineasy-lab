// Từ điển tra nhanh trong app — tra theo chữ Hán / Pinyin / nghĩa trên dữ liệu sẵn:
// từ vựng chính + gạch xây chữ + chữ ghép + sổ tay cá nhân. Logic thuần JS.

import { searchWords, stripMarks } from './vocab';
import { BLOCKS, COMPOUNDS } from './blocks';

// Tra từ điển: trả {words, blocks, compounds, notebook}.
// - words: dùng chung tìm kiếm đa ngữ của từ vựng (gõ không dấu vẫn ra).
// - blocks: gạch có chữ thành phần khớp truy vấn hoặc nghĩa chứa truy vấn.
// - compounds: chữ ghép khớp chữ Hán của chữ ghép.
// - notebook: từ trong sổ tay cá nhân khớp chữ/Pinyin/nghĩa/ghi chú.
export function lookupDictionary(query, notebook) {
  const q = String(query || '').trim();
  if (!q) return { words: [], blocks: [], compounds: [], notebook: [] };
  const qn = stripMarks(q);
  const blocks = BLOCKS.filter((b) =>
    b.char === q
    || stripMarks(b.pinyin).includes(qn)
    || b.vi.toLowerCase().includes(q.toLowerCase())
    || stripMarks(b.vi).includes(qn)
    || b.en.toLowerCase().includes(q.toLowerCase()));
  const compounds = COMPOUNDS.filter((c) => c.hanzi === q || c.hanzi.includes(q));
  const nb = (notebook || []).filter((w) =>
    w.hanzi.includes(q)
    || stripMarks(w.pinyin || '').includes(qn)
    || (w.meaning || '').toLowerCase().includes(q.toLowerCase())
    || stripMarks(w.meaning || '').includes(qn)
    || (w.note || '').toLowerCase().includes(q.toLowerCase()));
  return { words: searchWords(q), blocks, compounds, notebook: nb };
}

// Chi tiết một từ cho màn từ điển: các gạch xuất hiện trong từ + chữ ghép liên quan.
// Gạch tính là "trong từ" khi chữ thành phần nằm trong chữ Hán của từ,
// hoặc từ nằm trong danh sách wordIds của gạch.
export function wordDetail(word) {
  if (!word) return { blocks: [], compounds: [] };
  const blocks = BLOCKS.filter((b) =>
    word.hanzi.includes(b.char) || b.wordIds.includes(word.id));
  const compounds = COMPOUNDS.filter((c) =>
    c.wordId === word.id || word.hanzi.includes(c.hanzi));
  return { blocks, compounds };
}
