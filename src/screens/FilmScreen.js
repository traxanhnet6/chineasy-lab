import React, { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { FILMS, filmTitle, filmLineText, filmLines, filmDurationMs, filmLineAt, tokenizeLine, filmWordIds } from '../data/films';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Học qua "phim ngắn": phim hoạt hình tự vẽ trong app (cảnh SVG + chuyển động nhẹ),
// phụ đề chạy theo từng dòng, chạm vào từ trong phụ đề để xem nghĩa + nghe phát âm.
export default function FilmScreen({ lang, script, onSession, onScheduleWords, onBack }) {
  const [film, setFilm] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [flatIdx, setFlatIdx] = useState(-1);
  const [pickedWord, setPickedWord] = useState(null);
  const timerRef = useRef(null);
  const startRef = useRef(0);
  const spokenRef = useRef(-1);
  const sessionRecordedRef = useRef(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const stop = () => {
    setPlaying(false);
    setFlatIdx(-1);
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  };

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  // Chuyển động nhẹ cho cảnh đang chiếu: phóng to/thu nhỏ nhịp nhàng.
  useEffect(() => {
    if (!playing) return undefined;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.08, duration: 900, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [playing, scaleAnim]);

  const play = () => {
    if (!film) return;
    stop();
    setPlaying(true);
    setPickedWord(null);
    startRef.current = Date.now();
    spokenRef.current = -1;
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      if (elapsed >= filmDurationMs(film)) {
        stop();
        if (!sessionRecordedRef.current) {
          sessionRecordedRef.current = true;
          if (onSession) onSession();
          if (onScheduleWords) onScheduleWords(filmWordIds(film));
        }
        return;
      }
      const at = filmLineAt(film, elapsed);
      if (!at) return;
      setFlatIdx(at.flatIndex);
      if (at.flatIndex !== spokenRef.current) {
        spokenRef.current = at.flatIndex;
        speakHanzi(filmLines(film)[at.flatIndex].line.zh);
      }
    }, 200);
  };

  const head = (title, backFn) => (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={backFn}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  if (!film) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(t(lang, 'filmTitle'), onBack)}
        <Text style={styles.note}>{t(lang, 'filmNote')}</Text>
        {FILMS.map((f) => (
          <TouchableOpacity
            key={f.id}
            style={styles.card}
            onPress={() => { setFilm(f); sessionRecordedRef.current = false; setFlatIdx(-1); setPickedWord(null); }}
          >
            <Text style={styles.cardName}>🎬 {filmTitle(f, lang)}</Text>
            <Text style={styles.cardMeta}>
              {t(lang, 'sentenceCounter', { i: filmLines(f).length, n: filmLines(f).length })}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  const flat = filmLines(film);
  const current = flatIdx >= 0 && flatIdx < flat.length ? flat[flatIdx] : flat[0];
  const tokens = tokenizeLine(current.line.zh, VOCAB);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head(filmTitle(film, lang), () => { stop(); setFilm(null); })}
      <Text style={styles.note}>{t(lang, 'filmNote')}</Text>

      <View style={styles.stage}>
        <Animated.View style={{ transform: [{ scale: playing ? scaleAnim : 1 }] }}>
          <Illustration icon={current.icon} size={180} />
        </Animated.View>
        <View style={styles.subtitleBox}>
          <View style={styles.tokenRow}>
            {tokens.map((tok, i) => (
              <TouchableOpacity
                key={i}
                disabled={!tok.wordId}
                onPress={() => {
                  const w = wordById[tok.wordId];
                  if (w) { setPickedWord(w); speakHanzi(w.hanzi); }
                }}
              >
                <Text style={[styles.token, tok.wordId && styles.tokenWord]}>
                  {displayHanzi(tok.text, script)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.pinyin}>{current.line.pinyin}</Text>
          <Text style={styles.trans}>{filmLineText(current.line, lang)}</Text>
        </View>
      </View>

      <Text style={styles.tapHint}>{t(lang, 'filmTapWord')}</Text>
      {pickedWord ? (
        <View style={styles.wordBox}>
          <Text style={styles.wordHanzi}>
            {displayHanzi(pickedWord.hanzi, script)} <Text style={styles.wordPinyin}>{pickedWord.pinyin}</Text>
          </Text>
          <Text style={styles.wordMeaning}>{meaningOf(pickedWord, lang)}</Text>
        </View>
      ) : null}

      {!playing ? (
        <TouchableOpacity style={styles.btn} onPress={play}>
          <Text style={styles.btnText}>{t(lang, 'songPlay')}</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={stop}>
          <Text style={styles.btnText}>{t(lang, 'songStop')}</Text>
        </TouchableOpacity>
      )}

      <View style={styles.linesCard}>
        {flat.map((x, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.lineBox, i === flatIdx && styles.lineBoxOn]}
            onPress={() => speakHanzi(x.line.zh)}
          >
            <Text style={[styles.lineZh, i === flatIdx && styles.lineZhOn]}>{displayHanzi(x.line.zh, script)}</Text>
            <Text style={styles.lineTrans}>{filmLineText(x.line, lang)}</Text>
          </TouchableOpacity>
        ))}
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
  note: { fontSize: 13, color: COLORS.muted, marginBottom: 12, lineHeight: 19 },
  card: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12 },
  cardName: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  cardMeta: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  stage: {
    backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, alignItems: 'center', marginBottom: 12,
  },
  subtitleBox: { alignItems: 'center', marginTop: 12 },
  tokenRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  token: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  tokenWord: { color: COLORS.brown, textDecorationLine: 'underline' },
  pinyin: { fontSize: 16, color: COLORS.accent, marginTop: 6 },
  trans: { fontSize: 16, color: COLORS.text, marginTop: 4, textAlign: 'center' },
  tapHint: { fontSize: 13, color: COLORS.muted, textAlign: 'center', marginBottom: 8 },
  wordBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, alignItems: 'center', marginBottom: 12,
  },
  wordHanzi: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  wordPinyin: { fontSize: 15, color: COLORS.accent, fontWeight: 'normal' },
  wordMeaning: { fontSize: 16, color: COLORS.text, marginTop: 4 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13, alignItems: 'center', marginBottom: 14 },
  btnStop: { backgroundColor: COLORS.bad },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  linesCard: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 14 },
  lineBox: { borderRadius: 12, paddingVertical: 8, paddingHorizontal: 12, marginBottom: 4 },
  lineBoxOn: { backgroundColor: COLORS.accentSoft },
  lineZh: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  lineZhOn: { color: COLORS.accent },
  lineTrans: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
});
