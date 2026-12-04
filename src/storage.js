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
const KEY_GRAMMARNOTEBOOK = 'chineasylab.grammarnotebook.v1';
const KEY_WRITING = 'chineasylab.writing.v1';
const KEY_WEEKLYTEST = 'chineasylab.weeklytest.v1';
const KEY_HSKTEST = 'chineasylab.hsktest.v1';
const KEY_SPEAKSTATS = 'chineasylab.speakstats.v1';
const KEY_SMARTREMINDER = 'chineasylab.smartreminder.v1';
const KEY_VIDEOPROGRESS = 'chineasylab.videoprogress.v1';
const KEY_STORIES = 'chineasylab.mystories.v1';
const KEY_CHAPTERS = 'chineasylab.chapters.v1';
const KEY_SYNC = 'chineasylab.sync.v1';
const KEY_DAILYWORD = 'chineasylab.dailyword.v1';
const KEY_READERS = 'chineasylab.readers.v1';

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

function grammarNotebookKey(accountId) {
  return accountId ? KEY_GRAMMARNOTEBOOK + '.' + accountId : KEY_GRAMMARNOTEBOOK;
}

function writingKey(accountId) {
  return accountId ? KEY_WRITING + '.' + accountId : KEY_WRITING;
}

function weeklyTestKey(accountId) {
  return accountId ? KEY_WEEKLYTEST + '.' + accountId : KEY_WEEKLYTEST;
}

function hskTestKey(accountId) {
  return accountId ? KEY_HSKTEST + '.' + accountId : KEY_HSKTEST;
}

function speakStatsKey(accountId) {
  return accountId ? KEY_SPEAKSTATS + '.' + accountId : KEY_SPEAKSTATS;
}

function videoProgressKey(accountId) {
  return accountId ? KEY_VIDEOPROGRESS + '.' + accountId : KEY_VIDEOPROGRESS;
}

function storiesKey(accountId) {
  return accountId ? KEY_STORIES + '.' + accountId : KEY_STORIES;
}

function chaptersKey(accountId) {
  return accountId ? KEY_CHAPTERS + '.' + accountId : KEY_CHAPTERS;
}

function dailyWordKey(accountId) {
  return accountId ? KEY_DAILYWORD + '.' + accountId : KEY_DAILYWORD;
}

