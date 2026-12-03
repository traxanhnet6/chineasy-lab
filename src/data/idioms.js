// Thành ngữ (成语) — giải thích tự soạn nguyên bản (không dùng dữ liệu của Chineasy/Laoshi).
// Mỗi thành ngữ: chữ Hán, Pinyin, nghĩa đen từng chữ, nghĩa bóng, cấu trúc ngữ pháp
// (vị trí/chức năng trong câu) và câu ví dụ song ngữ. Tiếng Việt là gốc, Anh đầy đủ,
// Trung/Hàn/Nhật bản ngắn — thiếu bản dịch thì rơi về Anh/Việt qua idiomField().
// level: cấp HSK tham khảo (thành ngữ thường gặp từ HSK 5–6, vài cái phổ thông sớm hơn).

export const IDIOMS = [
  {
    id: 'yi-xin-yi-yi', hanzi: '一心一意', pinyin: 'yī xīn yī yì', level: 4,
    literal: { vi: 'một lòng một ý', en: 'one heart, one mind' },
    meaning: {
      vi: 'Toàn tâm toàn ý, tập trung hết sức vào một việc, không phân tâm.',
      en: 'Wholeheartedly; with undivided attention on one thing.',
      zh: '专心致志，没有二心。', ko: '한 마음으로 전념하다.', ja: '一心不乱に専念する。',
    },
    structure: {
      vi: 'Cấu trúc song song "一 + danh từ + 一 + danh từ". Trong câu làm trạng ngữ (一心一意地学习 = học một cách toàn tâm) hoặc vị ngữ (他一心一意).',
      en: 'Parallel "一 + noun + 一 + noun". Works as an adverbial (一心一意地学习) or predicate (他一心一意).',
      zh: '并列结构，可作状语或谓语。', ko: '병렬 구조, 부사어·서술어로 쓰인다.', ja: '並列構造で、状語や述語になる。',
    },
    example: { zh: '他一心一意地准备考试。', pinyin: 'Tā yī xīn yī yì de zhǔnbèi kǎoshì.', vi: 'Anh ấy toàn tâm toàn ý chuẩn bị kỳ thi.', en: 'He is preparing for the exam wholeheartedly.' },
  },
  {
    id: 'san-xin-er-yi', hanzi: '三心二意', pinyin: 'sān xīn èr yì', level: 5,
    literal: { vi: 'ba lòng hai ý', en: 'three hearts, two minds' },
    meaning: {
      vi: 'Không chuyên tâm, nghĩ ngợi lung tung, làm việc này lại nghĩ việc khác.',
      en: 'Half-hearted; distracted and indecisive.',
      zh: '不专心，犹豫不决。', ko: '마음이 흔들려 전념하지 못하다.', ja: '心が定まらず専念できない。',
    },
    structure: {
      vi: 'Cấu trúc song song số + danh từ (三心 / 二意), trái nghĩa với 一心一意. Thường làm vị ngữ hoặc trạng ngữ kèm 地.',
      en: 'Parallel number+noun structure, the opposite of 一心一意. Usually a predicate or adverbial with 地.',
      zh: '并列结构，与“一心一意”反义。', ko: '병렬 구조, 一心一意의 반대말.', ja: '並列構造で「一心一意」の反義語。',
    },
    example: { zh: '学习的时候不要三心二意。', pinyin: 'Xuéxí de shíhou búyào sān xīn èr yì.', vi: 'Khi học đừng có phân tâm lung tung.', en: 'Do not be half-hearted when studying.' },
  },
  {
    id: 'si-mian-ba-fang', hanzi: '四面八方', pinyin: 'sì miàn bā fāng', level: 5,
    literal: { vi: 'bốn mặt tám phương', en: 'four sides, eight directions' },
    meaning: {
      vi: 'Khắp mọi nơi, từ mọi hướng đổ về.',
      en: 'From all directions; everywhere.',
      zh: '各个方向、各个地方。', ko: '사방팔방, 모든 방향.', ja: '四方八方、あらゆる方向。',
    },
    structure: {
      vi: 'Cụm danh từ chỉ nơi chốn. Thường đi với 从…来 (từ khắp nơi đến) hoặc làm trạng ngữ chỉ phạm vi.',
      en: 'A place noun phrase. Often with 从…来 (come from everywhere) or as a scope adverbial.',
      zh: '方位名词短语，常与“从…来”连用。', ko: '장소 명사구, 从…来와 자주 함께 쓴다.', ja: '場所の名詞句で「从…来」とよく使う。',
    },
    example: { zh: '游客从四面八方来到这里。', pinyin: 'Yóukè cóng sì miàn bā fāng lái dào zhèlǐ.', vi: 'Du khách từ khắp nơi đổ về đây.', en: 'Tourists come here from all directions.' },
  },
  {
    id: 'wu-yan-liu-se', hanzi: '五颜六色', pinyin: 'wǔ yán liù sè', level: 5,
    literal: { vi: 'năm sắc sáu màu', en: 'five hues, six colors' },
    meaning: {
      vi: 'Đủ mọi màu sắc sặc sỡ, đa dạng.',
      en: 'Colorful; of many different colors.',
      zh: '色彩繁多。', ko: '형형색색, 다채롭다.', ja: '色とりどりで多彩。',
    },
    structure: {
      vi: 'Cụm tính từ: đặt trước danh từ kèm 的 (五颜六色的花 = hoa đủ màu) hoặc làm vị ngữ (花五颜六色).',
      en: 'Adjective phrase: before a noun with 的 (五颜六色的花) or as predicate (花五颜六色).',
      zh: '形容词短语，可作定语或谓语。', ko: '형용사구, 관형어·서술어로 쓰인다.', ja: '形容詞句で、連体修飾や述語になる。',
    },
    example: { zh: '花园里有五颜六色的花。', pinyin: 'Huāyuán lǐ yǒu wǔ yán liù sè de huā.', vi: 'Trong vườn có hoa đủ mọi màu sắc.', en: 'The garden has flowers of many colors.' },
  },
  {
    id: 'qi-shang-ba-xia', hanzi: '七上八下', pinyin: 'qī shàng bā xià', level: 6,
    literal: { vi: 'bảy lên tám xuống', en: 'seven up, eight down' },
    meaning: {
      vi: 'Trong lòng bồn chồn, thấp thỏm không yên.',
      en: 'Nervous and unsettled; on edge.',
      zh: '心里慌乱不安。', ko: '마음이 불안하고 초조하다.', ja: '心が落ち着かず不安。',
    },
    structure: {
      vi: 'Cụm động từ song song (上/下 đối nhau). Thường làm vị ngữ sau 心里: 心里七上八下.',
      en: 'Parallel verb phrase (上/下). Usually a predicate after 心里: 心里七上八下.',
      zh: '动词并列短语，常作谓语。', ko: '동사 병렬구, 주로 서술어.', ja: '動詞の並列句で、主に述語。',
    },
    example: { zh: '等结果的时候，我心里七上八下。', pinyin: 'Děng jiéguǒ de shíhou, wǒ xīnlǐ qī shàng bā xià.', vi: 'Lúc chờ kết quả, lòng tôi thấp thỏm không yên.', en: 'While waiting for the result, I felt very nervous.' },
  },
  {
    id: 'shi-quan-shi-mei', hanzi: '十全十美', pinyin: 'shí quán shí měi', level: 6,
    literal: { vi: 'mười toàn mười đẹp', en: 'ten complete, ten beautiful' },
    meaning: {
      vi: 'Hoàn hảo không thiếu sót gì, trọn vẹn mọi mặt.',
      en: 'Perfect in every way; flawless.',
      zh: '完美无缺。', ko: '완벽하다, 흠이 없다.', ja: '完璧で欠点がない。',
    },
    structure: {
      vi: 'Cụm tính từ song song (全/美). Làm vị ngữ hoặc định ngữ kèm 的; hay đi với 不/没有 để nói "không gì hoàn hảo tuyệt đối".',
      en: 'Parallel adjective phrase. Predicate or attributive with 的; often negated: 没有十全十美.',
      zh: '形容词并列短语，可作谓语、定语。', ko: '형용사 병렬구, 서술어·관형어.', ja: '形容詞の並列句で、述語や連体修飾。',
    },
    example: { zh: '世界上没有十全十美的人。', pinyin: 'Shìjiè shàng méiyǒu shí quán shí měi de rén.', vi: 'Trên đời không có ai hoàn hảo tuyệt đối.', en: 'Nobody in the world is perfect.' },
  },
  {
    id: 'bai-fa-bai-zhong', hanzi: '百发百中', pinyin: 'bǎi fā bǎi zhòng', level: 6,
    literal: { vi: 'bắn trăm phát trúng trăm', en: 'a hundred shots, a hundred hits' },
    meaning: {
      vi: 'Làm gì cũng chính xác, không bao giờ trượt; bắn đâu trúng đó.',
      en: 'Never misses; always hits the mark.',
      zh: '每次都准确无误。', ko: '백발백중, 틀림없다.', ja: '百発百中、必ず当たる。',
    },
    structure: {
      vi: 'Cụm động từ song song "百 + động từ + 百 + động từ". Làm vị ngữ; chủ ngữ thường là người/vũ khí/cách làm.',
      en: 'Parallel "百 + verb + 百 + verb". A predicate describing a person, weapon or method.',
      zh: '动词并列短语，作谓语。', ko: '동사 병렬구, 서술어로 쓰인다.', ja: '動詞の並列句で述語になる。',
    },
    example: { zh: '他射箭百发百中。', pinyin: 'Tā shèjiàn bǎi fā bǎi zhòng.', vi: 'Anh ấy bắn cung trăm phát trăm trúng.', en: 'He never misses when shooting arrows.' },
  },
  {
    id: 'qian-fang-bai-ji', hanzi: '千方百计', pinyin: 'qiān fāng bǎi jì', level: 6,
    literal: { vi: 'nghìn cách trăm kế', en: 'a thousand ways, a hundred plans' },
    meaning: {
      vi: 'Tìm đủ mọi cách, dùng mọi biện pháp có thể.',
      en: 'By every possible means; try every trick.',
      zh: '想尽一切办法。', ko: '온갖 방법을 다 쓰다.', ja: 'あらゆる手段を尽くす。',
    },
    structure: {
      vi: 'Cụm danh từ song song. Thường làm trạng ngữ kèm 地: 千方百计地想办法 = tìm đủ mọi cách nghĩ biện pháp.',
      en: 'Parallel noun phrase, usually an adverbial with 地: 千方百计地想办法.',
      zh: '名词并列短语，常作状语。', ko: '명사 병렬구, 주로 부사어.', ja: '名詞の並列句で、主に状語。',
    },
    example: { zh: '他千方百计地帮助朋友。', pinyin: 'Tā qiān fāng bǎi jì de bāngzhù péngyou.', vi: 'Anh ấy tìm đủ mọi cách giúp bạn.', en: 'He helps his friend by every possible means.' },
  },
  {
    id: 'ru-xiang-sui-su', hanzi: '入乡随俗', pinyin: 'rù xiāng suí sú', level: 6,
    literal: { vi: 'vào làng theo tục', en: 'enter a village, follow its customs' },
    meaning: {
      vi: 'Đến đâu phải theo phong tục, thói quen ở đó (nhập gia tùy tục).',
      en: 'When in Rome, do as the Romans do.',
      zh: '到一个地方就遵从当地风俗。', ko: '로마에 가면 로마법을 따르다.', ja: '郷に入っては郷に従え。',
    },
    structure: {
      vi: 'Hai cụm động-tân nối tiếp (入乡 / 随俗). Làm vị ngữ hoặc đứng độc lập như lời khuyên; hay dùng khi nói về du lịch, sống ở nơi mới.',
      en: 'Two verb-object phrases in sequence. A predicate or standalone advice, common for travel and new places.',
      zh: '两个动宾短语连用，可作谓语。', ko: '동사-목적어 구 두 개가 이어진 구조.', ja: '動詞-目的語句が二つ続く構造。',
    },
    example: { zh: '到了外国，我们要入乡随俗。', pinyin: 'Dào le wàiguó, wǒmen yào rù xiāng suí sú.', vi: 'Đến nước ngoài, chúng ta phải nhập gia tùy tục.', en: 'Abroad, we should follow local customs.' },
  },
  {
    id: 'hua-she-tian-zu', hanzi: '画蛇添足', pinyin: 'huà shé tiān zú', level: 6,
    literal: { vi: 'vẽ rắn thêm chân', en: 'draw a snake and add feet' },
    meaning: {
      vi: 'Làm thừa thãi, thêm thắt không cần thiết khiến việc hỏng đi (vẽ rắn thêm chân).',
      en: 'To ruin something by adding unnecessary extras.',
      zh: '多此一举，反而坏事。', ko: '뱀을 그리고 발을 더해 일을 망치다.', ja: '蛇足、余計なことをして台無しにする。',
    },
    structure: {
      vi: 'Hai cụm động-tân nối tiếp (画蛇 / 添足). Làm vị ngữ hoặc tân ngữ sau 是/简直是: 这简直是画蛇添足.',
      en: 'Two verb-object phrases in sequence. Predicate, or object after 是: 这简直是画蛇添足.',
      zh: '动宾短语连用，可作谓语、宾语。', ko: '동사-목적어 구의 연속, 서술어·목적어.', ja: '動詞-目的語句の連続で、述語や目的語。',
    },
    example: { zh: '这句话是画蛇添足，删掉更好。', pinyin: 'Zhè jù huà shì huà shé tiān zú, shān diào gèng hǎo.', vi: 'Câu này là vẽ rắn thêm chân, bỏ đi thì hay hơn.', en: 'This sentence is unnecessary; better to delete it.' },
  },
  {
    id: 'wang-yang-bu-lao', hanzi: '亡羊补牢', pinyin: 'wáng yáng bǔ láo', level: 6,
    literal: { vi: 'mất dê sửa chuồng', en: 'lose a sheep, mend the pen' },
    meaning: {
      vi: 'Sau khi xảy ra sự cố mới sửa chữa thì vẫn còn kịp, chưa muộn.',
      en: 'Better late than never; fix the problem after the loss.',
      zh: '出了问题后补救还来得及。', ko: '소 잃고 외양간 고치기, 그래도 늦지 않다.', ja: '羊を失ってから柵を直す、まだ間に合う。',
    },
    structure: {
      vi: 'Hai cụm động-tân nối tiếp (亡羊 / 补牢). Hay đi với 为时未晚 (chưa muộn): 亡羊补牢，为时未晚.',
      en: 'Two verb-object phrases in sequence. Often with 为时未晚 (not too late).',
      zh: '动宾短语连用，常与“为时未晚”连用。', ko: '동사-목적어 구 연속, 为时未晚와 함께.', ja: '動詞-目的語句の連続で「为时未晚」と使う。',
    },
    example: { zh: '现在开始努力，亡羊补牢还不晚。', pinyin: 'Xiànzài kāishǐ nǔlì, wáng yáng bǔ láo hái bù wǎn.', vi: 'Giờ bắt đầu cố gắng, sửa sai vẫn chưa muộn.', en: 'Start working hard now; it is not too late to fix things.' },
  },
  {
    id: 'shou-zhu-dai-tu', hanzi: '守株待兔', pinyin: 'shǒu zhū dài tù', level: 6,
    literal: { vi: 'ôm gốc cây chờ thỏ', en: 'guard a stump waiting for a rabbit' },
    meaning: {
      vi: 'Ngồi chờ may rủi, không chịu cố gắng; ôm cây đợi thỏ.',
      en: 'To wait idly for luck instead of working.',
      zh: '不努力，只等运气。', ko: '노력 없이 운만 기다리다.', ja: '努力せず運を待つだけ。',
    },
    structure: {
      vi: 'Hai cụm động-tân nối tiếp (守株 / 待兔). Làm vị ngữ, thường mang ý phê phán: 不要守株待兔.',
      en: 'Two verb-object phrases in sequence. A predicate, usually critical: 不要守株待兔.',
      zh: '动宾短语连用，常作谓语。', ko: '동사-목적어 구 연속, 서술어.', ja: '動詞-目的語句の連続で述語。',
    },
    example: { zh: '成功要靠努力，不能守株待兔。', pinyin: 'Chénggōng yào kào nǔlì, bùnéng shǒu zhū dài tù.', vi: 'Thành công phải dựa vào cố gắng, không thể ôm cây đợi thỏ.', en: 'Success takes effort; you cannot just wait for luck.' },
  },
  {
    id: 'yan-er-dao-ling', hanzi: '掩耳盗铃', pinyin: 'yǎn ěr dào líng', level: 6,
    literal: { vi: 'bịt tai trộm chuông', en: 'cover your ears to steal a bell' },
    meaning: {
      vi: 'Tự lừa dối mình, tưởng che mắt được người khác (bịt tai trộm chuông).',
      en: 'To deceive oneself; an ostrich policy.',
      zh: '自己欺骗自己。', ko: '자기 자신을 속이다.', ja: '自分を欺くこと。',
    },
    structure: {
      vi: 'Hai cụm động-tân nối tiếp (掩耳 / 盗铃). Làm vị ngữ hoặc tân ngữ sau 是.',
      en: 'Two verb-object phrases in sequence. Predicate or object after 是.',
      zh: '动宾短语连用，可作谓语、宾语。', ko: '동사-목적어 구 연속, 서술어·목적어.', ja: '動詞-目的語句の連続で、述語や目的語。',
    },
    example: { zh: '不看成绩是掩耳盗铃。', pinyin: 'Bú kàn chéngjì shì yǎn ěr dào líng.', vi: 'Không xem điểm số là tự lừa mình.', en: 'Not looking at your scores is self-deception.' },
  },
  {
    id: 'zi-xiang-mao-dun', hanzi: '自相矛盾', pinyin: 'zì xiāng máo dùn', level: 6,
    literal: { vi: 'tự mâu thuẫn với nhau (giáo và khiên)', en: 'spear and shield contradict each other' },
    meaning: {
      vi: 'Lời nói/hành động tự mâu thuẫn, trước sau không nhất quán.',
      en: 'Self-contradictory.',
      zh: '前后不一致，互相矛盾。', ko: '자기모순에 빠지다.', ja: '自己矛盾している。',
    },
    structure: {
      vi: 'Cụm chủ-vị (自相 = lẫn nhau + 矛盾 = mâu thuẫn). Làm vị ngữ; hay nói 他的话自相矛盾.',
      en: 'Subject-predicate phrase (自相 + 矛盾). A predicate: 他的话自相矛盾.',
      zh: '主谓短语，作谓语。', ko: '주어-서술어 구, 서술어로 쓰인다.', ja: '主語-述語句で述語になる。',
    },
    example: { zh: '他说的话自相矛盾。', pinyin: 'Tā shuō de huà zì xiāng máo dùn.', vi: 'Lời anh ấy nói tự mâu thuẫn.', en: 'What he says is self-contradictory.' },
  },
  {
    id: 'hu-jia-hu-wei', hanzi: '狐假虎威', pinyin: 'hú jiǎ hǔ wēi', level: 6,
    literal: { vi: 'cáo mượn uy hổ', en: 'the fox borrows the tiger\u2019s power' },
    meaning: {
      vi: 'Mượn thế lực của kẻ mạnh để dọa nạt người khác (cáo mượn oai hùm).',
      en: 'To bully others by borrowing someone else\u2019s power.',
      zh: '借别人的势力欺负人。', ko: '남의 위세를 빌려 으스대다.', ja: '虎の威を借る狐。',
    },
    structure: {
      vi: 'Cụm chủ-vị-tân (狐 + 假 + 虎威). Làm vị ngữ, thường mang ý chê bai.',
      en: 'Subject-verb-object phrase (狐 + 假 + 虎威). A predicate, usually derogatory.',
      zh: '主谓宾短语，作谓语。', ko: '주어-동사-목적어 구, 서술어.', ja: '主語-動詞-目的語句で述語。',
    },
    example: { zh: '他总是狐假虎威，大家都不喜欢他。', pinyin: 'Tā zǒngshì hú jiǎ hǔ wēi, dàjiā dōu bù xǐhuan tā.', vi: 'Anh ta toàn mượn oai người khác, ai cũng không thích.', en: 'He always bullies others with borrowed power; nobody likes him.' },
  },
  {
    id: 'jing-di-zhi-wa', hanzi: '井底之蛙', pinyin: 'jǐng dǐ zhī wā', level: 6,
    literal: { vi: 'ếch dưới đáy giếng', en: 'a frog at the bottom of a well' },
    meaning: {
      vi: 'Người hiểu biết hẹp hòi, tầm nhìn hạn hẹp (ếch ngồi đáy giếng).',
      en: 'A person with a narrow view of the world.',
      zh: '见识短浅的人。', ko: '우물 안 개구리, 식견이 좁다.', ja: '井の中の蛙、視野が狭い。',
    },
    structure: {
      vi: 'Cụm danh từ có 之 (井底之蛙 = con ếch ở đáy giếng). Làm tân ngữ/vị ngữ sau 是: 他是个井底之蛙.',
      en: 'Noun phrase with 之. Object or predicate after 是: 他是个井底之蛙.',
      zh: '带“之”的名词短语，可作宾语。', ko: '之가 들어간 명사구, 목적어.', ja: '「之」を含む名詞句で目的語。',
    },
    example: { zh: '多读书，才不会做井底之蛙。', pinyin: 'Duō dúshū, cái bú huì zuò jǐng dǐ zhī wā.', vi: 'Đọc nhiều sách mới không làm ếch ngồi đáy giếng.', en: 'Read more, and you will not have a narrow view.' },
  },
  {
    id: 'ke-zhou-qiu-jian', hanzi: '刻舟求剑', pinyin: 'kè zhōu qiú jiàn', level: 6,
    literal: { vi: 'khắc thuyền tìm kiếm', en: 'mark the boat to find the sword' },
    meaning: {
      vi: 'Cứng nhắc, không biết linh hoạt theo hoàn cảnh thay đổi (khắc thuyền tìm kiếm).',
      en: 'Rigid and inflexible; failing to adapt to change.',
      zh: '死板，不知变通。', ko: '융통성 없이 고지식하다.', ja: '融通が利かず型にはまっている。',
    },
    structure: {
      vi: 'Hai cụm động-tân nối tiếp (刻舟 / 求剑). Làm vị ngữ, thường có ý phê phán cách làm cứng nhắc.',
      en: 'Two verb-object phrases in sequence. A predicate criticizing rigidity.',
      zh: '动宾短语连用，作谓语。', ko: '동사-목적어 구 연속, 서술어.', ja: '動詞-目的語句の連続で述語。',
    },
    example: { zh: '情况变了，办法也要变，不能刻舟求剑。', pinyin: 'Qíngkuàng biàn le, bànfǎ yě yào biàn, bùnéng kè zhōu qiú jiàn.', vi: 'Hoàn cảnh đổi thì cách làm cũng phải đổi, không thể cứng nhắc.', en: 'When the situation changes, methods must change too.' },
  },
  {
    id: 'sai-weng-shi-ma', hanzi: '塞翁失马', pinyin: 'sài wēng shī mǎ', level: 6,
    literal: { vi: 'ông lão biên ải mất ngựa', en: 'the old man at the frontier lost his horse' },
    meaning: {
      vi: 'Họa phúc khó lường: mất mát hôm nay có thể thành may mắn ngày mai (tái ông thất mã).',
      en: 'A blessing in disguise; fortune is unpredictable.',
      zh: '祸福难料，坏事可能变好事。', ko: '새옹지마, 화가 복이 될 수 있다.', ja: '塞翁が馬、災いが福に転じる。',
    },
    structure: {
      vi: 'Cụm chủ-vị-tân (塞翁 + 失 + 马). Hay đi với 焉知非福 (sao biết không phải phúc) thành câu 塞翁失马，焉知非福.',
      en: 'Subject-verb-object phrase. Often with 焉知非福: 塞翁失马，焉知非福.',
      zh: '主谓宾短语，常与“焉知非福”连用。', ko: '주어-동사-목적어 구, 焉知非福와 함께.', ja: '主語-動詞-目的語句で「焉知非福」と使う。',
    },
    example: { zh: '这次失败是塞翁失马，让他更努力了。', pinyin: 'Zhè cì shībài shì sài wēng shī mǎ, ràng tā gèng nǔlì le.', vi: 'Thất bại lần này là tái ông thất mã, khiến anh ấy cố gắng hơn.', en: 'This failure was a blessing in disguise; it made him work harder.' },
  },
  {
    id: 'yi-mu-shi-hang', hanzi: '一目十行', pinyin: 'yī mù shí háng', level: 6,
    literal: { vi: 'một mắt mười hàng', en: 'one glance, ten lines' },
    meaning: {
      vi: 'Đọc rất nhanh, lướt qua là nắm được nội dung.',
      en: 'To read very fast, taking in ten lines at a glance.',
      zh: '看书非常快。', ko: '책을 아주 빨리 읽다.', ja: '本をとても速く読む。',
    },
    structure: {
      vi: 'Cụm chủ-vị (一目 + 十行). Làm vị ngữ chỉ khả năng đọc; hay đi với 看书/读书.',
      en: 'Subject-predicate phrase (一目 + 十行). A predicate about reading speed.',
      zh: '主谓短语，作谓语。', ko: '주어-서술어 구, 서술어.', ja: '主語-述語句で述語。',
    },
    example: { zh: '他看书一目十行，记得还很牢。', pinyin: 'Tā kànshū yī mù shí háng, jì de hái hěn láo.', vi: 'Anh ấy đọc sách lướt mười hàng một lúc mà nhớ rất chắc.', en: 'He reads ten lines at a glance and remembers well.' },
  },
  {
    id: 'xin-xiang-shi-cheng', hanzi: '心想事成', pinyin: 'xīn xiǎng shì chéng', level: 5,
    literal: { vi: 'lòng nghĩ việc thành', en: 'what the heart wishes comes true' },
    meaning: {
      vi: 'Mong muốn điều gì thì điều đó thành hiện thực; lời chúc may mắn.',
      en: 'May all your wishes come true.',
      zh: '心里想的事都能实现。', ko: '마음먹은 일이 이루어지다.', ja: '心に願うことが叶う。',
    },
    structure: {
      vi: 'Hai cụm chủ-vị nối tiếp (心想 / 事成). Thường đứng độc lập làm lời chúc: 祝你心想事成！',
      en: 'Two subject-predicate phrases in sequence. Often a standalone wish: 祝你心想事成！',
      zh: '主谓短语连用，常作祝福语。', ko: '주어-서술어 구 연속, 축복 인사로 쓴다.', ja: '主語-述語句の連続で、祝福の言葉。',
    },
    example: { zh: '祝你新年心想事成！', pinyin: 'Zhù nǐ xīnnián xīn xiǎng shì chéng!', vi: 'Chúc bạn năm mới vạn sự như ý!', en: 'Wish you a new year where all your wishes come true!' },
  },
  {
    id: 'ma-dao-cheng-gong', hanzi: '马到成功', pinyin: 'mǎ dào chéng gōng', level: 5,
    literal: { vi: 'ngựa đến là thành công', en: 'success as soon as the horse arrives' },
    meaning: {
      vi: 'Vừa bắt tay vào làm là thành công ngay; lời chúc thuận lợi.',
      en: 'Instant success; success upon arrival.',
      zh: '一开始就成功。', ko: '시작하자마자 성공하다.', ja: '始めてすぐ成功する。',
    },
    structure: {
      vi: 'Hai cụm chủ-vị nối tiếp (马到 / 成功). Làm vị ngữ hoặc lời chúc độc lập.',
      en: 'Two subject-predicate phrases in sequence. Predicate or standalone wish.',
      zh: '主谓短语连用，可作谓语或祝福语。', ko: '주어-서술어 구 연속, 서술어·축복.', ja: '主語-述語句の連続で、述語や祝福。',
    },
    example: { zh: '祝你考试马到成功！', pinyin: 'Zhù nǐ kǎoshì mǎ dào chéng gōng!', vi: 'Chúc bạn thi cử mã đáo thành công!', en: 'Wish you instant success in the exam!' },
  },
  {
    id: 'yi-fan-feng-shun', hanzi: '一帆风顺', pinyin: 'yī fān fēng shùn', level: 5,
    literal: { vi: 'một cánh buồm gió thuận', en: 'one sail, a fair wind' },
    meaning: {
      vi: 'Mọi việc thuận lợi, suôn sẻ từ đầu đến cuối.',
      en: 'Smooth sailing; everything goes well.',
      zh: '一切顺利。', ko: '모든 일이 순조롭다.', ja: 'すべて順調に進む。',
    },
    structure: {
      vi: 'Cụm chủ-vị (一帆 + 风顺). Làm vị ngữ hoặc lời chúc: 祝你一帆风顺.',
      en: 'Subject-predicate phrase (一帆 + 风顺). Predicate or wish: 祝你一帆风顺.',
      zh: '主谓短语，作谓语或祝福语。', ko: '주어-서술어 구, 서술어·축복.', ja: '主語-述語句で、述語や祝福。',
    },
    example: { zh: '祝你工作一帆风顺！', pinyin: 'Zhù nǐ gōngzuò yī fān fēng shùn!', vi: 'Chúc bạn công việc thuận buồm xuôi gió!', en: 'Wish you smooth sailing at work!' },
  },
  {
    id: 'quan-xin-quan-yi', hanzi: '全心全意', pinyin: 'quán xīn quán yì', level: 5,
    literal: { vi: 'toàn lòng toàn ý', en: 'whole heart, whole mind' },
    meaning: {
      vi: 'Dốc hết tâm trí, tận tâm hoàn toàn vào một việc/người.',
      en: 'Wholeheartedly and devotedly.',
      zh: '投入全部心思。', ko: '전심전력으로.', ja: '全心全意で。',
    },
    structure: {
      vi: 'Cụm song song "全 + danh từ + 全 + danh từ". Thường làm trạng ngữ kèm 地: 全心全意地工作.',
      en: 'Parallel "全 + noun + 全 + noun". Usually an adverbial with 地: 全心全意地工作.',
      zh: '并列短语，常作状语。', ko: '병렬구, 주로 부사어.', ja: '並列句で、主に状語。',
    },
    example: { zh: '她全心全意地照顾孩子。', pinyin: 'Tā quán xīn quán yì de zhàogù háizi.', vi: 'Cô ấy toàn tâm toàn ý chăm sóc con.', en: 'She takes care of her child wholeheartedly.' },
  },
  {
    id: 'bu-zhi-bu-jue', hanzi: '不知不觉', pinyin: 'bù zhī bù jué', level: 5,
    literal: { vi: 'không biết không hay', en: 'not knowing, not feeling' },
    meaning: {
      vi: 'Âm thầm, lúc nào không hay; vô thức mà thành.',
      en: 'Unconsciously; before one knows it.',
      zh: '没有察觉到。', ko: '모르는 사이에.', ja: '知らないうちに。',
    },
    structure: {
      vi: 'Cụm song song phủ định "不 + động từ + 不 + động từ". Thường làm trạng ngữ: 不知不觉天黑了.',
      en: 'Parallel negative "不 + verb + 不 + verb". Usually an adverbial: 不知不觉天黑了.',
      zh: '否定并列短语，常作状语。', ko: '부정 병렬구, 주로 부사어.', ja: '否定の並列句で、主に状語。',
    },
    example: { zh: '不知不觉，我们学了两个小时。', pinyin: 'Bù zhī bù jué, wǒmen xué le liǎng gè xiǎoshí.', vi: 'Lúc nào không hay, chúng ta đã học hai tiếng.', en: 'Before we knew it, we had studied for two hours.' },
  },
  {
    id: 'wu-you-wu-lu', hanzi: '无忧无虑', pinyin: 'wú yōu wú lǜ', level: 6,
    literal: { vi: 'không lo không nghĩ', en: 'no worries, no concerns' },
    meaning: {
      vi: 'Không lo lắng gì, sống thảnh thơi vô tư.',
      en: 'Carefree; without any worries.',
      zh: '没有忧愁烦恼。', ko: '근심 걱정 없이.', ja: '憂いも心配もない。',
    },
    structure: {
      vi: 'Cụm song song phủ định "无 + danh từ + 无 + danh từ". Làm vị ngữ hoặc định ngữ: 无忧无虑的生活.',
      en: 'Parallel negative "无 + noun + 无 + noun". Predicate or attributive: 无忧无虑的生活.',
      zh: '否定并列短语，可作谓语、定语。', ko: '부정 병렬구, 서술어·관형어.', ja: '否定の並列句で、述語や連体修飾。',
    },
    example: { zh: '孩子们过着无忧无虑的生活。', pinyin: 'Háizimen guò zhe wú yōu wú lǜ de shēnghuó.', vi: 'Bọn trẻ sống cuộc sống vô lo vô nghĩ.', en: 'The children live a carefree life.' },
  },
  {
    id: 'xin-xin-xiang-rong', hanzi: '欣欣向荣', pinyin: 'xīn xīn xiàng róng', level: 6,
    literal: { vi: 'hân hoan hướng tới phồn vinh', en: 'joyfully growing toward prosperity' },
    meaning: {
      vi: 'Phát triển mạnh mẽ, tràn đầy sức sống (cây cối, sự nghiệp).',
      en: 'Flourishing and full of vitality.',
      zh: '蓬勃发展，充满生机。', ko: '무럭무럭 번창하다.', ja: 'すくすくと繁栄する。',
    },
    structure: {
      vi: 'Cụm điệp từ + động-tân (欣欣 + 向荣). Làm vị ngữ cho cây cối/sự nghiệp: 事业欣欣向荣.',
      en: 'Reduplicated word + verb-object (欣欣 + 向荣). Predicate for plants or careers.',
      zh: '叠词加动宾短语，作谓语。', ko: '첩어+동사-목적어 구, 서술어.', ja: '畳語+動詞-目的語句で述語。',
    },
    example: { zh: '春天的花草欣欣向荣。', pinyin: 'Chūntiān de huācǎo xīn xīn xiàng róng.', vi: 'Hoa cỏ mùa xuân phát triển tươi tốt.', en: 'Spring flowers and grass flourish.' },
  },
  {
    id: 'zheng-zheng-ri-shang', hanzi: '蒸蒸日上', pinyin: 'zhēng zhēng rì shàng', level: 6,
    literal: { vi: 'bốc lên từng ngày', en: 'rising day by day like steam' },
    meaning: {
      vi: 'Ngày càng phát triển, tiến bộ không ngừng.',
      en: 'Improving day by day; on the rise.',
      zh: '一天比一天好。', ko: '날로 발전하다.', ja: '日増しに発展する。',
    },
    structure: {
      vi: 'Cụm điệp từ + trạng ngữ thời gian (蒸蒸 + 日上). Làm vị ngữ: 生活蒸蒸日上.',
      en: 'Reduplicated word + time phrase (蒸蒸 + 日上). A predicate: 生活蒸蒸日上.',
      zh: '叠词加时间短语，作谓语。', ko: '첩어+시간구, 서술어.', ja: '畳語+時間句で述語。',
    },
    example: { zh: '他的成绩蒸蒸日上。', pinyin: 'Tā de chéngjì zhēng zhēng rì shàng.', vi: 'Thành tích của anh ấy ngày càng tiến bộ.', en: 'His grades keep improving day by day.' },
  },
  {
    id: 'long-ma-jing-shen', hanzi: '龙马精神', pinyin: 'lóng mǎ jīng shén', level: 6,
    literal: { vi: 'tinh thần rồng ngựa', en: 'the spirit of dragon and horse' },
    meaning: {
      vi: 'Tinh thần sung mãn, khỏe mạnh tràn đầy năng lượng (lời chúc sức khỏe).',
      en: 'Full of vigor and energy (a health wish).',
      zh: '精神饱满，精力旺盛。', ko: '정력이 넘치다.', ja: '精力旺盛である。',
    },
    structure: {
      vi: 'Cụm danh từ (龙马 + 精神). Thường làm tân ngữ sau 祝: 祝您龙马精神！',
      en: 'Noun phrase (龙马 + 精神). Usually the object after 祝: 祝您龙马精神！',
      zh: '名词短语，常作宾语。', ko: '명사구, 주로 목적어.', ja: '名詞句で、主に目的語。',
    },
    example: { zh: '祝爷爷龙马精神，身体健康！', pinyin: 'Zhù yéye lóng mǎ jīng shén, shēntǐ jiànkāng!', vi: 'Chúc ông tinh thần sung mãn, khỏe mạnh!', en: 'Wish grandpa vigor and good health!' },
  },
  {
    id: 'wan-zhong-yi-xin', hanzi: '万众一心', pinyin: 'wàn zhòng yī xīn', level: 6,
    literal: { vi: 'vạn người một lòng', en: 'ten thousand people, one heart' },
    meaning: {
      vi: 'Mọi người đồng lòng đoàn kết như một.',
      en: 'United as one; all of one mind.',
      zh: '大家团结一致。', ko: '만인이 한마음으로 단결하다.', ja: '皆が心を一つにする。',
    },
    structure: {
      vi: 'Cụm chủ-vị (万众 + 一心). Làm vị ngữ: 全国人民万众一心.',
      en: 'Subject-predicate phrase (万众 + 一心). A predicate: 全国人民万众一心.',
      zh: '主谓短语，作谓语。', ko: '주어-서술어 구, 서술어.', ja: '主語-述語句で述語。',
    },
    example: { zh: '困难面前，大家万众一心。', pinyin: 'Kùnnan miànqián, dàjiā wàn zhòng yī xīn.', vi: 'Trước khó khăn, mọi người đồng lòng như một.', en: 'Facing difficulties, everyone stands united.' },
  },
  {
    id: 'bei-gong-she-ying', hanzi: '杯弓蛇影', pinyin: 'bēi gōng shé yǐng', level: 6,
    literal: { vi: 'bóng cung trong chén thành rắn', en: 'the bow\u2019s reflection in the cup looks like a snake' },
    meaning: {
      vi: 'Hoảng sợ vì tưởng tượng, tự dọa mình (thần hồn nát thần tính).',
      en: 'Scared by one\u2019s own imagination; false alarm.',
      zh: '自己吓自己。', ko: '지레 겁먹다.', ja: '疑心暗鬼。',
    },
    structure: {
      vi: 'Cụm danh từ (杯弓 + 蛇影). Làm tân ngữ/vị ngữ sau 是: 这只是杯弓蛇影.',
      en: 'Noun phrase (杯弓 + 蛇影). Object or predicate after 是: 这只是杯弓蛇影.',
      zh: '名词短语，可作宾语。', ko: '명사구, 목적어로 쓰인다.', ja: '名詞句で目的語になる。',
    },
    example: { zh: '别害怕，这只是杯弓蛇影。', pinyin: 'Bié hàipà, zhè zhǐshì bēi gōng shé yǐng.', vi: 'Đừng sợ, đây chỉ là tự dọa mình thôi.', en: 'Do not be afraid; it is just your imagination.' },
  },
  {
    id: 'yi-shi-er-niao', hanzi: '一石二鸟', pinyin: 'yī shí èr niǎo', level: 6,
    literal: { vi: 'một đá hai chim', en: 'one stone, two birds' },
    meaning: {
      vi: 'Một việc làm được hai mục đích cùng lúc (một mũi tên trúng hai đích).',
      en: 'To kill two birds with one stone.',
      zh: '一件事达到两个目的。', ko: '일석이조.', ja: '一石二鳥。',
    },
    structure: {
      vi: 'Cụm danh từ song song số + danh từ (一石 / 二鸟). Hay đi với 一举两得 hoặc làm tân ngữ sau 是.',
      en: 'Parallel number+noun phrase. Often an object after 是 or paired with 一举两得.',
      zh: '名词并列短语，可作宾语。', ko: '명사 병렬구, 목적어.', ja: '名詞の並列句で目的語。',
    },
    example: { zh: '骑车上班既省钱又锻炼，是一石二鸟。', pinyin: 'Qí chē shàngbān jì shěng qián yòu duànliàn, shì yī shí èr niǎo.', vi: 'Đạp xe đi làm vừa tiết kiệm vừa tập thể dục, một công đôi việc.', en: 'Cycling to work saves money and gives exercise — two birds with one stone.' },
  },
  {
    id: 'ru-yu-de-shui', hanzi: '如鱼得水', pinyin: 'rú yú dé shuǐ', level: 6,
    literal: { vi: 'như cá gặp nước', en: 'like a fish in water' },
    meaning: {
      vi: 'Gặp đúng môi trường/điều kiện thuận lợi, phát huy hết khả năng.',
      en: 'In one\u2019s element; thriving in the right environment.',
      zh: '得到适合自己的环境。', ko: '물 만난 고기처럼.', ja: '水を得た魚のよう。',
    },
    structure: {
      vi: 'Cụm động-tân (如鱼 + 得水). Làm vị ngữ: 他在新公司如鱼得水.',
      en: 'Verb-object phrase (如鱼 + 得水). A predicate: 他在新公司如鱼得水.',
      zh: '动宾短语，作谓语。', ko: '동사-목적어 구, 서술어.', ja: '動詞-目的語句で述語。',
    },
    example: { zh: '他喜欢画画，在美术班如鱼得水。', pinyin: 'Tā xǐhuan huàhuà, zài měishù bān rú yú dé shuǐ.', vi: 'Anh ấy thích vẽ, ở lớp mỹ thuật như cá gặp nước.', en: 'He loves drawing and thrives in art class.' },
  },
  {
    id: 'xue-zhong-song-tan', hanzi: '雪中送炭', pinyin: 'xuě zhōng sòng tàn', level: 6,
    literal: { vi: 'gửi than trong tuyết', en: 'send charcoal in the snow' },
    meaning: {
      vi: 'Giúp đỡ đúng lúc người ta đang cần nhất.',
      en: 'To help someone in their time of need.',
      zh: '在别人最需要时帮助。', ko: '어려울 때 돕다.', ja: '困っているときに助ける。',
    },
    structure: {
      vi: 'Cụm trạng ngữ + động-tân (雪中 + 送炭). Làm vị ngữ/tân ngữ: 这是雪中送炭.',
      en: 'Adverbial + verb-object (雪中 + 送炭). Predicate or object: 这是雪中送炭.',
      zh: '状语加动宾短语，可作谓语、宾语。', ko: '부사어+동사-목적어 구.', ja: '状語+動詞-目的語句。',
    },
    example: { zh: '朋友的帮助是雪中送炭。', pinyin: 'Péngyou de bāngzhù shì xuě zhōng sòng tàn.', vi: 'Sự giúp đỡ của bạn đúng lúc cần nhất.', en: 'My friend\u2019s help came right when I needed it.' },
  },
  {
    id: 'jin-shang-tian-hua', hanzi: '锦上添花', pinyin: 'jǐn shàng tiān huā', level: 6,
    literal: { vi: 'thêm hoa trên gấm', en: 'add flowers to brocade' },
    meaning: {
      vi: 'Đã đẹp/tốt rồi lại thêm phần tốt hơn (gấm thêm hoa).',
      en: 'To make something good even better; icing on the cake.',
      zh: '好上加好。', ko: '금상첨화.', ja: '錦上花を添える。',
    },
    structure: {
      vi: 'Cụm trạng ngữ + động-tân (锦上 + 添花). Làm vị ngữ/tân ngữ: 这是锦上添花.',
      en: 'Adverbial + verb-object (锦上 + 添花). Predicate or object: 这是锦上添花.',
      zh: '状语加动宾短语，可作谓语、宾语。', ko: '부사어+동사-목적어 구.', ja: '状語+動詞-目的語句。',
    },
    example: { zh: '这首歌让晚会锦上添花。', pinyin: 'Zhè shǒu gē ràng wǎnhuì jǐn shàng tiān huā.', vi: 'Bài hát này khiến buổi tiệc thêm phần hay.', en: 'This song made the party even better.' },
  },
  {
    id: 'yi-ju-liang-de', hanzi: '一举两得', pinyin: 'yī jǔ liǎng dé', level: 6,
    literal: { vi: 'một cử hai được', en: 'one move, two gains' },
    meaning: {
      vi: 'Làm một việc mà được hai lợi ích cùng lúc.',
      en: 'To achieve two things with one action.',
      zh: '做一件事得到两个好处。', ko: '일거양득.', ja: '一挙両得。',
    },
    structure: {
      vi: 'Cụm chủ-vị song song (一举 / 两得). Làm vị ngữ: 这样做一举两得.',
      en: 'Parallel subject-predicate phrase (一举 / 两得). A predicate: 这样做一举两得.',
      zh: '主谓并列短语，作谓语。', ko: '주어-서술어 병렬구, 서술어.', ja: '主語-述語の並列句で述語。',
    },
    example: { zh: '走路去学校既健康又省钱，一举两得。', pinyin: 'Zǒulù qù xuéxiào jì jiànkāng yòu shěng qián, yī jǔ liǎng dé.', vi: 'Đi bộ đến trường vừa khỏe vừa tiết kiệm, một công đôi việc.', en: 'Walking to school is healthy and saves money — two gains at once.' },
  },
  {
    id: 'qian-jin-nan-mai', hanzi: '千金难买', pinyin: 'qiān jīn nán mǎi', level: 6,
    literal: { vi: 'nghìn vàng khó mua', en: 'a thousand gold cannot buy' },
    meaning: {
      vi: 'Quý giá vô cùng, có tiền cũng không mua được.',
      en: 'Priceless; money cannot buy it.',
      zh: '非常珍贵，钱买不到。', ko: '돈으로 살 수 없이 귀하다.', ja: 'お金では買えないほど貴重。',
    },
    structure: {
      vi: 'Cụm chủ-vị (千金 + 难买). Làm vị ngữ/định ngữ: 千金难买的友谊.',
      en: 'Subject-predicate phrase (千金 + 难买). Predicate or attributive: 千金难买的友谊.',
      zh: '主谓短语，可作谓语、定语。', ko: '주어-서술어 구, 서술어·관형어.', ja: '主語-述語句で、述語や連体修飾。',
    },
    example: { zh: '健康是千金难买的。', pinyin: 'Jiànkāng shì qiān jīn nán mǎi de.', vi: 'Sức khỏe là thứ nghìn vàng khó mua.', en: 'Health is priceless.' },
  },
];

// Lấy một trường đa ngữ của thành ngữ theo tiếng đang chọn (thiếu → Anh → Việt).
export function idiomField(idiom, field, lang) {
  if (!idiom || !idiom[field]) return '';
  const table = idiom[field];
  if (typeof table === 'string') return table;
  return table[lang] || table.en || table.vi || '';
}

export function idiomById(id) {
  return IDIOMS.find((x) => x.id === id) || null;
}

// Câu ví dụ của thành ngữ theo tiếng (thiếu → Anh → Việt).
export function idiomExampleText(idiom, lang) {
  if (!idiom || !idiom.example) return '';
  const ex = idiom.example;
  if (lang === 'zh') return ex.zh;
  return ex[lang] || ex.en || ex.vi || '';
}
