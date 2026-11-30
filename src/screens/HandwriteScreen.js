import React, { useMemo, useRef, useState } from 'react';
import { PanResponder, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Line, Path, Polyline, Rect } from 'react-native-svg';
import { handwritingChars, scoreHandwriting } from '../data/handwriting';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

const BOARD = 280; // px trên màn hình, khung logic 100×100

// Nhận diện chữ viết tay: người học vẽ từng nét lên khung, app chấm độ giống nét mẫu
// ngay trên máy (không phải AI nhận diện chữ — chấm tham khảo).
export default function HandwriteScreen({ lang, script, onBack }) {
  const chars = useMemo(() => handwritingChars(), []);
  const [charId, setCharId] = useState(chars[0].id);
  const char = chars.find((c) => c.id === charId) || chars[0];
  const [strokes, setStrokes] = useState([]); // mảng nét, mỗi nét là mảng điểm {x,y} trong khung 100×100
  const [current, setCurrent] = useState([]);
  const [result, setResult] = useState(null);
  const currentRef = useRef([]);

  const toBoard = (x, y) => ({
    x: Math.max(0, Math.min(100, (x / BOARD) * 100)),
    y: Math.max(0, Math.min(100, (y / BOARD) * 100)),
  });

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => {
        const p = toBoard(e.nativeEvent.locationX, e.nativeEvent.locationY);
        currentRef.current = [p];
        setCurrent([p]);
      },
      onPanResponderMove: (e) => {
        const p = toBoard(e.nativeEvent.locationX, e.nativeEvent.locationY);
        currentRef.current = currentRef.current.concat([p]);
        setCurrent(currentRef.current.slice());
      },
      onPanResponderRelease: () => {
        if (currentRef.current.length > 1) {
          setStrokes((prev) => prev.concat([currentRef.current.slice()]));
        }
        currentRef.current = [];
        setCurrent([]);
        setResult(null);
      },
    })
  ).current;

  const clearAll = () => { setStrokes([]); setCurrent([]); setResult(null); };
  const pickChar = (id) => { setCharId(id); clearAll(); };

  const check = () => {
    const r = scoreHandwriting(char, strokes);
    setResult(r);
    if (r.score >= 65) speakHanzi(char.hanzi);
  };

  const gradeKey = !result ? null
    : result.grade === 'great' ? 'speakGradeGreat'
    : result.grade === 'good' ? 'speakGradeGood'
    : result.grade === 'ok' ? 'speakGradeOk'
    : 'speakGradeRetry';

  const pointsStr = (pts) => pts.map((p) => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'handwriteTitle')}</Text>
      </View>

      <Text style={styles.pickLabel}>{t(lang, 'handwritePick')}</Text>
      <View style={styles.charGrid}>
        {chars.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={[styles.charChip, c.id === charId && styles.charChipOn]}
            onPress={() => pickChar(c.id)}
          >
            <Text style={[styles.charChipText, c.id === charId && styles.charChipTextOn]}>{displayHanzi(c.hanzi, script)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.boardWrap}>
        <View style={styles.board} {...pan.panHandlers}>
          <Svg width={BOARD} height={BOARD} viewBox="0 0 100 100">
            <Rect x="1" y="1" width="98" height="98" rx="3" fill="#FFFDF6" stroke={COLORS.border} strokeWidth="1.4" />
            <Line x1="50" y1="1" x2="50" y2="99" stroke="#EFE3CC" strokeWidth="1" strokeDasharray="3 3" />
            <Line x1="1" y1="50" x2="99" y2="50" stroke="#EFE3CC" strokeWidth="1" strokeDasharray="3 3" />
            {char.strokes.map((d, idx) => (
              <Path key={'m' + idx} d={d} fill="none" stroke="#E8DCC8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {strokes.map((pts, idx) => (
              <Polyline key={'u' + idx} points={pointsStr(pts)} fill="none" stroke={COLORS.brownDark} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {current.length > 1 ? (
              <Polyline points={pointsStr(current)} fill="none" stroke={COLORS.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
          </Svg>
        </View>
      </View>

      <Text style={styles.charInfo}>
        {displayHanzi(char.hanzi, script)} · {char.pinyin} · {lang === 'en' ? char.en : char.vi}
      </Text>
      <Text style={styles.counter}>
        {t(lang, 'handwriteStrokes', { n: strokes.length, total: char.strokes.length })}
      </Text>
      <Text style={styles.note}>{t(lang, 'handwriteNote')}</Text>

      {result ? (
        <View style={styles.resultBox}>
          <Text style={styles.scoreText}>{t(lang, 'handwriteScore', { n: result.score })}</Text>
          <Text style={styles.gradeText}>{t(lang, gradeKey)}</Text>
        </View>
      ) : null}

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.btnAlt} onPress={clearAll}>
          <Text style={styles.btnText}>{t(lang, 'handwriteClear')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={check}>
          <Text style={styles.btnText}>{t(lang, 'handwriteCheck')}</Text>
        </TouchableOpacity>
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
  pickLabel: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginBottom: 8 },
  charGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  charChip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  charChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  charChipText: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  charChipTextOn: { color: '#FFFFFF' },
  boardWrap: { alignItems: 'center' },
  board: { width: BOARD, height: BOARD, borderRadius: 8 },
  charInfo: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 12 },
  counter: { fontSize: 15, color: COLORS.muted, textAlign: 'center', marginTop: 6 },
  note: { fontSize: 13, color: COLORS.muted, textAlign: 'center', marginTop: 6, lineHeight: 19 },
  resultBox: { alignItems: 'center', marginTop: 10 },
  scoreText: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold' },
  gradeText: { fontSize: 16, color: COLORS.text, marginTop: 4 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btn: { flex: 1, backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  btnAlt: { flex: 1, backgroundColor: COLORS.muted, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
