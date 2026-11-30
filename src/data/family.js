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
