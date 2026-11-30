import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Audio } from 'expo-av';
import { VOCAB } from '../data/vocab';
import { DIALOGS, dialogTitle, dialogLineText } from '../data/dialogs';
import { makeSpeakSession, scoreSpeaking, scoreTranscript, normalizeTranscript, estimateSampleMs, normalizeMeter } from '../data/speaking';
import { asrSupported, requestAsrPermissions, recognizeOnce, stopAsr } from '../asr';
import { wordSyllables } from '../data/extra';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi, speakSlow } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Luyện phát âm theo tình huống (kiểu app mẫu, nội dung tự soạn):
// cảnh minh họa SVG của app (có chuyển động nhẹ) + câu ví dụ (chữ Hán + Pinyin + nghĩa)
// → nghe mẫu → đọc theo → chấm điểm trên máy + tô màu âm tiết yếu + sóng âm.
// Thiết bị hỗ trợ ASR tiếng Trung (src/asr.js): chấm theo chữ nhận diện được.
// Không hỗ trợ: ghi âm rồi chấm theo thời lượng + âm lượng từng âm tiết như trước.
export default function SpeakScreen({ lang, script, learned, mistakes, onAnswer, onSession, onRecordSpeaking, onBack }) {
  const [mode, setMode] = useState('dialog'); // 'dialog' | 'word'
  const [dialogIdx, setDialogIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [round, setRound] = useState(0);
  const weakIds = useMemo(
    () => Object.keys(mistakes || {}).filter((id) => mistakes[id] && mistakes[id].wrong > 0),
    [mistakes]
  );
  const wordSession = useMemo(
    () => makeSpeakSession(VOCAB, weakIds, learned, 8, Math.random),
    [weakIds, learned, round]
  );
  const [wordIdx, setWordIdx] = useState(0);

  const [recording, setRecording] = useState(null);
  const [sound, setSound] = useState(null);
  const [result, setResult] = useState(null); // {score, grade, perSyllable:[{text,tone,score}], samples:[0..1], transcript?}
  const [denied, setDenied] = useState(false);
  const [listening, setListening] = useState(false);
  const [asrFailed, setAsrFailed] = useState(false);
  const canAsr = asrSupported();
  const [scores, setScores] = useState([]);
  const [done, setDone] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);
  const samplesRef = useRef([]);
  const startRef = useRef(0);

  // Chuyển động nhẹ cho cảnh minh họa (nhún lên xuống).
  const bounce = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(bounce, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [bounce]);
  const translateY = bounce.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });

  useEffect(() => () => {
    if (recording) recording.stopAndUnloadAsync().catch(() => {});
    if (sound) sound.unloadAsync().catch(() => {});
    stopAsr();
  }, []);

  useEffect(() => {
    if (done && !sessionRecorded) {
      setSessionRecorded(true);
      if (onSession) onSession();
    }
  }, [done, sessionRecorded]);

  const dialog = DIALOGS[dialogIdx];
  const line = dialog ? dialog.lines[lineIdx] : null;
  const word = wordSession[wordIdx] || null;

  // Đối tượng đang luyện: câu hội thoại hoặc từ đơn.
  const target = mode === 'dialog' && line
    ? { hanzi: line.zh, pinyin: line.pinyin, meaning: dialogLineText(line, lang), icon: lineIcon(line), wordIds: line.wordIds || [] }
    : word
      ? { hanzi: word.hanzi, pinyin: word.pinyin, meaning: meaningOf(word, lang), icon: word.icon, wordIds: [word.id] }
      : null;

  const syllables = useMemo(
    () => (target ? wordSyllables({ pinyin: target.pinyin }) : []),
    [target && target.hanzi]
  );

  const resetItem = () => {
    setResult(null);
    setDenied(false);
    setAsrFailed(false);
    stopAsr();
    setListening(false);
    if (sound) { sound.unloadAsync().catch(() => {}); setSound(null); }
  };

  // Áp một kết quả chấm (từ ghi âm hoặc ASR) vào tiến độ + thống kê phát âm.
  const applyScore = (score, grade, perSyllable, extra) => {
    setResult({ score, grade, perSyllable, samples: (extra && extra.samples) || [], transcript: extra && extra.transcript });
    setScores((prev) => prev.concat([score]));
    const ok = score >= 50;
    target.wordIds.forEach((id) => { if (onAnswer) onAnswer(id, ok); });
    if (onRecordSpeaking) {
      const today = new Date().toISOString().slice(0, 10);
      target.wordIds.forEach((id) => {
        const w = wordById[id];
        if (!w) return;
        const wSyllables = wordSyllables(w);
        const wPer = wSyllables.map((syl) => {
          const found = perSyllable.find((p) => p.text === syl.text && p.tone === syl.tone);
          return { text: syl.text, tone: syl.tone, score: found ? found.score : score };
        });
        onRecordSpeaking({ wordId: id, hanzi: w.hanzi, pinyin: w.pinyin, score, syllables: wPer, date: today });
      });
    }
  };

  // Nói để ASR nghe: chấm theo chữ nhận diện được so với chữ mục tiêu.
  const startAsr = async () => {
    if (!target) return;
    setAsrFailed(false);
    const ok = await requestAsrPermissions();
    if (!ok) { setDenied(true); return; }
    setListening(true);
    try {
      const { transcript } = await recognizeOnce({ lang: 'zh-CN', timeoutMs: 12000 });
      const scored = scoreTranscript(target.hanzi, transcript);
      // Tô màu từng âm tiết: chữ Hán tương ứng có trong transcript thì điểm cao.
      const heardChars = normalizeTranscript(transcript).split('');
      const targetChars = normalizeTranscript(target.hanzi).split('');
      const perSyllable = syllables.map((syl, i) => {
        const ch = targetChars[i];
        const hit = ch && heardChars.includes(ch);
        return { text: syl.text, tone: syl.tone, score: hit ? 90 : 30 };
      });
      applyScore(scored.score, scored.grade, perSyllable, { transcript });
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
    } catch (e) {
      setDenied(true);
    }
  };

  const stopRecording = async () => {
    if (!recording || !target) return;
    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setRecording(null);
      const samples = samplesRef.current;
      const durationMs = samples.length ? samples[samples.length - 1].t : 0;
      const base = scoreSpeaking({ pinyin: target.pinyin }, durationMs, samples.map((s) => s.db));
      // Chấm từng âm tiết: chia mẫu âm lượng theo cửa sổ thời gian đều nhau,
      // âm tiết nào quá nhỏ tiếng hoặc lệch nhịp bị điểm thấp → tô đỏ.
      const n = Math.max(1, syllables.length);
      const perSyllable = syllables.map((syl, i) => {
        const from = (durationMs / n) * i;
        const to = (durationMs / n) * (i + 1);
        const inWin = samples.filter((s) => s.t >= from && s.t < to);
        const level = inWin.length
          ? inWin.reduce((a, s) => a + normalizeMeter(s.db), 0) / inWin.length
          : 0;
        const score = Math.round(100 * Math.min(1, level / 0.45));
        return { text: syl.text, tone: syl.tone, score };
      });
      applyScore(base.score, base.grade, perSyllable, { samples: samples.map((s) => normalizeMeter(s.db)) });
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

  const nextItem = () => {
    resetItem();
    if (mode === 'dialog') {
      if (lineIdx + 1 < dialog.lines.length) { setLineIdx(lineIdx + 1); return; }
      setDone(true);
    } else {
      if (wordIdx + 1 < wordSession.length) { setWordIdx(wordIdx + 1); return; }
      setDone(true);
    }
  };

  const restart = () => {
    resetItem();
    setScores([]);
    setDone(false);
    setSessionRecorded(false);
    setLineIdx(0);
    setWordIdx(0);
    setRound((r) => r + 1);
  };

  const gradeKey = !result ? null
    : result.grade === 'great' ? 'speakGradeGreat'
    : result.grade === 'good' ? 'speakGradeGood'
    : result.grade === 'ok' ? 'speakGradeOk'
    : 'speakGradeRetry';

  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'speakTitle')}</Text>
      </View>

      <View style={styles.modeRow}>
        <TouchableOpacity style={[styles.modeBtn, mode === 'dialog' && styles.modeBtnOn]} onPress={() => { setMode('dialog'); restart(); }}>
          <Text style={[styles.modeText, mode === 'dialog' && styles.modeTextOn]}>{t(lang, 'dialogTitle')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modeBtn, mode === 'word' && styles.modeBtnOn]} onPress={() => { setMode('word'); restart(); }}>
          <Text style={[styles.modeText, mode === 'word' && styles.modeTextOn]}>{t(lang, 'tabWords')}</Text>
        </TouchableOpacity>
      </View>

      {mode === 'dialog' ? (
        <View style={styles.chipsRow}>
          {DIALOGS.map((d, i) => (
            <TouchableOpacity
              key={d.id}
              style={[styles.chip, i === dialogIdx && styles.chipActive]}
              onPress={() => { setDialogIdx(i); setLineIdx(0); resetItem(); setDone(false); setScores([]); }}
            >
              <Text style={[styles.chipText, i === dialogIdx && styles.chipTextActive]}>{dialogTitle(d, lang)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}

      {done || !target ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>{t(lang, 'speakDone')}</Text>
          <Text style={styles.doneScore}>{t(lang, 'speakScore', { n: avg })}</Text>
          <TouchableOpacity style={styles.btn} onPress={restart}>
            <Text style={styles.btnText}>{t(lang, 'speakAgain')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Animated.View style={[styles.scene, { transform: [{ translateY }] }]}>
            <Illustration icon={target.icon} size={120} />
          </Animated.View>

          <Text style={styles.hanzi}>{displayHanzi(target.hanzi, script)}</Text>
          <Text style={styles.syllableRow}>
            {syllables.map((syl, i) => {
              const sc = result && result.perSyllable[i] ? result.perSyllable[i].score : null;
              const color = sc === null ? COLORS.accent : sc >= 60 ? COLORS.ok : COLORS.bad;
              return (
                <Text key={i} style={[styles.syllable, { color }]}>
                  {syl.text}{i < syllables.length - 1 ? ' ' : ''}
                </Text>
              );
            })}
          </Text>
          <Text style={styles.meaning}>{target.meaning}</Text>
          <Text style={styles.tones}>
            {syllables.map((syl) => t(lang, 'toneLabel', { n: syl.tone })).join(' · ')}
          </Text>

          <View style={styles.rowBtns}>
            <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(target.hanzi)}>
              <Text style={styles.smallBtnText}>{t(lang, 'speakListenSample')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.smallBtn} onPress={() => speakSlow(target.hanzi)}>
              <Text style={styles.smallBtnText}>{t(lang, 'speakSyllables')}</Text>
            </TouchableOpacity>
          </View>

          {denied ? <Text style={styles.denied}>{t(lang, 'speakMicDenied')}</Text> : null}
          {asrFailed ? <Text style={styles.denied}>{t(lang, 'asrFailed')}</Text> : null}

          {canAsr ? (
            listening ? (
              <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={() => { stopAsr(); setListening(false); }}>
                <Text style={styles.btnText}>{t(lang, 'asrListening')}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={[styles.btn, styles.btnRecord]} onPress={startAsr}>
                <Text style={styles.btnText}>{t(lang, 'asrSpeak')}</Text>
              </TouchableOpacity>
            )
          ) : null}

          {!recording ? (
            <TouchableOpacity style={[styles.btn, styles.btnRecord]} onPress={startRecording}>
              <Text style={styles.btnText}>{t(lang, 'speakRecord')}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={stopRecording}>
              <Text style={styles.btnText}>{t(lang, 'speakStop')}</Text>
            </TouchableOpacity>
          )}

          {result ? (
            <View style={styles.resultBox}>
              <Text style={styles.scoreText}>{t(lang, 'speakScore', { n: result.score })}</Text>
              <Text style={styles.gradeText}>{t(lang, gradeKey)}</Text>
              {result.transcript ? (
                <Text style={styles.note}>{t(lang, 'asrHeard', { text: result.transcript })}</Text>
              ) : null}
              <View style={styles.waveRow}>
                {result.samples.slice(0, 48).map((v, i) => (
                  <View key={i} style={[styles.waveBar, { height: 4 + Math.round(v * 36) }]} />
                ))}
              </View>
              {sound ? (
                <TouchableOpacity style={styles.smallBtn} onPress={playMine}>
                  <Text style={styles.smallBtnText}>{t(lang, 'speakPlayMine')}</Text>
                </TouchableOpacity>
              ) : null}
              <Text style={styles.note}>{t(lang, result.transcript ? 'asrNote' : 'speakNote')}</Text>
              <TouchableOpacity style={styles.btn} onPress={nextItem}>
                <Text style={styles.btnText}>{t(lang, 'speakNext')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      )}
    </ScrollView>
  );
}

// Chọn minh họa cho câu hội thoại theo từ đầu tiên có hình.
function lineIcon(line) {
  const ids = (line && line.wordIds) || [];
  for (let i = 0; i < ids.length; i++) {
    const w = wordById[ids[i]];
    if (w && w.icon) return w.icon;
  }
  return 'hello';
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  modeRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  modeBtn: { flex: 1, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 10, alignItems: 'center' },
  modeBtnOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  modeText: { fontSize: 15, color: COLORS.text },
  modeTextOn: { color: '#FFFFFF', fontWeight: 'bold' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  chipActive: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  chipText: { fontSize: 14, color: COLORS.text },
  chipTextActive: { color: '#FFFFFF', fontWeight: 'bold' },
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18, alignItems: 'center' },
  scene: { marginBottom: 6 },
  hanzi: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', lineHeight: 40 },
  syllableRow: { marginTop: 8, textAlign: 'center' },
  syllable: { fontSize: 20, fontWeight: 'bold' },
  meaning: { fontSize: 17, color: COLORS.text, marginTop: 8, textAlign: 'center' },
  tones: { fontSize: 13, color: COLORS.muted, marginTop: 6, textAlign: 'center' },
  rowBtns: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 14 },
  smallBtn: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  smallBtnText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  denied: { fontSize: 15, color: COLORS.bad, marginTop: 12, textAlign: 'center' },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14, alignSelf: 'stretch' },
  btnRecord: { backgroundColor: COLORS.bad },
  btnStop: { backgroundColor: COLORS.brownDark },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  resultBox: { alignItems: 'center', alignSelf: 'stretch', marginTop: 6 },
  scoreText: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10 },
  gradeText: { fontSize: 17, color: COLORS.text, marginTop: 4 },
  waveRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, height: 44, marginTop: 12 },
  waveBar: { width: 4, backgroundColor: COLORS.accent, borderRadius: 2 },
  note: { fontSize: 13, color: COLORS.muted, marginTop: 12, textAlign: 'center', lineHeight: 19 },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 24, color: COLORS.ok, fontWeight: 'bold' },
  doneScore: { fontSize: 17, color: COLORS.text, marginVertical: 12, textAlign: 'center' },
});
