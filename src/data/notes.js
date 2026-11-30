// Ghi chú cá nhân cho từng từ — người học tự viết ghi chú riêng cho mỗi từ vựng,
// lưu theo tài khoản (xem src/storage.js). Logic thuần JS, kiểm thử offline được.
// Trạng thái: { [wordId]: 'nội dung ghi chú' }

// Độ dài ghi chú tối đa (SỐ TẠM, chờ Bui phán).
export const MAX_NOTE_LEN = 200;

export function getNote(notes, wordId) {
  const map = notes || {};
  return typeof map[wordId] === 'string' ? map[wordId] : '';
}

// Đặt ghi chú cho một từ: cắt khoảng trắng + giới hạn độ dài; ghi chú rỗng = xóa.
// Trả bản sao mới, không sửa bản cũ.
export function setNote(notes, wordId, text) {
  const next = Object.assign({}, notes || {});
  const clean = String(text || '').trim().slice(0, MAX_NOTE_LEN);
  if (!wordId) return next;
  if (clean) next[wordId] = clean;
  else delete next[wordId];
  return next;
}

export function deleteNote(notes, wordId) {
  return setNote(notes, wordId, '');
}

export function hasNote(notes, wordId) {
  return getNote(notes, wordId).length > 0;
}

// Số từ đã có ghi chú.
export function noteCount(notes) {
  return Object.keys(notes || {}).filter((id) => getNote(notes, id).length > 0).length;
}

// Danh sách id các từ có ghi chú (theo thứ tự từ vựng truyền vào).
export function notedWordIds(words, notes) {
  return (words || []).filter((w) => hasNote(notes, w.id)).map((w) => w.id);
}
