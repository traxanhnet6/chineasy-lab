// Lộ trình từ số 0 đến chuyên sâu (mới v1.24, theo lệnh Bui 18:53 ngày 2026-11-30:
// "Nghiên cứu chức năng giúp học từ đầu đến chuyên sâu dễ đọc dễ nhớ").
// Nguyên tắc đã áp dụng (ghi trong báo cáo):
// - Dễ đọc: chữ to, ít rối, mỗi bước nhỏ rõ ràng, thứ tự cố định từ nền tảng lên cao.
// - Dễ nhớ: hình tượng hình gợi cấu tạo chữ, gợi nhớ bằng câu chuyện ngắn,
//   lặp lại ngắt quãng (SRS) ôn đúng lúc sắp quên, học theo cụm chủ đề đời sống.
// - Từ đầu đến chuyên sâu: Pinyin → chữ cơ bản → câu → đọc → HSK 1–6.
// Logic thuần JS: mỗi chặng có điều kiện mở + cách tính tiến độ từ dữ liệu học.

export const START_STAGES = [
  {
    id: 'pinyin',
    titleVi: 'Chặng 0 · Làm quen Pinyin', titleEn: 'Stage 0 · Get to know Pinyin',
    descVi: 'Nghe và đọc âm đầu, vần, 4 thanh điệu. Chưa cần nhớ chữ Hán ở chặng này.',
    descEn: 'Listen to initials, finals and the 4 tones. No characters yet.',
    view: 'pinyin',
  },
  {
    id: 'chu-co-ban',
    titleVi: 'Chặng 1 · Chữ cơ bản qua hình tượng', titleEn: 'Stage 1 · Basic characters with pictures',
    descVi: 'Học 150 từ HSK 1 bằng hình tượng hình: nhìn hình đoán chữ, nghe gợi nhớ, ôn lặp lại ngắt quãng.',
    descEn: 'Learn 150 HSK 1 words with pictographic art, memory hooks and spaced repetition.',
    view: 'hsk', hsk: 1,
  },
  {
    id: 'cau-ngan',
    titleVi: 'Chặng 2 · Câu ngắn hằng ngày', titleEn: 'Stage 2 · Everyday short sentences',
    descVi: 'Ghép từ thành câu: chào hỏi, giới thiệu, mua đồ, hỏi đường. Luyện nghe – nói – gõ Pinyin.',
    descEn: 'Build sentences: greetings, introductions, shopping, directions. Listen, speak, type Pinyin.',
    view: 'grammar',
  },
  {
    id: 'doc-truyen',
    titleVi: 'Chặng 3 · Đọc truyện ngắn', titleEn: 'Stage 3 · Read short stories',
    descVi: 'Đọc truyện và tin ngắn theo cấp, chạm vào từ để tra nghĩa ngay trong bài.',
    descEn: 'Read graded stories and short news, tap any word to look it up in place.',
    view: 'stories',
  },
  {
    id: 'hsk-2-3',
    titleVi: 'Chặng 4 · HSK 2–3 · Giao tiếp vững', titleEn: 'Stage 4 · HSK 2–3 · Solid communication',
    descVi: '450 từ tiếp theo, ngữ pháp cấp 2–3, thi thử có giờ, kiểm tra cuối tuần có báo cáo.',
    descEn: '450 more words, level 2–3 grammar, timed mock tests, weekly check reports.',
    view: 'hsk', hsk: 3,
  },
  {
    id: 'hsk-4',
    titleVi: 'Chặng 5 · HSK 4 · Đọc hiểu khá', titleEn: 'Stage 5 · HSK 4 · Fair reading',
    descVi: '600 từ HSK 4, truyện dài theo cấp, bộ thủ nâng cao, viết đoạn văn ngắn.',
    descEn: '600 HSK 4 words, longer graded stories, advanced radicals, short essays.',
    view: 'hsk', hsk: 4,
  },
  {
    id: 'chuyen-sau',
    titleVi: 'Chặng 6 · Chuyên sâu HSK 5–6', titleEn: 'Stage 6 · Advanced HSK 5–6',
    descVi: 'Từ vựng chuyên sâu theo ngành nghề, đọc báo, viết luận. (Danh sách đầy đủ HSK 5–6 đang được soạn thêm.)',
    descEn: 'Advanced vocabulary by profession, news reading, essays. (Full HSK 5–6 lists are being added.)',
    view: 'news',
  },
];

// Tiến độ lộ trình từ số 0: dựa trên số từ đã học theo cấp HSK + chặng Pinyin.
// learnedCountByHsk: {1: n, 2: n, ...}; hskTotals: {1: total, ...}
export function startPathProgress(learnedCountByHsk, hskTotals) {
  const pct = (lv) => {
    const total = (hskTotals || {})[lv] || 0;
    if (!total) return 0;
    return Math.min(100, Math.round((((learnedCountByHsk || {})[lv] || 0) / total) * 100));
  };
  const h1 = pct(1);
  const h23 = Math.round((pct(2) + pct(3)) / 2);
  const h4 = pct(4);
  const h56 = Math.round((pct(5) + pct(6)) / 2);
  return START_STAGES.map((stage, i) => {
    let p = 0;
    if (stage.id === 'pinyin') p = h1 > 0 ? 100 : 0;
    else if (stage.id === 'chu-co-ban') p = h1;
    else if (stage.id === 'cau-ngan') p = h1;
    else if (stage.id === 'doc-truyen') p = Math.max(h1, pct(2));
    else if (stage.id === 'hsk-2-3') p = h23;
    else if (stage.id === 'hsk-4') p = h4;
    else if (stage.id === 'chuyen-sau') p = h56;
    const prevPct = i === 0 ? 100 : null;
    return { ...stage, pct: p, unlocked: i === 0 || prevPct === 100 || p > 0 || stage.id === 'chu-co-ban' };
  });
}

// Chặng nên học tiếp theo (chặng đầu tiên chưa đạt 100%).
export function nextStartStage(progress) {
  const list = progress || [];
  const found = list.find((s) => s.pct < 100);
  return found || list[list.length - 1] || null;
}

// Mẹo dễ đọc dễ nhớ hiển thị kèm lộ trình.
export const START_TIPS = [
  { vi: 'Mỗi ngày học ít thôi: 10 từ mới + ôn các từ đến hạn. Ôn đúng lúc sắp quên là cốt lõi của lặp lại ngắt quãng.', en: 'Learn a little daily: 10 new words + due reviews. Reviewing just before forgetting is the core of spaced repetition.' },
  { vi: 'Nhìn hình trước, đoán nghĩa, rồi mới xem đáp án — tự đoán giúp nhớ lâu hơn đọc sẵn.', en: 'Look at the picture, guess the meaning, then check — guessing helps memory more than reading answers.' },
  { vi: 'Chữ to, học từng bước nhỏ: nghe → nhìn → nói → viết. Đừng học dồn một lúc.', en: 'Big characters, small steps: listen → look → speak → write. Do not cram.' },
  { vi: 'Học theo chủ đề đời sống (đi chợ, nhà hàng, du lịch) để dùng được ngay.', en: 'Learn by life themes (market, restaurant, travel) so you can use words at once.' },
];
