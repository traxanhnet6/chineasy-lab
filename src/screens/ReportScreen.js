import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { weeklyReport } from '../data/report';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Báo cáo tuần: tổng hợp 7 ngày gần nhất (từ mới, độ chính xác, lượt học, ngày đạt
// mục tiêu, chuỗi ngày), so sánh với 7 ngày trước và danh sách từ hay sai nhất.
export default function ReportScreen({ lang, script, activity, mistakes, onBack }) {
  const report = weeklyReport(activity, mistakes, VOCAB, todayStr());
  const cur = report.current;
  const maxWords = Math.max(1, ...report.days.map((d) => d.words));
  const accPct = cur.accuracy === null ? null : Math.round(cur.accuracy * 100);

  const deltaText = (n) => (n > 0 ? '+' + n : String(n));

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'reportTitle')}</Text>
      </View>

      {!report.hasData ? (
        <Text style={styles.empty}>{t(lang, 'reportNoData')}</Text>
      ) : (
        <View>
          <View style={styles.card}>
            <Text style={styles.line}>{t(lang, 'reportWords', { n: cur.words })}</Text>
            <Text style={styles.line}>
              {t(lang, 'reportAccuracy', { n: accPct === null ? 0 : accPct })}
            </Text>
            <Text style={styles.line}>{t(lang, 'reportSessions', { n: cur.sessions })}</Text>
            <Text style={styles.line}>{t(lang, 'reportGoalDays', { n: cur.goalDays })}</Text>
            <Text style={styles.line}>{t(lang, 'streakLine', { n: report.streak })}</Text>
            <Text style={styles.compareLine}>
              {t(lang, 'reportVsLast', {
                words: deltaText(report.wordsDelta),
                acc: report.accuracyDelta === null ? '—' : deltaText(report.accuracyDelta),
              })}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.subTitle}>{t(lang, 'statsLast7')}</Text>
            {report.days.map((d) => (
              <View key={d.date} style={styles.dayRow}>
                <Text style={styles.dayDate}>{d.date.slice(5)}{d.goalReached ? ' ✓' : ''}</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: Math.round((d.words / maxWords) * 100) + '%' }]} />
                </View>
                <Text style={styles.dayVal}>{d.words}</Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.subTitle}>{t(lang, 'statsWeakWords')}</Text>
            {report.weakest.length === 0 ? (
              <Text style={styles.line}>{t(lang, 'smartEmpty')}</Text>
            ) : (
              report.weakest.map((x) => (
                <View key={x.word.id} style={styles.weakRow}>
                  <Text style={styles.weakHanzi}>{displayHanzi(x.word.hanzi, script)}</Text>
                  <Text style={styles.weakInfo}>
                    {x.word.pinyin} · {meaningOf(x.word, lang)} · {t(lang, 'correctLine', { correct: x.seen - x.wrong, total: x.seen })}
                  </Text>
                </View>
              ))
            )}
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
  empty: { fontSize: 16, color: COLORS.muted, textAlign: 'center', marginTop: 40, lineHeight: 24 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 14,
  },
  line: { fontSize: 16, color: COLORS.text, paddingVertical: 3 },
  compareLine: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginTop: 8 },
  subTitle: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 8 },
  dayRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  dayDate: { fontSize: 13, color: COLORS.muted, width: 64 },
  barBg: { flex: 1, height: 10, backgroundColor: COLORS.accentSoft, borderRadius: 999, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: COLORS.ok, borderRadius: 999 },
  dayVal: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold', width: 32, textAlign: 'right' },
  weakRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  weakHanzi: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold', marginRight: 10 },
  weakInfo: { fontSize: 14, color: COLORS.text, flex: 1 },
});
