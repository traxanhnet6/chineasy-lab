import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Audio } from 'expo-av';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { scoreSpeaking, scoreTranscript } from '../data/speaking';
import { asrSupported, requestAsrPermissions, recognizeOnce, stopAsr } from '../asr';
import { t } from '../i18n';

// Luyện nói gọn dùng chung (Thẻ chữ + Vòng học): nghe mẫu → nói → máy chấm điểm.
// Thiết bị hỗ trợ ASR tiếng Trung (src/asr.js): chấm theo chữ nhận diện được.
// Không hỗ trợ: ghi âm rồi chấm tham khảo theo thời lượng + âm lượng như trước.
// Props: hanzi, pinyin, lang, onScore(score) — gọi khi chấm xong một lần nói.
export default function SpeakPractice({ hanzi, pinyin, lang, onScore }) {
  const [recording, setRecording] = useState(null);
  const [sound, setSound] = useState(null);
  const [result, setResult] = useState(null); // {score, grade, transcript?}
  const [denied, setDenied] = useState(false);
  const [listening, setListening] = useState(false);
  const [asrFailed, setAsrFailed] = useState(false);
  const samplesRef = useRef([]);
  const startRef = useRef(0);
  const canAsr = asrSupported();

  useEffect(() => () => {
    if (recording) recording.stopAndUnloadAsync().catch(() => {});
    if (sound) sound.unloadAsync().catch(() => {});
    stopAsr();
  }, []);

  useEffect(() => {
    setResult(null);
    setDenied(false);
    setAsrFailed(false);
    stopAsr();
    setListening(false);
    if (sound) { sound.unloadAsync().catch(() => {}); setSound(null); }
  }, [hanzi]);

  const startAsr = async () => {
    setAsrFailed(false);
    setResult(null);
    const ok = await requestAsrPermissions();
    if (!ok) { setDenied(true); return; }
    setListening(true);
    try {
      const { transcript } = await recognizeOnce({ lang: 'zh-CN', timeoutMs: 10000 });
      const scored = scoreTranscript(hanzi, transcript);
      setResult({ score: scored.score, grade: scored.grade, transcript });
      if (onScore) onScore(scored.score);
    } catch (e) {
      if (e && e.code === 'not-allowed') setDenied(true);
      else setAsrFailed(true);
    } finally {
      setListening(false);
    }
  };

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
        {canAsr ? (
          listening ? (
            <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={() => { stopAsr(); setListening(false); }}>
              <Text style={styles.btnText}>{t(lang, 'asrListening')}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={[styles.btn, styles.btnRec]} onPress={startAsr}>
              <Text style={styles.btnText}>{t(lang, 'asrSpeak')}</Text>
            </TouchableOpacity>
          )
        ) : null}
        {recording ? (
          <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={stopRecording}>
            <Text style={styles.btnText}>{t(lang, 'ccStop')}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.btn, canAsr ? styles.btnGhost : styles.btnRec]} onPress={startRecording}>
            <Text style={styles.btnText}>{t(lang, 'ccRecord')}</Text>
          </TouchableOpacity>
        )}
        {sound ? (
          <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={playMine}>
            <Text style={styles.btnText}>{t(lang, 'ccPlayMine')}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      {canAsr ? <Text style={styles.hint}>{t(lang, 'asrNote')}</Text> : null}
      {denied ? <Text style={styles.denied}>{t(lang, 'ccMicDenied')}</Text> : null}
      {asrFailed ? <Text style={styles.denied}>{t(lang, 'asrFailed')}</Text> : null}
      {result && result.transcript ? (
        <Text style={styles.heard}>{t(lang, 'asrHeard', { text: result.transcript })}</Text>
      ) : null}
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
  heard: { fontSize: 14, color: COLORS.brownDark, marginTop: 8 },
  score: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10 },
});
