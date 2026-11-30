// Bộ thẻ theo cấp HSK — logic thuần JS, kiểm thử offline được.
// Kiểu Laoshi: từ vựng gắn cấp HSK để học đúng lộ trình thi. Bảng cấp dưới đây
// tự đối chiếu theo danh sách từ HSK 2.0 thông dụng (sự kiện tham chiếu công khai),
// áp cho 693 từ của ứng dụng (v1.20: đủ HSK 1–3 theo danh sách HSK 2.0 chính thức
// 150+150+300, từ vượt HSK 3 gom về cấp 4–5 trong ứng dụng).
// Vài từ ngoài danh sách HSK 2.0 (tên riêng 越南, từ ghép 飞机票) hoặc thuộc HSK 6
// (瀑布, 订单, 牙医) được gom về cấp gần nhất trong ứng dụng (1–5).
// Từ chưa có trong bảng mặc định cấp 3.

import { makeQuestion, shuffleWords } from './quiz';

// Cấp HSK theo id từ (1 = cơ bản nhất). Đủ 693 từ:
// HSK 1: 150 · HSK 2: 150 · HSK 3: 300 · HSK 4: 74 · HSK 5: 19.
export const HSK_LEVELS = {
  // HSK 1 (150 từ)
  'xie-xie': 1, 'zai-jian': 1, 'qing': 1, 'dui-bu-qi': 1, 'mei-guan-xi': 1, 'shi': 1,
  'bu': 1, 'wo': 1, 'ni': 1, 'yi': 1, 'er': 1, 'san': 1,
  'si': 1, 'wu': 1, 'liu': 1, 'qi': 1, 'ba': 1, 'jiu': 1,
  'shi10': 1, 'ba-ba': 1, 'ma-ma': 1, 'peng-you': 1, 'jia': 1, 'shui': 1,
  'mi-fan': 1, 'ping-guo': 1, 'cha': 1, 'gou': 1, 'mao': 1, 'shu-book': 1,
  'dian-nao': 1, 'zhuo-zi': 1, 'yi-zi': 1, 'chi': 1, 'he': 1, 'kan': 1,
  'ting': 1, 'shuo': 1, 'xie': 1, 'du': 1, 'shui-jiao': 1, 'jin-tian': 1,
  'ming-tian': 1, 'zuo-tian': 1, 'xian-zai': 1, 'nian': 1, 'yue': 1, 'xing-qi': 1,
  'dian': 1, 'lao-shi': 1, 'xue-sheng': 1, 'xue-xiao': 1, 'han-yu': 1, 'zhong-guo': 1,
  'fei-ji': 1, 'yi-sheng': 1, 'yi-fu': 1, 'mai-buy': 1, 'qian': 1, 'shang-dian': 1,
  'duo-shao': 1, 'gong-zuo': 1, 'yi-yuan': 1, 'er-zi': 1, 'nu-er': 1, 'ren': 1,
  'ta': 1, 'ta-she': 1, 'tong-xue': 1, 'wo-men': 1, 'xian-sheng': 1, 'xiao-jie': 1,
  'da': 1, 'duo': 1, 'gao-xing': 1, 'hao': 1, 'leng': 1, 'piao-liang': 1,
  're': 1, 'shao': 1, 'xiao': 1, 'hui': 1, 'jiao-call': 1, 'kai': 1,
  'kan-jian': 1, 'lai': 1, 'qu': 1, 'ren-shi': 1, 'zhu-live': 1, 'zuo': 1,
  'zuo-sit': 1, 'ai': 1, 'da-dian-hua': 1, 'wei-hello': 1, 'xiang': 1, 'xi-huan': 1,
  'xue-xi': 1, 'ming-zi': 1, 'ben': 1, 'ge': 1, 'kuai': 1, 'ji': 1,
  'xie-some': 1, 'yi-dianr': 1, 'fen-zhong': 1, 'hao-num': 1, 'shang-wu': 1, 'shi-hou': 1,
  'sui': 1, 'xia-wu': 1, 'zhong-wu': 1, 'hou-mian': 1, 'li': 1, 'qian-mian': 1,
  'shang': 1, 'xia': 1, 'zai': 1, 'tian-qi': 1, 'xia-yu': 1, 'bei-zi': 1,
  'dian-shi': 1, 'dian-ying': 1, 'dong-xi': 1, 'zi': 1, 'cai': 1, 'shui-guo': 1,
  'fan-dian': 1, 'bei-jing': 1, 'chu-zu-che': 1, 'de-poss': 1, 'le': 1, 'ma-q': 1,
  'ne': 1, 'bu-ke-qi': 1, 'dou': 1, 'he-and': 1, 'hen': 1, 'hui-can': 1,
  'mei-you': 1, 'neng': 1, 'tai': 1, 'you': 1, 'na': 1, 'na-that': 1,
  'nar': 1, 'shei': 1, 'shen-me': 1, 'zen-me': 1, 'zen-me-yang': 1, 'zhe': 1,
  // HSK 2 (150 từ)
  'ge-ge': 2, 'jie-jie': 2, 'di-di': 2, 'mei-mei': 2, 'yan-jing': 2, 'shen-ti': 2,
  'niu-nai': 2, 'ji-dan': 2, 'yu': 2, 'xue': 2, 'men': 2, 'zou': 2,
  'zao-shang': 2, 'wan-shang': 2, 'ke': 2, 'wen-ti': 2, 'kao-shi': 2, 'gong-gong-qi-che': 2,
  'lu': 2, 'piao': 2, 'fang-jian': 2, 'shou-biao': 2, 'mai-sell': 2, 'gui': 2,
  'pian-yi': 2, 'jian': 2, 'gong-si': 2, 'mang': 2, 'xiu-xi': 2, 'shang-ban': 2,
  'ji-chang': 2, 'huo-che-zhan': 2, 'yao': 2, 'sheng-bing': 2, 'shou-ji': 2, 'da-jia': 2,
  'lei': 2, 'chang': 2, 'cuo': 2, 'gao': 2, 'hao-chi': 2, 'jin': 2,
  'kuai-fast': 2, 'kuai-le': 2, 'man': 2, 'xin-new': 2, 'yuan': 2, 'chu': 2,
  'deng-wait': 2, 'jin-in': 2, 'zhao': 2, 'chuan-wear': 2, 'gao-su': 2, 'jie-shao': 2,
  'jue-de': 2, 'song': 2, 'wan-play': 2, 'wen': 2, 'xi': 2, 'xiao-laugh': 2,
  'zhi-dao': 2, 'bang-zhu': 2, 'dong': 2, 'kai-shi': 2, 'xi-wang': 2, 'zhun-bei': 2,
  'chang-ge': 2, 'da-lan-qiu': 2, 'pao-bu': 2, 'tiao-wu': 2, 'ti-zu-qiu': 2, 'you-yong': 2,
  'yun-dong': 2, 'hai-zi': 2, 'nan': 2, 'nin': 2, 'nu': 2, 'qi-zi': 2,
  'xing': 2, 'zhang-fu': 2, 'fu-wu-yuan': 2, 'ta-it': 2, 'ci': 2, 'bai-hundred': 2,
  'di-yi': 2, 'liang': 2, 'ling': 2, 'qian-thousand': 2, 'ri': 2, 'shi-jian': 2,
  'xiao-shi': 2, 'qu-nian': 2, 'sheng-ri': 2, 'pang-bian': 2, 'wai': 2, 'you-bian': 2,
  'zuo-bian': 2, 'qing-sunny': 2, 'yin': 2, 'bao-zhi': 2, 'qian-bi': 2, 'ti': 2,
  'ka-fei': 2, 'mian-tiao': 2, 'xi-gua': 2, 'yang-rou': 2, 'bin-guan': 2, 'qi-chuang': 2,
  'jiao-shi': 2, 'lu-you': 2, 'mei': 2, 'shi-qing': 2, 'shuo-hua': 2, 'yi-qi': 2,
  'yi-si': 2, 'ba-sug': 2, 'de': 2, 'zhe-ing': 2, 'bi-than': 2, 'fei-chang': 2,
  'hai': 2, 'jiu-then': 2, 'ye': 2, 'yi-jing': 2, 'zai-again': 2, 'zhen': 2,
  'zheng-zai': 2, 'zui-most': 2, 'bie': 2, 'cong': 2, 'dan-shi': 2, 'dao': 2,
  'li-from': 2, 'sui-ran': 2, 'suo-yi': 2, 'wang': 2, 'yin-wei': 2, 'dui': 2,
  'wei-shen-me': 2, 'bai': 2, 'hei': 2, 'hong': 2, 'yan-se': 2, 'gei': 2,
  'ke-neng': 2, 'ke-yi': 2, 'rang': 2, 'wan': 2, 'yao-want': 2, 'yi-xia': 2,
  // HSK 3 (300 từ)
  'ye-ye': 3, 'nai-nai': 3, 'er-duo': 3, 'bi-zi': 3, 'zui': 3, 'jiao': 3,
  'tou-fa': 3, 'mian-bao': 3, 'xiang-jiao': 3, 'niao': 3, 'ma': 3, 'xiong-mao': 3,
  'tai-yang': 3, 'yue-liang': 3, 'shu': 3, 'hua': 3, 'zuo-ye': 3, 'zi-xing-che': 3,
  'chuan': 3, 'si-ji': 3, 'deng': 3, 'lou': 3, 'ku-zi': 3, 'qun-zi': 3,
  'mao-zi': 3, 'bao': 3, 'xin-yong-ka': 3, 'di-tu': 3, 'hu-zhao': 3, 'zhao-pian': 3,
  'cheng-shi': 3, 'tong-shi': 3, 'hui-yi': 3, 'ban-gong-shi': 3, 'yin-hang': 3, 'jing-li': 3,
  'gan-mao': 3, 'fa-shao': 3, 'jian-kang': 3, 'ai-short': 3, 'duan': 3, 'e': 3,
  'gan-jing': 3, 'ke-thirsty': 3, 'pang': 3, 'shou-thin': 3, 'shu-fu': 3, 'teng': 3,
  'tian': 3, 'an-jing': 3, 'cong-ming': 3, 'jian-dan': 3, 'jiu-old': 3, 'ke-ai': 3,
  'nan-hard': 3, 'nian-qing': 3, 'qi-guai': 3, 're-qing': 3, 'rong-yi': 3, 'hai-pa': 3,
  'huai': 3, 'man-yi': 3, 'nan-guo': 3, 'ren-zhen': 3, 'te-bie': 3, 'xin-xian': 3,
  'zhao-ji': 3, 'zhong-yao': 3, 'zhu-yao': 3, 'ban': 3, 'dai': 3, 'fang': 3,
  'guan': 3, 'na-take': 3, 'hua-paint': 3, 'huan-change': 3, 'jie-meet': 3, 'jie-borrow': 3,
  'ku': 3, 'pa-shan': 3, 'qi-ride': 3, 'qi-fei': 3, 'qi-lai': 3, 'zhan': 3,
  'bi-sai': 3, 'can-jia': 3, 'da-sao': 3, 'da-suan': 3, 'fu-xi': 3, 'jian-cha': 3,
  'jie-jue': 3, 'jue-ding': 3, 'lian-xi': 3, 'tong-yi': 3, 'fa-xian': 3, 'ji-de': 3,
  'liao-jie': 3, 'ming-bai': 3, 'ren-wei': 3, 'wang-ji': 3, 'xiang-xin': 3, 'xiao-xin': 3,
  'zhao-gu': 3, 'zhu-yi': 3, 'huan-ying': 3, 'hui-da': 3, 'jiang': 3, 'jian-mian': 3,
  'jiao-teach': 3, 'jing-guo': 3, 'liao-tian': 3, 'li-kai': 3, 'qing-jia': 3, 'yu-dao': 3,
  'duan-lian': 3, 'ti-yu': 3, 'you-xi': 3, 'a-yi': 3, 'shu-shu': 3, 'bie-ren': 3,
  'ge-zi': 3, 'guan-xi': 3, 'ke-ren': 3, 'lao': 3, 'lin-ju': 3, 'xiao-zhang': 3,
  'zi-ji': 3, 'ceng': 3, 'duan-seg': 3, 'ke-quarter': 3, 'liang-car': 3, 'shuang': 3,
  'tiao': 3, 'ban-half': 3, 'fen': 3, 'gong-jin': 3, 'jiao-corner': 3, 'kou': 3,
  'wei': 3, 'yuan-money': 3, 'zhang': 3, 'zhi-mw': 3, 'zhong': 3, 'wan-tenk': 3,
  'yi-gong': 3, 'yi-huir': 3, 'gang-cai': 3, 'guo-qu': 3, 'hou-lai': 3, 'ma-shang': 3,
  'tu-ran': 3, 'yi-qian': 3, 'zhou-mo': 3, 'zui-hou': 3, 'bei-fang': 3, 'di-fang': 3,
  'dong-east': 3, 'fu-jin': 3, 'gong-yuan': 3, 'guo-jia': 3, 'jie-dao': 3, 'nan-south': 3,
  'xi-west': 3, 'zhong-jian': 3, 'chun': 3, 'dong-winter': 3, 'gua-feng': 3, 'ji-jie': 3,
  'qiu': 3, 'xia-summer': 3, 'bi-ji-ben': 3, 'ci-dian': 3, 'hei-ban': 3, 'ju-zi': 3,
  'bing-xiang': 3, 'dian-ti': 3, 'kong-tiao': 3, 'kuai-zi': 3, 'li-wu': 3, 'pan-zi': 3,
  'ping-zi': 3, 'san-umbrella': 3, 'wan-bowl': 3, 'xing-li-xiang': 3, 'ban-fa': 3, 'cai-dan': 3,
  'dian-zi-you-jian': 3, 'shang-wang': 3, 'sheng-yin': 3, 'xin-wen': 3, 'yin-yue': 3, 'zhao-xiang-ji': 3,
  'dan-gao': 3, 'mi': 3, 'pi-jiu': 3, 'yin-liao': 3, 'bao-full': 3, 'chao-shi': 3,
  'chen-shan': 3, 'pi-xie': 3, 'shua-ya': 3, 'xi-shou-jian': 3, 'xi-zao': 3, 'ban-class': 3,
  'di-tie': 3, 'huang-he': 3, 'nian-ji': 3, 'shi-jie': 3, 'tu-shu-guan': 3, 'ai-hao': 3,
  'cheng-ji': 3, 'gan-xing-qu': 3, 'liu-xue': 3, 'nu-li': 3, 'shui-ping': 3, 'shu-xue': 3,
  'ti-gao': 3, 'xi-guan': 3, 'zhong-wen': 3, 'bang-mang': 3, 'gu-shi': 3, 'jie-hun': 3,
  'jie-mu': 3, 'jie-ri': 3, 'ba-obj': 3, 'bei': 3, 'de-di': 3, 'a': 3,
  'guo': 3, 'bi-jiao': 3, 'cai-just': 3, 'duo-me': 3, 'geng': 3, 'ji-extreme': 3,
  'ji-hu': 3, 'jing-chang': 3, 'you-again': 3, 'yue-more': 3, 'zong-shi': 3, 'gen': 3,
  'gen-ju': 3, 'guan-yu': 3, 'hai-shi': 3, 'wei-for': 3, 'wei-le': 3, 'xian': 3,
  'xiang-like': 3, 'xiang-to': 3, 'yong': 3, 'bu-dan': 3, 'chu-le': 3, 'dang-ran': 3,
  'er-qie': 3, 'huo-zhe': 3, 'qi-shi': 3, 'ru-guo': 3, 'yi-ding': 3, 'ying-gai': 3,
  'zhi-you': 3, 'qi-ta': 3, 'xuan-ze': 3, 'xu-yao': 3, 'yao-qiu': 3, 'yi-ban': 3,
  'yi-bian': 3, 'yi-yang': 3, 'yi-zhi': 3, 'yuan-yi': 3, 'zhong-yu': 3, 'bian-hua': 3,
  'dan-xin': 3, 'fang-xin': 3, 'guan-xin': 3, 'huan-jing': 3, 'li-shi': 3, 'sheng-qi': 3,
  'wen-hua': 3, 'ying-xiang': 3, 'you-ming': 3, 'cao': 3, 'dong-wu': 3, 'lan': 3,
  'lian': 3, 'lu-green': 3, 'tui': 3, 'fang-bian': 3, 'jie-shu': 3, 'qing-chu': 3,
  'shi-try': 3, 'wan-cheng': 3, 'bi-xu': 3, 'cha-diff': 3, 'chi-dao': 3, 'fa-send': 3,
  'huan': 3, 'ji-hui': 3, 'jiu-long': 3, 'ran-hou': 3, 'zhang-grow': 3, 'zui-jin': 3,
  // HSK 4 (74 từ)
  'ni-hao': 4, 'tou': 4, 'shou': 4, 'xin': 4, 'hong-se': 4, 'lan-se': 4,
  'lv-se': 4, 'huang-se': 4, 'bai-se': 4, 'hei-se': 4, 'fen-se': 4, 'zi-se': 4,
  'hui-se': 4, 'rou': 4, 'niu': 4, 'zhu': 4, 'tu-zi': 4, 'lao-hu': 4,
  'hou-zi': 4, 'xing-xing': 4, 'yu-rain': 4, 'feng': 4, 'yun': 4, 'shan': 4,
  'bi': 4, 'dian-hua': 4, 'chuang-hu': 4, 'yao-shi': 4, 'yu-san': 4, 'pao': 4,
  'yue-nan': 4, 'che': 4, 'huo-che': 4, 'qiao': 4, 'hu-shi': 4, 'jing-cha': 4,
  'gong-ren': 4, 'ge-shou': 4, 'chu-fang': 4, 'chuang': 4, 'qiang': 4, 'yuan-zi': 4,
  'wei-sheng-jian': 4, 'xie-shoe': 4, 'wa-zi': 4, 'yan-jing-glasses': 4, 'wai-tao': 4, 'shi-chang': 4,
  'lv-xing': 4, 'fei-ji-piao': 4, 'jiu-dian': 4, 'xing-li': 4, 'hai-bian': 4, 'can-guan': 4,
  'lao-ban': 4, 'gong-zi': 4, 'dao-you': 4, 'men-piao': 4, 'xiang-ji': 4, 'bo-wu-guan': 4,
  'he-tong': 4, 'ke-hu': 4, 'jia-ge': 4, 'chan-pin': 4, 'guang-gao': 4, 'zhuan-qian': 4,
  'da-zhen': 4, 'tou-teng': 4, 'wang-luo': 4, 'mi-ma': 4, 'you-jian': 4, 'wang-zhan': 4,
  'chong-dian': 4, 'xia-zai': 4,
  // HSK 5 (19 từ)
  'cheng-se': 5, 'nong-min': 5, 'chu-shi': 5, 'hua-jia': 5, 'shang-ren': 5, 'zuo-jia': 5,
  'ke-ting': 5, 'wo-shi': 5, 'jing-dian': 5, 'ji-nian-pin': 5, 'sha-tan': 5, 'pu-bu': 5,
  'ding-dan': 5, 'tan-pan': 5, 'ti-jian': 5, 'ya-yi': 5, 'ruan-jian': 5, 'cheng-xu': 5,
  'shu-ju': 5,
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
