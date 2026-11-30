// Khóa Pinyin cho người mới — logic thuần JS, kiểm thử offline được.
// Kiểu SuperChinese: học Pinyin (thanh mẫu, vận mẫu, thanh điệu) trước khi vào bài chính.
// Mô tả phát âm tự soạn; ví dụ âm tiết dùng chữ Hán thông dụng để nghe qua giọng đọc máy.

export const INITIALS = [
  { pinyin: 'b', example: 'bā', hanzi: '八', vi: 'Như "b" trong "ba", bật hơi nhẹ.', en: 'Like "b" in "ball", unaspirated.' },
  { pinyin: 'p', example: 'pā', hanzi: '趴', vi: 'Như "p" trong "pa", bật hơi mạnh.', en: 'Like "p" in "park", strongly aspirated.' },
  { pinyin: 'm', example: 'mā', hanzi: '妈', vi: 'Như "m" trong "mẹ".', en: 'Like "m" in "mom".' },
  { pinyin: 'f', example: 'fā', hanzi: '发', vi: 'Như "ph" trong "phố".', en: 'Like "f" in "fun".' },
  { pinyin: 'd', example: 'dā', hanzi: '搭', vi: 'Như "đ" trong "đi", bật hơi nhẹ.', en: 'Like "d" in "dog", unaspirated.' },
  { pinyin: 't', example: 'tā', hanzi: '他', vi: 'Như "th" trong "thơ", bật hơi mạnh.', en: 'Like "t" in "top", strongly aspirated.' },
  { pinyin: 'n', example: 'nā', hanzi: '那', vi: 'Như "n" trong "năm".', en: 'Like "n" in "no".' },
  { pinyin: 'l', example: 'lā', hanzi: '拉', vi: 'Như "l" trong "lá".', en: 'Like "l" in "love".' },
  { pinyin: 'g', example: 'gā', hanzi: '哥', vi: 'Như "g" trong "gà", bật hơi nhẹ.', en: 'Like "g" in "go", unaspirated.' },
  { pinyin: 'k', example: 'kā', hanzi: '开', vi: 'Như "kh" trong "không", bật hơi mạnh.', en: 'Like "k" in "kite", strongly aspirated.' },
  { pinyin: 'h', example: 'hā', hanzi: '哈', vi: 'Như "h" trong "hoa", hơi khàn nhẹ ở cổ họng.', en: 'Like "h" in "hello", slightly throaty.' },
  { pinyin: 'j', example: 'jī', hanzi: '鸡', vi: 'Như "ch" mềm, lưỡi chạm vòm miệng trước.', en: 'Like "j" in "jeep" but softer, tongue forward.' },
  { pinyin: 'q', example: 'qī', hanzi: '七', vi: 'Như "ch" bật hơi mạnh, lưỡi ở vòm miệng trước.', en: 'Like "ch" in "cheese", strongly aspirated, tongue forward.' },
  { pinyin: 'x', example: 'xī', hanzi: '西', vi: 'Như "x" mềm, lưỡi gần vòm miệng trước.', en: 'Like "sh" in "she" but softer and more forward.' },
  { pinyin: 'zh', example: 'zhī', hanzi: '知', vi: 'Như "tr" cong lưỡi, bật hơi nhẹ.', en: 'Like "j" in "jump" with the tongue curled back, unaspirated.' },
  { pinyin: 'ch', example: 'chī', hanzi: '吃', vi: 'Như "tr" cong lưỡi, bật hơi mạnh.', en: 'Like "ch" in "church" with the tongue curled back, aspirated.' },
  { pinyin: 'sh', example: 'shī', hanzi: '师', vi: 'Như "s" cong lưỡi (giữa "s" và "sh").', en: 'Like "sh" in "shoe" with the tongue curled back.' },
  { pinyin: 'r', example: 'rì', hanzi: '日', vi: 'Như "r" cong lưỡi, rung nhẹ.', en: 'Like a soft "r" with the tongue curled back.' },
  { pinyin: 'z', example: 'zī', hanzi: '资', vi: 'Như "ch" đầu lưỡi, bật hơi nhẹ.', en: 'Like "ds" in "kids", unaspirated.' },
  { pinyin: 'c', example: 'cī', hanzi: '次', vi: 'Như "ch" đầu lưỡi, bật hơi mạnh.', en: 'Like "ts" in "cats", strongly aspirated.' },
  { pinyin: 's', example: 'sī', hanzi: '四', vi: 'Như "x" trong "xe".', en: 'Like "s" in "see".' },
  { pinyin: 'y', example: 'yī', hanzi: '一', vi: 'Như "d" trong "dê" (miền Nam) hoặc "gi".', en: 'Like "y" in "yes".' },
  { pinyin: 'w', example: 'wǔ', hanzi: '五', vi: 'Như "v" trong "về" nhưng tròn môi.', en: 'Like "w" in "we".' },
];

