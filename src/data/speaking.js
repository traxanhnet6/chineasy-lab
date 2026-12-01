// Luyện nói theo phát âm mẫu — phần chấm đơn giản trên máy (logic thuần JS, kiểm thử offline được).
// Máy không nhận diện giọng nói: điểm dựa trên thời lượng ghi âm so với thời lượng mẫu ước lượng
// + mức âm lượng trung bình (metering của expo-av, đơn vị dBFS từ -160 tới 0).
// Đây là điểm tham khảo để tự luyện, không thay thế tai người nghe.

export const SPEAK_QUESTIONS = 8;

// Ước lượng thời lượng phát âm mẫu (ms) theo số âm tiết Pinyin: mỗi âm tiết ~420ms ở tốc độ 0.85,
// cộng 300ms đệm đầu/cuối. Tối thiểu 700ms.
export function estimateSampleMs(word) {
  const syllables = word && word.pinyin ? word.pinyin.trim().split(/\s+/).length : 1;
  return Math.max(700, syllables * 420 + 300);
}

// Chuẩn hóa metering dBFS (-160..0) thành 0..1 (0 = im lặng, 1 = rất to).
export function normalizeMeter(db) {
  if (typeof db !== 'number' || isNaN(db)) return 0;
  const clamped = Math.max(-60, Math.min(0, db));
  return Math.round(((clamped + 60) / 60) * 100) / 100;
}

// Mức âm lượng trung bình của một đoạn ghi (mảng metering dBFS) → 0..1.
export function averageLevel(meterSamples) {
  const arr = (meterSamples || []).filter((x) => typeof x === 'number' && !isNaN(x));
  if (arr.length === 0) return 0;
  const sum = arr.reduce((a, b) => a + normalizeMeter(b), 0);
  return Math.round((sum / arr.length) * 100) / 100;
}

// Chấm một lần nói: điểm 0–100.
// - Thời lượng (60 điểm): gần thời lượng mẫu nhất thì cao; quá ngắn/quá dài bị trừ dần.
// - Âm lượng (40 điểm): nói đủ to (mức trung bình >= 0.45) thì trọn điểm âm lượng.
export function scoreSpeaking(word, durationMs, meterSamples) {
  const target = estimateSampleMs(word);
  const dur = Math.max(0, durationMs || 0);
  const ratio = target > 0 ? dur / target : 0;
  let durationScore;
  if (dur === 0) durationScore = 0;
  else if (ratio >= 0.7 && ratio <= 1.5) durationScore = 60;
  else if (ratio < 0.7) durationScore = Math.round(60 * (ratio / 0.7));
  else durationScore = Math.max(0, Math.round(60 * (1 - (ratio - 1.5) / 1.5)));
  const level = averageLevel(meterSamples);
  const volumeScore = Math.round(40 * Math.min(1, level / 0.45));
  const score = durationScore + volumeScore;
  return {
    score,
    durationScore,
    volumeScore,
    level,
    targetMs: target,
    durationMs: dur,
    grade: speakingGrade(score),
  };
}

// Xếp loại điểm nói: 'great' | 'good' | 'ok' | 'retry'.
export function speakingGrade(score) {
  if (score >= 85) return 'great';
  if (score >= 65) return 'good';
  if (score >= 40) return 'ok';
  return 'retry';
}

// Chọn từ cho một lượt luyện nói: ưu tiên từ chưa học + từ hay sai (weakIds), không trùng.
export function makeSpeakSession(words, weakIds, learned, count, rand) {
  const r = rand || Math.random;
  const n = Math.min(count || SPEAK_QUESTIONS, (words || []).length);
  const byId = {};
  (words || []).forEach((w) => { byId[w.id] = w; });
  const picked = [];
  const seen = new Set();
  (weakIds || []).forEach((id) => {
    if (picked.length < n && byId[id] && !seen.has(id)) {
      seen.add(id);
      picked.push(byId[id]);
    }
  });
  const rest = (words || []).filter((w) => !seen.has(w.id) && !(learned && learned[w.id]));
  const restAll = (words || []).filter((w) => !seen.has(w.id));
  const shuffled = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  };
  shuffled(rest).concat(shuffled(restAll)).forEach((w) => {
    if (picked.length < n && !seen.has(w.id)) {
      seen.add(w.id);
      picked.push(w);
    }
  });
  return picked;
}

