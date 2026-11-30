import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeSentenceSession, checkSentence, scoreSentence, SENTENCE_QUESTIONS } from '../data/sentence';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

// Trò ghép câu từ mảnh từ: chạm các mảnh theo đúng thứ tự để xếp lại thành câu đúng.
export default function SentenceScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [round, setRound] = useState(0);
  const [questions, setQuestions] = useState(() => makeSentenceSession(VOCAB, SENTENCE_QUESTIONS));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState([]); // mảng id mảnh đã chọn theo thứ tự
  const [checked, setChecked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const q = questions[index];

  const restart = () => {
    setRound((r) => r + 1);
    setQuestions(makeSentenceSession(VOCAB, SENTENCE_QUESTIONS));
    setIndex(0);
    setPicked([]);
    setChecked(null);
    setAnswers([]);
    setDone(false);
  };

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'sentenceTitle')}</Text>
    </View>
  );

  if (done || !q) {
    const score = scoreSentence(questions, answers);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.score}>{t(lang, 'blockScore', { correct: score.correct, total: score.total })}</Text>
        <TouchableOpacity style={styles.btn} onPress={restart}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const pieceById = {};
  q.pieces.forEach((p) => { pieceById[p.id] = p; });
  const remaining = q.pieces.filter((p) => !picked.includes(p.id));

  const tapPiece = (id) => {
    if (checked !== null) return;
    setPicked(picked.concat([id]));
  };

  const untapPiece = (id) => {
    if (checked !== null) return;
    setPicked(picked.filter((x) => x !== id));
  };

  const check = () => {
    if (checked !== null || picked.length !== q.pieces.length) return;
    const ok = checkSentence(picked, q);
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
      setPicked([]);
      setChecked(null);
    }
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      <Text style={styles.ask}>{t(lang, 'sentenceAsk')}</Text>
      {!!q.vi && <Text style={styles.viLine}>{q.vi}</Text>}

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
            style={[styles.btn, styles.btnFlex, picked.length !== q.pieces.length && styles.btnDisabled]}
            onPress={check}
          >
            <Text style={styles.btnText}>{t(lang, 'dictationCheck')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <View style={[styles.feedback, checked ? styles.feedbackOk : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>{checked ? t(lang, 'correct') : t(lang, 'wrongPlain')}</Text>
            <Text style={styles.feedbackZh}>{displayHanzi(q.zh, script)}</Text>
            <Text style={styles.feedbackPinyin}>{q.pinyin}</Text>
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity style={[styles.btn, styles.btnFlex]} onPress={() => speakHanzi(q.zh)}>
              <Text style={styles.btnText}>{t(lang, 'listen')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnFlex]} onPress={next}>
              <Text style={styles.btnText}>
                {index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}
              </Text>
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
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold' },
  viLine: { fontSize: 15, color: COLORS.muted, marginTop: 6, marginBottom: 12 },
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
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnFlex: { flex: 1 },
  btnDisabled: { opacity: 0.45 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 12 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  feedbackZh: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  feedbackPinyin: { fontSize: 16, color: COLORS.accent, marginTop: 4 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
});
