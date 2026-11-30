import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { familyLeaderboard, familySummary } from '../data/family';
import { COLORS } from '../theme';
import { t } from '../i18n';

const MEDALS = ['🥇', '🥈', '🥉'];

// Học nhóm gia đình: bảng điểm chung của mọi hồ sơ trên máy (khách + các tài khoản).
// Đổi hồ sơ vẫn phải đăng nhập ở màn hình tài khoản (không bỏ qua mật khẩu).
export default function FamilyScreen({ lang, profiles, currentAccountId, onOpenAccount, onBack }) {
  const board = familyLeaderboard(profiles || []);
  const summary = familySummary(profiles || []);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'familyTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'familyIntro')}</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryText}>{t(lang, 'familyTotalLearned', { n: summary.totalLearned })}</Text>
        {summary.leader ? (
          <Text style={styles.leaderText}>
            {t(lang, 'familyLeader')}: {summary.leader.name} ({t(lang, 'familyWeekScore', { n: summary.leader.weekScore })})
          </Text>
        ) : null}
      </View>

      {board.map((row) => {
        const isCurrent = (row.id || null) === (currentAccountId || null);
        return (
          <View key={String(row.id)} style={[styles.rowCard, isCurrent && styles.rowCardCurrent]}>
            <Text style={styles.rankText}>{row.rank <= 3 ? MEDALS[row.rank - 1] : row.rank}</Text>
            <View style={styles.rowMid}>
              <Text style={styles.rowName}>
                {row.name}{isCurrent ? ' ' + t(lang, 'familyYou') : ''}
              </Text>
              <Text style={styles.rowSub}>
                {t(lang, 'familyLearnedLine', { n: row.learnedCount })} · {t(lang, 'familyStreakLine', { n: row.streak })} · {t(lang, 'familyAccuracyLine', { n: row.accuracy })}
              </Text>
            </View>
            <Text style={styles.rowScore}>{row.weekScore}</Text>
          </View>
        );
      })}

      <TouchableOpacity style={styles.btn} onPress={() => onOpenAccount && onOpenAccount()}>
        <Text style={styles.btnText}>{t(lang, 'familySwitchProfile')}</Text>
      </TouchableOpacity>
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
  summaryCard: {
    backgroundColor: COLORS.accentSoft, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 14,
  },
  summaryText: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold' },
  leaderText: { fontSize: 15, color: COLORS.text, marginTop: 6 },
  rowCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 10,
  },
  rowCardCurrent: { borderColor: COLORS.accent, borderWidth: 2 },
  rankText: { fontSize: 22, width: 36, textAlign: 'center' },
  rowMid: { flex: 1, marginLeft: 6 },
  rowName: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold' },
  rowSub: { fontSize: 13, color: COLORS.muted, marginTop: 3 },
  rowScore: { fontSize: 20, color: COLORS.brown, fontWeight: 'bold' },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginTop: 8, marginBottom: 24 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
