import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { LEVELS, levelName, levelWords, levelProgress, isLevelUnlocked, currentLevelIndex } from '../data/path';
import { levelTestPassed } from '../data/extra';
import { COLORS } from '../theme';
import { t, topicName } from '../i18n';
import { levelNeedsPremium } from '../data/premium';

// Lộ trình học theo cấp độ: mỗi cấp 2 nhóm chủ đề (20 từ).
// Cấp sau mở khóa khi cấp trước đã học đủ 80% VÀ đã qua kiểm tra cuối cấp trước (đạt 80%).
// Cấp 4–8 là nội dung Premium: bản miễn phí thấy khóa Premium, chạm vào mở màn hình gói.
export default function PathScreen({ lang, learned, premium, levelTests, onOpenPremium, onOpenFlashcards, onOpenLevelTest, onOpenPinyin, onBack }) {
  const current = currentLevelIndex(VOCAB, learned);
  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'pathTitle')}</Text>
      </View>
      <TouchableOpacity style={styles.stage0Card} onPress={onOpenPinyin}>
        <Text style={styles.stage0Title}>🎯 {t(lang, 'pinyinStage0')}</Text>
        <Text style={styles.stage0Desc}>{t(lang, 'pinyinStage0Desc')}</Text>
      </TouchableOpacity>
      {LEVELS.map((lv, i) => {
        const prog = levelProgress(lv, VOCAB, learned);
        const premLocked = levelNeedsPremium(i) && !premium;
        const testLocked = i > 0 && !levelTestPassed(levelTests, LEVELS[i - 1].id);
        const unlocked = isLevelUnlocked(i, VOCAB, learned) && !premLocked && !testLocked;
        const doneAll = prog.ratio >= 1;
        const best = levelTests && levelTests[lv.id] ? levelTests[lv.id].best : 0;
        return (
          <View key={lv.id} style={[styles.card, !unlocked && styles.cardLocked]}>
            <View style={styles.cardHead}>
              <Text style={styles.levelName}>
                {unlocked ? (doneAll ? '🏆 ' : '⭐ ') : '🔒 '}{levelName(lv.id, lang)}
              </Text>
              {i === current && unlocked && !doneAll ? (
                <View style={styles.currentBadge}>
                  <Text style={styles.currentBadgeText}>{t(lang, 'currentLevel')}</Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.topics}>
              {lv.topics.map((tp) => topicName(tp, lang)).join(' · ')}
            </Text>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: Math.round(prog.ratio * 100) + '%' }]} />
            </View>
            <Text style={styles.progText}>
              {t(lang, 'learnedLine', { done: prog.done, total: prog.total, pct: Math.round(prog.ratio * 100) })}
              {doneAll ? ' · ' + t(lang, 'levelDone') : ''}
            </Text>
            {unlocked ? (
              <View>
                <TouchableOpacity
                  style={styles.studyBtn}
                  onPress={() => onOpenFlashcards(levelWords(lv, VOCAB))}
                >
                  <Text style={styles.studyBtnText}>{t(lang, 'studyLevel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.testBtn}
                  onPress={() => onOpenLevelTest && onOpenLevelTest(lv.id)}
                >
                  <Text style={styles.testBtnText}>
                    {t(lang, 'levelTestTitle')}{best > 0 ? ' · ' + t(lang, 'levelTestBest', { n: best }) : ''}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : premLocked ? (
              <TouchableOpacity style={styles.premiumBtn} onPress={onOpenPremium}>
                <Text style={styles.premiumBtnText}>{'⭐ ' + t(lang, 'levelPremium')}</Text>
              </TouchableOpacity>
            ) : testLocked && isLevelUnlocked(i, VOCAB, learned) ? (
              <Text style={styles.lockText}>{t(lang, 'levelTestLocked')}</Text>
            ) : (
              <Text style={styles.lockText}>{t(lang, 'levelLocked')}</Text>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  stage0Card: {
    backgroundColor: COLORS.accentSoft, borderRadius: 18, borderWidth: 2, borderColor: COLORS.brown,
    padding: 16, marginBottom: 14,
  },
  stage0Title: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  stage0Desc: { fontSize: 14, color: COLORS.text, marginTop: 5, lineHeight: 20 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 12,
  },
  cardLocked: { opacity: 0.55 },
  cardHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  levelName: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  currentBadge: { backgroundColor: COLORS.accent, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  currentBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  topics: { fontSize: 14, color: COLORS.muted, marginTop: 6 },
  barBg: { height: 10, backgroundColor: COLORS.accentSoft, borderRadius: 999, marginTop: 10, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: COLORS.ok, borderRadius: 999 },
  progText: { fontSize: 14, color: COLORS.text, marginTop: 8 },
  studyBtn: {
    backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 11,
    alignItems: 'center', marginTop: 12,
  },
  studyBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  lockText: { fontSize: 14, color: COLORS.muted, marginTop: 10 },
  testBtn: {
    backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.brown, borderRadius: 14,
    paddingVertical: 11, alignItems: 'center', marginTop: 8,
  },
  testBtnText: { color: COLORS.brownDark, fontSize: 15, fontWeight: 'bold' },
  premiumBtn: {
    backgroundColor: COLORS.accent, borderRadius: 14, paddingVertical: 11,
    alignItems: 'center', marginTop: 12,
  },
  premiumBtnText: { color: '#4A2C17', fontSize: 15, fontWeight: 'bold' },
});
