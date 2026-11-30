import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import {
  TONE_QUESTIONS, makeToneIdentifySession, makeTonePairSession, makeMinimalPairSession, scoreTones,
} from '../data/tones';
import { COLORS } from '../theme';
import { speakHanzi, speakSlow } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

const TONE_NAMES = { 1: 'tone1', 2: 'tone2', 3: 'tone3', 4: 'tone4' };

// Luyện thanh điệu kiểu Laoshi — 3 chế độ:
// 'identify': nghe 1 âm tiết → chọn thanh 1/2/3/4
// 'pair': nghe từ 2 âm tiết → chọn cặp thanh (vd 3-3)
// 'minimal': nghe từ → chọn đúng chữ trong nhóm cùng âm khác thanh (买/卖)
export default function ToneScreen({ lang, script, onAnswer, onBack, onReviewWords }) {
  const [mode, setMode] = useState('identify');
  const [round, setRound] = useState(0);
  const questions = useMemo(() => {
    if (mode === 'pair') return makeTonePairSession(VOCAB, TONE_QUESTIONS);
    if (mode === 'minimal') return makeMinimalPairSession(VOCAB, TONE_QUESTIONS);
    return makeToneIdentifySession(VOCAB, TONE_QUESTIONS);
  }, [mode, round]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const q = questions[index];
  const word = q && wordById[q.wordId];

  // Tự phát âm khi câu hỏi mới hiện ra.
  const qHanzi = q && q.hanzi;
  useEffect(() => {
    if (qHanzi && !picked && !done) speakHanzi(qHanzi);
  }, [index, round, mode, qHanzi, picked, done]);

  const pick = (value) => {
    if (picked !== null && picked !== undefined) return;
    setPicked(value);
    if (q && onAnswer) onAnswer(q.wordId, q.kind === 'minimal' ? value === q.answerId : value === q.answer);
  };

  const next = () => {
    const all = answers.concat([picked]);
    if (index + 1 >= questions.length) {
      setAnswers(all);
      setDone(true);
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
  };

  const changeMode = (m) => {
    setMode(m);
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setPicked(null);
    setDone(false);
  };

  const result = done ? scoreTones(questions, answers) : null;

  const modeBar = (
    <View style={styles.modeBar}>
      {[
        { id: 'identify', label: 'toneModeIdentify' },
        { id: 'pair', label: 'toneModePair' },
        { id: 'minimal', label: 'toneModeMinimal' },
      ].map((m) => (
        <TouchableOpacity
          key={m.id}
          style={[styles.modeChip, mode === m.id && styles.modeChipOn]}
          onPress={() => changeMode(m.id)}
        >
          <Text style={[styles.modeText, mode === m.id && styles.modeTextOn]}>{t(lang, m.label)}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const header = (
    <View>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'toneTitle')}</Text>
      </View>
      {modeBar}
    </View>
  );

  if (done && result) {
    const wrongWords = result.wrongIds.map((id) => wordById[id]).filter(Boolean);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <View style={styles.doneBox}>
          <Text style={styles.resultText}>
            {t(lang, 'toneResult', { correct: result.correct, total: result.total })}
          </Text>
          {wrongWords.length > 0 ? (
            <View style={styles.wrongBox}>
              <Text style={styles.wrongTitle}>{t(lang, 'toneWrongWords')}</Text>
              {wrongWords.map((w) => (
                <Text key={w.id} style={styles.wrongItem}>
                  {displayHanzi(w.hanzi, script)} · {w.pinyin} · {meaningOf(w, lang)}
                </Text>
              ))}
              <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={() => onReviewWords && onReviewWords(wrongWords)}>
                <Text style={styles.btnText}>{t(lang, 'reviewWrong')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={restart}>
            <Text style={styles.btnText}>{t(lang, 'toneAgain')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (!q || !word) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <Text style={styles.intro}>{t(lang, 'toneEmpty')}</Text>
      </ScrollView>
    );
  }

  const answered = picked !== null && picked !== undefined;
  const isCorrectPick = (value) => (q.kind === 'minimal' ? value === q.answerId : value === q.answer);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {header}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      <View style={styles.questionCard}>
        <Text style={styles.ask}>
          {q.kind === 'identify' ? t(lang, 'toneAskIdentify')
            : q.kind === 'pair' ? t(lang, 'toneAskPair')
              : t(lang, 'toneAskMinimal')}
        </Text>
        <View style={styles.listenRow}>
          <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(q.hanzi)}>
            <Text style={styles.listenText}>{t(lang, 'listenPronunciation')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listenBtn} onPress={() => speakSlow(q.hanzi)}>
            <Text style={styles.listenText}>🐢 {t(lang, 'listenSlow')}</Text>
          </TouchableOpacity>
        </View>
        {answered ? (
          <View style={styles.reveal}>
            <Text style={styles.revealHanzi}>{displayHanzi(word.hanzi, script)}</Text>
            <Text style={styles.revealPinyin}>{word.pinyin}</Text>
            <Text style={styles.revealMeaning}>{meaningOf(word, lang)}</Text>
          </View>
        ) : null}
      </View>
      {q.kind === 'minimal' ? (
        q.options.map((opt) => (
          <TouchableOpacity
            key={opt.id}
            style={[styles.optBtn, answered && isCorrectPick(opt.id) && styles.optRight, answered && picked === opt.id && !isCorrectPick(opt.id) && styles.optWrong]}
            onPress={() => pick(opt.id)}
          >
            <Text style={styles.optText}>{displayHanzi(opt.hanzi, script)} · {opt.pinyin}</Text>
          </TouchableOpacity>
        ))
      ) : q.kind === 'identify' ? (
        q.options.map((tone) => (
          <TouchableOpacity
            key={tone}
            style={[styles.optBtn, answered && isCorrectPick(tone) && styles.optRight, answered && picked === tone && !isCorrectPick(tone) && styles.optWrong]}
            onPress={() => pick(tone)}
          >
            <Text style={styles.optText}>{t(lang, TONE_NAMES[tone])}</Text>
          </TouchableOpacity>
        ))
      ) : (
        q.options.map((pattern) => (
          <TouchableOpacity
            key={pattern}
            style={[styles.optBtn, answered && isCorrectPick(pattern) && styles.optRight, answered && picked === pattern && !isCorrectPick(pattern) && styles.optWrong]}
            onPress={() => pick(pattern)}
          >
            <Text style={styles.optText}>{pattern.split('-').map((n) => t(lang, TONE_NAMES[Number(n)])).join(' + ')}</Text>
          </TouchableOpacity>
        ))
      )}
      {answered ? (
        <View>
          <Text style={isCorrectPick(picked) ? styles.feedbackOk : styles.feedbackBad}>
            {isCorrectPick(picked) ? t(lang, 'correct') : t(lang, 'wrong')}
          </Text>
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={next}>
            <Text style={styles.btnText}>{index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}</Text>
          </TouchableOpacity>
        </View>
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
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  intro: { fontSize: 16, color: COLORS.text, lineHeight: 23, marginBottom: 14 },
  modeBar: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  modeChip: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: 16,
    paddingHorizontal: 12, paddingVertical: 7, marginRight: 8, marginBottom: 8, backgroundColor: COLORS.card,
  },
  modeChipOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  modeText: { fontSize: 14, color: COLORS.muted },
  modeTextOn: { color: COLORS.brown, fontWeight: 'bold' },
  counter: { fontSize: 14, color: COLORS.muted, marginBottom: 8 },
  questionCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', padding: 16, marginBottom: 14,
  },
  ask: { fontSize: 16, color: COLORS.text, fontWeight: 'bold', textAlign: 'center' },
  listenRow: { flexDirection: 'row', marginTop: 12 },
  listenBtn: {
    backgroundColor: COLORS.accentSoft, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 9, marginHorizontal: 5,
  },
  listenText: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold' },
  reveal: { alignItems: 'center', marginTop: 12 },
  revealHanzi: { fontSize: 36, color: COLORS.brownDark, fontWeight: 'bold' },
  revealPinyin: { fontSize: 17, color: COLORS.accent, marginTop: 2 },
  revealMeaning: { fontSize: 15, color: COLORS.muted, marginTop: 2 },
  optBtn: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center',
  },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FBE7E5', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text, fontWeight: 'bold' },
  feedbackOk: { fontSize: 16, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  feedbackBad: { fontSize: 16, color: COLORS.bad, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  doneBox: { alignItems: 'center', marginTop: 10 },
  resultText: { fontSize: 21, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginBottom: 14 },
  wrongBox: { alignSelf: 'stretch', marginBottom: 14 },
  wrongTitle: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 6 },
  wrongItem: { fontSize: 15, color: COLORS.text, marginBottom: 4 },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8,
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown, paddingHorizontal: 18 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
