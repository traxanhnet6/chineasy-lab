// Sinh src/data/videos.js từ tools-video/timelines/*.json (kết quả của render.py).
// Chạy: node tools-video/gen-videos.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'tools-video', 'timelines');
const order = ['pinyin-1-thanh-mau', 'pinyin-2-van-mau', 'pinyin-3-thanh-dieu', 'hsk-1', 'hsk-2', 'hsk-3', 'hsk-4', 'hsk-5', 'truyen-di-hoc', 'truyen-di-cho'];

const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
const byId = {};
files.forEach((f) => {
  const m = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  byId[m.id] = m;
});
const videos = order.filter((id) => byId[id]).map((id) => byId[id]);

const header = `// Video bài học dựng bằng mã (hình + chữ + giọng đọc tổng hợp, nhân vật sprite diễn).
// Tệp MP4 ở assets/videos/<id>.mp4 (720p), ảnh bìa <id>.jpg; mốc phụ đề dưới đây
// sinh tự động từ tools-video/timelines/*.json bằng tools-video/gen-videos.mjs.
// Nội dung tự soạn nguyên bản. Logic thuần JS, kiểm thử offline được.

export const VIDEO_CATEGORIES = ['pinyin', 'hsk', 'story'];

export const VIDEOS = ${JSON.stringify(videos, null, 1)};

export function videoById(id) {
  return VIDEOS.find((v) => v.id === id) || null;
}

export function videosByCategory(cat) {
  return VIDEOS.filter((v) => v.category === cat);
}

export function videoTitle(video, lang) {
  if (!video) return '';
  return lang === 'en' ? video.titleEn : video.titleVi;
}

// Mốc phụ đề tại thời điểm posMs (ms): đoạn chứa posMs, hoặc null khi ngoài khoảng.
export function segmentAt(video, posMs) {
  if (!video || !Array.isArray(video.segments)) return null;
  const p = Math.max(0, posMs || 0);
  return video.segments.find((s) => p >= s.startMs && p < s.endMs) || null;
}

// Định dạng thời lượng: 75400 -> "1:15"; 3723000 -> "1:02:03".
export function formatDuration(ms) {
  const total = Math.max(0, Math.round((ms || 0) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const ss = String(s).padStart(2, '0');
  if (h > 0) return h + ':' + String(m).padStart(2, '0') + ':' + ss;
  return m + ':' + ss;
}

// ---------- Tiến độ xem (lưu theo tài khoản ở storage.js) ----------

export const WATCHED_PCT = 90; // xem >= 90% coi như đã xem xong

export function emptyVideoProgress() {
  return {};
}

// Ghi vị trí xem của một video: trả map MỚI, không sửa map cũ.
// posMs/durMs được kẹp trong [0, durMs]; watched giữ nguyên một khi đã đạt.
export function recordVideoProgress(map, videoId, posMs, durMs) {
  const next = Object.assign({}, map || {});
  const dur = Math.max(0, Math.round(durMs || 0));
  const pos = Math.max(0, Math.min(dur || Number.MAX_SAFE_INTEGER, Math.round(posMs || 0)));
  const prev = next[videoId] || {};
  const pct = dur > 0 ? Math.min(100, Math.round((pos / dur) * 100)) : 0;
  next[videoId] = {
    posMs: pos,
    durMs: dur || prev.durMs || 0,
    watched: !!(prev.watched || pct >= WATCHED_PCT),
  };
  return next;
}

export function videoProgressOf(map, videoId) {
  const rec = (map || {})[videoId] || null;
  if (!rec) return { posMs: 0, durMs: 0, pct: 0, watched: false };
  const pct = rec.durMs > 0 ? Math.min(100, Math.round((rec.posMs / rec.durMs) * 100)) : 0;
  return { posMs: rec.posMs || 0, durMs: rec.durMs || 0, pct, watched: !!rec.watched };
}

// Vị trí xem tiếp: chỉ tiếp tục khi đang xem dở (0 < pct < WATCHED_PCT), còn lại phát từ đầu.
export function resumePositionMs(map, videoId) {
  const rec = videoProgressOf(map, videoId);
  if (rec.watched || rec.pct <= 0 || rec.pct >= WATCHED_PCT) return 0;
  return rec.posMs;
}
`;

writeFileSync(join(root, 'src/data/videos.js'), header);
console.log('videos.js:', videos.length, 'video');
videos.forEach((v) => console.log(' -', v.id, Math.round(v.durationMs / 1000) + 's', v.segments.length, 'moc'));
