// File âm thanh thu sẵn bằng Edge TTS — tra theo hash, phát lại offline.
// Giọng mặc định nữ Xiaoxiao (zh-CN-XiaoxiaoNeural) — Bui phán "Đều ok" 08/12/2026;
// giọng nam Yunxi (zh-CN-YunxiNeural) chỉ dùng khi dữ liệu ghi rõ người nói là nam
// (hội thoại hiện chỉ có vai A/B, không ghi giới tính — nên chưa dùng giọng nam).
// Tên file = 16 ký tự đầu của sha256(giọng + '\0' + text) + '.mp3', sinh bởi
// tools/generate-audio.py; danh sách require tĩnh nằm ở ./audio-files.js
// (Metro chỉ đóng gói được require tĩnh). Không gọi Edge trực tiếp lúc học.
// Nạp lười: không import tĩnh ở đường khởi động, máy thiếu module thì trả về null/false.

export const AUDIO_VOICE_FEMALE = 'zh-CN-XiaoxiaoNeural';
export const AUDIO_VOICE_MALE = 'zh-CN-YunxiNeural';
export const AUDIO_VOICE_DEFAULT = AUDIO_VOICE_FEMALE;

// --- SHA-256 thuần JS (không phụ thuộc ngoài), khớp node:crypto ---
const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(x, n) {
  return (x >>> n) | (x << (32 - n));
}

export function sha256Hex(input) {
  const s = String(input == null ? '' : input);
  const bytes = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    if (c < 0x80) {
      bytes.push(c);
    } else if (c < 0x800) {
      bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
    } else if (c >= 0xd800 && c < 0xdc00) {
      const c2 = s.charCodeAt(++i);
      c = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
      bytes.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    } else {
      bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
  }
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const high = Math.floor(bitLen / 0x100000000);
  const low = bitLen >>> 0;
  bytes.push(
    (high >>> 24) & 0xff, (high >>> 16) & 0xff, (high >>> 8) & 0xff, high & 0xff,
    (low >>> 24) & 0xff, (low >>> 16) & 0xff, (low >>> 8) & 0xff, low & 0xff,
  );
  let h0 = 0x6a09e667; let h1 = 0xbb67ae85; let h2 = 0x3c6ef372; let h3 = 0xa54ff53a;
  let h4 = 0x510e527f; let h5 = 0x9b05688c; let h6 = 0x1f83d9ab; let h7 = 0x5be0cd19;
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let t = 0; t < 16; t++) {
      w[t] = (bytes[off + t * 4] << 24) | (bytes[off + t * 4 + 1] << 16)
        | (bytes[off + t * 4 + 2] << 8) | bytes[off + t * 4 + 3];
    }
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
    }
    let a = h0; let b = h1; let c = h2; let d = h3;
    let e = h4; let f = h5; let g = h6; let h = h7;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + w[t]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
    h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
  }
  const hex = (x) => (`00000000${(x >>> 0).toString(16)}`).slice(-8);
  return hex(h0) + hex(h1) + hex(h2) + hex(h3) + hex(h4) + hex(h5) + hex(h6) + hex(h7);
}

// Hash dùng đặt tên file: sha256(giọng + '\0' + text) — khớp tools/generate-audio.py.
export function audioHash(voice, text) {
  return sha256Hex(`${voice || AUDIO_VOICE_DEFAULT}\0${String(text || '')}`);
}

export function audioFileName(voice, text) {
  return `${audioHash(voice, text).slice(0, 16)}.mp3`;
}

// --- Tra file đóng gói sẵn ---
let files = null;
function loadFiles() {
  if (files) return files;
  try {
    // eslint-disable-next-line global-require
    files = require('./audio-files').AUDIO_FILES || {};
  } catch (e) {
    files = {};
  }
  return files;
}

export function audioFileForText(text, voice) {
  if (!text) return null;
  const key = audioHash(voice, text).slice(0, 16);
  return loadFiles()[key] || null;
}

export function hasCachedAudio(text, voice) {
  return !!audioFileForText(text, voice);
}

// --- Phát lại qua expo-av (nạp lười, giống src/sound.js) ---
let currentSound = null;
// Mỗi lần dừng/phát mới tăng token — callback xong của lần phát cũ bị vô hiệu,
// tránh chuyển câu nhầm khi người học bấm dừng/giữa chừng.
let playToken = 0;

function loadAudio() {
  try {
    // eslint-disable-next-line global-require
    return require('expo-av').Audio;
  } catch (e) {
    return null;
  }
}

export async function stopCachedAudio() {
  playToken += 1;
  try {
    if (currentSound) {
      const s = currentSound;
      currentSound = null;
      try { await s.stopAsync(); } catch (e) {}
      try { await s.unloadAsync(); } catch (e) {}
    }
  } catch (e) {}
}

// Phát file thu sẵn nếu có; trả về true khi phát được, false để bên gọi rơi về giọng hệ thống.
// rate: 1 = tốc độ thường; 0.5 = nghe chậm (dùng cho speakSlow).
export async function playCachedAudio(text, voice, rate) {
  const file = audioFileForText(text, voice);
  if (!file) return false;
  try {
    const Audio = loadAudio();
    if (!Audio) return false;
    await stopCachedAudio();
    const { sound } = await Audio.Sound.createAsync(file);
    currentSound = sound;
    if (rate && rate !== 1) {
      try { await sound.setRateAsync(rate, true); } catch (e) {}
    }
    await sound.playAsync();
    return true;
  } catch (e) {
    return false;
  }
}

// Như playCachedAudio nhưng báo xong qua onDone(true) khi phát hết file —
// để màn Đàm thoại bằng video chuyển câu đúng nhịp. onDone không bắn nếu
// lần phát đã bị dừng/phát mới đè lên (token cũ vô hiệu). Trả về false khi
// không có file (bên gọi rơi về giọng hệ thống, cũng với onDone).
export async function playCachedAudioWithDone(text, voice, rate, onDone) {
  const file = audioFileForText(text, voice);
  if (!file) return false;
  try {
    const Audio = loadAudio();
    if (!Audio) return false;
    await stopCachedAudio();
    const { sound } = await Audio.Sound.createAsync(file);
    currentSound = sound;
    const token = ++playToken;
    if (rate && rate !== 1) {
      try { await sound.setRateAsync(rate, true); } catch (e) {}
    }
    sound.setOnPlaybackStatusUpdate((st) => {
      if (token !== playToken) return;
      if (st && st.didJustFinish) {
        if (onDone) onDone(true);
        stopCachedAudio();
      }
    });
    await sound.playAsync();
    return true;
  } catch (e) {
    return false;
  }
}
