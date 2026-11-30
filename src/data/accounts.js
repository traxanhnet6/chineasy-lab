// Tầng dữ liệu tài khoản người dùng — thuần JS, kiểm thử offline được bằng node.
//
// Kiến trúc: mỗi tài khoản là một bản ghi {id, username, displayName, salt, passHash, createdAt}.
// Mật khẩu KHÔNG lưu chữ rõ: lưu SHA-256(password + salt) với salt ngẫu nhiên riêng từng tài khoản.
// Tiến độ học (learned/quiz) lưu theo khóa riêng từng tài khoản ở src/storage.js.
//
// ĐIỂM CHỜ MÁY CHỦ: bản hiện tại lưu tài khoản + tiến độ ngay trên máy (AsyncStorage).
// Muốn đồng bộ nhiều thiết bị / đăng nhập thật qua mạng cần một dịch vụ máy chủ
// (ví dụ Supabase/Firebase) bằng tài khoản dịch vụ của Bui — khi có, chỉ cần thay
// tầng lưu trữ ở storage.js bằng lời gọi API, cấu trúc bản ghi ở đây giữ nguyên
// (map 1-1 sang bảng users + progress trên máy chủ).

// ---------- SHA-256 thuần JS (không phụ thuộc thư viện ngoài) ----------
const K256 = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

export function sha256Hex(ascii) {
  const bytes = [];
  const str = unescape(encodeURIComponent(String(ascii)));
  for (let i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i) & 0xff);
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  // độ dài 64-bit (chỉ cần 32-bit thấp cho mật khẩu ngắn)
  for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (bitLen >>> (i * 8)) & 0xff);

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Array(64);

  for (let chunk = 0; chunk < bytes.length; chunk += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = (bytes[chunk + i * 4] << 24) | (bytes[chunk + i * 4 + 1] << 16)
        | (bytes[chunk + i * 4 + 2] << 8) | bytes[chunk + i * 4 + 3];
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K256[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
    h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

// ---------- Logic tài khoản ----------

export function normalizeUsername(name) {
  return String(name || '').trim().toLowerCase().replace(/\s+/g, '');
}

export function makeSalt(rand) {
  const r = rand || Math.random;
  let s = '';
  for (let i = 0; i < 16; i++) s += Math.floor(r() * 16).toString(16);
  return s;
}

export function makeId(rand) {
  const r = rand || Math.random;
  return 'u' + Date.now().toString(36) + Math.floor(r() * 1e9).toString(36);
}

export function hashPassword(password, salt) {
  return sha256Hex(salt + ':' + String(password));
}

export function verifyPassword(account, password) {
  if (!account || !account.passHash || !account.salt) return false;
  return hashPassword(password, account.salt) === account.passHash;
}

// Kiểm tra dữ liệu đăng ký. Trả về mã lỗi (khóa i18n) hoặc null nếu hợp lệ.
export function validateRegistration(username, password, confirm, existingAccounts) {
  const u = normalizeUsername(username);
  if (!u || !password || !confirm) return 'errFillAll';
  if (u.length < 3) return 'errUsernameShort';
  if (!/^[a-z0-9._-]+$/.test(u)) return 'errUsernameChars';
  if (String(password).length < 6) return 'errPasswordShort';
  if (password !== confirm) return 'errPasswordMismatch';
  if ((existingAccounts || []).some((a) => a.username === u)) return 'errUsernameTaken';
  return null;
}

export function createAccountRecord(username, password, displayName, rand) {
  const u = normalizeUsername(username);
  const salt = makeSalt(rand);
  return {
    id: makeId(rand),
    username: u,
    displayName: String(displayName || '').trim() || u,
    salt,
    passHash: hashPassword(password, salt),
    createdAt: new Date().toISOString(),
    premiumUntil: null, // hạn Premium (ISO) — null = chưa có Premium
  };
}

export function findAccount(accounts, username) {
  const u = normalizeUsername(username);
  return (accounts || []).find((a) => a.username === u) || null;
}

// Hồ sơ công khai: bỏ salt + passHash, chỉ giữ thông tin hiển thị.
export function publicProfile(account) {
  if (!account) return null;
  return {
    id: account.id,
    username: account.username,
    displayName: account.displayName,
    createdAt: account.createdAt,
    premiumUntil: account.premiumUntil || null,
  };
}
