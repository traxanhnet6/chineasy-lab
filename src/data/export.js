// Xuất tiến độ ra tệp JSON — gom toàn bộ tiến độ của tài khoản hiện tại thành một
// tệp JSON để chia sẻ/lưu trữ (qua nút Chia sẻ của hệ điều hành). Logic thuần JS.
// Định dạng có tên + phiên bản rõ ràng để sau này nhập lại được.

export const EXPORT_FORMAT = 'chineasy-lab-progress';
export const EXPORT_VERSION = 1;

// Gom tiến độ thành một đối tượng xuất. Mọi trường thiếu đều có giá trị rỗng an toàn.
export function buildExport(input) {
  const src = input || {};
  return {
    format: EXPORT_FORMAT,
    version: EXPORT_VERSION,
    appVersion: src.appVersion || '',
    exportedAt: src.exportedAt || new Date().toISOString(),
    account: src.account || null, // {username, displayName} hoặc null (khách)
    lang: src.lang || '',
    script: src.script || '',
    learned: src.learned || {},
    quizStats: src.quizStats || { plays: 0, correct: 0, total: 0, best: 0 },
    srs: src.srs || {},
    mistakes: src.mistakes || {},
    activity: src.activity || { goal: 10, days: {} },
    notebook: src.notebook || [],
    notes: src.notes || {},
    levelTests: src.levelTests || {},
  };
}

// Chuỗi JSON đẹp (thụt 2) để lưu/chia sẻ.
export function serializeExport(exportObj) {
  return JSON.stringify(exportObj || {}, null, 2);
}

// Tóm tắt nhanh để hiện trên màn hình trước khi xuất.
export function exportSummary(exportObj) {
  const e = exportObj || {};
  const learned = e.learned || {};
  const srs = e.srs || {};
  const notes = e.notes || {};
  return {
    learnedCount: Object.keys(learned).filter((id) => learned[id]).length,
    srsCount: Object.keys(srs).length,
    notebookCount: (e.notebook || []).length,
    notesCount: Object.keys(notes).filter((id) => notes[id]).length,
    quizPlays: (e.quizStats && e.quizStats.plays) || 0,
  };
}

// Tên tệp gợi ý khi lưu: chineasy-lab-tien-do-YYYY-MM-DD.json
export function exportFileName(exportedAt) {
  const d = exportedAt ? new Date(exportedAt) : new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return 'chineasy-lab-tien-do-' + y + '-' + m + '-' + day + '.json';
}
