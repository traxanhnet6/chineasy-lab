import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Svg, { Path, Circle, Ellipse, Rect, Text as SvgText } from 'react-native-svg';
import { COLORS } from '../theme';

// Hoạt hình miệng/lưỡi nhìn nghiêng (SVG tự vẽ): lưỡi đổi vị trí theo nhóm âm,
// môi khép/mở theo âm môi, vệt hơi bay ra với âm bật hơi. Chuyển động nhẹ lặp lại.
const TONGUE_PATHS = {
  // Lưỡi nằm thấp, môi khép (âm môi)
  labial: 'M28 78 Q60 66 96 72 Q112 75 118 82 L118 92 L28 92 Z',
  // Đầu lưỡi chạm lợi trên
  alveolar: 'M28 78 Q46 58 62 52 Q96 46 118 60 L118 92 L28 92 Z',
  // Cuống lưỡi nâng phía sau
  velar: 'M28 82 Q66 78 88 62 Q106 50 118 58 L118 92 L28 92 Z',
  // Mặt lưỡi nâng sát vòm trước
  palatal: 'M28 78 Q58 54 84 52 Q106 52 118 62 L118 92 L28 92 Z',
  // Đầu lưỡi uốn ngược chạm vòm sau
  retroflex: 'M28 80 Q50 62 66 58 Q84 54 92 42 Q98 34 104 40 Q110 46 112 58 L118 92 L28 92 Z',
  // Đầu lưỡi chạm răng trên
  dental: 'M28 78 Q42 56 54 50 Q90 44 118 58 L118 92 L28 92 Z',
  // Lưỡi thả lỏng giữa miệng (vận mẫu)
  vowel: 'M28 82 Q70 72 118 76 L118 92 L28 92 Z',
};

export default function PinyinMouth({ tongue, aspirated, size }) {
  const s = size || 220;
  const bob = useRef(new Animated.Value(0)).current;
  const puff = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [bob]);

  useEffect(() => {
    if (!aspirated) return undefined;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(puff, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(puff, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [aspirated, puff]);

  const tonguePath = TONGUE_PATHS[tongue] || TONGUE_PATHS.vowel;
  const isLabial = tongue === 'labial';
  const lipGap = isLabial ? 3 : 10;

  return (
    <View style={styles.wrap}>
      <Animated.View
        style={{
          transform: [{ translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) }],
        }}
      >
        <Svg width={s} height={s * 0.72} viewBox="0 0 140 100">
          {/* đầu nhìn nghiêng */}
          <Path d="M14 8 Q8 50 20 96 L120 96 Q134 50 126 8 Z" fill="#FFE3C2" stroke={COLORS.brown} strokeWidth={2} />
          {/* vòm miệng */}
          <Path d="M30 34 Q70 22 112 34" fill="none" stroke={COLORS.brown} strokeWidth={3} />
          {/* răng trên */}
          <Rect x={26} y={34} width={10} height={12} rx={2} fill="#FFFFFF" stroke={COLORS.brown} />
          {/* răng dưới */}
          <Rect x={26} y={70} width={10} height={10} rx={2} fill="#FFFFFF" stroke={COLORS.brown} />
          {/* lưỡi */}
          <Path d={tonguePath} fill="#F28B82" stroke="#C7504A" strokeWidth={2} />
          {/* môi trên/dưới */}
          <Ellipse cx={18} cy={52 - lipGap / 2} rx={7} ry={5} fill="#E57373" stroke={COLORS.brown} />
          <Ellipse cx={18} cy={52 + lipGap / 2} rx={7} ry={5} fill="#E57373" stroke={COLORS.brown} />
          {/* mắt */}
          <Circle cx={104} cy={30} r={3.5} fill={COLORS.brownDark} />
          <SvgText x={70} y={99} fontSize={0} fill="none">.</SvgText>
        </Svg>
      </Animated.View>
      {aspirated ? (
        <Animated.View
          style={[
            styles.puff,
            {
              opacity: puff.interpolate({ inputRange: [0, 1], outputRange: [0.15, 0.85] }),
              transform: [{ translateX: puff.interpolate({ inputRange: [0, 1], outputRange: [0, -14] }) }],
            },
          ]}
        >
          <Svg width={34} height={26} viewBox="0 0 34 26">
            <Path d="M32 6 Q16 4 4 10 M32 13 Q14 13 2 16 M32 20 Q18 22 6 24" stroke={COLORS.blue} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          </Svg>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  puff: { position: 'absolute', left: 2, top: '42%' },
});
