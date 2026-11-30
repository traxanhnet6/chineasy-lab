import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { SPEED_SECONDS, makeSpeedQuestion, speedResult } from '../data/speed';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Trò chơi "Đua tốc độ": 30 giây, nhìn chữ Hán chọn nghĩa đúng càng nhanh càng tốt.
// Mỗi câu đúng 1 điểm; trả lời xong chuyển câu ngay. Kỷ lục giữ trong phiên chơi.
export default function SpeedScreen({ lang, script, onAnswer, onBack }) {
  const [phase, setPhase] = useState('ready'); // 'ready' | 'playing' | 'done'
  const [timeLeft, setTimeLeft] = useState(SPEED_SECONDS);
  const [question, setQuestion] = useState(null);
  const [usedIds, setUsedIds] = useState([]);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [best, setBest] = useState(0);
  const [picked, setPicked] = useState(null);
  const timerRef = useRef(null);

  const nextQuestion = (used) => {
    const q = makeSpeedQuestion(VOCAB, used);
    setQuestion(q);
    setPicked(null);
    if (q) setUsedIds(used.concat([q.wordId]));
    return q;
  };

  const start = () => {
    setCorrect(0);
    setTotal(0);
    setTimeLeft(SPEED_SECONDS);
    setUsedIds([]);
    setPhase('playing');
    nextQuestion([]);
  };

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    timerRef.current = setInterval(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          setPhase('done');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  useEffect(() => {
    if (phase === 'done') setBest((b) => Math.max(b, correct));
  }, [phase, correct]);

  const answer = (opt) => {
    if (phase !== 'playing' || !question || picked) return;
    setPicked(opt.id);
    const isRight = opt.id === question.answerId;
    if (onAnswer) onAnswer(question.wordId, isRight);
    setTotal((n) => n + 1);
    if (isRight) setCorrect((n) => n + 1);
    speakHanzi(question.options.find((o) => o.id === question.answerId).hanzi);
    setTimeout(() => {
      if (timeLeft > 0) nextQuestion(usedIds);
    }, 450);
  };

  const result = speedResult(correct, total);
  const answerWord = question ? wordById[question.answerId] : null;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'speedTitle')}</Text>
      </View>

      {phase === 'ready' ? (
        <View>
          <Text style={styles.intro}>{t(lang, 'speedIntro')}</Text>
          {best > 0 ? <Text style={styles.best}>{t(lang, 'speedBest', { n: best })}</Text> : null}
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={start}>
            <Text style={styles.btnText}>{t(lang, 'speedStart')}</Text>
          </TouchableOpacity>
        </View>
      ) : phase === 'done' ? (
        <View style={styles.doneBox}>
          <Text style={styles.resultText}>
            {t(lang, 'speedResult', { correct: result.correct, total: result.total })}
          </Text>
          <Text style={styles.best}>{t(lang, 'speedBest', { n: Math.max(best, correct) })}</Text>
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={start}>
            <Text style={styles.btnText}>{t(lang, 'speedPlayAgain')}</Text>
          </TouchableOpacity>
        </View>
      ) : question && answerWord ? (
        <View>
          <View style={styles.statsRow}>
            <Text style={[styles.stat, timeLeft <= 5 && styles.statWarn]}>
              {t(lang, 'speedTimeLeft', { n: timeLeft })}
            </Text>
            <Text style={styles.stat}>{t(lang, 'speedScore', { n: correct })}</Text>
          </View>
          <View style={styles.questionCard}>
            <Illustration icon={answerWord.icon} size={110} />
            <Text style={styles.hanzi}>{displayHanzi(answerWord.hanzi, script)}</Text>
            <Text style={styles.pinyin}>{answerWord.pinyin}</Text>
            <Text style={styles.ask}>{t(lang, 'quizAskH2M')}</Text>
          </View>
          {question.options.map((opt) => {
            const w = wordById[opt.id];
            const isPicked = picked === opt.id;
            const isAnswer = opt.id === question.answerId;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.optBtn,
                  picked && isAnswer && styles.optRight,
                  picked && isPicked && !isAnswer && styles.optWrong,
                ]}
                onPress={() => answer(opt)}
              >
                <Text style={styles.optText}>{meaningOf(w, lang)}</Text>
              </TouchableOpacity>
            );
          })}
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
  best: { fontSize: 15, color: COLORS.muted, marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  stat: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  statWarn: { color: COLORS.bad },
  questionCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', padding: 16, marginBottom: 14,
  },
  hanzi: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6 },
  pinyin: { fontSize: 17, color: COLORS.accent, marginTop: 2 },
  ask: { fontSize: 15, color: COLORS.muted, marginTop: 8 },
  optBtn: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center',
  },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FBE7E5', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text, fontWeight: 'bold' },
  doneBox: { alignItems: 'center', marginTop: 10 },
  resultText: { fontSize: 21, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 12, alignItems: 'center',
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown, paddingHorizontal: 18 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
