// Nhắc học hằng ngày (thông báo cục bộ) — phần logic thuần + điểm nối expo-notifications.
// Logic thuần (giờ nhắc, lần nhắc kế tiếp) kiểm thử offline được; phần đặt lịch thật
// gọi expo-notifications khi chạy trên máy (Expo Go hỗ trợ thông báo cục bộ).

export const REMINDER_HOURS = [7, 12, 19, 21];
export const DEFAULT_REMINDER = { enabled: false, hour: 19, minute: 0 };

export function normalizeReminder(data) {
  const d = data && typeof data === 'object' ? data : {};
  return {
    enabled: !!d.enabled,
    hour: REMINDER_HOURS.includes(d.hour) ? d.hour : DEFAULT_REMINDER.hour,
    minute: 0,
  };
}

// Thời điểm nhắc kế tiếp từ `now` (Date): hôm nay nếu chưa tới giờ, ngược lại ngày mai.
export function nextReminderDate(reminder, now) {
  const r = normalizeReminder(reminder);
  const base = now ? new Date(now) : new Date();
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate(), r.hour, r.minute, 0, 0);
  if (next.getTime() <= base.getTime()) next.setDate(next.getDate() + 1);
  return next;
}

// Đặt/hủy thông báo nhắc học hằng ngày trên máy. Trả về {ok} hoặc {ok:false, reason}.
// Chỉ chạy khi có expo-notifications (trên máy thật); môi trường test node sẽ trả 'unavailable'.
export async function applyReminder(reminder, title, body) {
  const r = normalizeReminder(reminder);
  let Notifications;
  try {
    Notifications = require('expo-notifications');
  } catch (e) {
    return { ok: false, reason: 'unavailable' };
  }
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!r.enabled) return { ok: true, scheduled: false };
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return { ok: false, reason: 'denied' };
    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: { hour: r.hour, minute: r.minute, repeats: true },
    });
    return { ok: true, scheduled: true };
  } catch (e) {
    return { ok: false, reason: 'error' };
  }
}
