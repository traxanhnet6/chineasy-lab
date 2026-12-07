import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { HSK30_COVERAGE } from '../data/hsk30';
import {
  HSK_LEVEL_LIST, wordsByHsk, hskProgress, currentHskLevel,
  hskPathProgress, makeHskTest, gradeHskTest, hskTestPassed,
  HSK_TEST_QUESTIONS, HSK_TEST_PASS,
} from '../data/hsk';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Bộ thẻ theo cấp HSK + lộ trình HSK 1 → 5: xem tiến độ từng cấp, mở danh sách từ
// của cấp và học thẻ ngay; mỗi cấp có bài kiểm tra riêng — qua bài kiểm tra (hoặc học
// đủ 80% từ của cấp) thì mở cấp tiếp theo trên lộ trình.
export default function HskScreen({ lang, script, learned, hskTests, onRecordHskTest, onAnswer, onSession, onBack, onStudyDeck }) {
  const [openLevel, setOpenLevel] = useState(null);
  const [testLevel, setTestLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [testDone, setTestDone] = useState(false);
  const progress = hskProgress(VOCAB, learned);
  const current = currentHskLevel(VOCAB, learned);
  const path = hskPathProgress(VOCAB, learned, hskTests || {});

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => { if (testLevel !== null) { setTestLevel(null); setTestDone(false); } else if (onBack) onBack(); }}
      >
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'hskTitle')}</Text>
    </View>
  );

  const startTest = (level) => {
    setTestLevel(level);
    setQuestions(makeHskTest(VOCAB, level, HSK_TEST_QUESTIONS));
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setTestDone(false);
  };

  if (testLevel !== null) {
    if (testDone) {
      const res = gradeHskTest(questions, answers);
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head}
          <Text style={styles.bigTitle}>{t(lang, 'hskTestTitle', { n: testLevel })}</Text>
          <Text style={styles.score}>{res.pct}%</Text>
          <Text style={styles.testLine}>{t(lang, 'blockScore', { correct: res.correct, total: res.total })}</Text>
          <Text style={styles.testLine}>
            {res.passed ? t(lang, 'hskTestPassed') : t(lang, 'hskTestNotPassed', { n: HSK_TEST_PASS })}
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => startTest(testLevel)}>
            <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
          </TouchableOpacity>
        </ScrollView>
      );
    }
    const q = questions[index];
    if (!q) {
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head}
          <Text style={styles.intro}>{t(lang, 'hskPathIntro')}</Text>
        </ScrollView>
      );
    }
    const pick = (id) => {
      if (picked !== null) return;
      setPicked(id);
      if (onAnswer) onAnswer(q.wordId, id === q.answerId);
    };
    const next = () => {
      const all = answers.concat([picked]);
      if (index + 1 >= questions.length) {
        setAnswers(all);
        setTestDone(true);
        const res = gradeHskTest(questions, all);
        if (onRecordHskTest) onRecordHskTest(testLevel, res);
        if (onSession) onSession();
      } else {
        setAnswers(all);
        setIndex(index + 1);
        setPicked(null);
      }
    };
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.bigTitle}>{t(lang, 'hskTestTitle', { n: testLevel })}</Text>
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
        <Text style={styles.ask}>{t(lang, 'quizAskH2M')}</Text>
        <Text style={styles.bigHanzi}>{displayHanzi(q.hanzi, script)}</Text>
        <Text style={styles.bigPinyin}>{q.pinyin}</Text>
        {q.options.map((o) => {
          const ow = VOCAB.find((w) => w.id === o.id);
          const isPicked = picked === o.id;
          const isAnswer = picked !== null && o.id === q.answerId;
          return (
            <TouchableOpacity
              key={o.id}
              style={[styles.option, isAnswer && styles.optionOk, isPicked && !isAnswer && styles.optionBad]}
              onPress={() => pick(o.id)}
            >
              <Text style={styles.optionText}>{ow ? meaningOf(ow, lang) : o.meaning}</Text>
            </TouchableOpacity>
          );
        })}
        {picked !== null ? (
          <TouchableOpacity style={styles.btn} onPress={next}>
            <Text style={styles.btnText}>{index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    );
  }

  const fmtNum = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const rangeStr = (lo, hi) => (lo === hi ? fmtNum(lo) : fmtNum(lo) + '–' + fmtNum(hi));

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <Text style={styles.intro}>{t(lang, 'hskIntro')}</Text>
      <View style={styles.hsk30Box}>
        <Text style={styles.hsk30Title}>{t(lang, 'hsk30Title')}</Text>
        <Text style={styles.hsk30Text}>{t(lang, 'hsk30Intro')}</Text>
        {HSK30_COVERAGE.map((r) => (
          <Text key={r.level} style={styles.hsk30Row}>
            {t(lang, 'hsk30Row', {
              n: r.level,
              req: fmtNum(r.required),
              app: rangeStr(r.appMin, r.appMax),
              gap: rangeStr(r.gapMin, r.gapMax),
            })}
          </Text>
        ))}
        <Text style={styles.hsk30Text}>{t(lang, 'hsk30Exam')}</Text>
        <Text style={styles.hsk30Text}>{t(lang, 'hsk30Syllabus')}</Text>
        <Text style={styles.hsk30Warn}>{t(lang, 'hsk30Unverified')}</Text>
      </View>
      <View style={styles.currentBox}>
        <Text style={styles.currentText}>
          {current > 0 ? t(lang, 'hskCurrent', { n: current }) : t(lang, 'hskCurrentNone')}
        </Text>
      </View>
      <Text style={styles.pathTitle}>{t(lang, 'hskPathTitle')}</Text>
      <Text style={styles.pathIntro}>{t(lang, 'hskPathIntro')}</Text>
      {progress.map((p) => {
        const words = wordsByHsk(VOCAB, p.level);
        const open = openLevel === p.level;
        const pathRow = path.find((r) => r.level === p.level) || {};
        const testRec = (hskTests || {})[p.level];
        const passed = hskTestPassed(hskTests || {}, p.level);
        return (
          <View key={p.level} style={styles.levelCard}>
            <TouchableOpacity onPress={() => setOpenLevel(open ? null : p.level)}>
              <View style={styles.levelHead}>
                <Text style={styles.levelTitle}>
                  {t(lang, 'hskLevelLabel', { n: p.level })}{passed ? ' 🎉' : !pathRow.unlocked ? ' 🔒' : ''}
                </Text>
                <Text style={styles.levelStat}>{t(lang, 'hskLearned', { done: p.learned, total: p.total })}</Text>
              </View>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: p.pct + '%' }]} />
              </View>
              <Text style={styles.levelPct}>{p.pct}%</Text>
            </TouchableOpacity>
            {!pathRow.unlocked ? (
              <Text style={styles.lockLine}>{t(lang, 'hskLocked')} — {t(lang, 'hskUnlockHint')}</Text>
            ) : null}
            {testRec ? (
              <Text style={styles.testBestLine}>{t(lang, 'hskTestBest', { n: testRec.best || 0 })}</Text>
            ) : null}
            {open ? (
              <View>
                <TouchableOpacity
                  style={[styles.btn, styles.btnMain]}
                  onPress={() => onStudyDeck && onStudyDeck(words)}
                >
                  <Text style={styles.btnText}>{t(lang, 'hskStudy', { n: words.length })}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.btn, styles.btnTest]}
                  onPress={() => startTest(p.level)}
                >
                  <Text style={styles.btnTestText}>{t(lang, 'hskTestStart')}</Text>
                </TouchableOpacity>
                {words.map((w) => (
                  <View key={w.id} style={styles.wordRow}>
                    <Text style={styles.wordMark}>{learned && learned[w.id] ? '✓' : '○'}</Text>
                    <View style={styles.wordMid}>
                      <Text style={styles.wordHanzi}>{displayHanzi(w.hanzi, script)}</Text>
                      <Text style={styles.wordSub}>{w.pinyin} · {meaningOf(w, lang)}</Text>
                    </View>
                    <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(w.hanzi)}>
                      <Text style={styles.speakText}>🔊</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        );
      })}
      <Text style={styles.note}>{t(lang, 'hskNote')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 12 },
  hsk30Box: {
    backgroundColor: '#FFF4D6', borderRadius: 14, borderWidth: 1, borderColor: '#E8B84B',
    padding: 12, marginBottom: 14,
  },
  hsk30Title: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 6 },
  hsk30Text: { fontSize: 14, color: COLORS.text, lineHeight: 20, marginBottom: 6 },
  hsk30Row: { fontSize: 14, color: COLORS.brownDark, lineHeight: 20 },
  hsk30Warn: { fontSize: 14, color: COLORS.bad, fontWeight: 'bold', lineHeight: 20, marginTop: 4 },
  currentBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, alignItems: 'center', marginBottom: 14,
  },
  currentText: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold' },
  pathTitle: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 6 },
  pathIntro: { fontSize: 14, color: COLORS.muted, lineHeight: 20, marginBottom: 12 },
  levelCard: {
    backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 12,
  },
  levelHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  levelTitle: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  levelStat: { fontSize: 14, color: COLORS.muted },
  barTrack: {
    height: 10, borderRadius: 5, backgroundColor: COLORS.accentSoft,
    marginTop: 10, overflow: 'hidden',
  },
  barFill: { height: 10, borderRadius: 5, backgroundColor: COLORS.accent },
  levelPct: { fontSize: 13, color: COLORS.muted, marginTop: 4, textAlign: 'right' },
  lockLine: { fontSize: 13, color: COLORS.muted, marginTop: 6, lineHeight: 18 },
  testBestLine: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold', marginTop: 6 },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 11, alignItems: 'center', marginTop: 10, marginBottom: 8,
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  btnTest: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.accent },
  btnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  btnTestText: { color: COLORS.brownDark, fontSize: 15, fontWeight: 'bold' },
  wordRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 7,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  wordMark: { fontSize: 16, color: COLORS.ok, width: 26, textAlign: 'center' },
  wordMid: { flex: 1 },
  wordHanzi: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  wordSub: { fontSize: 13, color: COLORS.muted, marginTop: 1 },
  speakBtn: { padding: 6 },
  speakText: { fontSize: 18 },
  note: { fontSize: 13, color: COLORS.muted, lineHeight: 19, marginTop: 4 },
  bigTitle: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  score: { fontSize: 36, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 12 },
  testLine: { fontSize: 16, color: COLORS.text, textAlign: 'center', marginBottom: 10 },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 8 },
  bigHanzi: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  bigPinyin: { fontSize: 20, color: COLORS.accent, textAlign: 'center', marginBottom: 12 },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 12, marginBottom: 8,
  },
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionText: { fontSize: 17, color: COLORS.text },
});
