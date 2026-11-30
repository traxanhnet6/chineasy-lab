// Trò chơi theo chủ đề đời sống (mới v1.24) — logic thuần JS.
// Ba bối cảnh: đi chợ, nhà hàng, du lịch. Mỗi lượt là một tình huống hội thoại ngắn:
// đọc câu của người đối diện, chọn câu trả lời đúng nhất trong 4 lựa chọn.
// Nội dung tự soạn, dùng từ vựng sẵn có trong app (wordIds nối tới vocab.js).

export const LIFE_SCENES = [
  {
    id: 'di-cho',
    titleVi: 'Đi chợ mua đồ', titleEn: 'At the market',
    steps: [
      {
        npc: { zh: '你想买什么？', pinyin: 'Nǐ xiǎng mǎi shénme?', vi: 'Bạn muốn mua gì?', en: 'What do you want to buy?' },
        options: [
          { zh: '我想买苹果。', pinyin: 'Wǒ xiǎng mǎi píngguǒ.', vi: 'Tôi muốn mua táo.', en: 'I want to buy apples.', ok: true },
          { zh: '我去学校。', pinyin: 'Wǒ qù xuéxiào.', vi: 'Tôi đi học.', en: 'I go to school.', ok: false },
          { zh: '今天很热。', pinyin: 'Jīntiān hěn rè.', vi: 'Hôm nay nóng.', en: 'It is hot today.', ok: false },
          { zh: '他是老师。', pinyin: 'Tā shì lǎoshī.', vi: 'Anh ấy là giáo viên.', en: 'He is a teacher.', ok: false },
        ],
        wordIds: ['ping-guo'],
      },
      {
        npc: { zh: '苹果多少钱一斤？', pinyin: 'Píngguǒ duōshao qián yì jīn?', vi: 'Táo bao nhiêu tiền một cân?', en: 'How much are apples per jin?' },
        options: [
          { zh: '五块钱一斤。', pinyin: 'Wǔ kuài qián yì jīn.', vi: 'Năm tệ một cân.', en: 'Five yuan per jin.', ok: true },
          { zh: '我很忙。', pinyin: 'Wǒ hěn máng.', vi: 'Tôi rất bận.', en: 'I am busy.', ok: false },
          { zh: '谢谢你。', pinyin: 'Xièxie nǐ.', vi: 'Cảm ơn bạn.', en: 'Thank you.', ok: false },
          { zh: '明天见。', pinyin: 'Míngtiān jiàn.', vi: 'Hẹn gặp ngày mai.', en: 'See you tomorrow.', ok: false },
        ],
        wordIds: ['qian'],
      },
      {
        npc: { zh: '太贵了，便宜一点儿吧。', pinyin: 'Tài guì le, piányi yìdiǎnr ba.', vi: 'Đắt quá, rẻ hơn chút đi.', en: 'Too expensive, make it cheaper.' },
        options: [
          { zh: '好，四块钱。', pinyin: 'Hǎo, sì kuài qián.', vi: 'Được, bốn tệ.', en: 'OK, four yuan.', ok: true },
          { zh: '我不喜欢。', pinyin: 'Wǒ bù xǐhuan.', vi: 'Tôi không thích.', en: 'I do not like it.', ok: false },
          { zh: '我去吃饭。', pinyin: 'Wǒ qù chī fàn.', vi: 'Tôi đi ăn cơm.', en: 'I go to eat.', ok: false },
          { zh: '他很高兴。', pinyin: 'Tā hěn gāoxìng.', vi: 'Anh ấy rất vui.', en: 'He is happy.', ok: false },
        ],
        wordIds: [],
      },
    ],
  },
  {
    id: 'nha-hang',
    titleVi: 'Ở nhà hàng', titleEn: 'At the restaurant',
    steps: [
      {
        npc: { zh: '您好，请坐。您想吃什么？', pinyin: 'Nín hǎo, qǐng zuò. Nín xiǎng chī shénme?', vi: 'Xin chào, mời ngồi. Ngài muốn ăn gì?', en: 'Hello, please sit. What would you like to eat?' },
        options: [
          { zh: '我想吃米饭。', pinyin: 'Wǒ xiǎng chī mǐfàn.', vi: 'Tôi muốn ăn cơm.', en: 'I want rice.', ok: true },
          { zh: '我去上班。', pinyin: 'Wǒ qù shàng bān.', vi: 'Tôi đi làm.', en: 'I go to work.', ok: false },
          { zh: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ mấy giờ?', en: 'What time is it?', ok: false },
          { zh: '他是学生。', pinyin: 'Tā shì xuésheng.', vi: 'Cậu ấy là học sinh.', en: 'He is a student.', ok: false },
        ],
        wordIds: ['mi-fan'],
      },
      {
        npc: { zh: '您想喝什么？', pinyin: 'Nín xiǎng hē shénme?', vi: 'Ngài muốn uống gì?', en: 'What would you like to drink?' },
        options: [
          { zh: '我想喝茶。', pinyin: 'Wǒ xiǎng hē chá.', vi: 'Tôi muốn uống trà.', en: 'I want tea.', ok: true },
          { zh: '我买书。', pinyin: 'Wǒ mǎi shū.', vi: 'Tôi mua sách.', en: 'I buy a book.', ok: false },
          { zh: '我回家。', pinyin: 'Wǒ huí jiā.', vi: 'Tôi về nhà.', en: 'I go home.', ok: false },
          { zh: '今天星期几？', pinyin: 'Jīntiān xīngqī jǐ?', vi: 'Hôm nay thứ mấy?', en: 'What day is it today?', ok: false },
        ],
        wordIds: ['cha'],
      },
      {
        npc: { zh: '一共五十块钱。', pinyin: 'Yígòng wǔshí kuài qián.', vi: 'Tổng cộng năm mươi tệ.', en: 'Fifty yuan in total.' },
        options: [
          { zh: '给你钱，谢谢。', pinyin: 'Gěi nǐ qián, xièxie.', vi: 'Gửi bạn tiền, cảm ơn.', en: 'Here is the money, thanks.', ok: true },
          { zh: '我不吃。', pinyin: 'Wǒ bù chī.', vi: 'Tôi không ăn.', en: 'I do not eat.', ok: false },
          { zh: '他很忙。', pinyin: 'Tā hěn máng.', vi: 'Anh ấy bận.', en: 'He is busy.', ok: false },
          { zh: '我去学校。', pinyin: 'Wǒ qù xuéxiào.', vi: 'Tôi đi học.', en: 'I go to school.', ok: false },
        ],
        wordIds: ['qian', 'xie-xie'],
      },
    ],
  },
  {
    id: 'du-lich',
    titleVi: 'Đi du lịch', titleEn: 'Traveling',
    steps: [
      {
        npc: { zh: '请问，火车站在哪儿？', pinyin: 'Qǐngwèn, huǒchēzhàn zài nǎr?', vi: 'Xin hỏi, ga tàu ở đâu?', en: 'Excuse me, where is the train station?' },
        options: [
          { zh: '在前面。', pinyin: 'Zài qiánmiàn.', vi: 'Ở phía trước.', en: 'Up ahead.', ok: true },
          { zh: '我很累。', pinyin: 'Wǒ hěn lèi.', vi: 'Tôi mệt.', en: 'I am tired.', ok: false },
          { zh: '他是医生。', pinyin: 'Tā shì yīshēng.', vi: 'Anh ấy là bác sĩ.', en: 'He is a doctor.', ok: false },
          { zh: '我喜欢猫。', pinyin: 'Wǒ xǐhuan māo.', vi: 'Tôi thích mèo.', en: 'I like cats.', ok: false },
        ],
        wordIds: [],
      },
      {
        npc: { zh: '我要一张去北京的票。', pinyin: 'Wǒ yào yì zhāng qù Běijīng de piào.', vi: 'Tôi muốn một vé đi Bắc Kinh.', en: 'I want a ticket to Beijing.' },
        options: [
          { zh: '好的，一百块钱。', pinyin: 'Hǎo de, yìbǎi kuài qián.', vi: 'Được, một trăm tệ.', en: 'OK, one hundred yuan.', ok: true },
          { zh: '我不去。', pinyin: 'Wǒ bú qù.', vi: 'Tôi không đi.', en: 'I am not going.', ok: false },
          { zh: '今天下雨。', pinyin: 'Jīntiān xià yǔ.', vi: 'Hôm nay trời mưa.', en: 'It rains today.', ok: false },
          { zh: '他吃饭。', pinyin: 'Tā chī fàn.', vi: 'Anh ấy ăn cơm.', en: 'He eats.', ok: false },
        ],
        wordIds: ['bei-jing'],
      },
      {
        npc: { zh: '祝你旅行愉快！', pinyin: 'Zhù nǐ lǚxíng yúkuài!', vi: 'Chúc bạn chuyến đi vui vẻ!', en: 'Have a nice trip!' },
        options: [
          { zh: '谢谢！', pinyin: 'Xièxie!', vi: 'Cảm ơn!', en: 'Thank you!', ok: true },
          { zh: '对不起。', pinyin: 'Duìbuqǐ.', vi: 'Xin lỗi.', en: 'Sorry.', ok: false },
          { zh: '我去睡觉。', pinyin: 'Wǒ qù shuìjiào.', vi: 'Tôi đi ngủ.', en: 'I go to sleep.', ok: false },
          { zh: '他是学生。', pinyin: 'Tā shì xuésheng.', vi: 'Cậu ấy là học sinh.', en: 'He is a student.', ok: false },
        ],
        wordIds: ['xie-xie'],
      },
    ],
  },
];

export function lifeSceneById(id) {
  return LIFE_SCENES.find((s) => s.id === id) || null;
}

export function lifeSceneTitle(scene, lang) {
  if (!scene) return '';
  return lang === 'en' ? scene.titleEn : scene.titleVi;
}

// Chấm một bối cảnh: answers = mảng chỉ số lựa chọn từng bước.
export function scoreLifeScene(scene, answers) {
  const steps = (scene && scene.steps) || [];
  let correct = 0;
  steps.forEach((step, i) => {
    const picked = step.options[(answers || [])[i]];
    if (picked && picked.ok) correct += 1;
  });
  return { correct, total: steps.length, pct: steps.length ? Math.round((correct / steps.length) * 100) : 0 };
}

// Từ vựng xuất hiện trong bối cảnh (để đưa vào SRS sau khi chơi).
export function lifeSceneWordIds(scene) {
  const ids = new Set();
  ((scene && scene.steps) || []).forEach((s) => (s.wordIds || []).forEach((id) => ids.add(id)));
  return [...ids];
}
