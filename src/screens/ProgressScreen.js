import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TOPICS, VOCAB, wordsByTopic } from '../data/vocab';
import { COLORS } from '../theme';
import { t, topicName } from '../i18n';

export default function ProgressScreen({ learned, quizStats, premium, premiumDays, lang, onOpenPremium, onResetProgress }) {
  const learnedCount = VOCAB.filter((w) => learned[w.id]).length;
  const pct = Math.round((learnedCount / VOCAB.length) * 100);

  const confirmReset = () => {
    Alert.alert(t(lang, 'resetTitle'), t(lang, 'resetBody'), [
      { text: t(lang, 'cancel'), style: 'cancel' },
      { text: t(lang, 'resetConfirm'), style: 'destructive', onPress: () => onResetProgress && onResetProgress() },
    ]);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'progressTitle')}</Text>
        <Text style={styles.big}>{t(lang, 'learnedLine', { done: learnedCount, total: VOCAB.length, pct })}</Text>
        <View style={styles.barBg}>
          <View style={[styles.barFill, { width: pct + '%' }]} />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'byTopic')}</Text>
        {TOPICS.map((tp) => {
          const ws = wordsByTopic(tp.id);
          const done = ws.filter((w) => learned[w.id]).length;
          return (
            <View key={tp.id} style={styles.row}>
              <Text style={styles.rowName}>{topicName(tp.id, lang)}</Text>
              <Text style={styles.rowVal}>{done}/{ws.length}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'quizStatsTitle')}</Text>
        <Text style={styles.line}>{t(lang, 'playsLine', { n: quizStats.plays })}</Text>
        <Text style={styles.line}>
          {t(lang, 'correctLine', { correct: quizStats.correct, total: quizStats.total })}
          {quizStats.total > 0 ? ` (${Math.round((quizStats.correct / quizStats.total) * 100)}%)` : ''}
        </Text>
        <Text style={styles.line}>{t(lang, 'bestLine', { best: quizStats.best })}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'premiumName')}</Text>
        <Text style={styles.line}>
          {premium ? t(lang, 'premiumActive', { n: premiumDays }) : t(lang, 'premiumFree')}
        </Text>
        <TouchableOpacity style={styles.premiumBtn} onPress={onOpenPremium}>
          <Text style={styles.premiumBtnText}>{'⭐ ' + t(lang, 'premiumOpen')}</Text>
        </TouchableOpacity>
        <Text style={styles.note}>{t(lang, 'premiumNote')}</Text>
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={confirmReset}>
        <Text style={styles.resetText}>{t(lang, 'resetProgress')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 14,
  },
  title: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 10 },
  big: { fontSize: 20, color: COLORS.brown, marginBottom: 10 },
  barBg: { height: 12, backgroundColor: COLORS.accentSoft, borderRadius: 999, overflow: 'hidden' },
  barFill: { height: 12, backgroundColor: COLORS.accent, borderRadius: 999 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  rowName: { fontSize: 15, color: COLORS.text, flex: 1 },
  rowVal: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold' },
  line: { fontSize: 15, color: COLORS.text, paddingVertical: 3 },
  note: { fontSize: 13, color: COLORS.muted, marginTop: 8 },
  premiumBtn: {
    backgroundColor: COLORS.accent, borderRadius: 14, paddingVertical: 11,
    alignItems: 'center', marginTop: 10,
  },
  premiumBtnText: { color: '#4A2C17', fontSize: 15, fontWeight: 'bold' },
  resetBtn: {
    borderWidth: 1, borderColor: COLORS.bad, borderRadius: 14,
    paddingVertical: 12, alignItems: 'center', marginBottom: 24,
  },
  resetText: { color: COLORS.bad, fontSize: 15, fontWeight: 'bold' },
});
