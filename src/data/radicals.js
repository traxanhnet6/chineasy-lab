// Bộ thủ nâng cao — chữ phức tạp ghép từ nhiều thành phần + cấu trúc chữ
// (trái–phải, trên–dưới, bao quanh). Nối tiếp "Gạch xây chữ" cơ bản (blocks.js):
// ở đây mỗi chữ có từ 2 thành phần trở lên và ghi rõ cấu trúc ghép.
// Dữ liệu tự soạn nguyên bản; logic thuần JS, kiểm thử offline được.

// Thành phần dùng cho chữ phức tạp (ngoài 29 gạch cơ bản ở blocks.js).
export const COMPONENTS = [
  { id: 'shen', char: '身', pinyin: 'shēn', vi: 'thân mình', en: 'body' },
  { id: 'cun', char: '寸', pinyin: 'cùn', vi: 'tấc (đơn vị đo)', en: 'inch (measure)' },
  { id: 'qing-blue', char: '青', pinyin: 'qīng', vi: 'màu xanh', en: 'blue-green' },
  { id: 'he-big', char: '曷', pinyin: 'hé', vi: 'sao (chữ cổ)', en: 'why (old character)' },
  { id: 'chui', char: '垂', pinyin: 'chuí', vi: 'rủ xuống', en: 'to hang down' },
  { id: 'gen', char: '艮', pinyin: 'gèn', vi: 'dừng lại / cứng', en: 'to stop / hard' },
  { id: 'ci', char: '此', pinyin: 'cǐ', vi: 'cái này', en: 'this' },
  { id: 'jiao-horn', char: '角', pinyin: 'jiǎo', vi: 'góc / sừng', en: 'corner / horn' },
  { id: 'zi-self', char: '自', pinyin: 'zì', vi: 'tự mình', en: 'self' },
  { id: 'tian-field', char: '田', pinyin: 'tián', vi: 'ruộng', en: 'field' },
  { id: 'gong-hands', char: '廾', pinyin: 'gǒng', vi: 'hai tay chắp', en: 'two hands together' },
  { id: 'jing-respect', char: '敬', pinyin: 'jìng', vi: 'kính trọng', en: 'to respect' },
  { id: 'bu-divine', char: '卜', pinyin: 'bǔ', vi: 'bói toán', en: 'to divine' },
  { id: 'qi-strange', char: '奇', pinyin: 'qí', vi: 'lạ / kỳ', en: 'strange' },
  { id: 'xue-hole', char: '穴', pinyin: 'xué', vi: 'lỗ / hang', en: 'hole / cave' },
  { id: 'cong-chimney', char: '囱', pinyin: 'cōng', vi: 'ống khói', en: 'chimney' },
  { id: 'deng-climb', char: '登', pinyin: 'dēng', vi: 'leo lên', en: 'to climb' },
  { id: 'neng', char: '能', pinyin: 'néng', vi: 'có thể', en: 'can / able' },
  { id: 'huo-dots', char: '灬', pinyin: 'huǒ', vi: 'lửa (bốn chấm dưới)', en: 'fire (four dots below)' },
  { id: 'hou-marquis', char: '侯', pinyin: 'hóu', vi: 'hầu tước', en: 'marquis' },
  { id: 'hu-door', char: '户', pinyin: 'hù', vi: 'cửa một cánh', en: 'single door' },
  { id: 'fang-square', char: '方', pinyin: 'fāng', vi: 'vuông / phía', en: 'square / direction' },
  { id: 'zhi-arrive', char: '至', pinyin: 'zhì', vi: 'đến nơi', en: 'to arrive' },
  { id: 'zhan-occupy', char: '占', pinyin: 'zhàn', vi: 'chiếm chỗ', en: 'to occupy' },
  { id: 'yi-meaning', char: '义', pinyin: 'yì', vi: 'nghĩa / ý', en: 'meaning / justice' },
  { id: 'fan-against', char: '反', pinyin: 'fǎn', vi: 'ngược lại', en: 'reverse' },
  { id: 'wang-lose', char: '亡', pinyin: 'wáng', vi: 'mất / chết', en: 'to lose / die' },
  { id: 'xin-side', char: '忄', pinyin: 'xīn', vi: 'trái tim (bộ đứng)', en: 'heart (standing radical)' },
  { id: 'yi-cloth', char: '衤', pinyin: 'yī', vi: 'áo quần (bộ y)', en: 'clothes radical' },
  { id: 'ku-store', char: '库', pinyin: 'kù', vi: 'kho chứa', en: 'storehouse' },
  { id: 'jun', char: '君', pinyin: 'jūn', vi: 'vua / người quân tử', en: 'lord / gentleman' },
  { id: 'mo-end', char: '末', pinyin: 'mò', vi: 'cuối / ngọn', en: 'end / tip' },
  { id: 'ge-leather', char: '革', pinyin: 'gé', vi: 'da thuộc', en: 'leather' },
  { id: 'gui-jade', char: '圭', pinyin: 'guī', vi: 'ngọc khuê', en: 'jade tablet' },
  { id: 'jin-cloth', char: '巾', pinyin: 'jīn', vi: 'khăn vải', en: 'cloth / towel' },
  { id: 'mao-risk', char: '冒', pinyin: 'mào', vi: 'mạo hiểm / đội lên', en: 'to risk / to cover' },
  { id: 'cheng-become', char: '成', pinyin: 'chéng', vi: 'thành / xong', en: 'to become / complete' },
  { id: 'tu-earth', char: '土', pinyin: 'tǔ', vi: 'đất', en: 'earth / soil' },
  { id: 'mei-every', char: '每', pinyin: 'měi', vi: 'mỗi', en: 'every' },
  { id: 'li-power', char: '力', pinyin: 'lì', vi: 'sức lực', en: 'power / strength' },
  { id: 'chuo-walk', char: '辶', pinyin: 'chuò', vi: 'đi lại (bộ sước)', en: 'to walk (walk radical)' },
  { id: 'guang-shelter', char: '广', pinyin: 'guǎng', vi: 'mái che / rộng', en: 'shelter / wide' },
];

