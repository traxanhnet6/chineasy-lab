// Đọc chữ Hán bằng giọng máy (expo-speech).
// v1.29: nạp lười trong từng hàm — không import tĩnh ở đường khởi động,
// thiết bị thiếu module/giọng zh-CN thì bỏ qua lặng lẽ.
function loadSpeech() {
  try {
    // eslint-disable-next-line global-require
    return require('expo-speech');
  } catch (e) {
    return null;
  }
}

export function speakHanzi(hanzi) {
  try {
    const Speech = loadSpeech();
    if (!Speech) return;
    Speech.stop();
    Speech.speak(hanzi, { language: 'zh-CN', rate: 0.85 });
  } catch (e) {
    // thiết bị không có giọng zh-CN thì bỏ qua
  }
}

// Nghe chậm để nghe rõ từng âm (tốc độ 0.5).
export function speakSlow(hanzi) {
  try {
    const Speech = loadSpeech();
    if (!Speech) return;
    Speech.stop();
    Speech.speak(hanzi, { language: 'zh-CN', rate: 0.5 });
  } catch (e) {
    // thiết bị không có giọng zh-CN thì bỏ qua
  }
}

// Phát âm chậm từng âm tiết: đọc từng chữ Hán một (tốc độ 0.45), cách nhau một nhịp ngắn.
// hanzi là chữ Hán của từ (mỗi chữ thường là một âm tiết).
export function speakSyllables(hanzi) {
  try {
    const Speech = loadSpeech();
    if (!Speech) return;
    Speech.stop();
    const chars = Array.from(String(hanzi || ''));
    chars.forEach((ch, i) => {
      setTimeout(() => {
        try {
          Speech.speak(ch, { language: 'zh-CN', rate: 0.45 });
        } catch (e) {}
      }, i * 900);
    });
  } catch (e) {}
}
