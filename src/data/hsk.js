// Bộ thẻ theo cấp HSK — logic thuần JS, kiểm thử offline được.
// Kiểu Laoshi: từ vựng gắn cấp HSK để học đúng lộ trình thi. Bảng cấp dưới đây
// tự đối chiếu theo danh sách từ HSK 2.0 thông dụng (sự kiện tham chiếu công khai),
// áp cho 230 từ của ứng dụng. Từ chưa có trong bảng mặc định cấp 3.

import { makeQuestion, shuffleWords } from './quiz';

// Cấp HSK theo id từ (1 = cơ bản nhất).
export const HSK_LEVELS = {
  // HSK 1
  'ni-hao': 1, 'xie-xie': 1, 'zai-jian': 1, 'qing': 1, 'dui-bu-qi': 1, 'mei-guan-xi': 1,
  'shi': 1, 'bu': 1, 'wo': 1, 'ni': 1,
  'yi': 1, 'er': 1, 'san': 1, 'si': 1, 'wu': 1, 'liu': 1, 'qi': 1, 'ba': 1, 'jiu': 1, 'shi10': 1,
  'ba-ba': 1, 'ma-ma': 1, 'ge-ge': 1, 'jie-jie': 1, 'di-di': 1, 'mei-mei': 1, 'peng-you': 1, 'jia': 1,
  'shui': 1, 'mi-fan': 1, 'cha': 1, 'ping-guo': 1, 'gou': 1, 'mao': 1,
  'shu-book': 1, 'dian-hua': 1, 'dian-nao': 1, 'zhuo-zi': 1, 'yi-zi': 1, 'men': 1,
  'chi': 1, 'he': 1, 'kan': 1, 'ting': 1, 'shuo': 1, 'xie': 1, 'du': 1, 'zou': 1, 'shui-jiao': 1,
  'jin-tian': 1, 'ming-tian': 1, 'zuo-tian': 1, 'xian-zai': 1, 'nian': 1, 'yue': 1, 'xing-qi': 1, 'dian': 1,
  'lao-shi': 1, 'xue-sheng': 1, 'xue-xiao': 1, 'han-yu': 1, 'zhong-guo': 1, 'ke': 1,
  'che': 1, 'fei-ji': 1, 'piao': 1,
  'yi-sheng': 1,
  'tian-qi': 1, 'yu-rain': 1, 'xue': 1,
  'qian': 1, 'mai-buy': 1, 'mai-sell': 1, 'shang-dian': 1, 'duo-shao': 1, 'jian': 1, 'gui': 1, 'pian-yi': 1,
  'gong-zuo': 1, 'mang': 1,
  'yi-fu': 1,
  // HSK 2
  'ye-ye': 2, 'nai-nai': 2,
  'tou': 2, 'yan-jing': 2, 'er-duo': 2, 'bi-zi': 2, 'zui': 2, 'shou': 2, 'jiao': 2, 'tou-fa': 2, 'xin': 2, 'shen-ti': 2,
  'hong-se': 2, 'lan-se': 2, 'lv-se': 2, 'huang-se': 2, 'bai-se': 2, 'hei-se': 2, 'fen-se': 2, 'zi-se': 2, 'cheng-se': 2, 'hui-se': 2,
  'mian-bao': 2, 'niu-nai': 2, 'xiang-jiao': 2, 'ji-dan': 2, 'yu': 2, 'rou': 2,
  'niao': 2, 'ma': 2, 'niu': 2, 'zhu': 2, 'tu-zi': 2,
  'tai-yang': 2, 'yue-liang': 2, 'xing-xing': 2, 'feng': 2, 'yun': 2, 'shu': 2, 'hua': 2, 'shan': 2,
  'bi': 2, 'yu-san': 2,
  'pao': 2,
  'zao-shang': 2, 'wan-shang': 2,
  'yue-nan': 2, 'wen-ti': 2,
  'zi-xing-che': 2, 'gong-gong-qi-che': 2, 'huo-che': 2, 'lu': 2,
  'ku-zi': 2, 'qun-zi': 2, 'xie-shoe': 2, 'mao-zi': 2, 'wa-zi': 2, 'bao': 2,
  'shi-chang': 2,
  'lao-hu': 2, 'xiong-mao': 2, 'hou-zi': 2,
  // HSK 3
  'zuo-ye': 3, 'kao-shi': 3,
  'chuang-hu': 3, 'yao-shi': 3,
  'chuan': 3, 'qiao': 3, 'si-ji': 3,
  'hu-shi': 3, 'jing-cha': 3, 'nong-min': 3, 'gong-ren': 3, 'chu-shi': 3, 'hua-jia': 3, 'ge-shou': 3, 'shang-ren': 3, 'zuo-jia': 3,
  'fang-jian': 3, 'chu-fang': 3, 'ke-ting': 3, 'wo-shi': 3, 'chuang': 3, 'deng': 3, 'qiang': 3, 'lou': 3, 'yuan-zi': 3, 'wei-sheng-jian': 3,
  'yan-jing-glasses': 3, 'shou-biao': 3, 'wai-tao': 3,
  'xin-yong-ka': 3,
  'lv-xing': 3, 'fei-ji-piao': 3, 'jiu-dian': 3, 'di-tu': 3, 'hu-zhao': 3, 'xing-li': 3, 'zhao-pian': 3, 'hai-bian': 3, 'cheng-shi': 3, 'can-guan': 3,
  'gong-si': 3, 'lao-ban': 3, 'tong-shi': 3, 'hui-yi': 3, 'ban-gong-shi': 3, 'xiu-xi': 3, 'gong-zi': 3, 'shang-ban': 3,
  // Từ ngành nghề v1.18
  'ji-chang': 3, 'huo-che-zhan': 3, 'dao-you': 3, 'men-piao': 3, 'jing-dian': 3,
  'ji-nian-pin': 3, 'xiang-ji': 3, 'sha-tan': 3, 'pu-bu': 3, 'bo-wu-guan': 3,
  'he-tong': 3, 'ke-hu': 3, 'ding-dan': 3, 'jia-ge': 2, 'yin-hang': 3,
  'jing-li': 3, 'chan-pin': 3, 'guang-gao': 3, 'tan-pan': 3, 'zhuan-qian': 3,
  'yi-yuan': 2, 'gan-mao': 2, 'fa-shao': 3, 'yao': 3, 'da-zhen': 3,
  'ti-jian': 3, 'ya-yi': 3, 'sheng-bing': 2, 'tou-teng': 3, 'jian-kang': 2,
  'shou-ji': 2, 'wang-luo': 3, 'ruan-jian': 3, 'mi-ma': 3, 'you-jian': 3,
  'wang-zhan': 3, 'cheng-xu': 3, 'shu-ju': 3, 'chong-dian': 3, 'xia-zai': 3,
};

