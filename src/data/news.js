// Học qua tin ngắn tự soạn — logic thuần JS, kiểm thử offline được.
// Mỗi bài tin ngắn gồm tiêu đề + các câu (chữ Hán + Pinyin + dịch Việt/Anh) +
// 3 câu hỏi đọc hiểu. Nội dung tự soạn nguyên bản, chỉ dùng từ trong từ vựng của ứng dụng
// để người học chạm từ nào cũng tra được nghĩa.

export const NEWS_ARTICLES = [
  {
    id: 'tin-thoi-tiet', hsk: 1,
    titleVi: 'Thời tiết cuối tuần',
    titleEn: 'Weekend Weather',
    icon: 'sun',
    sentences: [
      { zh: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', vi: 'Hôm nay thời tiết rất đẹp.', en: 'The weather is very nice today.', wordIds: ['jin-tian'] },
      { zh: '太阳出来了，天上有白云。', pinyin: 'Tàiyáng chūlái le, tiān shàng yǒu báiyún.', vi: 'Mặt trời đã mọc, trên trời có mây trắng.', en: 'The sun is out and there are white clouds in the sky.', wordIds: ['tai-yang', 'yun'] },
      { zh: '明天会下雨，请带雨伞。', pinyin: 'Míngtiān huì xiàyǔ, qǐng dài yǔsǎn.', vi: 'Ngày mai sẽ mưa, xin hãy mang ô.', en: 'It will rain tomorrow, please bring an umbrella.', wordIds: ['ming-tian', 'yu-rain', 'yu-san'] },
      { zh: '晚上风很大，有点儿冷。', pinyin: 'Wǎnshang fēng hěn dà, yǒudiǎnr lěng.', vi: 'Buổi tối gió rất to, hơi lạnh.', en: 'In the evening the wind is strong and it is a bit cold.', wordIds: ['wan-shang', 'feng'] },
      { zh: '星期天我们去海边玩。', pinyin: 'Xīngqītiān wǒmen qù hǎibiān wán.', vi: 'Chủ Nhật chúng tôi đi biển chơi.', en: 'On Sunday we will go to the seaside to play.', wordIds: ['xing-qi', 'hai-bian'] },
    ],
    questions: [
      {
        qVi: 'Hôm nay thời tiết thế nào?', qEn: 'How is the weather today?',
        optionsVi: ['Rất đẹp', 'Mưa to', 'Có tuyết'], optionsEn: ['Very nice', 'Heavy rain', 'Snowy'], answer: 0,
      },
      {
        qVi: 'Ngày mai cần mang theo gì?', qEn: 'What should you bring tomorrow?',
        optionsVi: ['Mũ', 'Ô (dù)', 'Kính mắt'], optionsEn: ['A hat', 'An umbrella', 'Glasses'], answer: 1,
      },
      {
        qVi: 'Chủ Nhật mọi người đi đâu?', qEn: 'Where will everyone go on Sunday?',
        optionsVi: ['Đi học', 'Đi chợ', 'Đi biển'], optionsEn: ['To school', 'To the market', 'To the seaside'], answer: 2,
      },
    ],
  },
  {
    id: 'tin-truong-hoc', hsk: 2,
    titleVi: 'Ngày hội ở trường',
    titleEn: 'School Festival Day',
    icon: 'school',
    sentences: [
      { zh: '今天学校有活动。', pinyin: 'Jīntiān xuéxiào yǒu huódòng.', vi: 'Hôm nay trường có hoạt động.', en: 'There is an activity at school today.', wordIds: ['jin-tian', 'xue-xiao'] },
      { zh: '学生们在院子里唱歌。', pinyin: 'Xuéshengmen zài yuànzi lǐ chànggē.', vi: 'Các học sinh hát trong sân.', en: 'The students sing in the yard.', wordIds: ['xue-sheng', 'yuan-zi'] },
      { zh: '老师给我们拍照。', pinyin: 'Lǎoshī gěi wǒmen pāizhào.', vi: 'Giáo viên chụp ảnh cho chúng tôi.', en: 'The teacher takes photos of us.', wordIds: ['lao-shi', 'xiang-ji'] },
      { zh: '大家都很开心。', pinyin: 'Dàjiā dōu hěn kāixīn.', vi: 'Mọi người đều rất vui.', en: 'Everyone is very happy.', wordIds: [] },
      { zh: '明天我们有汉语考试。', pinyin: 'Míngtiān wǒmen yǒu Hànyǔ kǎoshì.', vi: 'Ngày mai chúng tôi có kỳ thi tiếng Hán.', en: 'Tomorrow we have a Chinese exam.', wordIds: ['ming-tian', 'han-yu', 'kao-shi'] },
    ],
    questions: [
      {
        qVi: 'Học sinh hát ở đâu?', qEn: 'Where do the students sing?',
        optionsVi: ['Trong phòng', 'Trong sân', 'Ở biển'], optionsEn: ['In the room', 'In the yard', 'At the sea'], answer: 1,
      },
      {
        qVi: 'Ai chụp ảnh cho học sinh?', qEn: 'Who takes photos of the students?',
        optionsVi: ['Giáo viên', 'Bố mẹ', 'Tài xế'], optionsEn: ['The teacher', 'The parents', 'The driver'], answer: 0,
      },
      {
        qVi: 'Ngày mai có kỳ thi môn gì?', qEn: 'What exam is there tomorrow?',
        optionsVi: ['Toán', 'Tiếng Hán', 'Âm nhạc'], optionsEn: ['Math', 'Chinese', 'Music'], answer: 1,
      },
    ],
  },
  {
    id: 'tin-thanh-pho', hsk: 2,
    titleVi: 'Thành phố mới',
    titleEn: 'The New City',
    icon: 'city',
    sentences: [
      { zh: '这个城市很大，有很多楼。', pinyin: 'Zhège chéngshì hěn dà, yǒu hěn duō lóu.', vi: 'Thành phố này rất lớn, có nhiều tòa nhà.', en: 'This city is big, with many buildings.', wordIds: ['cheng-shi', 'lou'] },
      { zh: '商店和市场都在学校旁边。', pinyin: 'Shāngdiàn hé shìchǎng dōu zài xuéxiào pángbiān.', vi: 'Cửa hàng và chợ đều ở cạnh trường học.', en: 'The shops and the market are next to the school.', wordIds: ['shang-dian', 'shi-chang', 'xue-xiao'] },
      { zh: '人们坐公共汽车去上班。', pinyin: 'Rénmen zuò gōnggòng qìchē qù shàngbān.', vi: 'Mọi người đi xe buýt đi làm.', en: 'People take the bus to work.', wordIds: ['gong-gong-qi-che', 'shang-ban'] },
      { zh: '河上有一座新桥。', pinyin: 'Hé shàng yǒu yí zuò xīn qiáo.', vi: 'Trên sông có một cây cầu mới.', en: 'There is a new bridge over the river.', wordIds: ['qiao'] },
      { zh: '晚上城市很漂亮。', pinyin: 'Wǎnshang chéngshì hěn piàoliang.', vi: 'Buổi tối thành phố rất đẹp.', en: 'The city is beautiful at night.', wordIds: ['wan-shang', 'cheng-shi'] },
    ],
    questions: [
      {
        qVi: 'Cửa hàng và chợ ở đâu?', qEn: 'Where are the shops and the market?',
        optionsVi: ['Cạnh trường học', 'Ở bờ biển', 'Trên núi'], optionsEn: ['Next to the school', 'At the seaside', 'On the mountain'], answer: 0,
      },
      {
        qVi: 'Mọi người đi làm bằng gì?', qEn: 'How do people go to work?',
        optionsVi: ['Máy bay', 'Xe buýt', 'Thuyền'], optionsEn: ['By plane', 'By bus', 'By boat'], answer: 1,
      },
      {
        qVi: 'Trên sông có gì mới?', qEn: 'What is new over the river?',
        optionsVi: ['Một cây cầu', 'Một khách sạn', 'Một trường học'], optionsEn: ['A bridge', 'A hotel', 'A school'], answer: 0,
      },
    ],
  },
  {
    id: 'tin-cong-nghe', hsk: 3,
    titleVi: 'Điện thoại mới',
    titleEn: 'The New Phone',
    icon: 'mobile',
    sentences: [
      { zh: '他买了一个新手机。', pinyin: 'Tā mǎi le yí gè xīn shǒujī.', vi: 'Anh ấy đã mua một chiếc điện thoại mới.', en: 'He bought a new mobile phone.', wordIds: ['mai-buy', 'shou-ji'] },
      { zh: '这个软件很好用。', pinyin: 'Zhège ruǎnjiàn hěn hǎoyòng.', vi: 'Phần mềm này rất dễ dùng.', en: 'This software is very easy to use.', wordIds: ['ruan-jian'] },
      { zh: '请不要告诉别人你的密码。', pinyin: 'Qǐng búyào gàosu biérén nǐ de mìmǎ.', vi: 'Xin đừng nói mật khẩu của bạn cho người khác.', en: 'Please do not tell anyone your password.', wordIds: ['mi-ma'] },
      { zh: '手机没电了，要充电。', pinyin: 'Shǒujī méi diàn le, yào chōngdiàn.', vi: 'Điện thoại hết pin rồi, phải sạc.', en: 'The phone is out of battery and needs charging.', wordIds: ['shou-ji', 'chong-dian'] },
      { zh: '他用手机看邮件。', pinyin: 'Tā yòng shǒujī kàn yóujiàn.', vi: 'Anh ấy dùng điện thoại xem thư điện tử.', en: 'He uses his phone to read email.', wordIds: ['shou-ji', 'you-jian'] },
    ],
    questions: [
      {
        qVi: 'Anh ấy đã mua gì?', qEn: 'What did he buy?',
        optionsVi: ['Máy tính', 'Điện thoại mới', 'Máy ảnh'], optionsEn: ['A computer', 'A new phone', 'A camera'], answer: 1,
      },
      {
        qVi: 'Không được nói cho người khác điều gì?', qEn: 'What must you not tell others?',
        optionsVi: ['Tên của bạn', 'Mật khẩu', 'Số điện thoại'], optionsEn: ['Your name', 'Your password', 'Your phone number'], answer: 1,
      },
      {
        qVi: 'Điện thoại hết pin thì phải làm gì?', qEn: 'What must you do when the phone is out of battery?',
        optionsVi: ['Mua mới', 'Sạc pin', 'Tắt máy'], optionsEn: ['Buy a new one', 'Charge it', 'Turn it off'], answer: 1,
      },
    ],
  },
  {
    id: 'tin-suc-khoe', hsk: 3,
    titleVi: 'Giữ gìn sức khỏe',
    titleEn: 'Staying Healthy',
    icon: 'health',
    sentences: [
      { zh: '运动让身体健康。', pinyin: 'Yùndòng ràng shēntǐ jiànkāng.', vi: 'Vận động giúp cơ thể khỏe mạnh.', en: 'Exercise keeps the body healthy.', wordIds: ['shen-ti', 'jian-kang'] },
      { zh: '我每天早上跑步。', pinyin: 'Wǒ měitiān zǎoshang pǎobù.', vi: 'Tôi chạy bộ mỗi buổi sáng.', en: 'I run every morning.', wordIds: ['zao-shang', 'pao'] },
      { zh: '感冒了要多喝水，多休息。', pinyin: 'Gǎnmào le yào duō hē shuǐ, duō xiūxi.', vi: 'Bị cảm phải uống nhiều nước, nghỉ nhiều.', en: 'When you catch a cold, drink more water and rest more.', wordIds: ['gan-mao', 'shui', 'xiu-xi'] },
      { zh: '生病了要去医院看医生。', pinyin: 'Shēngbìng le yào qù yīyuàn kàn yīshēng.', vi: 'Ốm thì phải đến bệnh viện khám bác sĩ.', en: 'When you are sick, go to the hospital to see a doctor.', wordIds: ['sheng-bing', 'yi-yuan', 'yi-sheng'] },
      { zh: '我每年去体检一次。', pinyin: 'Wǒ měinián qù tǐjiǎn yí cì.', vi: 'Tôi mỗi năm đi khám sức khỏe một lần.', en: 'I have a health check-up once a year.', wordIds: ['nian', 'ti-jian'] },
    ],
    questions: [
      {
        qVi: 'Tác giả chạy bộ lúc nào?', qEn: 'When does the writer run?',
        optionsVi: ['Buổi tối', 'Buổi sáng', 'Buổi trưa'], optionsEn: ['In the evening', 'In the morning', 'At noon'], answer: 1,
      },
      {
        qVi: 'Bị cảm phải làm gì?', qEn: 'What should you do when you catch a cold?',
        optionsVi: ['Uống nhiều nước, nghỉ nhiều', 'Đi du lịch', 'Ăn nhiều thịt'], optionsEn: ['Drink more water and rest more', 'Go traveling', 'Eat more meat'], answer: 0,
      },
      {
        qVi: 'Tác giả khám sức khỏe bao lâu một lần?', qEn: 'How often does the writer have a check-up?',
        optionsVi: ['Mỗi tháng', 'Mỗi năm một lần', 'Mỗi tuần'], optionsEn: ['Every month', 'Once a year', 'Every week'], answer: 1,
      },
    ],
  },
  {
    id: 'tin-du-lich', hsk: 4,
    titleVi: 'Chuyến đi biển',
    titleEn: 'A Trip to the Sea',
    icon: 'beach',
    sentences: [
      { zh: '我们坐飞机去旅行。', pinyin: 'Wǒmen zuò fēijī qù lǚxíng.', vi: 'Chúng tôi đi máy bay đi du lịch.', en: 'We take a plane to travel.', wordIds: ['fei-ji', 'lv-xing'] },
      { zh: '酒店在海边，离沙滩很近。', pinyin: 'Jiǔdiàn zài hǎibiān, lí shātān hěn jìn.', vi: 'Khách sạn ở bờ biển, rất gần bãi cát.', en: 'The hotel is by the sea, very close to the beach.', wordIds: ['jiu-dian', 'hai-bian', 'sha-tan'] },
      { zh: '导游带我们去看瀑布。', pinyin: 'Dǎoyóu dài wǒmen qù kàn pùbù.', vi: 'Hướng dẫn viên dẫn chúng tôi đi xem thác nước.', en: 'The guide takes us to see the waterfall.', wordIds: ['dao-you', 'pu-bu'] },
      { zh: '我在博物馆买了纪念品。', pinyin: 'Wǒ zài bówùguǎn mǎi le jìniànpǐn.', vi: 'Tôi đã mua quà lưu niệm ở bảo tàng.', en: 'I bought souvenirs at the museum.', wordIds: ['bo-wu-guan', 'ji-nian-pin'] },
      { zh: '明天我们坐火车回家。', pinyin: 'Míngtiān wǒmen zuò huǒchē huí jiā.', vi: 'Ngày mai chúng tôi đi tàu hỏa về nhà.', en: 'Tomorrow we take the train home.', wordIds: ['ming-tian', 'huo-che', 'jia'] },
    ],
    questions: [
      {
        qVi: 'Khách sạn ở đâu?', qEn: 'Where is the hotel?',
        optionsVi: ['Trên núi', 'Ở bờ biển', 'Trong thành phố'], optionsEn: ['On the mountain', 'By the sea', 'In the city'], answer: 1,
      },
      {
        qVi: 'Hướng dẫn viên dẫn mọi người đi xem gì?', qEn: 'What does the guide take everyone to see?',
        optionsVi: ['Thác nước', 'Trường học', 'Chợ'], optionsEn: ['The waterfall', 'The school', 'The market'], answer: 0,
      },
      {
        qVi: 'Ngày mai mọi người về nhà bằng gì?', qEn: 'How will everyone go home tomorrow?',
        optionsVi: ['Máy bay', 'Xe buýt', 'Tàu hỏa'], optionsEn: ['By plane', 'By bus', 'By train'], answer: 2,
      },
    ],
  },
];

export function newsById(id) {
  return NEWS_ARTICLES.find((a) => a.id === id) || null;
}

export function newsTitle(article, lang) {
  if (!article) return '';
  return lang === 'en' ? article.titleEn : article.titleVi;
}

export function newsSentenceText(sentence, lang) {
  if (!sentence) return '';
  return lang === 'en' ? sentence.en : sentence.vi;
}

export function newsQuestionText(question, lang) {
  if (!question) return '';
  return lang === 'en' ? question.qEn : question.qVi;
}

export function newsQuestionOptions(question, lang) {
  if (!question) return [];
  return lang === 'en' ? question.optionsEn : question.optionsVi;
}

// Mọi id từ xuất hiện trong bài tin (không trùng, giữ thứ tự).
export function newsWordIds(article) {
  const seen = new Set();
  const out = [];
  ((article && article.sentences) || []).forEach((s) => {
    (s.wordIds || []).forEach((id) => {
      if (!seen.has(id)) { seen.add(id); out.push(id); }
    });
  });
  return out;
}

// Chấm phần câu hỏi đọc hiểu của một bài tin.
export function scoreNewsQuestions(article, answers) {
  const qs = (article && article.questions) || [];
  let correct = 0;
  qs.forEach((q, i) => {
    if ((answers || [])[i] === q.answer) correct += 1;
  });
  return { correct, total: qs.length, pct: qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0 };
}

// Lọc tin ngắn theo cấp HSK (mới v1.24): level 0/'all' → tất cả.
export function newsByHsk(level) {
  if (!level || level === 'all') return NEWS_ARTICLES.slice();
  return NEWS_ARTICLES.filter((a) => (a.hsk || 1) === level);
}
