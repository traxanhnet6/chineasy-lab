import AsyncStorage from '@react-native-async-storage/async-storage';

// Tầng lưu trữ trên máy (AsyncStorage).
// - Khách (chưa đăng nhập): dùng khóa gốc như các bản trước (tương thích dữ liệu cũ).
// - Đã đăng nhập: tiến độ lưu theo khóa riêng từng tài khoản (đuôi ".<accountId>").
// - Danh sách tài khoản + phiên đăng nhập lưu ở khóa riêng.
// Khi có máy chủ thật (cần tài khoản dịch vụ của Bui), thay thân các hàm này bằng
// lời gọi API — cấu trúc dữ liệu giữ nguyên (xem src/data/accounts.js).

const KEY_LEARNED = 'chineasylab.learned.v1';
const KEY_QUIZ = 'chineasylab.quiz.v1';
const KEY_PREMIUM = 'chineasylab.premiumDemo.v1';
const KEY_LANG = 'chineasylab.lang.v1';
const KEY_SCRIPT = 'chineasylab.script.v1';
const KEY_ACCOUNTS = 'chineasylab.accounts.v1';
const KEY_SESSION = 'chineasylab.session.v1';
const KEY_SRS = 'chineasylab.srs.v1';
const KEY_MISTAKES = 'chineasylab.mistakes.v1';
const KEY_ACTIVITY = 'chineasylab.activity.v1';
const KEY_NOTEBOOK = 'chineasylab.notebook.v1';
const KEY_LEVELTEST = 'chineasylab.leveltest.v1';
const KEY_REMINDER = 'chineasylab.reminder.v1';
const KEY_SOUND = 'chineasylab.sound.v1';
const KEY_NOTES = 'chineasylab.notes.v1';
const KEY_DUEREMINDER = 'chineasylab.duereminder.v1';

const EMPTY_QUIZ = { plays: 0, correct: 0, total: 0, best: 0 };

function learnedKey(accountId) {
  return accountId ? KEY_LEARNED + '.' + accountId : KEY_LEARNED;
}

function quizKey(accountId) {
  return accountId ? KEY_QUIZ + '.' + accountId : KEY_QUIZ;
}

function srsKey(accountId) {
  return accountId ? KEY_SRS + '.' + accountId : KEY_SRS;
}

function scriptKey(accountId) {
  return accountId ? KEY_SCRIPT + '.' + accountId : KEY_SCRIPT;
}

function mistakesKey(accountId) {
  return accountId ? KEY_MISTAKES + '.' + accountId : KEY_MISTAKES;
}

function activityKey(accountId) {
  return accountId ? KEY_ACTIVITY + '.' + accountId : KEY_ACTIVITY;
}

function notebookKey(accountId) {
  return accountId ? KEY_NOTEBOOK + '.' + accountId : KEY_NOTEBOOK;
}

function levelTestKey(accountId) {
  return accountId ? KEY_LEVELTEST + '.' + accountId : KEY_LEVELTEST;
}

function notesKey(accountId) {
  return accountId ? KEY_NOTES + '.' + accountId : KEY_NOTES;
}

// ---------- Tiến độ học (theo tài khoản) ----------

