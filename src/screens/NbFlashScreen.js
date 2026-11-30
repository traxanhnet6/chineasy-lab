import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  notebookFlashcards, shuffleFlashcards, makeNotebookQuiz, scoreNotebookQuiz, NBFLASH_QUIZ_QUESTIONS,
} from '../data/nbflash';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

// Thẻ học hai mặt tự tạo từ sổ tay từ vựng cá nhân: lật thẻ tự chấm nhớ/chưa nhớ
// hoặc đố nghĩa trắc nghiệm. Từ sổ tay không nằm trong từ vựng chung nên không
// chấm vào lịch ôn SRS — chỉ tính một lượt học.
export default function NbFlashScreen({ lang, script, notebook, onSession, onBack }) {
  const [mode, setMode] = useState('cards'); // 'cards' | 'quiz'
  const [cards, setCards] = useState(() => shuffleFlashcards(notebookFlashcards(notebook)));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [seen, setSeen] = useState(0);
  const [quiz, setQuiz] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'nbFlashTitle')}</Text>
    </View>
  );

  const modeBar = (
    <View style={styles.modeBar}>
      <TouchableOpacity style={[styles.modeChip, mode === 'cards' && styles.modeChipOn]} onPress={() => { setMode('cards'); setDone(false); }}>
        <Text style={[styles.modeText, mode === 'cards' && styles.modeTextOn]}>{t(lang, 'nbFlashModeCards')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.modeChip, mode === 'quiz' && styles.modeChipOn]} onPress={() => { setMode('quiz'); setDone(false); }}>
        <Text style={[styles.modeText, mode === 'quiz' && styles.modeTextOn]}>{t(lang, 'nbFlashModeQuiz')}</Text>
      </TouchableOpacity>
    </View>
  );

  if (!notebook || notebook.length === 0) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.intro}>{t(lang, 'nbFlashIntro')}</Text>
        <Text style={styles.empty}>{t(lang, 'nbFlashEmpty')}</Text>
      </ScrollView>
    );
  }

  const restartCards = () => {
    setCards(shuffleFlashcards(notebookFlashcards(notebook)));
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    setSeen(0);
    setDone(false);
  };

  const gradeCard = (isKnown) => {
    const nextSeen = seen + 1;
    const nextKnown = known + (isKnown ? 1 : 0);
    setSeen(nextSeen);
    setKnown(nextKnown);
    if (index + 1 >= cards.length) {
      setDone(true);
      if (onSession) onSession();
    } else {
      setIndex(index + 1);
      setFlipped(false);
    }
  };

  const startQuiz = () => {
    setQuiz(makeNotebookQuiz(notebook, NBFLASH_QUIZ_QUESTIONS));
    setQIndex(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  };

  const pickQuiz = (id) => {
    if (picked !== null) return;
    setPicked(id);
  };

  const nextQuiz = () => {
    const all = answers.concat([picked]);
    if (qIndex + 1 >= quiz.length) {
      setAnswers(all);
      setDone(true);
      if (onSession) onSession();
    } else {
      setAnswers(all);
      setQIndex(qIndex + 1);
      setPicked(null);
    }
  };

  if (done) {
    const line = mode === 'quiz'
      ? t(lang, 'blockScore', { correct: scoreNotebookQuiz(quiz, answers).correct, total: quiz.length })
      : t(lang, 'blockScore', { correct: known, total: seen });
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.score}>{line}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => (mode === 'quiz' ? startQuiz() : restartCards())}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (mode === 'quiz') {
    if (quiz.length === 0) {
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head}
          {modeBar}
          <Text style={styles.empty}>{t(lang, 'nbFlashNeedMore')}</Text>
        </ScrollView>
      );
    }
    const q = quiz[qIndex];
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: qIndex + 1, n: quiz.length })}</Text>
        <Text style={styles.ask}>{t(lang, 'nbFlashQuizAsk')}</Text>
        <Text style={styles.bigHanzi}>{displayHanzi(q.hanzi, script)}</Text>
        <Text style={styles.bigPinyin}>{q.pinyin}</Text>
        <View style={styles.speakRow}>
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(q.hanzi)}>
            <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
          </TouchableOpacity>
        </View>
        {q.options.map((o) => {
          const isPicked = picked === o.id;
          const isAnswer = picked !== null && o.id === q.answerId;
          return (
            <TouchableOpacity
              key={o.id}
              style={[styles.option, isAnswer && styles.optionOk, isPicked && !isAnswer && styles.optionBad]}
              onPress={() => pickQuiz(o.id)}
            >
              <Text style={styles.optionText}>{o.meaning}</Text>
            </TouchableOpacity>
          );
        })}
        {picked !== null ? (
          <TouchableOpacity style={styles.btn} onPress={nextQuiz}>
            <Text style={styles.btnText}>{qIndex + 1 >= quiz.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    );
  }

  const card = cards[index];
  if (!card) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.empty}>{t(lang, 'nbFlashEmpty')}</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      <Text style={styles.intro}>{t(lang, 'nbFlashIntro')}</Text>
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: cards.length })}</Text>
      <TouchableOpacity style={styles.flashCard} onPress={() => setFlipped(!flipped)}>
        {!flipped ? (
          <View style={styles.flashInner}>
            <Text style={styles.flashHanzi}>{displayHanzi(card.hanzi, script)}</Text>
            <Text style={styles.flashHint}>{t(lang, 'tapToSee')}</Text>
          </View>
        ) : (
          <View style={styles.flashInner}>
            <Text style={styles.flashHanzi}>{displayHanzi(card.hanzi, script)}</Text>
            <Text style={styles.flashPinyin}>{card.pinyin}</Text>
            <Text style={styles.flashMeaning}>{card.meaning}</Text>
            {!!card.note ? <Text style={styles.flashNote}>📝 {card.note}</Text> : null}
          </View>
        )}
      </TouchableOpacity>
      <View style={styles.speakRow}>
        <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(card.hanzi)}>
          <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.speakBtn} onPress={restartCards}>
          <Text style={styles.speakText}>{t(lang, 'shuffle')}</Text>
        </TouchableOpacity>
      </View>
      {flipped ? (
        <View style={styles.gradeRow}>
          <TouchableOpacity style={[styles.gradeBtn, styles.gradeBad]} onPress={() => gradeCard(false)}>
            <Text style={styles.gradeText}>{t(lang, 'nbFlashDontKnow')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.gradeBtn, styles.gradeOk]} onPress={() => gradeCard(true)}>
            <Text style={styles.gradeText}>{t(lang, 'nbFlashKnow')}</Text>
          </TouchableOpacity>
        </View>
      ) : null}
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
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 12 },
  empty: { fontSize: 16, color: COLORS.muted, lineHeight: 22, marginTop: 8 },
  modeBar: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  modeChip: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 9, alignItems: 'center',
  },
  modeChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  modeText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  modeTextOn: { color: '#FFFFFF' },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 8 },
  bigHanzi: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  bigPinyin: { fontSize: 20, color: COLORS.accent, textAlign: 'center', marginBottom: 12 },
  flashCard: {
    backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border,
    padding: 22, minHeight: 240, justifyContent: 'center', marginBottom: 14,
  },
  flashInner: { alignItems: 'center' },
  flashHanzi: { fontSize: 56, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center' },
  flashHint: { fontSize: 15, color: COLORS.muted, marginTop: 14 },
  flashPinyin: { fontSize: 22, color: COLORS.accent, marginTop: 8 },
  flashMeaning: { fontSize: 20, color: COLORS.text, marginTop: 6, textAlign: 'center' },
  flashNote: { fontSize: 15, color: COLORS.muted, marginTop: 10, textAlign: 'center' },
  speakRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  speakBtn: {
    flex: 1, backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingVertical: 11, alignItems: 'center',
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  gradeRow: { flexDirection: 'row', gap: 10 },
  gradeBtn: { flex: 1, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  gradeOk: { backgroundColor: COLORS.ok },
  gradeBad: { backgroundColor: COLORS.bad },
  gradeText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 12, marginBottom: 8,
  },
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionText: { fontSize: 17, color: COLORS.text },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
});
