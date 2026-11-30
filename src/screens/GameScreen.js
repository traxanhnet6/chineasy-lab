import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeMemoryDeck, isPair } from '../data/game';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

const PAIRS = 6;

// Trò chơi lật thẻ nhớ cặp: mỗi cặp = 1 thẻ chữ Hán + 1 thẻ nghĩa của cùng một từ.
// Ưu tiên lấy từ đã học (đủ 6 từ trở lên), chưa đủ thì lấy tất cả các từ.
export default function GameScreen({ lang, script, learned, onBack }) {
  const pool = useMemo(() => {
    const done = VOCAB.filter((w) => learned[w.id]);
    return done.length >= PAIRS ? done : VOCAB;
  }, [learned]);

  const [round, setRound] = useState(0);
  const deck = useMemo(() => makeMemoryDeck(pool, PAIRS), [pool, round]);
  const [openKeys, setOpenKeys] = useState([]);
  const [matchedKeys, setMatchedKeys] = useState([]);
  const [flips, setFlips] = useState(0);
  const [lock, setLock] = useState(false);

  useEffect(() => {
    setOpenKeys([]);
    setMatchedKeys([]);
    setFlips(0);
    setLock(false);
  }, [deck]);

  const totalPairs = deck.length / 2;
  const matchedPairs = matchedKeys.length / 2;
  const won = totalPairs > 0 && matchedPairs === totalPairs;

  const flip = (card) => {
    if (lock || won) return;
    if (matchedKeys.indexOf(card.key) >= 0 || openKeys.indexOf(card.key) >= 0) return;
    const open = openKeys.concat([card.key]);
    setOpenKeys(open);
    setFlips((f) => f + 1);
    if (card.kind === 'hanzi') speakHanzi(wordById[card.wordId].hanzi);
    if (open.length === 2) {
      const a = deck.find((c) => c.key === open[0]);
      const b = deck.find((c) => c.key === open[1]);
      if (isPair(a, b)) {
        setMatchedKeys((m) => m.concat(open));
        setOpenKeys([]);
      } else {
        setLock(true);
        setTimeout(() => {
          setOpenKeys([]);
          setLock(false);
        }, 900);
      }
    }
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'gameTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'gameIntro')}</Text>
      <View style={styles.statsRow}>
        <Text style={styles.stat}>{t(lang, 'flips', { n: flips })}</Text>
        <Text style={styles.stat}>{t(lang, 'pairsDone', { done: matchedPairs, total: totalPairs })}</Text>
      </View>
      <View style={styles.grid}>
        {deck.map((card) => {
          const w = wordById[card.wordId];
          const isOpen = openKeys.indexOf(card.key) >= 0 || matchedKeys.indexOf(card.key) >= 0;
          const isMatched = matchedKeys.indexOf(card.key) >= 0;
          return (
            <TouchableOpacity
              key={card.key}
              style={[styles.card, isOpen && styles.cardOpen, isMatched && styles.cardMatched]}
              onPress={() => flip(card)}
            >
              {isOpen ? (
                card.kind === 'hanzi' ? (
                  <View style={styles.cardInner}>
                    <Text style={styles.cardHanzi}>{displayHanzi(w.hanzi, script)}</Text>
                    <Text style={styles.cardPinyin}>{w.pinyin}</Text>
                  </View>
                ) : (
                  <View style={styles.cardInner}>
                    <Illustration icon={w.icon} size={44} />
                    <Text style={styles.cardMeaning}>{meaningOf(w, lang)}</Text>
                  </View>
                )
              ) : (
                <Text style={styles.cardBack}>?</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      {won ? (
        <View style={styles.winBox}>
          <Text style={styles.winText}>{t(lang, 'gameWin')}</Text>
          <Text style={styles.winFlips}>{t(lang, 'flips', { n: flips })}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => setRound((r) => r + 1)}>
            <Text style={styles.btnText}>{t(lang, 'playAgain')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={[styles.btn, styles.newBtn]} onPress={() => setRound((r) => r + 1)}>
          <Text style={styles.btnText}>{t(lang, 'newGame')}</Text>
        </TouchableOpacity>
      )}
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
  intro: { fontSize: 15, color: COLORS.muted, lineHeight: 21 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  stat: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  card: {
    width: '30%', minHeight: 110, backgroundColor: COLORS.brown, borderRadius: 16,
    borderWidth: 1, borderColor: COLORS.brownDark, alignItems: 'center', justifyContent: 'center',
    padding: 6,
  },
  cardOpen: { backgroundColor: COLORS.card, borderColor: COLORS.border },
  cardMatched: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  cardBack: { fontSize: 36, color: '#FFFFFF', fontWeight: 'bold' },
  cardInner: { alignItems: 'center' },
  cardHanzi: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold' },
  cardPinyin: { fontSize: 13, color: COLORS.accent, marginTop: 4 },
  cardMeaning: { fontSize: 14, color: COLORS.text, marginTop: 6, textAlign: 'center' },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  newBtn: { marginTop: 16 },
  winBox: { alignItems: 'center', marginTop: 18 },
  winText: { fontSize: 22, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center' },
  winFlips: { fontSize: 16, color: COLORS.muted, marginVertical: 8 },
});
