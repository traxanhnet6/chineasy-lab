// Học qua câu chuyện (story): truyện ngắn tự soạn nối các từ vựng đã học thành mạch truyện.
// Mỗi câu có chữ Hán + Pinyin + dịch tiếng Việt + dịch tiếng Anh, kèm danh sách id từ vựng
// xuất hiện trong câu (wordIds) để chạm vào nghe + xem nghĩa. Nội dung hoàn toàn tự soạn,
// không dùng truyện/nội dung của Chineasy. Tiếng Trung/Hàn/Nhật tạm hiện bản tiếng Việt
// (giống gợi nhớ), phát triển sau.
//
// Truyện tương tác (v1.16): mỗi truyện có thêm questions — câu hỏi hiểu bài cuối truyện
// (hỏi + 3 lựa chọn, tiếng Việt + tiếng Anh), answer là chỉ số lựa chọn đúng.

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
    questions: [
      {
        qVi: 'Buổi sáng, Tiểu Minh ăn và uống gì?', qEn: 'In the morning, what does Xiao Ming eat and drink?',
        optionsVi: ['Sữa bò và bánh mì', 'Trà và cơm', 'Cá và trứng'], optionsEn: ['Milk and bread', 'Tea and rice', 'Fish and eggs'],
        answer: 0,
      },
      {
        qVi: 'Mấy giờ Tiểu Minh đi đến trường?', qEn: 'At what time does Xiao Ming go to school?',
        optionsVi: ['Bảy giờ', 'Tám giờ', 'Chín giờ'], optionsEn: ['Seven o’clock', 'Eight o’clock', 'Nine o’clock'],
        answer: 1,
      },
      {
        qVi: 'Hôm nay Tiểu Minh cảm thấy thế nào?', qEn: 'How does Xiao Ming feel today?',
        optionsVi: ['Rất mệt', 'Rất buồn', 'Rất vui'], optionsEn: ['Very tired', 'Very sad', 'Very happy'],
        answer: 2,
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
    questions: [
      {
        qVi: 'Mèo nhỏ thích ăn gì?', qEn: 'What does the little cat like to eat?',
        optionsVi: ['Cá', 'Bánh mì', 'Táo'], optionsEn: ['Fish', 'Bread', 'Apples'],
        answer: 0,
      },
      {
        qVi: 'Mèo nhỏ nhìn con gì?', qEn: 'What does the little cat watch?',
        optionsVi: ['Con chó', 'Con chim', 'Con ngựa'], optionsEn: ['A dog', 'A bird', 'A horse'],
        answer: 1,
      },
      {
        qVi: 'Buổi tối mèo nhỏ làm gì?', qEn: 'What does the little cat do at night?',
        optionsVi: ['Đi học', 'Uống trà', 'Ngủ'], optionsEn: ['Goes to school', 'Drinks tea', 'Sleeps'],
        answer: 2,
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
    questions: [
      {
        qVi: 'Mẹ mua những quả gì?', qEn: 'What fruit does Mom buy?',
        optionsVi: ['Táo và chuối', 'Cam và nho', 'Dưa hấu và lê'], optionsEn: ['Apples and bananas', 'Oranges and grapes', 'Watermelon and pears'],
        answer: 0,
      },
      {
        qVi: 'Tôi mua gì ở chợ?', qEn: 'What do I buy at the market?',
        optionsVi: ['Sữa và bánh mì', 'Cá và trứng gà', 'Trà và cơm'], optionsEn: ['Milk and bread', 'Fish and eggs', 'Tea and rice'],
        answer: 1,
      },
      {
        qVi: 'Bố thích uống gì?', qEn: 'What does Dad like to drink?',
        optionsVi: ['Sữa bò', 'Nước', 'Trà'], optionsEn: ['Milk', 'Water', 'Tea'],
        answer: 2,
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
    questions: [
      {
        qVi: 'Hôm nay thời tiết thế nào?', qEn: 'What is the weather like today?',
        optionsVi: ['Nắng to', 'Mưa và gió to', 'Có tuyết'], optionsEn: ['Very sunny', 'Rainy and windy', 'Snowy'],
        answer: 1,
      },
      {
        qVi: 'Tôi mang gì đến trường?', qEn: 'What do I take to school?',
        optionsVi: ['Ô', 'Sách', 'Mèo'], optionsEn: ['An umbrella', 'A book', 'A cat'],
        answer: 0,
      },
      {
        qVi: 'Buổi tối tôi làm gì ở nhà?', qEn: 'What do I do at home in the evening?',
        optionsVi: ['Ngủ sớm', 'Đi chợ', 'Đọc sách và uống trà nóng'], optionsEn: ['Sleep early', 'Go to the market', 'Read a book and drink hot tea'],
        answer: 2,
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
    questions: [
      {
        qVi: 'Nhà tôi có mấy người?', qEn: 'How many people are in my family?',
        optionsVi: ['Năm người', 'Sáu người', 'Bảy người'], optionsEn: ['Five', 'Six', 'Seven'],
        answer: 2,
      },
      {
        qVi: 'Bố và mẹ đang làm gì?', qEn: 'What are Dad and Mom doing?',
        optionsVi: ['Bố đọc sách, mẹ nấu cơm', 'Bố nấu cơm, mẹ đọc sách', 'Cả hai đi chợ'], optionsEn: ['Dad reads, Mom cooks', 'Dad cooks, Mom reads', 'Both go to the market'],
        answer: 0,
      },
      {
        qVi: 'Chị gái thích gì?', qEn: 'What does my older sister like?',
        optionsVi: ['Chạy nhanh', 'Hoa', 'Đọc sách'], optionsEn: ['Running fast', 'Flowers', 'Reading books'],
        answer: 1,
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
    questions: [
      {
        qVi: 'Tôi học tiếng gì ở trường?', qEn: 'What language do I study at school?',
        optionsVi: ['Tiếng Anh', 'Tiếng Hán', 'Tiếng Hàn'], optionsEn: ['English', 'Chinese', 'Korean'],
        answer: 1,
      },
      {
        qVi: 'Tôi dùng gì để viết chữ Hán?', qEn: 'What do I use to write Chinese characters?',
        optionsVi: ['Bút', 'Điện thoại', 'Thước'], optionsEn: ['A pen', 'A phone', 'A ruler'],
        answer: 0,
      },
      {
        qVi: 'Ngày mai có gì?', qEn: 'What is there tomorrow?',
        optionsVi: ['Ngày nghỉ', 'Đi chợ', 'Kỳ thi'], optionsEn: ['A holiday', 'A market trip', 'An exam'],
        answer: 2,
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

// Câu hỏi hiểu bài theo ngôn ngữ: tiếng Anh dùng bản en, các tiếng khác tạm dùng tiếng Việt.
export function questionText(question, lang) {
  if (lang === 'en') return question.qEn;
  return question.qVi;
}

export function questionOptions(question, lang) {
  if (lang === 'en') return question.optionsEn;
  return question.optionsVi;
}

// Chấm câu hỏi hiểu bài: answers là mảng chỉ số lựa chọn đã chọn.
export function scoreStoryQuestions(story, answers) {
  const qs = (story && story.questions) || [];
  let correct = 0;
  qs.forEach((q, i) => {
    if (answers && answers[i] === q.answer) correct += 1;
  });
  return { correct, total: qs.length };
}
