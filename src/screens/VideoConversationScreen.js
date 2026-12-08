import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { dialogTitle, dialogLineText } from '../data/dialogs';
import {
  videoConvCategories, dialogStage, buildPlaySteps,
  functionLabel, UNCOVERED_SAMPLE_FUNCTIONS,
} from '../data/videoconv';
import { COLORS } from '../theme';
import { speakHanziWithDone, stopSpeaking } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';
import Illustration from '../components/Illustration';

// Đàm thoại bằng video: mỗi bài hội thoại trình bày như một video hoạt hình
// phát trong app — khung cảnh + 2 nhân vật SVG tự vẽ + bong bóng thoại hiện
// đúng nhịp theo giọng đọc (file Edge TTS thu sẵn, chưa có thì giọng hệ thống).
// Chế độ: nghe cả bài, nghe chậm từng câu, đóng vai (tắt tiếng một vai để
// người học tự nói). Lưới danh mục học bố cục ảnh mẫu Bui gửi (chức năng
// giao tiếp), không sao chép giao diện/hình trong ảnh mẫu.
// Mở từ tab Hội thoại (nút trong DialogScreen), không tạo tab mới.
export default function VideoConversationScreen({ lang, script, onBack }) {
  const [view, setView] = useState('cats'); // 'cats' | 'list' | 'player'
  const [catId, setCatId] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTrans, setShowTrans] = useState(true);
  const [rolePlay, setRolePlay] = useState(null); // null | 'A' | 'B'
  const [playNonce, setPlayNonce] = useState(0);
  const mountedRef = useRef(true);

  const categories = useMemo(() => videoConvCategories(), []);
  const category = catId ? categories.find((c) => c.id === catId) : null;
  const steps = useMemo(
    () => (dialog ? buildPlaySteps(dialog, rolePlay) : []),
    [dialog, rolePlay],
  );
  const stage = useMemo(() => (dialog ? dialogStage(dialog.id) : null), [dialog]);
  const currentStep = steps[stepIdx] || null;
  const currentLine = currentStep && dialog ? dialog.lines[currentStep.lineIndex] : null;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopSpeaking();
    };
  }, []);

  const advance = () => {
    if (!mountedRef.current) return;
    setStepIdx((i) => {
      if (i + 1 >= steps.length) {
        setPlaying(false);
        return i;
      }
      return i + 1;
    });
  };

  // Phát câu hiện tại rồi tự chuyển câu khi đọc xong; câu đóng vai thì không
  // tự phát — chờ người học bấm Tiếp tục. Hẹn giờ an toàn phòng khi callback
  // xong của giọng hệ thống không bắn (máy không có giọng zh-CN).
  useEffect(() => {
    if (!playing || !dialog || !currentStep) return undefined;
    if (currentStep.kind === 'user') return undefined;
    let cancelled = false;
    const len = String(currentStep.zh || '').length;
    const estMs = Math.min(25000, Math.max(4000, len * (slow ? 900 : 600)));
    const timeout = setTimeout(() => { if (!cancelled) advance(); }, estMs);
    speakHanziWithDone(currentStep.zh, () => {
      if (cancelled) return;
      clearTimeout(timeout);
      advance();
    }, slow);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, stepIdx, slow, playNonce, dialog, rolePlay]);

  const stopAll = () => {
    setPlaying(false);
    stopSpeaking();
  };

  const openDialog = (d) => {
    stopSpeaking();
    setDialog(d);
    setStepIdx(0);
    setPlaying(false);
    setRolePlay(null);
    setView('player');
  };

  const backFromPlayer = () => {
    stopAll();
    setDialog(null);
    setView('list');
  };

  const backFromList = () => {
    setCatId(null);
    setView('cats');
  };

  const togglePlay = () => {
    if (playing) {
      stopAll();
    } else if (currentStep) {
      if (stepIdx >= steps.length - 1 && currentStep.kind === 'user') {
        // đang ở câu đóng vai cuối — bấm Phát thì nghe mẫu câu đó
        speakHanziWithDone(currentStep.zh, () => {}, slow);
        return;
      }
      setPlaying(true);
      setPlayNonce((n) => n + 1);
    }
  };

  const replayLine = () => {
    if (!currentStep) return;
    setPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const jumpToLine = (i) => {
    stopSpeaking();
    setStepIdx(i);
    setPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const changeRolePlay = (role) => {
    stopSpeaking();
    setRolePlay(role);
    setStepIdx(0);
    setPlaying(false);
  };

  const continueFromUserTurn = () => {
    setStepIdx((i) => {
      if (i + 1 >= steps.length) {
        setPlaying(false);
        return i;
      }
      return i + 1;
    });
    setPlayNonce((n) => n + 1);
  };

  const hearSample = () => {
    if (!currentStep) return;
    speakHanziWithDone(currentStep.zh, () => {}, slow);
  };

  // ---------- Lưới danh mục theo chức năng giao tiếp ----------
  if (view === 'cats') {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'videoConvTitle')}</Text>
        </View>
        <Text style={styles.sectionLabel}>{t(lang, 'videoConvCats')}</Text>
        <View style={styles.grid}>
          {categories.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={[styles.catCard, { backgroundColor: c.color }]}
              onPress={() => { setCatId(c.id); setView('list'); }}
            >
              <Text style={styles.catZh}>{c.zh}</Text>
              <Text style={styles.catName}>{functionLabel(c, lang)}</Text>
              <Text style={styles.catMeta}>
                {t(lang, 'sentenceCounter', { i: c.dialogs.length, n: c.dialogs.length })}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.noteText}>
          {t(lang, 'videoConvUncovered', {
            list: UNCOVERED_SAMPLE_FUNCTIONS.map((f) => functionLabel(f, lang)).join(', '),
          })}
        </Text>
      </ScrollView>
    );
  }

  // ---------- Danh sách bài trong một chức năng ----------
  if (view === 'list' && category) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={backFromList}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{functionLabel(category, lang)}</Text>
        </View>
        {category.dialogs.map((d) => (
          <TouchableOpacity key={d.id} style={styles.card} onPress={() => openDialog(d)}>
            <Text style={styles.cardName}>🎬 {dialogTitle(d, lang)}</Text>
            <Text style={styles.cardMeta}>
              {t(lang, 'sentenceCounter', { i: d.lines.length, n: d.lines.length })}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  // ---------- Trình phát "video" ----------
  if (!dialog || !stage || !currentLine) {
    return (
      <View style={styles.wrap}>
        <View style={styles.content}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const isUserTurn = currentStep.kind === 'user';
  const done = stepIdx >= steps.length - 1 && !playing;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={backFromPlayer}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{dialogTitle(dialog, lang)}</Text>
      </View>

      {/* Sân khấu: khung cảnh + 2 nhân vật, người đang nói được viền sáng */}
      <View style={[styles.stage, { backgroundColor: stage.bg }]}>
        <View style={styles.sceneBg}>
          <Illustration icon={stage.scene} size={190} />
        </View>
        <View style={styles.charsRow}>
          <View style={[styles.charBox, currentLine.role === 'A' && styles.charSpeaking]}>
            <Illustration icon={stage.charA} size={104} />
            <Text style={styles.roleLabel}>A</Text>
          </View>
          <View style={[styles.charBox, currentLine.role === 'B' && styles.charSpeaking]}>
            <Illustration icon={stage.charB} size={104} />
            <Text style={styles.roleLabel}>B</Text>
          </View>
        </View>
      </View>

      {/* Bong bóng thoại của câu hiện tại */}
      <View style={[styles.bubble, currentLine.role === 'B' && styles.bubbleB]}>
        <Text style={styles.counter}>
          {t(lang, 'sentenceCounter', { i: stepIdx + 1, n: steps.length })}
        </Text>
        <Text style={styles.zh}>{displayHanzi(currentLine.zh, script)}</Text>
        {showPinyin ? <Text style={styles.pinyin}>{currentLine.pinyin}</Text> : null}
        {showTrans ? <Text style={styles.trans}>{dialogLineText(currentLine, lang)}</Text> : null}
      </View>

      {/* Lượt đóng vai: không tự phát, chờ người học nói rồi bấm tiếp */}
      {isUserTurn ? (
        <View style={styles.turnBox}>
          <Text style={styles.turnText}>{t(lang, 'videoConvYourTurn')}</Text>
          <View style={styles.row}>
            <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={continueFromUserTurn}>
              <Text style={styles.btnPrimaryText}>{t(lang, 'videoConvContinue')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={hearSample}>
              <Text style={styles.btnText}>{t(lang, 'videoConvListenSample')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {/* Điều khiển phát */}
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={togglePlay}>
          <Text style={styles.btnPrimaryText}>
            {playing ? `⏸ ${t(lang, 'videoConvPause')}` : `▶ ${t(lang, 'videoConvPlay')}`}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={replayLine}>
          <Text style={styles.btnText}>↻ {t(lang, 'videoConvReplay')}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.btn, slow && styles.btnActive]}
          onPress={() => setSlow((v) => !v)}
        >
          <Text style={styles.btnText}>🐢 {t(lang, 'videoConvSlow')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, showPinyin && styles.btnActive]}
          onPress={() => setShowPinyin((v) => !v)}
        >
          <Text style={styles.btnText}>{t(lang, 'videoConvShowPinyin')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, showTrans && styles.btnActive]}
          onPress={() => setShowTrans((v) => !v)}
        >
          <Text style={styles.btnText}>{t(lang, 'videoConvShowTrans')}</Text>
        </TouchableOpacity>
      </View>

      {/* Đóng vai */}
      <View style={styles.roleBox}>
        <Text style={styles.roleTitle}>{t(lang, 'videoConvRolePlay')}</Text>
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.btn, rolePlay === null && styles.btnActive]}
            onPress={() => changeRolePlay(null)}
          >
            <Text style={styles.btnText}>{t(lang, 'videoConvRoleOff')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, rolePlay === 'A' && styles.btnActive]}
            onPress={() => changeRolePlay('A')}
          >
            <Text style={styles.btnText}>{t(lang, 'videoConvRoleA')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, rolePlay === 'B' && styles.btnActive]}
            onPress={() => changeRolePlay('B')}
          >
            <Text style={styles.btnText}>{t(lang, 'videoConvRoleB')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Danh sách câu — chạm để phát từ câu đó */}
      <Text style={styles.sectionLabel}>{dialogTitle(dialog, lang)}</Text>
      {dialog.lines.map((line, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.lineRow, i === stepIdx && styles.lineRowActive]}
          onPress={() => jumpToLine(i)}
        >
          <Text style={styles.lineRole}>{line.role}</Text>
          <View style={styles.lineBody}>
            <Text style={styles.lineZh}>{displayHanzi(line.zh, script)}</Text>
            {showPinyin ? <Text style={styles.linePinyin}>{line.pinyin}</Text> : null}
            {showTrans ? <Text style={styles.lineTrans}>{dialogLineText(line, lang)}</Text> : null}
          </View>
        </TouchableOpacity>
      ))}
      {done ? <Text style={styles.doneText}>✓</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 32 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', flexShrink: 1 },
  sectionLabel: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  catCard: { width: '48%', borderRadius: 18, padding: 16, marginBottom: 12, minHeight: 110 },
  catZh: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold' },
  catName: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6 },
  catMeta: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
  noteText: { fontSize: 14, color: COLORS.muted, marginTop: 4, lineHeight: 20 },
  card: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12 },
  cardName: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  cardMeta: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  stage: { borderRadius: 18, paddingVertical: 12, paddingHorizontal: 8, marginBottom: 12, overflow: 'hidden' },
  sceneBg: { position: 'absolute', left: 0, right: 0, top: -30, alignItems: 'center', opacity: 0.28 },
  charsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end' },
  charBox: { alignItems: 'center', borderWidth: 3, borderColor: 'transparent', borderRadius: 16, padding: 4 },
  charSpeaking: { borderColor: COLORS.accent, backgroundColor: 'rgba(255,255,255,0.55)' },
  roleLabel: { fontSize: 13, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 2 },
  bubble: { backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 12 },
  bubbleB: { backgroundColor: COLORS.accentSoft },
  counter: { fontSize: 13, color: COLORS.muted, fontWeight: 'bold', marginBottom: 6 },
  zh: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold' },
  pinyin: { fontSize: 15, color: COLORS.accent, marginTop: 4 },
  trans: { fontSize: 16, color: COLORS.text, marginTop: 4 },
  turnBox: { backgroundColor: '#E3F4E6', borderRadius: 16, borderWidth: 1, borderColor: COLORS.ok, padding: 14, marginBottom: 12 },
  turnText: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 10, lineHeight: 22 },
  row: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  btn: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9, marginRight: 8, marginBottom: 8 },
  btnActive: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.accent },
  btnPrimary: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  btnText: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold' },
  btnPrimaryText: { fontSize: 15, color: '#FFFFFF', fontWeight: 'bold' },
  roleBox: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 12 },
  roleTitle: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 10 },
  lineRow: { flexDirection: 'row', backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, padding: 12, marginBottom: 8 },
  lineRowActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentSoft },
  lineRole: { fontSize: 14, color: COLORS.muted, fontWeight: 'bold', marginRight: 10, marginTop: 2 },
  lineBody: { flex: 1 },
  lineZh: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  linePinyin: { fontSize: 13, color: COLORS.accent, marginTop: 2 },
  lineTrans: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  doneText: { fontSize: 20, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginTop: 4 },
});
