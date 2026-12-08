// Đọc chữ Hán — ưu tiên file thu sẵn bằng Edge TTS (giọng Xiaoxiao), phát lại offline;
// chưa có file thì rơi về giọng hệ thống (expo-speech) như trước. Nội dung người học
// tự gõ luôn dùng giọng hệ thống (không thu sẵn được).
// v1.29: nạp lười trong từng hàm — không import tĩnh ở đường khởi động,
// thiết bị thiếu module/giọng zh-CN thì bỏ qua lặng lẽ.
import { playCachedAudio, playCachedAudioWithDone, stopCachedAudio } from './data/audio-cache';

function loadSpeech() {
  try {
    // eslint-disable-next-line global-require
    return require('expo-speech');
  } catch (e) {
    return null;
  }
}

function stopSystemSpeech() {
  try {
    const Speech = loadSpeech();
    if (Speech) Speech.stop();
  } catch (e) {}
}

// Dừng mọi giọng đang phát (file thu sẵn + giọng hệ thống) — dùng khi bấm
// Dừng/Chuyển câu trong màn Đàm thoại bằng video.
export async function stopSpeaking() {
  try { stopSystemSpeech(); } catch (e) {}
  try { await stopCachedAudio(); } catch (e) {}
}

// Đọc một câu rồi báo xong qua onDone(true) khi đọc hết — để màn Đàm thoại
// bằng video chuyển câu đúng nhịp. Ưu tiên file thu sẵn (phát ở tốc độ 1,
// nghe chậm thì 0.5); chưa có file thì giọng hệ thống (0.85 / 0.5).
// onDone(false) khi không đọc được. Trả về true khi đã bắt đầu đọc.
export async function speakHanziWithDone(hanzi, onDone, slow) {
  const done = (ok) => { if (onDone) onDone(ok); };
  try {
    stopSystemSpeech();
    if (await playCachedAudioWithDone(hanzi, undefined, slow ? 0.5 : 1, done)) return true;
  } catch (e) {}
  try {
    const Speech = loadSpeech();
    if (!Speech) { done(false); return false; }
    await stopCachedAudio();
    Speech.stop();
    Speech.speak(hanzi, {
      language: 'zh-CN',
      rate: slow ? 0.5 : 0.85,
      onDone: () => done(true),
      onError: () => done(false),
    });
    return true;
  } catch (e) {
    done(false);
    return false;
  }
}

export async function speakHanzi(hanzi) {
  try {
    stopSystemSpeech();
    if (await playCachedAudio(hanzi)) return;
  } catch (e) {}
  try {
    const Speech = loadSpeech();
    if (!Speech) return;
    await stopCachedAudio();
    Speech.stop();
    Speech.speak(hanzi, { language: 'zh-CN', rate: 0.85 });
  } catch (e) {
    // thiết bị không có giọng zh-CN thì bỏ qua
  }
}

// Nghe chậm để nghe rõ từng âm (tốc độ 0.5).
export async function speakSlow(hanzi) {
  try {
    stopSystemSpeech();
    if (await playCachedAudio(hanzi, undefined, 0.5)) return;
  } catch (e) {}
  try {
    const Speech = loadSpeech();
    if (!Speech) return;
    await stopCachedAudio();
    Speech.stop();
    Speech.speak(hanzi, { language: 'zh-CN', rate: 0.5 });
  } catch (e) {
    // thiết bị không có giọng zh-CN thì bỏ qua
  }
}

// Phát âm chậm từng âm tiết: đọc từng chữ Hán một, cách nhau một nhịp ngắn.
// hanzi là chữ Hán của từ (mỗi chữ thường là một âm tiết).
// File thu sẵn (nếu có) phát ở tốc độ 0.6, cách nhau 1400ms để nghe hết chữ;
// không có file thì dùng giọng hệ thống như trước, cách nhau 900ms.
export async function speakSyllables(hanzi) {
  const Speech = loadSpeech();
  try {
    stopSystemSpeech();
    await stopCachedAudio();
  } catch (e) {}
  const chars = Array.from(String(hanzi || ''));
  for (const ch of chars) {
    let played = false;
    try {
      played = await playCachedAudio(ch, undefined, 0.6);
    } catch (e) {}
    if (!played && Speech) {
      try {
        Speech.speak(ch, { language: 'zh-CN', rate: 0.45 });
      } catch (e) {}
      await new Promise((r) => setTimeout(r, 900));
    } else {
      await new Promise((r) => setTimeout(r, 1400));
    }
  }
}
