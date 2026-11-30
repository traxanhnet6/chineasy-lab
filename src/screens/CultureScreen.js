import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { CULTURE_CARDS, unlockedCards, nextCard, cardTitle, cardBody } from '../data/culture';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Thẻ văn hóa kiểu SuperChinese: học đủ số từ thì mở khóa thẻ
// (thành phố, món ăn, lễ hội, truyện cổ) + từ vựng liên quan để học tiếp.
export default function CultureScreen({ lang, script, learned, onBack, onStudyDeck }) {
  const [openId, setOpenId] = useState(null);
  const learnedCount = VOCAB.filter((w) => learned && learned[w.id]).length;
  const unlocked = unlockedCards(learnedCount);
  const upcoming = nextCard(learnedCount);
  const card = CULTURE_CARDS.find((c) => c.id === openId) || null;

  const header = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={card ? () => setOpenId(null) : onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'cultureTitle')}</Text>
    </View>
  );

  if (card) {
    const words = card.wordIds.map((id) => wordById[id]).filter(Boolean);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <View style={styles.bigCard}>
          <Text style={styles.bigIcon}>{card.icon}</Text>
          <Text style={styles.bigTitle}>{cardTitle(card, lang)}</Text>
          <Text style={styles.bigBody}>{cardBody(card, lang)}</Text>
        </View>
        <Text style={styles.sectionTitle}>{t(lang, 'cultureWords')}</Text>
        {words.map((w) => (
          <View key={w.id} style={styles.wordRow}>
            <View style={styles.wordMid}>
              <Text style={styles.wordHanzi}>{displayHanzi(w.hanzi, script)}</Text>
              <Text style={styles.wordSub}>{w.pinyin} · {meaningOf(w, lang)}</Text>
            </View>
            <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(w.hanzi)}>
              <Text style={styles.speakText}>🔊</Text>
            </TouchableOpacity>
          </View>
        ))}
        {words.length > 0 ? (
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={() => onStudyDeck && onStudyDeck(words)}>
            <Text style={styles.btnText}>{t(lang, 'cultureStudy', { n: words.length })}</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {header}
      <Text style={styles.intro}>{t(lang, 'cultureIntro', { n: CULTURE_CARDS.length })}</Text>
      <View style={styles.progressBox}>
        <Text style={styles.progressText}>
          {t(lang, 'cultureProgress', { done: unlocked.length, total: CULTURE_CARDS.length })}
        </Text>
        {upcoming ? (
          <Text style={styles.nextText}>
            {t(lang, 'cultureNext', { n: upcoming.unlockAt - learnedCount })}
          </Text>
        ) : (
          <Text style={styles.nextText}>{t(lang, 'cultureAllDone')}</Text>
        )}
      </View>
      <View style={styles.grid}>
        {CULTURE_CARDS.map((c) => {
          const isOpen = learnedCount >= c.unlockAt;
          return (
            <TouchableOpacity
              key={c.id}
              style={[styles.gridCard, !isOpen && styles.gridCardLocked]}
              onPress={() => isOpen && setOpenId(c.id)}
            >
              <Text style={styles.gridIcon}>{isOpen ? c.icon : '🔒'}</Text>
              <Text style={styles.gridTitle}>{isOpen ? cardTitle(c, lang) : t(lang, 'cultureLocked', { n: c.unlockAt })}</Text>
            </TouchableOpacity>
          );
        })}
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
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 12 },
  progressBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, alignItems: 'center', marginBottom: 14,
  },
  progressText: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold' },
  nextText: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridCard: {
    width: '48%', backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 12, alignItems: 'center',
  },
  gridCardLocked: { opacity: 0.55 },
  gridIcon: { fontSize: 36 },
  gridTitle: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 6 },
  bigCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 18, alignItems: 'center', marginBottom: 14,
  },
  bigIcon: { fontSize: 56 },
  bigTitle: { fontSize: 21, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 8 },
  bigBody: { fontSize: 16, color: COLORS.text, lineHeight: 24, marginTop: 10 },
  sectionTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 8 },
  wordRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, marginBottom: 8,
  },
  wordMid: { flex: 1 },
  wordHanzi: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  wordSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  speakBtn: { padding: 6 },
  speakText: { fontSize: 20 },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8,
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown, paddingHorizontal: 18 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
