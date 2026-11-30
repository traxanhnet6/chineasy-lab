import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeRaceQuestion, checkSentence, scoreRace, RACE_TOPICS, RACE_SECONDS } from '../data/sentencerace';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, topicName } from '../i18n';
import { displayHanzi } from '../data/script';

// Trò ghép câu tốc độ theo chủ đề đời sống: chọn chủ đề → 60 giây ghép càng nhiều
// câu càng tốt; ghép càng nhanh điểm càng cao. Kỷ lục lưu trong phiên mở app.
export default function SentenceRaceScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [topicId, setTopicId] = useState(RACE_TOPICS[0]);
  const [phase, setPhase] = useState('pick'); // 'pick' | 'race' | 'done'
  const [question, setQuestion] = useState(null);
  const [picked, setPicked] = useState([]);
  const [checked, setChecked] = useState(null);
  const [results, setResults] = useState([]);
  const [usedIds, setUsedIds] = useState([]);
  const [timeLeft, setTimeLeft] = useState(RACE_SECONDS);
  const [best, setBest] = useState(0);
  const timerRef = useRef(null);
  const questionStartRef = useRef(0);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const startRace = () => {
    setResults([]);
    setUsedIds([]);
    setPicked([]);
    setChecked(null);
    setTimeLeft(RACE_SECONDS);
    const q = makeRaceQuestion(VOCAB, topicId, []);
    setQuestion(q);
    setPhase(q ? 'race' : 'done');
    questionStartRef.current = Date.now();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setPhase('done');
          if (onSession) onSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (phase === 'done') {
      const score = scoreRace(results);
      if (score.points > best) setBest(score.points);
    }
  }, [phase]);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={() => { if (timerRef.current) clearInterval(timerRef.current); if (onBack) onBack(); }}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'raceTitle')}</Text>
    </View>
  );

  if (phase === 'pick') {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.intro}>{t(lang, 'raceIntro', { n: RACE_SECONDS })}</Text>
        <Text style={styles.ask}>{t(lang, 'racePickTopic')}</Text>
        <View style={styles.chipsRow}>
          {RACE_TOPICS.map((id) => (
            <TouchableOpacity
              key={id}
              style={[styles.chip, topicId === id && styles.chipOn]}
              onPress={() => setTopicId(id)}
            >
              <Text style={[styles.chipText, topicId === id && styles.chipTextOn]}>{topicName(id, lang)}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {best > 0 ? <Text style={styles.bestLine}>{t(lang, 'raceBestLine', { n: best })}</Text> : null}
        <TouchableOpacity style={styles.btn} onPress={startRace}>
          <Text style={styles.btnText}>{t(lang, 'raceStart')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (phase === 'done' || !question) {
    const score = scoreRace(results);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.bigTitle}>{t(lang, 'raceOver')}</Text>
        <Text style={styles.score}>{t(lang, 'racePointsLine', { n: score.points })}</Text>
        <Text style={styles.subScore}>{t(lang, 'blockScore', { correct: score.correct, total: score.total })}</Text>
        {best > 0 ? <Text style={styles.bestLine}>{t(lang, 'raceBestLine', { n: Math.max(best, score.points) })}</Text> : null}
        <TouchableOpacity style={styles.btn} onPress={startRace}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={() => setPhase('pick')}>
          <Text style={styles.btnGhostText}>{t(lang, 'racePickTopic')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const pieceById = {};
  question.pieces.forEach((p) => { pieceById[p.id] = p; });
  const remaining = question.pieces.filter((p) => !picked.includes(p.id));
  const live = scoreRace(results);

  const tapPiece = (id) => {
    if (checked !== null) return;
    setPicked(picked.concat([id]));
  };

  const untapPiece = (id) => {
    if (checked !== null) return;
    setPicked(picked.filter((x) => x !== id));
  };

  const check = () => {
    if (checked !== null || picked.length !== question.pieces.length) return;
    const ok = checkSentence(picked, question);
    const seconds = Math.round((Date.now() - questionStartRef.current) / 1000);
    setChecked(ok);
    setResults(results.concat([{ ok, seconds }]));
    if (onAnswer) onAnswer(question.wordId, ok);
  };

  const next = () => {
    const used = usedIds.concat([question.wordId]);
    setUsedIds(used);
    const q = makeRaceQuestion(VOCAB, topicId, used);
    if (!q) {
      if (timerRef.current) clearInterval(timerRef.current);
      setPhase('done');
      if (onSession) onSession();
      return;
    }
    setQuestion(q);
    setPicked([]);
    setChecked(null);
    questionStartRef.current = Date.now();
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <View style={styles.raceBar}>
        <Text style={styles.raceTime}>{t(lang, 'raceTimeLeft', { n: timeLeft })}</Text>
        <Text style={styles.racePoints}>{t(lang, 'racePointsLine', { n: live.points })}</Text>
      </View>
      <Text style={styles.ask}>{t(lang, 'sentenceAsk')}</Text>
      {!!question.vi && <Text style={styles.viLine}>{question.vi}</Text>}

      <View style={styles.answerBox}>
        {picked.length === 0 ? (
          <Text style={styles.answerEmpty}>{t(lang, 'sentenceEmpty')}</Text>
        ) : (
          <View style={styles.pieceRow}>
            {picked.map((id) => (
              <TouchableOpacity key={id} style={styles.piecePicked} onPress={() => untapPiece(id)}>
                <Text style={styles.pieceTextPicked}>{displayHanzi(pieceById[id].text, script)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.pieceRow}>
        {remaining.map((p) => (
          <TouchableOpacity key={p.id} style={styles.piece} onPress={() => tapPiece(p.id)}>
            <Text style={styles.pieceText}>{displayHanzi(p.text, script)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {checked === null ? (
        <View style={styles.btnRow}>
          <TouchableOpacity style={[styles.btn, styles.btnFlex]} onPress={() => setPicked([])}>
            <Text style={styles.btnText}>{t(lang, 'sentenceClear')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.btnFlex, picked.length !== question.pieces.length && styles.btnDisabled]}
            onPress={check}
          >
            <Text style={styles.btnText}>{t(lang, 'dictationCheck')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <View style={[styles.feedback, checked ? styles.feedbackOk : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>{checked ? t(lang, 'correct') : t(lang, 'wrongPlain')}</Text>
            <Text style={styles.feedbackZh}>{displayHanzi(question.zh, script)}</Text>
            <Text style={styles.feedbackPinyin}>{question.pinyin}</Text>
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity style={[styles.btn, styles.btnFlex]} onPress={() => speakHanzi(question.zh)}>
              <Text style={styles.btnText}>{t(lang, 'listen')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnFlex]} onPress={next}>
              <Text style={styles.btnText}>{t(lang, 'nextQuestion')}</Text>
            </TouchableOpacity>
          </View>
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
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 14 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 10 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999,
    paddingHorizontal: 14, paddingVertical: 9,
  },
  chipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  chipText: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold' },
  chipTextOn: { color: '#FFFFFF' },
  bestLine: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  raceBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 10, marginBottom: 14,
  },
  raceTime: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  racePoints: { fontSize: 18, color: COLORS.brown, fontWeight: 'bold' },
  viLine: { fontSize: 15, color: COLORS.muted, marginTop: 2, marginBottom: 12 },
  answerBox: {
    minHeight: 64, backgroundColor: COLORS.accentSoft, borderRadius: 16, borderWidth: 1,
    borderColor: COLORS.border, padding: 10, marginBottom: 14, justifyContent: 'center',
  },
  answerEmpty: { fontSize: 15, color: COLORS.muted, textAlign: 'center' },
  pieceRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  piece: {
    backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 10,
  },
  piecePicked: {
    backgroundColor: COLORS.brown, borderRadius: 12, borderWidth: 1, borderColor: COLORS.brownDark,
    paddingHorizontal: 14, paddingVertical: 10,
  },
  pieceText: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold' },
  pieceTextPicked: { fontSize: 22, color: '#FFFFFF', fontWeight: 'bold' },
  btnRow: { flexDirection: 'row', gap: 10 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginBottom: 10 },
  btnFlex: { flex: 1, marginBottom: 0 },
  btnDisabled: { opacity: 0.45 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  btnGhost: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border },
  btnGhostText: { color: COLORS.brown, fontSize: 16, fontWeight: 'bold' },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 12 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  feedbackZh: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  feedbackPinyin: { fontSize: 16, color: COLORS.accent, marginTop: 4 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 12 },
  subScore: { fontSize: 18, color: COLORS.text, textAlign: 'center', marginBottom: 14 },
});
