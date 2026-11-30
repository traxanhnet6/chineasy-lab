// Nhắc ôn thông minh theo giờ học quen thuộc — logic thuần + lớp thông báo cục bộ.
// Từ nhật ký hoạt động (activity.js ghi giờ học vào từng ngày), đoán giờ người học
// hay học nhất rồi đặt nhắc hằng ngày vào đúng giờ đó (thay vì giờ cố định).
// Dùng định danh riêng 'chineasy-smart-reminder' để không đụng nhắc đến hạn / nhắc cố định.

export const SMART_REMINDER_ID = 'chineasy-smart-reminder';
export const SMART_DEFAULT_HOUR = 19;
export const SMART_MIN_SAMPLES = 3; // cần tối thiểu số lượt học có ghi giờ mới đoán giờ quen thuộc

// Đếm lượt học theo từng giờ (0–23) trên toàn bộ nhật ký.
export function hourCounts(activity) {
  const counts = {};
  const days = (activity && activity.days) || {};
  Object.keys(days).forEach((dateStr) => {
    const hours = (days[dateStr] && days[dateStr].hours) || {};
    Object.keys(hours).forEach((h) => {
      const hour = Number(h);
      if (hour >= 0 && hour <= 23) counts[hour] = (counts[hour] || 0) + (hours[h] || 0);
    });
  });
  return counts;
}

// Giờ học quen thuộc nhất: giờ có nhiều lượt học nhất (hòa nhau thì lấy giờ muộn hơn).
// Trả null nếu chưa đủ mẫu.
export function habitualHour(activity) {
  const counts = hourCounts(activity);
  let best = null;
  let bestCount = 0;
  let total = 0;
  Object.keys(counts).forEach((h) => {
    const hour = Number(h);
    total += counts[h];
    if (counts[h] > bestCount || (counts[h] === bestCount && (best === null || hour > best))) {
      best = hour;
      bestCount = counts[h];
    }
  });
  return total >= SMART_MIN_SAMPLES ? best : null;
}

// Giờ nhắc thông minh: giờ quen thuộc nếu đoán được, không thì giờ mặc định.
export function smartReminderTime(activity) {
  const h = habitualHour(activity);
  return h === null ? SMART_DEFAULT_HOUR : h;
}

export function normalizeSmartReminder(r) {
  return { enabled: !!(r && r.enabled) };
}

// Áp dụng nhắc thông minh: chỉ hủy thông báo của chính nó, đặt lặp hằng ngày
// vào giờ quen thuộc. Trả về {ok, hour} hoặc {ok:false, reason}.
export async function applySmartReminder(reminder, activity, title, body) {
  let Notifications;
  try {
    // eslint-disable-next-line global-require
    Notifications = require('expo-notifications');
  } catch (e) {
    return { ok: false, reason: 'no-notifications' };
  }
  const hour = smartReminderTime(activity);
  try {
    await Notifications.cancelScheduledNotificationAsync(SMART_REMINDER_ID).catch(() => {});
    if (!reminder || !reminder.enabled) return { ok: true, hour };
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return { ok: false, reason: 'no-permission', hour };
    await Notifications.scheduleNotificationAsync({
      identifier: SMART_REMINDER_ID,
      content: { title, body },
      trigger: { hour, minute: 0, repeats: true },
    });
    return { ok: true, hour };
  } catch (e) {
    return { ok: false, reason: 'error', hour };
  }
}
