// Luyện viết đoạn văn ngắn có gợi ý từ vựng — logic thuần JS.
// Mỗi đề viết gồm chủ đề + câu mở đầu gợi ý + danh sách từ gợi ý (từ trong từ vựng).
// Chấm bài trên máy: đếm số từ gợi ý đã dùng trong bài + độ dài bài (số chữ Hán)
// → điểm tham khảo để tự luyện, không thay thế giáo viên sửa bài.

export const WRITING_MIN_CHARS = 20; // độ dài tối thiểu gợi ý (số chữ Hán)
export const WRITING_GOOD_CHARS = 40; // độ dài tốt

// Đề viết tự soạn: titleVi/titleEn, promptVi/promptEn (yêu cầu),
// starters: câu mở đầu mẫu (zh + pinyin + vi), wordIds: từ gợi ý nên dùng.
export const WRITING_PROMPTS = [
  {
    id: 'viet-gia-dinh',
    titleVi: 'Gia đình của tôi', titleEn: 'My Family',
    promptVi: 'Viết 3–5 câu giới thiệu gia đình bạn: nhà có mấy người, bố mẹ làm nghề gì, bạn yêu ai nhất.',
    promptEn: 'Write 3–5 sentences about your family: how many people, what your parents do, who you love most.',
    starters: [
      { zh: '我家有……口人。', pinyin: 'Wǒ jiā yǒu …… kǒu rén.', vi: 'Nhà tôi có … người.' },
      { zh: '爸爸是……，妈妈是……。', pinyin: 'Bàba shì ……, māma shì …….', vi: 'Bố là …, mẹ là …' },
    ],
    wordIds: ['jia', 'ba-ba', 'ma-ma', 'ge-ge', 'jie-jie', 'di-di', 'mei-mei', 'peng-you', 'yi-sheng', 'lao-shi'],
  },
  {
    id: 'viet-truong-hoc',
    titleVi: 'Trường học của tôi', titleEn: 'My School',
    promptVi: 'Viết 3–5 câu về trường học: trường ở đâu, bạn học môn gì, bạn thích gì ở trường.',
    promptEn: 'Write 3–5 sentences about your school: where it is, what you study, what you like at school.',
    starters: [
      { zh: '我的学校在……。', pinyin: 'Wǒ de xuéxiào zài …….', vi: 'Trường của tôi ở …' },
      { zh: '我喜欢学……。', pinyin: 'Wǒ xǐhuan xué …….', vi: 'Tôi thích học …' },
    ],
    wordIds: ['xue-xiao', 'lao-shi', 'xue-sheng', 'han-yu', 'ke', 'zuo-ye', 'kao-shi', 'shu-book', 'peng-you', 'jin-tian'],
  },
  {
    id: 'viet-du-lich',
    titleVi: 'Chuyến đi mơ ước', titleEn: 'My Dream Trip',
    promptVi: 'Viết 3–5 câu về chuyến đi bạn mơ ước: đi đâu, đi bằng gì, muốn xem gì, mua gì.',
    promptEn: 'Write 3–5 sentences about your dream trip: where to go, how to get there, what to see and buy.',
    starters: [
      { zh: '我想去……旅行。', pinyin: 'Wǒ xiǎng qù …… lǚxíng.', vi: 'Tôi muốn đi du lịch …' },
      { zh: '我想看……。', pinyin: 'Wǒ xiǎng kàn …….', vi: 'Tôi muốn xem …' },
    ],
    wordIds: ['lv-xing', 'fei-ji', 'huo-che', 'jiu-dian', 'hai-bian', 'sha-tan', 'pu-bu', 'bo-wu-guan', 'ji-nian-pin', 'xiang-ji'],
  },
  {
    id: 'viet-mot-ngay',
    titleVi: 'Một ngày của tôi', titleEn: 'My Day',
    promptVi: 'Viết 4–6 câu kể một ngày của bạn: sáng dậy mấy giờ, ăn gì, làm gì, tối mấy giờ ngủ.',
    promptEn: 'Write 4–6 sentences about your day: when you get up, what you eat, what you do, when you sleep.',
    starters: [
      { zh: '我……点起床。', pinyin: 'Wǒ …… diǎn qǐchuáng.', vi: 'Tôi dậy lúc … giờ.' },
      { zh: '早上我吃……，喝……。', pinyin: 'Zǎoshang wǒ chī ……, hē …….', vi: 'Buổi sáng tôi ăn …, uống …' },
    ],
    wordIds: ['zao-shang', 'wan-shang', 'mian-bao', 'niu-nai', 'mi-fan', 'shui-jiao', 'gong-zuo', 'shang-ban', 'xiu-xi', 'dian'],
  },
  {
    id: 'viet-suc-khoe',
    titleVi: 'Giữ gìn sức khỏe', titleEn: 'Staying Healthy',
    promptVi: 'Viết 3–5 câu về cách giữ sức khỏe: bạn vận động thế nào, ăn uống ra sao, khi ốm thì làm gì.',
    promptEn: 'Write 3–5 sentences about staying healthy: how you exercise, eat, and what you do when sick.',
    starters: [
      { zh: '我每天……。', pinyin: 'Wǒ měitiān …….', vi: 'Mỗi ngày tôi …' },
      { zh: '生病了，我……。', pinyin: 'Shēngbìng le, wǒ …….', vi: 'Khi ốm, tôi …' },
    ],
    wordIds: ['jian-kang', 'pao', 'zou', 'shui', 'gan-mao', 'sheng-bing', 'yi-yuan', 'yi-sheng', 'yao', 'xiu-xi'],
  },
  {
    id: 'viet-cong-nghe',
    titleVi: 'Điện thoại của tôi', titleEn: 'My Phone',
    promptVi: 'Viết 3–5 câu về chiếc điện thoại của bạn: bạn dùng nó làm gì, phần mềm nào hay, khi hết pin thì sao.',
    promptEn: 'Write 3–5 sentences about your phone: what you use it for, which apps are good, what happens when the battery dies.',
    starters: [
      { zh: '我用手机……。', pinyin: 'Wǒ yòng shǒujī …….', vi: 'Tôi dùng điện thoại để …' },
      { zh: '手机没电了，我……。', pinyin: 'Shǒujī méi diàn le, wǒ …….', vi: 'Điện thoại hết pin, tôi …' },
    ],
    wordIds: ['shou-ji', 'ruan-jian', 'wang-luo', 'you-jian', 'zhao-pian', 'chong-dian', 'xia-zai', 'mi-ma', 'dian-nao', 'dian-hua'],
  },
];

