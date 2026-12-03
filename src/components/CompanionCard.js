import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';
import { COLORS } from '../theme';
import { t } from '../i18n';
import { todayStr } from '../data/srs';
import { currentStreak, dayStats, isActiveDay } from '../data/activity';
import { xpFromActivity, xpProgress, companionStage, companionMood, questsStatus } from '../data/xp';

// Linh vật đồng hành "Bảo Bảo" — gấu trúc tự vẽ nguyên bản bằng SVG (v1.32).
// Lớn dần theo cấp XP, biểu cảm theo tâm trạng (chuỗi ngày học + hôm nay đã học chưa).
// Thẻ hiển thị: cấp + thanh XP + chuỗi ngày + nhiệm vụ ngày.

function Panda({ size, mood, stage }) {
  const s = size || 84;
  // Miệng theo tâm trạng: excited cười to, happy cười, waiting miệng nhỏ, sleepy mắt nhắm.
  const mouth = mood === 'excited'
    ? 'M 38 62 Q 50 74 62 62'
    : mood === 'happy'
      ? 'M 40 62 Q 50 70 60 62'
      : 'M 44 63 Q 50 67 56 63';
  const eyesClosed = mood === 'sleepy';
  return (
    <Svg width={s} height={s} viewBox="0 0 100 100">
      {/* tai */}
      <Circle cx="24" cy="26" r="13" fill="#3B2A1A" />
      <Circle cx="76" cy="26" r="13" fill="#3B2A1A" />
      <Circle cx="24" cy="26" r="6" fill="#8A7460" />
      <Circle cx="76" cy="26" r="6" fill="#8A7460" />
      {/* đầu */}
      <Circle cx="50" cy="54" r="36" fill="#FFFFFF" stroke="#EAD9C2" strokeWidth="2" />
      {/* vệt mắt */}
      <Ellipse cx="36" cy="50" rx="8" ry="11" fill="#3B2A1A" transform="rotate(-18 36 50)" />
      <Ellipse cx="64" cy="50" rx="8" ry="11" fill="#3B2A1A" transform="rotate(18 64 50)" />
      {eyesClosed ? (
        <>
          <Path d="M 31 50 Q 36 54 41 50" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <Path d="M 59 50 Q 64 54 69 50" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <Circle cx="36" cy="49" r="3.4" fill="#FFFFFF" />
          <Circle cx="64" cy="49" r="3.4" fill="#FFFFFF" />
        </>
      )}
      {/* mũi + miệng */}
      <Ellipse cx="50" cy="59" rx="4" ry="2.8" fill="#3B2A1A" />
      <Path d={mouth} stroke="#3B2A1A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* má hồng */}
      <Circle cx="27" cy="63" r="4.5" fill="#FFAE9A" opacity="0.8" />
      <Circle cx="73" cy="63" r="4.5" fill="#FFAE9A" opacity="0.8" />
      {/* khăn cam + huy hiệu sao (dấu ấn riêng của app) — hiện từ giai đoạn 1 */}
      {stage >= 1 ? (
        <>
          <Path d="M 30 84 Q 50 94 70 84 L 66 96 Q 50 102 34 96 Z" fill="#FFAB2E" />
          <Path d="M 50 88 l 1.8 3.6 4 0.6 -2.9 2.8 0.7 4 -3.6 -1.9 -3.6 1.9 0.7 -4 -2.9 -2.8 4 -0.6 Z" fill="#FFF3D6" />
        </>
      ) : null}
      {/* mũ tốt nghiệp ở giai đoạn trưởng thành */}
      {stage >= 4 ? (
        <>
          <Path d="M 28 24 L 50 14 L 72 24 L 50 34 Z" fill="#4A2C17" />
          <Path d="M 72 24 L 72 36" stroke="#FFAB2E" strokeWidth="2.4" strokeLinecap="round" />
          <Circle cx="72" cy="38" r="2.6" fill="#FFAB2E" />
        </>
      ) : null}
    </Svg>
  );
}

