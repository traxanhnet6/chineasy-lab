// Nhập bộ thẻ từ Anki / Quizlet (mới v1.24) — logic thuần JS.
// Người học dán danh sách thẻ (mỗi dòng một thẻ) theo các định dạng phổ biến:
//   chữ Hán[TAB]Pinyin[TAB]nghĩa   (Anki xuất TSV)
//   chữ Hán, nghĩa                  (CSV đơn giản)
//   chữ Hán - nghĩa                 (dấu gạch)
//   chữ Hán: nghĩa
// Thẻ nhập vào được lưu thành thẻ tự tạo (cùng kho với thẻ sổ tay).

export const IMPORT_MAX_CARDS = 500;

function splitLine(line) {
  const s = line.trim();
  if (!s) return null;
  if (s.includes('\t')) return s.split('\t').map((x) => x.trim());
  if (s.includes(' - ')) return s.split(' - ').map((x) => x.trim());
  if (s.includes(':')) return s.split(':').map((x) => x.trim());
  if (s.includes(',')) return s.split(',').map((x) => x.trim());
  return [s];
}

// Phân tích văn bản dán vào → {cards: [{hanzi, pinyin, meaning}], skipped: số dòng bỏ qua}
export function parseImportText(text) {
  const lines = String(text || '').split(/\r?\n/);
  const cards = [];
  const seen = new Set();
  let skipped = 0;
  for (const line of lines) {
    const parts = splitLine(line);
    if (!parts || !parts[0]) { skipped += 1; continue; }
    const hanzi = parts[0];
    // Bỏ dòng tiêu đề thường gặp khi xuất từ Anki/Quizlet
    if (/^(front|back|term|definition|chữ|nghĩa|hanzi|pinyin)$/i.test(hanzi)) { skipped += 1; continue; }
    if (seen.has(hanzi)) { skipped += 1; continue; }
    seen.add(hanzi);
    let pinyin = '';
    let meaning = '';
    if (parts.length >= 3) { pinyin = parts[1]; meaning = parts.slice(2).join(' '); }
    else if (parts.length === 2) { meaning = parts[1]; }
    cards.push({ hanzi, pinyin, meaning });
    if (cards.length >= IMPORT_MAX_CARDS) break;
  }
  return { cards, skipped };
}

// Chuyển thẻ nhập thành định dạng thẻ sổ tay tự tạo (nbflash) với id ổn định theo chữ.
export function importedToNotebook(cards, existing) {
  const have = new Set((existing || []).map((c) => c.hanzi));
  const out = [];
  for (const c of cards || []) {
    if (!c.hanzi || have.has(c.hanzi)) continue;
    have.add(c.hanzi);
    out.push({
      id: 'imp-' + c.hanzi,
      hanzi: c.hanzi,
      pinyin: c.pinyin || '',
      meaning: c.meaning || '',
      note: '',
      imported: true,
    });
  }
  return out;
}

// Ví dụ định dạng để hiển thị hướng dẫn.
export const IMPORT_SAMPLE = '学习\txué xí\thọc tập\n谢谢\txiè xie\tcảm ơn\n朋友 - bạn bè';
