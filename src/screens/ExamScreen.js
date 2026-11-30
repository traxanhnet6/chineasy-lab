import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { EXAM_QUESTIONS, makeExam, scoreExam } from '../data/exam';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

const TYPE_ASK = {
  h2m: 'quizAskH2M',
  m2h: 'quizAskM2H',
  listenM: 'quizAskListen',
  listenH: 'listenAskHanzi',
};

const TYPE_NAME = {
  h2m: 'quizModeH2M',
  m2h: 'quizModeM2H',
  listenM: 'quizModeListen',
  listenH: 'listenModeHanzi',
};

const GRADE_KEYS = {
  excellent: 'examGradeExcellent',
  good: 'examGradeGood',
  fair: 'examGradeFair',
  keepGoing: 'examGradeKeepGoing',
};

// Thi thử: 20 câu trộn 4 loại, không báo đúng/sai từng câu — chấm điểm cuối bài + xếp loại.
export default function ExamScreen({ lang, script, onAnswer, onBack, onReviewWords }) {
  const [phase, setPhase] = useState('ready'); // 'ready' | 'doing' | 'done'
  const [round, setRound] = useState(0);
  const questions = useMemo(() => makeExam(VOCAB, EXAM_QUESTIONS), [round]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const q = questions[index];
  const word = q && wordById[q.wordId];
  const isListen = q && (q.type === 'listenM' || q.type === 'listenH');

  // Câu nghe: tự phát âm khi câu hỏi mới hiện ra
  const qHanzi = q && q.hanzi;
  useEffect(() => {
    if (phase === 'doing' && isListen && qHanzi) speakHanzi(qHanzi);
  }, [phase, index, round, isListen, qHanzi]);

  const start = () => {
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setPhase('doing');
  };

  const pick = (optionId) => {
    if (q && onAnswer) onAnswer(q.wordId, optionId === q.answerId);
    const all = answers.concat([optionId]);
    setAnswers(all);
    if (index + 1 >= questions.length) {
      setPhase('done');
    } else {
      setIndex(index + 1);
    }
  };

  const headRow = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'examTitle')}</Text>
    </View>
  );

  if (phase === 'ready') {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {headRow}
        <Text style={styles.intro}>{t(lang, 'examIntro', { n: EXAM_QUESTIONS })}</Text>
        <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={start}>
          <Text style={styles.btnText}>{t(lang, 'examStart')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (phase === 'done') {
    const s = scoreExam(questions, answers);
    const wrongWords = s.wrongIds.map((id) => wordById[id]).filter(Boolean);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {headRow}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.score}>{t(lang, 'scoreLine', { correct: s.correct, total: s.total })}</Text>
        <Text style={styles.sub}>{s.pct}%</Text>
        <Text style={styles.grade}>{t(lang, GRADE_KEYS[s.grade])}</Text>
        <View style={styles.typeBox}>
          {Object.keys(s.byType).map((tp) => (
            <Text key={tp} style={styles.typeLine}>
              {t(lang, TYPE_NAME[tp])}: {s.byType[tp].correct}/{s.byType[tp].total}
            </Text>
          ))}
        </View>
        {wrongWords.length === 0 ? (
          <Text style={styles.allCorrect}>{t(lang, 'allCorrect')}</Text>
        ) : (
          <View style={styles.wrongBox}>
            <Text style={styles.wrongTitle}>{t(lang, 'wrongTitle', { n: wrongWords.length })}</Text>
            {wrongWords.map((w) => (
              <View key={w.id} style={styles.wrongRow}>
                <View style={styles.wrongMid}>
                  <Text style={styles.wrongHanzi}>
                    {displayHanzi(w.hanzi, script)} <Text style={styles.wrongPinyin}>{w.pinyin}</Text>
                  </Text>
                  <Text style={styles.wrongMeaning}>{meaningOf(w, lang)}</Text>
                </View>
                <TouchableOpacity style={styles.wrongListen} onPress={() => speakHanzi(w.hanzi)}>
                  <Text style={styles.wrongListenText}>🔊</Text>
                </TouchableOpacity>
              </View>
            ))}
            {!!onReviewWords && (
              <TouchableOpacity
                style={[styles.btn, styles.reviewBtn]}
                onPress={() => onReviewWords(wrongWords)}
              >
                <Text style={styles.btnText}>{t(lang, 'reviewWrong')}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        <TouchableOpacity style={[styles.btn, styles.retryBtn]} onPress={start}>
          <Text style={styles.btnText}>{t(lang, 'examAgain')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (!q || !word) return null;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {headRow}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      <View style={styles.card}>
        <Illustration icon={word.icon} size={110} />
        {q.type === 'm2h' ? (
          <Text style={styles.meaningBig}>{meaningOf(word, lang)}</Text>
        ) : isListen ? (
          <Text style={styles.listenHint}>{t(lang, 'listeningHint')}</Text>
        ) : (
          <>
            <Text style={styles.hanzi}>{displayHanzi(q.hanzi, script)}</Text>
            <Text style={styles.pinyin}>{q.pinyin}</Text>
          </>
        )}
        <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(q.hanzi)}>
          <Text style={styles.listenText}>{t(lang, 'listenPronunciation')}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.ask}>{t(lang, TYPE_ASK[q.type])}</Text>
      {q.options.map((o) => {
        const ow = wordById[o.id];
        return (
          <TouchableOpacity key={o.id} style={styles.option} onPress={() => pick(o.id)}>
            {q.type === 'm2h' || q.type === 'listenH' ? (
              <Text style={styles.optionText}>
                <Text style={styles.optionHanzi}>{displayHanzi(o.hanzi, script)}</Text>
                <Text style={styles.optionPinyin}>  {o.pinyin}</Text>
              </Text>
            ) : (
              <Text style={styles.optionText}>{ow ? meaningOf(ow, lang) : o.meaning}</Text>
            )}
          </TouchableOpacity>
        );
      })}
      <Text style={styles.note}>{t(lang, 'examNote')}</Text>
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
  intro: { fontSize: 16, color: COLORS.text, lineHeight: 23, marginBottom: 14 },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border,
    padding: 20, alignItems: 'center',
  },
  hanzi: { fontSize: 52, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  pinyin: { fontSize: 20, color: COLORS.accent, marginTop: 4 },
  meaningBig: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  listenHint: { fontSize: 16, color: COLORS.muted, marginTop: 12, textAlign: 'center' },
  listenBtn: { marginTop: 10, backgroundColor: COLORS.accentSoft, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
  listenText: { color: COLORS.brown, fontSize: 15 },
  ask: { fontSize: 17, color: COLORS.text, marginVertical: 14, fontWeight: 'bold' },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 10,
  },
  optionText: { fontSize: 17, color: COLORS.text },
  optionHanzi: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  optionPinyin: { fontSize: 15, color: COLORS.accent },
  note: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginTop: 4 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnMain: { marginTop: 6 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  score: { fontSize: 34, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginTop: 16 },
  sub: { fontSize: 20, color: COLORS.accent, textAlign: 'center', marginVertical: 8 },
  grade: { fontSize: 22, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginBottom: 14 },
  typeBox: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 14,
  },
  typeLine: { fontSize: 15, color: COLORS.text, paddingVertical: 3 },
  allCorrect: { fontSize: 19, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  wrongBox: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 14,
  },
  wrongTitle: { fontSize: 17, color: COLORS.bad, fontWeight: 'bold', marginBottom: 8 },
  wrongRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 8,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  wrongMid: { flex: 1 },
  wrongHanzi: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold' },
  wrongPinyin: { fontSize: 14, color: COLORS.accent, fontWeight: 'normal' },
  wrongMeaning: { fontSize: 14, color: COLORS.text, marginTop: 2 },
  wrongListen: { padding: 8 },
  wrongListenText: { fontSize: 20 },
  reviewBtn: { backgroundColor: COLORS.accent, marginTop: 12 },
  retryBtn: { marginBottom: 24 },
});
