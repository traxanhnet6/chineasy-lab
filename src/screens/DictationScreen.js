import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeDictationSession, checkDictationHanzi, checkDictationPinyin, hanziPrefixMatch, scoreDictation, DICTATION_QUESTIONS } from '../data/dictation';
import { COLORS } from '../theme';
import { speakHanzi, speakSlow } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

// Nghe chép chính tả: nghe câu ví dụ, gõ lại chữ Hán hoặc Pinyin rồi chấm ngay.
export default function DictationScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [mode, setMode] = useState('hanzi'); // 'hanzi' | 'pinyin'
  const [round, setRound] = useState(0);
  const [questions, setQuestions] = useState(() => makeDictationSession(VOCAB, DICTATION_QUESTIONS));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(null); // null | true | false
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const spokenRef = useRef(-1);

  const q = questions[index];

  const restart = (nextMode) => {
    setMode(nextMode);
    setRound((r) => r + 1);
    setQuestions(makeDictationSession(VOCAB, DICTATION_QUESTIONS));
    setIndex(0);
    setInput('');
    setChecked(null);
    setAnswers([]);
    setDone(false);
    spokenRef.current = -1;
  };

  useEffect(() => {
    if (q && !done && spokenRef.current !== index + round * 1000) {
      spokenRef.current = index + round * 1000;
      speakHanzi(q.zh);
    }
  }, [q, index, round, done]);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'dictationTitle')}</Text>
    </View>
  );

  const modeBar = (
    <View style={styles.modeBar}>
      <TouchableOpacity style={[styles.modeChip, mode === 'hanzi' && styles.modeChipOn]} onPress={() => restart('hanzi')}>
        <Text style={[styles.modeText, mode === 'hanzi' && styles.modeTextOn]}>{t(lang, 'dictationModeHanzi')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.modeChip, mode === 'pinyin' && styles.modeChipOn]} onPress={() => restart('pinyin')}>
        <Text style={[styles.modeText, mode === 'pinyin' && styles.modeTextOn]}>{t(lang, 'dictationModePinyin')}</Text>
      </TouchableOpacity>
    </View>
  );

  if (done || !q) {
    const score = scoreDictation(questions, answers);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.score}>{t(lang, 'blockScore', { correct: score.correct, total: score.total })}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => restart(mode)}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const check = () => {
    if (checked !== null) return;
    const ok = mode === 'hanzi' ? checkDictationHanzi(input, q) : checkDictationPinyin(input, q);
    setChecked(ok);
    if (onAnswer) onAnswer(q.wordId, ok);
  };

  const next = () => {
    const all = answers.concat([checked === true]);
    if (index + 1 >= questions.length) {
      setAnswers(all);
      setDone(true);
      if (onSession) onSession();
    } else {
      setAnswers(all);
      setIndex(index + 1);
      setInput('');
      setChecked(null);
    }
  };

  const prefix = mode === 'hanzi' ? hanziPrefixMatch(input, q) : 0;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      <Text style={styles.ask}>{t(lang, 'dictationAsk')}</Text>
      <View style={styles.speakRow}>
        <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(q.zh)}>
          <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.speakBtn} onPress={() => speakSlow(q.zh)}>
          <Text style={styles.speakText}>{t(lang, 'listenSlow')}</Text>
        </TouchableOpacity>
      </View>
      <TextInput
        style={styles.input}
        placeholder={t(lang, 'dictationPlaceholder')}
        placeholderTextColor={COLORS.muted}
        value={input}
        onChangeText={setInput}
        editable={checked === null}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {mode === 'hanzi' && checked === null && input.length > 0 ? (
        <Text style={styles.prefixLine}>{t(lang, 'dictationPrefix', { n: prefix })}</Text>
      ) : null}
      {checked === null ? (
        <TouchableOpacity style={styles.btn} onPress={check}>
          <Text style={styles.btnText}>{t(lang, 'dictationCheck')}</Text>
        </TouchableOpacity>
      ) : (
        <View>
          <View style={[styles.feedback, checked ? styles.feedbackOk : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>{checked ? t(lang, 'correct') : t(lang, 'wrongPlain')}</Text>
            <Text style={styles.feedbackZh}>{displayHanzi(q.zh, script)}</Text>
            <Text style={styles.feedbackPinyin}>{q.pinyin}</Text>
            {!!q.vi && <Text style={styles.feedbackVi}>{q.vi}</Text>}
          </View>
          <TouchableOpacity style={styles.btn} onPress={next}>
            <Text style={styles.btnText}>
              {index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  modeBar: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  modeChip: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 9, alignItems: 'center',
  },
  modeChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  modeText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  modeTextOn: { color: '#FFFFFF' },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 12 },
  speakRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  speakBtn: {
    flex: 1, backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingVertical: 11, alignItems: 'center',
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  input: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 20, color: COLORS.text, marginBottom: 10,
  },
  prefixLine: { fontSize: 14, color: COLORS.muted, marginBottom: 10 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 12 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  feedbackZh: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  feedbackPinyin: { fontSize: 16, color: COLORS.accent, marginTop: 4 },
  feedbackVi: { fontSize: 15, color: COLORS.text, marginTop: 4 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
});
