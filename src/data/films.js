// Học qua "phim ngắn" — phim hoạt hình TỰ VẼ ngay trong ứng dụng (cảnh minh họa SVG
// của app + chuyển động nhẹ), KHÔNG phải video quay thật. Phụ đề chạy theo từng dòng
// (chữ Hán + Pinyin + bản dịch), chạm vào từ trong phụ đề để xem nghĩa + nghe phát âm.
// Nội dung tự soạn nguyên bản. Logic thuần JS, kiểm thử offline được.

export const FILMS = [
  {
    id: 'di-hoc',
    titleVi: 'Buổi sáng đi học',
    titleEn: 'Going to School in the Morning',
    scenes: [
      {
        icon: 'morning',
        lines: [
          {
            zh: '早上，太阳出来了。', pinyin: 'Zǎoshang, tàiyáng chūlái le.',
            vi: 'Buổi sáng, mặt trời đã mọc.', en: 'In the morning, the sun came out.',
            wordIds: ['zao-shang', 'tai-yang'], durMs: 3200,
          },
          {
            zh: '我喝牛奶，吃面包。', pinyin: 'Wǒ hē niúnǎi, chī miànbāo.',
            vi: 'Tôi uống sữa bò, ăn bánh mì.', en: 'I drink milk and eat bread.',
            wordIds: ['wo', 'he', 'niu-nai', 'chi', 'mian-bao'], durMs: 3400,
          },
        ],
      },
      {
        icon: 'school',
        lines: [
          {
            zh: '八点，我去学校。', pinyin: 'Bā diǎn, wǒ qù xuéxiào.',
            vi: 'Tám giờ, tôi đi đến trường.', en: 'At eight o’clock, I go to school.',
            wordIds: ['ba', 'dian', 'wo', 'xue-xiao'], durMs: 3200,
          },
          {
            zh: '老师说：“你好！”', pinyin: 'Lǎoshī shuō: “Nǐ hǎo!”',
            vi: 'Giáo viên nói: “Xin chào!”', en: 'The teacher said: “Hello!”',
            wordIds: ['lao-shi', 'shuo', 'ni-hao'], durMs: 3200,
          },
        ],
      },
      {
        icon: 'student',
        lines: [
          {
            zh: '我学汉语，读课文。', pinyin: 'Wǒ xué Hànyǔ, dú kèwén.',
            vi: 'Tôi học tiếng Hán, đọc bài khóa.', en: 'I study Chinese and read the text.',
            wordIds: ['wo', 'han-yu', 'du', 'ke'], durMs: 3400,
          },
          {
            zh: '今天我很高兴。', pinyin: 'Jīntiān wǒ hěn gāoxìng.',
            vi: 'Hôm nay tôi rất vui.', en: 'Today I am very happy.',
            wordIds: ['jin-tian', 'wo', 'xin'], durMs: 3200,
          },
        ],
      },
    ],
  },
  {
    id: 'di-cho',
    titleVi: 'Đi chợ mua táo',
    titleEn: 'Buying Apples at the Market',
    scenes: [
      {
        icon: 'market',
        lines: [
          {
            zh: '今天我去市场。', pinyin: 'Jīntiān wǒ qù shìchǎng.',
            vi: 'Hôm nay tôi đi chợ.', en: 'Today I go to the market.',
            wordIds: ['jin-tian', 'wo', 'shi-chang'], durMs: 3200,
          },
          {
            zh: '我想买苹果。', pinyin: 'Wǒ xiǎng mǎi píngguǒ.',
            vi: 'Tôi muốn mua táo.', en: 'I want to buy apples.',
            wordIds: ['wo', 'mai-buy', 'ping-guo'], durMs: 3200,
          },
        ],
      },
      {
        icon: 'apple',
        lines: [
          {
            zh: '苹果多少钱？', pinyin: 'Píngguǒ duōshao qián?',
            vi: 'Táo bao nhiêu tiền?', en: 'How much are the apples?',
            wordIds: ['ping-guo', 'duo-shao', 'qian'], durMs: 3200,
          },
          {
            zh: '不贵，很便宜。', pinyin: 'Bú guì, hěn piányi.',
            vi: 'Không đắt, rất rẻ.', en: 'Not expensive, very cheap.',
            wordIds: ['bu', 'gui', 'pian-yi'], durMs: 3200,
          },
        ],
      },
      {
        icon: 'thanks',
        lines: [
          {
            zh: '我买三个苹果。', pinyin: 'Wǒ mǎi sān gè píngguǒ.',
            vi: 'Tôi mua ba quả táo.', en: 'I buy three apples.',
            wordIds: ['wo', 'mai-buy', 'san', 'ping-guo'], durMs: 3400,
          },
          {
            zh: '谢谢，再见！', pinyin: 'Xièxie, zàijiàn!',
            vi: 'Cảm ơn, tạm biệt!', en: 'Thank you, goodbye!',
            wordIds: ['xie-xie', 'zai-jian'], durMs: 3000,
          },
        ],
      },
    ],
  },
];

