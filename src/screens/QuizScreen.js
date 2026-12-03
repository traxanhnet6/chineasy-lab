import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeQuiz, scoreQuiz, wrongWordIds } from '../data/quiz';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf, exampleOf } from '../i18n';
import { displayHanzi } from '../data/script';
import { playCombo } from '../sound';

const QUIZ_SIZE = 10;

const MODE_IDS = ['hanzi2vi', 'vi2hanzi', 'listen'];
const MODE_KEYS = {
  hanzi2vi: { name: 'quizModeH2M', ask: 'quizAskH2M' },
  vi2hanzi: { name: 'quizModeM2H', ask: 'quizAskM2H' },
  listen: { name: 'quizModeListen', ask: 'quizAskListen' },
};

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

export default function QuizScreen({ onFinish, onReviewWords, onAnswer, lang, script, words, onClose }) {
  const pool = words && words.length >= 4 ? words : VOCAB;
  const [mode, setMode] = useState('hanzi2vi');
  const [round, setRound] = useState(0);
  const questions = useMemo(() => makeQuiz(pool, QUIZ_SIZE), [round, pool]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);
  const [combo, setCombo] = useState(0); // chuỗi trả lời đúng liên tiếp (v1.32)
  const comboPop = useRef(new Animated.Value(1)).current;

  const q = questions[index];
  const word = q && wordById[q.wordId];

  // Chế độ nghe: tự phát âm khi câu hỏi mới hiện ra
  const qHanzi = q && q.hanzi;
  useEffect(() => {
    if (mode === 'listen' && qHanzi && !picked && !done) speakHanzi(qHanzi);
  }, [mode, index, round, qHanzi, picked, done]);

  const pick = (optionId) => {
    if (picked) return;
    setPicked(optionId);
    const q = questions[index];
    const isCorrect = q && optionId === q.answerId;
    if (q && onAnswer) onAnswer(q.wordId, isCorrect);
    const nextCombo = isCorrect ? combo + 1 : 0;
    setCombo(nextCombo);
    if (nextCombo >= 3) {
      comboPop.setValue(1.5);
      Animated.spring(comboPop, { toValue: 1, friction: 4, useNativeDriver: true }).start();
      if (nextCombo === 5 || nextCombo === 10) playCombo();
    }
  };

  const next = async () => {
    const all = answers.concat([picked]);
    if (index + 1 >= questions.length) {
      const s = scoreQuiz(questions, all);
      setAnswers(all);
      setDone(true);
      if (onFinish) await onFinish(s.correct, s.total);
    } else {
      setAnswers(all);
      setIndex(index + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setPicked(null);
    setDone(false);
    setCombo(0);
  };

  const changeMode = (m) => {
    setMode(m);
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setPicked(null);
    setDone(false);
    setCombo(0);
  };

  const head = onClose ? (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onClose}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
    </View>
  ) : null;

  const modeBar = (
    <View style={styles.modeBar}>
      {MODE_IDS.map((id) => (
        <TouchableOpacity
          key={id}
          style={[styles.modeChip, mode === id && styles.modeChipOn]}
          onPress={() => changeMode(id)}
        >
          <Text style={[styles.modeText, mode === id && styles.modeTextOn]}>
            {t(lang, MODE_KEYS[id].name)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (done) {
    const s = scoreQuiz(questions, answers);
    const wrongWords = wrongWordIds(questions, answers).map((id) => wordById[id]).filter(Boolean);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.score}>{t(lang, 'scoreLine', { correct: s.correct, total: s.total })}</Text>
        <Text style={styles.sub}>{Math.round((s.correct / s.total) * 100)}%</Text>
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
        <TouchableOpacity style={[styles.btn, styles.retryBtn]} onPress={restart}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (!q || !word) return null;

  const correct = picked && picked === q.answerId;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      {combo >= 3 ? (
        <Animated.View style={[styles.comboBadge, { transform: [{ scale: comboPop }] }]}>
          <Text style={styles.comboText}>{t(lang, 'quizCombo', { n: combo })}</Text>
        </Animated.View>
      ) : null}
      <View style={styles.card}>
        <Illustration icon={word.icon} size={110} />
        {mode === 'vi2hanzi' ? (
          <Text style={styles.meaningBig}>{meaningOf(word, lang)}</Text>
        ) : mode === 'listen' && !picked ? (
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
      <Text style={styles.ask}>{t(lang, MODE_KEYS[mode].ask)}</Text>
      {q.options.map((o) => {
        let st = styles.option;
        if (picked && o.id === q.answerId) st = [styles.option, styles.optionOk];
        else if (picked && o.id === picked) st = [styles.option, styles.optionBad];
        const ow = wordById[o.id];
        return (
          <TouchableOpacity key={o.id} style={st} onPress={() => pick(o.id)}>
            {mode === 'vi2hanzi' ? (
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
      {picked ? (
        <View style={[styles.feedback, correct ? styles.feedbackOk : styles.feedbackBad]}>
          <Text style={styles.feedbackTitle}>
            {correct
              ? t(lang, 'correct')
              : t(lang, 'wrong', { hanzi: displayHanzi(word.hanzi, script), pinyin: word.pinyin, meaning: meaningOf(word, lang) })}
          </Text>
          {!!word.example && !!word.example.zh && (
            <Text style={styles.feedbackExample}>
              {t(lang, 'examplePrefix')}{displayHanzi(word.example.zh, script)} — {exampleOf(word, lang).text}
            </Text>
          )}
        </View>
      ) : null}
      {picked ? (
        <TouchableOpacity style={[styles.btn, styles.nextBtn]} onPress={next}>
          <Text style={styles.btnText}>
            {index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}
          </Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  modeBar: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  modeChip: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 8, alignItems: 'center',
  },
  modeChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  modeText: { color: COLORS.brown, fontSize: 13, fontWeight: 'bold' },
  modeTextOn: { color: '#FFFFFF' },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  comboBadge: {
    alignSelf: 'center', backgroundColor: COLORS.accent, borderRadius: 999,
    paddingHorizontal: 16, paddingVertical: 6, marginBottom: 10,
  },
  comboText: { color: '#4A2C17', fontSize: 16, fontWeight: 'bold' },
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
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionText: { fontSize: 17, color: COLORS.text },
  optionHanzi: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  optionPinyin: { fontSize: 15, color: COLORS.accent },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 10 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  feedbackExample: { fontSize: 15, color: COLORS.brown, marginTop: 6, lineHeight: 21 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  nextBtn: { marginTop: 6 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 34, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginTop: 16 },
  sub: { fontSize: 20, color: COLORS.accent, textAlign: 'center', marginVertical: 12 },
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
