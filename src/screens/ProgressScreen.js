import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { TOPICS, VOCAB, wordsByTopic } from '../data/vocab';
import { answerStats, weakestWords } from '../data/mistakes';
import { GOAL_OPTIONS, currentStreak, bestStreak, last7Days, activityTotals, todayGoalProgress } from '../data/activity';
import { BADGES, badgesEarned, countGoalDays, countSessions } from '../data/weekly';
import { REMINDER_HOURS } from '../data/reminder';
import { habitualHour, smartReminderTime } from '../data/smarthour';
import { todayStr } from '../data/srs';
import { buildExport, serializeExport, exportSummary, exportFileName } from '../data/export';
import { checkForUpdate, downloadAndApplyUpdate, getUpdateInfo } from '../updates';
import { loadBootLog, loadCrashLog, clearLogs } from '../bootlog';
import { APP_VERSION } from '../version';
import CompanionCard from '../components/CompanionCard';
import { COLORS } from '../theme';
import { t, topicName, meaningOf, LANGUAGES } from '../i18n';
import { displayHanzi, SCRIPT_OPTIONS } from '../data/script';

const BADGE_KEY = {
  firstWord: 'badgeFirstWord', words10: 'badgeWords10', words50: 'badgeWords50',
  words100: 'badgeWords100', wordsAll: 'badgeWordsAll', streak3: 'badgeStreak3',
  streak7: 'badgeStreak7', streak30: 'badgeStreak30', answers100: 'badgeAnswers100',
  accuracy90: 'badgeAccuracy90', goal7: 'badgeGoal7', sessions10: 'badgeSessions10',
};

// Nhật ký khởi động (v1.29): hiện mốc khởi động + lỗi gần nhất để chụp màn hình gửi hỗ trợ.
function BootLogCard({ lang }) {
  const [boot, setBoot] = useState([]);
  const [crash, setCrash] = useState([]);
  const reload = () => {
    loadBootLog().then(setBoot).catch(() => {});
    loadCrashLog().then(setCrash).catch(() => {});
  };
  useEffect(reload, []);
  const lastBoot = boot.slice(-8);
  const lastCrash = crash.slice(-5);
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{t(lang, 'bootLogTitle')}</Text>
      <Text style={styles.note}>{t(lang, 'bootLogHint')}</Text>
      {lastBoot.map((line, i) => (
        <Text key={'b' + i} style={styles.logLine}>{line}</Text>
      ))}
      {lastCrash.length ? <Text style={styles.cardTitle}>{t(lang, 'crashLogTitle')}</Text> : null}
      {lastCrash.map((line, i) => (
        <Text key={'c' + i} style={styles.logLine}>{line}</Text>
      ))}
      <TouchableOpacity style={styles.updateBtn} onPress={reload}>
        <Text style={styles.updateBtnText}>{t(lang, 'bootLogReload')}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.updateBtn}
        onPress={() => { clearLogs().then(reload).catch(() => {}); }}
      >
        <Text style={styles.updateBtnText}>{t(lang, 'bootLogClear')}</Text>
      </TouchableOpacity>
    </View>
  );
}

