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

// ---------- Hoạt hình miệng/lưỡi: nhóm vị trí lưỡi + bật hơi + mô tả 5 tiếng ----------

export const TONGUE_BY_INITIAL = {
  b: 'labial', p: 'labial', m: 'labial', f: 'labial', w: 'labial',
  d: 'alveolar', t: 'alveolar', n: 'alveolar', l: 'alveolar',
  g: 'velar', k: 'velar', h: 'velar',
  j: 'palatal', q: 'palatal', x: 'palatal', y: 'palatal',
  zh: 'retroflex', ch: 'retroflex', sh: 'retroflex', r: 'retroflex',
  z: 'dental', c: 'dental', s: 'dental',
};

export const ASPIRATED = ['p', 't', 'k', 'q', 'ch', 'c'];

export function tongueOf(letter) {
  return TONGUE_BY_INITIAL[letter] || 'vowel';
}

export function isAspirated(letter) {
  return ASPIRATED.indexOf(letter) >= 0;
}

export const TONGUE_DESC = {
  labial: {
    vi: 'Hai môi khép lại rồi bật ra. b = không bật hơi, p = bật hơi mạnh (đặt tờ giấy trước miệng sẽ rung), m = âm mũi (hơi qua mũi), f = răng trên chạm môi dưới.',
    en: 'Close both lips, then release. b = no puff of air, p = strong puff (a paper in front of your mouth will flutter), m = nasal (air through the nose), f = upper teeth on the lower lip.',
    zh: '双唇先闭合再放开。b 不送气，p 送气强（嘴前放纸会动），m 是鼻音（气从鼻子出），f 是上牙碰下唇。',
    ko: '두 입술을 닫았다가 열어요. b는 바람이 없고, p는 바람이 세요(입 앞 종이가 흔들려요), m은 콧소리, f는 윗니가 아랫입술에 닿아요.',
    ja: '両唇を閉じてから開きます。b は息を吹かず、p は強く息を吹きます（口の前の紙が揺れます）、m は鼻音、f は上の歯が下唇に触れます。',
  },
  alveolar: {
    vi: 'Đầu lưỡi chạm lợi trên (ngay sau răng trên) rồi bật ra. d = không bật hơi, t = bật hơi mạnh, n = âm mũi, l = hơi thoát hai bên lưỡi.',
    en: 'Touch the tip of your tongue to the upper gum ridge (right behind the upper teeth), then release. d = no puff, t = strong puff, n = nasal, l = air escapes around the sides of the tongue.',
    zh: '舌尖碰上牙龈（上牙后面）再放开。d 不送气，t 送气强，n 是鼻音，l 是气从舌头两边出。',
    ko: '혀끝을 윗잇몸(윗니 바로 뒤)에 댔다가 떼어요. d는 바람 없음, t는 바람 세게, n은 콧소리, l은 혀 양쪽으로 바람이 빠져요.',
    ja: '舌先を上の歯茎（上の歯のすぐ後ろ）に触れてから離します。d は息なし、t は強い息、n は鼻音、l は舌の両側から息が抜けます。',
  },
  velar: {
    vi: 'Cuống lưỡi (phần sau lưỡi) nâng lên chạm vòm mềm phía sau. g = không bật hơi, k = bật hơi mạnh, h = hơi xát qua cổ họng.',
    en: 'Raise the back of your tongue to the soft palate at the back. g = no puff, k = strong puff, h = friction in the throat.',
    zh: '舌根抬起碰后面的软腭。g 不送气，k 送气强，h 是喉咙摩擦音。',
    ko: '혀의 뒷부분을 뒤쪽 연구개에 대요. g는 바람 없음, k는 바람 세게, h는 목구멍 마찰음이에요.',
    ja: '舌の奥を後ろの軟口蓋に触れます。g は息なし、k は強い息、h は喉の摩擦音です。',
  },
  palatal: {
    vi: 'Mặt lưỡi nâng sát vòm cứng phía trước, miệng hơi dẹt như cười. j = không bật hơi, q = bật hơi mạnh, x = hơi xát nhẹ.',
    en: 'Raise the front of your tongue close to the hard palate, mouth slightly flat like a smile. j = no puff, q = strong puff, x = light friction.',
    zh: '舌面前部抬起贴近硬腭，嘴角微平像微笑。j 不送气，q 送气强，x 是轻摩擦音。',
    ko: '혀 앞부분을 경구개에 가깝게 올리고 입은 살짝 웃는 모양이에요. j는 바람 없음, q는 바람 세게, x는 가벼운 마찰음이에요.',
    ja: '舌の前部を硬口蓋に近づけ、口は少し笑う形にします。j は息なし、q は強い息、x は軽い摩擦音です。',
  },
  retroflex: {
    vi: 'UỐN LƯỠI: đầu lưỡi cong ngược lên chạm vòm cứng phía sau. zh = không bật hơi, ch = bật hơi mạnh, sh = hơi xát, r = rung nhẹ. Đây là nhóm âm đặc trưng nhất của tiếng Trung!',
    en: 'CURL YOUR TONGUE: curl the tip of your tongue back to touch the hard palate. zh = no puff, ch = strong puff, sh = friction, r = light vibration. This is the most distinctive sound group in Chinese!',
    zh: '【卷舌】舌尖向后卷起碰硬腭。zh 不送气，ch 送气强，sh 是摩擦音，r 轻微振动。这是中文最有特色的音！',
    ko: '【혀 말기】혀끝을 뒤로 말아 경구개에 대요. zh는 바람 없음, ch는 바람 세게, sh는 마찰음, r은 가벼운 떨림이에요. 중국어에서 가장 특징적인 소리예요!',
    ja: '【舌を巻く】舌先を後ろに巻いて硬口蓋に触れます。zh は息なし、ch は強い息、sh は摩擦音、r は軽い振動です。中国語で最も特徴的な音です！',
  },
  dental: {
    vi: 'Đầu lưỡi chạm mặt sau răng trên, không uốn. z = không bật hơi, c = bật hơi mạnh, s = hơi xát (như tiếng "xì").',
    en: 'Touch the tip of your tongue to the back of the upper teeth, no curling. z = no puff, c = strong puff, s = friction (like a hiss).',
    zh: '舌尖碰上牙背面，不卷舌。z 不送气，c 送气强，s 是摩擦音（像嘶嘶声）。',
    ko: '혀끝을 윗니 뒤에 대고 말지 않아요. z는 바람 없음, c는 바람 세게, s는 마찰음(쉬 소리)이에요.',
    ja: '舌先を上の歯の裏に触れ、巻きません。z は息なし、c は強い息、s は摩擦音（シューという音）です。',
  },
  vowel: {
    vi: 'Vận mẫu là âm chính của âm tiết: a mở miệng to, o môi tròn, e miệng dẹt hơi mở, i môi dẹt như cười, u môi tròn nhỏ, ü môi tròn như u nhưng lưỡi như i.',
    en: 'Finals are the main sound of a syllable: a = mouth wide open, o = round lips, e = mouth slightly flat and open, i = lips flat like a smile, u = small round lips, ü = round lips like u but tongue like i.',
    zh: '韵母是音节的主要声音：a 张大嘴，o 圆唇，e 嘴微扁微开，i 嘴扁像微笑，u 小圆唇，ü 圆唇像 u 但舌头像 i。',
    ko: '운모는 음절의 중심 소리예요: a는 입 크게, o는 입술 둥글게, e는 입 살짝 납작하게, i는 웃는 입, u는 작고 둥근 입술, ü는 u 같은 입술에 i 같은 혀예요.',
    ja: '韻母は音節の中心の音です：a は口を大きく、o は唇を丸く、e は口を少し平たく、i は笑う口、u は小さく丸い唇、ü は u の唇で i の舌です。',
  },
};

