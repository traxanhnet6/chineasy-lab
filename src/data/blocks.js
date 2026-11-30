// Gạch xây chữ (building blocks): học chữ Hán qua các thành phần (bộ thủ/nét gốc) ghép lại.
// Dữ liệu tự soạn nguyên bản: mỗi "gạch" có chữ thành phần, Pinyin, nghĩa tiếng Việt + tiếng Anh,
// và danh sách id từ vựng trong app chứa thành phần đó. Phần "ghép chữ" cho sẵn các gạch,
// người học chọn chữ ghép đúng trong 4 lựa chọn — logic thuần JS, kiểm thử offline được.

export const BLOCKS = [
  { id: 'nu', char: '女', pinyin: 'nǚ', vi: 'phụ nữ', en: 'woman', wordIds: ['ma-ma', 'jie-jie', 'mei-mei', 'nai-nai', 'ni-hao'] },
  { id: 'zi', char: '子', pinyin: 'zǐ', vi: 'đứa trẻ / con', en: 'child', wordIds: ['ni-hao', 'xue-sheng', 'tu-zi', 'hou-zi', 'zhuo-zi', 'yi-zi', 'bi-zi'] },
  { id: 'mu', char: '木', pinyin: 'mù', vi: 'cây / gỗ', en: 'tree / wood', wordIds: ['shu', 'zhuo-zi', 'yi-zi', 'cheng-se', 'cha', 'ping-guo'] },
  { id: 'kou', char: '口', pinyin: 'kǒu', vi: 'miệng', en: 'mouth', wordIds: ['chi', 'he', 'ting', 'wen-ti', 'zui', 'han-yu'] },
  { id: 'ri', char: '日', pinyin: 'rì', vi: 'mặt trời / ngày', en: 'sun / day', wordIds: ['tai-yang', 'ming-tian', 'zao-shang', 'wan-shang', 'zuo-tian', 'ping-guo', 'xiang-jiao', 'xing-xing'] },
  { id: 'yue', char: '月', pinyin: 'yuè', vi: 'mặt trăng / tháng', en: 'moon / month', wordIds: ['yue-liang', 'yue', 'ming-tian', 'jiao', 'yao-shi'] },
  { id: 'shui', char: '氵', pinyin: 'shuǐ', vi: 'nước (bộ ba chấm thủy)', en: 'water (three-drop radical)', wordIds: ['shui', 'han-yu', 'mei-guan-xi'] },
  { id: 'yan', char: '言', pinyin: 'yán', vi: 'lời nói', en: 'speech / words', wordIds: ['qing', 'shuo', 'du', 'ke', 'han-yu', 'dian-hua', 'xie-xie', 'kao-shi'] },
  { id: 'quan', char: '犭', pinyin: 'quǎn', vi: 'loài thú (bộ khuyển)', en: 'animal (dog radical)', wordIds: ['gou', 'mao', 'zhu', 'hou-zi'] },
  { id: 'si', char: '纟', pinyin: 'sī', vi: 'sợi tơ', en: 'silk thread', wordIds: ['hong-se', 'lv-se', 'zi-se'] },
  { id: 'cao', char: '艹', pinyin: 'cǎo', vi: 'cỏ / cây cỏ', en: 'grass / plant', wordIds: ['hua', 'lan-se', 'cha', 'mao'] },
  { id: 'jin', char: '钅', pinyin: 'jīn', vi: 'kim loại', en: 'metal', wordIds: ['yao-shi'] },
  { id: 'zu', char: '足', pinyin: 'zú', vi: 'bàn chân', en: 'foot', wordIds: ['pao'] },
  { id: 'mu-eye', char: '目', pinyin: 'mù', vi: 'con mắt', en: 'eye', wordIds: ['yan-jing', 'kan', 'shui-jiao'] },
  { id: 'shou', char: '手', pinyin: 'shǒu', vi: 'bàn tay', en: 'hand', wordIds: ['shou', 'kan'] },
  { id: 'xin', char: '心', pinyin: 'xīn', vi: 'trái tim / lòng', en: 'heart', wordIds: ['xin'] },
  { id: 'ren', char: '亻', pinyin: 'rén', vi: 'người (đứng bên trái)', en: 'person (standing radical)', wordIds: ['ni', 'shen-ti', 'zuo-ye'] },
  { id: 'ma', char: '马', pinyin: 'mǎ', vi: 'ngựa', en: 'horse', wordIds: ['ma', 'ma-ma'] },
  { id: 'niao', char: '鸟', pinyin: 'niǎo', vi: 'chim', en: 'bird', wordIds: ['niao', 'ji-dan'] },
  { id: 'yu-rain', char: '雨', pinyin: 'yǔ', vi: 'mưa', en: 'rain', wordIds: ['yu-rain', 'xue', 'yu-san'] },
  { id: 'fu', char: '父', pinyin: 'fù', vi: 'bố / cha', en: 'father', wordIds: ['ba-ba', 'ye-ye'] },
  { id: 'zhu-bamboo', char: '竹', pinyin: 'zhú', vi: 'tre', en: 'bamboo', wordIds: ['bi'] },
  { id: 'he', char: '禾', pinyin: 'hé', vi: 'lúa / ngũ cốc', en: 'grain / rice plant', wordIds: ['xiang-jiao', 'nian'] },
  { id: 'mian-roof', char: '宀', pinyin: 'mián', vi: 'mái nhà', en: 'roof', wordIds: ['jia', 'xie'] },
  { id: 'men', char: '门', pinyin: 'mén', vi: 'cửa', en: 'door', wordIds: ['men', 'wen-ti'] },
  { id: 'huo', char: '火', pinyin: 'huǒ', vi: 'lửa', en: 'fire', wordIds: ['hui-se', 'xiong-mao', 'dian', 'hei-se'] },
  { id: 'shi-pig', char: '豕', pinyin: 'shǐ', vi: 'con lợn', en: 'pig', wordIds: ['jia'] },
  { id: 'you', char: '又', pinyin: 'yòu', vi: 'bàn tay phải / lại', en: 'right hand / again', wordIds: ['peng-you', 'han-yu', 'ji-dan'] },
  { id: 'shi', char: '十', pinyin: 'shí', vi: 'mười / chữ thập', en: 'ten / cross', wordIds: ['shi10', 'zao-shang'] },
];

