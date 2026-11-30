// Kiểm tra định kỳ cuối tuần tổng hợp 4 kỹ năng — logic thuần JS.
// Một bài kiểm tra gồm 4 phần: nghe (listening), đọc (quiz), viết (typing + dictation),
// nói (speaking). Màn hình chạy từng phần theo thứ tự; module này tạo đề, chấm từng phần
// và quyết định khi nào tới kỳ kiểm tra (mặc định mỗi 7 ngày một lần).

import { makeListenSession } from './listening';
import { makeQuiz } from './quiz';
import { makeFillQuestion } from './typing';
import { makeDictationQuestion } from './dictation';
import { makeSpeakSession } from './speaking';

export const WEEKLY_LISTEN_Q = 5;
export const WEEKLY_READ_Q = 10;
export const WEEKLY_WRITE_Q = 5;
export const WEEKLY_SPEAK_Q = 3;
export const WEEKLY_TEST_INTERVAL_DAYS = 7;

// Tạo một đề kiểm tra tuần đầy đủ từ từ vựng hiện có.
export function makeWeeklyTest(words, weakIds, learned, rand) {
  const r = rand || Math.random;
  const listening = makeListenSession(words, WEEKLY_LISTEN_Q, r);
  const reading = makeQuiz(words, WEEKLY_READ_Q, r);
  const pool = (words || []).slice();
  const writing = [];
  const usedIds = new Set();
  let guard = 0;
  while (writing.length < WEEKLY_WRITE_Q && guard < pool.length * 3) {
    guard += 1;
    const w = pool[Math.floor(r() * pool.length)];
    if (!w || usedIds.has(w.id)) continue;
    usedIds.add(w.id);
    if (writing.length % 2 === 0) {
      const q = makeFillQuestion(w, words, r);
      if (q) writing.push(Object.assign({ kind: 'fill' }, q));
    } else {
      const q = makeDictationQuestion(w);
      if (q) writing.push(Object.assign({ kind: 'dict' }, q));
    }
  }
  const speaking = makeSpeakSession(words, weakIds || [], learned || {}, WEEKLY_SPEAK_Q, r);
  return { listening, reading, writing, speaking };
}

// Tỉ lệ phần trăm của một phần kiểm tra (correct/total).
export function skillPct(correct, total) {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

// Tổng hợp kết quả 4 kỹ năng → điểm từng kỹ năng + điểm chung + xếp loại.
// parts: {listening: {correct,total}, reading: {...}, writing: {...}, speaking: {scoreSum, total}}
// Phần nói chấm theo điểm trung bình 0–100 của từng câu.
export function scoreWeeklyTest(parts) {
  const p = parts || {};
  const listen = skillPct((p.listening || {}).correct || 0, (p.listening || {}).total || 0);
  const read = skillPct((p.reading || {}).correct || 0, (p.reading || {}).total || 0);
  const write = skillPct((p.writing || {}).correct || 0, (p.writing || {}).total || 0);
  const speakTotal = (p.speaking || {}).total || 0;
  const speak = speakTotal > 0 ? Math.round(((p.speaking || {}).scoreSum || 0) / speakTotal) : 0;
  const skills = { listening: listen, reading: read, writing: write, speaking: speak };
  const present = [];
  if (((p.listening || {}).total || 0) > 0) present.push(listen);
  if (((p.reading || {}).total || 0) > 0) present.push(read);
  if (((p.writing || {}).total || 0) > 0) present.push(write);
  if (speakTotal > 0) present.push(speak);
  const overall = present.length > 0 ? Math.round(present.reduce((s, v) => s + v, 0) / present.length) : 0;
  return { skills, overall, grade: weeklyGrade(overall) };
}

// Xếp loại bài kiểm tra tuần (dùng chung khóa i18n với thi thử: gradeExcellent...).
export function weeklyGrade(overall) {
  if (overall >= 90) return 'excellent';
  if (overall >= 75) return 'good';
  if (overall >= 50) return 'fair';
  return 'keepGoing';
}

// Số ngày giữa hai ngày 'YYYY-MM-DD' (b - a).
export function daysBetween(a, b) {
  if (!a || !b) return Infinity;
  const pa = a.split('-').map(Number);
  const pb = b.split('-').map(Number);
  if (pa.length !== 3 || pb.length !== 3) return Infinity;
  const da = Date.UTC(pa[0], pa[1] - 1, pa[2]);
  const db = Date.UTC(pb[0], pb[1] - 1, pb[2]);
  return Math.round((db - da) / 86400000);
}

// Đã tới kỳ kiểm tra tuần chưa? Chưa làm lần nào hoặc đã qua đủ số ngày thì tới kỳ.
export function weeklyTestDue(lastDate, today, intervalDays) {
  if (!lastDate) return true;
  return daysBetween(lastDate, today) >= (intervalDays || WEEKLY_TEST_INTERVAL_DAYS);
}

// Ghi một kết quả kiểm tra tuần vào lịch sử: giữ kết quả gần nhất + điểm cao nhất + số lần làm.
export function recordWeeklyTest(state, result, dateStr) {
  const s = state || {};
  const overall = result && typeof result.overall === 'number' ? result.overall : 0;
  return {
    lastDate: dateStr || s.lastDate || null,
    lastResult: result || null,
    best: Math.max(s.best || 0, overall),
    plays: (s.plays || 0) + 1,
  };
}

// ---------- Báo cáo kiểm tra cuối tuần (mới v1.24) ----------
// Từ kết quả các lần kiểm tra cuối tuần (recordWeeklyTest), tổng hợp báo cáo:
// điểm từng kỹ năng, xu hướng so với lần trước, kỹ năng yếu nhất cần luyện thêm.

export function weeklyTestReport(history) {
  const list = (history || []).filter(Boolean);
  if (!list.length) return { count: 0, latest: null, trend: 0, weakest: null, average: 0 };
  const latest = list[list.length - 1];
  const prev = list.length > 1 ? list[list.length - 2] : null;
  const trend = prev ? (latest.overall || 0) - (prev.overall || 0) : 0;
  const average = Math.round(list.reduce((s, x) => s + (x.overall || 0), 0) / list.length);
  const skills = latest.skills || {};
  let weakest = null;
  let weakestPct = Infinity;
  for (const [k, v] of Object.entries(skills)) {
    const pct = typeof v === 'number' ? v : (v && v.pct) || 0;
    if (pct < weakestPct) { weakestPct = pct; weakest = k; }
  }
  return { count: list.length, latest, trend, weakest, weakestPct: weakest ? weakestPct : 0, average };
}