export function tongueDesc(type, lang) {
  const d = TONGUE_DESC[type] || TONGUE_DESC.vowel;
  return d[lang] || d.vi;
}

// Ngân hàng thanh điệu cho bài tập nghe chọn thanh.
export const TONE_BANK = [
  { pinyin: 'mā', hanzi: '妈', tone: 1 }, { pinyin: 'má', hanzi: '麻', tone: 2 },
  { pinyin: 'mǎ', hanzi: '马', tone: 3 }, { pinyin: 'mà', hanzi: '骂', tone: 4 },
  { pinyin: 'ma', hanzi: '吗', tone: 0 },
  { pinyin: 'bā', hanzi: '八', tone: 1 }, { pinyin: 'bá', hanzi: '拔', tone: 2 },
  { pinyin: 'bǎ', hanzi: '把', tone: 3 }, { pinyin: 'bà', hanzi: '爸', tone: 4 },
  { pinyin: 'shī', hanzi: '师', tone: 1 }, { pinyin: 'shí', hanzi: '十', tone: 2 },
  { pinyin: 'shǐ', hanzi: '史', tone: 3 }, { pinyin: 'shì', hanzi: '是', tone: 4 },
  { pinyin: 'yī', hanzi: '一', tone: 1 }, { pinyin: 'yí', hanzi: '姨', tone: 2 },
  { pinyin: 'yǐ', hanzi: '椅', tone: 3 }, { pinyin: 'yì', hanzi: '亿', tone: 4 },
];

// Bài tập nghe chọn thanh điệu: nghe chữ ví dụ, chọn thanh 1–4/nhẹ.
export function makeToneQuiz(count, rand) {
  const r = rand || Math.random;
  const out = [];
  const n = count || 10;
  for (let i = 0; i < n; i++) {
    const item = TONE_BANK[Math.floor(r() * TONE_BANK.length)];
    out.push({
      hanzi: item.hanzi,
      pinyin: item.pinyin,
      answer: item.tone,
      options: shuffle([0, 1, 2, 3, 4], r),
    });
  }
  return out;
}