// Cấu trúc ghép chữ: trái–phải / trên–dưới / bao quanh một phần.
export const STRUCTURES = ['left-right', 'top-bottom', 'semi'];

// Chữ phức tạp: parts là id thành phần (ở COMPONENTS hoặc gạch cơ bản ở blocks.js
// theo id gạch). wordId: từ trong app chứa chữ này.
export const ADVANCED_CHARS = [
  {
    id: 'adv-xie', wordId: 'xie-xie', char: '谢', pinyin: 'xiè', structure: 'left-right',
    parts: ['yan', 'shen', 'cun'],
    noteVi: '谢 = 言 (lời nói) + 身 (thân) + 寸 (tấc): cúi mình nói lời cảm ơn.',
    noteEn: '谢 = 言 (speech) + 身 (body) + 寸 (inch): bowing your body to say thanks.',
  },
  {
    id: 'adv-qing', wordId: 'qing', char: '请', pinyin: 'qǐng', structure: 'left-right',
    parts: ['yan', 'qing-blue'],
    noteVi: '请 = 言 (lời nói) + 青 (xanh): lời nói lịch sự để mời, xin phép.',
    noteEn: '请 = 言 (speech) + 青 (blue-green): polite words to invite or ask.',
  },
  {
    id: 'adv-he', wordId: 'he', char: '喝', pinyin: 'hē', structure: 'left-right',
    parts: ['kou', 'he-big'],
    noteVi: '喝 = 口 (miệng) + 曷: đưa nước vào miệng là uống.',
    noteEn: '喝 = 口 (mouth) + 曷: bringing water to the mouth is drinking.',
  },
  {
    id: 'adv-shui', wordId: 'shui-jiao', char: '睡', pinyin: 'shuì', structure: 'left-right',
    parts: ['mu-eye', 'chui'],
    noteVi: '睡 = 目 (mắt) + 垂 (rủ xuống): mi mắt rủ xuống là buồn ngủ.',
    noteEn: '睡 = 目 (eye) + 垂 (to hang down): eyelids drooping means sleepy.',
  },
  {
    id: 'adv-yan', wordId: 'yan-jing', char: '眼', pinyin: 'yǎn', structure: 'left-right',
    parts: ['mu-eye', 'gen'],
    noteVi: '眼 = 目 (mắt) + 艮 (cứng): con mắt cứng cáp nhìn thẳng.',
    noteEn: '眼 = 目 (eye) + 艮 (hard): the firm eye that looks straight.',
  },
  {
    id: 'adv-zui', wordId: 'zui', char: '嘴', pinyin: 'zuǐ', structure: 'left-right',
    parts: ['kou', 'ci', 'jiao-horn'],
    noteVi: '嘴 = 口 (miệng) + 此 (cái này) + 角 (góc): góc miệng là cái miệng.',
    noteEn: '嘴 = 口 (mouth) + 此 (this) + 角 (corner): the corner of the mouth.',
  },
  {
    id: 'adv-bi', wordId: 'bi-zi', char: '鼻', pinyin: 'bí', structure: 'top-bottom',
    parts: ['zi-self', 'tian-field', 'gong-hands'],
    noteVi: '鼻 = 自 (tự mình) + 田 (ruộng) + 廾 (hai tay): người xưa chỉ mũi khi nói "tôi".',
    noteEn: '鼻 = 自 (self) + 田 (field) + 廾 (hands): people once pointed at the nose to say "me".',
  },
  {
    id: 'adv-jing', wordId: 'jing-cha', char: '警', pinyin: 'jǐng', structure: 'top-bottom',
    parts: ['jing-respect', 'yan'],
    noteVi: '警 = 敬 (kính) + 言 (lời nói): lời cảnh báo nghiêm túc.',
    noteEn: '警 = 敬 (respect) + 言 (speech): serious warning words.',
  },
  {
    id: 'adv-zhuo', wordId: 'zhuo-zi', char: '桌', pinyin: 'zhuō', structure: 'top-bottom',
    parts: ['bu-divine', 'ri', 'mu'],
    noteVi: '桌 = 卜 + 日 + 木 (gỗ): mặt bàn gỗ phẳng như tấm ván.',
    noteEn: '桌 = 卜 + 日 + 木 (wood): a flat wooden tabletop.',
  },
  {
    id: 'adv-yi', wordId: 'yi-zi', char: '椅', pinyin: 'yǐ', structure: 'left-right',
    parts: ['mu', 'qi-strange'],
    noteVi: '椅 = 木 (gỗ) + 奇 (lạ): ghế gỗ có lưng tựa lạ mắt.',
    noteEn: '椅 = 木 (wood) + 奇 (strange): a wooden chair with a curious backrest.',
  },
  {
    id: 'adv-chuang', wordId: 'chuang-hu', char: '窗', pinyin: 'chuāng', structure: 'top-bottom',
    parts: ['xue-hole', 'cong-chimney'],
    noteVi: '窗 = 穴 (lỗ) + 囱 (ống khói): lỗ trên tường cho khói và ánh sáng qua.',
    noteEn: '窗 = 穴 (hole) + 囱 (chimney): a hole in the wall for smoke and light.',
  },
  {
    id: 'adv-cheng', wordId: 'cheng-se', char: '橙', pinyin: 'chéng', structure: 'left-right',
    parts: ['mu', 'deng-climb'],
    noteVi: '橙 = 木 (cây) + 登 (leo): cây có quả cam leo giàn.',
    noteEn: '橙 = 木 (tree) + 登 (to climb): the tree that bears oranges.',
  },
  {
    id: 'adv-xiong', wordId: 'xiong-mao', char: '熊', pinyin: 'xióng', structure: 'top-bottom',
    parts: ['neng', 'huo-dots'],
    noteVi: '熊 = 能 (có thể) + 灬 (bốn chấm lửa): con gấu to khỏe.',
    noteEn: '熊 = 能 (able) + 灬 (four fire dots): the strong bear.',
  },
  {
    id: 'adv-hou', wordId: 'hou-zi', char: '猴', pinyin: 'hóu', structure: 'left-right',
    parts: ['quan', 'hou-marquis'],
    noteVi: '猴 = 犭 (thú) + 侯 (hầu): loài thú leo trèo là khỉ.',
    noteEn: '猴 = 犭 (animal) + 侯 (marquis): the climbing animal is the monkey.',
  },
  {
    id: 'adv-fang', wordId: 'fang-jian', char: '房', pinyin: 'fáng', structure: 'semi',
    parts: ['hu-door', 'fang-square'],
    noteVi: '房 = 户 (cửa) + 方 (vuông): gian phòng vuông có cửa.',
    noteEn: '房 = 户 (door) + 方 (square): a square room with a door.',
  },
  {
    id: 'adv-shi-room', wordId: 'wo-shi', char: '室', pinyin: 'shì', structure: 'top-bottom',
    parts: ['mian-roof', 'zhi-arrive'],
    noteVi: '室 = 宀 (mái nhà) + 至 (đến): nơi đến dưới mái nhà là phòng.',
    noteEn: '室 = 宀 (roof) + 至 (to arrive): the place you arrive at under a roof.',
  },
  {
    id: 'adv-dian-shop', wordId: 'shang-dian', char: '店', pinyin: 'diàn', structure: 'semi',
    parts: ['guang-shelter', 'zhan-occupy'],
    noteVi: '店 có mái che 广 và 占 (chiếm chỗ): chỗ chiếm một góc phố để bán hàng.',
    noteEn: '店 has a shelter 广 and 占 (to occupy): a spot taken on the street to sell goods.',
  },
  {
    id: 'adv-yi-meaning', wordId: 'hui-yi', char: '议', pinyin: 'yì', structure: 'left-right',
    parts: ['yan', 'yi-meaning'],
    noteVi: '议 = 言 (lời nói) + 义 (nghĩa): nói có ý nghĩa là bàn bạc, hội ý.',
    noteEn: '议 = 言 (speech) + 义 (meaning): meaningful talk is discussion.',
  },
  {
    id: 'adv-ban', wordId: 'lao-ban', char: '板', pinyin: 'bǎn', structure: 'left-right',
    parts: ['mu', 'fan-against'],
    noteVi: '板 = 木 (gỗ) + 反 (ngược): tấm ván gỗ; 老板 là ông chủ.',
    noteEn: '板 = 木 (wood) + 反 (reverse): a wooden board; 老板 means boss.',
  },
  {
    id: 'adv-mang', wordId: 'mang', char: '忙', pinyin: 'máng', structure: 'left-right',
    parts: ['xin-side', 'wang-lose'],
    noteVi: '忙 = 忄 (tim) + 亡 (mất): tim mất nhịp vì bận rộn.',
    noteEn: '忙 = 忄 (heart) + 亡 (to lose): a heart losing its rhythm from being busy.',
  },
  {
    id: 'adv-ku', wordId: 'ku-zi', char: '裤', pinyin: 'kù', structure: 'left-right',
    parts: ['yi-cloth', 'ku-store'],
    noteVi: '裤 = 衤 (áo quần) + 库 (kho): quần là đồ mặc cất trong kho quần áo.',
    noteEn: '裤 = 衤 (clothes) + 库 (storehouse): trousers kept with the clothes.',
  },
  {
    id: 'adv-qun', wordId: 'qun-zi', char: '裙', pinyin: 'qún', structure: 'left-right',
    parts: ['yi-cloth', 'jun'],
    noteVi: '裙 = 衤 (áo quần) + 君 (vua): váy là trang phục trang trọng.',
    noteEn: '裙 = 衤 (clothes) + 君 (lord): a skirt is formal clothing.',
  },
  {
    id: 'adv-wa', wordId: 'wa-zi', char: '袜', pinyin: 'wà', structure: 'left-right',
    parts: ['yi-cloth', 'mo-end'],
    noteVi: '袜 = 衤 (áo quần) + 末 (cuối): tất ở cuối chân.',
    noteEn: '袜 = 衤 (clothes) + 末 (end): socks go at the end of the foot.',
  },
  {
    id: 'adv-xie-shoe', wordId: 'xie-shoe', char: '鞋', pinyin: 'xié', structure: 'left-right',
    parts: ['ge-leather', 'gui-jade'],
    noteVi: '鞋 = 革 (da thuộc) + 圭 (ngọc): giày làm bằng da.',
    noteEn: '鞋 = 革 (leather) + 圭 (jade): shoes made of leather.',
  },
  {
    id: 'adv-mao-hat', wordId: 'mao-zi', char: '帽', pinyin: 'mào', structure: 'left-right',
    parts: ['jin-cloth', 'mao-risk'],
    noteVi: '帽 = 巾 (khăn vải) + 冒 (đội lên): vải đội lên đầu là mũ.',
    noteEn: '帽 = 巾 (cloth) + 冒 (to cover): cloth put on the head is a hat.',
  },
  {
    id: 'adv-cheng-city', wordId: 'cheng-shi', char: '城', pinyin: 'chéng', structure: 'left-right',
    parts: ['tu-earth', 'cheng-become'],
    noteVi: '城 = 土 (đất) + 成 (thành): đắp đất thành lũy là thành phố.',
    noteEn: '城 = 土 (earth) + 成 (to become): earth piled into walls makes a city.',
  },
  {
    id: 'adv-hai', wordId: 'hai-bian', char: '海', pinyin: 'hǎi', structure: 'left-right',
    parts: ['shui', 'mei-every'],
    noteVi: '海 = 氵 (nước) + 每 (mỗi): nước mênh mông khắp nơi là biển.',
    noteEn: '海 = 氵 (water) + 每 (every): water everywhere is the sea.',
  },
  {
    id: 'adv-bian', wordId: 'hai-bian', char: '边', pinyin: 'biān', structure: 'semi',
    parts: ['li-power', 'chuo-walk'],
    noteVi: '边 = 力 (sức) + 辶 (đi): đi tới rìa là bên, bờ.',
    noteEn: '边 = 力 (power) + 辶 (to walk): walking to the edge is the side/shore.',
  },
];

