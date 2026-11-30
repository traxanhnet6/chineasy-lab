import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Audio } from 'expo-av';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { scoreSpeaking } from '../data/speaking';
import { t } from '../i18n';

// Luyện nói gọn dùng chung (Thẻ chữ + Vòng học): nghe mẫu → ghi âm → máy chấm điểm
// tham khảo theo thời lượng + âm lượng (không nhận diện giọng nói thật).
// Props: hanzi, pinyin, lang, onScore(score) — gọi khi chấm xong một lần nói.
export default function SpeakPractice({ hanzi, pinyin, lang, onScore }) {
  const [recording, setRecording] = useState(null);
  const [sound, setSound] = useState(null);
  const [result, setResult] = useState(null); // {score, grade}
  const [denied, setDenied] = useState(false);
  const samplesRef = useRef([]);
  const startRef = useRef(0);

  useEffect(() => () => {
    if (recording) recording.stopAndUnloadAsync().catch(() => {});
    if (sound) sound.unloadAsync().catch(() => {});
  }, []);

  useEffect(() => {
    setResult(null);
    setDenied(false);
    if (sound) { sound.unloadAsync().catch(() => {}); setSound(null); }
  }, [hanzi]);

  const startRecording = async () => {
    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) { setDenied(true); return; }
      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
      samplesRef.current = [];
      startRef.current = Date.now();
      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
        (status) => {
          if (status.isRecording && typeof status.metering === 'number') {
            samplesRef.current.push({ t: Date.now() - startRef.current, db: status.metering });
          }
        },
        100
      );
      setRecording(rec);
      setResult(null);
    } catch (e) {
      setDenied(true);
    }
  };

  const stopRecording = async () => {
    if (!recording) return;
    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setRecording(null);
      const samples = samplesRef.current;
      const durationMs = samples.length ? samples[samples.length - 1].t : 0;
      const base = scoreSpeaking({ pinyin }, durationMs, samples.map((s) => s.db));
      setResult({ score: base.score, grade: base.grade });
      if (onScore) onScore(base.score);
      if (uri) {
        const { sound: snd } = await Audio.Sound.createAsync({ uri });
        setSound(snd);
      }
    } catch (e) {
      setRecording(null);
    }
  };

  const playMine = async () => {
    if (!sound) return;
    try { await sound.replayAsync(); } catch (e) {}
  };

  const gradeKey = !result ? null
    : result.grade === 'great' ? 'speakGradeGreat'
    : result.grade === 'good' ? 'speakGradeGood'
    : result.grade === 'ok' ? 'speakGradeOk'
    : 'speakGradeRetry';

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{t(lang, 'ccSpeakTitle')}</Text>
      <Text style={styles.hint}>{t(lang, 'ccSpeakHint')}</Text>
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={() => speakHanzi(hanzi)}>
          <Text style={styles.btnText}>{t(lang, 'speakListenSample')}</Text>
        </TouchableOpacity>
        {recording ? (
          <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={stopRecording}>
            <Text style={styles.btnText}>{t(lang, 'ccStop')}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.btn, styles.btnRec]} onPress={startRecording}>
            <Text style={styles.btnText}>{t(lang, 'ccRecord')}</Text>
          </TouchableOpacity>
        )}
        {sound ? (
          <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={playMine}>
            <Text style={styles.btnText}>{t(lang, 'ccPlayMine')}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      {denied ? <Text style={styles.denied}>{t(lang, 'ccMicDenied')}</Text> : null}
      {result ? (
        <Text style={styles.score}>
          {t(lang, 'ccScore', { n: result.score })} · {t(lang, gradeKey)}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 14, backgroundColor: COLORS.accentSoft, borderRadius: 14, padding: 14 },
  title: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold' },
  hint: { fontSize: 13, color: COLORS.muted, marginTop: 4, lineHeight: 18 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 },
  btnRec: { backgroundColor: COLORS.accent },
  btnStop: { backgroundColor: COLORS.bad },
  btnGhost: { backgroundColor: COLORS.muted },
  btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  denied: { fontSize: 13, color: COLORS.bad, marginTop: 8 },
  score: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10 },
});
