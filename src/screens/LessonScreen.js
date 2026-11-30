import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB, TOPICS } from '../data/vocab';
import { buildLesson, LESSON_WORDS } from '../data/lesson';
import { checkPinyin } from '../data/typing';
import { blockById } from '../data/blocks';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import StrokePad from '../components/StrokePad';
import { speakHanzi, speakSyllables } from '../speech';
import { t, meaningOf, hintOf, exampleOf, topicName } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Bài học theo bước: nghe + hình gợi nhớ → chọn nghĩa → ghép chữ/chọn Pinyin → viết/gõ → điền câu.
// Đi đúng vòng phương pháp: xem hình/câu chuyện → nghe → tự nhớ → luyện → kiểm tra.
export default function LessonScreen({ lang, script, learned, onMarkLearned, onAnswer, onSession, onBack }) {
  const [topic, setTopic] = useState(null); // null = học tiếp từ chưa thuộc
  const [round, setRound] = useState(0);
  const lesson = useMemo(
    () => buildLesson(VOCAB, learned, topic, LESSON_WORDS, Math.random),
    [learned, topic, round]
  );
  const [wi, setWi] = useState(0);
  const [si, setSi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [input, setInput] = useState('');
  const [typedChecked, setTypedChecked] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [done, setDone] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);

  useEffect(() => {
    setWi(0); setSi(0); setPicked(null); setInput(''); setTypedChecked(false);
    setCorrect(0); setTotal(0); setDone(false); setSessionRecorded(false);
  }, [lesson]);

  useEffect(() => {
    if (done && !sessionRecorded) {
      setSessionRecorded(true);
      if (onSession) onSession();
      lesson.forEach((item) => { if (onMarkLearned) onMarkLearned(item.word.id); });
    }
  }, [done, sessionRecorded]);

  const item = lesson[wi] || null;
  const word = item ? item.word : null;
  const steps = item ? item.steps : [];
  const step = steps[si] || null;

  const answerChoice = (optId, answerId) => {
    if (picked !== null || !word) return;
    setPicked(optId);
    const ok = optId === answerId;
    setTotal((n) => n + 1);
    if (ok) setCorrect((n) => n + 1);
    if (onAnswer) onAnswer(word.id, ok);
  };

  const next = () => {
    setPicked(null); setInput(''); setTypedChecked(false);
    if (si + 1 < steps.length) { setSi(si + 1); return; }
    if (wi + 1 < lesson.length) { setWi(wi + 1); setSi(0); return; }
    setDone(true);
  };

  const checkTyped = () => {
    if (typedChecked || !word) return;
    const ok = checkPinyin(input, word);
    setTypedChecked(true);
    setTotal((n) => n + 1);
    if (ok) setCorrect((n) => n + 1);
    if (onAnswer) onAnswer(word.id, ok);
  };

  const stepLabel = !step ? ''
    : step.type === 'listen' ? t(lang, 'lessonStepListen')
    : step.type === 'meaning' ? t(lang, 'lessonStepMeaning')
    : step.type === 'build' ? t(lang, 'lessonStepBuild')
    : step.type === 'write' ? t(lang, 'lessonStepWrite')
    : t(lang, 'lessonStepFill');

  const pct = total > 0 ? Math.round((correct / total) * 100) : 100;
  const ex = word ? exampleOf(word, lang) : { zh: '', text: '' };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'lessonTitle')}</Text>
      </View>

      <Text style={styles.label}>{t(lang, 'lessonPickTopic')}</Text>
      <View style={styles.chipsRow}>
        <TouchableOpacity
          style={[styles.chip, topic === null && styles.chipActive]}
          onPress={() => setTopic(null)}
        >
          <Text style={[styles.chipText, topic === null && styles.chipTextActive]}>{t(lang, 'lessonContinue')}</Text>
        </TouchableOpacity>
        {TOPICS.map((tp) => (
          <TouchableOpacity
            key={tp.id}
            style={[styles.chip, topic === tp.id && styles.chipActive]}
            onPress={() => setTopic(tp.id)}
          >
            <Text style={[styles.chipText, topic === tp.id && styles.chipTextActive]}>{topicName(tp.id, lang)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {done || !word || !step ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>{t(lang, 'lessonDone')}</Text>
          <Text style={styles.doneScore}>{t(lang, 'lessonScore', { correct, total, pct })}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => setRound((r) => r + 1)}>
            <Text style={styles.btnText}>{t(lang, 'lessonAgain')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.counter}>
            {t(lang, 'lessonWordCounter', { i: wi + 1, n: lesson.length, s: si + 1, t: steps.length })}
          </Text>
          <Text style={styles.stepLabel}>{stepLabel}</Text>

          {step.type === 'listen' ? (
            <View style={styles.center}>
              <Illustration icon={word.icon} size={140} />
              <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
              <Text style={styles.pinyin}>{word.pinyin}</Text>
              <Text style={styles.memory}>{hintOf(word, lang)}</Text>
              <View style={styles.rowBtns}>
                <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.hanzi)}>
                  <Text style={styles.smallBtnText}>{t(lang, 'speakListenSample')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.smallBtn} onPress={() => speakSyllables(word.hanzi)}>
                  <Text style={styles.smallBtnText}>{t(lang, 'syllableSlow')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.example.zh)}>
                  <Text style={styles.smallBtnText}>{t(lang, 'listenSentence')}</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.example}>{displayHanzi(ex.zh, script)} · {ex.text}</Text>
              <TouchableOpacity style={styles.btn} onPress={next}>
                <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {step.type === 'meaning' ? (
            <View>
              <Text style={styles.hanziCenter}>{displayHanzi(word.hanzi, script)}</Text>
              {step.question.options.map((o) => {
                const show = picked !== null;
                const isAnswer = o.id === step.question.answerId;
                const ow = wordById[o.id];
                return (
                  <TouchableOpacity
                    key={o.id}
                    style={[
                      styles.optBtn,
                      show && isAnswer && styles.optRight,
                      show && picked === o.id && !isAnswer && styles.optWrong,
                    ]}
                    onPress={() => answerChoice(o.id, step.question.answerId)}
                  >
                    <Text style={styles.optText}>{ow ? meaningOf(ow, lang) : o.meaning}</Text>
                  </TouchableOpacity>
                );
              })}
              {picked !== null ? (
                <TouchableOpacity style={styles.btn} onPress={next}>
                  <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ) : null}

          {step.type === 'build' && step.kind === 'blocks' ? (
            <View>
              <Text style={styles.partsRow}>
                {step.question.parts.map((pid) => {
                  const b = blockById(pid);
                  return b ? displayHanzi(b.hanzi, script) : '';
                }).join(' + ')}
              </Text>
              <Text style={styles.ask}>{t(lang, 'lessonStepBuild')}</Text>
              {step.question.options.map((o) => {
                const show = picked !== null;
                const isAnswer = o.id === step.question.answerId;
                return (
                  <TouchableOpacity
                    key={o.id}
                    style={[
                      styles.optBtn,
                      show && isAnswer && styles.optRight,
                      show && picked === o.id && !isAnswer && styles.optWrong,
                    ]}
                    onPress={() => answerChoice(o.id, step.question.answerId)}
                  >
                    <Text style={styles.optHanzi}>{displayHanzi(o.hanzi, script)}</Text>
                  </TouchableOpacity>
                );
              })}
              {picked !== null ? (
                <TouchableOpacity style={styles.btn} onPress={next}>
                  <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ) : null}

          {step.type === 'build' && step.kind === 'pinyin' ? (
            <View>
              <Text style={styles.hanziCenter}>{displayHanzi(word.hanzi, script)}</Text>
              <Text style={styles.ask}>{t(lang, 'typingAskPinyin')}</Text>
              {step.question.options.map((o) => {
                const show = picked !== null;
                const isAnswer = o.id === step.question.answerId;
                return (
                  <TouchableOpacity
                    key={o.id}
                    style={[
                      styles.optBtn,
                      show && isAnswer && styles.optRight,
                      show && picked === o.id && !isAnswer && styles.optWrong,
                    ]}
                    onPress={() => answerChoice(o.id, step.question.answerId)}
                  >
                    <Text style={styles.optText}>{o.pinyin}</Text>
                  </TouchableOpacity>
                );
              })}
              {picked !== null ? (
                <TouchableOpacity style={styles.btn} onPress={next}>
                  <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ) : null}

          {step.type === 'write' && step.kind === 'strokes' ? (
            <View>
              <StrokePad char={step.strokeChar} lang={lang} />
              <TouchableOpacity style={styles.btn} onPress={next}>
                <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {step.type === 'write' && step.kind === 'typing' ? (
            <View>
              <Text style={styles.hanziCenter}>{displayHanzi(word.hanzi, script)}</Text>
              <Text style={styles.ask}>{t(lang, 'typingAskPinyin')}</Text>
              <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                placeholder={t(lang, 'typingPlaceholder')}
                placeholderTextColor={COLORS.muted}
                autoCapitalize="none"
                editable={!typedChecked}
              />
              {!typedChecked ? (
                <TouchableOpacity style={styles.btn} onPress={checkTyped}>
                  <Text style={styles.btnText}>{t(lang, 'typingCheck')}</Text>
                </TouchableOpacity>
              ) : (
                <View>
                  <Text style={[styles.feedback, checkPinyin(input, word) ? styles.okText : styles.badText]}>
                    {checkPinyin(input, word) ? t(lang, 'correct') : t(lang, 'wrong', { hanzi: displayHanzi(word.hanzi, script), pinyin: word.pinyin, meaning: meaningOf(word, lang) })}
                  </Text>
                  <TouchableOpacity style={styles.btn} onPress={next}>
                    <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ) : null}

          {step.type === 'fill' ? (
            <View>
              <Text style={styles.sentence}>{displayHanzi(step.question.zhBlank, script)}</Text>
              <Text style={styles.example}>{ex.text}</Text>
              {step.question.options.map((o) => {
                const show = picked !== null;
                const isAnswer = o.id === step.question.answerId;
                const ow = wordById[o.id];
                return (
                  <TouchableOpacity
                    key={o.id}
                    style={[
                      styles.optBtn,
                      show && isAnswer && styles.optRight,
                      show && picked === o.id && !isAnswer && styles.optWrong,
                    ]}
                    onPress={() => answerChoice(o.id, step.question.answerId)}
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
          ) : null}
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
  label: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginBottom: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  chipActive: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  chipText: { fontSize: 14, color: COLORS.text },
  chipTextActive: { color: '#FFFFFF', fontWeight: 'bold' },
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18 },
  counter: { fontSize: 14, color: COLORS.muted, textAlign: 'center' },
  stepLabel: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  center: { alignItems: 'center' },
  hanzi: { fontSize: 40, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  hanziCenter: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  pinyin: { fontSize: 18, color: COLORS.accent, marginTop: 4 },
  memory: { fontSize: 16, color: COLORS.text, lineHeight: 23, marginTop: 12, textAlign: 'center' },
  rowBtns: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 14 },
  smallBtn: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  smallBtnText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  example: { fontSize: 15, color: COLORS.muted, lineHeight: 21, marginTop: 12, textAlign: 'center' },
  ask: { fontSize: 16, color: COLORS.text, textAlign: 'center', marginBottom: 10 },
  partsRow: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  sentence: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center' },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text },
  optHanzi: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold' },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 18, color: COLORS.text, marginBottom: 12, textAlign: 'center' },
  feedback: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  okText: { color: COLORS.ok },
  badText: { color: COLORS.bad },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14, alignSelf: 'stretch' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 24, color: COLORS.ok, fontWeight: 'bold' },
  doneScore: { fontSize: 17, color: COLORS.text, marginVertical: 12, textAlign: 'center' },
});
