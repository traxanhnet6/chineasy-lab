import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SONGS, songTitle, songLineText, songLineAt, songDurationMs, songWordIds } from '../data/songs';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

// Học qua bài hát ngắn (lời tự soạn): bấm hát theo → lời chạy từng dòng (karaoke),
// mỗi dòng được đọc phát âm mẫu để hát/đọc theo.
export default function SongScreen({ lang, script, onSession, onScheduleWords, onBack }) {
  const [song, setSong] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [lineIdx, setLineIdx] = useState(-1);
  const timerRef = useRef(null);
  const startRef = useRef(0);
  const spokenRef = useRef(-1);
  const sessionRecordedRef = useRef(false);

  const stop = () => {
    setPlaying(false);
    setLineIdx(-1);
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  };

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const play = () => {
    if (!song) return;
    stop();
    setPlaying(true);
    startRef.current = Date.now();
    spokenRef.current = -1;
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      if (elapsed >= songDurationMs(song)) {
        stop();
        if (!sessionRecordedRef.current) {
          sessionRecordedRef.current = true;
          if (onSession) onSession();
          if (onScheduleWords) onScheduleWords(songWordIds(song));
        }
        return;
      }
      const idx = songLineAt(song, elapsed);
      setLineIdx(idx);
      if (idx !== spokenRef.current) {
        spokenRef.current = idx;
        speakHanzi(song.lines[idx].zh);
      }
    }, 200);
  };

  if (!song) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'songTitle')}</Text>
        </View>
        {SONGS.map((s) => (
          <TouchableOpacity
            key={s.id}
            style={styles.card}
            onPress={() => { setSong(s); sessionRecordedRef.current = false; }}
          >
            <Text style={styles.cardName}>🎵 {songTitle(s, lang)}</Text>
            <Text style={styles.cardMeta}>{t(lang, 'sentenceCounter', { i: s.lines.length, n: s.lines.length })}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => { stop(); setSong(null); }}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{songTitle(song, lang)}</Text>
      </View>

      <View style={styles.lyricsCard}>
        {song.lines.map((line, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.lineBox, i === lineIdx && styles.lineBoxOn]}
            onPress={() => speakHanzi(line.zh)}
          >
            <Text style={[styles.zh, i === lineIdx && styles.zhOn]}>{displayHanzi(line.zh, script)}</Text>
            <Text style={styles.pinyin}>{line.pinyin}</Text>
            <Text style={styles.trans}>{songLineText(line, lang)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {!playing ? (
        <TouchableOpacity style={styles.btn} onPress={play}>
          <Text style={styles.btnText}>{t(lang, 'songPlay')}</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={stop}>
          <Text style={styles.btnText}>{t(lang, 'songStop')}</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  card: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12 },
  cardName: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  cardMeta: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  lyricsCard: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 14 },
  lineBox: { borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, marginBottom: 6 },
  lineBoxOn: { backgroundColor: COLORS.accentSoft },
  zh: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  zhOn: { color: COLORS.accent },
  pinyin: { fontSize: 15, color: COLORS.accent, marginTop: 3 },
  trans: { fontSize: 15, color: COLORS.text, marginTop: 3 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  btnStop: { backgroundColor: COLORS.bad },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
