// Điểm kinh nghiệm (XP) + cấp độ linh vật đồng hành + nhiệm vụ ngày (v1.32).
// Logic thuần JS, kiểm thử offline được. XP tính suy ra từ nhật ký hoạt động
// (activity) nên người học cũ được cộng XP cho phần đã học trước đây, không cần
// lưu thêm khóa mới. Nội dung tự soạn nguyên bản.

export const XP_PER = {
  word: 10,      // mỗi từ mới đánh dấu đã học
  correct: 2,    // mỗi câu trả lời đúng
  wrong: 1,      // mỗi câu trả lời sai (ghi nhận cố gắng)
  session: 15,   // mỗi lượt học hoàn thành
  goalDay: 25,   // ngày đạt mục tiêu từ mới
  quest: 20,     // mỗi nhiệm vụ ngày hoàn thành
};

function dayOf(activity, dateStr) {
  const days = (activity && activity.days) || {};
  return Object.assign({ words: 0, answers: 0, correct: 0, sessions: 0 }, days[dateStr] || {});
}

// ---------- Nhiệm vụ ngày ----------
// Mỗi ngày 3 nhiệm vụ chọn xác định theo ngày (cùng ngày → cùng nhiệm vụ trên mọi máy).
const QUEST_POOL = ['words', 'answers', 'correct', 'sessions'];

function seedFromDate(dateStr) {
  let h = 0;
  const s = String(dateStr || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003;
  return h;
}

function questTarget(type, goal) {
  const g = goal || 10;
  if (type === 'words') return g;
  if (type === 'answers') return 20;
  if (type === 'correct') return 15;
  if (type === 'sessions') return 2;
  return 1;
}

export function questsForDay(dateStr, goal) {
  const seed = seedFromDate(dateStr);
  const order = QUEST_POOL.slice();
  // Xáo trộn xác định theo hạt giống ngày.
  for (let i = order.length - 1; i > 0; i--) {
    const j = (seed + i * 7) % (i + 1);
    const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
  }
  return order.slice(0, 3).map((type) => ({
    id: dateStr + ':' + type,
    type,
    target: questTarget(type, goal),
    xp: XP_PER.quest,
  }));
}

export function questProgress(stats, quest) {
  const s = stats || { words: 0, answers: 0, correct: 0, sessions: 0 };
  let raw = 0;
  if (quest.type === 'words') raw = s.words || 0;
  else if (quest.type === 'answers') raw = s.answers || 0;
  else if (quest.type === 'correct') raw = s.correct || 0;
  else if (quest.type === 'sessions') raw = s.sessions || 0;
  const progress = Math.min(raw, quest.target);
  return { progress, target: quest.target, done: raw >= quest.target, ratio: quest.target > 0 ? progress / quest.target : 0 };
}

export function questsStatus(activity, dateStr) {
  const goal = (activity && activity.goal) || 10;
  const stats = dayOf(activity, dateStr);
  return questsForDay(dateStr, goal).map((q) => Object.assign({}, q, questProgress(stats, q)));
}

export function questsDoneCount(activity, dateStr) {
  return questsStatus(activity, dateStr).filter((q) => q.done).length;
}

// ---------- XP ----------

export function xpForDay(stats, goal, questsDone) {
  const s = stats || { words: 0, answers: 0, correct: 0, sessions: 0 };
  const wrong = Math.max(0, (s.answers || 0) - (s.correct || 0));
  let xp = (s.words || 0) * XP_PER.word
    + (s.correct || 0) * XP_PER.correct
    + wrong * XP_PER.wrong
    + (s.sessions || 0) * XP_PER.session;
  if ((s.words || 0) >= (goal || 10)) xp += XP_PER.goalDay;
  xp += (questsDone || 0) * XP_PER.quest;
  return xp;
}

export function xpFromActivity(activity) {
  const days = (activity && activity.days) || {};
  const goal = (activity && activity.goal) || 10;
  let total = 0;
  Object.keys(days).forEach((dateStr) => {
    total += xpForDay(days[dateStr], goal, questsDoneCount(activity, dateStr));
  });
  return total;
}

// ---------- Cấp độ linh vật ----------
// XP tích lũy để đạt cấp L: 50 * L * (L - 1)  (cấp 2: 100, cấp 3: 300, cấp 5: 1000...)

export function xpForLevel(level) {
  const L = Math.max(1, level || 1);
  return 50 * L * (L - 1);
}

export function levelFromXp(xp) {
  let level = 1;
  while (xpForLevel(level + 1) <= (xp || 0)) level += 1;
  return level;
}

export function xpProgress(xp) {
  const total = xp || 0;
  const level = levelFromXp(total);
  const cur = total - xpForLevel(level);
  const need = xpForLevel(level + 1) - xpForLevel(level);
  return { level, total, cur, need, ratio: need > 0 ? cur / need : 0, nextAt: xpForLevel(level + 1) };
}

// Giai đoạn lớn của linh vật theo cấp: 0 con non → 4 trưởng thành.
export function companionStage(level) {
  if (level >= 12) return 4;
  if (level >= 8) return 3;
  if (level >= 5) return 2;
  if (level >= 3) return 1;
  return 0;
}

// Tâm trạng linh vật theo chuỗi ngày học + hôm nay đã học chưa.
export function companionMood(streak, studiedToday) {
  if (studiedToday && streak >= 3) return 'excited';
  if (studiedToday) return 'happy';
  if (streak >= 1) return 'waiting';
  return 'sleepy';
}