function readersKey(accountId) {
  return accountId ? KEY_READERS + '.' + accountId : KEY_READERS;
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
// + nhật ký hoạt động + kiểm tra tuần + kiểm tra HSK + thống kê phát âm của tài khoản
// hiện tại (giữ lựa chọn ngôn ngữ + dạng chữ; KHÔNG xóa sổ tay ngữ pháp + bài viết —
// đó là nội dung người dùng tự viết như ghi chú/sổ tay từ vựng).
export async function resetProgress(accountId) {
  try {
    await AsyncStorage.multiRemove([learnedKey(accountId), quizKey(accountId), srsKey(accountId), mistakesKey(accountId), activityKey(accountId), levelTestKey(accountId), weeklyTestKey(accountId), hskTestKey(accountId), speakStatsKey(accountId), videoProgressKey(accountId), dailyWordKey(accountId)]);
  } catch (e) {}
  return { learned: {}, quizStats: Object.assign({}, EMPTY_QUIZ), srs: {}, mistakes: {}, activity: null, levelTests: {}, weeklyTest: null, hskTests: {}, speakStats: [] };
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

// ---------- Sổ tay ngữ pháp cá nhân (theo tài khoản) ----------
// Nội dung người dùng tự viết: resetProgress KHÔNG xóa; chỉ xóa khi xóa hẳn tài khoản.

export async function loadGrammarNotebook(accountId) {
  try {
    const raw = await AsyncStorage.getItem(grammarNotebookKey(accountId));
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

export async function saveGrammarNotebook(list, accountId) {
  try {
    await AsyncStorage.setItem(grammarNotebookKey(accountId), JSON.stringify(list || []));
  } catch (e) {}
}

// ---------- Bài viết luyện tập (theo tài khoản) ----------
// Bản nháp bài viết theo đề: {promptId: {text, score, updatedAt}}.
// Nội dung người dùng tự viết: resetProgress KHÔNG xóa.

export async function loadWriting(accountId) {
  try {
    const raw = await AsyncStorage.getItem(writingKey(accountId));
    const map = raw ? JSON.parse(raw) : {};
    return map && typeof map === 'object' ? map : {};
  } catch (e) {
    return {};
  }
}

export async function saveWriting(map, accountId) {
  try {
    await AsyncStorage.setItem(writingKey(accountId), JSON.stringify(map || {}));
  } catch (e) {}
}

// ---------- Kiểm tra định kỳ cuối tuần (theo tài khoản) ----------

export async function loadWeeklyTest(accountId) {
  try {
    const raw = await AsyncStorage.getItem(weeklyTestKey(accountId));
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === 'object' ? data : null;
  } catch (e) {
    return null;
  }
}

export async function saveWeeklyTest(state, accountId) {
  try {
    await AsyncStorage.setItem(weeklyTestKey(accountId), JSON.stringify(state || {}));
  } catch (e) {}
}

// ---------- Bài kiểm tra từng cấp HSK (theo tài khoản) ----------

export async function loadHskTests(accountId) {
  try {
    const raw = await AsyncStorage.getItem(hskTestKey(accountId));
    const map = raw ? JSON.parse(raw) : {};
    return map && typeof map === 'object' ? map : {};
  } catch (e) {
    return {};
  }
}

export async function saveHskTests(map, accountId) {
  try {
    await AsyncStorage.setItem(hskTestKey(accountId), JSON.stringify(map || {}));
  } catch (e) {}
}

// ---------- Thống kê phát âm theo âm tiết (theo tài khoản) ----------

export async function loadSpeakStats(accountId) {
  try {
    const raw = await AsyncStorage.getItem(speakStatsKey(accountId));
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

export async function saveSpeakStats(list, accountId) {
  try {
    await AsyncStorage.setItem(speakStatsKey(accountId), JSON.stringify(list || []));
  } catch (e) {}
}

// ---------- Tiến độ xem video bài học (theo tài khoản) ----------
// Map {videoId: {posMs, durMs, watched}} — vị trí xem dở + đã xem xong hay chưa.

export async function loadVideoProgress(accountId) {
  try {
    const raw = await AsyncStorage.getItem(videoProgressKey(accountId));
    const map = raw ? JSON.parse(raw) : {};
    return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  } catch (e) {
    return {};
  }
}

export async function saveVideoProgress(map, accountId) {
  try {
    await AsyncStorage.setItem(videoProgressKey(accountId), JSON.stringify(map || {}));
  } catch (e) {}
}

// ---------- Truyện của tôi — Story Builder (theo tài khoản) ----------
// Danh sách truyện người học tự ghép. Nội dung người dùng tự viết:
// resetProgress KHÔNG xóa; chỉ xóa khi xóa hẳn tài khoản (deleteAccountData).

export async function loadStories(accountId) {
  try {
    const raw = await AsyncStorage.getItem(storiesKey(accountId));
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

export async function saveStories(list, accountId) {
  try {
    await AsyncStorage.setItem(storiesKey(accountId), JSON.stringify(list || []));
  } catch (e) {}
}

// ---------- Nhắc ôn thông minh theo giờ học quen thuộc (cài đặt chung) ----------

export async function loadSmartReminder() {
  try {
    const raw = await AsyncStorage.getItem(KEY_SMARTREMINDER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export async function saveSmartReminder(reminder) {
  try {
    await AsyncStorage.setItem(KEY_SMARTREMINDER, JSON.stringify(reminder || {}));
  } catch (e) {}
}

// ---------- Tóm tắt mọi hồ sơ trên máy (cho bảng điểm gia đình) ----------
// Đọc từ đã học + nhật ký hoạt động của từng tài khoản (kèm khách id=null).
// Trả [{id, name, learnedCount, activity}] — App tính điểm tuần/chuỗi ngày từ activity.

export async function loadProfileSummaries(accounts, guestName) {
  const out = [];
  const ids = [null].concat((accounts || []).map((a) => a.id));
  for (const id of ids) {
    const learned = await loadLearned(id);
    const activity = await loadActivity(id);
    const account = id ? (accounts || []).find((a) => a.id === id) : null;
    out.push({
      id,
      name: account ? account.name : (guestName || ''),
      learnedCount: Object.keys(learned || {}).filter((k) => learned[k]).length,
      activity,
    });
  }
  return out;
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
    await AsyncStorage.multiRemove([learnedKey(accountId), quizKey(accountId), srsKey(accountId), scriptKey(accountId), mistakesKey(accountId), activityKey(accountId), notebookKey(accountId), levelTestKey(accountId), notesKey(accountId), grammarNotebookKey(accountId), writingKey(accountId), weeklyTestKey(accountId), hskTestKey(accountId), speakStatsKey(accountId), videoProgressKey(accountId), storiesKey(accountId), chaptersKey(accountId), dailyWordKey(accountId), readersKey(accountId)]);
  } catch (e) {}
}

// ---------- Tiến độ truyện nhiều chương (theo tài khoản, mới v1.24) ----------

export async function loadChapterProgress(accountId) {
  try {
    const raw = await AsyncStorage.getItem(chaptersKey(accountId));
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === 'object' ? data : { readChapters: 0 };
  } catch (e) {
    return { readChapters: 0 };
  }
}

export async function saveChapterProgress(state, accountId) {
  try {
    await AsyncStorage.setItem(chaptersKey(accountId), JSON.stringify(state || { readChapters: 0 }));
  } catch (e) {}
}

// ---------- Đồng bộ nhiều thiết bị (cấu hình dịch vụ của người dùng, mới v1.25) ----------
// Cấu hình gồm nhà cung cấp + địa chỉ + khóa công khai + trạng thái bật/tắt +
// lần đồng bộ gần nhất + mã thiết bị. Người dùng tự điền bằng tài khoản dịch vụ
// của mình (Supabase) — app không tự tạo tài khoản dịch vụ.

export async function loadSyncConfig() {
  try {
    const raw = await AsyncStorage.getItem(KEY_SYNC);
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === 'object' ? data : null;
  } catch (e) {
    return null;
  }
}

export async function saveSyncConfig(config) {
  try {
    await AsyncStorage.setItem(KEY_SYNC, JSON.stringify(config || {}));
  } catch (e) {}
}

// Ghi thẳng thống kê trắc nghiệm (dùng khi áp dữ liệu đồng bộ về máy).
export async function saveQuizStats(stats, accountId) {
  try {
    await AsyncStorage.setItem(quizKey(accountId), JSON.stringify(stats || Object.assign({}, EMPTY_QUIZ)));
  } catch (e) {}
}

// ---------- "Mỗi ngày 1 từ mới" + thành ngữ (theo tài khoản, mới v1.33) ----------
// Trạng thái: {date: 'YYYY-MM-DD', wordId, idiomId, idiomDone} — giữ từ/thành ngữ
// của hôm nay cố định trong ngày, sang ngày mới tự chọn lại (xem data/dailyword.js).

export async function loadDailyWord(accountId) {
  try {
    const raw = await AsyncStorage.getItem(dailyWordKey(accountId));
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === 'object' ? data : null;
  } catch (e) {
    return null;
  }
}

export async function saveDailyWord(state, accountId) {
  try {
    await AsyncStorage.setItem(dailyWordKey(accountId), JSON.stringify(state || {}));
  } catch (e) {}
}

// ---------- Tiến độ đọc truyện phân cấp (theo tài khoản, mới v1.34) ----------
// Trạng thái: {read: {seriesId: [partId,...]}, lastRead: {seriesId, partId} | null}
// (xem data/readers.js). resetProgress KHÔNG xóa; chỉ xóa khi xóa hẳn tài khoản.

export async function loadReaderProgress(accountId) {
  try {
    const raw = await AsyncStorage.getItem(readersKey(accountId));
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === 'object' ? data : { read: {}, lastRead: null };
  } catch (e) {
    return { read: {}, lastRead: null };
  }
}

export async function saveReaderProgress(state, accountId) {
  try {
    await AsyncStorage.setItem(readersKey(accountId), JSON.stringify(state || { read: {}, lastRead: null }));
  } catch (e) {}
}
