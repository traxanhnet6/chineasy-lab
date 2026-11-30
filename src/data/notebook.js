// Sổ tay từ vựng cá nhân — người học tự thêm từ + ghi chú (logic thuần JS).
// Bản ghi: {id, hanzi, pinyin, meaning, note, createdAt}
// Kiểm tra dữ liệu nhập trả về khóa lỗi i18n hoặc null.

export const NOTEBOOK_MAX = 200;

export function validateNotebookWord(hanzi, meaning, list) {
  const h = (hanzi || '').trim();
  const m = (meaning || '').trim();
  if (!h || !m) return 'errFillAll';
  if ((list || []).length >= NOTEBOOK_MAX) return 'errNotebookFull';
  if ((list || []).some((w) => w.hanzi === h)) return 'errNotebookDup';
  return null;
}

export function createNotebookWord(hanzi, pinyin, meaning, note, nowIso, rand) {
  const r = rand || Math.random;
  const suffix = Math.floor(r() * 1e6).toString(36);
  return {
    id: 'nb-' + Date.now().toString(36) + '-' + suffix,
    hanzi: (hanzi || '').trim(),
    pinyin: (pinyin || '').trim(),
    meaning: (meaning || '').trim(),
    note: (note || '').trim(),
    createdAt: nowIso || new Date().toISOString(),
  };
}

export function addNotebookWord(list, word) {
  return [word].concat(list || []);
}

export function removeNotebookWord(list, id) {
  return (list || []).filter((w) => w.id !== id);
}

// Tìm trong sổ tay theo chữ Hán / Pinyin / nghĩa / ghi chú.
export function searchNotebook(list, query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return (list || []).slice();
  return (list || []).filter((w) =>
    w.hanzi.toLowerCase().includes(q)
    || (w.pinyin || '').toLowerCase().includes(q)
    || (w.meaning || '').toLowerCase().includes(q)
    || (w.note || '').toLowerCase().includes(q));
}
