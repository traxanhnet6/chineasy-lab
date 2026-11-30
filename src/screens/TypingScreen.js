import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeTypingSession, checkPinyin, pinyinSyllables } from '../data/typing';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf, exampleOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Luyện gõ Pinyin (khoan dung: bỏ dấu thanh/số thanh) + điền từ vào câu ví dụ.
export default function TypingScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [mode, setMode] = useState('pinyin'); // 'pinyin' | 'fill'
  const [round, setRound] = useState(0);
  const questions = useMemo(() => makeTypingSession(VOCAB, mode, 10, Math.random), [mode, round]);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [picked, setPicked] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);

  const q = questions[index];
  const word = q ? wordById[q.wordId] : null;

  const finishSession = () => {
    setDone(true);
    if (!sessionRecorded) {
      setSessionRecorded(true);
      if (onSession) onSession();
    }
  };

  const restart = () => {
    setRound((r) => r + 1);
    setIndex(0); setInput(''); setChecked(false); setPicked(null);
    setCorrect(0); setDone(false); setSessionRecorded(false);
  };

  const changeMode = (m) => { setMode(m); restart(); };

  const checkTyped = () => {
    if (checked || !word) return;
    const ok = checkPinyin(input, word);
    setChecked(true);
    if (ok) setCorrect((n) => n + 1);
    if (onAnswer) onAnswer(word.id, ok);
  };

  const pickFill = (optId) => {
    if (picked !== null || !q) return;
    setPicked(optId);
    const ok = optId === q.answerId;
    if (ok) setCorrect((n) => n + 1);
    if (onAnswer) onAnswer(q.wordId, ok);
  };

  const next = () => {
    setInput(''); setChecked(false); setPicked(null);
    if (index + 1 >= questions.length) finishSession();
    else setIndex(index + 1);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'typingTitle')}</Text>
      </View>

      <View style={styles.modeRow}>
        <TouchableOpacity style={[styles.modeBtn, mode === 'pinyin' && styles.modeBtnOn]} onPress={() => changeMode('pinyin')}>
          <Text style={[styles.modeText, mode === 'pinyin' && styles.modeTextOn]}>{t(lang, 'typingModePinyin')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modeBtn, mode === 'fill' && styles.modeBtnOn]} onPress={() => changeMode('fill')}>
          <Text style={[styles.modeText, mode === 'fill' && styles.modeTextOn]}>{t(lang, 'typingModeFill')}</Text>
        </TouchableOpacity>
      </View>

      {done || !q || !word ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>{t(lang, 'typingDone')}</Text>
          <Text style={styles.doneScore}>{t(lang, 'scoreLine', { correct, total: questions.length })}</Text>
          <TouchableOpacity style={styles.btn} onPress={restart}>
            <Text style={styles.btnText}>{t(lang, 'typingAgain')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
          {mode === 'pinyin' ? (
            <View style={styles.center}>
              <Illustration icon={word.icon} size={100} />
              <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
              <Text style={styles.meaning}>{meaningOf(word, lang)}</Text>
              <Text style={styles.ask}>{t(lang, 'typingAskPinyin')}</Text>
              <Text style={styles.hint}>{t(lang, 'typingHint', { n: pinyinSyllables(word).length })}</Text>
              <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                placeholder={t(lang, 'typingPlaceholder')}
                placeholderTextColor={COLORS.muted}
                autoCapitalize="none"
                editable={!checked}
              />
              {!checked ? (
                <TouchableOpacity style={styles.btn} onPress={checkTyped}>
                  <Text style={styles.btnText}>{t(lang, 'typingCheck')}</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.center}>
                  <Text style={[styles.feedback, checkPinyin(input, word) ? styles.okText : styles.badText]}>
                    {checkPinyin(input, word)
                      ? t(lang, 'correct')
                      : t(lang, 'wrong', { hanzi: displayHanzi(word.hanzi, script), pinyin: word.pinyin, meaning: meaningOf(word, lang) })}
                  </Text>
                  <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.hanzi)}>
                    <Text style={styles.smallBtnText}>{t(lang, 'speakListenSample')}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.btn} onPress={next}>
                    <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ) : (
            <View>
              <Text style={styles.sentence}>{displayHanzi(q.zhBlank, script)}</Text>
              <Text style={styles.example}>{exampleOf(word, lang).text}</Text>
              <Text style={styles.ask}>{t(lang, 'typingAskFill')}</Text>
              {q.options.map((o) => {
                const show = picked !== null;
                const isAnswer = o.id === q.answerId;
                const ow = wordById[o.id];
                return (
                  <TouchableOpacity
                    key={o.id}
                    style={[
                      styles.optBtn,
                      show && isAnswer && styles.optRight,
                      show && picked === o.id && !isAnswer && styles.optWrong,
                    ]}
                    onPress={() => pickFill(o.id)}
                  >
                    <Text style={styles.optText}>
                      {displayHanzi(o.hanzi, script)} · {ow ? meaningOf(ow, lang) : o.meaning}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              {picked !== null ? (
                <TouchableOpacity style={styles.btn} onPress={next}>
                  <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
                </TouchableOpacity>
              ) : null}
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
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  modeRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  modeBtn: { flex: 1, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 10, alignItems: 'center' },
  modeBtnOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  modeText: { fontSize: 15, color: COLORS.text },
  modeTextOn: { color: '#FFFFFF', fontWeight: 'bold' },
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18 },
  counter: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 10 },
  center: { alignItems: 'center', alignSelf: 'stretch' },
  hanzi: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  meaning: { fontSize: 17, color: COLORS.text, marginTop: 6 },
  ask: { fontSize: 16, color: COLORS.text, textAlign: 'center', marginTop: 12 },
  hint: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
  sentence: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  example: { fontSize: 15, color: COLORS.muted, textAlign: 'center', marginBottom: 6 },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 18, color: COLORS.text, marginTop: 12, textAlign: 'center', alignSelf: 'stretch' },
  feedback: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginVertical: 12 },
  okText: { color: COLORS.ok },
  badText: { color: COLORS.bad },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center' },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text },
  smallBtn: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  smallBtnText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14, alignSelf: 'stretch' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 24, color: COLORS.ok, fontWeight: 'bold' },
  doneScore: { fontSize: 17, color: COLORS.text, marginVertical: 12, textAlign: 'center' },
});