export const HSK_LEVEL_LIST = [1, 2, 3];

export function hskOf(word) {
  if (!word) return 3;
  return HSK_LEVELS[word.id] || 3;
}

export function wordsByHsk(words, level) {
  return (words || []).filter((w) => hskOf(w) === level);
}

// Tiến độ theo cấp HSK: [{level, total, learned, pct}]
export function hskProgress(words, learned) {
  const map = learned || {};
  return HSK_LEVEL_LIST.map((level) => {
    const inLevel = wordsByHsk(words, level);
    const done = inLevel.filter((w) => map[w.id]).length;
    return {
      level,
      total: inLevel.length,
      learned: done,
      pct: inLevel.length > 0 ? Math.round((done / inLevel.length) * 100) : 0,
    };
  });
}

// Ước lượng cấp HSK hiện tại: cấp cao nhất đã học ≥80% số từ của cấp đó (0 = chưa đạt cấp nào).
export function currentHskLevel(words, learned) {
  let current = 0;
  hskProgress(words, learned).forEach((p) => {
    if (p.total > 0 && p.pct >= 80) current = p.level;
  });
  return current;
}

// ---------- Lộ trình HSK 1→3 + bài kiểm tra từng cấp (mới v1.18) ----------

export const HSK_TEST_QUESTIONS = 10;
export const HSK_TEST_PASS = 80; // đạt ≥80% là qua cấp
export const HSK_UNLOCK_PCT = 80; // học ≥80% cấp trước (hoặc qua bài kiểm tra) thì mở cấp sau

// Đề kiểm tra một cấp HSK: count câu chọn nghĩa, từ lấy từ đúng cấp đó,
// đáp án nhiễu lấy từ toàn bộ từ vựng. Trả [] nếu cấp không đủ từ.
export function makeHskTest(words, level, count, rand) {
  const inLevel = wordsByHsk(words, level);
  if (inLevel.length < 4 || (words || []).length < 4) return [];
  const n = Math.min(count || HSK_TEST_QUESTIONS, inLevel.length);
  return shuffleWords(inLevel, rand).slice(0, n).map((w) => makeQuestion(w, words, rand));
}

// Chấm bài kiểm tra HSK: {correct, total, pct, passed, wrongIds}.
export function gradeHskTest(questions, answers) {
  let correct = 0;
  const wrongIds = [];
  (questions || []).forEach((q, i) => {
    if ((answers || [])[i] === q.answerId) correct += 1;
    else wrongIds.push(q.wordId);
  });
  const total = (questions || []).length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { correct, total, pct, passed: total > 0 && pct >= HSK_TEST_PASS, wrongIds };
}

// Ghi kết quả kiểm tra vào map {1: {best, passed, plays}} — giữ điểm cao nhất.
// Trả map MỚI, không sửa map cũ.
export function recordHskTest(hskTests, level, result) {
  const map = Object.assign({}, hskTests || {});
  const prev = map[level] || { best: 0, passed: false, plays: 0 };
  map[level] = {
    best: Math.max(prev.best || 0, (result && result.pct) || 0),
    passed: !!(prev.passed || (result && result.passed)),
    plays: (prev.plays || 0) + 1,
  };
  return map;
}

export function hskTestPassed(hskTests, level) {
  const rec = (hskTests || {})[level];
  return !!(rec && rec.passed);
}

// Lộ trình HSK 1→3: tiến độ học + kết quả kiểm tra + trạng thái mở khóa từng cấp.
// Cấp 1 luôn mở; cấp sau mở khi cấp trước học ≥80% hoặc đã qua bài kiểm tra cấp trước.
export function hskPathProgress(words, learned, hskTests) {
  const prog = hskProgress(words, learned);
  return prog.map((p, i) => {
    const rec = (hskTests || {})[p.level] || null;
    let unlocked = true;
    if (i > 0) {
      const prev = prog[i - 1];
      unlocked = prev.pct >= HSK_UNLOCK_PCT || hskTestPassed(hskTests, prev.level);
    }
    return Object.assign({}, p, {
      best: rec ? rec.best : null,
      plays: rec ? rec.plays : 0,
      passed: !!(rec && rec.passed),
      unlocked,
    });
  });
}