export async function loadLearned(accountId) {
  try {
    const raw = await AsyncStorage.getItem(learnedKey(accountId));
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

export async function saveLearned(map, accountId) {
  try {
    await AsyncStorage.setItem(learnedKey(accountId), JSON.stringify(map));
  } catch (e) {
    // bỏ qua lỗi lưu — app vẫn chạy
  }
}

export async function loadQuizStats(accountId) {
  try {
    const raw = await AsyncStorage.getItem(quizKey(accountId));
    return raw ? JSON.parse(raw) : Object.assign({}, EMPTY_QUIZ);
  } catch (e) {
    return Object.assign({}, EMPTY_QUIZ);
  }
}

export async function recordQuiz(correct, total, accountId) {
  const s = await loadQuizStats(accountId);
  s.plays += 1;
  s.correct += correct;
  s.total += total;
  if (total > 0) s.best = Math.max(s.best, Math.round((correct / total) * 100));
  try {
    await AsyncStorage.setItem(quizKey(accountId), JSON.stringify(s));
  } catch (e) {}
  return s;
}

// Xóa tiến độ học + thống kê trắc nghiệm + lịch ôn lặp lại + thống kê từ hay sai
// + nhật ký hoạt động của tài khoản hiện tại (giữ lựa chọn ngôn ngữ + dạng chữ).
export async function resetProgress(accountId) {
  try {
    await AsyncStorage.multiRemove([learnedKey(accountId), quizKey(accountId), srsKey(accountId), mistakesKey(accountId), activityKey(accountId), levelTestKey(accountId)]);
  } catch (e) {}
  return { learned: {}, quizStats: Object.assign({}, EMPTY_QUIZ), srs: {}, mistakes: {}, activity: null, levelTests: {} };
}

// ---------- Ôn lặp lại (SRS, theo tài khoản) ----------

export async function loadSrs(accountId) {
  try {
    const raw = await AsyncStorage.getItem(srsKey(accountId));
    const map = raw ? JSON.parse(raw) : {};
    return map && typeof map === 'object' ? map : {};
  } catch (e) {
    return {};
  }
}

export async function saveSrs(map, accountId) {
  try {
    await AsyncStorage.setItem(srsKey(accountId), JSON.stringify(map || {}));
  } catch (e) {
    // bỏ qua lỗi lưu — app vẫn chạy
  }
}

// ---------- Thống kê từ hay sai (theo tài khoản) ----------

export async function loadMistakes(accountId) {
  try {
    const raw = await AsyncStorage.getItem(mistakesKey(accountId));
    const map = raw ? JSON.parse(raw) : {};
    return map && typeof map === 'object' ? map : {};
  } catch (e) {
    return {};
  }
}

export async function saveMistakes(map, accountId) {
  try {
    await AsyncStorage.setItem(mistakesKey(accountId), JSON.stringify(map || {}));
  } catch (e) {}
}

// ---------- Nhật ký hoạt động ngày + mục tiêu (theo tài khoản) ----------

export async function loadActivity(accountId) {
  try {
    const raw = await AsyncStorage.getItem(activityKey(accountId));
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === 'object' ? data : null;
  } catch (e) {
    return null;
  }
}

export async function saveActivity(activity, accountId) {
  try {
    await AsyncStorage.setItem(activityKey(accountId), JSON.stringify(activity || {}));
  } catch (e) {}
}

// ---------- Sổ tay từ vựng cá nhân (theo tài khoản) ----------

export async function loadNotebook(accountId) {
  try {
    const raw = await AsyncStorage.getItem(notebookKey(accountId));
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

export async function saveNotebook(list, accountId) {
  try {
    await AsyncStorage.setItem(notebookKey(accountId), JSON.stringify(list || []));
  } catch (e) {}
}

// ---------- Kiểm tra cuối cấp độ (theo tài khoản) ----------

export async function loadLevelTests(accountId) {
  try {
    const raw = await AsyncStorage.getItem(levelTestKey(accountId));
    const map = raw ? JSON.parse(raw) : {};
    return map && typeof map === 'object' ? map : {};
  } catch (e) {
    return {};
  }
}

export async function saveLevelTests(map, accountId) {
  try {
    await AsyncStorage.setItem(levelTestKey(accountId), JSON.stringify(map || {}));
  } catch (e) {}
}

// ---------- Ghi chú cá nhân từng từ (theo tài khoản) ----------
// Ghi chú là nội dung người dùng tự viết: resetProgress KHÔNG xóa ghi chú;
// chỉ xóa khi xóa hẳn tài khoản (deleteAccountData).

export async function loadNotes(accountId) {
  try {
    const raw = await AsyncStorage.getItem(notesKey(accountId));
    const map = raw ? JSON.parse(raw) : {};
    return map && typeof map === 'object' ? map : {};
  } catch (e) {
    return {};
  }
}

export async function saveNotes(map, accountId) {
  try {
    await AsyncStorage.setItem(notesKey(accountId), JSON.stringify(map || {}));
  } catch (e) {}
}

// ---------- Nhắc ôn từ đến hạn (cài đặt chung) ----------

export async function loadDueReminder() {
  try {
    const raw = await AsyncStorage.getItem(KEY_DUEREMINDER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export async function saveDueReminder(reminder) {
  try {
    await AsyncStorage.setItem(KEY_DUEREMINDER, JSON.stringify(reminder || {}));
  } catch (e) {}
}

// ---------- Nhắc học hằng ngày (cài đặt chung) ----------

export async function loadReminder() {
  try {
    const raw = await AsyncStorage.getItem(KEY_REMINDER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export async function saveReminder(reminder) {
  try {
    await AsyncStorage.setItem(KEY_REMINDER, JSON.stringify(reminder || {}));
  } catch (e) {}
}

// ---------- Âm thanh đúng/sai (cài đặt chung, mặc định bật) ----------

export async function loadSound() {
  try {
    return (await AsyncStorage.getItem(KEY_SOUND)) !== '0';
  } catch (e) {
    return true;
  }
}

export async function saveSound(on) {
  try {
    await AsyncStorage.setItem(KEY_SOUND, on ? '1' : '0');
  } catch (e) {}
}

// ---------- Cài đặt chung ----------

export async function loadPremiumDemo() {
  try {
    return (await AsyncStorage.getItem(KEY_PREMIUM)) === '1';
  } catch (e) {
    return false;
  }
}

export async function savePremiumDemo(on) {
  try {
    await AsyncStorage.setItem(KEY_PREMIUM, on ? '1' : '0');
  } catch (e) {}
}

export async function loadLang() {
  try {
    return (await AsyncStorage.getItem(KEY_LANG)) || '';
  } catch (e) {
    return '';
  }
}

export async function saveLang(lang) {
  try {
    await AsyncStorage.setItem(KEY_LANG, lang);
  } catch (e) {}
}

// Dạng chữ Hán (giản thể/phồn thể) — lưu bền theo tài khoản, khách dùng khóa gốc.
export async function loadScript(accountId) {
  try {
    return (await AsyncStorage.getItem(scriptKey(accountId))) || '';
  } catch (e) {
    return '';
  }
}

export async function saveScript(script, accountId) {
  try {
    await AsyncStorage.setItem(scriptKey(accountId), script);
  } catch (e) {}
}

// ---------- Tài khoản + phiên đăng nhập ----------

export async function loadAccounts() {
  try {
    const raw = await AsyncStorage.getItem(KEY_ACCOUNTS);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

export async function saveAccounts(list) {
  try {
    await AsyncStorage.setItem(KEY_ACCOUNTS, JSON.stringify(list || []));
  } catch (e) {}
}

export async function loadSession() {
  try {
    return (await AsyncStorage.getItem(KEY_SESSION)) || '';
  } catch (e) {
    return '';
  }
}

export async function saveSession(accountId) {
  try {
    if (accountId) await AsyncStorage.setItem(KEY_SESSION, accountId);
    else await AsyncStorage.removeItem(KEY_SESSION);
  } catch (e) {}
}

// Xóa hẳn một tài khoản: bản ghi tài khoản + tiến độ riêng của tài khoản đó.
export async function deleteAccountData(accountId) {
  try {
    await AsyncStorage.multiRemove([learnedKey(accountId), quizKey(accountId), srsKey(accountId), scriptKey(accountId), mistakesKey(accountId), activityKey(accountId), notebookKey(accountId), levelTestKey(accountId), notesKey(accountId)]);
  } catch (e) {}
}