// Màn hình Tiến độ: tổng quan + thống kê chi tiết (độ chính xác, từ hay sai, 7 ngày,
// huy hiệu) + mục tiêu ngày + nhắc học hằng ngày + nút Tự cập nhật (OTA).
export default function ProgressScreen({
  learned, quizStats, premium, premiumDays, lang, script,
  activity, mistakes, reminder, soundOn,
  srs, notebook, notes, levelTests, account, dueReminder, smartReminder,
  onOpenPremium, onResetProgress, onSetGoal, onSetReminder, onSetSound, onSetDueReminder, onSetSmartReminder,
  onPickLang, onPickScript,
  syncConfig, syncStatus, onSaveSyncConfig, onSyncNow,
}) {
  const [syncUrlDraft, setSyncUrlDraft] = useState(null);
  const [syncKeyDraft, setSyncKeyDraft] = useState(null);
  const syncCfg = syncConfig || {};
  const syncUrlVal = syncUrlDraft === null ? (syncCfg.url || '') : syncUrlDraft;
  const syncKeyVal = syncKeyDraft === null ? (syncCfg.anonKey || '') : syncKeyDraft;
  const saveSyncDraft = () => {
    if (onSaveSyncConfig) onSaveSyncConfig({ url: syncUrlVal.trim(), anonKey: syncKeyVal.trim() });
    setSyncUrlDraft(null);
    setSyncKeyDraft(null);
  };
  const [updateMsg, setUpdateMsg] = useState('');
  const [updateBusy, setUpdateBusy] = useState(false);
  const [updateInfo, setUpdateInfo] = useState(null);

  useEffect(() => {
    let alive = true;
    getUpdateInfo()
      .then((info) => { if (alive) setUpdateInfo(info); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const learnedCount = VOCAB.filter((w) => learned[w.id]).length;
  const pct = Math.round((learnedCount / VOCAB.length) * 100);
  const today = todayStr();
  const stats = answerStats(VOCAB, mistakes);
  const weak = weakestWords(VOCAB, mistakes, 5);
  const streak = currentStreak(activity, today);
  const goal = todayGoalProgress(activity, today);
  const week = last7Days(activity, today);
  const totals = activityTotals(activity);
  const sessions = countSessions(activity);
  const earned = badgesEarned({
    learnedCount,
    totalWords: VOCAB.length,
    bestStreak: bestStreak(activity),
    totalAnswers: totals.totalAnswers,
    accuracy: totals.totalAnswers > 0 ? totals.totalCorrect / totals.totalAnswers : 0,
    goalDays: countGoalDays(activity),
    totalSessions: sessions,
  });
  const maxWeekWords = Math.max(1, ...week.map((d) => d.words));
  const estMinutes = sessions * 5;

  const confirmReset = () => {
    Alert.alert(t(lang, 'resetTitle'), t(lang, 'resetBody'), [
      { text: t(lang, 'cancel'), style: 'cancel' },
      { text: t(lang, 'resetConfirm'), style: 'destructive', onPress: () => onResetProgress && onResetProgress() },
    ]);
  };

  const handleCheckUpdate = async () => {
    if (updateBusy) return;
    setUpdateBusy(true);
    setUpdateMsg(t(lang, 'updateChecking'));
    const res = await checkForUpdate();
    if (res.ok && res.available) {
      setUpdateMsg(t(lang, 'updateAvailable'));
      const applied = await downloadAndApplyUpdate();
      if (!applied.applied) setUpdateMsg(t(lang, 'updateApplying'));
    } else if (res.ok) {
      setUpdateMsg(t(lang, 'updateNone'));
    } else if (res.reason === 'disabled') {
      setUpdateMsg(t(lang, 'updateDisabled'));
    } else if (res.reason === 'unavailable') {
      setUpdateMsg(t(lang, 'updateUnavailable'));
    } else {
      setUpdateMsg(t(lang, 'updateError'));
    }
    setUpdateBusy(false);
  };

  const reminderOn = !!(reminder && reminder.enabled);
  const reminderHour = reminder ? reminder.hour : 19;
  const dueOn = !!(dueReminder && dueReminder.enabled);
  const dueHour = dueReminder ? dueReminder.hour : 19;
  const smartOn = !!(smartReminder && smartReminder.enabled);
  const smartHour = smartReminderTime(activity);
  const hasHabit = habitualHour(activity) !== null;

  // Xuất tiến độ: gom toàn bộ tiến độ của tài khoản hiện tại thành JSON rồi chia sẻ.
  const handleExport = async () => {
    const exportObj = buildExport({
      appVersion: APP_VERSION,
      account: account ? { username: account.username, displayName: account.displayName } : null,
      lang,
      script,
      learned,
      quizStats,
      srs: srs || {},
      mistakes,
      activity,
      notebook: notebook || [],
      notes: notes || {},
      levelTests: levelTests || {},
    });
    try {
      await Share.share({ title: exportFileName(exportObj.exportedAt), message: serializeExport(exportObj) });
    } catch (e) {
      // người dùng hủy chia sẻ — bỏ qua
    }
  };
  const summary = exportSummary({
    learned, srs: srs || {}, notebook: notebook || [], notes: notes || {}, quizStats,
  });

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <CompanionCard lang={lang} activity={activity} />
      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'progressTitle')}</Text>
        <Text style={styles.big}>{t(lang, 'learnedLine', { done: learnedCount, total: VOCAB.length, pct })}</Text>
        <View style={styles.barBg}>
          <View style={[styles.barFill, { width: pct + '%' }]} />
        </View>
        <Text style={styles.line}>{t(lang, 'streakLine', { n: streak })}</Text>
        <Text style={styles.line}>
          {goal.reached ? t(lang, 'goalDone') : t(lang, 'goalToday', { done: goal.done, goal: goal.goal })}
        </Text>
        <Text style={styles.subTitle}>{t(lang, 'goalPick')}</Text>
        <View style={styles.chipsRow}>
          {GOAL_OPTIONS.map((g) => (
            <TouchableOpacity
              key={g}
              style={[styles.chip, goal.goal === g && styles.chipOn]}
              onPress={() => onSetGoal && onSetGoal(g)}
            >
              <Text style={[styles.chipText, goal.goal === g && styles.chipTextOn]}>{g}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'settingsTitle')}</Text>
        <Text style={styles.subTitle}>{t(lang, 'language')}</Text>
        <View style={styles.chipsRow}>
          {LANGUAGES.map((l) => (
            <TouchableOpacity
              key={l.code}
              style={[styles.chip, lang === l.code && styles.chipOn]}
              onPress={() => onPickLang && onPickLang(l.code)}
            >
              <Text style={[styles.chipText, lang === l.code && styles.chipTextOn]}>{l.nativeName}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.subTitle}>{t(lang, 'scriptLabel')}</Text>
        <View style={styles.chipsRow}>
          {SCRIPT_OPTIONS.map((o) => (
            <TouchableOpacity
              key={o.id}
              style={[styles.chip, script === o.id && styles.chipOn]}
              onPress={() => onPickScript && onPickScript(o.id)}
            >
              <Text style={[styles.chipText, script === o.id && styles.chipTextOn]}>{t(lang, o.labelKey)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'updateTitle')}</Text>
        <Text style={styles.line}>{t(lang, 'updateVersionLine', { version: APP_VERSION })}</Text>
        {updateInfo && (updateInfo.channel || updateInfo.runtimeVersion) ? (
          <Text style={styles.line}>
            {t(lang, 'updateChannelLine', {
              channel: updateInfo.channel || '—',
              runtime: updateInfo.runtimeVersion || '—',
            })}
          </Text>
        ) : null}
        <TouchableOpacity style={styles.updateBtn} onPress={handleCheckUpdate} disabled={updateBusy}>
          <Text style={styles.updateBtnText}>{'🔄 ' + (updateBusy ? t(lang, 'updateChecking') : t(lang, 'updateCheck'))}</Text>
        </TouchableOpacity>
        {updateMsg ? <Text style={styles.line}>{updateMsg}</Text> : null}
        <Text style={styles.note}>{t(lang, 'updateNote')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'statsTitle')}</Text>
        <Text style={styles.line}>
          {t(lang, 'statsAccuracy', { n: stats.accuracy === null ? 0 : Math.round(stats.accuracy * 100) })}
        </Text>
        <Text style={styles.line}>{t(lang, 'statsSessions', { n: sessions })}</Text>
        <Text style={styles.line}>{t(lang, 'statsStudyTime', { n: estMinutes })}</Text>
        <Text style={styles.subTitle}>{t(lang, 'statsLast7')}</Text>
        {week.map((d) => (
          <View key={d.date} style={styles.dayRow}>
            <Text style={styles.dayDate}>{d.date.slice(5)}{d.goalReached ? ' ✓' : ''}</Text>
            <View style={styles.barBgSmall}>
              <View style={[styles.barFillSmall, { width: Math.round((d.words / maxWeekWords) * 100) + '%' }]} />
            </View>
            <Text style={styles.dayVal}>{d.words}</Text>
          </View>
        ))}
        <Text style={styles.subTitle}>{t(lang, 'statsWeakWords')}</Text>
        {weak.length === 0 ? (
          <Text style={styles.line}>{t(lang, 'smartEmpty')}</Text>
        ) : (
          weak.map((x) => (
            <View key={x.word.id} style={styles.weakRow}>
              <Text style={styles.weakHanzi}>{displayHanzi(x.word.hanzi, script)}</Text>
              <Text style={styles.weakInfo}>
                {x.word.pinyin} · {meaningOf(x.word, lang)} · {t(lang, 'correctLine', { correct: x.seen - x.wrong, total: x.seen })}
              </Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'badgeTitle')}</Text>
        <View style={styles.badgeGrid}>
          {BADGES.map((b) => {
            const on = earned.indexOf(b.id) >= 0;
            return (
              <View key={b.id} style={[styles.badgeItem, on && styles.badgeItemOn]}>
                <Text style={styles.badgeIcon}>{on ? '🏅' : '🔒'}</Text>
                <Text style={[styles.badgeName, on && styles.badgeNameOn]}>{t(lang, BADGE_KEY[b.id])}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'byTopic')}</Text>
        {TOPICS.map((tp) => {
          const ws = wordsByTopic(tp.id);
          const done = ws.filter((w) => learned[w.id]).length;
          return (
            <View key={tp.id} style={styles.row}>
              <Text style={styles.rowName}>{topicName(tp.id, lang)}</Text>
              <Text style={styles.rowVal}>{done}/{ws.length}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'quizStatsTitle')}</Text>
        <Text style={styles.line}>{t(lang, 'playsLine', { n: quizStats.plays })}</Text>
        <Text style={styles.line}>
          {t(lang, 'correctLine', { correct: quizStats.correct, total: quizStats.total })}
          {quizStats.total > 0 ? ` (${Math.round((quizStats.correct / quizStats.total) * 100)}%)` : ''}
        </Text>
        <Text style={styles.line}>{t(lang, 'bestLine', { best: quizStats.best })}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'reminderTitle')}</Text>
        <Text style={styles.line}>{reminderOn ? t(lang, 'reminderOn') : t(lang, 'reminderOff')}</Text>
        <Text style={styles.subTitle}>{t(lang, 'reminderHour')}</Text>
        <View style={styles.chipsRow}>
          {REMINDER_HOURS.map((h) => (
            <TouchableOpacity
              key={h}
              style={[styles.chip, reminderHour === h && styles.chipOn]}
              onPress={() => onSetReminder && onSetReminder({ enabled: true, hour: h, minute: 0 })}
            >
              <Text style={[styles.chipText, reminderHour === h && styles.chipTextOn]}>{h}:00</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity
          style={[styles.premiumBtn, reminderOn && styles.offBtn]}
          onPress={() => onSetReminder && onSetReminder({ enabled: !reminderOn, hour: reminderHour, minute: 0 })}
        >
          <Text style={styles.premiumBtnText}>{reminderOn ? t(lang, 'reminderOff') : t(lang, 'reminderOn')}</Text>
        </TouchableOpacity>
        <Text style={styles.note}>{t(lang, 'reminderNote')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'soundTitle')}</Text>
        <Text style={styles.line}>{soundOn ? t(lang, 'soundOn') : t(lang, 'soundOff')}</Text>
        <TouchableOpacity
          style={[styles.premiumBtn, soundOn && styles.offBtn]}
          onPress={() => onSetSound && onSetSound(!soundOn)}
        >
          <Text style={styles.premiumBtnText}>{soundOn ? t(lang, 'soundOff') : t(lang, 'soundOn')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'premiumName')}</Text>
        <Text style={styles.line}>
          {premium ? t(lang, 'premiumActive', { n: premiumDays }) : t(lang, 'premiumFree')}
        </Text>
        <TouchableOpacity style={styles.premiumBtn} onPress={onOpenPremium}>
          <Text style={styles.premiumBtnText}>{'⭐ ' + t(lang, 'premiumOpen')}</Text>
        </TouchableOpacity>
        <Text style={styles.note}>{t(lang, 'premiumNote')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'dueReminderTitle')}</Text>
        <Text style={styles.line}>{dueOn ? t(lang, 'reminderOn') : t(lang, 'reminderOff')}</Text>
        <Text style={styles.subTitle}>{t(lang, 'reminderHour')}</Text>
        <View style={styles.chipsRow}>
          {REMINDER_HOURS.map((h) => (
            <TouchableOpacity
              key={h}
              style={[styles.chip, dueHour === h && styles.chipOn]}
              onPress={() => onSetDueReminder && onSetDueReminder({ enabled: true, hour: h, minute: 0 })}
            >
              <Text style={[styles.chipText, dueHour === h && styles.chipTextOn]}>{h}:00</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity
          style={[styles.premiumBtn, dueOn && styles.offBtn]}
          onPress={() => onSetDueReminder && onSetDueReminder({ enabled: !dueOn, hour: dueHour, minute: 0 })}
        >
          <Text style={styles.premiumBtnText}>{dueOn ? t(lang, 'reminderOff') : t(lang, 'reminderOn')}</Text>
        </TouchableOpacity>
        <Text style={styles.note}>{t(lang, 'dueReminderNote')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'smartReminderTitle')}</Text>
        <Text style={styles.line}>{t(lang, 'smartReminderDesc')}</Text>
        <Text style={styles.line}>{smartOn ? t(lang, 'reminderOn') : t(lang, 'reminderOff')}</Text>
        <Text style={styles.line}>
          {hasHabit
            ? t(lang, 'smartReminderAt', { h: smartHour })
            : t(lang, 'smartReminderDefault', { h: smartHour })}
        </Text>
        <TouchableOpacity
          style={[styles.premiumBtn, smartOn && styles.offBtn]}
          onPress={() => onSetSmartReminder && onSetSmartReminder({ enabled: !smartOn })}
        >
          <Text style={styles.premiumBtnText}>{smartOn ? t(lang, 'reminderOff') : t(lang, 'reminderOn')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'exportTitle')}</Text>
        <Text style={styles.line}>
          {t(lang, 'exportSummary', { words: summary.learnedCount, srs: summary.srsCount, notebook: summary.notebookCount, notes: summary.notesCount })}
        </Text>
        <TouchableOpacity style={styles.updateBtn} onPress={handleExport}>
          <Text style={styles.updateBtnText}>{'📤 ' + t(lang, 'exportBtn')}</Text>
        </TouchableOpacity>
        <Text style={styles.note}>{t(lang, 'exportNote')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{t(lang, 'syncTitle')}</Text>
        <Text style={styles.note}>{t(lang, 'syncNote')}</Text>
        <Text style={styles.subTitle}>{t(lang, 'syncUrlLabel')}</Text>
        <TextInput
          style={styles.input}
          value={syncUrlVal}
          onChangeText={setSyncUrlDraft}
          onBlur={saveSyncDraft}
          placeholder="https://xxxx.supabase.co"
          placeholderTextColor={COLORS.muted}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Text style={styles.subTitle}>{t(lang, 'syncKeyLabel')}</Text>
        <TextInput
          style={styles.input}
          value={syncKeyVal}
          onChangeText={setSyncKeyDraft}
          onBlur={saveSyncDraft}
          placeholder={t(lang, 'syncKeyPlaceholder')}
          placeholderTextColor={COLORS.muted}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
        />
        <TouchableOpacity
          style={[styles.premiumBtn, syncCfg.enabled && styles.offBtn]}
          onPress={() => onSaveSyncConfig && onSaveSyncConfig({ enabled: !syncCfg.enabled })}
        >
          <Text style={styles.premiumBtnText}>{syncCfg.enabled ? t(lang, 'syncOff') : t(lang, 'syncOn')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.updateBtn} onPress={() => onSyncNow && onSyncNow()} disabled={syncStatus === 'busy'}>
          <Text style={styles.updateBtnText}>{'☁️ ' + t(lang, 'syncNowBtn')}</Text>
        </TouchableOpacity>
        {syncStatus === 'busy' ? <Text style={styles.line}>{t(lang, 'syncBusy')}</Text> : null}
        {syncStatus === 'ok' ? <Text style={styles.line}>{t(lang, 'syncOk')}</Text> : null}
        {syncStatus === 'fail' ? <Text style={styles.line}>{t(lang, 'syncFail')}</Text> : null}
        {syncStatus === 'not-configured' ? <Text style={styles.line}>{t(lang, 'syncNotConfigured')}</Text> : null}
        {syncCfg.lastSyncAt ? (
          <Text style={styles.note}>{t(lang, 'syncLastLine', { time: String(syncCfg.lastSyncAt).slice(0, 16).replace('T', ' ') })}</Text>
        ) : null}
        <Text style={styles.note}>{t(lang, 'syncSqlHint')}</Text>
      </View>

      <BootLogCard lang={lang} />

      <TouchableOpacity style={styles.resetBtn} onPress={confirmReset}>
        <Text style={styles.resetText}>{t(lang, 'resetProgress')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 14,
  },
  title: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 10 },
  subTitle: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginTop: 12, marginBottom: 8 },
  big: { fontSize: 20, color: COLORS.brown, marginBottom: 10 },
  barBg: { height: 12, backgroundColor: COLORS.accentSoft, borderRadius: 999, overflow: 'hidden', marginBottom: 10 },
  barFill: { height: 12, backgroundColor: COLORS.accent, borderRadius: 999 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  chipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  chipText: { fontSize: 15, color: COLORS.text },
  chipTextOn: { color: '#FFFFFF', fontWeight: 'bold' },
  dayRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  dayDate: { fontSize: 13, color: COLORS.muted, width: 64 },
  barBgSmall: { flex: 1, height: 10, backgroundColor: COLORS.accentSoft, borderRadius: 999, overflow: 'hidden' },
  barFillSmall: { height: 10, backgroundColor: COLORS.ok, borderRadius: 999 },
  dayVal: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold', width: 32, textAlign: 'right' },
  weakRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  weakHanzi: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold', marginRight: 10 },
  weakInfo: { fontSize: 14, color: COLORS.text, flex: 1 },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badgeItem: { width: '31%', backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 10, alignItems: 'center', opacity: 0.55 },
  badgeItemOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.accent, opacity: 1 },
  badgeIcon: { fontSize: 22 },
  badgeName: { fontSize: 12, color: COLORS.muted, marginTop: 4, textAlign: 'center' },
  badgeNameOn: { color: COLORS.brownDark, fontWeight: 'bold' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  rowName: { fontSize: 15, color: COLORS.text, flex: 1 },
  rowVal: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold' },
  line: { fontSize: 15, color: COLORS.text, paddingVertical: 3 },
  note: { fontSize: 13, color: COLORS.muted, marginTop: 8, lineHeight: 19 },
  logLine: { fontSize: 11, color: COLORS.text, marginTop: 4, lineHeight: 15 },
  premiumBtn: {
    backgroundColor: COLORS.accent, borderRadius: 14, paddingVertical: 11,
    alignItems: 'center', marginTop: 10,
  },
  offBtn: { backgroundColor: COLORS.muted },
  premiumBtnText: { color: '#4A2C17', fontSize: 15, fontWeight: 'bold' },
  updateBtn: {
    backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13,
    alignItems: 'center', marginTop: 4,
  },
  updateBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  input: {
    backgroundColor: COLORS.bg, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 11, fontSize: 15, color: COLORS.text, marginBottom: 4,
  },
  resetBtn: {
    borderWidth: 1, borderColor: COLORS.bad, borderRadius: 14,
    paddingVertical: 12, alignItems: 'center', marginBottom: 24,
  },
  resetText: { color: COLORS.bad, fontSize: 15, fontWeight: 'bold' },
});
