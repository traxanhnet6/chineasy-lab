import * as Speech from 'expo-speech';

export function speakHanzi(hanzi) {
  try {
    Speech.stop();
    Speech.speak(hanzi, { language: 'zh-CN', rate: 0.85 });
  } catch (e) {
    // thiết bị không có giọng zh-CN thì bỏ qua
  }
}

// Nghe chậm để nghe rõ từng âm (tốc độ 0.5).
export function speakSlow(hanzi) {
  try {
    Speech.stop();
    Speech.speak(hanzi, { language: 'zh-CN', rate: 0.5 });
  } catch (e) {
    // thiết bị không có giọng zh-CN thì bỏ qua
  }
}
