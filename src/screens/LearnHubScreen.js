import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import { t } from '../i18n';
import { featureNeedsPremium } from '../data/premium';

// Trung tâm "Học thêm": 9 cách học kiểu Chineasy (nội dung tự soạn).
// onOpen(view): 'path' | 'story' | 'blocks' | 'game' | 'review' | 'strokes' | 'speed' | 'listen' | 'exam'
// dueCount: số từ đến hạn ôn lặp lại hôm nay (hiện huy hiệu ở mục Ôn lặp lại).
const ITEMS = [
  { view: 'path', title: 'learnPath', desc: 'learnPathDesc' },
  { view: 'story', title: 'learnStory', desc: 'learnStoryDesc' },
  { view: 'blocks', title: 'learnBlocks', desc: 'learnBlocksDesc' },
  { view: 'game', title: 'learnGame', desc: 'learnGameDesc' },
  { view: 'review', title: 'learnReview', desc: 'learnReviewDesc' },
  { view: 'strokes', title: 'learnStrokes', desc: 'learnStrokesDesc' },
  { view: 'speed', title: 'learnSpeed', desc: 'learnSpeedDesc' },
  { view: 'listen', title: 'learnListen', desc: 'learnListenDesc' },
  { view: 'exam', title: 'learnExam', desc: 'learnExamDesc' },
];

export default function LearnHubScreen({ lang, dueCount, premium, onOpen }) {
  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t(lang, 'learnTitle')}</Text>
      {ITEMS.map((it) => {
        const locked = featureNeedsPremium(it.view) && !premium;
        return (
        <TouchableOpacity key={it.view} style={styles.card} onPress={() => onOpen(it.view)}>
          <View style={styles.cardMid}>
            <Text style={styles.cardTitle}>{t(lang, it.title)}</Text>
            <Text style={styles.cardDesc}>{t(lang, it.desc)}</Text>
          </View>
          {locked ? (
            <View style={styles.lockBadge}>
              <Text style={styles.lockText}>{'⭐ ' + t(lang, 'premiumBadge')}</Text>
            </View>
          ) : it.view === 'review' && dueCount > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{t(lang, 'dueBadge', { n: dueCount })}</Text>
            </View>
          ) : (
            <Text style={styles.arrow}>›</Text>
          )}
        </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 14 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 12,
  },
  cardMid: { flex: 1 },
  cardTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  cardDesc: { fontSize: 14, color: COLORS.muted, marginTop: 4, lineHeight: 20 },
  arrow: { fontSize: 28, color: COLORS.accent, marginLeft: 8 },
  badge: {
    backgroundColor: COLORS.bad, borderRadius: 999,
    paddingHorizontal: 10, paddingVertical: 5, marginLeft: 8,
  },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  lockBadge: {
    backgroundColor: COLORS.accent, borderRadius: 999,
    paddingHorizontal: 10, paddingVertical: 5, marginLeft: 8,
  },
  lockText: { color: '#4A2C17', fontSize: 12, fontWeight: 'bold' },
});
