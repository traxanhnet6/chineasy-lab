// Sổ tay ngữ pháp cá nhân — người học lưu điểm ngữ pháp cần nhớ + ghi chú + ví dụ tự đặt.
// Bản ghi: {id, pointId (id điểm ngữ pháp trong grammar.js hoặc '' nếu tự viết),
//           title, note, example, createdAt}
// Kiểm tra dữ liệu nhập trả về khóa lỗi i18n hoặc null. Logic thuần JS.

export const GRAMMAR_NOTEBOOK_MAX = 200;
export const GRAMMAR_NOTE_MAX_LEN = 500;

export function validateGrammarEntry(title, note, list) {
  const t = (title || '').trim();
  const n = (note || '').trim();
  if (!t && !n) return 'errFillAll';
  if ((list || []).length >= GRAMMAR_NOTEBOOK_MAX) return 'errNotebookFull';
  return null;
}

export function createGrammarEntry(pointId, title, note, example, nowIso, rand) {
  const r = rand || Math.random;
  const suffix = Math.floor(r() * 1e6).toString(36);
  return {
    id: 'gn-' + Date.now().toString(36) + '-' + suffix,
    pointId: pointId || '',
    title: (title || '').trim(),
    note: (note || '').trim().slice(0, GRAMMAR_NOTE_MAX_LEN),
    example: (example || '').trim(),
    createdAt: nowIso || new Date().toISOString(),
  };
}

export function addGrammarEntry(list, entry) {
  return [entry].concat(list || []);
}

export function removeGrammarEntry(list, id) {
  return (list || []).filter((e) => e.id !== id);
}

// Sửa ghi chú/ví dụ của một mục (trả danh sách MỚI, không sửa bản cũ).
export function updateGrammarEntry(list, id, patch) {
  return (list || []).map((e) => {
    if (e.id !== id) return e;
    return Object.assign({}, e, {
      title: patch && patch.title !== undefined ? String(patch.title).trim() : e.title,
      note: patch && patch.note !== undefined ? String(patch.note).trim().slice(0, GRAMMAR_NOTE_MAX_LEN) : e.note,
      example: patch && patch.example !== undefined ? String(patch.example).trim() : e.example,
    });
  });
}

// Đã lưu điểm ngữ pháp này vào sổ chưa?
export function hasGrammarPoint(list, pointId) {
  return (list || []).some((e) => e.pointId && e.pointId === pointId);
}

// Tìm trong sổ tay ngữ pháp theo tiêu đề / ghi chú / ví dụ.
export function searchGrammarNotebook(list, query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return (list || []).slice();
  return (list || []).filter((e) =>
    (e.title || '').toLowerCase().includes(q)
    || (e.note || '').toLowerCase().includes(q)
    || (e.example || '').toLowerCase().includes(q));
}
