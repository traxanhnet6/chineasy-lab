// Học nhóm từ theo âm gần giống nhau — các cặp từ dễ nhầm khi nghe:
// zh/ch/sh với z/c/s, n với l, vần -n với -ng, bật hơi b/p · d/t · g/k,
// j/q/x, ü với u, và cùng âm khác thanh. Dữ liệu tự soạn từ từ vựng sẵn có.
// Logic thuần JS, kiểm thử offline được.

export const CONFUSABLE_GROUPS = [
  {
    id: 'zh-z',
    titleVi: 'Uốn lưỡi zh/ch/sh ↔ đầu lưỡi z/c/s',
    titleEn: 'Retroflex zh/ch/sh ↔ dental z/c/s',
    pairs: [
      { a: 'shi10', b: 'si', noteVi: '十 shí (mười) uốn lưỡi, 四 sì (bốn) đầu lưỡi.', noteEn: '十 shí (ten) curls the tongue, 四 sì (four) does not.' },
      { a: 'shi', b: 'si', noteVi: '是 shì (là) uốn lưỡi, 四 sì (bốn) đầu lưỡi.', noteEn: '是 shì (to be) curls the tongue, 四 sì (four) does not.' },
      { a: 'zhu', b: 'shu-book', noteVi: '猪 zhū (lợn) uốn lưỡi, 书 shū (sách) cũng uốn lưỡi nhưng thanh 1.', noteEn: '猪 zhū (pig) and 书 shū (book): both retroflex, different initials.' },
      { a: 'zhuo-zi', b: 'zuo-ye', noteVi: '桌子 zhuōzi (bàn) uốn lưỡi, 作业 zuòyè (bài tập) đầu lưỡi.', noteEn: '桌子 zhuōzi (table) curls the tongue, 作业 zuòyè (homework) does not.' },
    ],
  },
  {
    id: 'n-l',
    titleVi: 'Âm mũi n ↔ âm bên l',
    titleEn: 'Nasal n ↔ lateral l',
    pairs: [
      { a: 'niu', b: 'liu', noteVi: '牛 niú (bò) bắt đầu bằng n, 六 liù (sáu) bắt đầu bằng l.', noteEn: '牛 niú (cow) starts with n, 六 liù (six) starts with l.' },
      { a: 'nian', b: 'lan-se', noteVi: '年 nián (năm) âm n, 蓝色 lán sè (xanh dương) âm l.', noteEn: '年 nián (year) has n, 蓝色 lán sè (blue) has l.' },
      { a: 'niao', b: 'lao-hu', noteVi: '鸟 niǎo (chim) âm n, 老虎 lǎo hǔ (hổ) âm l.', noteEn: '鸟 niǎo (bird) has n, 老虎 lǎo hǔ (tiger) has l.' },
    ],
  },
  {
    id: 'n-ng',
    titleVi: 'Vần -n ↔ vần -ng',
    titleEn: 'Final -n ↔ final -ng',
    pairs: [
      { a: 'fen-se', b: 'feng', noteVi: '粉色 fěn sè (hồng) kết thúc -n, 风 fēng (gió) kết thúc -ng.', noteEn: '粉色 fěn sè (pink) ends in -n, 风 fēng (wind) ends in -ng.' },
      { a: 'shan', b: 'shang-ren', noteVi: '山 shān (núi) kết thúc -n, 商人 shāng rén (thương nhân) kết thúc -ng.', noteEn: '山 shān (mountain) ends in -n, 商人 shāng rén (merchant) ends in -ng.' },
      { a: 'nong-min', b: 'ming-tian', noteVi: '农民 nóng mín (nông dân) kết thúc -n, 明天 míng tiān (ngày mai) kết thúc -ng.', noteEn: '农民 nóng mín (farmer) ends in -n, 明天 míng tiān (tomorrow) ends in -ng.' },
    ],
  },
  {
    id: 'aspirated',
    titleVi: 'Bật hơi: b/p · d/t · g/k',
    titleEn: 'Aspiration: b/p · d/t · g/k',
    pairs: [
      { a: 'bao', b: 'pao', noteVi: '包 bāo (túi) không bật hơi, 跑 pǎo (chạy) bật hơi mạnh.', noteEn: '包 bāo (bag) is unaspirated, 跑 pǎo (to run) is strongly aspirated.' },
      { a: 'du', b: 'tu-zi', noteVi: '读 dú (đọc) không bật hơi, 兔子 tùzi (thỏ) bật hơi mạnh.', noteEn: '读 dú (to read) is unaspirated, 兔子 tùzi (rabbit) is aspirated.' },
      { a: 'ge-ge', b: 'ke', noteVi: '哥哥 gēge (anh trai) không bật hơi, 课 kè (bài học) bật hơi mạnh.', noteEn: '哥哥 gēge (brother) is unaspirated, 课 kè (lesson) is aspirated.' },
    ],
  },
  {
    id: 'jqx',
    titleVi: 'Âm mặt lưỡi j/q/x',
    titleEn: 'Palatal j/q/x',
    pairs: [
      { a: 'ji-dan', b: 'qi', noteVi: '鸡蛋 jīdàn (trứng) âm j không bật hơi, 七 qī (bảy) âm q bật hơi.', noteEn: '鸡蛋 jīdàn (egg) has unaspirated j, 七 qī (seven) has aspirated q.' },
      { a: 'jie-jie', b: 'xie-xie', noteVi: '姐姐 jiějie (chị) âm j, 谢谢 xièxie (cảm ơn) âm x.', noteEn: '姐姐 jiějie (sister) has j, 谢谢 xièxie (thanks) has x.' },
      { a: 'jiao', b: 'qiao', noteVi: '脚 jiǎo (chân) âm j không bật hơi, 桥 qiáo (cầu) âm q bật hơi.', noteEn: '脚 jiǎo (foot) has unaspirated j, 桥 qiáo (bridge) has aspirated q.' },
    ],
  },
  {
    id: 'u-umlaut',
    titleVi: 'Vần ü ↔ vần u',
    titleEn: 'Final ü ↔ final u',
    pairs: [
      { a: 'lv-se', b: 'lu', noteVi: '绿色 lǜ sè (xanh lá) tròn môi đọc ü, 路 lù (đường) đọc u.', noteEn: '绿色 lǜ sè (green) has rounded ü, 路 lù (road) has u.' },
      { a: 'lv-xing', b: 'lu', noteVi: '旅行 lǚxíng (du lịch) âm ü, 路 lù (đường) âm u.', noteEn: '旅行 lǚxíng (travel) has ü, 路 lù (road) has u.' },
    ],
  },
  {
    id: 'tones',
    titleVi: 'Cùng âm khác thanh điệu',
    titleEn: 'Same sound, different tones',
    pairs: [
      { a: 'ma-ma', b: 'ma', noteVi: '妈妈 māma (mẹ) thanh 1, 马 mǎ (ngựa) thanh 3.', noteEn: '妈妈 māma (mom) tone 1, 马 mǎ (horse) tone 3.' },
      { a: 'mai-buy', b: 'mai-sell', noteVi: '买 mǎi (mua) thanh 3, 卖 mài (bán) thanh 4.', noteEn: '买 mǎi (to buy) tone 3, 卖 mài (to sell) tone 4.' },
      { a: 'shu-book', b: 'shu', noteVi: '书 shū (sách) thanh 1, 树 shù (cây) thanh 4.', noteEn: '书 shū (book) tone 1, 树 shù (tree) tone 4.' },
    ],
  },
];

