// Thư viện truyện phân cấp theo HSK (graded readers) — mới v1.34.
// Nội dung TỰ SOẠN nguyên bản theo cấp HSK 1–6, không dùng nội dung của app khác.
// Mỗi bộ truyện gồm nhiều phần; mỗi phần gồm các đoạn văn (chữ Hán + Pinyin + dịch
// Việt/Anh) và câu hỏi hiểu bài cuối phần. Chạm vào từ trong đoạn để nghe + tra nghĩa:
// segmentText() tách đoạn văn thành các mảnh khớp từ vựng (khớp dài nhất trước).
// Logic thuần JS, kiểm thử offline được bằng node.

import { VOCAB } from './vocab';

export const READER_SERIES = [
  {
    id: 'truong-ven-ho',
    hsk: 1,
    category: 'series',
    popular: true,
    featured: true,
    titleZh: '湖边的学校', titlePinyin: 'Hú biān de xuéxiào',
    titleVi: 'Ngôi trường ven hồ', titleEn: 'The School by the Lake',
    cover: { color: '#6FB7A5', icon: 'school', hanzi: '学校' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '你好，新学校！', titleVi: 'Xin chào, trường mới!', titleEn: 'Hello, New School!',
        paragraphs: [
          { zh: '我叫小明。我今年七岁。我住在湖边。', pinyin: 'Wǒ jiào Xiǎomíng. Wǒ jīnnián qī suì. Wǒ zhù zài hú biān.', vi: 'Tôi tên là Tiểu Minh. Năm nay tôi bảy tuổi. Tôi sống bên hồ.', en: 'My name is Xiaoming. I am seven years old. I live by the lake.' },
          { zh: '今天是星期一。我去新学校。学校很大，也很漂亮。', pinyin: 'Jīntiān shì xīngqīyī. Wǒ qù xīn xuéxiào. Xuéxiào hěn dà, yě hěn piàoliang.', vi: 'Hôm nay là thứ Hai. Tôi đến trường mới. Trường rất lớn và rất đẹp.', en: 'Today is Monday. I go to my new school. The school is big and beautiful.' },
          { zh: '老师说：“你好，小明！”我很高兴。我说：“老师好！”', pinyin: 'Lǎoshī shuō: “Nǐ hǎo, Xiǎomíng!” Wǒ hěn gāoxìng. Wǒ shuō: “Lǎoshī hǎo!”', vi: 'Cô giáo nói: “Chào Tiểu Minh!” Tôi rất vui. Tôi nói: “Em chào cô!”', en: 'The teacher says: “Hello, Xiaoming!” I am very happy. I say: “Hello, teacher!”' },
        ],
        questions: [
          { qVi: 'Tiểu Minh năm nay mấy tuổi?', qEn: 'How old is Xiaoming?', optionsVi: ['Bảy tuổi', 'Năm tuổi', 'Mười tuổi'], optionsEn: ['Seven', 'Five', 'Ten'], answer: 0 },
          { qVi: 'Ngôi trường ở đâu?', qEn: 'Where is the school?', optionsVi: ['Trên núi', 'Bên hồ', 'Trong thành phố'], optionsEn: ['On a mountain', 'By the lake', 'In the city'], answer: 1 },
        ],
      },
      {
        id: 'phan-2',
        titleZh: '我的新朋友', titleVi: 'Người bạn mới của tôi', titleEn: 'My New Friend',
        paragraphs: [
          { zh: '我有一个新朋友。她叫小红。她喜欢画画。', pinyin: 'Wǒ yǒu yí gè xīn péngyou. Tā jiào Xiǎohóng. Tā xǐhuan huàhuà.', vi: 'Tôi có một người bạn mới. Bạn ấy tên là Tiểu Hồng. Bạn ấy thích vẽ tranh.', en: 'I have a new friend. Her name is Xiaohong. She likes drawing.' },
          { zh: '我们一起看书，一起唱歌。她给我一个苹果。', pinyin: 'Wǒmen yìqǐ kàn shū, yìqǐ chàng gē. Tā gěi wǒ yí gè píngguǒ.', vi: 'Chúng tôi cùng đọc sách, cùng hát. Bạn ấy cho tôi một quả táo.', en: 'We read books and sing together. She gives me an apple.' },
          { zh: '苹果很好吃。我说：“谢谢你！”她笑了。', pinyin: 'Píngguǒ hěn hǎochī. Wǒ shuō: “Xièxie nǐ!” Tā xiào le.', vi: 'Quả táo rất ngon. Tôi nói: “Cảm ơn bạn!” Bạn ấy cười.', en: 'The apple is delicious. I say: “Thank you!” She smiles.' },
        ],
        questions: [
          { qVi: 'Tiểu Hồng thích làm gì?', qEn: 'What does Xiaohong like?', optionsVi: ['Hát', 'Vẽ tranh', 'Đọc sách'], optionsEn: ['Singing', 'Drawing', 'Reading'], answer: 1 },
          { qVi: 'Tiểu Hồng cho Tiểu Minh cái gì?', qEn: 'What does Xiaohong give Xiaoming?', optionsVi: ['Một quyển sách', 'Một quả táo', 'Một cái bút'], optionsEn: ['A book', 'An apple', 'A pen'], answer: 1 },
        ],
      },
      {
        id: 'phan-3',
        titleZh: '湖边的一天', titleVi: 'Một ngày bên hồ', titleEn: 'A Day by the Lake',
        paragraphs: [
          { zh: '星期六，天气很好。我们去湖边玩儿。', pinyin: 'Xīngqīliù, tiānqì hěn hǎo. Wǒmen qù hú biān wánr.', vi: 'Thứ Bảy, thời tiết rất đẹp. Chúng tôi ra bờ hồ chơi.', en: 'On Saturday, the weather is nice. We go to play by the lake.' },
          { zh: '湖里有很多鱼。小红说：“看，那条鱼很大！”', pinyin: 'Hú lǐ yǒu hěn duō yú. Xiǎohóng shuō: “Kàn, nà tiáo yú hěn dà!”', vi: 'Trong hồ có rất nhiều cá. Tiểu Hồng nói: “Nhìn kìa, con cá kia to quá!”', en: 'There are many fish in the lake. Xiaohong says: “Look, that fish is big!”' },
          { zh: '我们很高兴。学校是我的家，朋友是我的宝。', pinyin: 'Wǒmen hěn gāoxìng. Xuéxiào shì wǒ de jiā, péngyou shì wǒ de bǎo.', vi: 'Chúng tôi rất vui. Trường học là nhà của tôi, bạn bè là báu vật của tôi.', en: 'We are very happy. School is my home, friends are my treasure.' },
        ],
        questions: [
          { qVi: 'Thứ Bảy thời tiết thế nào?', qEn: 'How is the weather on Saturday?', optionsVi: ['Mưa', 'Rất đẹp', 'Rất lạnh'], optionsEn: ['Rainy', 'Very nice', 'Very cold'], answer: 1 },
          { qVi: 'Trong hồ có gì?', qEn: 'What is in the lake?', optionsVi: ['Rất nhiều cá', 'Một con thuyền', 'Rất nhiều hoa'], optionsEn: ['Many fish', 'A boat', 'Many flowers'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 'linh-di-bac-kinh',
    hsk: 2,
    category: 'series',
    popular: true,
    featured: false,
    titleZh: '小玲去北京', titlePinyin: 'Xiǎolíng qù Běijīng',
    titleVi: 'Linh đi Bắc Kinh', titleEn: 'Ling Goes to Beijing',
    cover: { color: '#E8875B', icon: 'mountain', hanzi: '北京' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '出发', titleVi: 'Lên đường', titleEn: 'Setting Off',
        paragraphs: [
          { zh: '小玲是越南人。她今年二十岁，在河内学中文。', pinyin: 'Xiǎolíng shì Yuènán rén. Tā jīnnián èrshí suì, zài Hénèi xué Zhōngwén.', vi: 'Linh là người Việt Nam. Năm nay cô hai mươi tuổi, học tiếng Trung ở Hà Nội.', en: 'Ling is Vietnamese. She is twenty years old and studies Chinese in Hanoi.' },
          { zh: '这个夏天，她要去北京。她买了飞机票，准备了一个小包。', pinyin: 'Zhège xiàtiān, tā yào qù Běijīng. Tā mǎi le fēijī piào, zhǔnbèi le yí gè xiǎo bāo.', vi: 'Mùa hè này, cô sẽ đi Bắc Kinh. Cô đã mua vé máy bay và chuẩn bị một chiếc túi nhỏ.', en: 'This summer, she will go to Beijing. She bought a plane ticket and prepared a small bag.' },
          { zh: '妈妈说：“路上小心，多喝水。”小玲笑着说：“我会的！”', pinyin: 'Māma shuō: “Lùshang xiǎoxīn, duō hē shuǐ.” Xiǎolíng xiàozhe shuō: “Wǒ huì de!”', vi: 'Mẹ nói: “Đi đường cẩn thận, uống nhiều nước nhé.” Linh cười nói: “Con sẽ nhớ ạ!”', en: 'Mom says: “Be careful on the road, drink more water.” Ling smiles: “I will!”' },
        ],
        questions: [
          { qVi: 'Linh là người nước nào?', qEn: 'Where is Ling from?', optionsVi: ['Trung Quốc', 'Việt Nam', 'Hàn Quốc'], optionsEn: ['China', 'Vietnam', 'Korea'], answer: 1 },
          { qVi: 'Cô ấy sẽ đi đâu?', qEn: 'Where will she go?', optionsVi: ['Thượng Hải', 'Bắc Kinh', 'Quảng Châu'], optionsEn: ['Shanghai', 'Beijing', 'Guangzhou'], answer: 1 },
        ],
      },
      {
        id: 'phan-2',
        titleZh: '在北京', titleVi: 'Ở Bắc Kinh', titleEn: 'In Beijing',
        paragraphs: [
          { zh: '北京很大，人也很多。小玲住在一家小旅馆。', pinyin: 'Běijīng hěn dà, rén yě hěn duō. Xiǎolíng zhù zài yì jiā xiǎo lǚguǎn.', vi: 'Bắc Kinh rất lớn, người cũng rất đông. Linh ở tại một nhà trọ nhỏ.', en: 'Beijing is big and crowded. Ling stays in a small hotel.' },
          { zh: '她去了长城。长城很长，很漂亮。她拍了很多照片。', pinyin: 'Tā qù le Chángchéng. Chángchéng hěn cháng, hěn piàoliang. Tā pāi le hěn duō zhàopiàn.', vi: 'Cô đến Vạn Lý Trường Thành. Trường Thành rất dài và rất đẹp. Cô chụp rất nhiều ảnh.', en: 'She went to the Great Wall. It is long and beautiful. She took many photos.' },
          { zh: '她还吃了北京烤鸭。她说：“太好吃了！”', pinyin: 'Tā hái chī le Běijīng kǎoyā. Tā shuō: “Tài hǎochī le!”', vi: 'Cô còn ăn vịt quay Bắc Kinh. Cô nói: “Ngon quá!”', en: 'She also ate Beijing roast duck. She said: “So delicious!”' },
        ],
        questions: [
          { qVi: 'Linh đã đi đâu?', qEn: 'Where did Ling go?', optionsVi: ['Vạn Lý Trường Thành', 'Hồ Tây', 'Bảo tàng'], optionsEn: ['The Great Wall', 'West Lake', 'A museum'], answer: 0 },
          { qVi: 'Cô ấy đã ăn gì?', qEn: 'What did she eat?', optionsVi: ['Mì', 'Vịt quay Bắc Kinh', 'Bánh bao'], optionsEn: ['Noodles', 'Beijing roast duck', 'Dumplings'], answer: 1 },
        ],
      },
      {
        id: 'phan-3',
        titleZh: '回家', titleVi: 'Về nhà', titleEn: 'Going Home',
        paragraphs: [
          { zh: '一个星期后，小玲回河内了。她给妈妈买了礼物。', pinyin: 'Yí gè xīngqī hòu, Xiǎolíng huí Hénèi le. Tā gěi māma mǎi le lǐwù.', vi: 'Một tuần sau, Linh về Hà Nội. Cô mua quà cho mẹ.', en: 'A week later, Ling returned to Hanoi. She bought a gift for her mom.' },
          { zh: '她说：“北京很有意思，我明年还想去。”', pinyin: 'Tā shuō: “Běijīng hěn yǒu yìsi, wǒ míngnián hái xiǎng qù.”', vi: 'Cô nói: “Bắc Kinh rất thú vị, sang năm con còn muốn đi nữa.”', en: 'She said: “Beijing is very interesting, I want to go again next year.”' },
          { zh: '现在，她的中文更好了。她每天都说中文。', pinyin: 'Xiànzài, tā de Zhōngwén gèng hǎo le. Tā měitiān dōu shuō Zhōngwén.', vi: 'Bây giờ tiếng Trung của cô tốt hơn rồi. Ngày nào cô cũng nói tiếng Trung.', en: 'Now her Chinese is better. She speaks Chinese every day.' },
        ],
        questions: [
          { qVi: 'Linh mua gì cho mẹ?', qEn: 'What did Ling buy for her mom?', optionsVi: ['Quà', 'Sách', 'Trà'], optionsEn: ['A gift', 'A book', 'Tea'], answer: 0 },
          { qVi: 'Sang năm cô ấy có muốn đi Bắc Kinh nữa không?', qEn: 'Does she want to go to Beijing again next year?', optionsVi: ['Không muốn', 'Muốn', 'Chưa biết'], optionsEn: ['No', 'Yes', 'Not sure'], answer: 1 },
        ],
      },
    ],
  },
  {
    id: 'tiem-tra-ba-ngoai',
    hsk: 3,
    category: 'series',
    popular: true,
    featured: false,
    titleZh: '外婆的茶店', titlePinyin: 'Wàipó de chádiàn',
    titleVi: 'Tiệm trà của bà ngoại', titleEn: "Grandma's Tea Shop",
    cover: { color: '#B56576', icon: 'tea', hanzi: '茶' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '老街的茶店', titleVi: 'Tiệm trà ở phố cổ', titleEn: 'The Tea Shop on the Old Street',
        paragraphs: [
          { zh: '在老街的中间，有一家小小的茶店。店是外婆开的，已经开了三十年了。', pinyin: 'Zài lǎojiē de zhōngjiān, yǒu yì jiā xiǎoxiǎo de chádiàn. Diàn shì wàipó kāi de, yǐjīng kāi le sānshí nián le.', vi: 'Ở giữa phố cổ có một tiệm trà nhỏ. Tiệm do bà ngoại mở, đã mở được ba mươi năm rồi.', en: 'In the middle of the old street, there is a small tea shop. Grandma opened it thirty years ago.' },
          { zh: '每天早上，外婆都起得很早。她烧水、洗杯子、准备新茶。', pinyin: 'Měitiān zǎoshang, wàipó dōu qǐ de hěn zǎo. Tā shāo shuǐ, xǐ bēizi, zhǔnbèi xīn chá.', vi: 'Mỗi buổi sáng, bà ngoại đều dậy rất sớm. Bà đun nước, rửa cốc, chuẩn bị trà mới.', en: 'Every morning, grandma gets up early. She boils water, washes cups, and prepares new tea.' },
          { zh: '客人来了，外婆总是笑着说：“请坐，喝杯茶吧。”', pinyin: 'Kèrén lái le, wàipó zǒngshì xiàozhe shuō: “Qǐng zuò, hē bēi chá ba.”', vi: 'Khách đến, bà ngoại luôn cười nói: “Mời ngồi, uống một tách trà nhé.”', en: 'When guests come, grandma always smiles and says: “Please sit down and have a cup of tea.”' },
        ],
        questions: [
          { qVi: 'Tiệm trà đã mở được bao nhiêu năm?', qEn: 'How many years has the tea shop been open?', optionsVi: ['Mười năm', 'Hai mươi năm', 'Ba mươi năm'], optionsEn: ['Ten years', 'Twenty years', 'Thirty years'], answer: 2 },
          { qVi: 'Mỗi buổi sáng bà ngoại làm gì?', qEn: 'What does grandma do every morning?', optionsVi: ['Chuẩn bị trà mới', 'Đi chợ', 'Tập thể dục'], optionsEn: ['Prepares new tea', 'Goes to the market', 'Exercises'], answer: 0 },
        ],
      },
      {
        id: 'phan-2',
        titleZh: '雨天的客人', titleVi: 'Vị khách ngày mưa', titleEn: 'A Guest on a Rainy Day',
        paragraphs: [
          { zh: '一天下午，下起了大雨。一个年轻人跑进店里，全身都湿了。', pinyin: 'Yì tiān xiàwǔ, xià qǐ le dàyǔ. Yí gè niánqīngrén pǎo jìn diàn lǐ, quánshēn dōu shī le.', vi: 'Một buổi chiều, trời đổ mưa lớn. Một thanh niên chạy vào tiệm, toàn thân đều ướt.', en: 'One afternoon, it rained heavily. A young man ran into the shop, completely wet.' },
          { zh: '外婆给他一杯热茶，说：“先喝茶，雨停了再走。”', pinyin: 'Wàipó gěi tā yì bēi rè chá, shuō: “Xiān hē chá, yǔ tíng le zài zǒu.”', vi: 'Bà ngoại đưa cho anh một tách trà nóng, nói: “Uống trà trước đã, mưa tạnh rồi hãy đi.”', en: 'Grandma gave him a cup of hot tea and said: “Drink first, leave when the rain stops.”' },
          { zh: '年轻人喝了茶，心里暖暖的。他说：“谢谢您，外婆。”', pinyin: 'Niánqīngrén hē le chá, xīnlǐ nuǎnnuǎn de. Tā shuō: “Xièxie nín, wàipó.”', vi: 'Chàng thanh niên uống trà, trong lòng ấm áp. Anh nói: “Cảm ơn bà ạ.”', en: 'The young man drank the tea and felt warm inside. He said: “Thank you, grandma.”' },
        ],
        questions: [
          { qVi: 'Vì sao chàng thanh niên chạy vào tiệm?', qEn: 'Why did the young man run into the shop?', optionsVi: ['Vì trời mưa', 'Vì đói', 'Vì mệt'], optionsEn: ['Because it rained', 'Because he was hungry', 'Because he was tired'], answer: 0 },
          { qVi: 'Bà ngoại đưa cho anh cái gì?', qEn: 'What did grandma give him?', optionsVi: ['Một cái ô', 'Một tách trà nóng', 'Một cái khăn'], optionsEn: ['An umbrella', 'A cup of hot tea', 'A towel'], answer: 1 },
        ],
      },
      {
        id: 'phan-3',
        titleZh: '茶的味道', titleVi: 'Hương vị của trà', titleEn: 'The Taste of Tea',
        paragraphs: [
          { zh: '后来，年轻人常常来喝茶。他成了店里的老客人。', pinyin: 'Hòulái, niánqīngrén chángcháng lái hē chá. Tā chéng le diàn lǐ de lǎo kèrén.', vi: 'Sau này, chàng thanh niên thường đến uống trà. Anh trở thành khách quen của tiệm.', en: 'Later, the young man often came to drink tea. He became a regular guest.' },
          { zh: '他问外婆：“您的茶为什么这么好喝？”外婆说：“因为茶里有时间，也有心。”', pinyin: 'Tā wèn wàipó: “Nín de chá wèishénme zhème hǎohē?” Wàipó shuō: “Yīnwèi chá lǐ yǒu shíjiān, yě yǒu xīn.”', vi: 'Anh hỏi bà: “Sao trà của bà ngon thế ạ?” Bà nói: “Vì trong trà có thời gian, cũng có tấm lòng.”', en: 'He asked: “Why is your tea so good?” Grandma said: “Because there is time in the tea, and also heart.”' },
          { zh: '年轻人笑了。从那天起，他学会了慢慢喝茶，慢慢生活。', pinyin: 'Niánqīngrén xiào le. Cóng nà tiān qǐ, tā xuéhuì le mànmàn hē chá, mànmàn shēnghuó.', vi: 'Chàng thanh niên cười. Từ ngày đó, anh học được cách uống trà thong thả, sống thong thả.', en: 'The young man smiled. From that day, he learned to drink tea slowly and live slowly.' },
        ],
        questions: [
          { qVi: 'Sau này chàng thanh niên thường làm gì?', qEn: 'What did the young man often do later?', optionsVi: ['Đến uống trà', 'Đi du lịch', 'Mở tiệm riêng'], optionsEn: ['Came to drink tea', 'Traveled', 'Opened his own shop'], answer: 0 },
          { qVi: 'Bà ngoại nói trong trà có gì?', qEn: 'What did grandma say is in the tea?', optionsVi: ['Đường và sữa', 'Thời gian và tấm lòng', 'Hoa và lá'], optionsEn: ['Sugar and milk', 'Time and heart', 'Flowers and leaves'], answer: 1 },
        ],
      },
    ],
  },
  {
    id: 'meo-va-ca',
    hsk: 1,
    category: 'topic',
    popular: false,
    featured: false,
    titleZh: '猫和鱼', titlePinyin: 'Māo hé yú',
    titleVi: 'Con mèo và con cá', titleEn: 'The Cat and the Fish',
    cover: { color: '#F4A259', icon: 'cat', hanzi: '猫' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '猫和鱼', titleVi: 'Con mèo và con cá', titleEn: 'The Cat and the Fish',
        paragraphs: [
          { zh: '我家有一只猫。它叫小白。它很喜欢吃鱼。', pinyin: 'Wǒ jiā yǒu yì zhī māo. Tā jiào Xiǎobái. Tā hěn xǐhuan chī yú.', vi: 'Nhà tôi có một con mèo. Nó tên là Tiểu Bạch. Nó rất thích ăn cá.', en: 'I have a cat at home. Its name is Xiaobai. It loves eating fish.' },
          { zh: '一天，我买了一条鱼，放在桌子上。我去喝水。', pinyin: 'Yì tiān, wǒ mǎi le yì tiáo yú, fàng zài zhuōzi shang. Wǒ qù hē shuǐ.', vi: 'Một hôm, tôi mua một con cá, đặt trên bàn. Tôi đi uống nước.', en: 'One day, I bought a fish and put it on the table. I went to drink water.' },
          { zh: '我回来一看，鱼不见了！小白的嘴边有鱼的味道。它看着我，好像在说：“不是我！”', pinyin: 'Wǒ huílái yí kàn, yú bú jiàn le! Xiǎobái de zuǐ biān yǒu yú de wèidào. Tā kànzhe wǒ, hǎoxiàng zài shuō: “Bú shì wǒ!”', vi: 'Tôi quay lại nhìn, cá biến mất rồi! Bên miệng Tiểu Bạch có mùi cá. Nó nhìn tôi, như đang nói: “Không phải con đâu!”', en: 'When I came back, the fish was gone! Xiaobai’s mouth smelled of fish. It looked at me as if saying: “It wasn’t me!”' },
        ],
        questions: [
          { qVi: 'Con mèo tên là gì?', qEn: 'What is the cat’s name?', optionsVi: ['Tiểu Hắc', 'Tiểu Bạch', 'Tiểu Hoa'], optionsEn: ['Xiaohei', 'Xiaobai', 'Xiaohua'], answer: 1 },
          { qVi: 'Con cá đi đâu rồi?', qEn: 'Where did the fish go?', optionsVi: ['Bị mèo ăn mất', 'Rơi xuống đất', 'Vẫn ở trên bàn'], optionsEn: ['Eaten by the cat', 'Fell on the floor', 'Still on the table'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 'nguoi-viet-o-trung-quoc',
    hsk: 2,
    category: 'topic',
    popular: true,
    featured: false,
    titleZh: '越南人在中国', titlePinyin: 'Yuènán rén zài Zhōngguó',
    titleVi: 'Người Việt ở Trung Quốc', titleEn: 'A Vietnamese in China',
    cover: { color: '#5B8E7D', icon: 'friends', hanzi: '朋友' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '越南人在中国', titleVi: 'Người Việt ở Trung Quốc', titleEn: 'A Vietnamese in China',
        paragraphs: [
          { zh: '阿明是越南人，他在中国工作已经三年了。', pinyin: 'Āmíng shì Yuènán rén, tā zài Zhōngguó gōngzuò yǐjīng sān nián le.', vi: 'A Minh là người Việt Nam, anh làm việc ở Trung Quốc đã ba năm rồi.', en: 'A Ming is Vietnamese, and he has worked in China for three years.' },
          { zh: '刚来的时候，他不会说中文。现在，他可以和中国朋友聊天了。', pinyin: 'Gāng lái de shíhou, tā bú huì shuō Zhōngwén. Xiànzài, tā kěyǐ hé Zhōngguó péngyou liáotiān le.', vi: 'Lúc mới đến, anh không biết nói tiếng Trung. Bây giờ anh có thể trò chuyện với bạn bè Trung Quốc rồi.', en: 'When he first arrived, he could not speak Chinese. Now he can chat with Chinese friends.' },
          { zh: '他最喜欢中国的春节。春节的时候，他给家人打电话，说：“新年快乐！”', pinyin: 'Tā zuì xǐhuan Zhōngguó de Chūnjié. Chūnjié de shíhou, tā gěi jiārén dǎ diànhuà, shuō: “Xīnnián kuàilè!”', vi: 'Anh thích nhất Tết Nguyên đán của Trung Quốc. Vào dịp Tết, anh gọi điện cho gia đình và nói: “Chúc mừng năm mới!”', en: 'He likes the Chinese Spring Festival most. During the festival, he calls his family and says: “Happy New Year!”' },
        ],
        questions: [
          { qVi: 'A Minh làm việc ở Trung Quốc mấy năm rồi?', qEn: 'How many years has A Ming worked in China?', optionsVi: ['Một năm', 'Hai năm', 'Ba năm'], optionsEn: ['One year', 'Two years', 'Three years'], answer: 2 },
          { qVi: 'Anh thích nhất ngày lễ nào của Trung Quốc?', qEn: 'Which Chinese festival does he like most?', optionsVi: ['Tết Trung thu', 'Tết Nguyên đán', 'Tết Đoan Ngọ'], optionsEn: ['Mid-Autumn Festival', 'Spring Festival', 'Dragon Boat Festival'], answer: 1 },
        ],
      },
    ],
  },
  {
    id: 've-ran-them-chan',
    hsk: 3,
    category: 'topic',
    popular: true,
    featured: false,
    titleZh: '画蛇添足', titlePinyin: 'Huà shé tiān zú',
    titleVi: 'Vẽ rắn thêm chân', titleEn: 'Drawing Legs on a Snake',
    cover: { color: '#8E7CC3', icon: 'book', hanzi: '成语' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '画蛇添足', titleVi: 'Vẽ rắn thêm chân', titleEn: 'Drawing Legs on a Snake',
        paragraphs: [
          { zh: '从前，有几个人比赛画蛇。谁先画完，谁就可以喝一杯酒。', pinyin: 'Cóngqián, yǒu jǐ gè rén bǐsài huà shé. Shéi xiān huà wán, shéi jiù kěyǐ hē yì bēi jiǔ.', vi: 'Ngày xưa, có mấy người thi vẽ rắn. Ai vẽ xong trước, người đó được uống một chén rượu.', en: 'Long ago, several people competed to draw a snake. Whoever finished first could drink a cup of wine.' },
          { zh: '一个人很快画完了。他看了看，说：“我还可以给蛇画脚！”', pinyin: 'Yí gè rén hěn kuài huà wán le. Tā kàn le kàn, shuō: “Wǒ hái kěyǐ gěi shé huà jiǎo!”', vi: 'Một người vẽ xong rất nhanh. Anh ta nhìn lại và nói: “Tôi còn có thể vẽ thêm chân cho rắn!”', en: 'One man finished quickly. He looked at it and said: “I can even draw legs for the snake!”' },
          { zh: '这时，另一个人也画完了。他拿起酒喝了，说：“蛇没有脚，你画错了。”', pinyin: 'Zhè shí, lìng yí gè rén yě huà wán le. Tā ná qǐ jiǔ hē le, shuō: “Shé méiyǒu jiǎo, nǐ huà cuò le.”', vi: 'Lúc này, một người khác cũng vẽ xong. Anh ta cầm chén rượu uống và nói: “Rắn không có chân, anh vẽ sai rồi.”', en: 'Just then, another man also finished. He took the wine and drank it, saying: “Snakes have no legs. You drew it wrong.”' },
          { zh: '所以，“画蛇添足”的意思是：做多余的事，反而不好。', pinyin: 'Suǒyǐ, “huà shé tiān zú” de yìsi shì: zuò duōyú de shì, fǎn’ér bù hǎo.', vi: 'Vì vậy, “vẽ rắn thêm chân” có nghĩa là: làm việc thừa thãi thì lại càng không tốt.', en: 'So “drawing legs on a snake” means: doing something unnecessary only makes it worse.' },
        ],
        questions: [
          { qVi: 'Ai vẽ xong rắn trước?', qEn: 'Who finished drawing the snake first?', optionsVi: ['Người thứ nhất', 'Người thứ hai', 'Không ai'], optionsEn: ['The first man', 'The second man', 'Nobody'], answer: 0 },
          { qVi: '“Vẽ rắn thêm chân” có nghĩa là gì?', qEn: 'What does “drawing legs on a snake” mean?', optionsVi: ['Làm việc thừa thãi', 'Vẽ rất đẹp', 'Uống rượu nhanh'], optionsEn: ['Doing something unnecessary', 'Drawing beautifully', 'Drinking fast'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 'mua-thu-ha-noi',
    hsk: 4,
    category: 'topic',
    popular: false,
    featured: false,
    titleZh: '河内的秋天', titlePinyin: 'Hénèi de qiūtiān',
    titleVi: 'Mùa thu Hà Nội', titleEn: 'Autumn in Hanoi',
    cover: { color: '#D9A441', icon: 'tree', hanzi: '秋天' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '河内的秋天', titleVi: 'Mùa thu Hà Nội', titleEn: 'Autumn in Hanoi',
        paragraphs: [
          { zh: '秋天是河内最美的季节。天气不冷也不热，风轻轻地吹。', pinyin: 'Qiūtiān shì Hénèi zuì měi de jìjié. Tiānqì bù lěng yě bù rè, fēng qīngqīng de chuī.', vi: 'Mùa thu là mùa đẹp nhất của Hà Nội. Thời tiết không lạnh cũng không nóng, gió thổi nhẹ nhàng.', en: 'Autumn is the most beautiful season in Hanoi. The weather is neither cold nor hot, and the wind blows gently.' },
          { zh: '还剑湖边的树叶变黄了。人们在湖边散步、喝咖啡、聊天。', pinyin: 'Huánjiàn Hú biān de shùyè biàn huáng le. Rénmen zài hú biān sànbù, hē kāfēi, liáotiān.', vi: 'Lá cây bên hồ Hoàn Kiếm đã chuyển vàng. Mọi người đi dạo, uống cà phê và trò chuyện bên hồ.', en: 'The leaves by Hoan Kiem Lake have turned yellow. People stroll, drink coffee, and chat by the lake.' },
          { zh: '空气里有桂花的香味。很多年轻人喜欢在秋天拍照，因为阳光特别温柔。', pinyin: 'Kōngqì lǐ yǒu guìhuā de xiāngwèi. Hěn duō niánqīngrén xǐhuan zài qiūtiān pāizhào, yīnwèi yángguāng tèbié wēnróu.', vi: 'Trong không khí có hương hoa quế. Nhiều bạn trẻ thích chụp ảnh vào mùa thu vì nắng rất dịu dàng.', en: 'The air carries the scent of osmanthus. Many young people like taking photos in autumn because the sunlight is especially gentle.' },
        ],
        questions: [
          { qVi: 'Mùa đẹp nhất của Hà Nội là mùa nào?', qEn: 'What is the most beautiful season in Hanoi?', optionsVi: ['Mùa xuân', 'Mùa thu', 'Mùa đông'], optionsEn: ['Spring', 'Autumn', 'Winter'], answer: 1 },
          { qVi: 'Mọi người làm gì bên hồ?', qEn: 'What do people do by the lake?', optionsVi: ['Đi dạo và uống cà phê', 'Bơi lội', 'Câu cá'], optionsEn: ['Stroll and drink coffee', 'Swim', 'Fish'], answer: 0 },
        ],
      },
    ],
  },
  {
    id: 'hanh-trinh-hat-ca-phe',
    hsk: 5,
    category: 'topic',
    popular: false,
    featured: false,
    titleZh: '咖啡豆的旅行', titlePinyin: 'Kāfēidòu de lǚxíng',
    titleVi: 'Hành trình của hạt cà phê', titleEn: 'The Journey of a Coffee Bean',
    cover: { color: '#7A5C3E', icon: 'sun', hanzi: '咖啡' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '咖啡豆的旅行', titleVi: 'Hành trình của hạt cà phê', titleEn: 'The Journey of a Coffee Bean',
        paragraphs: [
          { zh: '一颗咖啡豆的旅行，从越南中部高原的红土地开始。那里阳光充足，雨水丰富。', pinyin: 'Yì kē kāfēidòu de lǚxíng, cóng Yuènán zhōngbù gāoyuán de hóng tǔdì kāishǐ. Nàlǐ yángguāng chōngzú, yǔshuǐ fēngfù.', vi: 'Hành trình của một hạt cà phê bắt đầu từ vùng đất đỏ cao nguyên miền Trung Việt Nam. Nơi đó nắng nhiều, mưa dồi dào.', en: 'The journey of a coffee bean begins in the red soil of Vietnam’s Central Highlands, where sunshine is plentiful and rain is abundant.' },
          { zh: '农民把它摘下来，晒干，再送到工厂。经过烘焙，它变成深棕色，散发出浓郁的香味。', pinyin: 'Nóngmín bǎ tā zhāi xiàlái, shài gān, zài sòng dào gōngchǎng. Jīngguò hōngbèi, tā biàn chéng shēn zōngsè, sànfā chū nóngyù de xiāngwèi.', vi: 'Người nông dân hái nó xuống, phơi khô rồi đưa đến nhà máy. Qua quá trình rang, nó chuyển thành màu nâu sẫm và tỏa hương thơm nồng.', en: 'Farmers pick it, dry it in the sun, and send it to the factory. After roasting, it turns dark brown and gives off a rich aroma.' },
          { zh: '最后，它来到一家小咖啡馆。客人喝了一口，笑着说：“这杯咖啡，有阳光的味道。”', pinyin: 'Zuìhòu, tā lái dào yì jiā xiǎo kāfēiguǎn. Kèrén hē le yì kǒu, xiàozhe shuō: “Zhè bēi kāfēi, yǒu yángguāng de wèidào.”', vi: 'Cuối cùng, nó đến một quán cà phê nhỏ. Vị khách uống một ngụm, cười nói: “Ly cà phê này có hương vị của nắng.”', en: 'Finally, it arrives at a small café. A guest takes a sip and smiles: “This coffee tastes like sunshine.”' },
        ],
        questions: [
          { qVi: 'Hành trình của hạt cà phê bắt đầu từ đâu?', qEn: 'Where does the coffee bean’s journey begin?', optionsVi: ['Cao nguyên miền Trung Việt Nam', 'Một quán cà phê', 'Nhà máy'], optionsEn: ['Vietnam’s Central Highlands', 'A café', 'A factory'], answer: 0 },
          { qVi: 'Sau khi rang, hạt cà phê chuyển thành màu gì?', qEn: 'After roasting, what color does the bean turn?', optionsVi: ['Màu xanh', 'Màu nâu sẫm', 'Màu đỏ'], optionsEn: ['Green', 'Dark brown', 'Red'], answer: 1 },
        ],
      },
    ],
  },
  {
    id: 'thu-gui-tuong-lai',
    hsk: 6,
    category: 'topic',
    popular: false,
    featured: false,
    titleZh: '写给未来的信', titlePinyin: 'Xiě gěi wèilái de xìn',
    titleVi: 'Thư gửi tương lai', titleEn: 'A Letter to the Future',
    cover: { color: '#4A6FA5', icon: 'moon', hanzi: '未来' },
    parts: [
      {
        id: 'phan-1',
        titleZh: '写给未来的信', titleVi: 'Thư gửi tương lai', titleEn: 'A Letter to the Future',
        paragraphs: [
          { zh: '十八岁那年，我给十年后的自己写了一封信。我在信里说：希望你没有忘记最初的梦想。', pinyin: 'Shíbā suì nà nián, wǒ gěi shí nián hòu de zìjǐ xiě le yì fēng xìn. Wǒ zài xìn lǐ shuō: xīwàng nǐ méiyǒu wàngjì zuìchū de mèngxiǎng.', vi: 'Năm mười tám tuổi, tôi viết một bức thư cho chính mình của mười năm sau. Trong thư tôi viết: mong bạn không quên giấc mơ ban đầu.', en: 'At eighteen, I wrote a letter to myself ten years later. In it I wrote: I hope you have not forgotten your original dream.' },
          { zh: '十年过去了，生活并不总是顺利，但每一次困难都让我更加坚强。', pinyin: 'Shí nián guòqù le, shēnghuó bìng bù zǒngshì shùnlì, dàn měi yí cì kùnnan dōu ràng wǒ gèngjiā jiānqiáng.', vi: 'Mười năm trôi qua, cuộc sống không phải lúc nào cũng thuận lợi, nhưng mỗi khó khăn đều khiến tôi mạnh mẽ hơn.', en: 'Ten years have passed. Life has not always been smooth, but every difficulty has made me stronger.' },
          { zh: '如今再读这封信，我依然相信：只要方向是对的，慢一点也没有关系。', pinyin: 'Rújīn zài dú zhè fēng xìn, wǒ yīrán xiāngxìn: zhǐyào fāngxiàng shì duì de, màn yìdiǎn yě méiyǒu guānxi.', vi: 'Nay đọc lại bức thư này, tôi vẫn tin rằng: chỉ cần hướng đi đúng, chậm một chút cũng không sao.', en: 'Reading this letter again today, I still believe: as long as the direction is right, going a little slower does not matter.' },
        ],
        questions: [
          { qVi: 'Bức thư này viết cho ai?', qEn: 'Who is this letter written to?', optionsVi: ['Một người bạn', 'Chính mình của mười năm sau', 'Cha mẹ'], optionsEn: ['A friend', 'Myself ten years later', 'My parents'], answer: 1 },
          { qVi: 'Tác giả vẫn tin điều gì?', qEn: 'What does the author still believe?', optionsVi: ['Hướng đi đúng thì chậm một chút cũng không sao', 'Cuộc sống luôn thuận lợi', 'Giấc mơ không quan trọng'], optionsEn: ['If the direction is right, slower is fine', 'Life is always smooth', 'Dreams do not matter'], answer: 0 },
        ],
      },
    ],
  },
];

export function readerById(id) {
  return READER_SERIES.find((s) => s.id === id) || null;
}

export function readerTitle(series, lang) {
  if (!series) return '';
  return lang === 'en' ? series.titleEn : series.titleVi;
}

export function partTitle(part, lang) {
  if (!part) return '';
  return lang === 'en' ? part.titleEn : part.titleVi;
}

export function readersByHsk(hsk) {
  return READER_SERIES.filter((s) => s.hsk === hsk);
}

export function popularReaders() {
  return READER_SERIES.filter((s) => s.popular);
}

export function topicReaders() {
  return READER_SERIES.filter((s) => s.category === 'topic');
}

export function featuredReader() {
  return READER_SERIES.find((s) => s.featured) || READER_SERIES[0] || null;
}

// --- Tách đoạn văn thành mảnh khớp từ vựng (khớp dài nhất trước, tối đa 4 chữ) ---
const wordByHanzi = {};
VOCAB.forEach((w) => {
  if (w && w.hanzi && !wordByHanzi[w.hanzi]) wordByHanzi[w.hanzi] = w;
});
const MAX_WORD_LEN = 4;

export function segmentText(zh) {
  const text = String(zh || '');
  const segs = [];
  let i = 0;
  while (i < text.length) {
    let matched = null;
    for (let len = Math.min(MAX_WORD_LEN, text.length - i); len >= 1; len -= 1) {
      const cand = text.slice(i, i + len);
      if (wordByHanzi[cand]) { matched = wordByHanzi[cand]; break; }
    }
    if (matched) {
      segs.push({ text: matched.hanzi, word: matched });
      i += matched.hanzi.length;
    } else {
      segs.push({ text: text[i], word: null });
      i += 1;
    }
  }
  return segs;
}

export function wordsInText(zh) {
  const seen = new Set();
  const out = [];
  segmentText(zh).forEach((seg) => {
    if (seg.word && !seen.has(seg.word.id)) {
      seen.add(seg.word.id);
      out.push(seg.word);
    }
  });
  return out;
}

export function partWords(part) {
  const seen = new Set();
  const out = [];
  ((part && part.paragraphs) || []).forEach((p) => {
    wordsInText(p.zh).forEach((w) => {
      if (!seen.has(w.id)) { seen.add(w.id); out.push(w); }
    });
  });
  return out;
}

export function scorePartQuestions(part, answers) {
  const qs = (part && part.questions) || [];
  let correct = 0;
  qs.forEach((q, i) => { if ((answers || [])[i] === q.answer) correct += 1; });
  return { correct, total: qs.length, pct: qs.length ? Math.round((correct / qs.length) * 100) : 0 };
}

// --- Tiến độ đọc (theo tài khoản, lưu qua storage) ---
export function emptyReaderProgress() {
  return { read: {}, lastRead: null };
}

export function normalizeReaderProgress(data) {
  if (!data || typeof data !== 'object') return emptyReaderProgress();
  const read = {};
  if (data.read && typeof data.read === 'object') {
    Object.keys(data.read).forEach((k) => {
      if (Array.isArray(data.read[k])) read[k] = data.read[k].filter((x) => typeof x === 'string');
    });
  }
  const lastRead = data.lastRead && typeof data.lastRead === 'object' && data.lastRead.seriesId && data.lastRead.partId
    ? { seriesId: data.lastRead.seriesId, partId: data.lastRead.partId }
    : null;
  return { read, lastRead };
}

export function isPartRead(progress, seriesId, partId) {
  const p = normalizeReaderProgress(progress);
  return (p.read[seriesId] || []).includes(partId);
}

export function recordPartRead(progress, seriesId, partId) {
  const p = normalizeReaderProgress(progress);
  const list = p.read[seriesId] || [];
  if (!list.includes(partId)) list.push(partId);
  p.read[seriesId] = list;
  p.lastRead = { seriesId, partId };
  return p;
}

export function partUnlocked(progress, series, partIndex) {
  if (!series || partIndex <= 0) return true;
  const prev = series.parts[partIndex - 1];
  if (!prev) return true;
  return isPartRead(progress, series.id, prev.id);
}

export function seriesProgress(progress, series) {
  if (!series) return { read: 0, total: 0, pct: 0, done: false };
  const total = series.parts.length;
  const read = series.parts.filter((part) => isPartRead(progress, series.id, part.id)).length;
  return { read, total, pct: total ? Math.round((read / total) * 100) : 0, done: total > 0 && read >= total };
}

// Phần tiếp theo nên đọc: ưu tiên bộ đang đọc dở gần nhất, rồi tới bộ dở bất kỳ.
export function continueReading(progress) {
  const p = normalizeReaderProgress(progress);
  const nextOf = (series) => {
    const idx = series.parts.findIndex((part) => !isPartRead(p, series.id, part.id));
    return idx >= 0 ? { seriesId: series.id, partIndex: idx } : null;
  };
  if (p.lastRead) {
    const last = readerById(p.lastRead.seriesId);
    if (last) {
      const started = (p.read[last.id] || []).length > 0;
      const nxt = nextOf(last);
      if (started && nxt) return nxt;
    }
  }
  for (const series of READER_SERIES) {
    const started = (p.read[series.id] || []).length > 0;
    if (started) {
      const nxt = nextOf(series);
      if (nxt) return nxt;
    }
  }
  return null;
}
