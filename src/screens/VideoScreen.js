import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { VOCAB } from '../data/vocab';
import { tokenizeLine } from '../data/films';
import {
  VIDEOS, VIDEO_CATEGORIES, videoById, videosByCategory, videoTitle,
  segmentAt, formatDuration, recordVideoProgress, videoProgressOf, resumePositionMs,
} from '../data/videos';
import { loadVideoProgress, saveVideoProgress } from '../storage';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Video bài học dựng bằng mã (hình + chữ + giọng đọc tổng hợp, nhân vật sprite diễn):
// 3 mục Pinyin / HSK / Truyện ngắn. Trình phát có play/pause, tua, phụ đề chạy theo
// giọng đọc; chạm từ trong phụ đề để xem nghĩa + nghe phát âm (như Phim ngắn).
// Tiến độ xem lưu theo tài khoản (xem dở thì xem tiếp đúng chỗ).
const VIDEO_SOURCES = {
  'pinyin-1-thanh-mau': require('../../assets/videos/pinyin-1-thanh-mau.mp4'),
  'pinyin-2-van-mau': require('../../assets/videos/pinyin-2-van-mau.mp4'),
  'pinyin-3-thanh-dieu': require('../../assets/videos/pinyin-3-thanh-dieu.mp4'),
  'hsk-1': require('../../assets/videos/hsk-1.mp4'),
  'hsk-2': require('../../assets/videos/hsk-2.mp4'),
  'hsk-3': require('../../assets/videos/hsk-3.mp4'),
  'hsk-4': require('../../assets/videos/hsk-4.mp4'),
  'hsk-5': require('../../assets/videos/hsk-5.mp4'),
  'truyen-di-hoc': require('../../assets/videos/truyen-di-hoc.mp4'),
  'truyen-di-cho': require('../../assets/videos/truyen-di-cho.mp4'),
};
const VIDEO_POSTERS = {
  'pinyin-1-thanh-mau': require('../../assets/videos/pinyin-1-thanh-mau.jpg'),
  'pinyin-2-van-mau': require('../../assets/videos/pinyin-2-van-mau.jpg'),
  'pinyin-3-thanh-dieu': require('../../assets/videos/pinyin-3-thanh-dieu.jpg'),
  'hsk-1': require('../../assets/videos/hsk-1.jpg'),
  'hsk-2': require('../../assets/videos/hsk-2.jpg'),
  'hsk-3': require('../../assets/videos/hsk-3.jpg'),
  'hsk-4': require('../../assets/videos/hsk-4.jpg'),
  'hsk-5': require('../../assets/videos/hsk-5.jpg'),
  'truyen-di-hoc': require('../../assets/videos/truyen-di-hoc.jpg'),
  'truyen-di-cho': require('../../assets/videos/truyen-di-cho.jpg'),
};
const CAT_TITLE_KEY = { pinyin: 'videoCatPinyin', hsk: 'videoCatHsk', story: 'videoCatStory' };

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

