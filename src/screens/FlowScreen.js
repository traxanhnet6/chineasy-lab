import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { FLOW_PHASES, FLOW_WORDS, buildFlow, nextPhase, phaseNumber, gradeFlow, flowWordGrade } from '../data/flow';
import { logicLines } from '../data/charcard';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import SpeakPractice from '../components/SpeakPractice';
import { speakHanzi } from '../speech';
import { t, meaningOf, hintOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Vòng học 4 phần lấy SRS làm trung tâm: từ đến hạn ôn học trước, ôn xong mới học mới.
// học (thẻ chữ + logic) → ôn (lật thẻ) → kiểm tra (trắc nghiệm) → luyện nói (ghi âm).
// Xong vòng: từng từ được chấm SRS theo kết quả kiểm tra + nói (sai → ôn lại ngay).
export default function FlowScreen({ lang, script, learned, srs, onMarkLearnedGrade, onAnswer, onSession, onBack }) {
  const [round, setRound] = useState(0);
  const [flow, setFlow] = useState(null);
  const [phase, setPhase] = useState('learn');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [picked, setPicked] = useState(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizResults, setQuizResults] = useState({});
  const [speakScores, setSpeakScores] = useState([]);
  const [done, setDone] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);

  // Dựng vòng mới mỗi lượt (chụp learned/srs tại thời điểm bắt đầu lượt, không dựng lại
  // giữa vòng khi lịch ôn thay đổi do trả lời kiểm tra).
  useEffect(() => {
    setFlow(buildFlow(VOCAB, learned, srs, todayStr(), FLOW_WORDS, Math.random));
    setPhase('learn'); setIdx(0); setFlipped(false); setPicked(null);
    setQuizCorrect(0); setQuizResults({}); setSpeakScores([]); setDone(false); setSessionRecorded(false);
  }, [round]);

  useEffect(() => {
    if (done && !sessionRecorded && flow) {
      setSessionRecorded(true);
      if (onSession) onSession();
      flow.words.forEach((w, i) => {
        if (onMarkLearnedGrade) onMarkLearnedGrade(w.id, flowWordGrade(quizResults[w.id], speakScores[i]));
      });
    }
  }, [done, sessionRecorded]);

  const words = flow ? flow.words : [];
  const word = words[idx] || null;
  const question = phase === 'quiz' && flow ? flow.quiz[idx] : null;
  const summary = gradeFlow(quizCorrect, flow ? flow.quiz.length : 0, speakScores);
  const dueCount = flow ? flow.dueWordIds.length : 0;
  const isDue = !!(word && flow && flow.dueWordIds.indexOf(word.id) >= 0);

  const phaseLabel = (p) => p === 'learn' ? t(lang, 'flowPhaseLearn')
    : p === 'review' ? t(lang, 'flowPhaseReview')
    : p === 'quiz' ? t(lang, 'flowPhaseQuiz')
    : t(lang, 'flowPhaseSpeak');

  const advance = () => {
    setFlipped(false);
    setPicked(null);
    if (idx + 1 < words.length) { setIdx(idx + 1); return; }
    const np = nextPhase(phase);
    if (np) { setPhase(np); setIdx(0); return; }
    setDone(true);
  };

  const answerQuiz = (optId) => {
    if (picked !== null || !question) return;
    setPicked(optId);
    const ok = optId === question.answerId;
    if (ok) setQuizCorrect((n) => n + 1);
    setQuizResults((prev) => Object.assign({}, prev, { [question.wordId]: ok }));
    if (onAnswer) onAnswer(question.wordId, ok);
  };

  const recordSpeak = (score) => {
    setSpeakScores((prev) => {
      const next = prev.slice();
      next[idx] = score;
      return next;
    });
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'flowTitle')}</Text>
      </View>

      <View style={styles.phaseRow}>
        {FLOW_PHASES.map((p) => (
          <View key={p} style={[styles.phaseChip, phase === p && !done && styles.phaseChipActive]}>
            <Text style={[styles.phaseText, phase === p && !done && styles.phaseTextActive]}>{phaseLabel(p)}</Text>
          </View>
        ))}
      </View>

      {!done && dueCount > 0 ? (
        <Text style={styles.dueLine}>{t(lang, 'flowDueLine', { n: dueCount })}</Text>
      ) : null}

      {done || !word ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>{t(lang, 'flowDoneTitle')}</Text>
          <Text style={styles.doneScore}>
            {t(lang, 'flowScoreLine', { correct: summary.quizCorrect, total: summary.quizTotal, speak: summary.avgSpeak })}
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => setRound((r) => r + 1)}>
            <Text style={styles.btnText}>{t(lang, 'flowAgain')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.counter}>
            {t(lang, 'flowCounter', { p: phaseNumber(phase), i: idx + 1, n: words.length })}
            {isDue ? <Text style={styles.dueBadge}> · {t(lang, 'flowDueBadge')}</Text> : null}
          </Text>

          {phase === 'learn' ? (
            <View style={styles.center}>
              <Illustration icon={word.icon} size={150} />
              <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
              <Text style={styles.pinyin}>{word.pinyin}</Text>
              <Text style={styles.meaning}>{meaningOf(word, lang)}</Text>
              {!!hintOf(word, lang) && <Text style={styles.memory}>💡 {hintOf(word, lang)}</Text>}
              {logicLines(word, lang).slice(0, 2).map((line, i) => (
                <Text key={i} style={styles.logicLine}>🧩 {line}</Text>
              ))}
              <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.hanzi)}>
                <Text style={styles.smallBtnText}>{t(lang, 'listen')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btn} onPress={advance}>
                <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {phase === 'review' ? (
            <View style={styles.center}>
              <Text style={styles.hint}>{t(lang, 'flowReviewHint')}</Text>
              <TouchableOpacity style={styles.flipCard} activeOpacity={0.9} onPress={() => setFlipped((f) => !f)}>
                <Illustration icon={word.icon} size={130} />
                <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
                {flipped ? (
                  <View style={styles.center}>
                    <Text style={styles.pinyin}>{word.pinyin}</Text>
                    <Text style={styles.meaning}>{meaningOf(word, lang)}</Text>
                  </View>
                ) : (
                  <Text style={styles.hint}>{t(lang, 'tapToSee')}</Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity style={styles.btn} onPress={advance}>
                <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {phase === 'quiz' && question ? (
            <View>
              <Text style={styles.ask}>{t(lang, 'flowQuizAsk')}</Text>
              <Text style={styles.hanziCenter}>{displayHanzi(question.hanzi, script)}</Text>
              {question.options.map((o) => {
                const show = picked !== null;
                const isAnswer = o.id === question.answerId;
                const ow = wordById[o.id];
                return (
                  <TouchableOpacity
                    key={o.id}
                    style={[
                      styles.optBtn,
                      show && isAnswer && styles.optRight,
                      show && picked === o.id && !isAnswer && styles.optWrong,
                    ]}
                    onPress={() => answerQuiz(o.id)}
                  >
                    <Text style={styles.optText}>{ow ? meaningOf(ow, lang) : o.meaning}</Text>
                  </TouchableOpacity>
                );
              })}
              {picked !== null ? (
                <TouchableOpacity style={styles.btn} onPress={advance}>
                  <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ) : null}

          {phase === 'speak' ? (
            <View style={styles.center}>
              <Illustration icon={word.icon} size={120} />
              <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
              <Text style={styles.pinyin}>{word.pinyin} · {meaningOf(word, lang)}</Text>
              <SpeakPractice hanzi={word.hanzi} pinyin={word.pinyin} lang={lang} onScore={recordSpeak} />
              <TouchableOpacity style={styles.btn} onPress={advance}>
                <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
              </TouchableOpacity>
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
  phaseRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  phaseChip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  phaseChipActive: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  phaseText: { fontSize: 14, color: COLORS.text },
  phaseTextActive: { color: '#FFFFFF', fontWeight: 'bold' },
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18 },
  counter: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 8 },
  dueLine: { fontSize: 14, color: COLORS.bad, fontWeight: 'bold', marginBottom: 12, lineHeight: 20 },
  dueBadge: { color: COLORS.bad, fontWeight: 'bold' },
  center: { alignItems: 'center' },
  hanzi: { fontSize: 48, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  hanziCenter: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  pinyin: { fontSize: 20, color: COLORS.accent, marginTop: 4 },
  meaning: { fontSize: 19, color: COLORS.text, marginTop: 4 },
  memory: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  logicLine: { fontSize: 13, color: COLORS.muted, marginTop: 6, textAlign: 'center', lineHeight: 19 },
  hint: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 8 },
  flipCard: { alignItems: 'center', backgroundColor: COLORS.bg, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 20, width: '100%', minHeight: 260, justifyContent: 'center' },
  ask: { fontSize: 16, color: COLORS.text, textAlign: 'center', marginBottom: 6 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center' },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text },
  smallBtn: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, marginTop: 12 },
  smallBtnText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14, alignSelf: 'stretch' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 24, color: COLORS.ok, fontWeight: 'bold' },
  doneScore: { fontSize: 16, color: COLORS.text, marginVertical: 12, textAlign: 'center', lineHeight: 23 },
});
