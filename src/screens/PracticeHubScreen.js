import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import { t } from '../i18n';

// Tab Luyện tập — mới v1.34: gom các bài luyện (trắc nghiệm, ôn lặp lại, nhập từ
// bị thiếu, luyện gõ, nghe, nói…) vào một chỗ. onOpen(view) mở màn hình tương ứng.
const ITEMS = [
  { view: 'quiz', title: 'learnQuiz', desc: 'learnQuizDesc' },
  { view: 'review', title: 'learnReview', desc: 'learnReviewDesc' },
  { view: 'smart', title: 'learnSmart', desc: 'learnSmartDesc' },
  { view: 'fillword', title: 'learnFillWord', desc: 'learnFillWordDesc' },
  { view: 'typing', title: 'learnTyping', desc: 'learnTypingDesc' },
  { view: 'listen', title: 'learnListen', desc: 'learnListenDesc' },
  { view: 'speak', title: 'learnSpeak', desc: 'learnSpeakDesc' },
  { view: 'dictation', title: 'learnDictation', desc: 'learnDictationDesc' },
  { view: 'sentence', title: 'learnSentence', desc: 'learnSentenceDesc' },
  { view: 'speed', title: 'learnSpeed', desc: 'learnSpeedDesc' },
  { view: 'exam', title: 'learnExam', desc: 'learnExamDesc' },
  { view: 'game', title: 'learnGame', desc: 'learnGameDesc' },
  { view: 'duel', title: 'learnDuel', desc: 'learnDuelDesc' },
  { view: 'quick', title: 'learnQuick', desc: 'learnQuickDesc' },
  { view: 'blocks', title: 'learnBlocks', desc: 'learnBlocksDesc' },
  { view: 'flow', title: 'learnFlow', desc: 'learnFlowDesc' },
  { view: 'sentencerace', title: 'learnSentenceRace', desc: 'learnSentenceRaceDesc' },
  { view: 'writing', title: 'learnWriting', desc: 'learnWritingDesc' },
  { view: 'handwrite', title: 'learnHandwrite', desc: 'learnHandwriteDesc' },
  { view: 'tones', title: 'learnTone', desc: 'learnToneDesc' },
  { view: 'weeklytest', title: 'learnWeeklyTest', desc: 'learnWeeklyTestDesc' },
];

export default function PracticeHubScreen({ lang, dueReview, onOpen }) {
  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t(lang, 'practiceTitle')}</Text>
      <Text style={styles.intro}>{t(lang, 'practiceIntro')}</Text>
      {dueReview > 0 ? (
        <TouchableOpacity style={styles.dueCard} onPress={() => onOpen('review')}>
          <Text style={styles.dueText}>{t(lang, 'srsDueLine', { n: dueReview })}</Text>
        </TouchableOpacity>
      ) : null}
      {ITEMS.map((it) => (
        <TouchableOpacity key={it.view} style={styles.card} onPress={() => onOpen(it.view)}>
          <Text style={styles.cardTitle}>{t(lang, it.title)}</Text>
          <Text style={styles.cardDesc}>{t(lang, it.desc)}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 6 },
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 14 },
  dueCard: { backgroundColor: COLORS.accentSoft, borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.accent },
  dueText: { color: COLORS.brown, fontSize: 15, fontWeight: '800' },
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  cardDesc: { color: COLORS.muted, fontSize: 13, marginTop: 3, lineHeight: 18 },
});