export default function VideoScreen({ lang, script, accountId, onSession, onBack }) {
  const [video, setVideo] = useState(null);
  const [progress, setProgress] = useState({});
  const [playing, setPlaying] = useState(false);
  const [posMs, setPosMs] = useState(0);
  const [durMs, setDurMs] = useState(0);
  const [showSubs, setShowSubs] = useState(true);
  const [pickedWord, setPickedWord] = useState(null);
  const [barWidth, setBarWidth] = useState(1);
  const videoRef = useRef(null);
  const progressRef = useRef({});
  const lastSaveRef = useRef(0);
  const sessionRef = useRef(false);
  const resumeDoneRef = useRef(false);

  useEffect(() => {
    let alive = true;
    loadVideoProgress(accountId).then((map) => {
      if (alive) { setProgress(map); progressRef.current = map; }
    });
    return () => { alive = false; };
  }, [accountId]);

  const persist = (next) => {
    progressRef.current = next;
    setProgress(next);
    saveVideoProgress(next, accountId);
  };

  const savePos = (position, duration, force) => {
    if (!video) return;
    if (!force && Math.abs(position - lastSaveRef.current) < 5000) return;
    lastSaveRef.current = position;
    const next = recordVideoProgress(progressRef.current, video.id, position, duration || video.durationMs);
    persist(next);
    const rec = videoProgressOf(next, video.id);
    if (rec.watched && !sessionRef.current) {
      sessionRef.current = true;
      if (onSession) onSession();
    }
  };

  const openVideo = (v) => {
    setVideo(v);
    setPlaying(false);
    setPosMs(0);
    setDurMs(v.durationMs || 0);
    setPickedWord(null);
    sessionRef.current = false;
    resumeDoneRef.current = false;
    lastSaveRef.current = 0;
  };

  const closeVideo = async () => {
    try {
      const st = videoRef.current ? await videoRef.current.getStatusAsync() : null;
      if (st && st.isLoaded) savePos(st.positionMillis, st.durationMillis, true);
      if (videoRef.current) await videoRef.current.pauseAsync();
    } catch (e) {}
    setVideo(null);
  };

  useEffect(() => () => {
    // Lưu vị trí khi rời màn hình
    if (videoRef.current) {
      videoRef.current.getStatusAsync().then((st) => {
        if (st && st.isLoaded && video) {
          saveVideoProgress(
            recordVideoProgress(progressRef.current, video.id, st.positionMillis, st.durationMillis || video.durationMs),
            accountId,
          );
        }
      }).catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onStatus = (st) => {
    if (!st || !st.isLoaded) return;
    setPlaying(!!st.isPlaying);
    setPosMs(st.positionMillis || 0);
    if (st.durationMillis) setDurMs(st.durationMillis);
    if (!resumeDoneRef.current && video) {
      resumeDoneRef.current = true;
      const resume = resumePositionMs(progressRef.current, video.id);
      if (resume > 0 && videoRef.current) {
        videoRef.current.setPositionAsync(resume).catch(() => {});
      }
    }
    if (st.didJustFinish) {
      savePos(st.durationMillis || st.positionMillis, st.durationMillis, true);
      setPlaying(false);
    } else {
      savePos(st.positionMillis, st.durationMillis, false);
    }
  };

  const togglePlay = async () => {
    if (!videoRef.current) return;
    try {
      const st = await videoRef.current.getStatusAsync();
      if (!st.isLoaded) return;
      if (st.isPlaying) {
        await videoRef.current.pauseAsync();
        savePos(st.positionMillis, st.durationMillis, true);
      } else {
        if (st.didJustFinish || (st.durationMillis && st.positionMillis >= st.durationMillis - 300)) {
          await videoRef.current.setPositionAsync(0);
        }
        await videoRef.current.playAsync();
      }
    } catch (e) {}
  };

  const seekBy = async (deltaMs) => {
    if (!videoRef.current) return;
    try {
      const st = await videoRef.current.getStatusAsync();
      if (!st.isLoaded) return;
      const target = Math.max(0, Math.min(st.durationMillis || 0, st.positionMillis + deltaMs));
      await videoRef.current.setPositionAsync(target);
      setPosMs(target);
    } catch (e) {}
  };

  const seekToRatio = async (ratio) => {
    if (!videoRef.current || !durMs) return;
    const target = Math.round(Math.max(0, Math.min(1, ratio)) * durMs);
    try {
      await videoRef.current.setPositionAsync(target);
      setPosMs(target);
      savePos(target, durMs, true);
    } catch (e) {}
  };

  const head = (title, backFn) => (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={backFn}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  if (!video) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(t(lang, 'videoTitle'), onBack)}
        <Text style={styles.intro}>{t(lang, 'videoIntro')}</Text>
        {VIDEO_CATEGORIES.map((cat) => (
          <View key={cat}>
            <Text style={styles.catTitle}>{t(lang, CAT_TITLE_KEY[cat])}</Text>
            {videosByCategory(cat).map((v) => {
              const rec = videoProgressOf(progress, v.id);
              return (
                <TouchableOpacity key={v.id} style={styles.card} onPress={() => openVideo(v)}>
                  <Image source={VIDEO_POSTERS[v.id]} style={styles.poster} />
                  <View style={styles.cardMid}>
                    <Text style={styles.cardTitle}>{videoTitle(v, lang)}</Text>
                    <Text style={styles.cardMeta}>
                      {formatDuration(v.durationMs)}
                      {rec.watched ? ' · ' + t(lang, 'videoWatched') : rec.pct > 0 ? ' · ' + t(lang, 'videoContinue', { pct: rec.pct }) : ''}
                    </Text>
                    {rec.pct > 0 ? (
                      <View style={styles.barBg}>
                        <View style={[styles.barFill, { width: rec.pct + '%' }]} />
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.playIcon}>▶</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>
    );
  }

  const seg = segmentAt(video, posMs);
  const segText = seg ? (lang === 'en' && seg.en ? seg.en : seg.vi) : '';
  const tokens = seg && seg.zh ? tokenizeLine(seg.zh, VOCAB) : [];
  const ratio = durMs > 0 ? Math.min(1, posMs / durMs) : 0;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head(videoTitle(video, lang), closeVideo)}
      <View style={styles.playerBox}>
        <Video
          ref={videoRef}
          source={VIDEO_SOURCES[video.id]}
          style={styles.player}
          resizeMode={ResizeMode.CONTAIN}
          shouldPlay={false}
          onPlaybackStatusUpdate={onStatus}
        />
      </View>

      <View
        style={styles.seekBar}
        onLayout={(e) => setBarWidth(e.nativeEvent.layout.width || 1)}
        onTouchEnd={(e) => seekToRatio(e.nativeEvent.locationX / barWidth)}
      >
        <View style={[styles.seekFill, { width: Math.round(ratio * 100) + '%' }]} />
      </View>
      <View style={styles.timeRow}>
        <Text style={styles.timeText}>{formatDuration(posMs)}</Text>
        <Text style={styles.timeText}>{formatDuration(durMs || video.durationMs)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.ctrlBtn} onPress={() => seekBy(-10000)}>
          <Text style={styles.ctrlText}>⏪ 10s</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.ctrlBtn, styles.ctrlMain]} onPress={togglePlay}>
          <Text style={styles.ctrlMainText}>{playing ? '⏸ ' + t(lang, 'videoPause') : '▶ ' + t(lang, 'videoPlay')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.ctrlBtn} onPress={() => seekBy(10000)}>
          <Text style={styles.ctrlText}>10s ⏩</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.ctrlBtn} onPress={() => setShowSubs((s) => !s)}>
          <Text style={styles.ctrlText}>{showSubs ? t(lang, 'videoSubtitleOff') : t(lang, 'videoSubtitleOn')}</Text>
        </TouchableOpacity>
      </View>

      {showSubs && seg ? (
        <View style={styles.subBox}>
          {seg.zh ? (
            <View style={styles.tokenRow}>
              {tokens.map((tk, i) => (
                <TouchableOpacity
                  key={i}
                  disabled={!tk.wordId}
                  onPress={() => { setPickedWord(wordById[tk.wordId]); speakHanzi(tk.text); }}
                >
                  <Text style={[styles.tokenText, tk.wordId && styles.tokenWord]}>{displayHanzi(tk.text, script)}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}
          {seg.pinyin ? <Text style={styles.subPinyin}>{seg.pinyin}</Text> : null}
          {segText ? <Text style={styles.subText}>{segText}</Text> : null}
          {seg.zh ? <Text style={styles.subHint}>{t(lang, 'videoTapWordHint')}</Text> : null}
        </View>
      ) : null}

      {pickedWord ? (
        <View style={styles.wordBox}>
          <Text style={styles.wordHanzi}>
            {displayHanzi(pickedWord.hanzi, script)} <Text style={styles.wordPinyin}>{pickedWord.pinyin}</Text>
          </Text>
          <Text style={styles.wordMeaning}>{meaningOf(pickedWord, lang)}</Text>
          <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(pickedWord.hanzi)}>
            <Text style={styles.listenText}>{t(lang, 'listenPronunciation')}</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 10 },
  catTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 12, marginBottom: 8 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 10, marginBottom: 12,
  },
  poster: { width: 112, height: 63, borderRadius: 10, backgroundColor: COLORS.accentSoft },
  cardMid: { flex: 1, marginLeft: 12 },
  cardTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold' },
  cardMeta: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  barBg: { height: 8, backgroundColor: COLORS.accentSoft, borderRadius: 999, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 8, backgroundColor: COLORS.ok, borderRadius: 999 },
  playIcon: { fontSize: 22, color: COLORS.accent, marginLeft: 8 },
  playerBox: { borderRadius: 16, overflow: 'hidden', backgroundColor: '#000000' },
  player: { width: '100%', aspectRatio: 16 / 9 },
  seekBar: { height: 22, justifyContent: 'center', marginTop: 10 },
  seekFill: { height: 8, backgroundColor: COLORS.accent, borderRadius: 999 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between' },
  timeText: { fontSize: 13, color: COLORS.muted },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, flexWrap: 'wrap' },
  ctrlBtn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9, marginBottom: 8,
  },
  ctrlText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  ctrlMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown, paddingHorizontal: 18 },
  ctrlMainText: { fontSize: 15, color: '#FFFFFF', fontWeight: 'bold' },
  subBox: {
    backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginTop: 8, alignItems: 'center',
  },
  tokenRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  tokenText: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold' },
  tokenWord: { color: COLORS.brown, textDecorationLine: 'underline' },
  subPinyin: { fontSize: 16, color: COLORS.accent, fontWeight: 'bold', marginTop: 6 },
  subText: { fontSize: 16, color: COLORS.text, marginTop: 4, textAlign: 'center', lineHeight: 22 },
  subHint: { fontSize: 13, color: COLORS.muted, marginTop: 6 },
  wordBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginTop: 12, alignItems: 'center',
  },
  wordHanzi: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  wordPinyin: { fontSize: 17, color: COLORS.accent },
  wordMeaning: { fontSize: 16, color: COLORS.text, marginTop: 4 },
  listenBtn: {
    backgroundColor: COLORS.brown, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 9, marginTop: 10,
  },
  listenText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});
