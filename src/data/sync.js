// Đồng bộ nhiều thiết bị — phía app đã hoàn thiện (v1.25), chỉ chờ tài khoản
// dịch vụ của Bui (Supabase) để bật: điền Project URL + anon key trong mục
// Cài đặt → Đồng bộ, tạo bảng theo câu SQL gợi ý trong app, rồi bấm Đồng bộ ngay.
// Module này là logic thuần: cấu hình, gói dữ liệu (payload), gộp mới nhất thắng,
// dựng yêu cầu HTTP Supabase REST (đẩy/kéo) — phần gọi mạng ở src/syncclient.js.
// Bảng trên Supabase: sync_data(user_key text primary key, payload jsonb,
// updated_at timestamptz default now()).

export const SYNC_PROVIDERS = ['supabase', 'firebase'];

// Trạng thái đồng bộ mặc định: chưa cấu hình nhà cung cấp.
export function defaultSyncState() {
  return { provider: null, enabled: false, lastSyncAt: null, deviceId: null };
}

// Cấu hình đồng bộ mặc định (lưu trên máy): nhà cung cấp + địa chỉ + khóa công khai.
export function defaultSyncConfig() {
  return { provider: 'supabase', url: '', anonKey: '', enabled: false, lastSyncAt: null, deviceId: null };
}

// Kiểm tra cấu hình đã đủ để đồng bộ chưa. Trả {ok, missing:[...]}.
export function validateSyncConfig(config) {
  const c = config || {};
  const missing = [];
  if (!c.provider || !SYNC_PROVIDERS.includes(c.provider)) missing.push('provider');
  if (!c.url || !/^https:\/\//.test(String(c.url).trim())) missing.push('url');
  if (!c.anonKey || String(c.anonKey).trim().length < 10) missing.push('anonKey');
  return { ok: missing.length === 0, missing };
}

// Khóa người dùng trên máy chủ đồng bộ: tên đăng nhập tài khoản app, khách = 'guest'.
export function makeUserKey(account) {
  const name = account && (account.username || account.id);
  return name ? String(name).toLowerCase() : 'guest';
}

// Mã thiết bị ngẫu nhiên (phân biệt các máy khi gộp dữ liệu).
export function makeDeviceId(rand) {
  const r = rand || Math.random;
  return 'dev-' + Math.floor(r() * 1e9).toString(36) + '-' + Math.floor(r() * 1e9).toString(36);
}

// Chuẩn hóa địa chỉ Supabase: bỏ dấu / cuối.
export function normalizeSyncUrl(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

// Đầu mục HTTP cho Supabase REST (anon key đi kèm apikey + Authorization Bearer).
export function supabaseHeaders(config, extra) {
  const key = String((config && config.anonKey) || '').trim();
  return Object.assign(
    {
      apikey: key,
      Authorization: 'Bearer ' + key,
      'Content-Type': 'application/json',
    },
    extra || {}
  );
}

// Yêu cầu ĐẨY gói dữ liệu lên (upsert theo khóa chính user_key).
export function buildPushRequest(config, userKey, payload) {
  const base = normalizeSyncUrl(config && config.url);
  return {
    url: base + '/rest/v1/sync_data',
    method: 'POST',
    headers: supabaseHeaders(config, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
    body: JSON.stringify([
      {
        user_key: userKey,
        payload,
        updated_at: (payload && payload.updatedAt) || new Date().toISOString(),
      },
    ]),
  };
}

// Yêu cầu KÉO gói dữ liệu của người dùng về.
export function buildPullRequest(config, userKey) {
  const base = normalizeSyncUrl(config && config.url);
  return {
    url: base + '/rest/v1/sync_data?user_key=eq.' + encodeURIComponent(userKey) + '&select=payload,updated_at',
    method: 'GET',
    headers: supabaseHeaders(config),
  };
}

// Đọc gói dữ liệu từ đáp án kéo về (mảng dòng Supabase) — không có dòng thì null.
export function parsePullResponse(json) {
  if (!Array.isArray(json) || json.length === 0) return null;
  const row = json[0] || {};
  const payload = row.payload;
  if (!payload || typeof payload !== 'object') return null;
  return {
    version: payload.version || 1,
    updatedAt: payload.updatedAt || row.updated_at || '',
    data: payload.data || {},
  };
}

// Quyết định hướng đồng bộ theo mốc thời gian hai gói:
// 'push' (máy này mới hơn hẳn), 'pull' (máy chủ mới hơn hẳn),
// 'merge' (hai bên đều có dữ liệu khác mốc — gộp rồi đẩy bản gộp),
// 'none' (chưa có gì để đồng bộ).
export function syncDecision(local, remote) {
  if (!local && !remote) return 'none';
  if (!remote) return 'push';
  if (!local) return 'pull';
  const lt = String(local.updatedAt || '');
  const rt = String(remote.updatedAt || '');
  if (lt === rt) return 'none';
  return 'merge';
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
