// Hội thoại mẫu theo tình huống — nội dung tự soạn, logic thuần JS.
// Mỗi hội thoại: các câu thoại 2 vai (A/B), kèm câu hỏi điền thoại còn thiếu ở cuối.
// Tiếng Trung/Hàn/Nhật tạm hiện bản tiếng Việt (giống truyện), phát triển sau.

export const DIALOGS = [
  {
    id: 'chao-hoi',
    titleVi: 'Chào hỏi làm quen',
    titleEn: 'Greetings & Introductions',
    lines: [
      { role: 'A', zh: '你好！', pinyin: 'Nǐ hǎo!', vi: 'Xin chào!', en: 'Hello!', wordIds: ['ni-hao'] },
      { role: 'B', zh: '你好！你叫什么名字？', pinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', vi: 'Xin chào! Bạn tên là gì?', en: 'Hello! What is your name?', wordIds: ['ni-hao', 'ni'] },
      { role: 'A', zh: '我叫小明，我是越南人。', pinyin: 'Wǒ jiào Xiǎo Míng, wǒ shì Yuènán rén.', vi: 'Tôi tên Tiểu Minh, tôi là người Việt Nam.', en: 'My name is Xiaoming, I am Vietnamese.', wordIds: ['wo', 'shi', 'yue-nan'] },
      { role: 'B', zh: '很高兴认识你！', pinyin: 'Hěn gāoxìng rènshi nǐ!', vi: 'Rất vui được làm quen với bạn!', en: 'Nice to meet you!', wordIds: ['ni'] },
      { role: 'A', zh: '我也很高兴。再见！', pinyin: 'Wǒ yě hěn gāoxìng. Zàijiàn!', vi: 'Tôi cũng rất vui. Tạm biệt!', en: 'Me too. Goodbye!', wordIds: ['wo', 'zai-jian'] },
    ],
    quiz: {
      blankIndex: 1,
      optionsZh: ['你好！你叫什么名字？', '谢谢你的帮助。', '对不起，我来晚了。'],
      optionsVi: ['Xin chào! Bạn tên là gì?', 'Cảm ơn sự giúp đỡ của bạn.', 'Xin lỗi, tôi đến muộn rồi.'],
      optionsEn: ['Hello! What is your name?', 'Thank you for your help.', 'Sorry, I am late.'],
      answer: 0,
    },
  },
  {
    id: 'hoi-duong',
    titleVi: 'Hỏi đường',
    titleEn: 'Asking for Directions',
    lines: [
      { role: 'A', zh: '请问，学校在哪儿？', pinyin: 'Qǐngwèn, xuéxiào zài nǎr?', vi: 'Xin hỏi, trường học ở đâu?', en: 'Excuse me, where is the school?', wordIds: ['qing', 'xue-xiao'] },
      { role: 'B', zh: '学校在商店旁边。', pinyin: 'Xuéxiào zài shāngdiàn pángbiān.', vi: 'Trường học ở cạnh cửa hàng.', en: 'The school is next to the shop.', wordIds: ['xue-xiao', 'shang-dian'] },
      { role: 'A', zh: '远不远？', pinyin: 'Yuǎn bù yuǎn?', vi: 'Có xa không?', en: 'Is it far?', wordIds: ['bu'] },
      { role: 'B', zh: '不远，走路五分钟。', pinyin: 'Bù yuǎn, zǒulù wǔ fēnzhōng.', vi: 'Không xa, đi bộ năm phút.', en: 'Not far, five minutes on foot.', wordIds: ['bu', 'zou', 'wu'] },
      { role: 'A', zh: '谢谢你！', pinyin: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!', en: 'Thank you!', wordIds: ['xie-xie', 'ni'] },
    ],
    quiz: {
      blankIndex: 3,
      optionsZh: ['不远，走路五分钟。', '我没有钱了。', '今天我很忙。'],
      optionsVi: ['Không xa, đi bộ năm phút.', 'Tôi hết tiền rồi.', 'Hôm nay tôi rất bận.'],
      optionsEn: ['Not far, five minutes on foot.', 'I have no money left.', 'I am very busy today.'],
      answer: 0,
    },
  },
  {
    id: 'goi-mon',
    titleVi: 'Gọi món ăn',
    titleEn: 'Ordering Food',
    lines: [
      { role: 'A', zh: '你好，我要一碗米饭。', pinyin: 'Nǐ hǎo, wǒ yào yì wǎn mǐfàn.', vi: 'Xin chào, tôi muốn một bát cơm.', en: 'Hello, I would like a bowl of rice.', wordIds: ['ni-hao', 'wo', 'mi-fan'] },
      { role: 'B', zh: '你要喝什么？', pinyin: 'Nǐ yào hē shénme?', vi: 'Bạn muốn uống gì?', en: 'What would you like to drink?', wordIds: ['ni', 'he'] },
      { role: 'A', zh: '我要一杯茶。', pinyin: 'Wǒ yào yì bēi chá.', vi: 'Tôi muốn một tách trà.', en: 'I would like a cup of tea.', wordIds: ['wo', 'cha'] },
      { role: 'B', zh: '好的，请等一下。', pinyin: 'Hǎo de, qǐng děng yíxià.', vi: 'Được, xin chờ một chút.', en: 'Okay, please wait a moment.', wordIds: ['qing'] },
      { role: 'A', zh: '谢谢！多少钱？', pinyin: 'Xièxie! Duōshao qián?', vi: 'Cảm ơn! Bao nhiêu tiền?', en: 'Thank you! How much is it?', wordIds: ['xie-xie', 'duo-shao', 'qian'] },
    ],
    quiz: {
      blankIndex: 2,
      optionsZh: ['我要一杯茶。', '我去学校。', '小猫在睡觉。'],
      optionsVi: ['Tôi muốn một tách trà.', 'Tôi đi đến trường.', 'Mèo nhỏ đang ngủ.'],
      optionsEn: ['I would like a cup of tea.', 'I go to school.', 'The little cat is sleeping.'],
      answer: 0,
    },
  },
  {
    id: 'mua-sam',
    titleVi: 'Mua sắm hỏi giá',
    titleEn: 'Shopping & Asking Prices',
    lines: [
      { role: 'A', zh: '这件衣服多少钱？', pinyin: 'Zhè jiàn yīfu duōshao qián?', vi: 'Chiếc áo này bao nhiêu tiền?', en: 'How much is this piece of clothing?', wordIds: ['jian', 'yi-fu', 'duo-shao', 'qian'] },
      { role: 'B', zh: '一百块。', pinyin: 'Yì bǎi kuài.', vi: 'Một trăm tệ.', en: 'One hundred yuan.', wordIds: ['yi'] },
      { role: 'A', zh: '太贵了，便宜一点儿吧。', pinyin: 'Tài guì le, piányi yìdiǎnr ba.', vi: 'Đắt quá, rẻ một chút đi.', en: 'Too expensive, a bit cheaper please.', wordIds: ['gui', 'pian-yi'] },
      { role: 'B', zh: '八十块，怎么样？', pinyin: 'Bāshí kuài, zěnmeyàng?', vi: 'Tám mươi tệ, thế nào?', en: 'Eighty yuan, how about that?', wordIds: ['ba', 'shi10'] },
      { role: 'A', zh: '好，我买了。', pinyin: 'Hǎo, wǒ mǎi le.', vi: 'Được, tôi mua.', en: 'Okay, I will buy it.', wordIds: ['wo', 'mai-buy'] },
    ],
    quiz: {
      blankIndex: 2,
      optionsZh: ['太贵了，便宜一点儿吧。', '我八点上班。', '护照在包里。'],
      optionsVi: ['Đắt quá, rẻ một chút đi.', 'Tôi đi làm lúc tám giờ.', 'Hộ chiếu ở trong túi.'],
      optionsEn: ['Too expensive, a bit cheaper please.', 'I go to work at eight.', 'The passport is in the bag.'],
      answer: 0,
    },
  },
];

export function dialogById(id) {
  return DIALOGS.find((d) => d.id === id) || null;
}

export function dialogTitle(dialog, lang) {
  if (lang === 'en') return dialog.titleEn;
  return dialog.titleVi;
}

export function dialogLineText(line, lang) {
  if (lang === 'en') return line.en;
  return line.vi;
}

export function dialogQuizOptions(dialog, lang) {
  if (lang === 'en') return dialog.quiz.optionsEn;
  return dialog.quiz.optionsVi;
}

export function dialogWordIds(dialog) {
  const seen = {};
  const out = [];
  (dialog.lines || []).forEach((l) => {
    (l.wordIds || []).forEach((id) => {
      if (!seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    });
  });
  return out;
}
