// Đọc chữ Hán — ưu tiên file thu sẵn bằng Edge TTS (giọng Xiaoxiao), phát lại offline;
// chưa có file thì rơi về giọng hệ thống (expo-speech) như trước. Nội dung người học
// tự gõ luôn dùng giọng hệ thống (không thu sẵn được).
// v1.29: nạp lười trong từng hàm — không import tĩnh ở đường khởi động,
// thiết bị thiếu module/giọng zh-CN thì bỏ qua lặng lẽ.
import { playCachedAudio, stopCachedAudio } from './data/audio-cache';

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
