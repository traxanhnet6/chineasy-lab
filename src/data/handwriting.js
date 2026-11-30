// Nhận diện chữ viết tay — chấm đơn giản trên máy (logic thuần JS, kiểm thử offline được).
// Người học vẽ từng nét lên khung 100×100; app so sánh nét vẽ với nét mẫu (đường SVG trong strokes.js)
// bằng khoảng cách điểm trung bình sau khi lấy mẫu lại. Đây là chấm tham khảo trên máy,
// không phải nhận diện chữ viết tay bằng AI.

import { STROKE_CHARS } from './strokes';

// Phân tích đường SVG đơn giản (M, L, Q) thành danh sách điểm [{x, y}].
export function parsePathPoints(d) {
  const tokens = String(d || '').match(/[MLQ]|-?\d+(?:\.\d+)?/g) || [];
  const pts = [];
  let i = 0;
  let cmd = null;
  let cur = null;
  const num = () => parseFloat(tokens[i++]);
  while (i < tokens.length) {
    const tok = tokens[i];
    if (/^[MLQ]$/.test(tok)) {
      cmd = tok;
      i += 1;
      continue;
    }
    if (cmd === 'M' || cmd === 'L') {
      cur = { x: num(), y: num() };
      pts.push(cur);
      if (cmd === 'M') cmd = 'L';
    } else if (cmd === 'Q') {
      const cx = num();
      const cy = num();
      const ex = num();
      const ey = num();
      if (cur) {
        // Lấy mẫu đường cong bậc hai tại t = 0.25 / 0.5 / 0.75 / 1
        [0.25, 0.5, 0.75, 1].forEach((t) => {
          const mt = 1 - t;
          pts.push({
            x: mt * mt * cur.x + 2 * mt * t * cx + t * t * ex,
            y: mt * mt * cur.y + 2 * mt * t * cy + t * t * ey,
          });
        });
      }
      cur = { x: ex, y: ey };
    } else {
      i += 1;
    }
  }
  return pts;
}

// Lấy mẫu lại một nét thành n điểm cách đều theo chiều dài.
export function resampleStroke(points, n) {
  const pts = (points || []).filter((p) => p && typeof p.x === 'number' && typeof p.y === 'number');
  const count = n || 12;
  if (pts.length === 0) return [];
  if (pts.length === 1) return Array.from({ length: count }, () => ({ x: pts[0].x, y: pts[0].y }));
  const segLen = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const len = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    segLen.push(len);
    total += len;
  }
  if (total === 0) return Array.from({ length: count }, () => ({ x: pts[0].x, y: pts[0].y }));
  const out = [];
  const step = total / (count - 1);
  let seg = 0;
  let acc = 0;
  let target = 0;
  for (let k = 0; k < count; k++) {
    while (seg < segLen.length - 1 && acc + segLen[seg] < target) {
      acc += segLen[seg];
      seg += 1;
    }
    const len = segLen[seg] || 1;
    const t = len > 0 ? (target - acc) / len : 0;
    const a = pts[seg];
    const b = pts[seg + 1] || a;
    out.push({ x: a.x + (b.x - a.x) * Math.min(1, Math.max(0, t)), y: a.y + (b.y - a.y) * Math.min(1, Math.max(0, t)) });
    target += step;
  }
  return out;
}

// Khoảng cách trung bình giữa 2 nét đã lấy mẫu cùng số điểm.
export function strokeDistance(a, b) {
  const n = Math.min(a.length, b.length);
  if (n === 0) return Infinity;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += Math.hypot(a[i].x - b[i].x, a[i].y - b[i].y);
  return sum / n;
}

// Điểm một nét: khoảng cách 0 → 100 điểm, khoảng cách >= 25 (trên khung 100) → 0 điểm.
export function strokeScore(distance) {
  if (!isFinite(distance)) return 0;
  return Math.max(0, Math.round(100 * (1 - distance / 25)));
}

// Chấm toàn bộ chữ viết tay: userStrokes là mảng nét (mỗi nét là mảng điểm {x,y} trong khung 100×100).
// Trả về {score, perStroke, strokeCountOk, expectedStrokes, drawnStrokes, grade}.
export function scoreHandwriting(char, userStrokes) {
  const expected = (char && char.strokes) || [];
  const drawn = userStrokes || [];
  const perStroke = [];
  expected.forEach((d, i) => {
    const template = resampleStroke(parsePathPoints(d), 12);
    const user = drawn[i] ? resampleStroke(drawn[i], 12) : [];
    perStroke.push(user.length ? strokeScore(strokeDistance(template, user)) : 0);
  });
  let score = perStroke.length ? Math.round(perStroke.reduce((a, b) => a + b, 0) / perStroke.length) : 0;
  // Sai số nét bị trừ điểm: mỗi nét thừa/thiếu trừ 10 điểm.
  const diff = Math.abs(drawn.length - expected.length);
  score = Math.max(0, score - diff * 10);
  return {
    score,
    perStroke,
    strokeCountOk: drawn.length === expected.length,
    expectedStrokes: expected.length,
    drawnStrokes: drawn.length,
    grade: handwritingGrade(score),
  };
}

export function handwritingGrade(score) {
  if (score >= 85) return 'great';
  if (score >= 65) return 'good';
  if (score >= 40) return 'ok';
  return 'retry';
}

// Danh sách chữ luyện viết tay (dùng chung dữ liệu nét với luyện viết nét).
export function handwritingChars() {
  return STROKE_CHARS.slice();
}

// ---------- Chấm thứ tự nét viết tay (mới v1.24) ----------
// Ngoài điểm hình nét (scoreHandwriting), chấm thêm THỨ TỰ nét:
// người học vẽ nét theo thứ tự nào, so với thứ tự chuẩn của chữ.

export function strokeOrderScore(char, userStrokes) {
  const expected = (char && char.strokes) || [];
  const drawn = userStrokes || [];
  if (!expected.length) return { score: 0, correctOrder: 0, total: 0 };
  const expectedPts = expected.map((d) => resampleStroke(parsePathPoints(d), 12));
  let correctOrder = 0;
  const total = Math.min(drawn.length, expected.length);
  for (let i = 0; i < total; i += 1) {
    const userPts = resampleStroke(drawn[i], 12);
    const dHere = strokeDistance(userPts, expectedPts[i]);
    // Nét thứ i đúng thứ tự khi nó gần nét mẫu thứ i hơn mọi nét mẫu khác.
    let bestIdx = 0;
    let bestDist = Infinity;
    expectedPts.forEach((ep, j) => {
      const d = strokeDistance(userPts, ep);
      if (d < bestDist) { bestDist = d; bestIdx = j; }
    });
    if (bestIdx === i && dHere < 60) correctOrder += 1;
  }
  const score = expected.length ? Math.round((correctOrder / expected.length) * 100) : 0;
  return { score, correctOrder, total: expected.length };
}
