// In phiếu luyện viết trực tiếp (mới v1.25) qua expo-print.
// Nạp module native phòng thủ + LƯỜI (v1.26): chỉ require khi người học bấm
// in, không nạp lúc mở app. Bản dựng thiếu module (ví dụ Expo Go cũ)
// thì tự quay về nút Chia sẻ của hệ điều hành.

let Print = null;
let loadTried = false;

function loadPrint() {
  if (loadTried) return Print;
  loadTried = true;
  try {
    // eslint-disable-next-line global-require
    Print = require('expo-print');
  } catch (e) {
    Print = null;
  }
  return Print;
}

export function printAvailable() {
  const p = loadPrint();
  return !!(p && typeof p.printAsync === 'function');
}

// Mở hộp thoại in của hệ điều hành với nội dung HTML của phiếu.
// Trả {ok} hoặc {ok:false, reason} — không bao giờ ném lỗi ra ngoài.
export async function printHtml(html) {
  if (!printAvailable()) return { ok: false, reason: 'unavailable' };
  try {
    await Print.printAsync({ html: String(html || '') });
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: 'error', error: String((e && e.message) || e) };
  }
}
