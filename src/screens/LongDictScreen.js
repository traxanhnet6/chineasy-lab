import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { DIALOGS, dialogTitle } from '../data/dialogs';
import {
  makeLongDictationSession, checkLongDictation, scoreLongDictation,
  makeDialogFillSession, scoreDialogFill,
  LONG_DICTATION_QUESTIONS, DIALOG_FILL_QUESTIONS, LONG_PASS_PCT,
} from '../data/longdict';
import { COLORS } from '../theme';
import { speakHanzi, speakSlow } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Chính tả câu dài (chấm theo % ký tự đúng) + điền từ thiếu trong đoạn hội thoại.
export default function LongDictScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [mode, setMode] = useState('hanzi'); // 'hanzi' | 'pinyin' | 'fill'
  const [round, setRound] = useState(0);
  const [questions, setQuestions] = useState(() => makeLongDictationSession(VOCAB, LONG_DICTATION_QUESTIONS));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(null); // null | {ok, exact, accuracy} (dict) | pickedId (fill)
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const spokenRef = useRef(-1);

  const q = questions[index];

  const buildQuestions = (m) => (m === 'fill'
    ? makeDialogFillSession(DIALOGS, VOCAB, DIALOG_FILL_QUESTIONS)
    : makeLongDictationSession(VOCAB, LONG_DICTATION_QUESTIONS));

  const restart = (nextMode) => {
    setMode(nextMode);
    setRound((r) => r + 1);
    setQuestions(buildQuestions(nextMode));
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
      speakHanzi(mode === 'fill' ? q.zhFull : q.zh);
    }
  }, [q, index, round, done, mode]);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'longDictTitle')}</Text>
    </View>
  );

  const modeBar = (
    <View style={styles.modeBar}>
      <TouchableOpacity style={[styles.modeChip, mode === 'hanzi' && styles.modeChipOn]} onPress={() => restart('hanzi')}>
        <Text style={[styles.modeText, mode === 'hanzi' && styles.modeTextOn]}>{t(lang, 'longDictModeHanzi')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.modeChip, mode === 'pinyin' && styles.modeChipOn]} onPress={() => restart('pinyin')}>
        <Text style={[styles.modeText, mode === 'pinyin' && styles.modeTextOn]}>{t(lang, 'longDictModePinyin')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.modeChip, mode === 'fill' && styles.modeChipOn]} onPress={() => restart('fill')}>
        <Text style={[styles.modeText, mode === 'fill' && styles.modeTextOn]}>{t(lang, 'longDictModeFill')}</Text>
      </TouchableOpacity>
    </View>
  );

  if (done || !q) {
    let line;
    if (mode === 'fill') {
      const score = scoreDialogFill(questions, answers);
      line = t(lang, 'blockScore', { correct: score.correct, total: score.total });
    } else {
      const score = scoreLongDictation(questions, answers);
      line = t(lang, 'blockScore', { correct: score.passed, total: score.total })
        + ' · ' + t(lang, 'longDictAccuracy', { n: score.avgAccuracy });
    }
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.score}>{line}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => restart(mode)}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const checkDict = () => {
    if (checked !== null) return;
    const res = checkLongDictation(input, q, mode);
    setChecked(res);
    if (onAnswer) onAnswer(q.wordId, res.ok);
  };

  const pickFill = (id) => {
    if (checked !== null) return;
    setChecked(id);
    if (onAnswer) onAnswer(q.wordId, id === q.answerId);
  };

  const next = () => {
    const value = mode === 'fill' ? checked : (checked ? checked.accuracy : 0);
    const all = answers.concat([value]);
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

  const dialog = mode === 'fill' ? DIALOGS.find((d) => d.id === q.dialogId) : null;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      <Text style={styles.intro}>{t(lang, 'longDictIntro', { n: LONG_PASS_PCT })}</Text>
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      {mode === 'fill' ? (
        <View>
          <Text style={styles.ask}>{t(lang, 'dialogFillAsk')}</Text>
          {dialog ? <Text style={styles.fromLine}>{t(lang, 'dialogFillFrom', { title: dialogTitle(dialog, lang) })}</Text> : null}
          <Text style={styles.blankZh}>{displayHanzi(q.zhBlank, script)}</Text>
          <Text style={styles.blankSub}>{q.pinyin}</Text>
          <View style={styles.speakRow}>
            <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(q.zhFull)}>
              <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.speakBtn} onPress={() => speakSlow(q.zhFull)}>
              <Text style={styles.speakText}>{t(lang, 'listenSlow')}</Text>
            </TouchableOpacity>
          </View>
          {q.options.map((o) => {
            const w = wordById[o.id];
            const isPicked = checked === o.id;
            const isAnswer = checked !== null && o.id === q.answerId;
            return (
              <TouchableOpacity
                key={o.id}
                style={[styles.option, isAnswer && styles.optionOk, isPicked && !isAnswer && styles.optionBad]}
                onPress={() => pickFill(o.id)}
              >
                <Text style={styles.optionZh}>{displayHanzi(o.hanzi, script)}</Text>
                <Text style={styles.optionSub}>{o.pinyin} · {w ? meaningOf(w, lang) : o.meaning}</Text>
              </TouchableOpacity>
            );
          })}
          {checked !== null ? (
            <View>
              <View style={[styles.feedback, checked === q.answerId ? styles.feedbackOk : styles.feedbackBad]}>
                <Text style={styles.feedbackTitle}>{checked === q.answerId ? t(lang, 'correct') : t(lang, 'wrongPlain')}</Text>
                <Text style={styles.feedbackZh}>{displayHanzi(q.zhFull, script)}</Text>
                {!!q.vi && <Text style={styles.feedbackVi}>{lang === 'en' && q.en ? q.en : q.vi}</Text>}
              </View>
              <TouchableOpacity style={styles.btn} onPress={next}>
                <Text style={styles.btnText}>
                  {index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      ) : (
        <View>
          <Text style={styles.ask}>{t(lang, 'longDictAsk')}</Text>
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
          {checked === null ? (
            <TouchableOpacity style={styles.btn} onPress={checkDict}>
              <Text style={styles.btnText}>{t(lang, 'dictationCheck')}</Text>
            </TouchableOpacity>
          ) : (
            <View>
              <View style={[styles.feedback, checked.ok ? styles.feedbackOk : styles.feedbackBad]}>
                <Text style={styles.feedbackTitle}>
                  {checked.exact ? t(lang, 'longDictExact') : checked.ok ? t(lang, 'longDictPass') : t(lang, 'wrongPlain')}
                </Text>
                <Text style={styles.feedbackAccuracy}>{t(lang, 'longDictAccuracy', { n: checked.accuracy })}</Text>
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
  title: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  intro: { fontSize: 14, color: COLORS.text, lineHeight: 20, marginBottom: 10 },
  modeBar: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  modeChip: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 9, alignItems: 'center',
  },
  modeChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  modeText: { color: COLORS.brown, fontSize: 13, fontWeight: 'bold' },
  modeTextOn: { color: '#FFFFFF' },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 10 },
  fromLine: { fontSize: 14, color: COLORS.muted, marginBottom: 8 },
  blankZh: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  blankSub: { fontSize: 15, color: COLORS.accent, textAlign: 'center', marginBottom: 12 },
  speakRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  speakBtn: {
    flex: 1, backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingVertical: 11, alignItems: 'center',
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  input: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 20, color: COLORS.text, marginBottom: 10,
  },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 10, marginBottom: 8,
  },
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionZh: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  optionSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginTop: 6 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 12, marginTop: 6 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  feedbackAccuracy: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginTop: 4 },
  feedbackZh: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  feedbackPinyin: { fontSize: 16, color: COLORS.accent, marginTop: 4 },
  feedbackVi: { fontSize: 15, color: COLORS.text, marginTop: 4 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 24, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
});
