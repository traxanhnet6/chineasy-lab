// Học qua câu chuyện (story): truyện ngắn tự soạn nối các từ vựng đã học thành mạch truyện.
// Mỗi câu có chữ Hán + Pinyin + dịch tiếng Việt + dịch tiếng Anh, kèm danh sách id từ vựng
// xuất hiện trong câu (wordIds) để chạm vào nghe + xem nghĩa. Nội dung hoàn toàn tự soạn,
// không dùng truyện/nội dung của Chineasy. Tiếng Trung/Hàn/Nhật tạm hiện bản tiếng Việt
// (giống gợi nhớ), phát triển sau.

export const STORIES = [
  {
    id: 'buoi-sang',
    titleVi: 'Buổi sáng của Tiểu Minh',
    titleEn: "Xiao Ming's Morning",
    level: 1,
    sentences: [
      {
        zh: '早上，太阳出来了。', pinyin: 'Zǎoshang, tàiyáng chūlái le.',
        vi: 'Buổi sáng, mặt trời đã mọc.', en: 'In the morning, the sun came out.',
        wordIds: ['zao-shang', 'tai-yang'],
      },
      {
        zh: '妈妈说：“早上好！”', pinyin: 'Māma shuō: “Zǎoshang hǎo!”',
        vi: 'Mẹ nói: “Chào buổi sáng!”', en: 'Mom said: “Good morning!”',
        wordIds: ['ma-ma', 'shuo', 'zao-shang'],
      },
      {
        zh: '我喝牛奶，吃面包。', pinyin: 'Wǒ hē niúnǎi, chī miànbāo.',
        vi: 'Tôi uống sữa bò, ăn bánh mì.', en: 'I drink milk and eat bread.',
        wordIds: ['wo', 'he', 'niu-nai', 'chi', 'mian-bao'],
      },
      {
        zh: '八点，我去学校。', pinyin: 'Bā diǎn, wǒ qù xuéxiào.',
        vi: 'Tám giờ, tôi đi đến trường.', en: 'At eight o’clock, I go to school.',
        wordIds: ['ba', 'dian', 'wo', 'xue-xiao'],
      },
      {
        zh: '老师说：“你好！”', pinyin: 'Lǎoshī shuō: “Nǐ hǎo!”',
        vi: 'Giáo viên nói: “Xin chào!”', en: 'The teacher said: “Hello!”',
        wordIds: ['lao-shi', 'shuo', 'ni-hao'],
      },
      {
        zh: '今天我很高兴。', pinyin: 'Jīntiān wǒ hěn gāoxìng.',
        vi: 'Hôm nay tôi rất vui.', en: 'Today I am very happy.',
        wordIds: ['jin-tian', 'wo', 'xin'],
      },
    ],
  },
  {
    id: 'meo-nho',
    titleVi: 'Con mèo nhỏ',
    titleEn: 'The Little Cat',
    level: 1,
    sentences: [
      {
        zh: '我家有一只小猫。', pinyin: 'Wǒ jiā yǒu yì zhī xiǎo māo.',
        vi: 'Nhà tôi có một con mèo nhỏ.', en: 'My home has a little cat.',
        wordIds: ['wo', 'jia', 'yi', 'mao'],
      },
      {
        zh: '小猫喜欢吃鱼。', pinyin: 'Xiǎo māo xǐhuan chī yú.',
        vi: 'Mèo nhỏ thích ăn cá.', en: 'The little cat likes to eat fish.',
        wordIds: ['mao', 'chi', 'yu'],
      },
      {
        zh: '它也喝牛奶。', pinyin: 'Tā yě hē niúnǎi.',
        vi: 'Nó cũng uống sữa bò.', en: 'It also drinks milk.',
        wordIds: ['he', 'niu-nai'],
      },
      {
        zh: '小猫看鸟。', pinyin: 'Xiǎo māo kàn niǎo.',
        vi: 'Mèo nhỏ nhìn chim.', en: 'The little cat watches a bird.',
        wordIds: ['mao', 'kan', 'niao'],
      },
      {
        zh: '晚上，小猫睡觉。', pinyin: 'Wǎnshang, xiǎo māo shuìjiào.',
        vi: 'Buổi tối, mèo nhỏ ngủ.', en: 'At night, the little cat sleeps.',
        wordIds: ['wan-shang', 'mao', 'shui-jiao'],
      },
      {
        zh: '小猫是我的朋友。', pinyin: 'Xiǎo māo shì wǒ de péngyou.',
        vi: 'Mèo nhỏ là bạn của tôi.', en: 'The little cat is my friend.',
        wordIds: ['mao', 'shi', 'wo', 'peng-you'],
      },
    ],
  },
  {
    id: 'di-cho',
    titleVi: 'Đi chợ với mẹ',
    titleEn: 'Going to the Market with Mom',
    level: 2,
    sentences: [
      {
        zh: '今天我和妈妈去买东西。', pinyin: 'Jīntiān wǒ hé māma qù mǎi dōngxi.',
        vi: 'Hôm nay tôi và mẹ đi mua đồ.', en: 'Today Mom and I go shopping.',
        wordIds: ['jin-tian', 'wo', 'ma-ma'],
      },
      {
        zh: '妈妈买苹果和香蕉。', pinyin: 'Māma mǎi píngguǒ hé xiāngjiāo.',
        vi: 'Mẹ mua táo và chuối.', en: 'Mom buys apples and bananas.',
        wordIds: ['ma-ma', 'ping-guo', 'xiang-jiao'],
      },
      {
        zh: '我买鱼和鸡蛋。', pinyin: 'Wǒ mǎi yú hé jīdàn.',
        vi: 'Tôi mua cá và trứng gà.', en: 'I buy fish and eggs.',
        wordIds: ['wo', 'yu', 'ji-dan'],
      },
      {
        zh: '爸爸喜欢喝茶。', pinyin: 'Bàba xǐhuan hē chá.',
        vi: 'Bố thích uống trà.', en: 'Dad likes to drink tea.',
        wordIds: ['ba-ba', 'he', 'cha'],
      },
      {
        zh: '我们买了茶。', pinyin: 'Wǒmen mǎi le chá.',
        vi: 'Chúng tôi đã mua trà.', en: 'We bought tea.',
        wordIds: ['cha'],
      },
      {
        zh: '回家吃米饭！', pinyin: 'Huí jiā chī mǐfàn!',
        vi: 'Về nhà ăn cơm thôi!', en: 'Let’s go home and eat rice!',
        wordIds: ['jia', 'chi', 'mi-fan'],
      },
    ],
  },
  {
    id: 'ngay-mua',
    titleVi: 'Ngày mưa',
    titleEn: 'A Rainy Day',
    level: 2,
    sentences: [
      {
        zh: '今天下雨了。', pinyin: 'Jīntiān xià yǔ le.',
        vi: 'Hôm nay trời mưa rồi.', en: 'It is raining today.',
        wordIds: ['jin-tian', 'yu-rain'],
      },
      {
        zh: '天上有云，风很大。', pinyin: 'Tiān shàng yǒu yún, fēng hěn dà.',
        vi: 'Trên trời có mây, gió rất to.', en: 'There are clouds in the sky, and the wind is strong.',
        wordIds: ['yun', 'feng'],
      },
      {
        zh: '我带雨伞去学校。', pinyin: 'Wǒ dài yǔsǎn qù xuéxiào.',
        vi: 'Tôi mang ô đến trường.', en: 'I take an umbrella to school.',
        wordIds: ['wo', 'yu-san', 'xue-xiao'],
      },
      {
        zh: '小狗在家睡觉。', pinyin: 'Xiǎogǒu zài jiā shuìjiào.',
        vi: 'Chó nhỏ ngủ ở nhà.', en: 'The little dog sleeps at home.',
        wordIds: ['gou', 'jia', 'shui-jiao'],
      },
      {
        zh: '晚上，我在家看书。', pinyin: 'Wǎnshang, wǒ zài jiā kàn shū.',
        vi: 'Buổi tối, tôi đọc sách ở nhà.', en: 'In the evening, I read a book at home.',
        wordIds: ['wan-shang', 'wo', 'jia', 'kan', 'shu-book'],
      },
      {
        zh: '我喝一杯热茶。', pinyin: 'Wǒ hē yì bēi rè chá.',
        vi: 'Tôi uống một tách trà nóng.', en: 'I drink a cup of hot tea.',
        wordIds: ['wo', 'he', 'yi', 'cha'],
      },
    ],
  },
  {
    id: 'gia-dinh-toi',
    titleVi: 'Gia đình tôi',
    titleEn: 'My Family',
    level: 3,
    sentences: [
      {
        zh: '我家有七口人。', pinyin: 'Wǒ jiā yǒu qī kǒu rén.',
        vi: 'Nhà tôi có bảy người.', en: 'There are seven people in my family.',
        wordIds: ['wo', 'jia', 'qi'],
      },
      {
        zh: '爷爷和奶奶身体很好。', pinyin: 'Yéye hé nǎinai shēntǐ hěn hǎo.',
        vi: 'Ông nội và bà nội sức khỏe rất tốt.', en: 'Grandpa and Grandma are in good health.',
        wordIds: ['ye-ye', 'nai-nai', 'shen-ti'],
      },
      {
        zh: '爸爸在看书，妈妈在做饭。', pinyin: 'Bàba zài kàn shū, māma zài zuò fàn.',
        vi: 'Bố đang đọc sách, mẹ đang nấu cơm.', en: 'Dad is reading a book, Mom is cooking.',
        wordIds: ['ba-ba', 'kan', 'shu-book', 'ma-ma', 'mi-fan'],
      },
      {
        zh: '哥哥跑得很快。', pinyin: 'Gēge pǎo de hěn kuài.',
        vi: 'Anh trai chạy rất nhanh.', en: 'My older brother runs very fast.',
        wordIds: ['ge-ge', 'pao'],
      },
      {
        zh: '姐姐喜欢花。', pinyin: 'Jiějie xǐhuan huā.',
        vi: 'Chị gái thích hoa.', en: 'My older sister likes flowers.',
        wordIds: ['jie-jie', 'hua'],
      },
      {
        zh: '弟弟和妹妹是好朋友。', pinyin: 'Dìdi hé mèimei shì hǎo péngyou.',
        vi: 'Em trai và em gái là bạn tốt.', en: 'My younger brother and sister are good friends.',
        wordIds: ['di-di', 'mei-mei', 'shi', 'peng-you'],
      },
    ],
  },
  {
    id: 'o-truong',
    titleVi: 'Ở trường học',
    titleEn: 'At School',
    level: 3,
    sentences: [
      {
        zh: '我是学生，我学习汉语。', pinyin: 'Wǒ shì xuésheng, wǒ xuéxí Hànyǔ.',
        vi: 'Tôi là học sinh, tôi học tiếng Hán.', en: 'I am a student, I study Chinese.',
        wordIds: ['wo', 'shi', 'xue-sheng', 'han-yu'],
      },
      {
        zh: '老师教我们汉语。', pinyin: 'Lǎoshī jiāo wǒmen Hànyǔ.',
        vi: 'Giáo viên dạy chúng tôi tiếng Hán.', en: 'The teacher teaches us Chinese.',
        wordIds: ['lao-shi', 'han-yu'],
      },
      {
        zh: '我用笔写汉字。', pinyin: 'Wǒ yòng bǐ xiě Hànzì.',
        vi: 'Tôi dùng bút viết chữ Hán.', en: 'I use a pen to write Chinese characters.',
        wordIds: ['wo', 'bi', 'xie'],
      },
      {
        zh: '我有一个问题。', pinyin: 'Wǒ yǒu yí gè wèntí.',
        vi: 'Tôi có một câu hỏi.', en: 'I have a question.',
        wordIds: ['wo', 'yi', 'wen-ti'],
      },
      {
        zh: '老师说：“没关系。”', pinyin: 'Lǎoshī shuō: “Méi guānxi.”',
        vi: 'Giáo viên nói: “Không sao đâu.”', en: 'The teacher said: “It’s okay.”',
        wordIds: ['lao-shi', 'shuo', 'mei-guan-xi'],
      },
      {
        zh: '明天有考试，我做作业。', pinyin: 'Míngtiān yǒu kǎoshì, wǒ zuò zuòyè.',
        vi: 'Ngày mai có kỳ thi, tôi làm bài tập.', en: 'Tomorrow there is an exam, I do my homework.',
        wordIds: ['ming-tian', 'kao-shi', 'wo', 'zuo-ye'],
      },
    ],
  },
];

// Danh sách id từ vựng duy nhất của một truyện (giữ thứ tự xuất hiện).
export function storyWordIds(story) {
  const seen = {};
  const out = [];
  (story.sentences || []).forEach((s) => {
    (s.wordIds || []).forEach((id) => {
      if (!seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    });
  });
  return out;
}

export function storyById(id) {
  return STORIES.find((s) => s.id === id) || null;
}

export function storyTitle(story, lang) {
  if (lang === 'en') return story.titleEn;
  return story.titleVi;
}

export function sentenceText(sentence, lang) {
  if (lang === 'en') return sentence.en;
  return sentence.vi;
}
