import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';

// Lớp ăn mừng toàn màn hình (v1.32): thẻ bật nảy + giấy màu rơi khi lên cấp,
// đạt mục tiêu ngày hoặc xong hết nhiệm vụ ngày. Chạm để đóng, tự đóng sau 2,4 giây.
const CONFETTI_COLORS = ['#FFAB2E', '#2FA84F', '#FF6B57', '#4A90D9', '#B57EDC', '#FFD93D'];
const PIECES = 26;

export default function Celebration({ visible, title, subtitle, onDone }) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const fall = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) return undefined;
    scale.setValue(0.6);
    fall.setValue(0);
    Animated.spring(scale, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }).start();
    Animated.timing(fall, { toValue: 1, duration: 2000, useNativeDriver: true }).start();
    const timer = setTimeout(() => { if (onDone) onDone(); }, 2400);
    return () => clearTimeout(timer);
  }, [visible, scale, fall, onDone]);

  if (!visible) return null;

  const pieces = [];
  for (let i = 0; i < PIECES; i++) {
    const left = (i * 37) % 100;
    const delay = (i % 7) / 7;
    const translateY = fall.interpolate({
      inputRange: [delay, 1],
      outputRange: [-40, 640],
      extrapolate: 'clamp',
    });
    const rotate = fall.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', (i % 2 === 0 ? 360 : -360) + 'deg'],
    });
    pieces.push(
      <Animated.View
        key={i}
        style={[
          styles.piece,
          {
            left: left + '%',
            backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            transform: [{ translateY }, { rotate }],
          },
        ]}
      />,
    );
  }

  return (
    <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onDone}>
      {pieces}
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(59,42,26,0.45)',
    alignItems: 'center', justifyContent: 'center', zIndex: 50,
  },
  piece: { position: 'absolute', top: 0, width: 10, height: 16, borderRadius: 3 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 22, padding: 26,
    alignItems: 'center', maxWidth: '84%', borderWidth: 2, borderColor: COLORS.accent,
  },
  emoji: { fontSize: 44 },
  title: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 8 },
  subtitle: { fontSize: 15, color: COLORS.text, textAlign: 'center', marginTop: 6, lineHeight: 21 },
});
