// Đồng bộ nhiều thiết bị (mới v1.24) — cấu trúc sẵn, CHỜ tài khoản dịch vụ của Bui.
// Ứng dụng chưa nối máy chủ đồng bộ thật (cần tài khoản Supabase/Firebase của Bui).
// Module này định nghĩa: trạng thái đồng bộ, gói dữ liệu gửi lên (payload),
// và logic gộp dữ liệu hai thiết bị (mới nhất thắng theo thời gian cập nhật).
// Khi có tài khoản dịch vụ, chỉ cần nối hàm gửi/nhận vào các hàm thuần này.

export const SYNC_PROVIDERS = ['supabase', 'firebase'];

// Trạng thái đồng bộ mặc định: chưa cấu hình nhà cung cấp.
export function defaultSyncState() {
  return { provider: null, enabled: false, lastSyncAt: null, deviceId: null };
}

// Đồng bộ có sẵn sàng không (đã có nhà cung cấp + bật)?
export function syncReady(state) {
  return !!(state && state.provider && SYNC_PROVIDERS.includes(state.provider) && state.enabled);
}

// Gói dữ liệu đồng bộ từ dữ liệu xuất tiến độ (exportdata.js) + dấu thời gian.
export function buildSyncPayload(exportData, now) {
  return {
    version: 1,
    updatedAt: now || new Date().toISOString(),
    data: exportData || {},
  };
}

// Gộp hai gói đồng bộ: lấy gói mới hơn (updatedAt lớn hơn) làm gốc,
// hợp nhất các bản ghi có mốc thời gian riêng (học, SRS) theo từng khóa — mới nhất thắng.
export function mergeSyncPayloads(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  const newer = String(a.updatedAt || '') >= String(b.updatedAt || '') ? a : b;
  const older = newer === a ? b : a;
  const data = { ...(older.data || {}), ...(newer.data || {}) };
  // Hợp nhất theo khóa cho các bảng dạng đối tượng (learned, srs, mistakes...)
  for (const key of Object.keys(data)) {
    const va = (a.data || {})[key];
    const vb = (b.data || {})[key];
    if (va && vb && typeof va === 'object' && typeof vb === 'object' && !Array.isArray(va) && !Array.isArray(vb)) {
      data[key] = { ...va, ...vb };
    }
  }
  return { version: 1, updatedAt: newer.updatedAt, data };
}
