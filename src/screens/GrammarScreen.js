import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GRAMMAR_POINTS, grammarTitle, grammarExplain, grammarExampleText, checkGrammarAnswer } from '../data/grammar';
import { playCorrect, playWrong } from '../sound';
import { COLORS } from '../theme';
import { t } from '../i18n';
import { speakHanzi } from '../speech';
import { displayHanzi } from '../data/script';

// Ngữ pháp cơ bản kiểu Laoshi: danh sách điểm ngữ pháp → mẫu câu + giải thích
// + ví dụ có nghe phát âm + bài tập chọn câu đúng.
export default function GrammarScreen({ lang, script, onBack }) {
  const [openId, setOpenId] = useState(null);
  const [picked, setPicked] = useState({}); // {grammarId: optionIndex}

  const point = GRAMMAR_POINTS.find((g) => g.id === openId) || null;

  const pick = (idx) => {
    if (!point || picked[point.id] !== undefined) return;
    setPicked(Object.assign({}, picked, { [point.id]: idx }));
    if (idx === point.quiz.answerIndex) playCorrect(); else playWrong();
  };

  if (!point) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'grammarTitle')}</Text>
        </View>
        <Text style={styles.intro}>{t(lang, 'grammarIntro', { n: GRAMMAR_POINTS.length })}</Text>
        {GRAMMAR_POINTS.map((g, i) => (
          <TouchableOpacity key={g.id} style={styles.card} onPress={() => setOpenId(g.id)}>
            <View style={styles.cardMid}>
              <Text style={styles.cardTitle}>{(i + 1) + '. ' + grammarTitle(g, lang)}</Text>
              <Text style={styles.cardPattern}>{g.pattern}</Text>
            </View>
            {picked[g.id] !== undefined ? (
              <Text style={checkGrammarAnswer(g, picked[g.id]) ? styles.markOk : styles.markBad}>
                {checkGrammarAnswer(g, picked[g.id]) ? '✓' : '✗'}
              </Text>
            ) : (
              <Text style={styles.arrow}>›</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  const myPick = picked[point.id];
  const answered = myPick !== undefined;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => setOpenId(null)}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{grammarTitle(point, lang)}</Text>
      </View>
      <View style={styles.patternBox}>
        <Text style={styles.patternText}>{point.pattern}</Text>
      </View>
      <Text style={styles.explain}>{grammarExplain(point, lang)}</Text>
      <Text style={styles.sectionTitle}>{t(lang, 'grammarExamples')}</Text>
      {point.examples.map((ex, i) => (
        <View key={i} style={styles.exampleCard}>
          <View style={styles.exampleRow}>
            <Text style={styles.exampleZh}>{displayHanzi(ex.zh, script)}</Text>
            <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(ex.zh)}>
              <Text style={styles.speakText}>🔊</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.examplePinyin}>{ex.pinyin}</Text>
          <Text style={styles.exampleVi}>{grammarExampleText(ex, lang)}</Text>
        </View>
      ))}
      <Text style={styles.sectionTitle}>{t(lang, 'grammarQuiz')}</Text>
      <Text style={styles.quizAsk}>{t(lang, 'grammarQuizAsk')}</Text>
      {point.quiz.options.map((opt, i) => {
        const isAnswer = i === point.quiz.answerIndex;
        const isMine = i === myPick;
        return (
          <TouchableOpacity
            key={i}
            style={[styles.optBtn, answered && isAnswer && styles.optRight, answered && isMine && !isAnswer && styles.optWrong]}
            onPress={() => pick(i)}
          >
            <Text style={styles.optZh}>{displayHanzi(opt.zh, script)}</Text>
            <Text style={styles.optPinyin}>{opt.pinyin}</Text>
          </TouchableOpacity>
        );
      })}
      {answered ? (
        <Text style={checkGrammarAnswer(point, myPick) ? styles.feedbackOk : styles.feedbackBad}>
          {checkGrammarAnswer(point, myPick)
            ? t(lang, 'grammarCorrect')
            : t(lang, 'grammarWrong', { hanzi: displayHanzi(point.quiz.options[point.quiz.answerIndex].zh, script) })}
        </Text>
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
  title: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 14 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 10,
  },
  cardMid: { flex: 1 },
  cardTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold' },
  cardPattern: { fontSize: 14, color: COLORS.accent, marginTop: 3, fontWeight: 'bold' },
  arrow: { fontSize: 26, color: COLORS.accent, marginLeft: 8 },
  markOk: { fontSize: 20, color: COLORS.ok, fontWeight: 'bold', marginLeft: 8 },
  markBad: { fontSize: 20, color: COLORS.bad, fontWeight: 'bold', marginLeft: 8 },
  patternBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, alignItems: 'center', marginBottom: 12,
  },
  patternText: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  explain: { fontSize: 16, color: COLORS.text, lineHeight: 24, marginBottom: 14 },
  sectionTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8, marginBottom: 8 },
  exampleCard: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, marginBottom: 10,
  },
  exampleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  exampleZh: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  speakBtn: { padding: 6 },
  speakText: { fontSize: 20 },
  examplePinyin: { fontSize: 15, color: COLORS.accent, marginTop: 2 },
  exampleVi: { fontSize: 15, color: COLORS.muted, marginTop: 2 },
  quizAsk: { fontSize: 15, color: COLORS.muted, marginBottom: 8 },
  optBtn: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingVertical: 11, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center',
  },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FBE7E5', borderColor: COLORS.bad },
  optZh: { fontSize: 19, color: COLORS.text, fontWeight: 'bold' },
  optPinyin: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  feedbackOk: { fontSize: 16, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginTop: 4 },
  feedbackBad: { fontSize: 16, color: COLORS.bad, fontWeight: 'bold', textAlign: 'center', marginTop: 4 },
});