// Chữ ghép: các gạch (parts) ghép thành chữ của một từ trong app (wordId).
// noteVi/noteEn: câu giải thích cách ghép (tự soạn).
export const COMPOUNDS = [
  { id: 'cp-hao', wordId: 'ni-hao', hanzi: '好', parts: ['nu', 'zi'], noteVi: '女 (phụ nữ) + 子 (đứa trẻ): mẹ ôm con là “tốt”.', noteEn: '女 (woman) + 子 (child): a mother holding her child means “good”.' },
  { id: 'cp-ming', wordId: 'ming-tian', hanzi: '明', parts: ['ri', 'yue'], noteVi: '日 (mặt trời) + 月 (mặt trăng): hai nguồn sáng ghép lại là “sáng”.', noteEn: '日 (sun) + 月 (moon): two lights together mean “bright”.' },
  { id: 'cp-kan', wordId: 'kan', hanzi: '看', parts: ['shou', 'mu-eye'], noteVi: '手 (tay) trên 目 (mắt): tay che trên mắt để nhìn xa.', noteEn: '手 (hand) over 目 (eye): a hand shading the eye to look far.' },
  { id: 'cp-jia', wordId: 'jia', hanzi: '家', parts: ['mian-roof', 'shi-pig'], noteVi: '宀 (mái nhà) + 豕 (con lợn): xưa nhà có lợn là ấm no.', noteEn: '宀 (roof) + 豕 (pig): long ago, a house with a pig meant a good home.' },
  { id: 'cp-ma', wordId: 'ma-ma', hanzi: '妈', parts: ['nu', 'ma'], noteVi: '女 (phụ nữ) + 马 (ngựa, đọc “ma”): người phụ nữ trong nhà là mẹ.', noteEn: '女 (woman) + 马 (horse, read “ma”): the woman of the house is mom.' },
  { id: 'cp-yu', wordId: 'han-yu', hanzi: '语', parts: ['yan', 'kou'], noteVi: '言 (lời nói) + 口 (miệng): lời thốt ra từ miệng là ngôn ngữ.', noteEn: '言 (speech) + 口 (mouth): words from the mouth make language.' },
  { id: 'cp-wen', wordId: 'wen-ti', hanzi: '问', parts: ['men', 'kou'], noteVi: '门 (cửa) + 口 (miệng): mở miệng ở cửa để hỏi.', noteEn: '门 (door) + 口 (mouth): opening your mouth at the door to ask.' },
  { id: 'cp-mao', wordId: 'mao', hanzi: '猫', parts: ['quan', 'cao'], noteVi: '犭 (loài thú) + 艹 (cỏ, trong 苗 “miao” như tiếng mèo kêu): con mèo.', noteEn: '犭 (animal) + 艹 (grass, in 苗 “miao” like a meow): the cat.' },
  { id: 'cp-cha', wordId: 'cha', hanzi: '茶', parts: ['cao', 'ren', 'mu'], noteVi: '艹 (lá) + 人 (người) + 木 (cây): người hái lá trên cây pha trà.', noteEn: '艹 (leaf) + 人 (person) + 木 (tree): a person picking leaves from a tree for tea.' },
  { id: 'cp-guo', wordId: 'ping-guo', hanzi: '果', parts: ['ri', 'mu'], noteVi: '日 (quả tròn) trên 木 (cây): quả trên cây.', noteEn: '日 (round fruit) on 木 (tree): fruit on a tree.' },
  { id: 'cp-xiang', wordId: 'xiang-jiao', hanzi: '香', parts: ['he', 'ri'], noteVi: '禾 (lúa) + 日 (nắng): lúa chín dưới nắng tỏa hương thơm.', noteEn: '禾 (grain) + 日 (sun): ripe grain under the sun smells fragrant.' },
  { id: 'cp-han', wordId: 'han-yu', hanzi: '汉', parts: ['shui', 'you'], noteVi: '氵 (nước) + 又 (bàn tay): chữ Hán — tiếng của người Hán.', noteEn: '氵 (water) + 又 (hand): Han — the language of the Han people.' },
  { id: 'cp-ti', wordId: 'shen-ti', hanzi: '体', parts: ['ren', 'mu'], noteVi: '亻 (người) + 木 (cây, trong 本 “gốc”): gốc rễ của người là cơ thể.', noteEn: '亻 (person) + 木 (tree, in 本 “root”): the root of a person is the body.' },
  { id: 'cp-ji', wordId: 'ji-dan', hanzi: '鸡', parts: ['you', 'niao'], noteVi: '又 (bàn tay) + 鸟 (chim): con chim người nuôi trong tay là gà.', noteEn: '又 (hand) + 鸟 (bird): the bird people keep by hand is the chicken.' },
  { id: 'cp-yao', wordId: 'yao-shi', hanzi: '钥', parts: ['jin', 'yue'], noteVi: '钅 (kim loại) + 月 (trăng): vật kim loại hình trăng khuyết là chìa khóa.', noteEn: '钅 (metal) + 月 (moon): a crescent-shaped metal thing is a key.' },
  { id: 'cp-ke', wordId: 'ke', hanzi: '课', parts: ['yan', 'ri', 'mu'], noteVi: '言 (lời nói) + 果 (quả: 日 trên 木): lời giảng kết trái thành bài học.', noteEn: '言 (speech) + 果 (fruit: 日 on 木): spoken words bear fruit as a lesson.' },
  { id: 'cp-zao', wordId: 'zao-shang', hanzi: '早', parts: ['ri', 'shi'], noteVi: '日 (mặt trời) trên 十 (chữ thập): mặt trời vừa nhô lên là buổi sáng sớm.', noteEn: '日 (sun) over 十 (cross): the sun just rising means early morning.' },
];

