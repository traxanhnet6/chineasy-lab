// Bài hát ngắn có lời chạy theo (karaoke) — lời tự soạn, giai điệu đọc nhịp bằng TTS.
// Mỗi dòng có thời lượng gợi ý (ms) để chạy highlight theo dòng khi phát.
// Nội dung hoàn toàn tự soạn, không dùng bài hát có bản quyền.

export const SONGS = [
  {
    id: 'dem-so',
    titleVi: 'Bài hát đếm số',
    titleEn: 'The Counting Song',
    lines: [
      { zh: '一二三四五，', pinyin: 'Yī èr sān sì wǔ,', vi: 'Một hai ba bốn năm,', en: 'One two three four five,', ms: 2600, wordIds: ['yi', 'er', 'san', 'si', 'wu'] },
      { zh: '六七八九十，', pinyin: 'Liù qī bā jiǔ shí,', vi: 'Sáu bảy tám chín mười,', en: 'Six seven eight nine ten,', ms: 2600, wordIds: ['liu', 'qi', 'ba', 'jiu', 'shi10'] },
      { zh: '我们一起数，', pinyin: 'Wǒmen yìqǐ shǔ,', vi: 'Chúng ta cùng đếm,', en: 'Let us count together,', ms: 2200, wordIds: ['wo'] },
      { zh: '数得真清楚！', pinyin: 'Shǔ de zhēn qīngchu!', vi: 'Đếm thật rõ ràng!', en: 'Counting so clearly!', ms: 2400, wordIds: [] },
    ],
  },
  {
    id: 'gia-dinh-nho',
    titleVi: 'Gia đình nhỏ của em',
    titleEn: 'My Little Family',
    lines: [
      { zh: '爸爸妈妈爱我，', pinyin: 'Bàba māma ài wǒ,', vi: 'Bố mẹ yêu em,', en: 'Dad and Mom love me,', ms: 2400, wordIds: ['ba-ba', 'ma-ma', 'wo'] },
      { zh: '哥哥姐姐帮我，', pinyin: 'Gēge jiějie bāng wǒ,', vi: 'Anh chị giúp em,', en: 'Brother and sister help me,', ms: 2400, wordIds: ['ge-ge', 'jie-jie', 'wo'] },
      { zh: '爷爷奶奶笑，', pinyin: 'Yéye nǎinai xiào,', vi: 'Ông bà mỉm cười,', en: 'Grandpa and Grandma smile,', ms: 2200, wordIds: ['ye-ye', 'nai-nai'] },
      { zh: '我家真快乐！', pinyin: 'Wǒ jiā zhēn kuàilè!', vi: 'Nhà em thật vui!', en: 'My home is so happy!', ms: 2400, wordIds: ['wo', 'jia'] },
    ],
  },
  {
    id: 'mau-sac',
    titleVi: 'Cầu vồng màu sắc',
    titleEn: 'The Color Rainbow',
    lines: [
      { zh: '红色黄色蓝色，', pinyin: 'Hóngsè huángsè lánsè,', vi: 'Đỏ vàng xanh dương,', en: 'Red yellow blue,', ms: 2600, wordIds: ['hong-se', 'huang-se', 'lan-se'] },
      { zh: '绿色白色黑色，', pinyin: 'Lǜsè báisè hēisè,', vi: 'Xanh lá trắng đen,', en: 'Green white black,', ms: 2600, wordIds: ['lv-se', 'bai-se', 'hei-se'] },
      { zh: '彩虹挂天上，', pinyin: 'Cǎihóng guà tiānshàng,', vi: 'Cầu vồng treo trên trời,', en: 'A rainbow hangs in the sky,', ms: 2400, wordIds: [] },
      { zh: '颜色真漂亮！', pinyin: 'Yánsè zhēn piàoliang!', vi: 'Màu sắc thật đẹp!', en: 'The colors are so pretty!', ms: 2400, wordIds: [] },
    ],
  },
];

export function songById(id) {
  return SONGS.find((s) => s.id === id) || null;
}

export function songTitle(song, lang) {
  if (lang === 'en') return song.titleEn;
  return song.titleVi;
}

export function songLineText(line, lang) {
  if (lang === 'en') return line.en;
  return line.vi;
}

// Tổng thời lượng bài hát (ms) theo các dòng.
export function songDurationMs(song) {
  return (song.lines || []).reduce((a, l) => a + (l.ms || 2000), 0);
}

// Dòng đang hát tại thời điểm elapsedMs (karaoke chạy theo lời).
export function songLineAt(song, elapsedMs) {
  const lines = song.lines || [];
  let acc = 0;
  for (let i = 0; i < lines.length; i++) {
    acc += lines[i].ms || 2000;
    if (elapsedMs < acc) return i;
  }
  return lines.length - 1;
}

export function songWordIds(song) {
  const seen = {};
  const out = [];
  (song.lines || []).forEach((l) => {
    (l.wordIds || []).forEach((id) => {
      if (!seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    });
  });
  return out;
}
