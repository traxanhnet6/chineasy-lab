import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  READER_SERIES, readerById, readerTitle, partTitle, popularReaders, topicReaders,
  featuredReader, segmentText, partWords, scorePartQuestions, isPartRead,
  recordPartRead, partUnlocked, seriesProgress, continueReading,
} from '../data/readers';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Tab Truyện (graded readers) — mới v1.34: thư viện truyện phân cấp HSK tự soạn.
// Mục Đọc tiếp / Bắt đầu từ đây / Truyện chương hồi phổ biến / Chuyên đề phổ biến,
// lọc theo HSK, đọc từng phần (chạm từ tra nghĩa + nghe đọc), câu hỏi hiểu bài.
export default function ReaderLibraryScreen({ lang, script, readerProgress, onSaveReaderProgress, onSession, onScheduleWords, onBack }) {
  const [hskFilter, setHskFilter] = useState(0); // 0 = tất cả
  const [seriesId, setSeriesId] = useState(null);
  const [partIndex, setPartIndex] = useState(null);
  const [stage, setStage] = useState('read'); // read | quiz | done
  const [answers, setAnswers] = useState([]);
  const [pickedWord, setPickedWord] = useState(null);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTrans, setShowTrans] = useState(true);
  const [recorded, setRecorded] = useState(false);

  const series = seriesId ? readerById(seriesId) : null;
  const part = series && partIndex != null ? series.parts[partIndex] : null;
  const line = (obj) => (lang === 'en' ? obj.en : obj.vi);

  const head = (title, backFn) => (
    <View style={styles.headRow}>
      {backFn ? (
        <TouchableOpacity style={styles.backBtn} onPress={backFn}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
      ) : null}
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  const openPart = (sid, idx) => {
    setSeriesId(sid);
    setPartIndex(idx);
    setStage('read');
    setAnswers([]);
    setPickedWord(null);
    setRecorded(false);
  };

  const finishPart = () => {
    if (recorded || !series || !part) return;
    setRecorded(true);
    if (onSaveReaderProgress) onSaveReaderProgress(recordPartRead(readerProgress, series.id, part.id));
    if (onSession) onSession();
    if (onScheduleWords) onScheduleWords(partWords(part).map((w) => w.id));
  };

  const coverCard = (s, big) => {
    const prog = seriesProgress(readerProgress, s);
    return (
      <TouchableOpacity
        key={s.id}
        style={[styles.card, big && styles.cardBig]}
        onPress={() => { setSeriesId(s.id); setPartIndex(null); }}
      >
        <View style={[styles.cover, { backgroundColor: s.cover.color }, big && styles.coverBig]}>
          <Illustration icon={s.cover.icon} size={big ? 72 : 52} />
          <Text style={[styles.coverHanzi, big && styles.coverHanziBig]}>{displayHanzi(s.cover.hanzi, script)}</Text>
        </View>
        <View style={styles.cardMid}>
          <Text style={styles.cardTitle}>{readerTitle(s, lang)}</Text>
          <Text style={styles.cardZh}>{displayHanzi(s.titleZh, script)} · {s.titlePinyin}</Text>
          <View style={styles.badgeRow}>
            <View style={styles.hskBadge}><Text style={styles.hskBadgeText}>HSK {s.hsk}</Text></View>
            <Text style={styles.cardSub}>{t(lang, 'readerParts', { n: s.parts.length })}</Text>
            {prog.done ? <Text style={styles.doneText}>✓ {t(lang, 'readerDone')}</Text> : null}
          </View>
          {prog.read > 0 && !prog.done ? (
            <View style={styles.barBg}><View style={[styles.barFill, { width: prog.pct + '%' }]} /></View>
          ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  // ---------- Đọc một phần ----------
  if (series && part) {
    if (stage === 'quiz') {
      const score = scorePartQuestions(part, answers);
      const allAnswered = part.questions.every((q, i) => answers[i] != null);
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head(partTitle(part, lang), () => setStage('read'))}
          <Text style={styles.sectionTitle}>{t(lang, 'readerQuestions')}</Text>
          {part.questions.map((q, qi) => (
            <View key={qi} style={styles.qBox}>
              <Text style={styles.qText}>{qi + 1}. {lang === 'en' ? q.qEn : q.qVi}</Text>
              {(lang === 'en' ? q.optionsEn : q.optionsVi).map((opt, oi) => {
                const picked = answers[qi] === oi;
                const isRight = oi === q.answer;
                return (
                  <TouchableOpacity
                    key={oi}
                    style={[styles.optBtn, picked && (isRight ? styles.optOk : styles.optBad)]}
                    onPress={() => {
                      const next = answers.slice();
                      next[qi] = oi;
                      setAnswers(next);
                    }}
                  >
                    <Text style={styles.optText}>{opt}{picked ? (isRight ? ' ✓' : ' ✗') : ''}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
          {allAnswered ? (
            <TouchableOpacity style={styles.mainBtn} onPress={() => { finishPart(); setStage('done'); }}>
              <Text style={styles.mainBtnText}>{t(lang, 'readerSeeScore', { n: score.correct, total: score.total })}</Text>
            </TouchableOpacity>
          ) : null}
        </ScrollView>
      );
    }
    if (stage === 'done') {
      const score = scorePartQuestions(part, answers);
      const hasNext = partIndex + 1 < series.parts.length;
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head(partTitle(part, lang), () => { setPartIndex(null); })}
          <View style={styles.doneBox}>
            <Text style={styles.doneScore}>{score.correct}/{score.total}</Text>
            <Text style={styles.donePct}>{score.pct}%</Text>
            <Text style={styles.doneMsg}>{t(lang, score.pct >= 50 ? 'readerGreat' : 'readerTryAgain')}</Text>
          </View>
          {hasNext ? (
            <TouchableOpacity style={styles.mainBtn} onPress={() => openPart(series.id, partIndex + 1)}>
              <Text style={styles.mainBtnText}>{t(lang, 'readerNextPart')}</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity style={styles.ghostBtn} onPress={() => setPartIndex(null)}>
            <Text style={styles.ghostBtnText}>{t(lang, 'readerBackToSeries')}</Text>
          </TouchableOpacity>
        </ScrollView>
      );
    }
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(partTitle(part, lang), () => setPartIndex(null))}
        <View style={styles.toggleRow}>
          <TouchableOpacity style={[styles.toggle, showPinyin && styles.toggleOn]} onPress={() => setShowPinyin(!showPinyin)}>
            <Text style={styles.toggleText}>Pinyin</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.toggle, showTrans && styles.toggleOn]} onPress={() => setShowTrans(!showTrans)}>
            <Text style={styles.toggleText}>{t(lang, 'readerTranslation')}</Text>
          </TouchableOpacity>
        </View>
        {pickedWord ? (
          <View style={styles.pickedBox}>
            <Text style={styles.pickedHanzi}>{displayHanzi(pickedWord.hanzi, script)}</Text>
            <Text style={styles.pickedPinyin}>{pickedWord.pinyin}</Text>
            <Text style={styles.pickedMeaning}>{meaningOf(pickedWord, lang)}</Text>
          </View>
        ) : null}
        {part.paragraphs.map((p, pi) => (
          <View key={pi} style={styles.paraBox}>
            <View style={styles.paraHead}>
              <Text style={styles.paraZh}>
                {segmentText(p.zh).map((seg, si) => (seg.word ? (
                  <Text
                    key={si}
                    style={styles.wordTap}
                    onPress={() => { setPickedWord(seg.word); speakHanzi(seg.word.hanzi); }}
                  >
                    {displayHanzi(seg.text, script)}
                  </Text>
                ) : (
                  <Text key={si}>{displayHanzi(seg.text, script)}</Text>
                )))}
              </Text>
              <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(p.zh)}>
                <Text style={styles.listenText}>🔊</Text>
              </TouchableOpacity>
            </View>
            {showPinyin ? <Text style={styles.paraPinyin}>{p.pinyin}</Text> : null}
            {showTrans ? <Text style={styles.paraTrans}>{line(p)}</Text> : null}
          </View>
        ))}
        <TouchableOpacity style={styles.mainBtn} onPress={() => setStage('quiz')}>
          <Text style={styles.mainBtnText}>{t(lang, 'readerAnswerQuestions')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // ---------- Chi tiết bộ truyện ----------
  if (series) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(readerTitle(series, lang), () => setSeriesId(null))}
        <View style={[styles.cover, { backgroundColor: series.cover.color }, styles.coverBig]}>
          <Illustration icon={series.cover.icon} size={72} />
          <Text style={[styles.coverHanzi, styles.coverHanziBig]}>{displayHanzi(series.cover.hanzi, script)}</Text>
        </View>
        <Text style={styles.cardZh}>{displayHanzi(series.titleZh, script)} · {series.titlePinyin} · HSK {series.hsk}</Text>
        {series.parts.map((p, idx) => {
          const read = isPartRead(readerProgress, series.id, p.id);
          const unlocked = partUnlocked(readerProgress, series, idx);
          return (
            <TouchableOpacity
              key={p.id}
              style={[styles.partRow, !unlocked && styles.partLocked]}
              disabled={!unlocked}
              onPress={() => openPart(series.id, idx)}
            >
              <View style={[styles.partNum, read && styles.partNumDone]}>
                <Text style={styles.partNumText}>{read ? '✓' : idx + 1}</Text>
              </View>
              <View style={styles.cardMid}>
                <Text style={styles.cardTitle}>{partTitle(p, lang)}</Text>
                <Text style={styles.cardSub}>{displayHanzi(p.titleZh, script)}</Text>
              </View>
              {!unlocked ? <Text style={styles.lockText}>🔒</Text> : null}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  }

  // ---------- Thư viện ----------
  const cont = continueReading(readerProgress);
  const contSeries = cont ? readerById(cont.seriesId) : null;
  const featured = featuredReader();
  const matchHsk = (s) => hskFilter === 0 || s.hsk === hskFilter;
  const popular = popularReaders().filter((s) => s.category === 'series' && matchHsk(s));
  const topics = topicReaders().filter(matchHsk);
  const all = READER_SERIES.filter(matchHsk);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head(t(lang, 'readerTitle'), onBack || null)}
      <Text style={styles.intro}>{t(lang, 'readerIntro')}</Text>

      {cont && contSeries ? (
        <View>
          <Text style={styles.sectionTitle}>{t(lang, 'readerContinue')}</Text>
          <TouchableOpacity style={styles.continueCard} onPress={() => openPart(cont.seriesId, cont.partIndex)}>
            <View style={[styles.cover, { backgroundColor: contSeries.cover.color }]}>
              <Illustration icon={contSeries.cover.icon} size={52} />
              <Text style={styles.coverHanzi}>{displayHanzi(contSeries.cover.hanzi, script)}</Text>
            </View>
            <View style={styles.cardMid}>
              <Text style={styles.cardTitle}>{readerTitle(contSeries, lang)}</Text>
              <Text style={styles.cardSub}>{partTitle(contSeries.parts[cont.partIndex], lang)}</Text>
              <Text style={styles.continueText}>▶ {t(lang, 'readerContinueBtn')}</Text>
            </View>
          </TouchableOpacity>
        </View>
      ) : null}

      {featured ? (
        <View>
          <Text style={styles.sectionTitle}>{t(lang, 'readerStartHere')}</Text>
          {coverCard(featured, true)}
        </View>
      ) : null}

      <View style={styles.chipRow}>
        {[0, 1, 2, 3, 4, 5, 6].map((h) => (
          <TouchableOpacity key={h} style={[styles.chip, hskFilter === h && styles.chipOn]} onPress={() => setHskFilter(h)}>
            <Text style={[styles.chipText, hskFilter === h && styles.chipTextOn]}>{h === 0 ? t(lang, 'readerAll') : 'HSK ' + h}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {popular.length ? (
        <View>
          <Text style={styles.sectionTitle}>{t(lang, 'readerPopularSeries')}</Text>
          {popular.map((s) => coverCard(s, false))}
        </View>
      ) : null}

      {topics.length ? (
        <View>
          <Text style={styles.sectionTitle}>{t(lang, 'readerPopularTopics')}</Text>
          {topics.map((s) => coverCard(s, false))}
        </View>
      ) : null}

      <Text style={styles.sectionTitle}>{t(lang, 'readerAllStories')}</Text>
      {all.length ? all.map((s) => coverCard(s, false)) : (
        <Text style={styles.intro}>{t(lang, 'readerEmpty')}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 40 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { color: COLORS.accent, fontSize: 16, fontWeight: '700' },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.text, flex: 1 },
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text, marginTop: 16, marginBottom: 10 },
  card: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  cardBig: { padding: 14 },
  continueCard: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 2, borderColor: COLORS.accent, alignItems: 'center' },
  cover: { width: 84, height: 84, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  coverBig: { width: '100%', height: 130, marginBottom: 10 },
  coverHanzi: { color: '#FFFFFF', fontSize: 17, fontWeight: '800', marginTop: 2 },
  coverHanziBig: { fontSize: 26 },
  cardMid: { flex: 1, marginLeft: 12 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  cardZh: { color: COLORS.muted, fontSize: 13, marginTop: 2 },
  cardSub: { color: COLORS.muted, fontSize: 13, marginTop: 3 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5, gap: 8 },
  hskBadge: { backgroundColor: COLORS.accentSoft, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  hskBadgeText: { color: COLORS.brown, fontSize: 12, fontWeight: '800' },
  doneText: { color: COLORS.ok, fontSize: 13, fontWeight: '700' },
  continueText: { color: COLORS.accent, fontSize: 14, fontWeight: '800', marginTop: 4 },
  barBg: { height: 7, backgroundColor: COLORS.accentSoft, borderRadius: 999, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 7, backgroundColor: COLORS.accent, borderRadius: 999 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 16 },
  chip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  chipOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  chipText: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  chipTextOn: { color: '#FFFFFF' },
  partRow: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  partLocked: { opacity: 0.55 },
  partNum: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.accentSoft, alignItems: 'center', justifyContent: 'center' },
  partNumDone: { backgroundColor: COLORS.ok },
  partNumText: { color: COLORS.brown, fontSize: 16, fontWeight: '800' },
  lockText: { fontSize: 16 },
  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  toggle: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  toggleOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.accent },
  toggleText: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  pickedBox: { backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: COLORS.accent },
  pickedHanzi: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  pickedPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700' },
  pickedMeaning: { color: COLORS.text, fontSize: 15 },
  paraBox: { backgroundColor: COLORS.card, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  paraHead: { flexDirection: 'row', alignItems: 'flex-start' },
  paraZh: { flex: 1, fontSize: 20, fontWeight: '700', color: COLORS.text, lineHeight: 30 },
  wordTap: { color: COLORS.brown, textDecorationLine: 'underline' },
  listenBtn: { paddingLeft: 10, paddingTop: 2 },
  listenText: { fontSize: 20 },
  paraPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '600', marginTop: 6, lineHeight: 20 },
  paraTrans: { color: COLORS.muted, fontSize: 15, marginTop: 4, lineHeight: 21 },
  qBox: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  qText: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 10 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingVertical: 10, paddingHorizontal: 12, marginBottom: 8 },
  optOk: { backgroundColor: '#E4F5E9', borderColor: COLORS.ok },
  optBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optText: { fontSize: 15, color: COLORS.text },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 13, alignItems: 'center', marginTop: 8 },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  ghostBtn: { borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 10, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.card },
  ghostBtnText: { color: COLORS.text, fontWeight: '700', fontSize: 15 },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 16, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, marginBottom: 8 },
  doneScore: { fontSize: 40, fontWeight: '800', color: COLORS.brown },
  donePct: { fontSize: 20, fontWeight: '700', color: COLORS.accent, marginTop: 2 },
  doneMsg: { fontSize: 15, color: COLORS.muted, marginTop: 8, textAlign: 'center' },
});
