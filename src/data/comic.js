// Thẻ học theo tranh truyện tranh (mới v1.24, nâng cấp v1.34) — tự soạn nguyên bản.
// Mỗi truyện tranh ngắn gồm nhiều khung tranh (icon có sẵn trong app) + lời thoại
// ngắn gắn từ vựng, có cấp HSK và người nói từng khung. Người học đọc theo khung,
// chạm từ để nghe và tra nghĩa, cuối truyện có bài tập điền từ còn thiếu.
// Nội dung hoàn toàn tự soạn, không dùng truyện tranh của app khác.

export const COMICS = [
  {
    id: 'meo-bat-ca',
    hsk: 1,
    titleZh: '小猫抓鱼',
    titleVi: 'Mèo con bắt cá', titleEn: 'The Kitten Catches a Fish',
    cover: { color: '#F4A259', icon: 'cat' },
    panels: [
      { icon: 'cat', speaker: '旁白', zh: '小猫看见一条鱼。', pinyin: 'Xiǎo māo kànjiàn yì tiáo yú.', vi: 'Mèo con nhìn thấy một con cá.', en: 'The kitten sees a fish.', wordIds: ['mao', 'yu'] },
      { icon: 'fish', speaker: '旁白', zh: '鱼在水里游。', pinyin: 'Yú zài shuǐ lǐ yóu.', vi: 'Cá bơi trong nước.', en: 'The fish swims in the water.', wordIds: ['yu', 'shui'] },
      { icon: 'cat', speaker: '小猫', zh: '小猫跳进水里！', pinyin: 'Xiǎo māo tiào jìn shuǐ lǐ!', vi: 'Mèo con nhảy xuống nước!', en: 'The kitten jumps into the water!', wordIds: ['shui'] },
      { icon: 'fish', speaker: '旁白', zh: '鱼跑了，小猫很生气。', pinyin: 'Yú pǎo le, xiǎo māo hěn shēngqì.', vi: 'Cá chạy mất, mèo con rất tức.', en: 'The fish escapes, the kitten is angry.', wordIds: ['yu', 'sheng-qi'] },
      { icon: 'cat', speaker: '妈妈', zh: '妈妈说：“下次要快一点儿。”', pinyin: 'Māma shuō: “Xià cì yào kuài yìdiǎnr.”', vi: 'Mẹ nói: “Lần sau phải nhanh hơn.”', en: 'Mom says: “Be faster next time.”', wordIds: ['ma-ma'] },
    ],
    quiz: { blankZh: '小猫看见一条＿＿。', answerWordId: 'yu', optionsWordIds: ['yu', 'gou', 'mao', 'niao'] },
  },
  {
    id: 'di-hoc-muon',
    hsk: 1,
    titleZh: '上学迟到',
    titleVi: 'Đi học muộn', titleEn: 'Late for School',
    cover: { color: '#6FB7A5', icon: 'clock' },
    panels: [
      { icon: 'bed', speaker: '旁白', zh: '小明睡过头了。', pinyin: 'Xiǎo Míng shuì guò tóu le.', vi: 'Tiểu Minh ngủ quên.', en: 'Xiaoming oversleeps.', wordIds: ['shui-jiao'] },
      { icon: 'clock', speaker: '小明', zh: '已经七点半了！', pinyin: 'Yǐjīng qī diǎn bàn le!', vi: 'Đã bảy giờ rưỡi rồi!', en: 'It is already half past seven!', wordIds: ['yi-jing'] },
      { icon: 'run', speaker: '旁白', zh: '他跑着去学校。', pinyin: 'Tā pǎo zhe qù xuéxiào.', vi: 'Cậu chạy đến trường.', en: 'He runs to school.', wordIds: ['xue-xiao'] },
      { icon: 'school', speaker: '老师', zh: '老师说：“下次早一点儿起床。”', pinyin: 'Lǎoshī shuō: “Xià cì zǎo yìdiǎnr qǐ chuáng.”', vi: 'Cô giáo nói: “Lần sau dậy sớm hơn nhé.”', en: 'The teacher says: “Get up earlier next time.”', wordIds: ['lao-shi'] },
      { icon: 'sun', speaker: '小明', zh: '小明说：“对不起！”', pinyin: 'Xiǎo Míng shuō: “Duìbuqǐ!”', vi: 'Tiểu Minh nói: “Em xin lỗi!”', en: 'Xiaoming says: “Sorry!”', wordIds: [] },
    ],
    quiz: { blankZh: '他跑着去＿＿。', answerWordId: 'xue-xiao', optionsWordIds: ['xue-xiao', 'shang-dian', 'yi-yuan', 'jia'] },
  },
  {
    id: 'chao-buoi-sang',
    hsk: 1,
    titleZh: '早上好',
    titleVi: 'Chào buổi sáng', titleEn: 'Good Morning',
    cover: { color: '#E9C46A', icon: 'sun' },
    panels: [
      { icon: 'sun', speaker: '小明', zh: '早上好，妈妈！', pinyin: 'Zǎoshang hǎo, māma!', vi: 'Chào buổi sáng, mẹ ơi!', en: 'Good morning, Mom!', wordIds: ['zao-shang', 'ma-ma'] },
      { icon: 'milk', speaker: '妈妈', zh: '早上好。快吃早饭吧。', pinyin: 'Zǎoshang hǎo. Kuài chī zǎofàn ba.', vi: 'Chào buổi sáng. Mau ăn sáng đi con.', en: 'Good morning. Come and have breakfast.', wordIds: ['zao-shang', 'chi'] },
      { icon: 'bread', speaker: '小明', zh: '我喝牛奶，吃面包。', pinyin: 'Wǒ hē niúnǎi, chī miànbāo.', vi: 'Con uống sữa, ăn bánh mì.', en: 'I drink milk and eat bread.', wordIds: ['niu-nai', 'mian-bao', 'he', 'chi'] },
      { icon: 'school', speaker: '小明', zh: '我去学校了。再见！', pinyin: 'Wǒ qù xuéxiào le. Zàijiàn!', vi: 'Con đi học đây. Tạm biệt mẹ!', en: 'I am going to school. Goodbye!', wordIds: ['xue-xiao', 'zai-jian'] },
      { icon: 'friends', speaker: '小红', zh: '你好！我们一起去学校吧。', pinyin: 'Nǐ hǎo! Wǒmen yìqǐ qù xuéxiào ba.', vi: 'Chào bạn! Chúng mình cùng đi học nhé.', en: 'Hello! Let us go to school together.', wordIds: ['ni-hao', 'xue-xiao'] },
    ],
    quiz: { blankZh: '我喝＿＿，吃面包。', answerWordId: 'niu-nai', optionsWordIds: ['niu-nai', 'shui', 'cha', 'ping-guo'] },
  },
  {
    id: 'cho-va-xuong',
    hsk: 2,
    titleZh: '小狗和骨头',
    titleVi: 'Chó con và khúc xương', titleEn: 'The Puppy and the Bone',
    cover: { color: '#8E7CC3', icon: 'dog' },
    panels: [
      { icon: 'dog', speaker: '旁白', zh: '小狗找到一块骨头。', pinyin: 'Xiǎo gǒu zhǎodào yí kuài gǔtou.', vi: 'Chó con tìm thấy một khúc xương.', en: 'The puppy finds a bone.', wordIds: ['gou'] },
      { icon: 'dog', speaker: '旁白', zh: '它很高兴，叼着骨头回家。', pinyin: 'Tā hěn gāoxìng, diāo zhe gǔtou huí jiā.', vi: 'Nó rất vui, ngậm xương về nhà.', en: 'It is happy and carries the bone home.', wordIds: ['gao-xing', 'jia'] },
      { icon: 'bridge', speaker: '旁白', zh: '走过小桥的时候，它看见水里的“狗”。', pinyin: 'Zǒu guò xiǎo qiáo de shíhou, tā kànjiàn shuǐ lǐ de “gǒu”.', vi: 'Khi qua cầu nhỏ, nó thấy “con chó” trong nước.', en: 'Crossing a small bridge, it sees a “dog” in the water.', wordIds: ['shui'] },
      { icon: 'dog', speaker: '小狗', zh: '它想抢那块骨头，张开嘴——骨头掉进水里了！', pinyin: 'Tā xiǎng qiǎng nà kuài gǔtou, zhāngkāi zuǐ — gǔtou diào jìn shuǐ lǐ le!', vi: 'Nó muốn giành khúc xương kia, há miệng ra — xương rơi xuống nước!', en: 'It wants that bone, opens its mouth — the bone falls into the water!', wordIds: ['shui'] },
      { icon: 'dog', speaker: '旁白', zh: '小狗明白了：不要贪心。', pinyin: 'Xiǎo gǒu míngbai le: bú yào tānxīn.', vi: 'Chó con hiểu ra: đừng tham lam.', en: 'The puppy learns: do not be greedy.', wordIds: [] },
    ],
    quiz: { blankZh: '小狗找到一块＿＿。', answerWordId: 'gu-tou', optionsWordIds: ['gu-tou', 'yu', 'mian-bao', 'ping-guo'] },
  },
  {
    id: 'di-cho',
    hsk: 2,
    titleZh: '去市场',
    titleVi: 'Đi chợ', titleEn: 'Going to the Market',
    cover: { color: '#E8875B', icon: 'apple' },
    panels: [
      { icon: 'apple', speaker: '妈妈', zh: '我们去市场买水果吧。', pinyin: 'Wǒmen qù shìchǎng mǎi shuǐguǒ ba.', vi: 'Mình đi chợ mua hoa quả nhé.', en: 'Let us go to the market to buy fruit.', wordIds: ['mai', 'shui-guo'] },
      { icon: 'banana', speaker: '小红', zh: '我想吃香蕉，还想吃苹果。', pinyin: 'Wǒ xiǎng chī xiāngjiāo, hái xiǎng chī píngguǒ.', vi: 'Con muốn ăn chuối, còn muốn ăn táo nữa.', en: 'I want to eat bananas and apples.', wordIds: ['xiang-jiao', 'ping-guo', 'chi'] },
      { icon: 'hand', speaker: '妈妈', zh: '苹果多少钱一斤？', pinyin: 'Píngguǒ duōshao qián yì jīn?', vi: 'Táo bao nhiêu tiền một cân?', en: 'How much are the apples per jin?', wordIds: ['ping-guo', 'qian'] },
      { icon: 'person2', speaker: '老板', zh: '五块钱一斤，很便宜。', pinyin: 'Wǔ kuài qián yì jīn, hěn piányi.', vi: 'Năm tệ một cân, rất rẻ.', en: 'Five yuan per jin, very cheap.', wordIds: ['qian', 'pian-yi'] },
      { icon: 'smile', speaker: '小红', zh: '太好了，妈妈，我们买两斤吧！', pinyin: 'Tài hǎo le, māma, wǒmen mǎi liǎng jīn ba!', vi: 'Tuyệt quá mẹ ơi, mình mua hai cân nhé!', en: 'Great, Mom, let us buy two jin!', wordIds: ['ma-ma', 'mai'] },
    ],
    quiz: { blankZh: '我们去市场买＿＿吧。', answerWordId: 'shui-guo', optionsWordIds: ['shui-guo', 'mian-bao', 'niu-nai', 'shu'] },
  },
  {
    id: 'kham-benh',
    hsk: 3,
    titleZh: '看医生',
    titleVi: 'Đi khám bệnh', titleEn: 'Seeing the Doctor',
    cover: { color: '#5B8E7D', icon: 'person' },
    panels: [
      { icon: 'person', speaker: '小王', zh: '我头疼，还有点儿发烧。', pinyin: 'Wǒ tóu téng, hái yǒudiǎnr fāshāo.', vi: 'Tôi đau đầu, còn hơi sốt nữa.', en: 'I have a headache and a slight fever.', wordIds: ['tou'] },
      { icon: 'person2', speaker: '医生', zh: '你感冒了，要多喝水，多休息。', pinyin: 'Nǐ gǎnmào le, yào duō hē shuǐ, duō xiūxi.', vi: 'Bạn bị cảm rồi, phải uống nhiều nước và nghỉ ngơi nhiều.', en: 'You have a cold. Drink more water and rest more.', wordIds: ['he', 'shui', 'xiu-xi'] },
      { icon: 'water', speaker: '小王', zh: '好的，我还要吃药吗？', pinyin: 'Hǎo de, wǒ hái yào chī yào ma?', vi: 'Vâng, tôi có phải uống thuốc không?', en: 'Okay, do I need to take medicine?', wordIds: ['chi'] },
      { icon: 'check', speaker: '医生', zh: '吃三天药就好了。别忘了按时吃。', pinyin: 'Chī sān tiān yào jiù hǎo le. Bié wàng le ànshí chī.', vi: 'Uống thuốc ba ngày là khỏi. Đừng quên uống đúng giờ.', en: 'Take the medicine for three days and you will be fine. Do not forget to take it on time.', wordIds: ['chi'] },
      { icon: 'smile', speaker: '小王', zh: '谢谢医生，我感觉好多了。', pinyin: 'Xièxie yīshēng, wǒ gǎnjué hǎo duō le.', vi: 'Cảm ơn bác sĩ, tôi thấy khỏe hơn nhiều rồi.', en: 'Thank you, doctor. I feel much better.', wordIds: ['xie-xie', 'yi-sheng'] },
    ],
    quiz: { blankZh: '你感冒了，要多喝＿＿，多休息。', answerWordId: 'shui', optionsWordIds: ['shui', 'cha', 'niu-nai', 'ka-fei'] },
  },
  {
    id: 'du-lich-tay-ho',
    hsk: 4,
    titleZh: '西湖之旅',
    titleVi: 'Chuyến đi Tây Hồ', titleEn: 'A Trip to West Lake',
    cover: { color: '#4A6FA5', icon: 'flower' },
    panels: [
      { icon: 'sun', speaker: '小李', zh: '春天到了，我们去西湖旅行吧。', pinyin: 'Chūntiān dào le, wǒmen qù Xīhú lǚxíng ba.', vi: 'Mùa xuân đến rồi, chúng ta đi du lịch Tây Hồ nhé.', en: 'Spring is here. Let us travel to West Lake.', wordIds: ['lv-xing'] },
      { icon: 'flower', speaker: '小张', zh: '西湖边的花都开了，真漂亮！', pinyin: 'Xīhú biān de huā dōu kāi le, zhēn piàoliang!', vi: 'Hoa bên Tây Hồ đều nở rồi, đẹp quá!', en: 'The flowers by West Lake are all in bloom, so beautiful!', wordIds: ['hua', 'piao-liang'] },
      { icon: 'water', speaker: '小李', zh: '我们坐船去湖心岛，怎么样？', pinyin: 'Wǒmen zuò chuán qù húxīndǎo, zěnmeyàng?', vi: 'Chúng ta đi thuyền ra đảo giữa hồ, thế nào?', en: 'How about taking a boat to the island in the middle of the lake?', wordIds: ['zuo'] },
      { icon: 'rain', speaker: '小张', zh: '下雨了，我们先去茶馆喝杯茶吧。', pinyin: 'Xià yǔ le, wǒmen xiān qù cháguǎn hē bēi chá ba.', vi: 'Mưa rồi, chúng ta vào quán trà uống một tách trà trước nhé.', en: 'It is raining. Let us go to a teahouse for a cup of tea first.', wordIds: ['cha', 'he'] },
      { icon: 'moon', speaker: '小李', zh: '雨后的西湖更美了，像一幅画。', pinyin: 'Yǔ hòu de Xīhú gèng měi le, xiàng yì fú huà.', vi: 'Tây Hồ sau mưa còn đẹp hơn, như một bức tranh.', en: 'West Lake after the rain is even more beautiful, like a painting.', wordIds: ['hua'] },
    ],
    quiz: { blankZh: '西湖边的花都开了，真＿＿！', answerWordId: 'piao-liang', optionsWordIds: ['piao-liang', 'gui', 'mang', 'lei'] },
  },
];

export function comicById(id) {
  return COMICS.find((c) => c.id === id) || null;
}

export function comicTitle(comic, lang) {
  if (!comic) return '';
  return lang === 'en' ? comic.titleEn : comic.titleVi;
}

export function comicsByHsk(hsk) {
  return COMICS.filter((c) => c.hsk === hsk);
}

export function comicWordIds(comic) {
  const ids = new Set();
  ((comic && comic.panels) || []).forEach((p) => (p.wordIds || []).forEach((id) => ids.add(id)));
  return [...ids];
}

// Bài tập cuối truyện: điền từ còn thiếu vào câu (1 đúng + 3 nhiễu, chưa xáo trộn —
// màn hình tự xáo trộn khi hiển thị để mỗi lần mở thứ tự khác nhau).
export function comicQuiz(comic) {
  if (!comic || !comic.quiz) return null;
  return comic.quiz;
}

export function checkComicQuiz(comic, pickedWordId) {
  const q = comicQuiz(comic);
  return !!q && pickedWordId === q.answerWordId;
}
