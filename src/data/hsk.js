// Bộ thẻ theo cấp HSK — logic thuần JS, kiểm thử offline được.
// Kiểu Laoshi: từ vựng gắn cấp HSK để học đúng lộ trình thi. Bảng cấp dưới đây
// tự đối chiếu theo danh sách từ HSK 2.0 thông dụng (sự kiện tham chiếu công khai),
// áp cho 230 từ của ứng dụng (v1.19: rà lại toàn bộ, mở cấp HSK 4–5 cho từ vượt HSK 3).
// Vài từ ngoài danh sách HSK 2.0 (tên riêng 越南, từ ghép 飞机票) hoặc thuộc HSK 6
// (瀑布, 订单, 牙医) được gom về cấp gần nhất trong ứng dụng (1–5).
// Từ chưa có trong bảng mặc định cấp 3.

import { makeQuestion, shuffleWords } from './quiz';

// Cấp HSK theo id từ (1 = cơ bản nhất). Đủ 230 từ:
// HSK 1: 79 · HSK 2: 31 · HSK 3: 66 · HSK 4: 35 · HSK 5: 19.
export const HSK_LEVELS = {
  // HSK 1
  'ni-hao': 1, 'xie-xie': 1, 'zai-jian': 1, 'qing': 1, 'dui-bu-qi': 1, 'mei-guan-xi': 1,
  'shi': 1, 'bu': 1, 'wo': 1, 'ni': 1,
  'yi': 1, 'er': 1, 'san': 1, 'si': 1, 'wu': 1, 'liu': 1, 'qi': 1, 'ba': 1, 'jiu': 1, 'shi10': 1,
  'ba-ba': 1, 'ma-ma': 1, 'ge-ge': 1, 'jie-jie': 1, 'di-di': 1, 'mei-mei': 1, 'peng-you': 1, 'jia': 1,
  'shui': 1, 'mi-fan': 1, 'cha': 1, 'ping-guo': 1, 'gou': 1, 'mao': 1,
  'shu-book': 1, 'dian-hua': 1, 'dian-nao': 1, 'zhuo-zi': 1, 'yi-zi': 1,
  'chi': 1, 'he': 1, 'kan': 1, 'ting': 1, 'shuo': 1, 'xie': 1, 'du': 1, 'zou': 1, 'shui-jiao': 1,
  'jin-tian': 1, 'ming-tian': 1, 'zuo-tian': 1, 'xian-zai': 1, 'nian': 1, 'yue': 1, 'xing-qi': 1, 'dian': 1,
  'lao-shi': 1, 'xue-sheng': 1, 'xue-xiao': 1, 'han-yu': 1, 'zhong-guo': 1, 'ke': 1,
  'che': 1, 'fei-ji': 1, 'piao': 1, 'yi-sheng': 1, 'yu-rain': 1,
  'qian': 1, 'mai-buy': 1, 'mai-sell': 1, 'shang-dian': 1, 'duo-shao': 1, 'jian': 1, 'gui': 1, 'pian-yi': 1,
  'gong-zuo': 1, 'mang': 1, 'yi-fu': 1, 'yi-yuan': 1,
  // HSK 2
  'yan-jing': 2, 'shen-ti': 2,
  'hong-se': 2, 'lan-se': 2, 'lv-se': 2, 'huang-se': 2, 'bai-se': 2, 'hei-se': 2,
  'niu-nai': 2, 'ji-dan': 2, 'yu': 2, 'rou': 2,
  'xue': 2, 'bi': 2, 'men': 2, 'pao': 2,
  'zao-shang': 2, 'wan-shang': 2, 'yue-nan': 2, 'wen-ti': 2,
  'zi-xing-che': 2, 'gong-gong-qi-che': 2, 'huo-che': 2, 'lu': 2,
  'fang-jian': 2, 'shou-biao': 2,
  'gong-si': 2, 'xiu-xi': 2, 'shang-ban': 2, 'sheng-bing': 2, 'shou-ji': 2,
  // HSK 3
  'ye-ye': 3, 'nai-nai': 3,
  'tou': 3, 'er-duo': 3, 'bi-zi': 3, 'zui': 3, 'shou': 3, 'jiao': 3, 'tou-fa': 3, 'xin': 3,
  'mian-bao': 3, 'xiang-jiao': 3,
  'niao': 3, 'ma': 3, 'niu': 3, 'zhu': 3, 'tu-zi': 3, 'xiong-mao': 3, 'hou-zi': 3,
  'tai-yang': 3, 'yue-liang': 3, 'feng': 3, 'yun': 3, 'shu': 3, 'hua': 3, 'shan': 3,
  'yu-san': 3, 'zuo-ye': 3, 'kao-shi': 3,
  'chuan': 3, 'qiao': 3, 'si-ji': 3, 'jing-cha': 3,
  'chu-fang': 3, 'chuang': 3, 'deng': 3, 'lou': 3, 'wei-sheng-jian': 3,
  'ku-zi': 3, 'qun-zi': 3, 'xie-shoe': 3, 'mao-zi': 3, 'yan-jing-glasses': 3, 'bao': 3,
  'shi-chang': 3, 'xin-yong-ka': 3,
  'lv-xing': 3, 'fei-ji-piao': 3, 'jiu-dian': 3, 'di-tu': 3, 'hu-zhao': 3, 'xing-li': 3, 'zhao-pian': 3, 'cheng-shi': 3,
  'lao-ban': 3, 'tong-shi': 3, 'hui-yi': 3, 'ban-gong-shi': 3,
  'ji-chang': 3, 'huo-che-zhan': 3, 'yin-hang': 3,
  'gan-mao': 3, 'fa-shao': 3, 'yao': 3, 'tou-teng': 3, 'jian-kang': 3,
  // HSK 4
  'fen-se': 4, 'zi-se': 4, 'hui-se': 4,
  'lao-hu': 4, 'xing-xing': 4, 'chuang-hu': 4, 'yao-shi': 4,
  'hu-shi': 4, 'gong-ren': 4, 'ge-shou': 4,
  'qiang': 4, 'yuan-zi': 4, 'wa-zi': 4, 'wai-tao': 4,
  'hai-bian': 4, 'can-guan': 4, 'gong-zi': 4,
  'dao-you': 4, 'men-piao': 4, 'xiang-ji': 4, 'bo-wu-guan': 4,
  'he-tong': 4, 'ke-hu': 4, 'jia-ge': 4, 'jing-li': 4, 'chan-pin': 4, 'guang-gao': 4, 'zhuan-qian': 4,
  'da-zhen': 4,
  'wang-luo': 4, 'mi-ma': 4, 'you-jian': 4, 'wang-zhan': 4, 'chong-dian': 4, 'xia-zai': 4,
  // HSK 5
  'cheng-se': 5,
  'nong-min': 5, 'chu-shi': 5, 'hua-jia': 5, 'shang-ren': 5, 'zuo-jia': 5,
  'ke-ting': 5, 'wo-shi': 5,
  'jing-dian': 5, 'ji-nian-pin': 5, 'sha-tan': 5, 'pu-bu': 5,
  'ding-dan': 5, 'tan-pan': 5, 'ti-jian': 5, 'ya-yi': 5,
  'ruan-jian': 5, 'cheng-xu': 5, 'shu-ju': 5,
};

export const HSK_LEVEL_LIST = [1, 2, 3, 4, 5];

export function hskOf(word) {
  if (!word) return 3;
  return HSK_LEVELS[word.id] || 3;
}

export function wordsByHsk(words, level) {
  return (words || []).filter((w) => hskOf(w) === level);
}

// Lọc theo cấp HSK cho màn Từ vựng: level = 'all'/0/null → trả toàn bộ.
export function filterByHsk(words, level) {
  if (!level || level === 'all') return (words || []).slice();
  return wordsByHsk(words, level);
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

// ---------- Lộ trình HSK 1→5 + bài kiểm tra từng cấp (v1.18, mở rộng 5 cấp ở v1.19) ----------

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

// Lộ trình HSK 1→5: tiến độ học + kết quả kiểm tra + trạng thái mở khóa từng cấp.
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
