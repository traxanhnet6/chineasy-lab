// Tầng nhận diện giọng nói ASR — ĐÃ GỠ module native ở v1.28 (2026-12-01).
//
// Cơ chế crash (điều tra lần 2, sau khi v1.26 nạp lười phía JS vẫn crash):
// gói bên thứ ba expo-speech-recognition 0.3.2 được Expo autolink vào APK.
// Lúc app khởi động, Expo ModuleRegistry nạp + khởi tạo MỌI module native
// trong ExpoModulesPackageList và gọi definition() của từng module — việc
// này xảy ra ở tầng native, TRƯỚC khi JS chạy và trước màn hình đầu tiên.
// Nạp lười bằng require() trong hàm (v1.26) chỉ trì hoãn phía JS, KHÔNG gỡ
// được module khỏi APK và KHÔNG ngăn được đăng ký native lúc khởi động.
// Module này còn tham chiếu các lớp Android 13/14 (ModelDownloadListener,
// RecognitionSupport/RecognitionSupportCallback) ngay trong định nghĩa
// module — nghi phạm NoClassDefFoundError/VerifyError trên máy Android cũ
// hơn khi registry nạp lớp module.
//
// Cách sửa triệt để v1.28: gỡ hẳn expo-speech-recognition khỏi
// package.json + config plugin trong app.json, nên APK mới không còn
// module này ở tầng native. Tệp này giữ nguyên API cũ nhưng luôn báo
// "không hỗ trợ" để SpeakScreen tự quay về chấm ghi âm theo thời lượng +
// âm lượng (src/data/speaking.js). Logic chấm theo transcript vẫn còn
// trong speaking.js để nối lại khi có module ASR ổn định, đã kiểm máy thật.

export function asrSupported() {
  return false;
}

export async function requestAsrPermissions() {
  return false;
}

export function recognizeOnce() {
  const err = new Error('ASR unavailable');
  err.code = 'unavailable';
  return Promise.reject(err);
}

export function stopAsr() {}
