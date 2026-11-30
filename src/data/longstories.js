// Truyện dài theo cấp HSK + truyện nhiều chương (mới v1.24) — tự soạn nguyên bản.
// - LONG_STORIES: truyện đọc dài gắn cấp HSK 1–4, mỗi truyện có nhiều đoạn + câu hỏi đọc hiểu.
// - CHAPTER_STORY: một truyện dài nhiều chương đọc tiếp mỗi ngày, lưu tiến độ chương đã đọc.
// Mỗi câu có wordIds nối tới vocab.js để chạm từ tra nghĩa + nghe phát âm.

export const LONG_STORIES = [
  {
    id: 'cau-be-di-hoc', hsk: 1,
    titleVi: 'Buổi sáng của Tiểu Minh', titleEn: "Xiaoming's Morning",
    paragraphs: [
      { zh: '小明是一个小学生。他每天六点起床。', pinyin: 'Xiǎo Míng shì yí ge xiǎoxuésheng. Tā měi tiān liù diǎn qǐ chuáng.', vi: 'Tiểu Minh là học sinh tiểu học. Mỗi ngày cậu dậy lúc sáu giờ.', en: 'Xiaoming is a primary school student. He gets up at six every day.', wordIds: ['xue-sheng'] },
      { zh: '妈妈做早饭。他吃面包，喝牛奶。', pinyin: 'Māma zuò zǎofàn. Tā chī miànbāo, hē niúnǎi.', vi: 'Mẹ làm bữa sáng. Cậu ăn bánh mì, uống sữa.', en: 'Mom makes breakfast. He eats bread and drinks milk.', wordIds: ['ma-ma', 'mian-bao', 'niu-nai'] },
      { zh: '七点，他去学校。他喜欢学汉语。', pinyin: 'Qī diǎn, tā qù xuéxiào. Tā xǐhuan xué Hànyǔ.', vi: 'Bảy giờ, cậu đến trường. Cậu thích học tiếng Trung.', en: 'At seven, he goes to school. He likes learning Chinese.', wordIds: ['xue-xiao', 'han-yu'] },
      { zh: '老师说：“小明，你真棒！”他很高兴。', pinyin: 'Lǎoshī shuō: "Xiǎo Míng, nǐ zhēn bàng!" Tā hěn gāoxìng.', vi: 'Cô giáo nói: "Tiểu Minh, em thật giỏi!" Cậu rất vui.', en: 'The teacher says: "Xiaoming, you are great!" He is very happy.', wordIds: ['lao-shi', 'gao-xing'] },
    ],
    questions: [
      { qVi: 'Tiểu Minh dậy lúc mấy giờ?', qEn: 'What time does Xiaoming get up?', optionsVi: ['Sáu giờ', 'Bảy giờ', 'Tám giờ'], optionsEn: ['Six', 'Seven', 'Eight'], answer: 0 },
      { qVi: 'Bữa sáng cậu ăn gì?', qEn: 'What does he eat for breakfast?', optionsVi: ['Cơm', 'Bánh mì', 'Táo'], optionsEn: ['Rice', 'Bread', 'Apples'], answer: 1 },
    ],
  },
  {
    id: 'chuyen-di-cho', hsk: 2,
    titleVi: 'Đi chợ cùng mẹ', titleEn: 'Going to the Market with Mom',
    paragraphs: [
      { zh: '星期六上午，小红跟妈妈去市场买东西。市场里有很多人。', pinyin: 'Xīngqīliù shàngwǔ, Xiǎo Hóng gēn māma qù shìchǎng mǎi dōngxi. Shìchǎng lǐ yǒu hěn duō rén.', vi: 'Sáng thứ Bảy, Tiểu Hồng cùng mẹ đi chợ mua đồ. Trong chợ có rất nhiều người.', en: 'On Saturday morning, Xiaohong goes to the market with her mom. There are many people at the market.', wordIds: ['ma-ma', 'dong-xi'] },
      { zh: '妈妈买了苹果、香蕉和西瓜。小红说：“苹果太贵了！”', pinyin: 'Māma mǎi le píngguǒ, xiāngjiāo hé xīguā. Xiǎo Hóng shuō: "Píngguǒ tài guì le!"', vi: 'Mẹ mua táo, chuối và dưa hấu. Tiểu Hồng nói: "Táo đắt quá!"', en: 'Mom buys apples, bananas and a watermelon. Xiaohong says: "Apples are too expensive!"', wordIds: ['ping-guo', 'xiang-jiao'] },
      { zh: '卖东西的人笑着说：“今天便宜，一斤三块钱。”妈妈很高兴，买了两斤。', pinyin: 'Mài dōngxi de rén xiào zhe shuō: "Jīntiān piányi, yì jīn sān kuài qián." Māma hěn gāoxìng, mǎi le liǎng jīn.', vi: 'Người bán cười nói: "Hôm nay rẻ, ba tệ một cân." Mẹ rất vui, mua hai cân.', en: 'The seller smiles and says: "Cheap today, three yuan per jin." Mom is happy and buys two jin.', wordIds: ['qian', 'gao-xing'] },
      { zh: '回家的路上，小红帮妈妈拿东西。她说：“妈妈，我长大了。”', pinyin: 'Huí jiā de lù shàng, Xiǎo Hóng bāng māma ná dōngxi. Tā shuō: "Māma, wǒ zhǎng dà le."', vi: 'Trên đường về nhà, Tiểu Hồng giúp mẹ xách đồ. Cô bé nói: "Mẹ ơi, con lớn rồi."', en: 'On the way home, Xiaohong helps her mom carry things. She says: "Mom, I am grown up now."', wordIds: ['jia'] },
    ],
    questions: [
      { qVi: 'Hai mẹ con đi chợ vào lúc nào?', qEn: 'When do they go to the market?', optionsVi: ['Sáng thứ Bảy', 'Chiều Chủ nhật', 'Tối thứ Hai'], optionsEn: ['Saturday morning', 'Sunday afternoon', 'Monday evening'], answer: 0 },
      { qVi: 'Mẹ mua mấy cân táo?', qEn: 'How many jin of apples does Mom buy?', optionsVi: ['Một cân', 'Hai cân', 'Ba cân'], optionsEn: ['One jin', 'Two jin', 'Three jin'], answer: 1 },
    ],
  },
  {
    id: 'nguoi-ban-moi', hsk: 3,
    titleVi: 'Người bạn mới', titleEn: 'The New Friend',
    paragraphs: [
      { zh: '今年九月，我们班来了一个新同学。她叫安娜，来自越南。', pinyin: 'Jīnnián jiǔyuè, wǒmen bān lái le yí ge xīn tóngxué. Tā jiào Ānnà, láizì Yuènán.', vi: 'Tháng chín năm nay, lớp chúng tôi có một bạn mới. Bạn ấy tên là Anna, đến từ Việt Nam.', en: 'This September, a new classmate joined our class. Her name is Anna, from Vietnam.', wordIds: ['tong-xue'] },
      { zh: '安娜的汉语说得很好。她告诉我们，她学汉语已经三年了。', pinyin: 'Ānnà de Hànyǔ shuō de hěn hǎo. Tā gàosu wǒmen, tā xué Hànyǔ yǐjīng sān nián le.', vi: 'Tiếng Trung của Anna nói rất tốt. Bạn ấy bảo chúng tôi rằng bạn ấy học tiếng Trung đã ba năm rồi.', en: 'Anna speaks Chinese very well. She told us she has been learning Chinese for three years.', wordIds: ['han-yu', 'yi-jing'] },
      { zh: '下课以后，我们常常一起去图书馆看书，或者去操场打篮球。', pinyin: 'Xià kè yǐhòu, wǒmen chángcháng yìqǐ qù túshūguǎn kàn shū, huòzhě qù cāochǎng dǎ lánqiú.', vi: 'Sau giờ học, chúng tôi thường cùng nhau đến thư viện đọc sách, hoặc ra sân chơi bóng rổ.', en: 'After class, we often go to the library to read, or to the playground to play basketball.', wordIds: [] },
      { zh: '安娜说，她最喜欢中国菜，特别是饺子。她还教我们说越南语。', pinyin: 'Ānnà shuō, tā zuì xǐhuan Zhōngguó cài, tèbié shì jiǎozi. Tā hái jiāo wǒmen shuō Yuènányǔ.', vi: 'Anna nói bạn ấy thích nhất món Trung Quốc, đặc biệt là sủi cảo. Bạn ấy còn dạy chúng tôi nói tiếng Việt.', en: 'Anna says she likes Chinese food most, especially dumplings. She also teaches us Vietnamese.', wordIds: ['xi-huan'] },
      { zh: '现在，安娜已经是我们的好朋友了。我们都觉得，有朋友真好。', pinyin: 'Xiànzài, Ānnà yǐjīng shì wǒmen de hǎo péngyou le. Wǒmen dōu juéde, yǒu péngyou zhēn hǎo.', vi: 'Bây giờ, Anna đã là bạn tốt của chúng tôi. Ai cũng thấy có bạn thật tốt.', en: 'Now Anna is already our good friend. We all feel that having friends is wonderful.', wordIds: ['peng-you'] },
    ],
    questions: [
      { qVi: 'Anna đến từ nước nào?', qEn: 'Where is Anna from?', optionsVi: ['Trung Quốc', 'Việt Nam', 'Hàn Quốc'], optionsEn: ['China', 'Vietnam', 'Korea'], answer: 1 },
      { qVi: 'Anna học tiếng Trung bao lâu rồi?', qEn: 'How long has Anna learned Chinese?', optionsVi: ['Một năm', 'Hai năm', 'Ba năm'], optionsEn: ['One year', 'Two years', 'Three years'], answer: 2 },
    ],
  },
  {
    id: 'chuyen-tau-dem', hsk: 4,
    titleVi: 'Chuyến tàu đêm', titleEn: 'The Night Train',
    paragraphs: [
      { zh: '去年冬天，我一个人坐火车去北京。那天晚上，车站的人特别多。', pinyin: 'Qùnián dōngtiān, wǒ yí ge rén zuò huǒchē qù Běijīng. Nà tiān wǎnshang, chēzhàn de rén tèbié duō.', vi: 'Mùa đông năm ngoái, tôi một mình đi tàu đến Bắc Kinh. Tối hôm đó, ở ga người đặc biệt đông.', en: 'Last winter, I took a train to Beijing alone. That night, the station was especially crowded.', wordIds: ['bei-jing'] },
      { zh: '我找到座位坐下，对面是一位老奶奶。她笑着跟我打招呼。', pinyin: 'Wǒ zhǎodào zuòwèi zuò xià, duìmiàn shì yí wèi lǎo nǎinai. Tā xiào zhe gēn wǒ dǎzhāohu.', vi: 'Tôi tìm được chỗ ngồi xuống, đối diện là một bà cụ. Bà mỉm cười chào tôi.', en: 'I found my seat and sat down. Opposite me was an old lady. She smiled and greeted me.', wordIds: ['nai-nai'] },
      { zh: '火车开动以后，我们慢慢聊了起来。她说她去北京看孙子。', pinyin: 'Huǒchē kāidòng yǐhòu, wǒmen mànmàn liáo le qǐlái. Tā shuō tā qù Běijīng kàn sūnzi.', vi: 'Sau khi tàu chuyển bánh, chúng tôi dần trò chuyện. Bà nói bà đến Bắc Kinh thăm cháu trai.', en: 'After the train started, we slowly began to chat. She said she was going to Beijing to see her grandson.', wordIds: [] },
      { zh: '夜里，火车经过很多城市。窗外很黑，但是我一点儿也不害怕。', pinyin: 'Yè lǐ, huǒchē jīngguò hěn duō chéngshì. Chuāngwài hěn hēi, dànshì wǒ yìdiǎnr yě bú hàipà.', vi: 'Ban đêm, tàu đi qua nhiều thành phố. Ngoài cửa sổ rất tối, nhưng tôi không sợ chút nào.', en: 'At night, the train passed many cities. It was dark outside the window, but I was not afraid at all.', wordIds: [] },
      { zh: '第二天早上，火车到了北京。老奶奶说：“小伙子，祝你一切顺利！”我很感动。', pinyin: 'Dì èr tiān zǎoshang, huǒchē dào le Běijīng. Lǎo nǎinai shuō: "Xiǎohuǒzi, zhù nǐ yíqiè shùnlì!" Wǒ hěn gǎndòng.', vi: 'Sáng hôm sau, tàu đến Bắc Kinh. Bà cụ nói: "Chàng trai trẻ, chúc cháu mọi việc thuận lợi!" Tôi rất cảm động.', en: 'The next morning, the train arrived in Beijing. The old lady said: "Young man, I wish you all the best!" I was deeply moved.', wordIds: [] },
    ],
    questions: [
      { qVi: 'Người kể đi đâu?', qEn: 'Where is the narrator going?', optionsVi: ['Thượng Hải', 'Bắc Kinh', 'Quảng Châu'], optionsEn: ['Shanghai', 'Beijing', 'Guangzhou'], answer: 1 },
      { qVi: 'Bà cụ đi Bắc Kinh để làm gì?', qEn: 'Why is the old lady going to Beijing?', optionsVi: ['Đi du lịch', 'Thăm cháu trai', 'Đi công tác'], optionsEn: ['Travel', 'Visit her grandson', 'Business trip'], answer: 1 },
    ],
  },
];

