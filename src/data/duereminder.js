// Nhắc ôn từ sắp quên theo giờ — thông báo cục bộ báo số từ đến hạn ôn hôm nay.
// Khác nhắc học hằng ngày (reminder.js): thông báo này gắn với lịch SRS — nội dung
// ghi rõ số mục đến hạn tại thời điểm đặt lịch. Logic thuần + điểm nối expo-notifications.

import { REMINDER_HOURS, nextReminderDate } from './reminder';

export const DEFAULT_DUE_REMINDER = { enabled: false, hour: 19, minute: 0 };
export const DUE_REMINDER_ID = 'chineasy-due-reminder';

export function normalizeDueReminder(data) {
  const d = data && typeof data === 'object' ? data : {};
  return {
    enabled: !!d.enabled,
    hour: REMINDER_HOURS.includes(d.hour) ? d.hour : DEFAULT_DUE_REMINDER.hour,
    minute: 0,
  };
}

// Số từ ĐÃ HỌC đến hạn ôn tính tới ngày dateStr ('YYYY-MM-DD'):
// từ đã học mà chưa có lịch SRS, hoặc lịch hẹn <= dateStr.
export function dueCountOn(words, srsMap, learned, dateStr) {
  const map = srsMap || {};
  const learnedMap = learned || {};
  return (words || []).filter((w) => {
    if (!learnedMap[w.id]) return false;
    const s = map[w.id];
    return !s || !s.due || s.due <= dateStr;
  }).length;
}

// Thời điểm nhắc kế tiếp (dùng chung logic với nhắc học hằng ngày).
export function nextDueReminderDate(reminder, now) {
  return nextReminderDate(normalizeDueReminder(reminder), now);
}

// Đặt/hủy thông báo nhắc ôn từ đến hạn. Chỉ hủy đúng thông báo của mình
// (identifier DUE_REMINDER_ID) để không đụng nhắc học hằng ngày.
// LƯU Ý: số từ trong nội dung tính tại lúc đặt lịch; lịch SRS đổi sau đó thì
// đặt lại khi mở app (App.js gọi lại mỗi lần tải tiến độ).
export async function applyDueReminder(reminder, title, body) {
  const r = normalizeDueReminder(reminder);
  let Notifications;
  try {
    Notifications = require('expo-notifications');
  } catch (e) {
    return { ok: false, reason: 'unavailable' };
  }
  try {
    await Notifications.cancelScheduledNotificationAsync(DUE_REMINDER_ID);
    if (!r.enabled) return { ok: true, scheduled: false };
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return { ok: false, reason: 'denied' };
    await Notifications.scheduleNotificationAsync({
      identifier: DUE_REMINDER_ID,
      content: { title, body },
      trigger: { hour: r.hour, minute: r.minute, repeats: true },
    });
    return { ok: true, scheduled: true };
  } catch (e) {
    return { ok: false, reason: 'error' };
  }
}
