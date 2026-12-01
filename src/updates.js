// Tự cập nhật app qua EAS Update (OTA) — điểm nối expo-updates.
// Cập nhật nội dung/giao diện (JS) tải qua server, không cần cài lại APK.
// Đổi thư viện gốc (native) vẫn cần dựng APK mới (runtimeVersion đổi theo phiên bản app).
// Cấu hình: app.json updates.url = https://u.expo.dev/<projectId>,
// runtimeVersion policy "appVersion"; eas.json gắn channel preview/production cho từng profile dựng.
// Phát hành bản OTA: eas update --channel preview (hoặc workflow .eas/workflows/publish-update.yml).
import { APP_VERSION } from './version';

function loadUpdates() {
  try {
    return require('expo-updates');
  } catch (e) {
    return null;
  }
}

// Thông tin bản đang chạy để hiện trong Cài đặt/Tiến độ: phiên bản, runtime, kênh cập nhật.
export async function getUpdateInfo() {
  const base = {
    version: APP_VERSION,
    runtimeVersion: null,
    channel: null,
    updateId: null,
    isEmbeddedLaunch: null,
    isEnabled: false,
    available: false,
    reason: null,
  };
  const Updates = loadUpdates();
  if (!Updates) return { ...base, reason: 'unavailable' };
  try {
    return {
      ...base,
      runtimeVersion: Updates.runtimeVersion || null,
      channel: Updates.channel || null,
      updateId: Updates.updateId || null,
      isEmbeddedLaunch: !!Updates.isEmbeddedLaunch,
      isEnabled: !!Updates.isEnabled,
      available: true,
    };
  } catch (e) {
    return { ...base, reason: 'error' };
  }
}

export async function checkForUpdate() {
  const Updates = loadUpdates();
  if (!Updates) return { ok: false, reason: 'unavailable' };
  try {
    if (!Updates.isEnabled) return { ok: false, reason: 'disabled' };
    const result = await Updates.checkForUpdateAsync();
    return { ok: true, available: !!result.isAvailable };
  } catch (e) {
    return { ok: false, reason: 'error' };
  }
}

export async function downloadAndApplyUpdate() {
  const Updates = loadUpdates();
  if (!Updates) return { ok: false, reason: 'unavailable' };
  try {
    if (!Updates.isEnabled) return { ok: false, reason: 'disabled' };
    const fetched = await Updates.fetchUpdateAsync();
    if (fetched.isNew) {
      await Updates.reloadAsync();
      return { ok: true, applied: true };
    }
    return { ok: true, applied: false };
  } catch (e) {
    return { ok: false, reason: 'error' };
  }
}
