// Tầng nhận diện giọng nói ASR của thiết bị (gói expo-speech-recognition 0.3.2,
// bản cho Expo SDK 51): Android SpeechRecognizer / iOS SFSpeechRecognizer.
// Nạp module native theo kiểu phòng thủ: trong Expo Go hoặc bản dựng thiếu
// module native, require sẽ lỗi — app tự quay về chấm ghi âm theo thời lượng
// + âm lượng (src/data/speaking.js) thay vì sập.
// ASR cần bản dựng EAS/dev build và dịch vụ nhận diện zh-CN trên thiết bị.

let NativeModule = null;
let Emitter = null;
try {
  // eslint-disable-next-line global-require
  const pkg = require('expo-speech-recognition');
  NativeModule = pkg.ExpoSpeechRecognitionModule || null;
  Emitter = pkg.ExpoSpeechRecognitionModuleEmitter || null;
} catch (e) {
  NativeModule = null;
  Emitter = null;
}

// Thiết bị có dùng được ASR không (có module native + dịch vụ nhận diện sẵn sàng)?
export function asrSupported() {
  try {
    return !!(
      NativeModule &&
      typeof NativeModule.isRecognitionAvailable === 'function' &&
      NativeModule.isRecognitionAvailable()
    );
  } catch (e) {
    return false;
  }
}

// Xin quyền micro + nhận diện giọng nói. Trả true nếu được cấp.
export async function requestAsrPermissions() {
  try {
    if (!NativeModule || typeof NativeModule.requestPermissionsAsync !== 'function') return false;
    const res = await NativeModule.requestPermissionsAsync();
    return !!(res && res.granted);
  } catch (e) {
    return false;
  }
}

// Nghe một lượt nói và trả transcript tốt nhất.
// Trả { transcript, confidence } khi nghe được; ném lỗi có .code khi thất bại
// (vd 'not-allowed', 'no-speech', 'language-not-supported', 'timeout', 'unavailable').
export function recognizeOnce(options) {
  const opts = options || {};
  const lang = opts.lang || 'zh-CN';
  const timeoutMs = opts.timeoutMs || 10000;
  return new Promise((resolve, reject) => {
    if (!NativeModule || !Emitter || typeof NativeModule.start !== 'function') {
      const err = new Error('ASR unavailable');
      err.code = 'unavailable';
      reject(err);
      return;
    }
    let settled = false;
    const subs = [];
    const cleanup = () => {
      subs.forEach((s) => {
        try {
          if (s && typeof s.remove === 'function') s.remove();
        } catch (e) {}
      });
      clearTimeout(timer);
    };
    const finish = (fn, val) => {
      if (settled) return;
      settled = true;
      cleanup();
      fn(val);
    };
    const timer = setTimeout(() => {
      try {
        if (typeof NativeModule.abort === 'function') NativeModule.abort();
      } catch (e) {}
      const err = new Error('ASR timeout');
      err.code = 'timeout';
      finish(reject, err);
    }, timeoutMs);

    subs.push(
      Emitter.addListener('result', (ev) => {
        try {
          const results = (ev && ev.results) || [];
          const best = results[0];
          if (best && best.transcript) {
            if (ev.isFinal) {
              finish(resolve, {
                transcript: String(best.transcript),
                confidence: typeof best.confidence === 'number' ? best.confidence : -1,
              });
            }
          } else if (ev && ev.isFinal) {
            const err = new Error('No speech recognized');
            err.code = 'no-speech';
            finish(reject, err);
          }
        } catch (e) {}
      })
    );
    subs.push(
      Emitter.addListener('error', (ev) => {
        const err = new Error((ev && ev.message) || 'ASR error');
        err.code = (ev && ev.error) || 'unknown';
        finish(reject, err);
      })
    );
    subs.push(
      Emitter.addListener('nomatch', () => {
        const err = new Error('No match');
        err.code = 'no-speech';
        finish(reject, err);
      })
    );

    try {
      NativeModule.start({
        lang,
        interimResults: false,
        maxAlternatives: 3,
        continuous: false,
      });
    } catch (e) {
      const err = new Error('ASR start failed');
      err.code = 'unavailable';
      finish(reject, err);
    }
  });
}

// Dừng nghe ngay (khi người học bấm dừng / rời màn hình).
export function stopAsr() {
  try {
    if (NativeModule && typeof NativeModule.abort === 'function') NativeModule.abort();
  } catch (e) {}
}
