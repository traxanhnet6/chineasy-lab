// Lộ trình học theo cấp độ: 35 cấp, mỗi cấp gồm 1–2 nhóm chủ đề (10–20 từ).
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
  { id: 'level-12', topics: ['y-te', 'cong-nghe'] },  { id: 'level-13', topics: ['dai-tu', 'tinh-tu-1'] },
  { id: 'level-14', topics: ['tinh-tu-2', 'tinh-tu-3'] },
  { id: 'level-15', topics: ['tinh-tu-4', 'tinh-tu-5'] },
  { id: 'level-16', topics: ['dong-tu-1', 'dong-tu-2'] },
  { id: 'level-17', topics: ['dong-tu-3', 'dong-tu-4'] },
  { id: 'level-18', topics: ['dong-tu-5', 'dong-tu-6'] },
  { id: 'level-19', topics: ['dong-tu-7', 'dong-tu-8'] },
  { id: 'level-20', topics: ['the-thao', 'gia-dinh-2'] },
  { id: 'level-21', topics: ['nguoi-quanh', 'luong-tu-1'] },
  { id: 'level-22', topics: ['luong-tu-2', 'so-luong'] },
  { id: 'level-23', topics: ['thoi-gian-2', 'thoi-gian-3'] },
  { id: 'level-24', topics: ['phuong-huong', 'dia-diem'] },
  { id: 'level-25', topics: ['thoi-tiet-2', 'do-vat-2'] },
  { id: 'level-26', topics: ['do-vat-3', 'do-vat-4'] },
  { id: 'level-27', topics: ['an-uong-2', 'sinh-hoat'] },
  { id: 'level-28', topics: ['dia-diem-2', 'hoc-tap-2'] },
  { id: 'level-29', topics: ['cong-viec-2', 'tu-chuc-nang-1'] },
  { id: 'level-30', topics: ['tu-chuc-nang-2', 'tu-chuc-nang-3'] },
  { id: 'level-31', topics: ['tu-chuc-nang-4', 'tu-chuc-nang-5'] },
  { id: 'level-32', topics: ['tu-chuc-nang-6', 'tu-chuc-nang-7'] },
  { id: 'level-33', topics: ['tu-chuc-nang-8', 'cau-hoi'] },
  { id: 'level-34', topics: ['cam-xuc', 'mau-sac-2'] },
  { id: 'level-35', topics: ['tu-khac-1', 'tu-khac-2'] },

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
    'level-13': 'Cấp 13 · Đại từ & tính từ', 'level-14': 'Cấp 14 · Tính từ 2',
    'level-15': 'Cấp 15 · Tính từ 3', 'level-16': 'Cấp 16 · Động từ cơ bản',
    'level-17': 'Cấp 17 · Động từ 2', 'level-18': 'Cấp 18 · Động từ 3',
    'level-19': 'Cấp 19 · Động từ 4', 'level-20': 'Cấp 20 · Thể thao & gia đình',
    'level-21': 'Cấp 21 · Người & lượng từ', 'level-22': 'Cấp 22 · Lượng từ & số',
    'level-23': 'Cấp 23 · Thời gian 2', 'level-24': 'Cấp 24 · Hướng & địa điểm',
    'level-25': 'Cấp 25 · Thời tiết & đồ vật', 'level-26': 'Cấp 26 · Đồ vật 2',
    'level-27': 'Cấp 27 · Ăn uống & sinh hoạt', 'level-28': 'Cấp 28 · Địa điểm & học tập',
    'level-29': 'Cấp 29 · Đời sống & từ chức năng', 'level-30': 'Cấp 30 · Từ chức năng 2',
    'level-31': 'Cấp 31 · Từ chức năng 3', 'level-32': 'Cấp 32 · Từ chức năng 4',
    'level-33': 'Cấp 33 · Từ chức năng & từ hỏi', 'level-34': 'Cấp 34 · Cảm xúc & màu sắc',
    'level-35': 'Cấp 35 · Từ khác',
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
    'level-13': 'Level 13 · Pronouns & Adjectives', 'level-14': 'Level 14 · Adjectives 2',
    'level-15': 'Level 15 · Adjectives 3', 'level-16': 'Level 16 · Basic Verbs',
    'level-17': 'Level 17 · Verbs 2', 'level-18': 'Level 18 · Verbs 3',
    'level-19': 'Level 19 · Verbs 4', 'level-20': 'Level 20 · Sports & Family',
    'level-21': 'Level 21 · People & Measure Words', 'level-22': 'Level 22 · Measure Words & Numbers',
    'level-23': 'Level 23 · Time 2', 'level-24': 'Level 24 · Directions & Places',
    'level-25': 'Level 25 · Weather & Objects', 'level-26': 'Level 26 · Objects 2',
    'level-27': 'Level 27 · Food & Daily Life', 'level-28': 'Level 28 · Places & Study',
    'level-29': 'Level 29 · Life & Function Words', 'level-30': 'Level 30 · Function Words 2',
    'level-31': 'Level 31 · Function Words 3', 'level-32': 'Level 32 · Function Words 4',
    'level-33': 'Level 33 · Function Words & Questions', 'level-34': 'Level 34 · Feelings & Colors',
    'level-35': 'Level 35 · More Words',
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
    'level-13': '第13级 · 代词与形容词', 'level-14': '第14级 · 形容词2',
    'level-15': '第15级 · 形容词3', 'level-16': '第16级 · 基础动词',
    'level-17': '第17级 · 动词2', 'level-18': '第18级 · 动词3',
    'level-19': '第19级 · 动词4', 'level-20': '第20级 · 运动与家庭',
    'level-21': '第21级 · 人与量词', 'level-22': '第22级 · 量词与数字',
    'level-23': '第23级 · 时间2', 'level-24': '第24级 · 方向与地点',
    'level-25': '第25级 · 天气与物品', 'level-26': '第26级 · 物品2',
    'level-27': '第27级 · 饮食与生活', 'level-28': '第28级 · 地点与学习',
    'level-29': '第29级 · 生活与功能词', 'level-30': '第30级 · 功能词2',
    'level-31': '第31级 · 功能词3', 'level-32': '第32级 · 功能词4',
    'level-33': '第33级 · 功能词与疑问词', 'level-34': '第34级 · 情感与颜色',
    'level-35': '第35级 · 其他词',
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
    'level-13': '13단계 · 대명사와 형용사', 'level-14': '14단계 · 형용사 2',
    'level-15': '15단계 · 형용사 3', 'level-16': '16단계 · 기본 동사',
    'level-17': '17단계 · 동사 2', 'level-18': '18단계 · 동사 3',
    'level-19': '19단계 · 동사 4', 'level-20': '20단계 · 스포츠와 가족',
    'level-21': '21단계 · 사람과 양사', 'level-22': '22단계 · 양사와 숫자',
    'level-23': '23단계 · 시간 2', 'level-24': '24단계 · 방향과 장소',
    'level-25': '25단계 · 날씨와 물건', 'level-26': '26단계 · 물건 2',
    'level-27': '27단계 · 음식과 생활', 'level-28': '28단계 · 장소와 공부',
    'level-29': '29단계 · 생활과 기능어', 'level-30': '30단계 · 기능어 2',
    'level-31': '31단계 · 기능어 3', 'level-32': '32단계 · 기능어 4',
    'level-33': '33단계 · 기능어와 의문사', 'level-34': '34단계 · 감정과 색깔',
    'level-35': '35단계 · 기타 단어',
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
    'level-13': '13級 · 代名詞と形容詞', 'level-14': '14級 · 形容詞2',
    'level-15': '15級 · 形容詞3', 'level-16': '16級 · 基本の動詞',
    'level-17': '17級 · 動詞2', 'level-18': '18級 · 動詞3',
    'level-19': '19級 · 動詞4', 'level-20': '20級 · スポーツと家族',
    'level-21': '21級 · 人と量詞', 'level-22': '22級 · 量詞と数',
    'level-23': '23級 · 時間2', 'level-24': '24級 · 方向と場所',
    'level-25': '25級 · 天気と物', 'level-26': '26級 · 物2',
    'level-27': '27級 · 飲食と生活', 'level-28': '28級 · 場所と勉強',
    'level-29': '29級 · 生活と機能語', 'level-30': '30級 · 機能語2',
    'level-31': '31級 · 機能語3', 'level-32': '32級 · 機能語4',
    'level-33': '33級 · 機能語と疑問詞', 'level-34': '34級 · 感情と色',
    'level-35': '35級 · その他の言葉',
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
