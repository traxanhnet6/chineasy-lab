// Nhật ký khởi động + nhật ký lỗi (v1.29 — điều tra crash mở app lần 3).
// Ghi các mốc khởi động và lỗi JS vào AsyncStorage để lần mở sau xem lại được
// (màn Tiến độ → mục Nhật ký khởi động). Mọi thao tác đều bọc try/catch:
// nhật ký hỏng thì bỏ qua, không bao giờ làm sập app.
// Ngoài thiết bị (node test): AsyncStorage không nạp được → giữ trong bộ nhớ.

const KEY_BOOT = 'chineasylab.bootlog.v1';
const KEY_CRASH = 'chineasylab.crashlog.v1';
const MAX_ENTRIES = 60;

let memoryStore = { boot: [], crash: [] };
let asyncStorage = null;
let storageTried = false;

function getStorage() {
  if (!storageTried) {
    storageTried = true;
    try {
      // eslint-disable-next-line global-require
      asyncStorage = require('@react-native-async-storage/async-storage').default;
    } catch (e) {
      asyncStorage = null;
    }
  }
  return asyncStorage;
}

// Hàm thuần (test được): thêm một dòng vào danh sách, cắt còn MAX_ENTRIES dòng cuối.
export function appendEntry(list, entry) {
  const next = Array.isArray(list) ? list.slice() : [];
  next.push(entry);
  return next.length > MAX_ENTRIES ? next.slice(next.length - MAX_ENTRIES) : next;
}

// Hàm thuần (test được): định dạng một dòng nhật ký.
export function formatEntry(kind, message, timeIso) {
  return `${timeIso || ''} [${kind}] ${message}`;
}

async function readList(key, memKey) {
  const store = getStorage();
  if (!store) return memoryStore[memKey].slice();
  try {
    const raw = await store.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

async function writeList(key, memKey, list) {
  memoryStore[memKey] = list.slice();
  const store = getStorage();
  if (!store) return;
  try {
    await store.setItem(key, JSON.stringify(list));
  } catch (e) {}
}

// Ghi một mốc khởi động (không await ở nơi gọi — chạy nền, lỗi thì bỏ).
export function bootCheckpoint(name) {
  try {
    const entry = formatEntry('boot', name, new Date().toISOString());
    readList(KEY_BOOT, 'boot')
      .then((list) => writeList(KEY_BOOT, 'boot', appendEntry(list, entry)))
      .catch(() => {});
  } catch (e) {}
}

// Ghi một lỗi (JS fatal / render) kèm stack rút gọn.
export function logCrash(kind, error) {
  try {
    const msg = error && error.message ? error.message : String(error || 'unknown');
    const stack = error && error.stack ? String(error.stack).slice(0, 600) : '';
    const entry = formatEntry(kind, stack ? `${msg} :: ${stack}` : msg, new Date().toISOString());
    readList(KEY_CRASH, 'crash')
      .then((list) => writeList(KEY_CRASH, 'crash', appendEntry(list, entry)))
      .catch(() => {});
  } catch (e) {}
}

export async function loadBootLog() {
  return readList(KEY_BOOT, 'boot');
}

export async function loadCrashLog() {
  return readList(KEY_CRASH, 'crash');
}

export async function clearLogs() {
  memoryStore = { boot: [], crash: [] };
  const store = getStorage();
  if (!store) return;
  try {
    await store.multiRemove([KEY_BOOT, KEY_CRASH]);
  } catch (e) {}
}