export const FINALS = [
  { pinyin: 'a', example: 'bā', hanzi: '八', vi: 'Như "a" trong "ba".', en: 'Like "a" in "father".' },
  { pinyin: 'o', example: 'bō', hanzi: '波', vi: 'Như "ô" tròn môi.', en: 'Like "o" in "more", lips rounded.' },
  { pinyin: 'e', example: 'gē', hanzi: '哥', vi: 'Như "ơ" trong "cơm".', en: 'Like "uh" in "duh".' },
  { pinyin: 'i', example: 'bǐ', hanzi: '笔', vi: 'Như "i" trong "bi". Sau zh/ch/sh/r/z/c/s thì đọc như "ư" ngắn.', en: 'Like "ee" in "bee". After zh/ch/sh/r/z/c/s it sounds like a short buzz.' },
  { pinyin: 'u', example: 'bù', hanzi: '不', vi: 'Như "u" trong "bu".', en: 'Like "oo" in "boot".' },
  { pinyin: 'ü', example: 'lǜ', hanzi: '绿', vi: 'Đọc "i" nhưng tròn môi như "u".', en: 'Say "ee" with lips rounded like "oo".' },
  { pinyin: 'ai', example: 'bái', hanzi: '白', vi: 'Như "ai" trong "hai".', en: 'Like "ai" in "aisle".' },
  { pinyin: 'ei', example: 'běi', hanzi: '北', vi: 'Như "ây" trong "cây".', en: 'Like "ay" in "say".' },
  { pinyin: 'ui', example: 'shuǐ', hanzi: '水', vi: 'Như "uây" đọc nhanh.', en: 'Like "way" said quickly.' },
  { pinyin: 'ao', example: 'bāo', hanzi: '包', vi: 'Như "ao" trong "sao".', en: 'Like "ow" in "cow".' },
  { pinyin: 'ou', example: 'gǒu', hanzi: '狗', vi: 'Như "âu" trong "câu".', en: 'Like "o" in "go".' },
  { pinyin: 'iu', example: 'liù', hanzi: '六', vi: 'Như "iu" trong "kêu" đọc nhanh.', en: 'Like "yo" in "yoga" said quickly.' },
  { pinyin: 'ie', example: 'xiè', hanzi: '谢', vi: 'Như "iê" trong "tiên".', en: 'Like "ye" in "yes".' },
  { pinyin: 'üe', example: 'yuè', hanzi: '月', vi: 'Như "uyê" tròn môi.', en: 'Like "ü" + "e" with rounded lips.' },
  { pinyin: 'er', example: 'èr', hanzi: '二', vi: 'Như "ơ" cong lưỡi.', en: 'Like "er" in "her" with tongue curled.' },
  { pinyin: 'an', example: 'sān', hanzi: '三', vi: 'Như "an" trong "bàn".', en: 'Like "an" in "pan".' },
  { pinyin: 'en', example: 'mén', hanzi: '门', vi: 'Như "ân" trong "cân".', en: 'Like "un" in "fun".' },
  { pinyin: 'in', example: 'jīn', hanzi: '金', vi: 'Như "in" trong "tin".', en: 'Like "in" in "pin".' },
  { pinyin: 'un', example: 'lún', hanzi: '轮', vi: 'Như "uân" đọc nhanh.', en: 'Like "wun" said quickly.' },
  { pinyin: 'ün', example: 'yún', hanzi: '云', vi: 'Như "uyn" tròn môi.', en: 'Like "ün" with rounded lips.' },
  { pinyin: 'ang', example: 'máng', hanzi: '忙', vi: 'Như "ang" trong "vàng".', en: 'Like "ang" in "sang".' },
  { pinyin: 'eng', example: 'péng', hanzi: '朋', vi: 'Như "âng" trong "câng".', en: 'Like "ung" in "sung".' },
  { pinyin: 'ing', example: 'míng', hanzi: '明', vi: 'Như "inh" trong "tinh".', en: 'Like "ing" in "sing".' },
  { pinyin: 'ong', example: 'gōng', hanzi: '工', vi: 'Như "ông" trong "công".', en: 'Like "ong" in "song".' },
];

