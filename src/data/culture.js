// Thẻ văn hóa — nội dung tự soạn nguyên bản (kiến thức văn hóa chung, không chép của app nào).
// Kiểu SuperChinese "Culture Cards": học đủ số từ nhất định thì mở khóa một thẻ văn hóa
// (thành phố, món ăn, lễ hội, truyện cổ). Mỗi thẻ gắn vài từ vựng liên quan để học tiếp.

export const CULTURE_CARDS = [
  {
    id: 'beijing', icon: '🏯', unlockAt: 10,
    title: { vi: 'Bắc Kinh — thủ đô ngàn năm', en: 'Beijing — the ancient capital', zh: '北京 — 千年古都', ko: '베이징 — 천년 고도', ja: '北京 — 千年の古都' },
    body: {
      vi: 'Bắc Kinh là thủ đô của Trung Quốc, nổi tiếng với Tử Cấm Thành — cung điện của các hoàng đế ngày xưa — và quảng trường Thiên An Môn. Người Bắc Kinh thích ăn vịt quay và uống trà.',
      en: 'Beijing is China\u2019s capital, famous for the Forbidden City — the old emperors\u2019 palace — and Tiananmen Square. Beijingers love roast duck and tea.',
      zh: '北京是中国的首都，有故宫和天安门广场。北京人喜欢吃烤鸭、喝茶。',
      ko: '베이징은 중국의 수도로 자금성과 천안문 광장이 유명합니다. 베이징 사람들은 베이징덕과 차를 좋아합니다.',
      ja: '北京は中国の首都で、紫禁城と天安門広場が有名です。北京の人は北京ダックとお茶が好きです。',
    },
    wordIds: ['zhong-guo', 'cheng-shi', 'cha'],
  },
  {
    id: 'great-wall', icon: '🧱', unlockAt: 20,
    title: { vi: 'Vạn Lý Trường Thành', en: 'The Great Wall', zh: '万里长城', ko: '만리장성', ja: '万里の長城' },
    body: {
      vi: 'Trường Thành là bức tường dài nhất thế giới, được xây qua nhiều triều đại để bảo vệ biên giới phía bắc. Người Trung Quốc có câu: "Chưa đến Trường Thành chưa phải hảo hán".',
      en: 'The Great Wall is the longest wall in the world, built over many dynasties to guard the northern border. A famous saying goes: "He who has not climbed the Great Wall is not a true hero."',
      zh: '长城是世界上最长的城墙，修建了许多朝代。中国人说：“不到长城非好汉。”',
      ko: '만리장성은 세계에서 가장 긴 성벽으로 여러 왕조에 걸쳐 지어졌습니다. "장성에 오르지 않으면 호한이 아니다"라는 말이 있습니다.',
      ja: '万里の長城は世界最長の城壁で、多くの王朝をかけて築かれました。「長城に登らざる者は好漢にあらず」という言葉があります。',
    },
    wordIds: ['shan', 'lu', 'qiao'],
  },
  {
    id: 'panda', icon: '🐼', unlockAt: 30,
    title: { vi: 'Gấu trúc — quốc bảo của Trung Quốc', en: 'Pandas — China\u2019s national treasure', zh: '熊猫 — 中国国宝', ko: '판다 — 중국의 국보', ja: 'パンダ — 中国の国宝' },
    body: {
      vi: 'Gấu trúc sống ở vùng núi Tứ Xuyên, ăn chủ yếu là tre. Chúng là biểu tượng của Trung Quốc và được cả thế giới yêu thích. Thành Đô là nơi nổi tiếng để ngắm gấu trúc.',
      en: 'Pandas live in the mountains of Sichuan and eat mostly bamboo. They are a symbol of China loved worldwide. Chengdu is the famous place to see them.',
      zh: '熊猫住在四川的山里，主要吃竹子。熊猫是中国的象征，成都看熊猫最有名。',
      ko: '판다는 쓰촨의 산에 살며 주로 대나무를 먹습니다. 중국의 상징으로 전 세계가 사랑합니다.',
      ja: 'パンダは四川の山に住み、主に竹を食べます。中国の象徴として世界中で愛されています。',
    },
    wordIds: ['xiong-mao', 'shan', 'shu'],
  },
  {
    id: 'dumplings', icon: '🥟', unlockAt: 40,
    title: { vi: 'Sủi cảo — món ăn đoàn viên', en: 'Dumplings — food of reunion', zh: '饺子 — 团圆的味道', ko: '만두 — 단란의 음식', ja: '餃子 — 団らんの味' },
    body: {
      vi: 'Sủi cảo (饺子) là món ăn truyền thống, thường ăn vào dịp Tết Nguyên Đán. Hình sủi cảo giống thỏi vàng ngày xưa nên người ta tin ăn sủi cảo sẽ mang lại may mắn và tài lộc.',
      en: 'Dumplings (饺子) are a traditional food, often eaten at Lunar New Year. Their shape resembles ancient gold ingots, so people believe eating them brings luck and wealth.',
      zh: '饺子是传统食物，春节时常吃。饺子的形状像古代的金元宝，人们相信吃饺子会带来好运。',
      ko: '만두(饺子)는 전통 음식으로 설날에 자주 먹습니다. 옛 금괴 모양이라 행운을 가져온다고 믿습니다.',
      ja: '餃子は伝統的な食べ物で、春節によく食べます。昔の金の形に似ているので、幸運を呼ぶと信じられています。',
    },
    wordIds: ['chi', 'rou', 'jia'],
  },
  {
    id: 'spring-festival', icon: '🧧', unlockAt: 50,
    title: { vi: 'Tết Nguyên Đán (春节)', en: 'Spring Festival (春节)', zh: '春节', ko: '춘절 (설날)', ja: '春節' },
    body: {
      vi: 'Tết Nguyên Đán là lễ lớn nhất của người Trung Quốc. Cả nhà sum họp ăn bữa cơm tất niên, trẻ em nhận lì xì đỏ, pháo hoa và đèn lồng đỏ khắp nơi. Màu đỏ tượng trưng cho may mắn.',
      en: 'Spring Festival is China\u2019s biggest holiday. Families gather for a reunion dinner, children receive red envelopes, and red lanterns are everywhere. Red symbolizes good luck.',
      zh: '春节是中国最大的节日。全家人一起吃年夜饭，孩子们收红包，到处都是红灯笼。红色象征好运。',
      ko: '춘절은 중국 최대의 명절입니다. 가족이 모여 밥을 먹고 아이들은 빨간 봉투를 받습니다. 빨간색은 행운을 상징합니다.',
      ja: '春節は中国最大の祝日です。家族が集まって食事をし、子供は赤い封筒をもらいます。赤は幸運の象徴です。',
    },
    wordIds: ['hong-se', 'jia', 'deng'],
  },
  {
    id: 'shanghai', icon: '🌆', unlockAt: 60,
    title: { vi: 'Thượng Hải — thành phố hiện đại', en: 'Shanghai — the modern city', zh: '上海 — 现代化大都市', ko: '상하이 — 현대 도시', ja: '上海 — 現代都市' },
    body: {
      vi: 'Thượng Hải là thành phố lớn và hiện đại nhất Trung Quốc, bên bờ sông Hoàng Phố. Bến Thượng Hải (Ngoại Than) có những tòa nhà cổ châu Âu đối diện tháp truyền hình Đông Phương Minh Châu.',
      en: 'Shanghai is China\u2019s largest, most modern city on the Huangpu River. The Bund\u2019s old European buildings face the Oriental Pearl Tower across the river.',
      zh: '上海是中国最大、最现代化的城市，在黄浦江边。外滩有老欧洲建筑，对面是东方明珠塔。',
      ko: '상하이는 중국에서 가장 크고 현대적인 도시로 황푸강가에 있습니다. 와이탄의 유럽식 건물과 동방명주탑이 마주 봅니다.',
      ja: '上海は中国最大の現代都市で、黄浦江のほとりにあります。外灘の欧風建築と東方明珠塔が向かい合います。',
    },
    wordIds: ['cheng-shi', 'lou', 'qiao'],
  },
  {
    id: 'tea', icon: '🍵', unlockAt: 70,
    title: { vi: 'Văn hóa trà', en: 'Tea culture', zh: '茶文化', ko: '차 문화', ja: '茶文化' },
    body: {
      vi: 'Trà có nguồn gốc từ Trung Quốc hàng nghìn năm trước. Người Trung Quốc uống trà mỗi ngày: trà xanh, trà đen, trà hoa. Mời khách một tách trà là cách thể hiện sự hiếu khách.',
      en: 'Tea originated in China thousands of years ago. Chinese people drink tea daily: green tea, black tea, flower tea. Offering a guest a cup of tea shows hospitality.',
      zh: '茶起源于几千年前的中国。中国人每天喝茶：绿茶、红茶、花茶。请客人喝茶表示好客。',
      ko: '차는 수천 년 전 중국에서 시작됐습니다. 중국인은 매일 차를 마시고, 손님에게 차를 대접하는 것은 환영의 표시입니다.',
      ja: 'お茶は数千年前の中国が起源です。中国人は毎日お茶を飲み、客にお茶を出すのはもてなしの心です。',
    },
    wordIds: ['cha', 'he', 'peng-you'],
  },
  {
    id: 'mid-autumn', icon: '🥮', unlockAt: 80,
    title: { vi: 'Tết Trung Thu (中秋节)', en: 'Mid-Autumn Festival (中秋节)', zh: '中秋节', ko: '중추절', ja: '中秋節' },
    body: {
      vi: 'Tết Trung Thu vào rằm tháng tám âm lịch, cả nhà ngắm trăng tròn và ăn bánh trung thu. Trăng tròn tượng trưng cho đoàn viên, vì vậy người xa nhà càng nhớ gia đình vào ngày này.',
      en: 'Mid-Autumn Festival falls on the 15th day of the 8th lunar month. Families admire the full moon and eat mooncakes. The round moon symbolizes reunion.',
      zh: '中秋节在农历八月十五，全家人一起赏月、吃月饼。圆月象征团圆。',
      ko: '중추절은 음력 8월 15일, 가족이 보름달을 보고 월병을 먹습니다. 둥근 달은 단란을 상징합니다.',
      ja: '中秋節は旧暦8月15日、家族で満月を眺め月餅を食べます。丸い月は団らんの象徴です。',
    },
    wordIds: ['yue-liang', 'jia', 'chi'],
  },
  {
    id: 'xian', icon: '🏺', unlockAt: 90,
    title: { vi: 'Tây An và đội quân đất nung', en: 'Xi\u2019an and the Terracotta Army', zh: '西安和兵马俑', ko: '시안과 병마용', ja: '西安と兵馬俑' },
    body: {
      vi: 'Tây An là cố đô của nhiều triều đại. Năm 1974, người ta đào được đội quân đất nung — hàng nghìn tượng binh sĩ bằng đất nung canh giữ lăng mộ Tần Thủy Hoàng, hoàng đế đầu tiên của Trung Quốc.',
      en: 'Xi\u2019an was the capital of many dynasties. In 1974 the Terracotta Army was unearthed — thousands of clay soldiers guarding the tomb of Qin Shi Huang, China\u2019s first emperor.',
      zh: '西安是许多朝代的古都。1974年，人们挖出了兵马俑——几千个陶俑士兵，守护秦始皇的陵墓。',
      ko: '시안은 여러 왕조의 수도였습니다. 1974년 진시황릉을 지키는 수천 개의 병마용이 발굴됐습니다.',
      ja: '西安は多くの王朝の都でした。1974年、秦の始皇帝陵を守る数千の兵馬俑が発見されました。',
    },
    wordIds: ['cheng-shi', 'can-guan', 'zhao-pian'],
  },
  {
    id: 'monkey-king', icon: '🐵', unlockAt: 100,
    title: { vi: 'Tôn Ngộ Không và Tây Du Ký', en: 'The Monkey King and Journey to the West', zh: '孙悟空和《西游记》', ko: '손오공과 서유기', ja: '孫悟空と西遊記' },
    body: {
      vi: 'Tây Du Ký là một trong bốn tiểu thuyết cổ điển lớn của Trung Quốc, kể chuyện Đường Tăng cùng Tôn Ngộ Không, Trư Bát Giới và Sa Tăng đi thỉnh kinh. Tôn Ngộ Không có 72 phép biến hóa, bay trên mây cân đẩu.',
      en: 'Journey to the West is one of China\u2019s four great classical novels: the monk Tang Sanzang travels with the Monkey King, Pigsy and Sandy to fetch scriptures. The Monkey King has 72 transformations and flies on a cloud.',
      zh: '《西游记》是中国四大名著之一，讲唐僧和孙悟空、猪八戒、沙僧去取经的故事。孙悟空有七十二变，还会翻筋斗云。',
      ko: '서유기는 중국 4대 고전 소설 중 하나로, 당승과 손오공 일행이 경전을 구하러 가는 이야기입니다. 손오공은 72가지 변신술을 씁니다.',
      ja: '『西遊記』は中国の四大名著の一つで、三蔵法師と孫悟空たちが経典を求める物語です。孫悟空は七十二の変化を使います。',
    },
    wordIds: ['hou-zi', 'shu-book', 'lu'],
  },
  {
    id: 'dragon', icon: '🐲', unlockAt: 110,
    title: { vi: 'Rồng — biểu tượng may mắn', en: 'The dragon — a symbol of luck', zh: '龙 — 吉祥的象征', ko: '용 — 행운의 상징', ja: '龍 — 幸運の象徴' },
    body: {
      vi: 'Khác với phương Tây, rồng trong văn hóa Trung Quốc tượng trưng cho may mắn, sức mạnh và mưa thuận gió hòa. Ngày Tết có múa rồng, và người Trung Quốc tự gọi mình là "con cháu của rồng".',
      en: 'Unlike in the West, the Chinese dragon symbolizes luck, power and good rain. Dragon dances are performed at New Year, and Chinese people call themselves "descendants of the dragon".',
      zh: '在中国文化里，龙象征吉祥、力量和风调雨顺。春节有舞龙，中国人自称“龙的传人”。',
      ko: '중국 문화에서 용은 행운과 힘, 풍요를 상징합니다. 설날에는 용춤을 추고, 중국인은 스스로를 "용의 후손"이라 합니다.',
      ja: '中国文化では龍は幸運と力、豊かな雨の象徴です。春節には龍舞があり、中国人は自らを「龍の末裔」と呼びます。',
    },
    wordIds: ['yu-rain', 'hong-se', 'xing-xing'],
  },
  {
    id: 'hotpot', icon: '🍲', unlockAt: 120,
    title: { vi: 'Lẩu — bữa ăn của bạn bè', en: 'Hotpot — a meal for friends', zh: '火锅 — 朋友的聚餐', ko: '훠궈 — 친구와의 식사', ja: '火鍋 — 友達との食事' },
    body: {
      vi: 'Lẩu (火锅) là nồi nước dùng sôi ở giữa bàn, mọi người tự nhúng thịt, rau và mì vào nấu. Ăn lẩu cùng bạn bè vào ngày lạnh là niềm vui lớn của người Trung Quốc.',
      en: 'Hotpot (火锅) is a simmering pot in the middle of the table where everyone cooks meat, vegetables and noodles. Sharing hotpot with friends on a cold day is a great joy in China.',
      zh: '火锅是桌子中间一锅沸腾的汤，大家自己涮肉、菜和面条。冷天和朋友一起吃火锅是中国人的一大乐趣。',
      ko: '훠궈는 탁자 가운데 끓는 냄비에 고기·채소·면을 직접 익혀 먹는 음식입니다. 추운 날 친구들과 먹는 훠궈는 큰 즐거움입니다.',
      ja: '火鍋はテーブルの真ん中の鍋で肉や野菜、麺を自分で煮て食べる料理です。寒い日に友達と囲む火鍋は大きな楽しみです。',
    },
    wordIds: ['rou', 'peng-you', 'chi'],
  },
];

export function cardById(id) {
  return CULTURE_CARDS.find((c) => c.id === id) || null;
}

// Thẻ đã mở khóa theo số từ đã học.
export function unlockedCards(learnedCount) {
  return CULTURE_CARDS.filter((c) => (learnedCount || 0) >= c.unlockAt);
}

// Thẻ sắp mở tiếp theo (null nếu đã mở hết).
export function nextCard(learnedCount) {
  return CULTURE_CARDS.find((c) => (learnedCount || 0) < c.unlockAt) || null;
}

export function cardTitle(card, lang) {
  if (!card) return '';
  return card.title[lang] || card.title.vi;
}

export function cardBody(card, lang) {
  if (!card) return '';
  return card.body[lang] || card.body.vi;
}
