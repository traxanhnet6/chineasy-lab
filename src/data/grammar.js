// Ngữ pháp cơ bản — tự soạn nguyên bản (không dùng dữ liệu của Laoshi hay Chineasy).
// Kiểu Laoshi: mỗi điểm ngữ pháp có mẫu câu + giải thích ngắn + ví dụ + bài tập chọn câu đúng.
// Giải thích đủ 5 tiếng (Việt gốc, Anh đầy đủ, Trung/Hàn/Nhật bản ngắn).
// Ví dụ dịch Việt + Anh; tiếng khác hiện bản dịch Anh qua hàm grammarExampleText().

export const GRAMMAR_POINTS = [
  {
    id: 'shi', level: 1, pattern: 'A 是 B',
    title: { vi: 'Động từ 是 (là)', en: 'The verb 是 (to be)', zh: '动词“是”', ko: '동사 是 (이다)', ja: '動詞「是」（〜である）' },
    explain: {
      vi: '是 nối hai danh từ để nói "A là B" (nghề nghiệp, quốc tịch, quan hệ). Không dùng 是 trước tính từ: nói 我很高, không nói 我是高。',
      en: '是 links two nouns to say "A is B" (jobs, nationalities, relationships). Do not use 是 before adjectives: say 我很高, not 我是高。',
      zh: '“是”连接两个名词，表示“A是B”。形容词前不用“是”。',
      ko: '是는 두 명사를 이어 "A는 B이다"라고 합니다. 형용사 앞에는 쓰지 않습니다.',
      ja: '「是」は名詞同士をつないで「AはBである」と言います。形容詞の前には使いません。',
    },
    examples: [
      { zh: '我是学生。', pinyin: 'Wǒ shì xuésheng.', vi: 'Tôi là học sinh.', en: 'I am a student.', ko: '저는 학생입니다.', ja: '私は学生です。' },
      { zh: '他是老师。', pinyin: 'Tā shì lǎoshī.', vi: 'Anh ấy là giáo viên.', en: 'He is a teacher.', ko: '그는 선생님입니다.', ja: '彼は先生です。' },
      { zh: '这是我的书。', pinyin: 'Zhè shì wǒ de shū.', vi: 'Đây là sách của tôi.', en: 'This is my book.', ko: '이것은 제 책입니다.', ja: 'これは私の本です。' },
    ],
    quiz: {
      options: [
        { zh: '我很高。', pinyin: 'Wǒ hěn gāo.' },
        { zh: '我是高。', pinyin: 'Wǒ shì gāo.' },
        { zh: '我高是。', pinyin: 'Wǒ gāo shì.' },
      ],
      answerIndex: 0,
    },
  },
  {
    id: 'bu', level: 1, pattern: '不 + động từ / tính từ',
    title: { vi: 'Phủ định 不', en: 'Negation with 不', zh: '否定词“不”', ko: '부정 不', ja: '否定の「不」' },
    explain: {
      vi: '不 đặt trước động từ hoặc tính từ để phủ định ở hiện tại/tương lai và thói quen: 我不去 (tôi không đi). Phủ định của 是 là 不是。',
      en: '不 goes before a verb or adjective to negate present/future actions and habits: 我不去 (I am not going). The negative of 是 is 不是.',
      zh: '“不”放在动词或形容词前，表示否定。“是”的否定是“不是”。',
      ko: '不는 동사나 형용사 앞에 두어 현재·미래와 습관을 부정합니다. 是의 부정은 不是입니다.',
      ja: '「不」は動詞や形容詞の前に置き、現在・未来や習慣を否定します。「是」の否定は「不是」です。',
    },
    examples: [
      { zh: '我不喝茶。', pinyin: 'Wǒ bù hē chá.', vi: 'Tôi không uống trà.', en: 'I do not drink tea.', ko: '저는 차를 마시지 않습니다.', ja: '私はお茶を飲みません。' },
      { zh: '他不是医生。', pinyin: 'Tā bú shì yīshēng.', vi: 'Anh ấy không phải bác sĩ.', en: 'He is not a doctor.', ko: '그는 의사가 아닙니다.', ja: '彼は医者ではありません。' },
      { zh: '今天不冷。', pinyin: 'Jīntiān bù lěng.', vi: 'Hôm nay không lạnh.', en: 'It is not cold today.', ko: '오늘은 춥지 않습니다.', ja: '今日は寒くありません。' },
    ],
    quiz: {
      options: [
        { zh: '我去不学校。', pinyin: 'Wǒ qù bù xuéxiào.' },
        { zh: '我不去学校。', pinyin: 'Wǒ bú qù xuéxiào.' },
        { zh: '不我去学校。', pinyin: 'Bù wǒ qù xuéxiào.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'you', level: 1, pattern: 'A 有 B',
    title: { vi: 'Động từ 有 (có)', en: 'The verb 有 (to have)', zh: '动词“有”', ko: '동사 有 (있다)', ja: '動詞「有」（持っている）' },
    explain: {
      vi: '有 nghĩa là "có" (sở hữu hoặc tồn tại): 我有书 (tôi có sách), 桌子上有书 (trên bàn có sách). Phủ định của 有 là 没有, không dùng 不有。',
      en: '有 means "to have" or "there is": 我有书 (I have a book), 桌子上有书 (there is a book on the table). Its negative is 没有, never 不有.',
      zh: '“有”表示拥有或存在。否定形式是“没有”，不用“不有”。',
      ko: '有는 "있다/가지고 있다"입니다. 부정은 没有이며 不有는 쓰지 않습니다.',
      ja: '「有」は所有や存在を表します。否定は「没有」で、「不有」とは言いません。',
    },
    examples: [
      { zh: '我有一只猫。', pinyin: 'Wǒ yǒu yì zhī māo.', vi: 'Tôi có một con mèo.', en: 'I have a cat.', ko: '저는 고양이 한 마리가 있습니다.', ja: '私は猫を一匹飼っています。' },
      { zh: '他没有钱。', pinyin: 'Tā méiyǒu qián.', vi: 'Anh ấy không có tiền.', en: 'He has no money.', ko: '그는 돈이 없습니다.', ja: '彼はお金がありません。' },
      { zh: '房间里有床。', pinyin: 'Fángjiān lǐ yǒu chuáng.', vi: 'Trong phòng có giường.', en: 'There is a bed in the room.', ko: '방 안에 침대가 있습니다.', ja: '部屋にベッドがあります。' },
    ],
    quiz: {
      options: [
        { zh: '我不有狗。', pinyin: 'Wǒ bù yǒu gǒu.' },
        { zh: '我有不狗。', pinyin: 'Wǒ yǒu bù gǒu.' },
        { zh: '我没有狗。', pinyin: 'Wǒ méiyǒu gǒu.' },
      ],
      answerIndex: 2,
    },
  },
  {
    id: 'de', level: 1, pattern: 'A 的 B',
    title: { vi: 'Trợ từ 的 (của)', en: 'The particle 的 (possession)', zh: '助词“的”', ko: '조사 的 (의)', ja: '助詞「的」（〜の）' },
    explain: {
      vi: '的 nối người sở hữu với vật: 我的书 (sách của tôi), 老师的电脑 (máy tính của giáo viên). Với quan hệ thân thiết (gia đình) có thể bỏ 的: 我妈妈。',
      en: '的 links an owner to a thing: 我的书 (my book), 老师的电脑 (the teacher\u2019s computer). With close family you may drop 的: 我妈妈.',
      zh: '“的”连接所有者和事物，如“我的书”。亲属关系可以省略“的”。',
      ko: '的는 소유자와 사물을 잇습니다. 가족 관계에서는 생략할 수 있습니다.',
      ja: '「的」は所有者と物をつなぎます。家族の場合は省略できます。',
    },
    examples: [
      { zh: '这是妈妈的包。', pinyin: 'Zhè shì māma de bāo.', vi: 'Đây là túi của mẹ.', en: 'This is Mom\u2019s bag.', ko: '이것은 엄마의 가방입니다.', ja: 'これは母のバッグです。' },
      { zh: '我的学校很大。', pinyin: 'Wǒ de xuéxiào hěn dà.', vi: 'Trường của tôi rất lớn.', en: 'My school is big.', ko: '제 학교는 큽니다.', ja: '私の学校は大きいです。' },
      { zh: '红色的衣服很贵。', pinyin: 'Hóngsè de yīfu hěn guì.', vi: 'Quần áo màu đỏ rất đắt.', en: 'Red clothes are expensive.', ko: '빨간 옷은 비쌉니다.', ja: '赤い服は高いです。' },
    ],
    quiz: {
      options: [
        { zh: '书我的。', pinyin: 'Shū wǒ de.' },
        { zh: '我的书。', pinyin: 'Wǒ de shū.' },
        { zh: '我的书是。', pinyin: 'Wǒ de shū shì.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'ma', level: 1, pattern: 'Câu khẳng định + 吗？',
    title: { vi: 'Câu hỏi 吗', en: 'Yes/no questions with 吗', zh: '疑问词“吗”', ko: '의문 吗', ja: '疑問の「吗」' },
    explain: {
      vi: 'Thêm 吗 vào cuối câu khẳng định để thành câu hỏi có/không, thứ tự từ không đổi: 你是学生吗？ (Bạn là học sinh phải không?)',
      en: 'Add 吗 to the end of a statement to make a yes/no question — word order stays the same: 你是学生吗？ (Are you a student?)',
      zh: '在陈述句末尾加“吗”就变成是非问句，语序不变。',
      ko: '문장 끝에 吗를 붙이면 예/아니오 질문이 됩니다. 어순은 그대로입니다.',
      ja: '文の最後に「吗」を付けるとYes/No疑問文になります。語順は変わりません。',
    },
    examples: [
      { zh: '你喜欢汉语吗？', pinyin: 'Nǐ xǐhuan Hànyǔ ma?', vi: 'Bạn có thích tiếng Trung không?', en: 'Do you like Chinese?', ko: '중국어를 좋아하세요?', ja: '中国語が好きですか。' },
      { zh: '他去学校吗？', pinyin: 'Tā qù xuéxiào ma?', vi: 'Anh ấy có đi học không?', en: 'Is he going to school?', ko: '그는 학교에 갑니까?', ja: '彼は学校へ行きますか。' },
      { zh: '今天冷吗？', pinyin: 'Jīntiān lěng ma?', vi: 'Hôm nay có lạnh không?', en: 'Is it cold today?', ko: '오늘 춥습니까?', ja: '今日は寒いですか。' },
    ],
    quiz: {
      options: [
        { zh: '吗你是学生？', pinyin: 'Ma nǐ shì xuésheng?' },
        { zh: '你是吗学生？', pinyin: 'Nǐ shì ma xuésheng?' },
        { zh: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?' },
      ],
      answerIndex: 2,
    },
  },
  {
    id: 'ne', level: 1, pattern: 'A 呢？',
    title: { vi: 'Câu hỏi 呢 (còn... thì sao?)', en: 'Follow-up questions with 呢', zh: '疑问词“呢”', ko: '의문 呢 (…는요?)', ja: '疑問の「呢」（〜は？）' },
    explain: {
      vi: '呢 dùng để hỏi tiếp cùng một ý cho người/vật khác: 我是学生，你呢？ (Tôi là học sinh, còn bạn?). 也 dùng hỏi "đang ở đâu" ngắn gọn: 我的书呢？',
      en: '呢 asks the same thing about someone/something else: 我是学生，你呢？ (I am a student — and you?). It also asks "where is...": 我的书呢？',
      zh: '“呢”用来接着问别人或别的事物，如“我是学生，你呢？”',
      ko: '呢는 같은 내용을 다른 사람에게 이어서 물을 때 씁니다. "我是学生，你呢？"',
      ja: '「呢」は同じことを相手に聞き返すときに使います。「我是学生，你呢？」',
    },
    examples: [
      { zh: '我很好，你呢？', pinyin: 'Wǒ hěn hǎo, nǐ ne?', vi: 'Tôi khỏe, còn bạn?', en: 'I am fine, and you?', ko: '저는 잘 지내요. 당신은요?', ja: '私は元気です。あなたは？' },
      { zh: '我的手机呢？', pinyin: 'Wǒ de shǒujī ne?', vi: 'Điện thoại của tôi đâu?', en: 'Where is my phone?', ko: '제 휴대폰은 어디 있죠?', ja: '私の携帯はどこですか。' },
      { zh: '他去学校，她呢？', pinyin: 'Tā qù xuéxiào, tā ne?', vi: 'Anh ấy đi học, còn cô ấy?', en: 'He goes to school; what about her?', ko: '그는 학교에 가요. 그녀는요?', ja: '彼は学校へ行きます。彼女は？' },
    ],
    quiz: {
      options: [
        { zh: '你呢好吗？', pinyin: 'Nǐ ne hǎo ma?' },
        { zh: '我好，你呢？', pinyin: 'Wǒ hǎo, nǐ ne?' },
        { zh: '呢你好？', pinyin: 'Ne nǐ hǎo?' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'zai', level: 1, pattern: 'A 在 + nơi chốn',
    title: { vi: 'Ở tại 在', en: 'Location with 在', zh: '介词“在”', ko: '장소 在', ja: '場所の「在」' },
    explain: {
      vi: '在 chỉ vị trí "ở": 我在家 (tôi ở nhà), 书在桌子上 (sách ở trên bàn). 在 cũng đặt trước động từ để chỉ hành động đang diễn ra: 我在吃饭。',
      en: '在 shows location "at/in/on": 我在家 (I am at home), 书在桌子上 (the book is on the table). Before a verb it means an action in progress: 我在吃饭.',
      zh: '“在”表示位置，如“我在家”。放在动词前表示动作正在进行。',
      ko: '在는 위치를 나타냅니다. 동사 앞에 두면 진행 중인 동작을 뜻합니다.',
      ja: '「在」は場所を表します。動詞の前に置くと進行中の動作を表します。',
    },
    examples: [
      { zh: '老师在学校。', pinyin: 'Lǎoshī zài xuéxiào.', vi: 'Giáo viên ở trường.', en: 'The teacher is at school.', ko: '선생님은 학교에 계십니다.', ja: '先生は学校にいます。' },
      { zh: '猫在房间里。', pinyin: 'Māo zài fángjiān lǐ.', vi: 'Mèo ở trong phòng.', en: 'The cat is in the room.', ko: '고양이는 방 안에 있습니다.', ja: '猫は部屋の中にいます。' },
      { zh: '我在看书。', pinyin: 'Wǒ zài kàn shū.', vi: 'Tôi đang đọc sách.', en: 'I am reading a book.', ko: '저는 책을 읽고 있습니다.', ja: '私は本を読んでいます。' },
    ],
    quiz: {
      options: [
        { zh: '我在家。', pinyin: 'Wǒ zài jiā.' },
        { zh: '我家在。', pinyin: 'Wǒ jiā zài.' },
        { zh: '在家我。', pinyin: 'Zài jiā wǒ.' },
      ],
      answerIndex: 0,
    },
  },
  {
    id: 'xiang-yao', level: 1, pattern: '想 / 要 + động từ',
    title: { vi: 'Muốn: 想 và 要', en: 'Wanting: 想 and 要', zh: '“想”和“要”', ko: '想와 要 (원하다)', ja: '「想」と「要」（〜したい）' },
    explain: {
      vi: '想 = muốn (mong muốn, nhẹ nhàng): 我想喝水. 要 = muốn/cần (quyết tâm hơn, cũng dùng khi gọi món): 我要一杯茶. Phủ định: 不想 / 不要 (不要 còn nghĩa "đừng").',
      en: '想 = would like to (soft wish): 我想喝水. 要 = want/need (firmer; also for ordering): 我要一杯茶. Negatives: 不想 / 不要 (不要 can also mean "do not").',
      zh: '“想”是希望，“要”是想要、需要。否定是“不想”“不要”。',
      ko: '想는 바라는 것, 要는 원하거나 필요한 것입니다. 부정은 不想 / 不要입니다.',
      ja: '「想」は希望、「要」は欲しい・必要という意味です。否定は「不想」「不要」です。',
    },
    examples: [
      { zh: '我想去中国。', pinyin: 'Wǒ xiǎng qù Zhōngguó.', vi: 'Tôi muốn đi Trung Quốc.', en: 'I want to go to China.', ko: '저는 중국에 가고 싶습니다.', ja: '私は中国へ行きたいです。' },
      { zh: '我要买衣服。', pinyin: 'Wǒ yào mǎi yīfu.', vi: 'Tôi muốn mua quần áo.', en: 'I want to buy clothes.', ko: '저는 옷을 사고 싶습니다.', ja: '私は服を買いたいです。' },
      { zh: '他不想睡觉。', pinyin: 'Tā bù xiǎng shuìjiào.', vi: 'Anh ấy không muốn ngủ.', en: 'He does not want to sleep.', ko: '그는 자고 싶어 하지 않습니다.', ja: '彼は寝たくありません。' },
    ],
    quiz: {
      options: [
        { zh: '我想喝水。', pinyin: 'Wǒ xiǎng hē shuǐ.' },
        { zh: '我喝想水。', pinyin: 'Wǒ hē xiǎng shuǐ.' },
        { zh: '想我喝水。', pinyin: 'Xiǎng wǒ hē shuǐ.' },
      ],
      answerIndex: 0,
    },
  },
  {
    id: 'hui-neng', level: 2, pattern: '会 / 能 / 可以 + động từ',
    title: { vi: 'Có thể: 会, 能, 可以', en: 'Ability & permission: 会, 能, 可以', zh: '“会”“能”“可以”', ko: '会·能·可以 (할 수 있다)', ja: '「会」「能」「可以」（できる）' },
    explain: {
      vi: '会 = biết làm nhờ học (会说汉语 biết nói tiếng Trung). 能 = có khả năng/điều kiện làm được. 可以 = được phép, có thể (xin phép: 可以进来吗？).',
      en: '会 = know how to (learned skill: 会说汉语). 能 = be able to (capacity/conditions). 可以 = may / it is allowed (asking permission: 可以进来吗？).',
      zh: '“会”是学会的本领，“能”是有能力，“可以”是允许。',
      ko: '会는 배워서 아는 것, 能은 능력이 있는 것, 可以는 허락을 뜻합니다.',
      ja: '「会」は習得した技能、「能」は能力、「可以」は許可を表します。',
    },
    examples: [
      { zh: '我会写汉字。', pinyin: 'Wǒ huì xiě Hànzì.', vi: 'Tôi biết viết chữ Hán.', en: 'I can write Chinese characters.', ko: '저는 한자를 쓸 수 있습니다.', ja: '私は漢字が書けます。' },
      { zh: '他今天不能来。', pinyin: 'Tā jīntiān bù néng lái.', vi: 'Hôm nay anh ấy không đến được.', en: 'He cannot come today.', ko: '그는 오늘 올 수 없습니다.', ja: '彼は今日来られません。' },
      { zh: '我可以坐这儿吗？', pinyin: 'Wǒ kěyǐ zuò zhèr ma?', vi: 'Tôi ngồi đây được không?', en: 'May I sit here?', ko: '여기 앉아도 되나요?', ja: 'ここに座ってもいいですか。' },
    ],
    quiz: {
      options: [
        { zh: '我汉语会说。', pinyin: 'Wǒ Hànyǔ huì shuō.' },
        { zh: '会我汉语说。', pinyin: 'Huì wǒ Hànyǔ shuō.' },
        { zh: '我会说汉语。', pinyin: 'Wǒ huì shuō Hànyǔ.' },
      ],
      answerIndex: 2,
    },
  },
  {
    id: 'xihuan', level: 1, pattern: '喜欢 + danh từ / động từ',
    title: { vi: 'Thích 喜欢', en: 'Liking: 喜欢', zh: '动词“喜欢”', ko: '동사 喜欢 (좋아하다)', ja: '動詞「喜欢」（好き）' },
    explain: {
      vi: '喜欢 đứng trước danh từ (喜欢猫 thích mèo) hoặc động từ (喜欢看书 thích đọc sách). Phủ định: 不喜欢. Hỏi: 你喜欢什么？',
      en: '喜欢 comes before a noun (喜欢猫 like cats) or a verb (喜欢看书 like reading). Negative: 不喜欢. Ask: 你喜欢什么？',
      zh: '“喜欢”后可跟名词或动词。否定是“不喜欢”。',
      ko: '喜欢 뒤에는 명사나 동사가 옵니다. 부정은 不喜欢입니다.',
      ja: '「喜欢」の後には名詞も動詞も来ます。否定は「不喜欢」です。',
    },
    examples: [
      { zh: '我喜欢狗。', pinyin: 'Wǒ xǐhuan gǒu.', vi: 'Tôi thích chó.', en: 'I like dogs.', ko: '저는 개를 좋아합니다.', ja: '私は犬が好きです。' },
      { zh: '她喜欢唱歌。', pinyin: 'Tā xǐhuan chànggē.', vi: 'Cô ấy thích hát.', en: 'She likes singing.', ko: '그녀는 노래 부르기를 좋아합니다.', ja: '彼女は歌うのが好きです。' },
      { zh: '我不喜欢下雨。', pinyin: 'Wǒ bù xǐhuan xiàyǔ.', vi: 'Tôi không thích trời mưa.', en: 'I do not like rain.', ko: '저는 비 오는 것을 좋아하지 않습니다.', ja: '私は雨が好きではありません。' },
    ],
    quiz: {
      options: [
        { zh: '喜欢我猫。', pinyin: 'Xǐhuan wǒ māo.' },
        { zh: '我喜欢猫。', pinyin: 'Wǒ xǐhuan māo.' },
        { zh: '我猫喜欢。', pinyin: 'Wǒ māo xǐhuan.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'qu-lai', level: 1, pattern: '去 / 来 + nơi chốn',
    title: { vi: 'Đi và đến: 去, 来', en: 'Going and coming: 去, 来', zh: '“去”和“来”', ko: '去와 来 (가다/오다)', ja: '「去」と「来」（行く・来る）' },
    explain: {
      vi: '去 = đi (rời khỏi chỗ người nói): 我去学校. 来 = đến (về phía người nói): 他来我家. Có thể thêm mục đích sau nơi chốn: 去学校学汉语 (đi học tiếng Trung ở trường).',
      en: '去 = go (away from the speaker): 我去学校. 来 = come (toward the speaker): 他来我家. A purpose can follow the place: 去学校学汉语 (go to school to learn Chinese).',
      zh: '“去”是离开说话人，“来”是朝向说话人。地点后可加目的。',
      ko: '去는 말하는 사람에게서 멀어지는 것, 来는 다가오는 것입니다.',
      ja: '「去」は話し手から離れる、「来」は話し手へ近づく動きです。',
    },
    examples: [
      { zh: '明天我去旅行。', pinyin: 'Míngtiān wǒ qù lǚxíng.', vi: 'Ngày mai tôi đi du lịch.', en: 'Tomorrow I will go traveling.', ko: '내일 저는 여행을 갑니다.', ja: '明日私は旅行に行きます。' },
      { zh: '朋友来我家吃饭。', pinyin: 'Péngyou lái wǒ jiā chīfàn.', vi: 'Bạn đến nhà tôi ăn cơm.', en: 'My friend comes to my home for dinner.', ko: '친구가 우리 집에 와서 밥을 먹습니다.', ja: '友達が家に来てご飯を食べます。' },
      { zh: '他去商店买东西。', pinyin: 'Tā qù shāngdiàn mǎi dōngxi.', vi: 'Anh ấy đi cửa hàng mua đồ.', en: 'He goes to the shop to buy things.', ko: '그는 가게에 물건을 사러 갑니다.', ja: '彼は店へ物を買いに行きます。' },
    ],
    quiz: {
      options: [
        { zh: '学校我去。', pinyin: 'Xuéxiào wǒ qù.' },
        { zh: '去我学校。', pinyin: 'Qù wǒ xuéxiào.' },
        { zh: '我去学校。', pinyin: 'Wǒ qù xuéxiào.' },
      ],
      answerIndex: 2,
    },
  },
  {
    id: 'he', level: 1, pattern: 'A 和 B',
    title: { vi: 'Liên từ 和 (và)', en: 'The conjunction 和 (and)', zh: '连词“和”', ko: '접속사 和 (와/과)', ja: '接続詞「和」（と）' },
    explain: {
      vi: '和 nối hai danh từ: 爸爸和妈妈 (bố và mẹ), 书和笔 (sách và bút). Không dùng 和 nối hai câu — khi đó dùng 也 hoặc bỏ trống.',
      en: '和 joins two nouns: 爸爸和妈妈 (dad and mom), 书和笔 (book and pen). Do not use 和 to join sentences — use 也 or nothing instead.',
      zh: '“和”连接两个名词，不连接两个句子。',
      ko: '和는 두 명사를 잇습니다. 문장끼리는 잇지 않습니다.',
      ja: '「和」は名詞同士をつなぎます。文同士はつなぎません。',
    },
    examples: [
      { zh: '我和朋友去学校。', pinyin: 'Wǒ hé péngyou qù xuéxiào.', vi: 'Tôi và bạn đi học.', en: 'My friend and I go to school.', ko: '저와 친구는 학교에 갑니다.', ja: '私と友達は学校へ行きます。' },
      { zh: '桌子上有书和笔。', pinyin: 'Zhuōzi shàng yǒu shū hé bǐ.', vi: 'Trên bàn có sách và bút.', en: 'There are a book and a pen on the table.', ko: '책상 위에 책과 펜이 있습니다.', ja: '机の上に本とペンがあります。' },
      { zh: '他喜欢猫和狗。', pinyin: 'Tā xǐhuan māo hé gǒu.', vi: 'Anh ấy thích mèo và chó.', en: 'He likes cats and dogs.', ko: '그는 고양이와 개를 좋아합니다.', ja: '彼は猫と犬が好きです。' },
    ],
    quiz: {
      options: [
        { zh: '爸爸妈妈和。', pinyin: 'Bàba māma hé.' },
        { zh: '爸爸和妈妈。', pinyin: 'Bàba hé māma.' },
        { zh: '和爸爸妈妈。', pinyin: 'Hé bàba māma.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'ye-dou', level: 2, pattern: '也 / 都 + động từ',
    title: { vi: 'Cũng và đều: 也, 都', en: 'Also and all: 也, 都', zh: '副词“也”和“都”', ko: '부사 也와 都', ja: '副詞「也」と「都」' },
    explain: {
      vi: '也 = cũng (thêm một trường hợp giống vậy): 我也去 (tôi cũng đi). 都 = đều/tất cả (nhóm cùng làm một việc): 我们都去 (chúng tôi đều đi). Cả hai đứng trước động từ, sau chủ ngữ.',
      en: '也 = also (one more case): 我也去 (I will go too). 都 = all (the whole group): 我们都去 (we all go). Both go after the subject, before the verb.',
      zh: '“也”是同样，“都”是全部。两者都放在主语后、动词前。',
      ko: '也는 "도", 都는 "모두"입니다. 둘 다 주어 뒤, 동사 앞에 둡니다.',
      ja: '「也」は「〜も」、「都」は「みんな」です。どちらも主語の後、動詞の前に置きます。',
    },
    examples: [
      { zh: '他也喜欢汉语。', pinyin: 'Tā yě xǐhuan Hànyǔ.', vi: 'Anh ấy cũng thích tiếng Trung.', en: 'He also likes Chinese.', ko: '그도 중국어를 좋아합니다.', ja: '彼も中国語が好きです。' },
      { zh: '我们都是学生。', pinyin: 'Wǒmen dōu shì xuésheng.', vi: 'Chúng tôi đều là học sinh.', en: 'We are all students.', ko: '우리는 모두 학생입니다.', ja: '私たちはみんな学生です。' },
      { zh: '爸爸妈妈都去工作。', pinyin: 'Bàba māma dōu qù gōngzuò.', vi: 'Bố mẹ đều đi làm.', en: 'Mom and Dad both go to work.', ko: '부모님 모두 일하러 갑니다.', ja: '両親は二人とも仕事に行きます。' },
    ],
    quiz: {
      options: [
        { zh: '也我去。', pinyin: 'Yě wǒ qù.' },
        { zh: '我去也。', pinyin: 'Wǒ qù yě.' },
        { zh: '我也去。', pinyin: 'Wǒ yě qù.' },
      ],
      answerIndex: 2,
    },
  },
  {
    id: 'hen', level: 1, pattern: '很 + tính từ',
    title: { vi: 'Rất 很 trước tính từ', en: '很 before adjectives', zh: '副词“很”', ko: '부사 很 (매우)', ja: '副詞「很」（とても）' },
    explain: {
      vi: 'Câu có tính từ làm vị ngữ thường cần 很 ở giữa (nghĩa nhẹ, gần như không dịch): 我很好 (tôi khỏe), 今天很冷. Thiếu 很, câu nghe như đang so sánh.',
      en: 'Adjective sentences usually need 很 in the middle (its meaning is weak, often untranslated): 我很好 (I am well), 今天很冷. Without 很 it sounds like a comparison.',
      zh: '形容词谓语句一般要加“很”，如“我很好”。没有“很”像比较句。',
      ko: '형용사 문장에는 보통 很를 넣습니다. 없으면 비교하는 느낌이 됩니다.',
      ja: '形容詞の文には普通「很」を入れます。ないと比較の意味に聞こえます。',
    },
    examples: [
      { zh: '我很好，谢谢。', pinyin: 'Wǒ hěn hǎo, xièxie.', vi: 'Tôi khỏe, cảm ơn.', en: 'I am well, thank you.', ko: '저는 잘 지내요. 감사합니다.', ja: '私は元気です。ありがとう。' },
      { zh: '这个包很贵。', pinyin: 'Zhège bāo hěn guì.', vi: 'Cái túi này rất đắt.', en: 'This bag is expensive.', ko: '이 가방은 비쌉니다.', ja: 'このバッグは高いです。' },
      { zh: '他跑得很快。', pinyin: 'Tā pǎo de hěn kuài.', vi: 'Anh ấy chạy rất nhanh.', en: 'He runs very fast.', ko: '그는 빨리 달립니다.', ja: '彼はとても速く走ります。' },
    ],
    quiz: {
      options: [
        { zh: '我很好。', pinyin: 'Wǒ hěn hǎo.' },
        { zh: '我好很。', pinyin: 'Wǒ hǎo hěn.' },
        { zh: '很我好。', pinyin: 'Hěn wǒ hǎo.' },
      ],
      answerIndex: 0,
    },
  },
  {
    id: 'tai-le', level: 2, pattern: '太 + tính từ + 了',
    title: { vi: 'Quá... 太...了', en: 'Too much: 太...了', zh: '“太……了”', ko: '太…了 (너무)', ja: '「太〜了」（〜すぎる）' },
    explain: {
      vi: '太...了 = quá... (mức độ cao, thường kèm cảm xúc): 太贵了！ (đắt quá!), 太好了！ (tuyệt quá!). Tính từ kẹp giữa 太 và 了。',
      en: '太...了 means "too..." (a high degree, often emotional): 太贵了！ (too expensive!), 太好了！ (great!). The adjective sits between 太 and 了.',
      zh: '“太……了”表示程度很高，形容词放在“太”和“了”中间。',
      ko: '太…了는 "너무 …하다"입니다. 형용사는 太와 了 사이에 둡니다.',
      ja: '「太〜了」は「〜すぎる」という意味で、形容詞は「太」と「了」の間に入ります。',
    },
    examples: [
      { zh: '这件衣服太贵了。', pinyin: 'Zhè jiàn yīfu tài guì le.', vi: 'Bộ quần áo này đắt quá.', en: 'This clothing is too expensive.', ko: '이 옷은 너무 비쌉니다.', ja: 'この服は高すぎます。' },
      { zh: '今天太冷了！', pinyin: 'Jīntiān tài lěng le!', vi: 'Hôm nay lạnh quá!', en: 'It is too cold today!', ko: '오늘 너무 춥습니다!', ja: '今日は寒すぎます！' },
      { zh: '太好了，谢谢你！', pinyin: 'Tài hǎo le, xièxie nǐ!', vi: 'Tuyệt quá, cảm ơn bạn!', en: 'Great, thank you!', ko: '정말 좋아요. 감사합니다!', ja: 'すばらしいです。ありがとう！' },
    ],
    quiz: {
      options: [
        { zh: '太了贵。', pinyin: 'Tài le guì.' },
        { zh: '贵太了。', pinyin: 'Guì tài le.' },
        { zh: '太贵了。', pinyin: 'Tài guì le.' },
      ],
      answerIndex: 2,
    },
  },
  {
    id: 'bi', level: 2, pattern: 'A 比 B + tính từ',
    title: { vi: 'So sánh hơn 比', en: 'Comparisons with 比', zh: '比较句“比”', ko: '비교 比', ja: '比較の「比」' },
    explain: {
      vi: 'A 比 B + tính từ = A hơn B: 我比他高 (tôi cao hơn anh ấy). Không dùng 很 trong câu 比: nói 我比他高, không nói 我比他很高。',
      en: 'A 比 B + adjective = A is more ... than B: 我比他高 (I am taller than him). Do not add 很 in 比 sentences.',
      zh: '“A比B+形容词”表示比较。比较句中不用“很”。',
      ko: 'A比B+형용사는 "A가 B보다 더 …하다"입니다. 很는 쓰지 않습니다.',
      ja: '「A比B＋形容詞」で比較を表します。「很」は使いません。',
    },
    examples: [
      { zh: '猫比狗小。', pinyin: 'Māo bǐ gǒu xiǎo.', vi: 'Mèo nhỏ hơn chó.', en: 'Cats are smaller than dogs.', ko: '고양이는 개보다 작습니다.', ja: '猫は犬より小さいです。' },
      { zh: '今天比昨天冷。', pinyin: 'Jīntiān bǐ zuótiān lěng.', vi: 'Hôm nay lạnh hơn hôm qua.', en: 'Today is colder than yesterday.', ko: '오늘은 어제보다 춥습니다.', ja: '今日は昨日より寒いです。' },
      { zh: '飞机比火车快。', pinyin: 'Fēijī bǐ huǒchē kuài.', vi: 'Máy bay nhanh hơn tàu hỏa.', en: 'Planes are faster than trains.', ko: '비행기는 기차보다 빠릅니다.', ja: '飛行機は電車より速いです。' },
    ],
    quiz: {
      options: [
        { zh: '我比他很高。', pinyin: 'Wǒ bǐ tā hěn gāo.' },
        { zh: '我比他高。', pinyin: 'Wǒ bǐ tā gāo.' },
        { zh: '比我他高。', pinyin: 'Bǐ wǒ tā gāo.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'le', level: 2, pattern: 'động từ + 了',
    title: { vi: 'Đã làm xong 了', en: 'Completed actions with 了', zh: '助词“了”', ko: '조사 了 (완료)', ja: '助詞「了」（完了）' },
    explain: {
      vi: '了 sau động từ chỉ việc đã hoàn thành: 我吃了 (tôi ăn rồi), 他去了学校 (anh ấy đã đi học). Phủ định dùng 没 + động từ, bỏ 了: 我没吃。',
      en: '了 after a verb marks a completed action: 我吃了 (I ate), 他去了学校 (he went to school). Negate with 没 + verb and drop 了: 我没吃.',
      zh: '动词后加“了”表示动作完成。否定用“没+动词”，去掉“了”。',
      ko: '동사 뒤의 了는 완료를 뜻합니다. 부정은 没+동사로 하고 了를 뺍니다.',
      ja: '動詞の後の「了」は完了を表します。否定は「没＋動詞」で「了」を外します。',
    },
    examples: [
      { zh: '我买了新衣服。', pinyin: 'Wǒ mǎi le xīn yīfu.', vi: 'Tôi đã mua quần áo mới.', en: 'I bought new clothes.', ko: '저는 새 옷을 샀습니다.', ja: '私は新しい服を買いました。' },
      { zh: '他喝了牛奶。', pinyin: 'Tā hē le niúnǎi.', vi: 'Anh ấy đã uống sữa.', en: 'He drank the milk.', ko: '그는 우유를 마셨습니다.', ja: '彼は牛乳を飲みました。' },
      { zh: '我们去了海边。', pinyin: 'Wǒmen qù le hǎibiān.', vi: 'Chúng tôi đã đi biển.', en: 'We went to the seaside.', ko: '우리는 바닷가에 갔습니다.', ja: '私たちは海へ行きました。' },
    ],
    quiz: {
      options: [
        { zh: '我没吃了。', pinyin: 'Wǒ méi chī le.' },
        { zh: '我没吃。', pinyin: 'Wǒ méi chī.' },
        { zh: '我不吃了饭昨天。', pinyin: 'Wǒ bù chī le fàn zuótiān.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'guo', level: 3, pattern: 'động từ + 过',
    title: { vi: 'Từng trải nghiệm 过', en: 'Past experience with 过', zh: '助词“过”', ko: '조사 过 (경험)', ja: '助詞「过」（経験）' },
    explain: {
      vi: '过 sau động từ chỉ việc đã từng làm ít nhất một lần: 我去过中国 (tôi đã từng đi Trung Quốc). Phủ định: 没去过. Khác 了: 了 nhấn việc vừa xong, 过 nhấn kinh nghiệm.',
      en: '过 after a verb means "have done before": 我去过中国 (I have been to China). Negative: 没去过. Unlike 了 (just finished), 过 stresses experience.',
      zh: '动词后加“过”表示曾经做过。否定是“没……过”。',
      ko: '동사 뒤의 过는 경험한 일을 뜻합니다. 부정은 没…过입니다.',
      ja: '動詞の後の「过」は経験を表します。否定は「没〜过」です。',
    },
    examples: [
      { zh: '我吃过中国菜。', pinyin: 'Wǒ chī guo Zhōngguó cài.', vi: 'Tôi đã từng ăn món Trung Quốc.', en: 'I have eaten Chinese food before.', ko: '저는 중국 음식을 먹어 본 적이 있습니다.', ja: '私は中国料理を食べたことがあります。' },
      { zh: '他没去过海边。', pinyin: 'Tā méi qù guo hǎibiān.', vi: 'Anh ấy chưa từng đi biển.', en: 'He has never been to the seaside.', ko: '그는 바닷가에 가 본 적이 없습니다.', ja: '彼は海へ行ったことがありません。' },
      { zh: '你看过熊猫吗？', pinyin: 'Nǐ kàn guo xióngmāo ma?', vi: 'Bạn đã từng xem gấu trúc chưa?', en: 'Have you ever seen a panda?', ko: '판다를 본 적이 있나요?', ja: 'パンダを見たことがありますか。' },
    ],
    quiz: {
      options: [
        { zh: '我去过中国。', pinyin: 'Wǒ qù guo Zhōngguó.' },
        { zh: '我过去中国。', pinyin: 'Wǒ guò qù Zhōngguó.' },
        { zh: '过我去中国。', pinyin: 'Guò wǒ qù Zhōngguó.' },
      ],
      answerIndex: 0,
    },
  },
  {
    id: 'zhengzai', level: 3, pattern: '正在 / 在 + động từ',
    title: { vi: 'Đang làm 正在', en: 'Actions in progress: 正在', zh: '“正在”', ko: '正在 (진행 중)', ja: '「正在」（進行中）' },
    explain: {
      vi: '正在 (hoặc 在) trước động từ chỉ việc đang diễn ra lúc này: 我正在吃饭 (tôi đang ăn cơm). Có thể thêm 呢 ở cuối câu: 他在睡觉呢。',
      en: '正在 (or 在) before a verb shows an action happening now: 我正在吃饭 (I am eating). You may add 呢 at the end: 他在睡觉呢.',
      zh: '“正在”放在动词前，表示动作正在进行。句尾可加“呢”。',
      ko: '正在를 동사 앞에 두면 지금 진행 중인 동작을 뜻합니다.',
      ja: '「正在」を動詞の前に置くと、現在進行中の動作を表します。',
    },
    examples: [
      { zh: '妈妈正在做饭。', pinyin: 'Māma zhèngzài zuòfàn.', vi: 'Mẹ đang nấu cơm.', en: 'Mom is cooking.', ko: '엄마는 밥을 하고 있습니다.', ja: '母はご飯を作っています。' },
      { zh: '学生在考试。', pinyin: 'Xuésheng zài kǎoshì.', vi: 'Học sinh đang thi.', en: 'The students are taking an exam.', ko: '학생들은 시험을 보고 있습니다.', ja: '学生たちは試験を受けています。' },
      { zh: '外边正在下雨。', pinyin: 'Wàibian zhèngzài xiàyǔ.', vi: 'Ngoài trời đang mưa.', en: 'It is raining outside.', ko: '밖에 비가 오고 있습니다.', ja: '外は雨が降っています。' },
    ],
    quiz: {
      options: [
        { zh: '吃饭我正在。', pinyin: 'Chīfàn wǒ zhèngzài.' },
        { zh: '我正在吃饭。', pinyin: 'Wǒ zhèngzài chīfàn.' },
        { zh: '我吃饭正在。', pinyin: 'Wǒ chīfàn zhèngzài.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'gei', level: 2, pattern: '给 + người + vật',
    title: { vi: 'Cho / đưa 给', en: 'Giving with 给', zh: '动词“给”', ko: '동사 给 (주다)', ja: '動詞「给」（あげる）' },
    explain: {
      vi: '给 = cho/đưa: 我给妈妈花 (tôi tặng mẹ hoa). 给 cũng làm giới từ "cho, vì": 给我一杯水 (cho tôi một cốc nước). Thứ tự: người nhận đứng trước vật.',
      en: '给 = to give: 我给妈妈花 (I give Mom flowers). It also works as "for/to": 给我一杯水 (give me a glass of water). The receiver comes before the thing.',
      zh: '“给”表示给予，如“我给妈妈花”。接受者在前，东西在后。',
      ko: '给는 "주다"입니다. 받는 사람이 물건보다 앞에 옵니다.',
      ja: '「给」は「あげる」という意味で、受け取る人が物の前に来ます。',
    },
    examples: [
      { zh: '请给我一杯茶。', pinyin: 'Qǐng gěi wǒ yì bēi chá.', vi: 'Cho tôi một tách trà.', en: 'Please give me a cup of tea.', ko: '차 한 잔 주세요.', ja: 'お茶を一杯ください。' },
      { zh: '他给朋友买了书。', pinyin: 'Tā gěi péngyou mǎi le shū.', vi: 'Anh ấy mua sách cho bạn.', en: 'He bought a book for his friend.', ko: '그는 친구에게 책을 사 주었습니다.', ja: '彼は友達に本を買いました。' },
      { zh: '妈妈给我钱。', pinyin: 'Māma gěi wǒ qián.', vi: 'Mẹ cho tôi tiền.', en: 'Mom gives me money.', ko: '엄마가 저에게 돈을 줍니다.', ja: '母は私にお金をくれます。' },
    ],
    quiz: {
      options: [
        { zh: '给我请水。', pinyin: 'Gěi wǒ qǐng shuǐ.' },
        { zh: '请水给我。', pinyin: 'Qǐng shuǐ gěi wǒ.' },
        { zh: '请给我水。', pinyin: 'Qǐng gěi wǒ shuǐ.' },
      ],
      answerIndex: 2,
    },
  },
  {
    id: 'shenme', level: 2, pattern: '什么 / 谁 / 哪儿 / 多少',
    title: { vi: 'Từ để hỏi', en: 'Question words', zh: '疑问词', ko: '의문사', ja: '疑問詞' },
    explain: {
      vi: 'Từ để hỏi đứng đúng vị trí của thông tin cần hỏi, thứ tự câu không đổi: 你吃什么？ (Bạn ăn gì?), 这是谁？ (Đây là ai?), 你去哪儿？ (Bạn đi đâu?), 多少钱？ (Bao nhiêu tiền?)',
      en: 'Question words stay where the answer would go — word order does not change: 你吃什么？ (What do you eat?), 这是谁？ (Who is this?), 你去哪儿？ (Where are you going?), 多少钱？ (How much?)',
      zh: '疑问词放在要问的位置，语序不变，如“你吃什么？”',
      ko: '의문사는 답이 올 자리에 그대로 둡니다. 어순은 바뀌지 않습니다.',
      ja: '疑問詞は答えの位置にそのまま置きます。語順は変わりません。',
    },
    examples: [
      { zh: '你想吃什么？', pinyin: 'Nǐ xiǎng chī shénme?', vi: 'Bạn muốn ăn gì?', en: 'What do you want to eat?', ko: '무엇을 먹고 싶나요?', ja: '何を食べたいですか。' },
      { zh: '那是谁的书？', pinyin: 'Nà shì shéi de shū?', vi: 'Kia là sách của ai?', en: 'Whose book is that?', ko: '저것은 누구의 책인가요?', ja: 'あれは誰の本ですか。' },
      { zh: '这个多少钱？', pinyin: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?', en: 'How much is this?', ko: '이것은 얼마인가요?', ja: 'これはいくらですか。' },
    ],
    quiz: {
      options: [
        { zh: '什么你吃？', pinyin: 'Shénme nǐ chī?' },
        { zh: '你吃什么？', pinyin: 'Nǐ chī shénme?' },
        { zh: '你什么吃？', pinyin: 'Nǐ shénme chī?' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'measure', level: 2, pattern: 'số + lượng từ + danh từ',
    title: { vi: 'Lượng từ (个, 只, 本...)', en: 'Measure words (个, 只, 本...)', zh: '量词', ko: '양사 (个·只·本…)', ja: '量詞（个・只・本…）' },
    explain: {
      vi: 'Giữa số đếm và danh từ phải có lượng từ: 一个人 (một người), 一只猫 (một con mèo), 一本书 (một quyển sách), 一杯茶 (một tách trà). 个 dùng được cho nhiều vật khi chưa biết lượng từ riêng.',
      en: 'A measure word goes between a number and a noun: 一个人 (one person), 一只猫 (one cat), 一本书 (one book), 一杯茶 (one cup of tea). 个 is the general fallback.',
      zh: '数词和名词之间要用量词，如“一个人”“一只猫”“一本书”。',
      ko: '숫자와 명사 사이에는 양사가 필요합니다. 一个人, 一只猫, 一本书.',
      ja: '数詞と名詞の間には量詞が必要です。「一个人」「一只猫」「一本书」。',
    },
    examples: [
      { zh: '我有两本书。', pinyin: 'Wǒ yǒu liǎng běn shū.', vi: 'Tôi có hai quyển sách.', en: 'I have two books.', ko: '저는 책 두 권이 있습니다.', ja: '私は本を二冊持っています。' },
      { zh: '他买了一件衣服。', pinyin: 'Tā mǎi le yí jiàn yīfu.', vi: 'Anh ấy đã mua một bộ quần áo.', en: 'He bought one item of clothing.', ko: '그는 옷 한 벌을 샀습니다.', ja: '彼は服を一着買いました。' },
      { zh: '桌子上有三杯牛奶。', pinyin: 'Zhuōzi shàng yǒu sān bēi niúnǎi.', vi: 'Trên bàn có ba cốc sữa.', en: 'There are three glasses of milk on the table.', ko: '책상 위에 우유 세 잔이 있습니다.', ja: '机の上に牛乳が三杯あります。' },
    ],
    quiz: {
      options: [
        { zh: '我有一猫。', pinyin: 'Wǒ yǒu yì māo.' },
        { zh: '我有一只猫。', pinyin: 'Wǒ yǒu yì zhī māo.' },
        { zh: '我有猫一只。', pinyin: 'Wǒ yǒu māo yì zhī.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'time-order', level: 2, pattern: 'thời gian + chủ ngữ + động từ',
    title: { vi: 'Thứ tự thời gian trong câu', en: 'Time words in sentences', zh: '时间词的位置', ko: '시간 표현의 위치', ja: '時間表現の位置' },
    explain: {
      vi: 'Từ chỉ thời gian (今天, 明天, 早上) đứng đầu câu hoặc ngay sau chủ ngữ, trước động từ: 我明天去学校. Không đặt thời gian ở cuối câu như tiếng Việt.',
      en: 'Time words (今天, 明天, 早上) go at the start of the sentence or right after the subject, before the verb: 我明天去学校. They do not go at the end.',
      zh: '时间词放在句首或主语后、动词前，如“我明天去学校”。',
      ko: '시간 표현은 문장 앞이나 주어 뒤, 동사 앞에 둡니다.',
      ja: '時間表現は文の最初か主語の後、動詞の前に置きます。',
    },
    examples: [
      { zh: '我明天去旅行。', pinyin: 'Wǒ míngtiān qù lǚxíng.', vi: 'Ngày mai tôi đi du lịch.', en: 'Tomorrow I will go traveling.', ko: '내일 저는 여행을 갑니다.', ja: '明日私は旅行に行きます。' },
      { zh: '他早上喝牛奶。', pinyin: 'Tā zǎoshang hē niúnǎi.', vi: 'Buổi sáng anh ấy uống sữa.', en: 'He drinks milk in the morning.', ko: '그는 아침에 우유를 마십니다.', ja: '彼は朝、牛乳を飲みます。' },
      { zh: '我们今天考试。', pinyin: 'Wǒmen jīntiān kǎoshì.', vi: 'Hôm nay chúng tôi thi.', en: 'We have an exam today.', ko: '우리는 오늘 시험을 봅니다.', ja: '私たちは今日試験です。' },
    ],
    quiz: {
      options: [
        { zh: '我去学校明天。', pinyin: 'Wǒ qù xuéxiào míngtiān.' },
        { zh: '我明天去学校。', pinyin: 'Wǒ míngtiān qù xuéxiào.' },
        { zh: '去学校我明天。', pinyin: 'Qù xuéxiào wǒ míngtiān.' },
      ],
      answerIndex: 1,
    },
  },
  {
    id: 'ba-sentence', level: 3, pattern: '把 + vật + động từ',
    title: { vi: 'Câu chữ 把', en: 'The 把 construction', zh: '“把”字句', ko: '把 구문', ja: '「把」構文' },
    explain: {
      vi: '把 đưa tân ngữ lên trước động từ để nhấn việc xử lý vật đó: 把书放在桌子上 (đặt sách lên bàn), 把门关上 (đóng cửa lại). Sau động từ thường có thêm thành phần chỉ kết quả/vị trí.',
      en: '把 moves the object before the verb to stress what is done to it: 把书放在桌子上 (put the book on the table), 把门关上 (close the door). The verb usually needs a result or place after it.',
      zh: '“把”把宾语提到动词前，强调对它的处置，如“把书放在桌子上”。',
      ko: '把는 목적어를 동사 앞으로 옮겨 그 처리를 강조합니다.',
      ja: '「把」は目的語を動詞の前に移し、その扱いを強調します。',
    },
    examples: [
      { zh: '请把门关上。', pinyin: 'Qǐng bǎ mén guānshàng.', vi: 'Làm ơn đóng cửa lại.', en: 'Please close the door.', ko: '문을 닫아 주세요.', ja: 'ドアを閉めてください。' },
      { zh: '他把书放在桌子上。', pinyin: 'Tā bǎ shū fàng zài zhuōzi shàng.', vi: 'Anh ấy đặt sách lên bàn.', en: 'He puts the book on the table.', ko: '그는 책을 책상 위에 놓습니다.', ja: '彼は本を机の上に置きます。' },
      { zh: '我把衣服洗了。', pinyin: 'Wǒ bǎ yīfu xǐ le.', vi: 'Tôi đã giặt quần áo rồi.', en: 'I washed the clothes.', ko: '저는 옷을 빨았습니다.', ja: '私は服を洗いました。' },
    ],
    quiz: {
      options: [
        { zh: '把我书放在桌子上。', pinyin: 'Bǎ wǒ shū fàng zài zhuōzi shàng.' },
        { zh: '我把书放在桌子上。', pinyin: 'Wǒ bǎ shū fàng zài zhuōzi shàng.' },
        { zh: '我书把放在桌子上。', pinyin: 'Wǒ shū bǎ fàng zài zhuōzi shàng.' },
      ],
      answerIndex: 1,
    },
  },
];

export function grammarById(id) {
  return GRAMMAR_POINTS.find((g) => g.id === id) || null;
}

export function grammarTitle(point, lang) {
  if (!point) return '';
  return point.title[lang] || point.title.vi;
}

export function grammarExplain(point, lang) {
  if (!point) return '';
  return point.explain[lang] || point.explain.vi;
}

// Dịch ví dụ: Việt/Anh/Hàn/Nhật có bản riêng; tiếng Trung hiện nguyên câu chữ Hán.
export function grammarExampleText(example, lang) {
  if (!example) return '';
  if (lang === 'zh') return example.zh;
  return example[lang] || example.vi;
}

// Kiểm tra đáp án bài tập ngữ pháp.
export function checkGrammarAnswer(point, pickedIndex) {
  return !!point && pickedIndex === point.quiz.answerIndex;
}

// ---------- Bài tập ngữ pháp theo cấp (mới v1.18) ----------

export const GRAMMAR_LEVELS = [1, 2, 3];
export const GRAMMAR_EXERCISE_QUESTIONS = 8;

function shuffleArr(arr, rand) {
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

// Các điểm ngữ pháp thuộc một cấp (1 = cơ bản, 2 = trung bình, 3 = nâng cao).
export function grammarByLevel(level) {
  return GRAMMAR_POINTS.filter((g) => (g.level || 1) === level);
}

// Số điểm ngữ pháp của từng cấp: [{level, total}].
export function grammarLevelCounts() {
  return GRAMMAR_LEVELS.map((level) => ({ level, total: grammarByLevel(level).length }));
}

// Một lượt bài tập ngữ pháp theo cấp: trộn câu hỏi "chọn câu đúng" của các điểm
// thuộc cấp đó (mỗi điểm một câu, không trùng điểm). Mỗi câu:
// {pointId, pattern, options (đã xáo), answerIndex}.
export function makeGrammarExercise(level, count, rand) {
  const points = shuffleArr(grammarByLevel(level), rand);
  const n = Math.min(count || GRAMMAR_EXERCISE_QUESTIONS, points.length);
  return points.slice(0, n).map((g) => {
    const opts = g.quiz.options.map((o, i) => ({ zh: o.zh, pinyin: o.pinyin, isAnswer: i === g.quiz.answerIndex }));
    const shuffled = shuffleArr(opts, rand);
    return {
      pointId: g.id,
      pattern: g.pattern,
      options: shuffled.map((o) => ({ zh: o.zh, pinyin: o.pinyin })),
      answerIndex: shuffled.findIndex((o) => o.isAnswer),
    };
  });
}

// Chấm một lượt bài tập ngữ pháp: answers là mảng chỉ số đã chọn theo thứ tự câu.
export function scoreGrammarExercise(questions, answers) {
  let correct = 0;
  const wrongIds = [];
  (questions || []).forEach((q, i) => {
    if ((answers || [])[i] === q.answerIndex) correct += 1;
    else wrongIds.push(q.pointId);
  });
  const total = (questions || []).length;
  return { correct, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0, wrongIds };
}
