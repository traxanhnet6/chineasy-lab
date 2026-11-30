import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { LEVELS, levelName } from '../data/path';
import { makeLevelTest, gradeLevelTest, LEVEL_TEST_QUESTIONS, LEVEL_TEST_PASS } from '../data/extra';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Kiểm tra cuối cấp độ: thi 10 câu của cấp, đạt 80% mới mở cấp tiếp theo (luật ở PathScreen).
export default function LevelTestScreen({ lang, script, levelId, levelTests, onRecordLevelTest, onAnswer, onSession, onBack }) {
  const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
  const [round, setRound] = useState(0);
  const questions = useMemo(() => makeLevelTest(level, VOCAB, Math.random), [level.id, round]);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);

  const q = questions[index];
  const word = q ? wordById[q.wordId] : null;
  const best = levelTests && levelTests[level.id] ? levelTests[level.id].best : 0;
  const result = done ? gradeLevelTest(questions, answers) : null;

  const pick = (optId) => {
    if (picked !== null || !q) return;
    setPicked(optId);
    if (onAnswer) onAnswer(q.wordId, optId === q.answerId);
  };

  const next = () => {
    const all = answers.concat([picked]);
    setPicked(null);
    if (index + 1 >= questions.length) {
      setAnswers(all);
      setDone(true);
      const graded = gradeLevelTest(questions, all);
      if (onRecordLevelTest) onRecordLevelTest(level.id, graded);
      if (!sessionRecorded) {
        setSessionRecorded(true);
        if (onSession) onSession();
      }
    } else {
      setAnswers(all);
      setIndex(index + 1);
    }
  };

  const restart = () => {
    setRound((r) => r + 1);
    setStarted(true);
    setIndex(0); setPicked(null); setAnswers([]); setDone(false); setSessionRecorded(false);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'levelTestTitle')}</Text>
      </View>

      {!started ? (
        <View style={styles.card}>
          <Text style={styles.levelName}>{levelName(level.id, lang)}</Text>
          <Text style={styles.intro}>
            {t(lang, 'levelTestIntro', { n: LEVEL_TEST_QUESTIONS, pass: LEVEL_TEST_PASS })}
          </Text>
          {best > 0 ? <Text style={styles.best}>{t(lang, 'levelTestBest', { n: best })}</Text> : null}
          <TouchableOpacity style={styles.btn} onPress={() => setStarted(true)}>
            <Text style={styles.btnText}>{t(lang, 'levelTestStart')}</Text>
          </TouchableOpacity>
        </View>
      ) : done || !q || !word ? (
        <View style={styles.doneBox}>
          <Text style={[styles.doneTitle, result && result.passed ? styles.okText : styles.badText]}>
            {result && result.passed ? t(lang, 'levelTestPass') : t(lang, 'levelTestFail')}
          </Text>
          <Text style={styles.doneScore}>
            {result ? t(lang, 'scoreLine', { correct: result.correct, total: result.total }) + ' · ' + result.pct + '%' : ''}
          </Text>
          <Text style={styles.best}>{t(lang, 'levelTestBest', { n: Math.max(best, result ? result.pct : 0) })}</Text>
          <TouchableOpacity style={styles.btn} onPress={restart}>
            <Text style={styles.btnText}>{t(lang, 'levelTestStart')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnAlt} onPress={onBack}>
            <Text style={styles.btnText}>{t(lang, 'back')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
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
  levelName: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center' },
  intro: { fontSize: 16, color: COLORS.text, lineHeight: 23, textAlign: 'center', marginTop: 10 },
  best: { fontSize: 15, color: COLORS.muted, textAlign: 'center', marginTop: 10 },
  counter: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 10 },
  center: { alignItems: 'center', marginBottom: 8 },
  hanzi: { fontSize: 42, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6 },
  pinyin: { fontSize: 17, color: COLORS.accent, marginTop: 4 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center' },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14 },
  btnAlt: { backgroundColor: COLORS.muted, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  okText: { color: COLORS.ok },
  badText: { color: COLORS.bad },
  doneScore: { fontSize: 17, color: COLORS.text, marginTop: 12, textAlign: 'center' },
});
