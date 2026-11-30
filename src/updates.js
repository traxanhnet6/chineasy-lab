// Tự cập nhật app qua EAS Update (OTA) — điểm nối expo-updates.
// Cập nhật nội dung/giao diện (JS) tải qua server, không cần cài lại APK.
// Đổi thư viện gốc (native) vẫn cần dựng APK mới (runtimeVersion đổi theo phiên bản app).

export async function checkForUpdate() {
  let Updates;
  try {
    Updates = require('expo-updates');
  } catch (e) {
    return { ok: false, reason: 'unavailable' };
  }
  try {
    if (!Updates.isEnabled) return { ok: false, reason: 'disabled' };
    const result = await Updates.checkForUpdateAsync();
    return { ok: true, available: !!result.isAvailable };
  } catch (e) {
    return { ok: false, reason: 'error' };
  }
}

export async function downloadAndApplyUpdate() {
  let Updates;
  try {
    Updates = require('expo-updates');
  } catch (e) {
    return { ok: false, reason: 'unavailable' };
  }
  try {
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
