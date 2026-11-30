import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Path, Rect } from 'react-native-svg';
import { strokeCount, isCorrectNextStroke, isStrokeComplete } from '../data/strokes';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';

// Khung tập viết dùng chung (trong bài học theo bước): chạm các nét theo đúng thứ tự.
export default function StrokePad({ char, lang }) {
  const total = strokeCount(char);
  const [doneCount, setDoneCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrongIdx, setWrongIdx] = useState(-1);
  const complete = isStrokeComplete(char, doneCount);

  useEffect(() => {
    setDoneCount(0);
    setMistakes(0);
    setWrongIdx(-1);
  }, [char.id]);

  const tapStroke = (idx) => {
    if (complete || idx < doneCount) return;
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
    if (idx < doneCount) return COLORS.brownDark;
    if (idx === wrongIdx) return COLORS.bad;
    return '#CBB894';
  };

  return (
    <View style={styles.wrap}>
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
        {char.strokes.map((d, idx) => (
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
        ))}
      </Svg>
      <Text style={styles.counter}>
        {complete ? t(lang, 'strokeAllDone') : t(lang, 'strokeCounter', { i: doneCount, n: total })}
      </Text>
      <Text style={styles.hint}>{t(lang, 'strokeTapHint')}</Text>
      <Text style={styles.mistakes}>{t(lang, 'strokeMistakes', { n: mistakes })}</Text>
      {wrongIdx >= 0 ? <Text style={styles.wrong}>{t(lang, 'strokeWrong')}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingVertical: 8 },
  counter: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10 },
  hint: { fontSize: 14, color: COLORS.muted, marginTop: 4, textAlign: 'center' },
  mistakes: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  wrong: { fontSize: 15, color: COLORS.bad, fontWeight: 'bold', marginTop: 6 },
});