export function blockById(id) {
  return BLOCKS.find((b) => b.id === id) || null;
}

export function blockMeaning(block, lang) {
  if (lang === 'en') return block.en;
  return block.vi;
}

export function compoundNote(compound, lang) {
  if (lang === 'en') return compound.noteEn;
  return compound.noteVi;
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

// Một câu trò chơi ghép chữ: cho các gạch, chọn chữ ghép đúng trong 4 lựa chọn.
export function makeBlockQuestion(compound, rand) {
  const others = COMPOUNDS.filter((c) => c.id !== compound.id);
  const distractors = shuffle(others, rand).slice(0, 3);
  const options = shuffle([compound].concat(distractors), rand);
  return {
    compoundId: compound.id,
    wordId: compound.wordId,
    hanzi: compound.hanzi,
    parts: compound.parts.slice(),
    options: options.map((c) => ({ id: c.id, hanzi: c.hanzi, wordId: c.wordId })),
    answerId: compound.id,
  };
}

// Một lượt trò chơi ghép chữ gồm count câu, không trùng chữ ghép.
export function makeBlockGame(count, rand) {
  const n = Math.min(count || 8, COMPOUNDS.length);
  return shuffle(COMPOUNDS, rand).slice(0, n).map((c) => makeBlockQuestion(c, rand));
}
