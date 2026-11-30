// Lộ trình học theo cấp độ: 12 cấp, mỗi cấp gồm 1–2 nhóm chủ đề (10–20 từ).
// Cấp sau mở khóa khi cấp trước đã học đủ ngưỡng (mặc định 80% số từ của cấp trước).
// Logic thuần JS, kiểm thử offline được bằng node. Tên cấp đủ 5 thứ tiếng.

export const UNLOCK_RATIO = 0.8;

export const LEVELS = [
  { id: 'level-1', topics: ['chao-hoi', 'so-dem'] },
  { id: 'level-2', topics: ['gia-dinh', 'co-the'] },
  { id: 'level-3', topics: ['mau-sac', 'do-an'] },
  { id: 'level-4', topics: ['dong-vat', 'thien-nhien'] },
  { id: 'level-5', topics: ['do-vat', 'hanh-dong'] },
  { id: 'level-6', topics: ['thoi-gian', 'truong-hoc'] },
  { id: 'level-7', topics: ['giao-thong', 'nghe-nghiep'] },
  { id: 'level-8', topics: ['nha-o', 'quan-ao'] },
  { id: 'level-9', topics: ['mua-sam', 'du-lich'] },
  { id: 'level-10', topics: ['cong-viec'] },
  { id: 'level-11', topics: ['tham-quan', 'kinh-doanh'] },
  { id: 'level-12', topics: ['y-te', 'cong-nghe'] },
];

export const LEVEL_NAMES = {
  vi: {
    'level-1': 'Cấp 1 · Làm quen', 'level-2': 'Cấp 2 · Gia đình & cơ thể',
    'level-3': 'Cấp 3 · Màu sắc & ăn uống', 'level-4': 'Cấp 4 · Động vật & thiên nhiên',
    'level-5': 'Cấp 5 · Đồ vật & hành động', 'level-6': 'Cấp 6 · Thời gian & trường học',
    'level-7': 'Cấp 7 · Giao thông & nghề nghiệp',
    'level-8': 'Cấp 8 · Nhà ở & quần áo',
    'level-9': 'Cấp 9 · Mua sắm & du lịch',
    'level-10': 'Cấp 10 · Công việc',
    'level-11': 'Cấp 11 · Tham quan & kinh doanh',
    'level-12': 'Cấp 12 · Y tế & công nghệ',
  },
  en: {
    'level-1': 'Level 1 · First Steps', 'level-2': 'Level 2 · Family & Body',
    'level-3': 'Level 3 · Colors & Food', 'level-4': 'Level 4 · Animals & Nature',
    'level-5': 'Level 5 · Objects & Actions', 'level-6': 'Level 6 · Time & School',
    'level-7': 'Level 7 · Transport & Jobs',
    'level-8': 'Level 8 · Home & Clothes',
    'level-9': 'Level 9 · Shopping & Travel',
    'level-10': 'Level 10 · Work',
    'level-11': 'Level 11 · Sightseeing & Business',
    'level-12': 'Level 12 · Health & Technology',
  },
  zh: {
    'level-1': '第1级 · 入门', 'level-2': '第2级 · 家庭与身体',
    'level-3': '第3级 · 颜色与饮食', 'level-4': '第4级 · 动物与自然',
    'level-5': '第5级 · 物品与动作', 'level-6': '第6级 · 时间与学校',
    'level-7': '第7级 · 交通与职业',
    'level-8': '第8级 · 房屋与衣服',
    'level-9': '第9级 · 购物与旅行',
    'level-10': '第10级 · 工作',
    'level-11': '第11级 · 观光与商务',
    'level-12': '第12级 · 医疗与科技',
  },
  ko: {
    'level-1': '1단계 · 첫걸음', 'level-2': '2단계 · 가족과 몸',
    'level-3': '3단계 · 색깔과 음식', 'level-4': '4단계 · 동물과 자연',
    'level-5': '5단계 · 물건과 동작', 'level-6': '6단계 · 시간과 학교',
    'level-7': '7단계 · 교통과 직업',
    'level-8': '8단계 · 집과 옷',
    'level-9': '9단계 · 쇼핑과 여행',
    'level-10': '10단계 · 일',
    'level-11': '11단계 · 관광과 비즈니스',
    'level-12': '12단계 · 의료와 기술',
  },
  ja: {
    'level-1': 'レベル1 · はじめの一歩', 'level-2': 'レベル2 · 家族と体',
    'level-3': 'レベル3 · 色と食べ物', 'level-4': 'レベル4 · 動物と自然',
    'level-5': 'レベル5 · 物と動作', 'level-6': 'レベル6 · 時間と学校',
    'level-7': 'レベル7 · 交通と職業',
    'level-8': 'レベル8 · 家と服',
    'level-9': 'レベル9 · 買い物と旅行',
    'level-10': 'レベル10 · 仕事',
    'level-11': 'レベル11 · 観光とビジネス',
    'level-12': 'レベル12 · 医療とテクノロジー',
  },
};

export function levelName(levelId, lang) {
  const table = LEVEL_NAMES[lang] || LEVEL_NAMES.vi;
  return table[levelId] || LEVEL_NAMES.vi[levelId] || levelId;
}

// Danh sách từ của một cấp (từ mảng VOCAB truyền vào).
export function levelWords(level, vocab) {
  return vocab.filter((w) => level.topics.indexOf(w.topic) >= 0);
}

// Tiến độ một cấp: {done, total, ratio}.
export function levelProgress(level, vocab, learned) {
  const words = levelWords(level, vocab);
  const map = learned || {};
  const done = words.filter((w) => map[w.id]).length;
  return { done, total: words.length, ratio: words.length ? done / words.length : 0 };
}

// Cấp ở vị trí index có mở khóa không: cấp đầu luôn mở; cấp sau cần cấp trước đạt ngưỡng.
export function isLevelUnlocked(index, vocab, learned) {
  if (index <= 0) return true;
  const prev = LEVELS[index - 1];
  if (!prev) return false;
  return levelProgress(prev, vocab, learned).ratio >= UNLOCK_RATIO;
}

// Cấp hiện tại nên học: cấp mở khóa đầu tiên chưa đạt 100%; học hết thì trả cấp cuối.
export function currentLevelIndex(vocab, learned) {
  for (let i = 0; i < LEVELS.length; i++) {
    if (!isLevelUnlocked(i, vocab, learned)) return Math.max(0, i - 1);
    if (levelProgress(LEVELS[i], vocab, learned).ratio < 1) return i;
  }
  return LEVELS.length - 1;
}