// Bảng 4 thanh + thanh nhẹ với âm "ma" (ví dụ kinh điển, sự kiện ngôn ngữ chung).
export const TONE_CHART = [
  { tone: 1, pinyin: 'mā', hanzi: '妈', vi: 'mẹ', en: 'mother', mark: '¯' },
  { tone: 2, pinyin: 'má', hanzi: '麻', vi: 'cây gai dầu', en: 'hemp', mark: '´' },
  { tone: 3, pinyin: 'mǎ', hanzi: '马', vi: 'ngựa', en: 'horse', mark: 'ˇ' },
  { tone: 4, pinyin: 'mà', hanzi: '骂', vi: 'mắng', en: 'to scold', mark: '`' },
  { tone: 0, pinyin: 'ma', hanzi: '吗', vi: 'trợ từ hỏi', en: 'question particle', mark: '·' },
];

export const PINYIN_QUESTIONS = 10;

// Ngân hàng âm tiết cho bài tập nghe → chọn Pinyin: mỗi mục có chữ Hán để phát âm.
export const SYLLABLE_BANK = [
  { pinyin: 'bā', hanzi: '八' }, { pinyin: 'pā', hanzi: '趴' }, { pinyin: 'mā', hanzi: '妈' },
  { pinyin: 'fā', hanzi: '发' }, { pinyin: 'dā', hanzi: '搭' }, { pinyin: 'tā', hanzi: '他' },
  { pinyin: 'nā', hanzi: '那' }, { pinyin: 'lā', hanzi: '拉' }, { pinyin: 'gē', hanzi: '哥' },
  { pinyin: 'kāi', hanzi: '开' }, { pinyin: 'hā', hanzi: '哈' }, { pinyin: 'jī', hanzi: '鸡' },
  { pinyin: 'qī', hanzi: '七' }, { pinyin: 'xī', hanzi: '西' }, { pinyin: 'zhī', hanzi: '知' },
  { pinyin: 'chī', hanzi: '吃' }, { pinyin: 'shī', hanzi: '师' }, { pinyin: 'rì', hanzi: '日' },
  { pinyin: 'zī', hanzi: '资' }, { pinyin: 'cì', hanzi: '次' }, { pinyin: 'sì', hanzi: '四' },
  { pinyin: 'yī', hanzi: '一' }, { pinyin: 'wǔ', hanzi: '五' }, { pinyin: 'bái', hanzi: '白' },
  { pinyin: 'běi', hanzi: '北' }, { pinyin: 'shuǐ', hanzi: '水' }, { pinyin: 'bāo', hanzi: '包' },
  { pinyin: 'gǒu', hanzi: '狗' }, { pinyin: 'liù', hanzi: '六' }, { pinyin: 'xiè', hanzi: '谢' },
  { pinyin: 'yuè', hanzi: '月' }, { pinyin: 'èr', hanzi: '二' }, { pinyin: 'sān', hanzi: '三' },
  { pinyin: 'mén', hanzi: '门' }, { pinyin: 'jīn', hanzi: '金' }, { pinyin: 'yún', hanzi: '云' },
  { pinyin: 'máng', hanzi: '忙' }, { pinyin: 'péng', hanzi: '朋' }, { pinyin: 'míng', hanzi: '明' },
  { pinyin: 'gōng', hanzi: '工' }, { pinyin: 'lǜ', hanzi: '绿' }, { pinyin: 'bǐ', hanzi: '笔' },
];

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

// Bài tập Pinyin: nghe âm tiết → chọn Pinyin đúng (4 lựa chọn, nhiễu khác thanh mẫu/vận mẫu).
export function makePinyinSession(count, rand) {
  const pool = shuffle(SYLLABLE_BANK, rand);
  const n = Math.min(count || PINYIN_QUESTIONS, pool.length);
  return pool.slice(0, n).map((item) => {
    const distractors = shuffle(SYLLABLE_BANK.filter((s) => s.pinyin !== item.pinyin), rand)
      .slice(0, 3)
      .map((s) => s.pinyin);
    return {
      hanzi: item.hanzi,
      answer: item.pinyin,
      options: shuffle([item.pinyin].concat(distractors), rand),
    };
  });
}

export function scorePinyin(questions, answers) {
  const qs = questions || [];
  let correct = 0;
  qs.forEach((q, i) => {
    if ((answers || [])[i] === q.answer) correct += 1;
  });
  return { correct, total: qs.length, pct: qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0 };
}
