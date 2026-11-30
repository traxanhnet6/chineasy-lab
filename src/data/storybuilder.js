// Tạo truyện của tôi (kiểu Story Builder — nội dung tự soạn nguyên bản):
// ghép các từ đã học thành truyện ngắn của riêng người học, nghe đọc, lưu theo tài khoản.
// Logic thuần JS, kiểm thử offline được bằng node.

export const STORY_MIN_WORDS = 3; // số chữ tối thiểu để lưu một truyện
export const STORY_MAX_WORDS = 30; // số chữ tối đa trong một truyện
export const STORY_MAX_SAVED = 50; // số truyện lưu tối đa mỗi tài khoản

// Truyện mẫu tự soạn để bắt đầu (chỉ dùng từ có trong từ vựng của app).
export const STORY_STARTERS = [
  {
    id: 'st-di-hoc',
    titleVi: 'Đi học',
    titleEn: 'Going to school',
    wordIds: ['jin-tian', 'wo', 'qu', 'xue-xiao', 'xue-xi', 'han-yu'],
  },
  {
    id: 'st-ban-toi',
    titleVi: 'Bạn của tôi',
    titleEn: 'My friend',
    wordIds: ['wo', 'peng-you', 'xue-sheng', 'xi-huan', 'kan', 'shu'],
  },
  {
    id: 'st-chao-mung',
    titleVi: 'Chào mừng đến Trung Quốc',
    titleEn: 'Welcome to China',
    wordIds: ['huan-ying', 'ni', 'lai', 'zhong-guo', 'xue-xi', 'han-yu'],
  },
  {
    id: 'st-hen-gap-lai',
    titleVi: 'Hẹn gặp lại ngày mai',
    titleEn: 'See you tomorrow',
    wordIds: ['jin-tian', 'xie-xie', 'lao-shi', 'ming-tian', 'zai-jian'],
  },
];

export function starterTitle(starter, lang) {
  if (!starter) return '';
  return lang === 'en' ? starter.titleEn : starter.titleVi;
}

// Truyện trống (chưa lưu): id null, chưa có tên, chưa có chữ.
export function emptyStory() {
  return { id: null, title: '', wordIds: [], createdAt: null, updatedAt: null };
}

// Thêm một từ vào cuối truyện (trả truyện mới, không sửa bản cũ).
export function addWord(story, wordId) {
  const cur = story || emptyStory();
  const wordIds = (cur.wordIds || []).concat([wordId]);
  return Object.assign({}, cur, { wordIds: wordIds.slice(0, STORY_MAX_WORDS) });
}

// Bỏ từ ở vị trí index khỏi truyện.
export function removeWordAt(story, index) {
  const cur = story || emptyStory();
  const wordIds = (cur.wordIds || []).slice();
  if (index < 0 || index >= wordIds.length) return cur;
  wordIds.splice(index, 1);
  return Object.assign({}, cur, { wordIds });
}

// Dịch từ ở vị trí index sang trái (dir = -1) hoặc phải (dir = 1).
export function moveWord(story, index, dir) {
  const cur = story || emptyStory();
  const wordIds = (cur.wordIds || []).slice();
  const j = index + (dir < 0 ? -1 : 1);
  if (index < 0 || index >= wordIds.length || j < 0 || j >= wordIds.length) return cur;
  const tmp = wordIds[index];
  wordIds[index] = wordIds[j];
  wordIds[j] = tmp;
  return Object.assign({}, cur, { wordIds });
}

// Xóa hết chữ trong truyện (giữ id/tên nếu đang sửa truyện đã lưu).
export function clearStory(story) {
  const cur = story || emptyStory();
  return Object.assign({}, cur, { wordIds: [] });
}

// Văn bản truyện: chữ Hán nối liền, Pinyin cách nhau, nghĩa từng chữ nối bằng " · ".
// vocabById: {wordId: word}. Từ không còn trong từ vựng bị bỏ qua.
export function storyText(story, vocabById) {
  const map = vocabById || {};
  const words = ((story && story.wordIds) || []).map((id) => map[id]).filter(Boolean);
  return {
    zh: words.map((w) => w.hanzi).join(''),
    pinyin: words.map((w) => w.pinyin).join(' '),
    gloss: words.map((w) => w.meaning).join(' · '),
    words,
  };
}

// Kiểm tra truyện có lưu được không: cần ít nhất STORY_MIN_WORDS chữ.
export function validateStory(story) {
  const count = ((story && story.wordIds) || []).length;
  if (count < STORY_MIN_WORDS) return { ok: false, reason: 'too-short', count };
  if (count > STORY_MAX_WORDS) return { ok: false, reason: 'too-long', count };
  return { ok: true, count };
}

// Lưu truyện vào danh sách (trả danh sách MỚI, truyện mới nhất lên đầu).
// Truyện chưa có id được cấp id mới qua idGen (mặc định theo thời gian + số ngẫu nhiên);
// truyện đã có id thì cập nhật tại chỗ. Danh sách bị cắt còn STORY_MAX_SAVED truyện.
export function saveStory(list, story, nowIso, idGen) {
  const now = nowIso || new Date().toISOString();
  const gen = idGen || (() => 'story-' + Date.now() + '-' + Math.floor(Math.random() * 1000000));
  const cur = (list || []).slice();
  if (story && story.id) {
    const updated = Object.assign({}, story, { updatedAt: now });
    const i = cur.findIndex((s) => s.id === story.id);
    if (i >= 0) cur[i] = updated;
    else cur.unshift(updated);
    return cur.slice(0, STORY_MAX_SAVED);
  }
  const created = Object.assign({}, story || emptyStory(), {
    id: gen(),
    createdAt: now,
    updatedAt: now,
  });
  cur.unshift(created);
  return cur.slice(0, STORY_MAX_SAVED);
}

// Xóa một truyện khỏi danh sách theo id.
export function deleteStory(list, id) {
  return (list || []).filter((s) => s && s.id !== id);
}

// Chuẩn hóa danh sách truyện đọc từ bộ nhớ: bỏ mục hỏng, ép đúng kiểu dữ liệu.
export function normalizeStories(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((s) => s && typeof s === 'object' && typeof s.id === 'string' && s.id)
    .map((s) => ({
      id: s.id,
      title: typeof s.title === 'string' ? s.title : '',
      wordIds: Array.isArray(s.wordIds)
        ? s.wordIds.filter((id) => typeof id === 'string').slice(0, STORY_MAX_WORDS)
        : [],
      createdAt: typeof s.createdAt === 'string' ? s.createdAt : null,
      updatedAt: typeof s.updatedAt === 'string' ? s.updatedAt : null,
    }))
    .slice(0, STORY_MAX_SAVED);
}

function shuffle(arr, rand) {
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

// Gợi ý từ để ghép truyện: ưu tiên từ đã học (trộn ngẫu nhiên), thiếu thì bù từ chưa học.
export function suggestWords(vocab, learned, count, rand) {
  const all = vocab || [];
  const known = all.filter((w) => learned && learned[w.id]);
  const fresh = all.filter((w) => !(learned && learned[w.id]));
  const pool = shuffle(known, rand).concat(shuffle(fresh, rand));
  return pool.slice(0, Math.min(count || 24, pool.length));
}
