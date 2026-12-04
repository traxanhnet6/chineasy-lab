import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB, TOPICS } from '../data/vocab';
import { LEVELS } from '../data/path';
import { buildNodes, currentNode, nodeSummary } from '../data/nodepath';
import { currentStreak } from '../data/activity';
import { xpFromActivity, levelFromXp } from '../data/xp';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import { t, topicName } from '../i18n';

// Lộ trình Học dạng nút bài học — mới v1.34: đường học uốn lượn với nút tròn theo
// chủ đề (Chào hỏi, Gia đình, Đồ ăn…), thanh trên hiện chuỗi ngày học + xu (XP) + cấp.
// Chạm nút đã mở để học thẻ ghi nhớ của chủ đề đó.
export default function NodePathScreen({ lang, learned, activity, onOpenFlashcards, onBack }) {
  const nodes = useMemo(() => buildNodes(LEVELS, VOCAB, learned || {}, TOPICS), [learned]);
  const cur = currentNode(nodes);
  const summary = nodeSummary(nodes);
  const streak = currentStreak(activity, todayStr());
  const xp = xpFromActivity(activity);
  const level = levelFromXp(xp);
  const curIdx = cur ? nodes.indexOf(cur) : nodes.length - 1;
  const [visible, setVisible] = useState(Math.min(nodes.length, curIdx + 21));

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'nodePathTitle')}</Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>🔥 {streak}</Text>
          <Text style={styles.statLabel}>{t(lang, 'nodeStreak')}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>🪙 {xp}</Text>
          <Text style={styles.statLabel}>{t(lang, 'nodeCoins')}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{level}</Text>
          <Text style={styles.statLabel}>{t(lang, 'nodeLevel')}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{summary.done}/{summary.total}</Text>
          <Text style={styles.statLabel}>{t(lang, 'nodeDone')}</Text>
        </View>
      </View>
      <Text style={styles.intro}>{t(lang, 'nodePathIntro')}</Text>

      {nodes.slice(0, visible).map((node, i) => {
        const offset = i % 2 === 0 ? 0 : 56;
        const isDone = node.state === 'done';
        const isCur = node.state === 'current';
        return (
          <View key={node.id} style={[styles.nodeRow, { marginLeft: offset }]}>
            <TouchableOpacity
              style={[styles.nodeCircle, isDone && styles.nodeDone, isCur && styles.nodeCurrent]}
              disabled={node.state === 'locked'}
              onPress={() => { if (onOpenFlashcards) onOpenFlashcards(node.words); }}
            >
              <Text style={[styles.nodeCircleText, (isDone || isCur) && styles.nodeCircleTextOn]}>
                {isDone ? '✓' : node.state === 'locked' ? '🔒' : '▶'}
              </Text>
            </TouchableOpacity>
            <View style={styles.nodeMid}>
              <Text style={[styles.nodeName, node.state === 'locked' && styles.nodeNameLocked]}>{topicName(node.topicId, lang) || node.name}</Text>
              <Text style={styles.nodeSub}>
                {isCur ? t(lang, 'nodeCurrent') + ' · ' : ''}{t(lang, 'nodeWords', { done: node.learnedCount, total: node.total })}
              </Text>
              <View style={styles.barBg}>
                <View style={[styles.barFill, { width: Math.round(node.pct * 100) + '%' }, isDone && styles.barDone]} />
              </View>
            </View>
          </View>
        );
      })}

      {visible < nodes.length ? (
        <TouchableOpacity style={styles.moreBtn} onPress={() => setVisible(Math.min(nodes.length, visible + 40))}>
          <Text style={styles.moreText}>{t(lang, 'nodeMore', { n: nodes.length - visible })}</Text>
        </TouchableOpacity>
      ) : null}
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
  statsCard: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 10 },
  statItem: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 18, fontWeight: '800', color: COLORS.brown },
  statLabel: { fontSize: 12, color: COLORS.muted, marginTop: 2, textAlign: 'center' },
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 14 },
  nodeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  nodeCircle: { width: 62, height: 62, borderRadius: 31, backgroundColor: COLORS.card, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  nodeDone: { backgroundColor: COLORS.ok, borderColor: COLORS.ok },
  nodeCurrent: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  nodeCircleText: { fontSize: 20, color: COLORS.muted },
  nodeCircleTextOn: { color: '#FFFFFF', fontWeight: '800' },
  nodeMid: { flex: 1, marginLeft: 12 },
  nodeName: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  nodeNameLocked: { color: COLORS.muted },
  nodeSub: { color: COLORS.muted, fontSize: 13, marginTop: 2 },
  barBg: { height: 7, backgroundColor: COLORS.accentSoft, borderRadius: 999, marginTop: 6, overflow: 'hidden' },
  barFill: { height: 7, backgroundColor: COLORS.accent, borderRadius: 999 },
  barDone: { backgroundColor: COLORS.ok },
  moreBtn: { backgroundColor: COLORS.card, borderRadius: 12, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, marginTop: 6 },
  moreText: { color: COLORS.text, fontWeight: '700', fontSize: 15 },
});
