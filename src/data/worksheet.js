// Phiếu in luyện viết chữ Hán (mới v1.24) — logic thuần JS.
// Sinh phiếu luyện viết dạng văn bản + HTML đơn giản để chia sẻ/in:
// mỗi chữ có dòng chữ mẫu to, Pinyin, nghĩa và các ô trống tô theo (ký tự mờ dần).
// Ứng dụng chưa có thư viện in gốc: phiếu được chia sẻ qua nút Chia sẻ của hệ điều hành
// (người học in từ ứng dụng khác) — ghi rõ giới hạn này trong giao diện.

export const WORKSHEET_ROWS = 3; // số dòng ô luyện mỗi chữ
export const WORKSHEET_CELLS = 6; // số ô mỗi dòng

// Sinh phiếu dạng văn bản thuần (dễ chia sẻ, in được ở mọi nơi).
export function buildWorksheetText(words, opts) {
  const o = opts || {};
  const title = o.title || 'Phiếu luyện viết chữ Hán — Chineasy Lab';
  const rows = o.rows || WORKSHEET_ROWS;
  const cells = o.cells || WORKSHEET_CELLS;
  const lines = [title, 'Họ tên: ............................  Ngày: ..............', ''];
  for (const w of words || []) {
    lines.push(`${w.hanzi}  ${w.pinyin}  —  ${w.meaning}`);
    for (let r = 0; r < rows; r += 1) {
      const cell = r === 0 ? w.hanzi : '·';
      lines.push(Array(cells).fill(cell).join('  '));
    }
    lines.push('');
  }
  return lines.join('\n');
}

// Sinh phiếu dạng HTML (mở bằng trình duyệt để in đẹp hơn, ô lưới 米字格 đơn giản).
export function buildWorksheetHtml(words, opts) {
  const o = opts || {};
  const title = o.title || 'Phiếu luyện viết chữ Hán — Chineasy Lab';
  const rows = o.rows || WORKSHEET_ROWS;
  const cells = o.cells || WORKSHEET_CELLS;
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const blocks = (words || []).map((w) => {
    let grid = '';
    for (let r = 0; r < rows; r += 1) {
      grid += '<div class="row">';
      for (let c = 0; c < cells; c += 1) {
        const ch = r === 0 && c === 0 ? esc(w.hanzi) : (r === 0 ? `<span class="fade">${esc(w.hanzi)}</span>` : '');
        grid += `<div class="cell">${ch}</div>`;
      }
      grid += '</div>';
    }
    return `<section><h2>${esc(w.hanzi)} <small>${esc(w.pinyin)} — ${esc(w.meaning)}</small></h2>${grid}</section>`;
  }).join('\n');
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title>`
    + '<style>body{font-family:sans-serif;margin:24px}h1{font-size:20px}h2{font-size:28px;margin:18px 0 8px}'
    + 'h2 small{font-size:14px;color:#555}.row{display:flex;gap:6px;margin-bottom:6px}'
    + '.cell{width:56px;height:56px;border:1px solid #999;display:flex;align-items:center;justify-content:center;font-size:34px}'
    + '.fade{color:#bbb}</style></head><body>'
    + `<h1>${esc(title)}</h1><p>Họ tên: ............................ Ngày: ..............</p>${blocks}</body></html>`;
}

// Chọn chữ cho phiếu: từ đã học trước, thiếu thì bù từ chưa học.
export function pickWorksheetWords(words, learned, count) {
  const list = words || [];
  const learnedFirst = list.filter((w) => learned && learned[w.id]);
  const rest = list.filter((w) => !(learned && learned[w.id]));
  return learnedFirst.concat(rest).slice(0, count || 8);
}
