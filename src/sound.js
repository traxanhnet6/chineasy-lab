// Âm thanh phản hồi — tệp WAV tự tổng hợp (assets/sounds/), phát qua expo-av.
// Bật/tắt do App.js điều khiển qua setSoundEnabled (lưu bền trong storage).
// v1.29: expo-av nạp lười trong ensureLoaded (không import tĩnh ở đường khởi động).
// v1.32: thêm tiếng lên cấp / combo / hoàn thành nhiệm vụ ngày.
let enabled = true;
const sounds = { correct: null, wrong: null, levelup: null, combo: null, quest: null };
let loading = null;

const FILES = {
  correct: require('../assets/sounds/correct.wav'),
  wrong: require('../assets/sounds/wrong.wav'),
  levelup: require('../assets/sounds/levelup.wav'),
  combo: require('../assets/sounds/combo.wav'),
  quest: require('../assets/sounds/quest.wav'),
};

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
  if (sounds.correct && sounds.wrong && sounds.levelup && sounds.combo && sounds.quest) return true;
  if (!loading) {
    loading = (async () => {
      try {
        const Audio = loadAudio();
        if (!Audio) return false;
        for (const key of Object.keys(FILES)) {
          if (!sounds[key]) {
            const c = await Audio.Sound.createAsync(FILES[key]);
            sounds[key] = c.sound;
          }
        }
        return true;
      } catch (e) {
        return false;
      }
    })();
  }
  return loading;
}

async function play(key) {
  if (!enabled) return;
  try {
    if (await ensureLoaded()) await sounds[key].replayAsync();
  } catch (e) {}
}

export function playCorrect() { return play('correct'); }
export function playWrong() { return play('wrong'); }
export function playLevelUp() { return play('levelup'); }
export function playCombo() { return play('combo'); }
export function playQuest() { return play('quest'); }
