// Chế độ học nhóm gia đình: nhiều hồ sơ trên một máy + bảng điểm chung — logic thuần JS.
// Mỗi hồ sơ trên máy (tài khoản đã đăng ký + khách) có một dòng tóm tắt:
//   {id (null = khách), name, learnedCount, weekScore, streak, totalAnswers, totalCorrect}
// Module xếp hạng các hồ sơ và tổng hợp số liệu chung của cả nhà.

export function familyLeaderboard(profiles) {
  const rows = (profiles || []).map((p) => ({
    id: p.id === undefined ? null : p.id,
    name: p.name || '',
    learnedCount: p.learnedCount || 0,
    weekScore: p.weekScore || 0,
    streak: p.streak || 0,
    totalAnswers: p.totalAnswers || 0,
    totalCorrect: p.totalCorrect || 0,
    accuracy: (p.totalAnswers || 0) > 0 ? Math.round(((p.totalCorrect || 0) / p.totalAnswers) * 100) : 0,
  }));
  rows.sort((a, b) => (b.weekScore - a.weekScore) || (b.learnedCount - a.learnedCount) || (b.streak - a.streak));
  return rows.map((r, i) => Object.assign({}, r, { rank: i + 1 }));
}

// Tổng hợp chung của gia đình: tổng số hồ sơ, tổng từ đã học, tổng điểm tuần,
// hồ sơ dẫn đầu (nếu có).
export function familySummary(profiles) {
  const list = profiles || [];
  const board = familyLeaderboard(list);
  return {
    profileCount: list.length,
    totalLearned: list.reduce((s, p) => s + (p.learnedCount || 0), 0),
    totalWeekScore: list.reduce((s, p) => s + (p.weekScore || 0), 0),
    leader: board.length > 0 ? board[0] : null,
  };
}

// ---------- Phòng học nhóm trên máy (mới v1.24) ----------
// Phòng học mô phỏng trên cùng thiết bị: tạo phòng bằng mã, các hồ sơ trên máy
// tham gia, cùng làm một bộ câu hỏi (cùng mã = cùng đề), bảng xếp hạng trong phòng.
// Học nhóm trực tuyến thật cần máy chủ — ghi rõ giới hạn trong giao diện.

export function makeGroupRoom(code, hostName) {
  return {
    code: String(code || '').trim().toUpperCase(),
    host: hostName || '',
    members: hostName ? [{ name: hostName, score: 0, done: false }] : [],
    started: false,
  };
}

export function joinGroupRoom(room, name) {
  const r = room || makeGroupRoom('', '');
  const n = String(name || '').trim();
  if (!n) return r;
  if ((r.members || []).some((m) => m.name === n)) return r;
  return { ...r, members: [...(r.members || []), { name: n, score: 0, done: false }] };
}

export function recordGroupScore(room, name, score) {
  const r = room || makeGroupRoom('', '');
  return {
    ...r,
    members: (r.members || []).map((m) => (m.name === name ? { ...m, score: score || 0, done: true } : m)),
  };
}

export function groupRoomLeaderboard(room) {
  const members = ((room && room.members) || []).slice();
  members.sort((a, b) => (b.score || 0) - (a.score || 0));
  return members.map((m, i) => ({ ...m, rank: i + 1 }));
}
