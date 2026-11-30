// Tầng gọi mạng đồng bộ nhiều thiết bị (Supabase REST).
// Chỉ chạy khi người dùng đã điền cấu hình dịch vụ của mình (Project URL +
// anon key) và bật đồng bộ trong Cài đặt — app KHÔNG tự tạo tài khoản dịch vụ.
// Logic thuần (dựng yêu cầu, gộp dữ liệu) ở src/data/sync.js.

import {
  validateSyncConfig,
  buildPushRequest,
  buildPullRequest,
  parsePullResponse,
  mergeSyncPayloads,
  syncDecision,
} from './data/sync';

function getFetch(fetchFn) {
  if (fetchFn) return fetchFn;
  if (typeof fetch === 'function') return fetch;
  return null;
}

// Đẩy một gói dữ liệu lên máy chủ. Trả {ok, status} hoặc {ok:false, reason}.
export async function pushSync(config, userKey, payload, fetchFn) {
  const f = getFetch(fetchFn);
  if (!f) return { ok: false, reason: 'no-fetch' };
  const check = validateSyncConfig(config);
  if (!check.ok) return { ok: false, reason: 'not-configured', missing: check.missing };
  try {
    const req = buildPushRequest(config, userKey, payload);
    const res = await f(req.url, { method: req.method, headers: req.headers, body: req.body });
    return { ok: !!res.ok, status: res.status };
  } catch (e) {
    return { ok: false, reason: 'network', error: String((e && e.message) || e) };
  }
}

// Kéo gói dữ liệu từ máy chủ về. Trả {ok, payload|null} hoặc {ok:false, reason}.
export async function pullSync(config, userKey, fetchFn) {
  const f = getFetch(fetchFn);
  if (!f) return { ok: false, reason: 'no-fetch' };
  const check = validateSyncConfig(config);
  if (!check.ok) return { ok: false, reason: 'not-configured', missing: check.missing };
  try {
    const req = buildPullRequest(config, userKey);
    const res = await f(req.url, { method: req.method, headers: req.headers });
    if (!res.ok) return { ok: false, reason: 'http', status: res.status };
    const json = await res.json();
    return { ok: true, payload: parsePullResponse(json) };
  } catch (e) {
    return { ok: false, reason: 'network', error: String((e && e.message) || e) };
  }
}

// Đồng bộ một lượt đầy đủ: kéo về → gộp (mới nhất thắng) → đẩy bản gộp lên.
// Trả {ok, merged, action} — merged là gói để app áp vào tiến độ trên máy.
export async function syncNow(config, userKey, localPayload, fetchFn) {
  const check = validateSyncConfig(config);
  if (!check.ok) return { ok: false, reason: 'not-configured', missing: check.missing };
  if (!config.enabled) return { ok: false, reason: 'disabled' };

  const pulled = await pullSync(config, userKey, fetchFn);
  if (!pulled.ok) return pulled;
  const remote = pulled.payload;
  const action = syncDecision(localPayload, remote);

  if (action === 'none') {
    return { ok: true, merged: localPayload || remote, action };
  }
  if (action === 'pull') {
    return { ok: true, merged: remote, action };
  }
  const merged = action === 'merge' ? mergeSyncPayloads(localPayload, remote) : localPayload;
  const pushed = await pushSync(config, userKey, merged, fetchFn);
  if (!pushed.ok) return { ok: false, reason: pushed.reason || 'push-failed', status: pushed.status, merged, action };
  return { ok: true, merged, action };
}
