import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Line, Path, Rect } from 'react-native-svg';
import { VOCAB } from '../data/vocab';
import { STROKE_CHARS, strokeCount, isCorrectNextStroke, isStrokeComplete } from '../data/strokes';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Luyện viết nét chữ: 2 chế độ — "Xem nét" (nét hiện theo thứ tự, có tự chạy)
// và "Tập viết" (chạm các nét theo đúng thứ tự, chạm sai bị đếm lỗi).
export default function StrokeScreen({ lang, script, onBack }) {
  const [charId, setCharId] = useState(STROKE_CHARS[0].id);
  const [mode, setMode] = useState('watch'); // 'watch' | 'practice'
  const [step, setStep] = useState(0); // watch: số nét đã hiện
  const [playing, setPlaying] = useState(false);
  const [doneCount, setDoneCount] = useState(0); // practice: số nét đã viết đúng
  const [mistakes, setMistakes] = useState(0);
  const [wrongIdx, setWrongIdx] = useState(-1);
  const timerRef = useRef(null);

  const char = useMemo(
    () => STROKE_CHARS.find((c) => c.id === charId) || STROKE_CHARS[0],
    [charId]
  );
  const total = strokeCount(char);
  const word = char.wordId ? wordById[char.wordId] : null;
  const meaning = word ? meaningOf(word, lang) : (lang === 'en' ? char.en : char.vi);
  const complete = mode === 'practice' && isStrokeComplete(char, doneCount);

  const resetFor = (id) => {
    setCharId(id);
    setStep(0);
    setPlaying(false);
    setDoneCount(0);
    setMistakes(0);
    setWrongIdx(-1);
  };

  useEffect(() => {
    if (!playing) return undefined;
    timerRef.current = setInterval(() => {
      setStep((s) => {
        if (s >= total) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 900);
    return () => clearInterval(timerRef.current);
  }, [playing, total]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const tapStroke = (idx) => {
    if (mode !== 'practice' || complete) return;
    if (idx < doneCount) return;
    if (isCorrectNextStroke(doneCount, idx)) {
      setDoneCount(doneCount + 1);
      setWrongIdx(-1);
      if (doneCount + 1 >= total) speakHanzi(char.hanzi);
    } else {
      setMistakes((m) => m + 1);
      setWrongIdx(idx);
      setTimeout(() => setWrongIdx(-1), 700);
    }
  };

  const strokeColor = (idx) => {
    if (mode === 'watch') {
      if (idx < step - 1) return COLORS.brownDark;
      if (idx === step - 1) return COLORS.accent;
      return '#E8DCC8';
    }
    if (idx < doneCount) return COLORS.brownDark;
    if (idx === wrongIdx) return COLORS.bad;
    return '#CBB894';
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'strokesTitle')}</Text>
      </View>

      <Text style={styles.pickLabel}>{t(lang, 'strokePickChar')}</Text>
      <View style={styles.charGrid}>
        {STROKE_CHARS.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={[styles.charChip, c.id === charId && styles.charChipOn]}
            onPress={() => resetFor(c.id)}
          >
            <Text style={[styles.charChipText, c.id === charId && styles.charChipTextOn]}>{displayHanzi(c.hanzi, script)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.modeRow}>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'watch' && styles.modeBtnOn]}
          onPress={() => { setMode('watch'); setPlaying(false); }}
        >
          <Text style={[styles.modeText, mode === 'watch' && styles.modeTextOn]}>{t(lang, 'strokeWatch')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'practice' && styles.modeBtnOn]}
          onPress={() => { setMode('practice'); setPlaying(false); setDoneCount(0); setMistakes(0); }}
        >
          <Text style={[styles.modeText, mode === 'practice' && styles.modeTextOn]}>{t(lang, 'strokePractice')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.board}>
        <Svg width={260} height={260} viewBox="0 0 100 100">
          <Rect x="2" y="2" width="96" height="96" rx="4" fill="#FFFDF6" stroke={COLORS.border} strokeWidth="1.6" />
          <Line x1="50" y1="2" x2="50" y2="98" stroke="#EFE3CC" strokeWidth="1.2" strokeDasharray="3 3" />
          <Line x1="2" y1="50" x2="98" y2="50" stroke="#EFE3CC" strokeWidth="1.2" strokeDasharray="3 3" />
          {char.strokes.map((d, idx) => (
            <Path
              key={'s' + idx}
              d={d}
              fill="none"
              stroke={strokeColor(idx)}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          {mode === 'practice'
            ? char.strokes.map((d, idx) => (
              <Path
                key={'h' + idx}
                d={d}
                fill="none"
                stroke="rgba(0,0,0,0.01)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
                onPress={() => tapStroke(idx)}
              />
            ))
            : null}
        </Svg>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.charInfo}>{displayHanzi(char.hanzi, script)} · {char.pinyin} · {meaning}</Text>
        <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(char.hanzi)}>
          <Text style={styles.listenText}>{t(lang, 'listen')}</Text>
        </TouchableOpacity>
      </View>

      {mode === 'watch' ? (
        <View>
          <Text style={styles.counter}>{t(lang, 'strokeCounter', { i: step, n: total })}</Text>
          <View style={styles.btnRow}>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => { setPlaying(false); setStep((s) => Math.max(0, s - 1)); }}
            >
              <Text style={styles.btnText}>{t(lang, 'prev')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnMain]}
              onPress={() => {
                if (playing) { setPlaying(false); return; }
                if (step >= total) setStep(0);
                setPlaying(true);
              }}
            >
              <Text style={styles.btnText}>{playing ? t(lang, 'strokeStop') : t(lang, 'strokePlay')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => { setPlaying(false); setStep((s) => Math.min(total, s + 1)); }}
            >
              <Text style={styles.btnText}>{t(lang, 'next')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View>
          <Text style={styles.counter}>
            {complete
              ? t(lang, 'strokeAllDone')
              : t(lang, 'strokeCounter', { i: doneCount, n: total })}
          </Text>
          <Text style={styles.hint}>{t(lang, 'strokeTapHint')}</Text>
          <Text style={styles.mistakes}>{t(lang, 'strokeMistakes', { n: mistakes })}</Text>
          {wrongIdx >= 0 ? <Text style={styles.wrong}>{t(lang, 'strokeWrong')}</Text> : null}
          <TouchableOpacity
            style={[styles.btn, styles.btnMain, styles.againBtn]}
            onPress={() => { setDoneCount(0); setMistakes(0); setWrongIdx(-1); }}
          >
            <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
          </TouchableOpacity>
        </View>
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
  pickLabel: { fontSize: 15, color: COLORS.muted, marginBottom: 8 },
  charGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  charChip: {
    width: 46, height: 46, borderRadius: 12, backgroundColor: COLORS.card,
    borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center',
  },
  charChipOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  charChipText: { fontSize: 22, color: COLORS.text },
  charChipTextOn: { color: COLORS.brown, fontWeight: 'bold' },
  modeRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  modeBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center',
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
  },
  modeBtnOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  modeText: { fontSize: 15, color: COLORS.muted },
  modeTextOn: { color: COLORS.brown, fontWeight: 'bold' },
  board: { alignItems: 'center', marginBottom: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  charInfo: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  listenBtn: { backgroundColor: COLORS.brown, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  listenText: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' },
  counter: { fontSize: 17, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  hint: { fontSize: 14, color: COLORS.muted, textAlign: 'center' },
  mistakes: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginTop: 4 },
  wrong: { fontSize: 14, color: COLORS.bad, textAlign: 'center', marginTop: 4 },
  btnRow: { flexDirection: 'row', gap: 10 },
  btn: {
    flex: 1, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 11, alignItems: 'center',
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  btnText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  againBtn: { marginTop: 12 },
});
