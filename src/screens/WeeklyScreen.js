import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { weeklySummary, WEEK_TIERS } from '../data/weekly';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import { t } from '../i18n';

const TIER_KEY = { bronze: 'tierBronze', silver: 'tierSilver', gold: 'tierGold', platinum: 'tierPlatinum', diamond: 'tierDiamond' };

// Thi xếp hạng tuần — tính trên máy (chưa có máy chủ nên chưa so được với người khác).
export default function WeeklyScreen({ lang, activity, onBack }) {
  const summary = weeklySummary(activity, todayStr());
  const maxWeek = Math.max(1, ...summary.weeks.map((w) => w.score));

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'weeklyTitle')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.tierLabel}>{t(lang, 'weeklyTier')}</Text>
        <Text style={styles.tierBig}>{t(lang, TIER_KEY[summary.tier.id])}</Text>
        <Text style={styles.line}>{t(lang, 'weeklyScore', { n: summary.thisWeek })}</Text>
        <Text style={styles.line}>{t(lang, 'weeklyLast', { n: summary.lastWeek })}</Text>
        {summary.next ? (
          <Text style={styles.line}>{t(lang, 'weeklyToNext', { n: summary.toNext, tier: t(lang, TIER_KEY[summary.next.id]) })}</Text>
        ) : null}
      </View>

      <View style={styles.card}>
        {summary.weeks.map((w) => (
          <View key={w.start} style={styles.weekRow}>
            <Text style={styles.weekDate}>{w.start.slice(5)}</Text>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: Math.round((w.score / maxWeek) * 100) + '%' }]} />
            </View>
            <Text style={styles.weekScore}>{w.score}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        {WEEK_TIERS.map((tier) => (
          <View key={tier.id} style={styles.tierRow}>
            <Text style={[styles.tierName, tier.id === summary.tier.id && styles.tierNameOn]}>
              {t(lang, TIER_KEY[tier.id])}
            </Text>
            <Text style={styles.tierMin}>{tier.min}+</Text>
          </View>
        ))}
        <Text style={styles.note}>{t(lang, 'weeklyNote')}</Text>
      </View>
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
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18, marginBottom: 14 },
  tierLabel: { fontSize: 15, color: COLORS.muted, textAlign: 'center' },
  tierBig: { fontSize: 34, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  line: { fontSize: 16, color: COLORS.text, textAlign: 'center', paddingVertical: 3 },
  weekRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  weekDate: { fontSize: 14, color: COLORS.muted, width: 52 },
  barBg: { flex: 1, height: 12, backgroundColor: COLORS.accentSoft, borderRadius: 999, overflow: 'hidden' },
  barFill: { height: 12, backgroundColor: COLORS.accent, borderRadius: 999 },
  weekScore: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', width: 48, textAlign: 'right' },
  tierRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  tierName: { fontSize: 16, color: COLORS.text },
  tierNameOn: { color: COLORS.brownDark, fontWeight: 'bold' },
  tierMin: { fontSize: 15, color: COLORS.muted },
  note: { fontSize: 13, color: COLORS.muted, marginTop: 10, lineHeight: 19 },
});