export function groupTitle(group, lang) {
  if (!group) return '';
  return lang === 'en' ? group.titleEn : group.titleVi;
}

export function pairNote(pair, lang) {
  if (!pair) return '';
  return lang === 'en' ? pair.noteEn : pair.noteVi;
}

// Chỉ giữ các cặp mà cả hai từ đều có trong từ vựng truyền vào.
export function validGroups(words) {
  const ids = new Set((words || []).map((w) => w.id));
  return CONFUSABLE_GROUPS
    .map((g) => Object.assign({}, g, {
      pairs: g.pairs.filter((p) => ids.has(p.a) && ids.has(p.b) && p.noteVi),
    }))
    .filter((g) => g.pairs.length > 0);
}

function shuffle(arr, rand) {
  const a = arr.slice();
  const r = rand || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

// Một câu đố âm gần giống: nghe một từ, chọn đúng giữa cặp dễ nhầm (2 lựa chọn).
export function makeConfusableQuestion(pair, words, rand) {
  const byId = {};
  (words || []).forEach((w) => { byId[w.id] = w; });
  const wa = byId[pair.a];
  const wb = byId[pair.b];
  if (!wa || !wb) return null;
  const answer = (rand || Math.random)() < 0.5 ? wa : wb;
  const options = shuffle([wa, wb], rand).map((w) => ({
    id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning,
  }));
  return {
    wordId: answer.id,
    hanzi: answer.hanzi,
    pinyin: answer.pinyin,
    options,
    answerId: answer.id,
    pairA: pair.a,
    pairB: pair.b,
  };
}

// Một lượt đố gồm count câu từ mọi nhóm hợp lệ, không trùng cặp.
export function makeConfusableQuiz(words, count, rand) {
  const pairs = [];
  validGroups(words).forEach((g) => g.pairs.forEach((p) => pairs.push(p)));
  const picked = shuffle(pairs, rand).slice(0, Math.min(count || 10, pairs.length));
  return picked.map((p) => makeConfusableQuestion(p, words, rand)).filter(Boolean);
}

// Chấm một lượt đố: answers là mảng id đã chọn theo thứ tự câu.
export function scoreConfusable(questions, answers) {
  let correct = 0;
  (questions || []).forEach((q, i) => {
    if (answers && answers[i] === q.answerId) correct += 1;
  });
  const total = (questions || []).length;
  return { correct, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0 };
}