export function writingPromptById(id) {
  return WRITING_PROMPTS.find((p) => p.id === id) || null;
}

export function writingTitle(prompt, lang) {
  if (!prompt) return '';
  return lang === 'en' ? prompt.titleEn : prompt.titleVi;
}

export function writingPromptText(prompt, lang) {
  if (!prompt) return '';
  return lang === 'en' ? prompt.promptEn : prompt.promptVi;
}

const CJK_RE = /[㐀-鿿豈-﫿]/g;

// Đếm số chữ Hán trong bài viết.
export function countHanzi(text) {
  const m = String(text || '').match(CJK_RE);
  return m ? m.length : 0;
}

// Kiểm tra bài viết: từ gợi ý nào đã dùng (theo chữ Hán), số chữ, số câu.
// words: toàn bộ từ vựng để tra từ gợi ý theo id.
export function checkWriting(text, prompt, words) {
  const byId = {};
  (words || []).forEach((w) => { byId[w.id] = w; });
  const body = String(text || '');
  const used = [];
  const missing = [];
  ((prompt && prompt.wordIds) || []).forEach((id) => {
    const w = byId[id];
    if (!w) return;
    if (body.includes(w.hanzi)) used.push(w);
    else missing.push(w);
  });
  const sentences = body.split(/[。！？.!?]+/).map((s) => s.trim()).filter(Boolean).length;
  return {
    hanziCount: countHanzi(body),
    sentences,
    usedWords: used,
    missingWords: missing,
    usedCount: used.length,
    totalSuggested: used.length + missing.length,
  };
}

// Điểm tham khảo 0–100: 60 điểm cho tỉ lệ từ gợi ý đã dùng + 40 điểm cho độ dài
// (đạt WRITING_GOOD_CHARS chữ Hán thì trọn điểm độ dài).
export function writingScore(check) {
  const c = check || { usedCount: 0, totalSuggested: 0, hanziCount: 0 };
  const wordScore = c.totalSuggested > 0 ? Math.round(60 * (c.usedCount / c.totalSuggested)) : 0;
  const lenScore = Math.round(40 * Math.min(1, c.hanziCount / WRITING_GOOD_CHARS));
  return { score: wordScore + lenScore, wordScore, lenScore };
}

// Xếp loại điểm viết: 'great' | 'good' | 'ok' | 'retry' (dùng chung khóa i18n với luyện nói).
export function writingGrade(score) {
  if (score >= 85) return 'great';
  if (score >= 65) return 'good';
  if (score >= 40) return 'ok';
  return 'retry';
}
