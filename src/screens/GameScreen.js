import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeMemoryDeck, isPair } from '../data/game';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { playCorrect, playWrong } from '../sound';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Độ khó lật thẻ nhớ: số cặp thẻ. Ghép cặp tính giờ: 60 giây.
const DIFF_PAIRS = { easy: 4, medium: 6, hard: 8 };
const PAIRS_SECONDS = 60;

// Trò chơi ôn tập 2 chế độ:
// - 'memory': lật thẻ nhớ cặp (mỗi cặp = 1 thẻ chữ Hán + 1 thẻ nghĩa), độ khó theo số cặp.
// - 'pairs': ghép cặp chữ–hình tính giờ (thẻ mở sẵn, chạm 2 thẻ khớp nhau).
// Ưu tiên lấy từ đã học (đủ số cặp trở lên), chưa đủ thì lấy tất cả các từ.
export default function GameScreen({ lang, script, learned, onBack }) {
  const [mode, setMode] = useState('memory'); // 'memory' | 'pairs'
  const [difficulty, setDifficulty] = useState('medium');
  const pairCount = DIFF_PAIRS[difficulty];
  const pool = useMemo(() => {
    const done = VOCAB.filter((w) => learned[w.id]);
    return done.length >= pairCount ? done : VOCAB;
  }, [learned, pairCount]);

  const [round, setRound] = useState(0);
  const deck = useMemo(() => makeMemoryDeck(pool, pairCount), [pool, pairCount, round]);
  const [openKeys, setOpenKeys] = useState([]);
  const [matchedKeys, setMatchedKeys] = useState([]);
  const [flips, setFlips] = useState(0);
  const [lock, setLock] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(PAIRS_SECONDS);
  const [timeUp, setTimeUp] = useState(false);

  useEffect(() => {
    setOpenKeys([]);
    setMatchedKeys([]);
    setFlips(0);
    setLock(false);
    setSecondsLeft(PAIRS_SECONDS);
    setTimeUp(false);
  }, [deck]);

  const totalPairs = deck.length / 2;
  const matchedPairs = matchedKeys.length / 2;
  const won = totalPairs > 0 && matchedPairs === totalPairs;

  useEffect(() => {
    if (mode !== 'pairs' || won || timeUp) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setTimeUp(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, won, timeUp, deck]);

  const flip = (card) => {
    if (lock || won || timeUp) return;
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
        playCorrect();
      } else if (mode === 'pairs') {
        setOpenKeys([]);
        playWrong();
      } else {
        playWrong();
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
      <View style={styles.modeRow}>
        <TouchableOpacity style={[styles.modeBtn, mode === 'memory' && styles.modeBtnOn]} onPress={() => setMode('memory')}>
          <Text style={[styles.modeText, mode === 'memory' && styles.modeTextOn]}>{t(lang, 'gameModeMemory')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modeBtn, mode === 'pairs' && styles.modeBtnOn]} onPress={() => setMode('pairs')}>
          <Text style={[styles.modeText, mode === 'pairs' && styles.modeTextOn]}>{t(lang, 'gameModePairs')}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.modeRow}>
        <Text style={styles.diffLabel}>{t(lang, 'gameDifficulty')}:</Text>
        {['easy', 'medium', 'hard'].map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.diffBtn, difficulty === d && styles.modeBtnOn]}
            onPress={() => setDifficulty(d)}
          >
            <Text style={[styles.modeText, difficulty === d && styles.modeTextOn]}>
              {t(lang, d === 'easy' ? 'diffEasy' : d === 'medium' ? 'diffMedium' : 'diffHard')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {mode === 'pairs' ? (
        <Text style={styles.timerText}>
          {t(lang, 'gameTimed', { n: PAIRS_SECONDS })} · {t(lang, 'quickTimeLeft', { n: secondsLeft })}
        </Text>
      ) : null}
      <View style={styles.statsRow}>
        <Text style={styles.stat}>{t(lang, 'flips', { n: flips })}</Text>
        <Text style={styles.stat}>{t(lang, 'pairsDone', { done: matchedPairs, total: totalPairs })}</Text>
      </View>
      <View style={styles.grid}>
        {deck.map((card) => {
          const w = wordById[card.wordId];
          const isOpen = mode === 'pairs' || openKeys.indexOf(card.key) >= 0 || matchedKeys.indexOf(card.key) >= 0;
          const isMatched = matchedKeys.indexOf(card.key) >= 0;
          const isSelected = mode === 'pairs' && openKeys.indexOf(card.key) >= 0;
          return (
            <TouchableOpacity
              key={card.key}
              style={[styles.card, isOpen && styles.cardOpen, isMatched && styles.cardMatched, isSelected && styles.cardSelected]}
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
      {won || timeUp ? (
        <View style={styles.winBox}>
          <Text style={styles.winText}>{won ? t(lang, 'gameWin') : t(lang, 'quickDone')}</Text>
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
  cardSelected: { borderColor: COLORS.accent, borderWidth: 2 },
  modeRow: { flexDirection: 'row', gap: 8, marginTop: 12, alignItems: 'center' },
  modeBtn: { flex: 1, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 10, alignItems: 'center' },
  modeBtnOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  modeText: { fontSize: 15, color: COLORS.text },
  modeTextOn: { color: '#FFFFFF', fontWeight: 'bold' },
  diffLabel: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold' },
  diffBtn: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  timerText: { fontSize: 15, color: COLORS.bad, fontWeight: 'bold', textAlign: 'center', marginTop: 10 },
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
