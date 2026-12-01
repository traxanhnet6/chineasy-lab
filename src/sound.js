// Âm thanh phản hồi đúng/sai — tệp WAV tự tổng hợp (assets/sounds/), phát qua expo-av.
// Bật/tắt do App.js điều khiển qua setSoundEnabled (lưu bền trong storage).
// v1.29: expo-av nạp lười trong ensureLoaded (không import tĩnh ở đường khởi động).
let enabled = true;
let correctSound = null;
let wrongSound = null;
let loading = null;

function loadAudio() {
  try {
    // eslint-disable-next-line global-require
    return require('expo-av').Audio;
  } catch (e) {
    return null;
  }
}

export function setSoundEnabled(on) {
  enabled = !!on;
}

export function isSoundEnabled() {
  return enabled;
}

async function ensureLoaded() {
  if (correctSound && wrongSound) return true;
  if (!loading) {
    loading = (async () => {
      try {
        const Audio = loadAudio();
        if (!Audio) return false;
        const c = await Audio.Sound.createAsync(require('../assets/sounds/correct.wav'));
        const w = await Audio.Sound.createAsync(require('../assets/sounds/wrong.wav'));
        correctSound = c.sound;
        wrongSound = w.sound;
        return true;
      } catch (e) {
        return false;
      }
    })();
  }
  return loading;
}

export async function playCorrect() {
  if (!enabled) return;
  try {
    if (await ensureLoaded()) await correctSound.replayAsync();
  } catch (e) {}
}

export async function playWrong() {
  if (!enabled) return;
  try {
    if (await ensureLoaded()) await wrongSound.replayAsync();
  } catch (e) {}
}
