import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeQuickSession, QUICK_SECONDS } from '../data/extra';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Học nhanh 5 phút: 15 câu trộn từ hay sai + từ mới, đếm ngược 5 phút.
export default function QuickScreen({ lang, script, learned, mistakes, onAnswer, onSession, onBack }) {
  const [round, setRound] = useState(0);
  const questions = useMemo(
    () => makeQuickSession(VOCAB, mistakes, learned, Math.random),
    [mistakes, learned, round]
  );
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(QUICK_SECONDS);
  const timerRef = useRef(null);
  const sessionRecordedRef = useRef(false);

  const q = questions[index];
  const word = q ? wordById[q.wordId] : null;

  const finish = () => {
    setDone(true);
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    if (!sessionRecordedRef.current) {
      sessionRecordedRef.current = true;
      if (onSession) onSession();
    }
  };

  useEffect(() => {
    if (!started || done) return undefined;
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          finish();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [started, done]);

  const start = () => {
    setStarted(true);
    setSecondsLeft(QUICK_SECONDS);
    sessionRecordedRef.current = false;
  };

  const restart = () => {
    setRound((r) => r + 1);
    setStarted(false);
    setIndex(0); setPicked(null); setCorrect(0); setDone(false);
    setSecondsLeft(QUICK_SECONDS);
  };

  const pick = (optId) => {
    if (picked !== null || !q) return;
    setPicked(optId);
    const ok = optId === q.answerId;
    if (ok) setCorrect((n) => n + 1);
    if (onAnswer) onAnswer(q.wordId, ok);
  };

  const next = () => {
    setPicked(null);
    if (index + 1 >= questions.length) finish();
    else setIndex(index + 1);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'quickTitle')}</Text>
      </View>

      {!started ? (
        <View style={styles.card}>
          <Text style={styles.intro}>{t(lang, 'quickIntro')}</Text>
          <TouchableOpacity style={styles.btn} onPress={start}>
            <Text style={styles.btnText}>{t(lang, 'quickStart')}</Text>
          </TouchableOpacity>
        </View>
      ) : done || !q || !word ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>{t(lang, 'quickDone')}</Text>
          <Text style={styles.doneScore}>{t(lang, 'scoreLine', { correct, total: questions.length })}</Text>
          <TouchableOpacity style={styles.btn} onPress={restart}>
            <Text style={styles.btnText}>{t(lang, 'quickStart')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <View style={styles.statsRow}>
            <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
            <Text style={styles.timer}>{t(lang, 'quickTimeLeft', { n: secondsLeft })}</Text>
          </View>
          <View style={styles.center}>
            <Illustration icon={word.icon} size={90} />
            <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
            <Text style={styles.pinyin}>{word.pinyin}</Text>
          </View>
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
                onPress={() => pick(o.id)}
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
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18 },
  intro: { fontSize: 16, color: COLORS.text, lineHeight: 23, textAlign: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  counter: { fontSize: 14, color: COLORS.muted },
  timer: { fontSize: 15, color: COLORS.bad, fontWeight: 'bold' },
  center: { alignItems: 'center', marginBottom: 8 },
  hanzi: { fontSize: 42, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6 },
  pinyin: { fontSize: 17, color: COLORS.accent, marginTop: 4 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center' },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 24, color: COLORS.ok, fontWeight: 'bold' },
  doneScore: { fontSize: 17, color: COLORS.text, marginVertical: 12, textAlign: 'center' },
});