// ---------- Nhận diện giọng nói ASR (nối ở v1.25, gỡ native ở v1.28) ----------
// v1.25 từng nối ASR của thiết bị qua gói expo-speech-recognition; v1.28 đã
// gỡ hẳn gói đó khỏi APK vì nghi gây crash lúc mở app trên máy thật (xem
// src/asr.js). Phần chấm theo transcript dưới đây là logic thuần, giữ lại
// để nối lại khi có module ASR ổn định; hiện tại app chấm nói bằng ghi âm.
// Phần chấm theo chữ nhận diện được là logic thuần ở đây, kiểm thử offline được:
// so chữ Hán mục tiêu với transcript ASR nghe được.
// GIỚI HẠN: ASR chỉ chạy trong bản dựng EAS/dev build (không chạy trong Expo Go),
// và cần thiết bị có dịch vụ nhận diện tiếng Trung (zh-CN) — không có thì app
// tự dùng cách chấm ghi âm theo thời lượng + âm lượng như trước.

// Chuẩn hóa transcript: bỏ khoảng trắng + dấu câu, chỉ giữ ký tự chữ Hán/số/chữ cái.
export function normalizeTranscript(text) {
  return String(text || '').replace(/[\s，。！？、；：「」『』（）()【】\[\]·…—,.!?;:'"“”‘’]/g, '');
}

// Chấm một lần nói theo transcript ASR: điểm 0–100.
// - Trùng khớp hoàn toàn chữ mục tiêu: 100 điểm.
// - Còn lại: hệ số Dice trên đa tập ký tự (đếm ký tự chung theo số lần xuất hiện)
//   nhân 100 — nói đúng càng nhiều chữ càng cao; nói thừa/thiếu đều bị trừ.
export function scoreTranscript(targetHanzi, transcript) {
  const target = normalizeTranscript(targetHanzi);
  const heard = normalizeTranscript(transcript);
  if (!target) return { score: 0, matched: 0, total: 0, grade: speakingGrade(0), exact: false };
  if (!heard) return { score: 0, matched: 0, total: target.length, grade: speakingGrade(0), exact: false };
  if (target === heard) {
    return { score: 100, matched: target.length, total: target.length, grade: speakingGrade(100), exact: true };
  }
  const count = {};
  for (const ch of target) count[ch] = (count[ch] || 0) + 1;
  let matched = 0;
  for (const ch of heard) {
    if (count[ch] > 0) {
      matched += 1;
      count[ch] -= 1;
    }
  }
  const dice = (2 * matched) / (target.length + heard.length);
  const score = Math.round(dice * 100);
  return { score, matched, total: target.length, grade: speakingGrade(score), exact: false };
}

// v1.28: ĐÃ GỠ tầng ASR native (gói expo-speech-recognition) khỏi APK —
// module bên thứ ba này được Expo autolink đăng ký ngay lúc khởi động
// (trước mọi màn hình) và bị nghi gây crash "tiếp tục dừng" trên máy thật
// ở bản 1.25.0/1.27.0; nạp lười phía JS (v1.26) không gỡ được đăng ký native.
// Logic chấm theo transcript (scoreTranscript) giữ lại để dùng lại khi có
// module ASR ổn định; hiện tại chấm nói dùng ghi âm (thời lượng + âm lượng).
export function asrAvailable() {
  return false;
}

export const ASR_NOTE_VI = 'Khi thiết bị hỗ trợ, app dùng nhận diện giọng nói (ASR) tiếng Trung để chấm theo chữ nghe được; không hỗ trợ thì chấm theo thời lượng và âm lượng ghi âm.';
export const ASR_NOTE_EN = 'When the device supports it, the app uses Chinese speech recognition (ASR) to score what it hears; otherwise it scores recording length and volume.';