const QUEST_KEY = {
  words: 'questWords',
  answers: 'questAnswers',
  correct: 'questCorrect',
  sessions: 'questSessions',
};

export default function CompanionCard({ lang, activity }) {
  const today = todayStr();
  const xp = xpFromActivity(activity);
  const prog = xpProgress(xp);
  const stage = companionStage(prog.level);
  const streak = currentStreak(activity, today);
  const studiedToday = isActiveDay(dayStats(activity, today));
  const mood = companionMood(streak, studiedToday);
  const quests = questsStatus(activity, today);
  const questsDone = quests.filter((q) => q.done).length;

  // Thanh XP chạy mượt khi XP tăng.
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: prog.ratio, duration: 700, useNativeDriver: false }).start();
  }, [prog.ratio, anim]);
  const barWidth = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  // Linh vật nhún nhẹ khi đang vui.
  const bounce = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (mood !== 'excited' && mood !== 'happy') return undefined;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, { toValue: -4, duration: 450, useNativeDriver: true }),
        Animated.timing(bounce, { toValue: 0, duration: 450, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [mood, bounce]);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Animated.View style={{ transform: [{ translateY: bounce }] }}>
          <Panda size={84} mood={mood} stage={stage} />
        </Animated.View>
        <View style={styles.mid}>
          <Text style={styles.name}>{t(lang, 'companionName')} · {t(lang, 'companionStage' + stage)}</Text>
          <Text style={styles.level}>{t(lang, 'companionLevel', { n: prog.level })} · {t(lang, 'companionXp', { n: prog.total })}</Text>
          <View style={styles.barBg}>
            <Animated.View style={[styles.barFill, { width: barWidth }]} />
          </View>
          <Text style={styles.next}>{t(lang, 'companionNext', { cur: prog.cur, need: prog.need })}</Text>
          <Text style={styles.mood}>{t(lang, 'companionMood' + mood.charAt(0).toUpperCase() + mood.slice(1))}</Text>
        </View>
      </View>
      <Text style={styles.questTitle}>{t(lang, 'questTitle', { done: questsDone, total: quests.length })}</Text>
      {quests.map((q) => (
        <View key={q.id} style={styles.questRow}>
          <Text style={styles.questMark}>{q.done ? '✅' : '⬜'}</Text>
          <View style={styles.questMid}>
            <Text style={[styles.questText, q.done && styles.questDone]}>
              {t(lang, QUEST_KEY[q.type], { n: q.target })} ({q.progress}/{q.target}) · +{q.xp} XP
            </Text>
            <View style={styles.qBarBg}>
              <View style={[styles.qBarFill, { width: Math.round(q.ratio * 100) + '%' }]} />
            </View>
          </View>
        </View>
      ))}
      {questsDone === quests.length && quests.length > 0 ? (
        <Text style={styles.allDone}>{t(lang, 'questAllDone')}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 12,
  },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  mid: { flex: 1, marginLeft: 12 },
  name: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold' },
  level: { fontSize: 14, color: COLORS.accent, fontWeight: 'bold', marginTop: 2 },
  barBg: { height: 10, backgroundColor: COLORS.accentSoft, borderRadius: 999, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: COLORS.accent, borderRadius: 999 },
  next: { fontSize: 12, color: COLORS.muted, marginTop: 4 },
  mood: { fontSize: 13, color: COLORS.text, marginTop: 2 },
  questTitle: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 12 },
  questRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  questMark: { fontSize: 16, marginRight: 8 },
  questMid: { flex: 1 },
  questText: { fontSize: 13, color: COLORS.text },
  questDone: { color: COLORS.ok, fontWeight: 'bold' },
  qBarBg: { height: 6, backgroundColor: COLORS.accentSoft, borderRadius: 999, marginTop: 4, overflow: 'hidden' },
  qBarFill: { height: 6, backgroundColor: COLORS.ok, borderRadius: 999 },
  allDone: { fontSize: 14, color: COLORS.ok, fontWeight: 'bold', marginTop: 10 },
});
