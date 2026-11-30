import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { KIDS_COLORS, kidsWords, kidsAccent, makeKidsQuiz, scoreKidsQuiz, KIDS_QUIZ_QUESTIONS } from '../data/kids';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Chế độ học cho trẻ em: hình to, ít chữ, màu tươi.
// Hai cách chơi: chạm thẻ nghe phát âm + đố vui chọn hình đúng (3 lựa chọn to).
export default function KidsScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [mode, setMode] = useState('cards'); // 'cards' | 'quiz'
  const words = kidsWords(VOCAB);

  const [questions, setQuestions] = useState(() => makeKidsQuiz(VOCAB, KIDS_QUIZ_QUESTIONS));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const q = questions[index];

  const startQuiz = () => {
    setMode('quiz');
    setQuestions(makeKidsQuiz(VOCAB, KIDS_QUIZ_QUESTIONS));
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  };

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'kidsTitle')}</Text>
    </View>
  );

  const modeBar = (
    <View style={styles.modeBar}>
      <TouchableOpacity style={[styles.modeChip, mode === 'cards' && styles.modeChipOn]} onPress={() => setMode('cards')}>
        <Text style={[styles.modeText, mode === 'cards' && styles.modeTextOn]}>{t(lang, 'kidsCards')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.modeChip, mode === 'quiz' && styles.modeChipOn]} onPress={startQuiz}>
        <Text style={[styles.modeText, mode === 'quiz' && styles.modeTextOn]}>{t(lang, 'kidsQuiz')}</Text>
      </TouchableOpacity>
    </View>
  );

  if (mode === 'quiz') {
    if (done || !q) {
      const score = scoreKidsQuiz(questions, answers);
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head}
          {modeBar}
          <Text style={styles.bigTitle}>{score.correct === score.total ? '⭐⭐⭐' : '⭐'}</Text>
          <Text style={styles.score}>{t(lang, 'blockScore', { correct: score.correct, total: score.total })}</Text>
          <TouchableOpacity style={styles.btn} onPress={startQuiz}>
            <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
          </TouchableOpacity>
        </ScrollView>
      );
    }

    const pick = (id) => {
      if (picked) return;
      setPicked(id);
      if (onAnswer) onAnswer(q.wordId, id === q.answerId);
    };

    const next = () => {
      const all = answers.concat([picked]);
      if (index + 1 >= questions.length) {
        setAnswers(all);
        setDone(true);
        if (onSession) onSession();
      } else {
        setAnswers(all);
        setIndex(index + 1);
        setPicked(null);
      }
    };

    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
        <TouchableOpacity style={styles.askCard} onPress={() => speakHanzi(q.hanzi)}>
          <Text style={styles.askHanzi}>{displayHanzi(q.hanzi, script)}</Text>
          <Text style={styles.askPinyin}>{q.pinyin} 🔊</Text>
          <Text style={styles.askText}>{t(lang, 'kidsQuizAsk')}</Text>
        </TouchableOpacity>
        <View style={styles.optionRow}>
          {q.options.map((o, i) => {
            let st = [styles.option, { borderColor: kidsAccent(i) }];
            if (picked && o.id === q.answerId) st = [styles.option, styles.optionOk];
            else if (picked && o.id === picked) st = [styles.option, styles.optionBad];
            return (
              <TouchableOpacity key={o.id} style={st} onPress={() => pick(o.id)}>
                <Illustration icon={o.icon} size={92} />
              </TouchableOpacity>
            );
          })}
        </View>
        {picked ? (
          <View>
            <Text style={styles.feedbackText}>{picked === q.answerId ? '🎉 ' + t(lang, 'kidsGreat') : t(lang, 'wrongPlain')}</Text>
            <TouchableOpacity style={styles.btn} onPress={next}>
              <Text style={styles.btnText}>
                {index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      <Text style={styles.tapHint}>{t(lang, 'kidsTapHear')}</Text>
      <View style={styles.grid}>
        {words.map((w, i) => (
          <TouchableOpacity
            key={w.id}
            style={[styles.kidCard, { borderColor: kidsAccent(i) }]}
            onPress={() => speakHanzi(w.hanzi)}
          >
            <Illustration icon={w.icon} size={84} />
            <Text style={styles.kidHanzi}>{displayHanzi(w.hanzi, script)}</Text>
            <Text style={styles.kidMeaning}>{meaningOf(w, lang)}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: KIDS_COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: KIDS_COLORS.text, fontWeight: 'bold' },
  title: { fontSize: 24, color: KIDS_COLORS.text, fontWeight: 'bold' },
  modeBar: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  modeChip: {
    flex: 1, backgroundColor: KIDS_COLORS.card, borderRadius: 999, borderWidth: 2,
    borderColor: '#FFA94D', paddingVertical: 10, alignItems: 'center',
  },
  modeChipOn: { backgroundColor: '#FFA94D' },
  modeText: { color: KIDS_COLORS.text, fontSize: 16, fontWeight: 'bold' },
  modeTextOn: { color: '#FFFFFF' },
  tapHint: { fontSize: 15, color: KIDS_COLORS.text, textAlign: 'center', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kidCard: {
    width: '31%', backgroundColor: KIDS_COLORS.card, borderRadius: 20, borderWidth: 3,
    paddingVertical: 12, alignItems: 'center',
  },
  kidHanzi: { fontSize: 26, color: KIDS_COLORS.text, fontWeight: 'bold', marginTop: 8 },
  kidMeaning: { fontSize: 13, color: KIDS_COLORS.text, marginTop: 2, textAlign: 'center', paddingHorizontal: 4 },
  counter: { color: KIDS_COLORS.text, fontSize: 15, marginBottom: 10 },
  askCard: {
    backgroundColor: KIDS_COLORS.card, borderRadius: 24, borderWidth: 3, borderColor: '#FFD43B',
    padding: 20, alignItems: 'center', marginBottom: 16,
  },
  askHanzi: { fontSize: 54, color: KIDS_COLORS.text, fontWeight: 'bold' },
  askPinyin: { fontSize: 20, color: '#E8590C', marginTop: 4 },
  askText: { fontSize: 16, color: KIDS_COLORS.text, marginTop: 8 },
  optionRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  option: {
    flex: 1, backgroundColor: KIDS_COLORS.card, borderRadius: 20, borderWidth: 3,
    paddingVertical: 12, alignItems: 'center',
  },
  optionOk: { backgroundColor: '#D3F9D8', borderColor: '#2FA84F' },
  optionBad: { backgroundColor: '#FFE3E3', borderColor: '#D9534F' },
  feedbackText: { fontSize: 22, color: KIDS_COLORS.text, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  btn: { backgroundColor: '#FF6B6B', borderRadius: 16, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
  bigTitle: { fontSize: 40, textAlign: 'center', marginTop: 40 },
  score: { fontSize: 30, color: KIDS_COLORS.text, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
});