export function componentById(id) {
  return COMPONENTS.find((c) => c.id === id) || null;
}

export function componentMeaning(comp, lang) {
  if (!comp) return '';
  return lang === 'en' ? comp.en : comp.vi;
}

export function advancedNote(item, lang) {
  if (!item) return '';
  return lang === 'en' ? item.noteEn : item.noteVi;
}

export function advancedById(id) {
  return ADVANCED_CHARS.find((c) => c.id === id) || null;
}

// Chữ phức tạp thuộc về một từ (để hiện trong từ điển).
export function advancedForWord(wordId) {
  return ADVANCED_CHARS.filter((c) => c.wordId === wordId);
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

// Một câu trò chơi nâng cao: cho các thành phần + cấu trúc, chọn chữ ghép đúng (4 lựa chọn).
export function makeAdvancedQuestion(item, rand) {
  const others = ADVANCED_CHARS.filter((c) => c.id !== item.id);
  const distractors = shuffle(others, rand).slice(0, 3);
  const options = shuffle([item].concat(distractors), rand);
  return {
    charId: item.id,
    wordId: item.wordId,
    char: item.char,
    pinyin: item.pinyin,
    structure: item.structure,
    parts: item.parts.slice(),
    options: options.map((c) => ({ id: c.id, char: c.char, wordId: c.wordId })),
    answerId: item.id,
  };
}

// Một lượt trò chơi nâng cao gồm count câu, không trùng chữ.
export function makeAdvancedGame(count, rand) {
  const n = Math.min(count || 8, ADVANCED_CHARS.length);
  return shuffle(ADVANCED_CHARS, rand).slice(0, n).map((c) => makeAdvancedQuestion(c, rand));
}