export function filmById(id) {
  return FILMS.find((f) => f.id === id) || null;
}

export function filmTitle(film, lang) {
  if (lang === 'en') return film.titleEn;
  return film.titleVi;
}

export function filmLineText(line, lang) {
  if (lang === 'en') return line.en;
  return line.vi;
}

// Danh sách phẳng các dòng phụ đề kèm chỉ số cảnh.
export function filmLines(film) {
  const out = [];
  (film.scenes || []).forEach((scene, si) => {
    (scene.lines || []).forEach((line, li) => {
      out.push({ sceneIndex: si, lineIndex: li, icon: scene.icon, line });
    });
  });
  return out;
}

// Tổng thời lượng phim (ms).
export function filmDurationMs(film) {
  return filmLines(film).reduce((a, x) => a + (x.line.durMs || 3000), 0);
}

// Dòng phụ đề tại thời điểm elapsedMs: {sceneIndex, lineIndex, flatIndex} hoặc null khi hết phim.
export function filmLineAt(film, elapsedMs) {
  const flat = filmLines(film);
  let acc = 0;
  for (let i = 0; i < flat.length; i++) {
    const dur = flat[i].line.durMs || 3000;
    if (elapsedMs < acc + dur) {
      return { sceneIndex: flat[i].sceneIndex, lineIndex: flat[i].lineIndex, flatIndex: i };
    }
    acc += dur;
  }
  return null;
}

// Tách một dòng chữ Hán thành các mảnh để chạm tra nghĩa: khớp dài nhất với từ vựng.
// Trả [{text, wordId|null}] — mảnh không khớp từ nào có wordId null (vẫn hiện chữ).
export function tokenizeLine(zh, words) {
  const text = String(zh || '');
  const byHanzi = {};
  (words || []).forEach((w) => { byHanzi[w.hanzi] = w.id; });
  const maxLen = Math.max(1, ...(words || []).map((w) => w.hanzi.length));
  const out = [];
  let i = 0;
  while (i < text.length) {
    let matched = null;
    for (let len = Math.min(maxLen, text.length - i); len >= 1; len--) {
      const piece = text.slice(i, i + len);
      if (byHanzi[piece]) { matched = { text: piece, wordId: byHanzi[piece] }; break; }
    }
    if (matched) {
      out.push(matched);
      i += matched.text.length;
    } else {
      out.push({ text: text[i], wordId: null });
      i += 1;
    }
  }
  return out;
}

// Mọi id từ xuất hiện trong phim (không trùng, giữ thứ tự).
export function filmWordIds(film) {
  const seen = new Set();
  const out = [];
  filmLines(film).forEach((x) => {
    (x.line.wordIds || []).forEach((id) => {
      if (!seen.has(id)) { seen.add(id); out.push(id); }
    });
  });
  return out;
}