export function longStoryById(id) {
  return LONG_STORIES.find((s) => s.id === id) || null;
}

export function longStoriesByHsk(level) {
  return LONG_STORIES.filter((s) => s.hsk === level);
}

export function scoreLongStory(story, answers) {
  const qs = (story && story.questions) || [];
  let correct = 0;
  qs.forEach((q, i) => { if ((answers || [])[i] === q.answer) correct += 1; });
  return { correct, total: qs.length, pct: qs.length ? Math.round((correct / qs.length) * 100) : 0 };
}

// ---------- Truyện nhiều chương: đọc tiếp mỗi ngày ----------
export const CHAPTER_STORY = {
  id: 'cau-be-va-con-meo',
  titleVi: 'Cậu bé và con mèo nhỏ', titleEn: 'The Boy and the Little Cat',
  chapters: [
    {
      titleVi: 'Chương 1 · Con mèo ở cửa', titleEn: 'Chapter 1 · The Cat at the Door',
      paragraphs: [
        { zh: '一天早上，小刚打开门，看见一只小猫坐在门口。', pinyin: 'Yì tiān zǎoshang, Xiǎo Gāng dǎkāi mén, kànjiàn yì zhī xiǎo māo zuò zài ménkǒu.', vi: 'Một buổi sáng, Tiểu Cương mở cửa, thấy một con mèo nhỏ ngồi ở cửa.', en: 'One morning, Xiaogang opened the door and saw a little cat sitting at the door.', wordIds: ['men', 'mao'] },
        { zh: '小猫很小，眼睛很大。它看着小刚，叫了一声。', pinyin: 'Xiǎo māo hěn xiǎo, yǎnjing hěn dà. Tā kàn zhe Xiǎo Gāng, jiào le yì shēng.', vi: 'Mèo nhỏ rất bé, mắt rất to. Nó nhìn Tiểu Cương, kêu một tiếng.', en: 'The cat was small with big eyes. It looked at Xiaogang and meowed.', wordIds: ['yan-jing'] },
        { zh: '小刚给它一杯牛奶。小猫喝得很高兴。', pinyin: 'Xiǎo Gāng gěi tā yì bēi niúnǎi. Xiǎo māo hē de hěn gāoxìng.', vi: 'Tiểu Cương cho nó một cốc sữa. Mèo nhỏ uống rất vui.', en: 'Xiaogang gave it a cup of milk. The cat drank happily.', wordIds: ['niu-nai', 'gao-xing'] },
      ],
    },
    {
      titleVi: 'Chương 2 · Người bạn mới', titleEn: 'Chapter 2 · A New Friend',
      paragraphs: [
        { zh: '从那天起，小猫每天都来找小刚。他们成了好朋友。', pinyin: 'Cóng nà tiān qǐ, xiǎo māo měi tiān dōu lái zhǎo Xiǎo Gāng. Tāmen chéng le hǎo péngyou.', vi: 'Từ hôm đó, ngày nào mèo nhỏ cũng đến tìm Tiểu Cương. Chúng thành bạn tốt.', en: 'From that day on, the cat came to see Xiaogang every day. They became good friends.', wordIds: ['peng-you'] },
        { zh: '小刚给小猫起了一个名字，叫“小白”。因为它的毛是白色的。', pinyin: 'Xiǎo Gāng gěi xiǎo māo qǐ le yí ge míngzi, jiào "Xiǎo Bái". Yīnwèi tā de máo shì báisè de.', vi: 'Tiểu Cương đặt tên cho mèo nhỏ là "Tiểu Bạch". Vì lông của nó màu trắng.', en: 'Xiaogang named the cat "Xiaobai" because its fur is white.', wordIds: ['ming-zi', 'bai-se'] },
        { zh: '每天放学，小刚都跟小白一起玩。妈妈看着他们，笑了。', pinyin: 'Měi tiān fàngxué, Xiǎo Gāng dōu gēn Xiǎo Bái yìqǐ wán. Māma kàn zhe tāmen, xiào le.', vi: 'Mỗi ngày tan học, Tiểu Cương đều chơi cùng Tiểu Bạch. Mẹ nhìn chúng, mỉm cười.', en: 'Every day after school, Xiaogang played with Xiaobai. Mom watched them and smiled.', wordIds: ['ma-ma'] },
      ],
    },
    {
      titleVi: 'Chương 3 · Tiểu Bạch bị lạc', titleEn: 'Chapter 3 · Xiaobai Gets Lost',
      paragraphs: [
        { zh: '有一天，小白不见了。小刚找了很多地方，都没有找到。', pinyin: 'Yǒu yì tiān, Xiǎo Bái bújiàn le. Xiǎo Gāng zhǎo le hěn duō dìfang, dōu méiyǒu zhǎodào.', vi: 'Một hôm, Tiểu Bạch biến mất. Tiểu Cương tìm nhiều nơi đều không thấy.', en: 'One day, Xiaobai disappeared. Xiaogang searched many places but could not find it.', wordIds: [] },
        { zh: '他很难过。妈妈说：“别担心，我们一起找。”', pinyin: 'Tā hěn nánguò. Māma shuō: "Bié dānxīn, wǒmen yìqǐ zhǎo."', vi: 'Cậu rất buồn. Mẹ nói: "Đừng lo, chúng ta cùng tìm."', en: 'He was sad. Mom said: "Do not worry, we will look together."', wordIds: ['ma-ma'] },
        { zh: '晚上，他们在公园的树下找到了小白。它睡着了。', pinyin: 'Wǎnshang, tāmen zài gōngyuán de shù xià zhǎodào le Xiǎo Bái. Tā shuìzháo le.', vi: 'Buổi tối, họ tìm thấy Tiểu Bạch dưới gốc cây trong công viên. Nó đã ngủ.', en: 'In the evening, they found Xiaobai under a tree in the park. It was asleep.', wordIds: ['shu', 'shui-jiao'] },
        { zh: '小刚抱着小白回家。他说：“以后我不会让你一个人了。”', pinyin: 'Xiǎo Gāng bào zhe Xiǎo Bái huí jiā. Tā shuō: "Yǐhòu wǒ bú huì ràng nǐ yí ge rén le."', vi: 'Tiểu Cương ôm Tiểu Bạch về nhà. Cậu nói: "Từ nay tớ sẽ không để cậu một mình nữa."', en: 'Xiaogang carried Xiaobai home. He said: "I will never leave you alone again."', wordIds: ['jia'] },
      ],
    },
  ],
};

// Tiến độ truyện nhiều chương: chapterIndex đã đọc (0-based), chương sau mở khi đọc xong chương trước.
export function chapterUnlocked(progress, index) {
  const read = (progress && progress.readChapters) || 0;
  return index <= read;
}

export function recordChapterRead(progress, index) {
  const read = (progress && progress.readChapters) || 0;
  return { readChapters: Math.max(read, index + 1) };
}

export function chapterStoryWordIds() {
  const ids = new Set();
  CHAPTER_STORY.chapters.forEach((ch) => ch.paragraphs.forEach((p) => (p.wordIds || []).forEach((id) => ids.add(id))));
  return [...ids];
}
