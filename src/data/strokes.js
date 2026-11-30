// Dữ liệu luyện viết nét chữ Hán — nét vẽ giản lược tự soạn (không dùng dữ liệu phông chữ nào).
// Mỗi chữ gồm các nét theo đúng thứ tự viết chuẩn, vẽ dạng đường SVG trong khung 100×100.
// wordId (nếu có) nối tới từ trong vocab.js để lấy nghĩa + phát âm theo ngôn ngữ.

export const STROKE_CHARS = [
  {
    id: 'yi', hanzi: '一', pinyin: 'yī', vi: 'Một (1)', en: 'One (1)', wordId: 'yi',
    strokes: ['M18 50 L82 50'],
  },
  {
    id: 'er', hanzi: '二', pinyin: 'èr', vi: 'Hai (2)', en: 'Two (2)', wordId: 'er',
    strokes: ['M26 34 L74 34', 'M18 66 L82 66'],
  },
  {
    id: 'san', hanzi: '三', pinyin: 'sān', vi: 'Ba (3)', en: 'Three (3)', wordId: 'san',
    strokes: ['M26 28 L74 28', 'M33 50 L67 50', 'M18 72 L82 72'],
  },
  {
    id: 'shi10', hanzi: '十', pinyin: 'shí', vi: 'Mười (10)', en: 'Ten (10)', wordId: 'shi10',
    strokes: ['M18 50 L82 50', 'M50 18 L50 82'],
  },
  {
    id: 'ren', hanzi: '人', pinyin: 'rén', vi: 'Người', en: 'Person', wordId: null,
    strokes: ['M50 20 Q42 48 22 78', 'M50 22 Q60 50 80 78'],
  },
  {
    id: 'da', hanzi: '大', pinyin: 'dà', vi: 'To / lớn', en: 'Big', wordId: null,
    strokes: ['M18 44 L82 44', 'M50 20 Q46 55 24 80', 'M50 48 Q62 66 80 78'],
  },
  {
    id: 'tian', hanzi: '天', pinyin: 'tiān', vi: 'Trời / ngày', en: 'Sky / day', wordId: null,
    strokes: ['M22 30 L78 30', 'M18 50 L82 50', 'M50 22 Q46 58 26 82', 'M50 54 Q64 70 80 80'],
  },
  {
    id: 'shan', hanzi: '山', pinyin: 'shān', vi: 'Núi', en: 'Mountain', wordId: 'shan',
    strokes: ['M50 22 L50 74', 'M24 36 L24 74 L76 74', 'M76 36 L76 74'],
  },
  {
    id: 'mu', hanzi: '木', pinyin: 'mù', vi: 'Cây / gỗ', en: 'Tree / wood', wordId: 'shu',
    strokes: ['M18 42 L82 42', 'M50 18 L50 84', 'M50 46 Q36 62 24 76', 'M50 46 Q64 62 78 76'],
  },
  {
    id: 'ri', hanzi: '日', pinyin: 'rì', vi: 'Mặt trời / ngày', en: 'Sun / day', wordId: 'tai-yang',
    strokes: ['M30 22 L30 78', 'M30 22 L72 22 L72 78', 'M30 50 L72 50', 'M30 78 L72 78'],
  },
  {
    id: 'yue', hanzi: '月', pinyin: 'yuè', vi: 'Tháng / mặt trăng', en: 'Month / moon', wordId: 'yue',
    strokes: ['M38 20 Q30 50 30 82', 'M38 20 L72 20 L72 82', 'M38 44 L70 44', 'M36 62 L70 62'],
  },
  {
    id: 'kou', hanzi: '口', pinyin: 'kǒu', vi: 'Miệng', en: 'Mouth', wordId: 'zui',
    strokes: ['M32 30 L32 74', 'M32 30 L70 30 L70 74', 'M32 74 L70 74'],
  },
  {
    id: 'shou', hanzi: '手', pinyin: 'shǒu', vi: 'Tay', en: 'Hand', wordId: 'shou',
    strokes: ['M30 30 Q50 22 72 30', 'M24 48 L76 48', 'M28 64 L72 64', 'M50 26 L50 78 Q50 84 43 82'],
  },
  {
    id: 'xin', hanzi: '心', pinyin: 'xīn', vi: 'Tim / lòng', en: 'Heart / mind', wordId: 'xin',
    strokes: ['M24 40 Q20 72 50 78 Q80 72 78 38', 'M32 52 Q28 60 30 68', 'M50 30 Q48 40 50 48', 'M68 46 Q72 54 70 62'],
  },
  {
    id: 'nv', hanzi: '女', pinyin: 'nǚ', vi: 'Nữ / phụ nữ', en: 'Woman', wordId: null,
    strokes: ['M50 24 Q42 50 30 66', 'M30 40 Q55 34 74 44 Q60 58 34 72', 'M18 52 L82 52'],
  },
  {
    id: 'zi', hanzi: '子', pinyin: 'zǐ', vi: 'Con / trẻ em', en: 'Child', wordId: null,
    strokes: ['M50 22 Q40 40 34 52', 'M50 22 Q50 60 50 80 Q50 86 42 84', 'M24 60 L76 60'],
  },
  {
    id: 'hao', hanzi: '好', pinyin: 'hǎo', vi: 'Tốt / hay', en: 'Good', wordId: 'ni-hao',
    strokes: [
      'M36 26 Q30 48 22 62', 'M22 40 Q40 34 52 42 Q42 54 24 68', 'M16 52 L56 52',
      'M68 28 Q62 42 58 50', 'M68 28 Q68 58 68 76 Q68 82 60 80', 'M52 62 L86 62',
    ],
  },
  {
    id: 'ming', hanzi: '明', pinyin: 'míng', vi: 'Sáng / rõ', en: 'Bright', wordId: 'ming-tian',
    strokes: [
      'M16 24 L16 76', 'M16 24 L42 24 L42 76', 'M16 50 L42 50', 'M16 76 L42 76',
      'M58 22 Q52 50 52 80', 'M58 22 L86 22 L86 80', 'M56 46 L84 46', 'M54 62 L84 62',
    ],
  },
  {
    id: 'shui', hanzi: '水', pinyin: 'shuǐ', vi: 'Nước', en: 'Water', wordId: 'shui',
    strokes: [
      'M50 18 L50 82', 'M34 34 Q44 40 46 52', 'M30 58 Q40 62 46 70',
      'M66 34 Q58 44 56 56 Q64 66 76 70',
    ],
  },
];

export function strokeCharById(id) {
  return STROKE_CHARS.find((c) => c.id === id) || null;
}

export function strokeCount(char) {
  return char && char.strokes ? char.strokes.length : 0;
}

// Chạm nét ở vị trí tappedIndex khi đã viết xong doneCount nét:
// đúng khi tappedIndex chính là nét tiếp theo (doneCount).
export function isCorrectNextStroke(doneCount, tappedIndex) {
  return tappedIndex === doneCount;
}

// Đã viết xong cả chữ chưa (đủ số nét).
export function isStrokeComplete(char, doneCount) {
  return doneCount >= strokeCount(char);
}
