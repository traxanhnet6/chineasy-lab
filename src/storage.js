import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_LEARNED = 'chineasylab.learned.v1';
const KEY_QUIZ = 'chineasylab.quiz.v1';
const KEY_PREMIUM = 'chineasylab.premiumDemo.v1';
const KEY_LANG = 'chineasylab.lang.v1';

export async function loadLearned() {
  try {
    const raw = await AsyncStorage.getItem(KEY_LEARNED);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

export async function saveLearned(map) {
  try {
    await AsyncStorage.setItem(KEY_LEARNED, JSON.stringify(map));
  } catch (e) {
    // bỏ qua lỗi lưu — app vẫn chạy
  }
}

export async function loadQuizStats() {
  try {
    const raw = await AsyncStorage.getItem(KEY_QUIZ);
    return raw ? JSON.parse(raw) : { plays: 0, correct: 0, total: 0, best: 0 };
  } catch (e) {
    return { plays: 0, correct: 0, total: 0, best: 0 };
  }
}

export async function recordQuiz(correct, total) {
  const s = await loadQuizStats();
  s.plays += 1;
  s.correct += correct;
  s.total += total;
  if (total > 0) s.best = Math.max(s.best, Math.round((correct / total) * 100));
  try {
    await AsyncStorage.setItem(KEY_QUIZ, JSON.stringify(s));
  } catch (e) {}
  return s;
}

export async function loadPremiumDemo() {
  try {
    return (await AsyncStorage.getItem(KEY_PREMIUM)) === '1';
  } catch (e) {
    return false;
  }
}

export async function savePremiumDemo(on) {
  try {
    await AsyncStorage.setItem(KEY_PREMIUM, on ? '1' : '0');
  } catch (e) {}
}

export async function loadLang() {
  try {
    return (await AsyncStorage.getItem(KEY_LANG)) || '';
  } catch (e) {
    return '';
  }
}

export async function saveLang(lang) {
  try {
    await AsyncStorage.setItem(KEY_LANG, lang);
  } catch (e) {}
}

// Xóa toàn bộ tiến độ học + thống kê trắc nghiệm (giữ lựa chọn ngôn ngữ).
export async function resetProgress() {
  try {
    await AsyncStorage.multiRemove([KEY_LEARNED, KEY_QUIZ]);
  } catch (e) {}
  return { learned: {}, quizStats: { plays: 0, correct: 0, total: 0, best: 0 } };
}
