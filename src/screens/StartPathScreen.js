import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { wordsByHsk, hskOf, HSK_WORD_TARGETS } from '../data/hsk';
import { startPathProgress, nextStartStage, START_TIPS } from '../data/startpath';
import { COLORS } from '../theme';
import { t } from '../i18n';

// Lộ trình từ số 0 đến chuyên sâu (mới v1.24): 7 chặng từ Pinyin → chữ cơ bản →
// câu → đọc → HSK 2–4 → chuyên sâu, kèm mẹo dễ đọc dễ nhớ. Chạm chặng để mở học.
export default function StartPathScreen({ lang, learned, onOpen, onBack }) {
  const progress = useMemo(() => {
    const learnedByHsk = {};
    const totals = {};
    [1, 2, 3, 4, 5, 6].forEach((lv) => {
      const inLevel = wordsByHsk(VOCAB, lv);
      totals[lv] = inLevel.length || HSK_WORD_TARGETS[lv] || 0;
      learnedByHsk[lv] = inLevel.filter((w) => learned && learned[w.id]).length;
    });
    return startPathProgress(learnedByHsk, totals);
  }, [learned]);

  const next = nextStartStage(progress);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'startTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'startIntro')}</Text>

      {next ? (
        <View style={styles.nextCard}>
          <Text style={styles.nextLabel}>{t(lang, 'startNext')}</Text>
          <Text style={styles.nextTitle}>{lang === 'en' ? next.titleEn : next.titleVi}</Text>
        </View>
      ) : null}

      {progress.map((stage) => (
        <TouchableOpacity
          key={stage.id}
          style={styles.stageCard}
          onPress={() => { if (onOpen && stage.view) onOpen(stage.view); }}
        >
          <Text style={styles.stageTitle}>{lang === 'en' ? stage.titleEn : stage.titleVi}</Text>
          <Text style={styles.stageDesc}>{lang === 'en' ? stage.descEn : stage.descVi}</Text>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: stage.pct + '%' }]} />
          </View>
          <Text style={styles.stagePct}>{stage.pct}%</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.section}>{t(lang, 'startTips')}</Text>
      {START_TIPS.map((tip, i) => (
        <View key={i} style={styles.tipCard}>
          <Text style={styles.tipText}>{lang === 'en' ? tip.en : tip.vi}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 40 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { color: COLORS.accent, fontSize: 16, fontWeight: '700' },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.text, flex: 1 },
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 14 },
  nextCard: { backgroundColor: COLORS.accent, borderRadius: 16, padding: 14, marginBottom: 14 },
  nextLabel: { color: '#fff', fontSize: 13, fontWeight: '700', opacity: 0.9 },
  nextTitle: { color: '#fff', fontSize: 18, fontWeight: '900', marginTop: 2 },
  stageCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  stageTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  stageDesc: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginTop: 4, marginBottom: 10 },
  barBg: { height: 10, backgroundColor: COLORS.bg, borderRadius: 999, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: COLORS.accent, borderRadius: 999 },
  stagePct: { color: COLORS.accent, fontWeight: '800', fontSize: 13, marginTop: 6 },
  section: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 16, marginBottom: 10 },
  tipCard: { backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  tipText: { color: COLORS.text, fontSize: 14, lineHeight: 20 },
});
