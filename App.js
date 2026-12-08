import React, { useEffect, useRef, useState } from 'react';
import { Alert, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WordListScreen from './src/screens/WordListScreen';
import ErrorBoundary from './src/components/ErrorBoundary';
import { bootCheckpoint, logCrash } from './src/bootlog';

// v1.29 (điều tra crash mở app lần 3): mọi màn hình trừ màn đầu tiên đều nạp lười —
// require() chỉ chạy khi màn hình được mở lần đầu, nên lỗi ở tầng module của một
// màn hình phụ không còn làm sập lúc mở app, và đường khởi động nhẹ nhất có thể.
function lazyScreen(loader) {
  let Comp = null;
  return function LazyScreen(props) {
    if (!Comp) Comp = loader();
    return React.createElement(Comp, props);
  };
}
const FlashcardScreen = lazyScreen(() => require('./src/screens/FlashcardScreen').default);
const LearnHubScreen = lazyScreen(() => require('./src/screens/LearnHubScreen').default);
const PathScreen = lazyScreen(() => require('./src/screens/PathScreen').default);
const StoryScreen = lazyScreen(() => require('./src/screens/StoryScreen').default);
const StoryBuilderScreen = lazyScreen(() => require('./src/screens/StoryBuilderScreen').default);
const CharCardScreen = lazyScreen(() => require('./src/screens/CharCardScreen').default);
const FlowScreen = lazyScreen(() => require('./src/screens/FlowScreen').default);
const BlocksScreen = lazyScreen(() => require('./src/screens/BlocksScreen').default);
const GameScreen = lazyScreen(() => require('./src/screens/GameScreen').default);
const ReviewScreen = lazyScreen(() => require('./src/screens/ReviewScreen').default);
const StrokeScreen = lazyScreen(() => require('./src/screens/StrokeScreen').default);
const SpeedScreen = lazyScreen(() => require('./src/screens/SpeedScreen').default);
const ListenScreen = lazyScreen(() => require('./src/screens/ListenScreen').default);
const ExamScreen = lazyScreen(() => require('./src/screens/ExamScreen').default);
const GrammarScreen = lazyScreen(() => require('./src/screens/GrammarScreen').default);
const ToneScreen = lazyScreen(() => require('./src/screens/ToneScreen').default);
const TextDeckScreen = lazyScreen(() => require('./src/screens/TextDeckScreen').default);
const HskScreen = lazyScreen(() => require('./src/screens/HskScreen').default);
const LessonScreen = lazyScreen(() => require('./src/screens/LessonScreen').default);
const SpeakScreen = lazyScreen(() => require('./src/screens/SpeakScreen').default);
const TypingScreen = lazyScreen(() => require('./src/screens/TypingScreen').default);
const SmartReviewScreen = lazyScreen(() => require('./src/screens/SmartReviewScreen').default);
const WeeklyScreen = lazyScreen(() => require('./src/screens/WeeklyScreen').default);
const HandwriteScreen = lazyScreen(() => require('./src/screens/HandwriteScreen').default);
const DialogScreen = lazyScreen(() => require('./src/screens/DialogScreen').default);
const SongScreen = lazyScreen(() => require('./src/screens/SongScreen').default);
const NotebookScreen = lazyScreen(() => require('./src/screens/NotebookScreen').default);
const QuickScreen = lazyScreen(() => require('./src/screens/QuickScreen').default);
const DuelScreen = lazyScreen(() => require('./src/screens/DuelScreen').default);
const LevelTestScreen = lazyScreen(() => require('./src/screens/LevelTestScreen').default);
const PinyinScreen = lazyScreen(() => require('./src/screens/PinyinScreen').default);
const PlacementScreen = lazyScreen(() => require('./src/screens/PlacementScreen').default);
const CultureScreen = lazyScreen(() => require('./src/screens/CultureScreen').default);
const AnkiScreen = lazyScreen(() => require('./src/screens/AnkiScreen').default);
const FilmScreen = lazyScreen(() => require('./src/screens/FilmScreen').default);
const VideoScreen = lazyScreen(() => require('./src/screens/VideoScreen').default);
const DictationScreen = lazyScreen(() => require('./src/screens/DictationScreen').default);
const SentenceScreen = lazyScreen(() => require('./src/screens/SentenceScreen').default);
const DictionaryScreen = lazyScreen(() => require('./src/screens/DictionaryScreen').default);
const RadicalScreen = lazyScreen(() => require('./src/screens/RadicalScreen').default);
const ReportScreen = lazyScreen(() => require('./src/screens/ReportScreen').default);
const KidsScreen = lazyScreen(() => require('./src/screens/KidsScreen').default);
const ConfusableScreen = lazyScreen(() => require('./src/screens/ConfusableScreen').default);
const WordWebScreen = lazyScreen(() => require('./src/screens/WordWebScreen').default);
const LongDictScreen = lazyScreen(() => require('./src/screens/LongDictScreen').default);
const NewsScreen = lazyScreen(() => require('./src/screens/NewsScreen').default);
const GrammarNoteScreen = lazyScreen(() => require('./src/screens/GrammarNoteScreen').default);
const SentenceRaceScreen = lazyScreen(() => require('./src/screens/SentenceRaceScreen').default);
const WritingScreen = lazyScreen(() => require('./src/screens/WritingScreen').default);
const WeeklyTestScreen = lazyScreen(() => require('./src/screens/WeeklyTestScreen').default);
const NbFlashScreen = lazyScreen(() => require('./src/screens/NbFlashScreen').default);
const TutorScreen = lazyScreen(() => require('./src/screens/TutorScreen').default);
const ImportScreen = lazyScreen(() => require('./src/screens/ImportScreen').default);
const WorksheetScreen = lazyScreen(() => require('./src/screens/WorksheetScreen').default);
const LifeGameScreen = lazyScreen(() => require('./src/screens/LifeGameScreen').default);
const LongStoryScreen = lazyScreen(() => require('./src/screens/LongStoryScreen').default);
const ComicScreen = lazyScreen(() => require('./src/screens/ComicScreen').default);
const StartPathScreen = lazyScreen(() => require('./src/screens/StartPathScreen').default);
const SpeakStatsScreen = lazyScreen(() => require('./src/screens/SpeakStatsScreen').default);
const FamilyScreen = lazyScreen(() => require('./src/screens/FamilyScreen').default);
const PremiumScreen = lazyScreen(() => require('./src/screens/PremiumScreen').default);
const QuizScreen = lazyScreen(() => require('./src/screens/QuizScreen').default);
const ProgressScreen = lazyScreen(() => require('./src/screens/ProgressScreen').default);
const GuideScreen = lazyScreen(() => require('./src/screens/GuideScreen').default);
const AccountScreen = lazyScreen(() => require('./src/screens/AccountScreen').default);
const DailyWordScreen = lazyScreen(() => require('./src/screens/DailyWordScreen').default);
const ReaderLibraryScreen = lazyScreen(() => require('./src/screens/ReaderLibraryScreen').default);
const FillWordScreen = lazyScreen(() => require('./src/screens/FillWordScreen').default);
const PracticeHubScreen = lazyScreen(() => require('./src/screens/PracticeHubScreen').default);
const NodePathScreen = lazyScreen(() => require('./src/screens/NodePathScreen').default);

// Nhật ký khởi động v1.29: mốc đầu tiên + bắt lỗi JS toàn cục để lần sau có log.
bootCheckpoint('app-module-loaded');
try {
  const ErrorUtils = global.ErrorUtils;
  if (ErrorUtils && ErrorUtils.setGlobalHandler) {
    const prevHandler = ErrorUtils.getGlobalHandler && ErrorUtils.getGlobalHandler();
    ErrorUtils.setGlobalHandler((error, isFatal) => {
      logCrash(isFatal ? 'js-fatal' : 'js-error', error);
      if (prevHandler) prevHandler(error, isFatal);
    });
  }
} catch (e) {}
import {
  loadLearned, saveLearned, loadQuizStats, recordQuiz,
  loadLang, saveLang, resetProgress,
  loadScript, saveScript,
  loadSrs, saveSrs,
  loadMistakes, saveMistakes,
  loadActivity, saveActivity,
  loadNotebook, saveNotebook,
  loadLevelTests, saveLevelTests,
  loadNotes, saveNotes,
  loadDueReminder, saveDueReminder,
  loadGrammarNotebook, saveGrammarNotebook,
  loadWriting, saveWriting,
  loadWeeklyTest, saveWeeklyTest,
  loadHskTests, saveHskTests,
  loadSpeakStats, saveSpeakStats,
  loadStories, saveStories,
  loadChapterProgress, saveChapterProgress,
  loadSmartReminder, saveSmartReminder,
  loadProfileSummaries,
  loadReminder, saveReminder,
  loadSound, saveSound,
  loadAccounts, saveAccounts, loadSession, saveSession, deleteAccountData,
  loadSyncConfig, saveSyncConfig, saveQuizStats,
  loadDailyWord, saveDailyWord,
  loadReaderProgress, saveReaderProgress,
} from './src/storage';
import { buildExport } from './src/data/export';
import { buildSyncPayload, makeUserKey, makeDeviceId, defaultSyncConfig, validateSyncConfig } from './src/data/sync';
import { syncNow } from './src/syncclient';
import { dueWordIds, gradeSrs, todayStr } from './src/data/srs';
import { recordAnswer } from './src/data/mistakes';
import { emptyActivity, recordActivity, setDailyGoal } from './src/data/activity';
import { recordLevelTest } from './src/data/extra';
import { normalizeReminder, applyReminder } from './src/data/reminder';
import { gradeAnki } from './src/data/anki';
import { setNote } from './src/data/notes';
import { normalizeDueReminder, applyDueReminder, dueCountOn } from './src/data/duereminder';
import { normalizeSmartReminder, applySmartReminder } from './src/data/smarthour';
import { recordHskTest } from './src/data/hsk';
import { normalizeStories } from './src/data/storybuilder';
import { recordSpeakingAttempt } from './src/data/speakstats';
import { weekScore } from './src/data/weekly';
import { currentStreak, activityTotals } from './src/data/activity';
import { checkForUpdate, downloadAndApplyUpdate } from './src/updates';
import { APP_VERSION } from './src/version';
import { setSoundEnabled, playCorrect, playWrong, playLevelUp, playQuest } from './src/sound';
import Celebration from './src/components/Celebration';
import { xpFromActivity, levelFromXp, questsStatus } from './src/data/xp';
import { dayStats, isGoalDay } from './src/data/activity';
import {
  validateRegistration, createAccountRecord, findAccount, verifyPassword, publicProfile,
} from './src/data/accounts';
import { VOCAB } from './src/data/vocab';
import { ensureDailyWord } from './src/data/dailyword';
import { idiomById } from './src/data/idioms';
import { DEFAULT_SCRIPT, isSupportedScript } from './src/data/script';
import { isPremium, activatePremium, featureNeedsPremium, purchaseWithGooglePlay, premiumDaysLeft } from './src/data/premium';
import { DEFAULT_LANG, isSupportedLang, t } from './src/i18n';
import { COLORS } from './src/theme';

export default function App() {
  const [tab, setTab] = useState('learn');
  const [learnView, setLearnView] = useState(null); // null | 'path' | 'lesson' | 'speak' | 'typing' | 'smart' | 'weekly' | 'handwrite' | 'dialog' | 'song' | 'notebook' | 'quick' | 'duel' | 'leveltest' | 'story' | 'blocks' | 'game' | 'review' | 'strokes' | 'speed' | 'listen' | 'exam' | 'grammar' | 'tones' | 'textdeck' | 'hsk' | 'pinyin' | 'placement' | 'culture' | 'anki' | 'film' | 'dictation' | 'sentence' | 'dictionary' | 'radicals' | 'report' | 'kids' | 'confusables' | 'wordweb'
  const [wordWebWord, setWordWebWord] = useState(null); // từ trung tâm của Mạng từ
  const [lang, setLang] = useState(DEFAULT_LANG);
  const [script, setScript] = useState(DEFAULT_SCRIPT); // dạng chữ Hán: giản thể (mặc định) / phồn thể
  const [learned, setLearned] = useState({});
  const [quizStats, setQuizStats] = useState({ plays: 0, correct: 0, total: 0, best: 0 });
  const [srs, setSrs] = useState({});
  const [mistakes, setMistakes] = useState({});
  const [activity, setActivity] = useState(emptyActivity());
  const [notebook, setNotebook] = useState([]);
  const [levelTests, setLevelTests] = useState({});
  const [notes, setNotes] = useState({});
  const [dueReminder, setDueReminder] = useState(normalizeDueReminder(null));
  const [smartReminder, setSmartReminder] = useState(normalizeSmartReminder(null));
  const [grammarNotebook, setGrammarNotebook] = useState([]);
  const [writing, setWriting] = useState({});
  const [weeklyTest, setWeeklyTest] = useState(null);
  const [hskTests, setHskTests] = useState({});
  const [speakStats, setSpeakStats] = useState([]);
  const [myStories, setMyStories] = useState([]);
  const [chapterProgress, setChapterProgress] = useState({ readChapters: 0 });
  const [readerProgress, setReaderProgress] = useState({ read: {}, lastRead: null }); // tiến độ truyện phân cấp (v1.34)
  const [familyProfiles, setFamilyProfiles] = useState([]);
  const [reminder, setReminder] = useState(normalizeReminder(null));
  const [soundOn, setSoundOn] = useState(true);
  const [levelTestId, setLevelTestId] = useState(null);
  const [showPremium, setShowPremium] = useState(false);
  const [flashWords, setFlashWords] = useState(null);
  const [quizWords, setQuizWords] = useState(null); // trắc nghiệm theo nhóm từ đang lọc (theo cấp HSK)
  const [accounts, setAccounts] = useState([]);
  const [account, setAccount] = useState(null); // bản ghi tài khoản đang đăng nhập (null = khách)
  const [showAccount, setShowAccount] = useState(false);
  const [syncConfig, setSyncConfig] = useState(defaultSyncConfig());
  const [syncStatus, setSyncStatus] = useState('idle'); // idle | busy | ok | fail | not-configured
  const [celebration, setCelebration] = useState(null); // {title, subtitle} ăn mừng (v1.32)
  const [dailyWord, setDailyWord] = useState(null); // {date, wordId, idiomId, idiomDone} — "Mỗi ngày 1 từ mới" (v1.33)
  const celebBase = useRef(null); // mốc XP/cấp/mục tiêu để phát hiện khoảnh khắc ăn mừng

  const accountId = account ? account.id : null;

  const loadProgressFor = async (id) => {
    const freshLearned = await loadLearned(id);
    setLearned(freshLearned);
    setQuizStats(await loadQuizStats(id));
    const freshSrs = await loadSrs(id);
    setSrs(freshSrs);
    setMistakes(await loadMistakes(id));
    const savedActivity = await loadActivity(id);
    setActivity(savedActivity || emptyActivity());
    setNotebook(await loadNotebook(id));
    setLevelTests(await loadLevelTests(id));
    setNotes(await loadNotes(id));
    setGrammarNotebook(await loadGrammarNotebook(id));
    setWriting(await loadWriting(id));
    setWeeklyTest(await loadWeeklyTest(id));
    setHskTests(await loadHskTests(id));
    setSpeakStats(await loadSpeakStats(id));
    setMyStories(normalizeStories(await loadStories(id)));
    setChapterProgress(await loadChapterProgress(id));
    setReaderProgress(await loadReaderProgress(id));
    const savedScript = await loadScript(id);
    setScript(isSupportedScript(savedScript) ? savedScript : DEFAULT_SCRIPT);
    // "Mỗi ngày 1 từ mới": giữ từ/thành ngữ đã chọn cho hôm nay, sang ngày mới chọn lại.
    const savedDaily = await loadDailyWord(id);
    const ensuredDaily = ensureDailyWord(savedDaily, VOCAB, freshLearned, todayStr());
    setDailyWord(ensuredDaily);
    if (ensuredDaily.changed) saveDailyWord(ensuredDaily, id);
    return { learned: freshLearned, srs: freshSrs };
  };

  useEffect(() => {
    bootCheckpoint('app-mounted');
    (async () => {
     try {
      const saved = await loadLang();
      if (isSupportedLang(saved)) setLang(saved);
      const list = await loadAccounts();
      setAccounts(list);
      const sessionId = await loadSession();
      const current = list.find((a) => a.id === sessionId) || null;
      setAccount(current);
      const fresh = await loadProgressFor(current ? current.id : null);
      setReminder(normalizeReminder(await loadReminder()));
      // Nhắc ôn từ đến hạn: đặt lại mỗi lần mở app để số từ trong thông báo luôn mới.
      const initLang = isSupportedLang(saved) ? saved : DEFAULT_LANG;
      const savedDue = normalizeDueReminder(await loadDueReminder());
      setDueReminder(savedDue);
      applyDueReminder(
        savedDue,
        t(initLang, 'dueReminderTitle'),
        t(initLang, 'dueReminderBody', { n: dueCountOn(VOCAB, fresh.srs, fresh.learned, todayStr()) }),
      );
      // Nhắc ôn thông minh: đặt lại theo giờ học quen thuộc của tài khoản hiện tại.
      const savedSmart = normalizeSmartReminder(await loadSmartReminder());
      setSmartReminder(savedSmart);
      const freshActivity = await loadActivity(current ? current.id : null);
      applySmartReminder(savedSmart, freshActivity, t(initLang, 'smartReminderTitle'), t(initLang, 'dueReminderBody', { n: dueCountOn(VOCAB, fresh.srs, fresh.learned, todayStr()) }));
      const savedSound = await loadSound();
      setSoundOn(savedSound);
      setSoundEnabled(savedSound);
      const savedSync = await loadSyncConfig();
      if (savedSync) {
        if (!savedSync.deviceId) savedSync.deviceId = makeDeviceId();
        setSyncConfig(Object.assign(defaultSyncConfig(), savedSync));
      }
      bootCheckpoint('storage-loaded');
      // Tự cập nhật OTA: kiểm tra bản mới khi mở app, có thì tải + áp dụng (không cần cài lại APK).
      checkForUpdate().then((res) => {
        if (res.ok && res.available) downloadAndApplyUpdate();
      }).catch(() => {});
     } catch (e) {
      logCrash('boot-load', e);
      // Phòng thủ khởi động (v1.28): lỗi tải dữ liệu/thông báo lúc mở app
      // không được làm sập màn hình đầu tiên — app vẫn mở với dữ liệu mặc định.
     }
    })();
  }, []);

  const pickLang = (code) => {
    setLang(code);
    saveLang(code);
  };

  // Ăn mừng (v1.32): phát hiện lên cấp / đạt mục tiêu ngày / xong hết nhiệm vụ ngày
  // từ thay đổi nhật ký hoạt động. Lần chạy đầu chỉ ghi mốc, không ăn mừng.
  useEffect(() => {
    const today = todayStr();
    const level = levelFromXp(xpFromActivity(activity));
    const goalReached = isGoalDay(activity, today);
    const quests = questsStatus(activity, today);
    const questsAll = quests.length > 0 && quests.every((q) => q.done);
    const base = celebBase.current;
    celebBase.current = { level, goalReached, questsAll, day: today };
    if (!base || base.day !== today) return;
    if (level > base.level) {
      playLevelUp();
      setCelebration({ title: t(lang, 'celebrateLevelUp'), subtitle: t(lang, 'celebrateLevelUpSub', { n: level }) });
    } else if (questsAll && !base.questsAll) {
      playQuest();
      setCelebration({ title: t(lang, 'celebrateQuests'), subtitle: t(lang, 'celebrateQuestsSub') });
    } else if (goalReached && !base.goalReached) {
      playQuest();
      setCelebration({ title: t(lang, 'celebrateGoal'), subtitle: t(lang, 'celebrateGoalSub', { n: dayStats(activity, today).words }) });
    }
  }, [activity, lang]);

  const pickScript = (id) => {
    setScript(id);
    saveScript(id, accountId);
  };

  // ---------- Đồng bộ nhiều thiết bị (v1.25) ----------
  // Người dùng tự điền cấu hình dịch vụ của mình (Supabase URL + anon key).
  // Đồng bộ: gom tiến độ hiện tại → kéo bản trên máy chủ → gộp mới nhất thắng
  // → đẩy bản gộp lên → áp bản gộp vào máy này.

  const handleSaveSyncConfig = (partial) => {
    setSyncConfig((prev) => {
      const next = Object.assign({}, prev, partial || {});
      if (!next.deviceId) next.deviceId = makeDeviceId();
      saveSyncConfig(next);
      return next;
    });
  };

  const applySyncedData = (data) => {
    const d = data || {};
    if (d.learned) { setLearned(d.learned); saveLearned(d.learned, accountId); }
    if (d.quizStats) { setQuizStats(d.quizStats); saveQuizStats(d.quizStats, accountId); }
    if (d.srs) { setSrs(d.srs); saveSrs(d.srs, accountId); }
    if (d.mistakes) { setMistakes(d.mistakes); saveMistakes(d.mistakes, accountId); }
    if (d.activity) { setActivity(d.activity); saveActivity(d.activity, accountId); }
    if (Array.isArray(d.notebook)) { setNotebook(d.notebook); saveNotebook(d.notebook, accountId); }
    if (d.notes) { setNotes(d.notes); saveNotes(d.notes, accountId); }
    if (d.levelTests) { setLevelTests(d.levelTests); saveLevelTests(d.levelTests, accountId); }
  };

  const handleSyncNow = async () => {
    if (syncStatus === 'busy') return;
    if (!validateSyncConfig(syncConfig).ok || !syncConfig.enabled) {
      setSyncStatus('not-configured');
      return;
    }
    setSyncStatus('busy');
    const localExport = buildExport({
      appVersion: APP_VERSION,
      account: account ? { username: account.username, displayName: account.displayName } : null,
      lang,
      script,
      learned,
      quizStats,
      srs,
      mistakes,
      activity,
      notebook,
      notes,
      levelTests,
    });
    const localPayload = buildSyncPayload(localExport);
    const res = await syncNow(syncConfig, makeUserKey(account), localPayload);
    if (res.ok && res.merged) {
      applySyncedData(res.merged.data);
      handleSaveSyncConfig({ lastSyncAt: new Date().toISOString() });
      setSyncStatus('ok');
    } else {
      setSyncStatus(res.reason === 'not-configured' || res.reason === 'disabled' ? 'not-configured' : 'fail');
    }
  };

  // ---------- Lặp lại ngắt quãng (cốt lõi): mọi từ đã học đều vào lịch ôn ----------

  // Đưa một từ vào lịch ôn / chấm lại lịch ôn theo kết quả trả lời.
  const scheduleWord = (wordId, grade) => {
    if (!wordId) return;
    setSrs((prev) => {
      const next = Object.assign({}, prev);
      next[wordId] = gradeSrs(prev[wordId], grade, todayStr());
      saveSrs(next, accountId);
      return next;
    });
  };

  // Đưa nhiều từ vào lịch ôn (câu hội thoại/bài hát/truyện vừa học).
  const handleScheduleWords = (wordIds) => {
    (wordIds || []).forEach((id) => scheduleWord(id, 'easy'));
  };

  const toggleLearned = (id) => {
    setLearned((prev) => {
      const turningOn = !prev[id];
      const next = Object.assign({}, prev, { [id]: turningOn });
      saveLearned(next, accountId);
      if (turningOn) {
        bumpActivity({ words: 1 });
        scheduleWord(id, 'easy');
      }
      return next;
    });
  };

  // ---------- Ghi nhận học tập (từ hay sai + nhật ký ngày + mục tiêu) ----------

  const bumpActivity = (patch) => {
    setActivity((prev) => {
      const next = recordActivity(prev, todayStr(), Object.assign({}, patch, { hour: new Date().getHours() }));
      saveActivity(next, accountId);
      return next;
    });
  };

  // Mỗi câu trả lời bài tập: ghi thống kê từ hay sai + nhật ký ngày +
  // chấm lại lịch ôn ngắt quãng (sai → ôn lại ngay hôm nay, đúng → giãn lịch).
  const handleAnswer = (wordId, correct) => {
    if (!wordId) return;
    setMistakes((prev) => {
      const next = recordAnswer(prev, wordId, correct, todayStr());
      saveMistakes(next, accountId);
      return next;
    });
    bumpActivity({ answers: 1, correct: correct ? 1 : 0 });
    if (learned[wordId] || srs[wordId]) scheduleWord(wordId, correct ? 'hard' : 'again');
    if (correct) playCorrect(); else playWrong();
  };

  // Một lượt học hoàn thành (bài học theo bước, truyện, luyện nói...).
  const handleSession = () => bumpActivity({ sessions: 1 });

  // Đánh dấu đã học từ bài học theo bước (không tắt như toggle) + đưa vào lịch ôn.
  const handleMarkLearned = (id) => {
    setLearned((prev) => {
      if (prev[id]) return prev;
      const next = Object.assign({}, prev, { [id]: true });
      saveLearned(next, accountId);
      bumpActivity({ words: 1 });
      scheduleWord(id, 'easy');
      return next;
    });
  };

  // Vòng học 4 phần (SRS là cốt lõi): từ mới được đánh dấu đã học + vào lịch ôn theo
  // mức chấm từ kết quả kiểm tra/nói ('again' | 'hard' | 'easy'). Từ đã học rồi thì
  // lịch ôn đã được cập nhật ngay khi trả lời kiểm tra (handleAnswer) nên bỏ qua.
  const handleMarkLearnedGrade = (id, grade) => {
    setLearned((prev) => {
      if (prev[id]) return prev;
      const next = Object.assign({}, prev, { [id]: true });
      saveLearned(next, accountId);
      bumpActivity({ words: 1 });
      scheduleWord(id, grade || 'easy');
      return next;
    });
  };

  // Học thành ngữ của ngày: đưa vào lịch ôn + ghi một lượt học + đánh dấu đã học hôm nay.
  const handleLearnIdiom = (idiomId) => {
    if (!idiomId) return;
    scheduleWord(idiomId, 'easy');
    bumpActivity({ sessions: 1 });
    setDailyWord((prev) => {
      const next = Object.assign({}, prev, { idiomDone: true });
      saveDailyWord(next, accountId);
      return next;
    });
  };

  const handleSetGoal = (goal) => {
    setActivity((prev) => {
      const next = setDailyGoal(prev, goal);
      saveActivity(next, accountId);
      return next;
    });
  };

  const handleSetReminder = async (nextReminder) => {
    const normalized = normalizeReminder(nextReminder);
    setReminder(normalized);
    await saveReminder(normalized);
    await applyReminder(normalized, t(lang, 'reminderTitle'), t(lang, 'goalToday', { done: 0, goal: activity.goal || 10 }));
  };

  // Nhắc ôn từ đến hạn: thông báo ghi số từ đến hạn tại lúc đặt lịch.
  const handleSetDueReminder = async (nextReminder) => {
    const normalized = normalizeDueReminder(nextReminder);
    setDueReminder(normalized);
    await saveDueReminder(normalized);
    await applyDueReminder(
      normalized,
      t(lang, 'dueReminderTitle'),
      t(lang, 'dueReminderBody', { n: dueCountOn(VOCAB, srs, learned, todayStr()) }),
    );
  };

  const handleSetSound = (on) => {
    setSoundOn(on);
    setSoundEnabled(on);
    saveSound(on);
    if (on) playCorrect();
  };

  const handleSaveNotebook = (list) => {
    setNotebook(list);
    saveNotebook(list, accountId);
  };

  // Ghi chú cá nhân cho từng từ (lưu theo tài khoản).
  const handleSaveNote = (wordId, text) => {
    setNotes((prev) => {
      const next = setNote(prev, wordId, text);
      saveNotes(next, accountId);
      return next;
    });
  };

  const handleRecordLevelTest = (levelId, result) => {
    setLevelTests((prev) => {
      const next = recordLevelTest(prev, levelId, result);
      saveLevelTests(next, accountId);
      return next;
    });
  };

  // ---------- Tính năng vòng 4 (v1.18) ----------

  const handleSaveGrammarNotebook = (list) => {
    setGrammarNotebook(list);
    saveGrammarNotebook(list, accountId);
  };

  const handleSaveWriting = (promptId, draft) => {
    setWriting((prev) => {
      const next = Object.assign({}, prev, { [promptId]: draft });
      saveWriting(next, accountId);
      return next;
    });
  };

  const handleSaveWeeklyTest = (state) => {
    setWeeklyTest(state);
    saveWeeklyTest(state, accountId);
  };

  const handleSaveChapterProgress = (state) => {
    setChapterProgress(state);
    saveChapterProgress(state, accountId);
  };

  const handleSaveReaderProgress = (state) => {
    setReaderProgress(state);
    saveReaderProgress(state, accountId);
  };

  const handleRecordHskTest = (level, result) => {
    setHskTests((prev) => {
      const next = recordHskTest(prev, level, result);
      saveHskTests(next, accountId);
      return next;
    });
  };

  // Truyện của tôi (Story Builder): lưu danh sách truyện tự ghép theo tài khoản.
  const handleSaveStories = (list) => {
    setMyStories(list);
    saveStories(list, accountId);
  };

  const handleRecordSpeaking = (attempt) => {
    setSpeakStats((prev) => {
      const next = recordSpeakingAttempt(prev, attempt);
      saveSpeakStats(next, accountId);
      return next;
    });
  };

  // Nhắc ôn thông minh: đặt nhắc vào giờ học quen thuộc (định danh riêng, không đụng nhắc khác).
  const handleSetSmartReminder = async (nextReminder) => {
    const normalized = normalizeSmartReminder(nextReminder);
    setSmartReminder(normalized);
    await saveSmartReminder(normalized);
    await applySmartReminder(
      normalized,
      activity,
      t(lang, 'smartReminderTitle'),
      t(lang, 'dueReminderBody', { n: dueCountOn(VOCAB, srs, learned, todayStr()) }),
    );
  };

  // Nạp tóm tắt mọi hồ sơ trên máy cho bảng điểm gia đình (khách + các tài khoản).
  const loadFamilyProfiles = async () => {
    const summaries = await loadProfileSummaries(accounts, t(lang, 'familyGuest'));
    const today = todayStr();
    const profiles = summaries.map((s) => {
      const totals = activityTotals(s.activity);
      return {
        id: s.id,
        name: s.name,
        learnedCount: s.learnedCount,
        weekScore: weekScore(s.activity, today),
        streak: currentStreak(s.activity, today),
        totalAnswers: totals.totalAnswers,
        totalCorrect: totals.totalCorrect,
      };
    });
    setFamilyProfiles(profiles);
  };

  // ---------- Premium (chưa thu tiền thật — điểm nối CH Play ở data/premium.js) ----------
  const premium = isPremium(account);

  // Số mục đã học đến hạn ôn hôm nay (cốt lõi SRS) — hiện ở Học thêm + cổng nhắc ôn trước khi học mới.
  const dueReviewCount = VOCAB.filter((w) => {
    if (!learned[w.id]) return false;
    const s = srs[w.id];
    return !s || !s.due || s.due <= todayStr();
  }).length;

  // Học mới: còn mục đến hạn ôn thì nhắc rõ ôn trước (vẫn cho học tiếp nếu người học chọn).
  const NEW_LEARNING_VIEWS = ['lesson', 'path', 'speak', 'typing', 'story', 'dialog', 'song', 'blocks', 'strokes', 'handwrite', 'grammar', 'tones', 'textdeck', 'hsk', 'notebook', 'quick', 'duel', 'leveltest', 'film', 'dictation', 'sentence', 'radicals', 'kids', 'confusables', 'longdict', 'news', 'grammarnote', 'sentencerace', 'writing', 'weeklytest', 'nbflash', 'flow', 'charcard', 'tutor', 'importcards', 'worksheet', 'lifegame', 'longstory', 'comic', 'startpath'];
  const openLearn = (view) => {
    if (view === 'family') loadFamilyProfiles();
    if (featureNeedsPremium(view) && !premium) { setShowPremium(true); return; }
    if (dueReviewCount > 0 && NEW_LEARNING_VIEWS.indexOf(view) >= 0) {
      Alert.alert(t(lang, 'srsDueTitle'), t(lang, 'srsDueBody', { n: dueReviewCount }), [
        { text: t(lang, 'srsReviewNow'), onPress: () => setLearnView('review') },
        { text: t(lang, 'srsLearnAnyway'), onPress: () => setLearnView(view) },
      ]);
      return;
    }
    setLearnView(view);
  };

  const handleBuyPremium = (planId) => purchaseWithGooglePlay(planId);

  // Nút dùng thử: kích hoạt Premium ngay trên máy theo tài khoản (không qua thanh toán).
  const handleTrialPremium = async (planId) => {
    if (!account) return;
    const updated = activatePremium(account, planId);
    const next = accounts.map((a) => (a.id === account.id ? updated : a));
    setAccounts(next);
    setAccount(updated);
    await saveAccounts(next);
  };

  const handleQuizFinish = async (correct, total) => {
    const s = await recordQuiz(correct, total, accountId);
    setQuizStats(s);
  };

  const handleResetProgress = async () => {
    const fresh = await resetProgress(accountId);
    const ensuredDaily = ensureDailyWord(null, VOCAB, fresh.learned || {}, todayStr());
    setDailyWord(ensuredDaily);
    saveDailyWord(ensuredDaily, accountId);
    setLearned(fresh.learned);
    setQuizStats(fresh.quizStats);
    setSrs(fresh.srs || {});
    setMistakes(fresh.mistakes || {});
    setActivity(fresh.activity || emptyActivity());
    setLevelTests(fresh.levelTests || {});
    setWeeklyTest(fresh.weeklyTest || null);
    setHskTests(fresh.hskTests || {});
    setSpeakStats(fresh.speakStats || []);
  };

  // Chấm ôn lặp lại một từ: 'again' | 'hard' | 'easy' → cập nhật lịch + lưu theo tài khoản.
  const handleGradeSrs = (wordId, grade) => {
    const next = Object.assign({}, srs);
    next[wordId] = gradeSrs(srs[wordId], grade, todayStr());
    setSrs(next);
    saveSrs(next, accountId);
  };

  // Chấm thẻ Anki: 'again' | 'hard' | 'good' | 'easy' → lịch SRS + đánh dấu đã học nếu là thẻ mới.
  const handleGradeAnki = (wordId, grade) => {
    const next = Object.assign({}, srs);
    next[wordId] = gradeAnki(srs[wordId], grade, todayStr());
    setSrs(next);
    saveSrs(next, accountId);
    if (!learned[wordId]) {
      const nextLearned = Object.assign({}, learned, { [wordId]: true });
      setLearned(nextLearned);
      saveLearned(nextLearned, accountId);
      bumpActivity({ words: 1 });
    }
  };

  // ---------- Tài khoản ----------
  const handleLogin = async (username, password) => {
    const found = findAccount(accounts, username);
    if (!found || !verifyPassword(found, password)) return 'errWrongLogin';
    setAccount(found);
    await saveSession(found.id);
    await loadProgressFor(found.id);
    setShowAccount(false);
    return null;
  };

  const handleRegister = async (username, password, confirm, displayName) => {
    const err = validateRegistration(username, password, confirm, accounts);
    if (err) return err;
    const record = createAccountRecord(username, password, displayName);
    const next = accounts.concat([record]);
    setAccounts(next);
    await saveAccounts(next);
    setAccount(record);
    await saveSession(record.id);
    await loadProgressFor(record.id);
    setShowAccount(false);
    return null;
  };

  const handleLogout = async () => {
    setAccount(null);
    await saveSession(null);
    await loadProgressFor(null);
    setShowAccount(false);
  };

  const handleDeleteAccount = async () => {
    if (!account) return;
    const next = accounts.filter((a) => a.id !== account.id);
    setAccounts(next);
    await saveAccounts(next);
    await deleteAccountData(account.id);
    setAccount(null);
    await saveSession(null);
    await loadProgressFor(null);
    setShowAccount(false);
  };

  // Chuỗi màn hình phụ dùng chung cho tab Học + tab Luyện tập (v1.34):
  // learnView quyết định màn hình, fallback là trung tâm của tab đang mở.
  const renderSubView = (fallback) => (
          learnView === 'quiz' ? (
            <QuizScreen onFinish={handleQuizFinish} onReviewWords={setFlashWords} onAnswer={handleAnswer} lang={lang} script={script} onClose={() => setLearnView(null)} />
          ) : learnView === 'words' ? (
            <View style={{ flex: 1 }}>
              <TouchableOpacity style={{ paddingHorizontal: 16, paddingTop: 12 }} onPress={() => setLearnView(null)}>
                <Text style={{ color: COLORS.accent, fontSize: 16, fontWeight: '700' }}>‹ {t(lang, 'back')}</Text>
              </TouchableOpacity>
              <WordListScreen learned={learned} lang={lang} script={script} notes={notes} onSaveNote={handleSaveNote} onToggleLearned={toggleLearned} onOpenFlashcards={setFlashWords} onOpenQuiz={setQuizWords} />
            </View>
          ) : learnView === 'guide' ? (
            <View style={{ flex: 1 }}>
              <TouchableOpacity style={{ paddingHorizontal: 16, paddingTop: 12 }} onPress={() => setLearnView(null)}>
                <Text style={{ color: COLORS.accent, fontSize: 16, fontWeight: '700' }}>‹ {t(lang, 'back')}</Text>
              </TouchableOpacity>
              <GuideScreen lang={lang} />
            </View>
          ) : learnView === 'fillword' ? (
            <FillWordScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'nodepath' ? (
            <NodePathScreen lang={lang} learned={learned} activity={activity} onOpenFlashcards={setFlashWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'readers' ? (
            <ReaderLibraryScreen lang={lang} script={script} readerProgress={readerProgress} onSaveReaderProgress={handleSaveReaderProgress} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setLearnView(null)} />
          ) :           learnView === 'dailyword' ? (
            <DailyWordScreen
              lang={lang}
              script={script}
              word={dailyWordObj}
              idiom={dailyIdiomObj}
              learned={learned}
              srs={srs}
              idiomDone={!!(dailyWord && dailyWord.idiomDone)}
              allLearned={allWordsLearned}
              onMarkLearnedGrade={handleMarkLearnedGrade}
              onAnswer={handleAnswer}
              onLearnIdiom={handleLearnIdiom}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'path' ? (
            <PathScreen
              lang={lang}
              learned={learned}
              premium={premium}
              levelTests={levelTests}
              onOpenPremium={() => setShowPremium(true)}
              onOpenFlashcards={setFlashWords}
              onOpenLevelTest={(id) => { setLevelTestId(id); setLearnView('leveltest'); }}
              onOpenPinyin={() => setLearnView('pinyin')}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'leveltest' ? (
            <LevelTestScreen
              lang={lang}
              script={script}
              levelId={levelTestId}
              levelTests={levelTests}
              onRecordLevelTest={handleRecordLevelTest}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onBack={() => setLearnView('path')}
            />
          ) : learnView === 'lesson' ? (
            <LessonScreen
              lang={lang}
              script={script}
              learned={learned}
              onMarkLearned={handleMarkLearned}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'speak' ? (
            <SpeakScreen
              lang={lang}
              script={script}
              learned={learned}
              mistakes={mistakes}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onRecordSpeaking={handleRecordSpeaking}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'typing' ? (
            <TypingScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'smart' ? (
            <SmartReviewScreen
              lang={lang}
              script={script}
              learned={learned}
              mistakes={mistakes}
              srs={srs}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onOpenFlashcards={setFlashWords}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'weekly' ? (
            <WeeklyScreen lang={lang} activity={activity} onBack={() => setLearnView(null)} />
          ) : learnView === 'handwrite' ? (
            <HandwriteScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'dialog' ? (
            <DialogScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'song' ? (
            <SongScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'notebook' ? (
            <NotebookScreen
              lang={lang}
              script={script}
              notebook={notebook}
              onSaveNotebook={handleSaveNotebook}
              onOpenFlashcards={setFlashWords}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'quick' ? (
            <QuickScreen
              lang={lang}
              script={script}
              learned={learned}
              mistakes={mistakes}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'duel' ? (
            <DuelScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'story' ? (
            <StoryScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'storybuilder' ? (
            <StoryBuilderScreen
              lang={lang}
              script={script}
              learned={learned}
              stories={myStories}
              onSaveStories={handleSaveStories}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'charcard' ? (
            <CharCardScreen
              lang={lang}
              script={script}
              learned={learned}
              srs={srs}
              onToggleLearned={toggleLearned}
              onAnswer={handleAnswer}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'flow' ? (
            <FlowScreen
              lang={lang}
              script={script}
              learned={learned}
              srs={srs}
              onMarkLearnedGrade={handleMarkLearnedGrade}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'blocks' ? (
            <BlocksScreen lang={lang} script={script} onAnswer={handleAnswer} onBack={() => setLearnView(null)} />
          ) : learnView === 'game' ? (
            <GameScreen lang={lang} script={script} learned={learned} onBack={() => setLearnView(null)} />
          ) : learnView === 'review' ? (
            <ReviewScreen
              lang={lang}
              script={script}
              srs={srs}
              onGrade={handleGradeSrs}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'strokes' ? (
            <StrokeScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'speed' ? (
            <SpeedScreen lang={lang} script={script} onAnswer={handleAnswer} onBack={() => setLearnView(null)} />
          ) : learnView === 'listen' ? (
            <ListenScreen lang={lang} script={script} onAnswer={handleAnswer} onBack={() => setLearnView(null)} onReviewWords={setFlashWords} />
          ) : learnView === 'exam' ? (
            <ExamScreen lang={lang} script={script} onAnswer={handleAnswer} onBack={() => setLearnView(null)} onReviewWords={setFlashWords} />
          ) : learnView === 'grammar' ? (
            <GrammarScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'tones' ? (
            <ToneScreen lang={lang} script={script} onAnswer={handleAnswer} onBack={() => setLearnView(null)} onReviewWords={setFlashWords} />
          ) : learnView === 'textdeck' ? (
            <TextDeckScreen lang={lang} script={script} onBack={() => setLearnView(null)} onStudyDeck={setFlashWords} />
          ) : learnView === 'hsk' ? (
            <HskScreen
              lang={lang}
              script={script}
              learned={learned}
              hskTests={hskTests}
              onRecordHskTest={handleRecordHskTest}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
              onStudyDeck={setFlashWords}
            />
          ) : learnView === 'pinyin' ? (
            <PinyinScreen lang={lang} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'placement' ? (
            <PlacementScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'culture' ? (
            <CultureScreen lang={lang} script={script} learned={learned} onBack={() => setLearnView(null)} onStudyDeck={setFlashWords} />
          ) : learnView === 'anki' ? (
            <AnkiScreen
              lang={lang}
              script={script}
              srs={srs}
              learned={learned}
              onGradeAnki={handleGradeAnki}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'film' ? (
            <FilmScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'video' ? (
            <VideoScreen lang={lang} script={script} accountId={accountId} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'dictation' ? (
            <DictationScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'sentence' ? (
            <SentenceScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'dictionary' ? (
            <DictionaryScreen
              lang={lang}
              script={script}
              notebook={notebook}
              notes={notes}
              onSaveNote={handleSaveNote}
              onOpenWordWeb={(w) => { setWordWebWord(w); setLearnView('wordweb'); }}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'wordweb' ? (
            <WordWebScreen
              lang={lang}
              script={script}
              initialWord={wordWebWord}
              onBack={() => setLearnView('dictionary')}
            />
          ) : learnView === 'radicals' ? (
            <RadicalScreen lang={lang} script={script} onAnswer={handleAnswer} onBack={() => setLearnView(null)} />
          ) : learnView === 'report' ? (
            <ReportScreen lang={lang} script={script} activity={activity} mistakes={mistakes} onBack={() => setLearnView(null)} />
          ) : learnView === 'kids' ? (
            <KidsScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'confusables' ? (
            <ConfusableScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'longdict' ? (
            <LongDictScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'news' ? (
            <NewsScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'grammarnote' ? (
            <GrammarNoteScreen
              lang={lang}
              script={script}
              grammarNotebook={grammarNotebook}
              onSaveGrammarNotebook={handleSaveGrammarNotebook}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'sentencerace' ? (
            <SentenceRaceScreen lang={lang} script={script} onAnswer={handleAnswer} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'writing' ? (
            <WritingScreen
              lang={lang}
              script={script}
              writing={writing}
              onSaveWriting={handleSaveWriting}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'weeklytest' ? (
            <WeeklyTestScreen
              lang={lang}
              script={script}
              learned={learned}
              mistakes={mistakes}
              weeklyTest={weeklyTest}
              onSaveWeeklyTest={handleSaveWeeklyTest}
              onRecordSpeaking={handleRecordSpeaking}
              onAnswer={handleAnswer}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'nbflash' ? (
            <NbFlashScreen lang={lang} script={script} notebook={notebook} onSession={handleSession} onBack={() => setLearnView(null)} />
          ) : learnView === 'speakstats' ? (
            <SpeakStatsScreen lang={lang} script={script} speakStats={speakStats} onStudyDeck={setFlashWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'family' ? (
            <FamilyScreen
              lang={lang}
              profiles={familyProfiles}
              currentAccountId={accountId}
              onOpenAccount={() => setShowAccount(true)}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'tutor' ? (
            <TutorScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'importcards' ? (
            <ImportScreen lang={lang} script={script} notebook={notebook} onSaveNotebook={handleSaveNotebook} onBack={() => setLearnView(null)} />
          ) : learnView === 'worksheet' ? (
            <WorksheetScreen lang={lang} script={script} learned={learned} onBack={() => setLearnView(null)} />
          ) : learnView === 'lifegame' ? (
            <LifeGameScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setLearnView(null)} />
          ) : learnView === 'longstory' ? (
            <LongStoryScreen
              lang={lang}
              script={script}
              chapterProgress={chapterProgress}
              onSaveChapterProgress={handleSaveChapterProgress}
              onSession={handleSession}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'comic' ? (
            <ComicScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onAnswer={handleAnswer} onBack={() => setLearnView(null)} />
          ) : learnView === 'startpath' ? (
            <StartPathScreen lang={lang} learned={learned} onOpen={openLearn} onBack={() => setLearnView(null)} />
          ) : (
            fallback
          )
  );

  const tabs = [
    { id: 'learn', name: t(lang, 'tabLearn') },
    { id: 'practice', name: t(lang, 'tabPractice') },
    { id: 'stories', name: t(lang, 'tabStories') },
    { id: 'dialog', name: t(lang, 'tabDialog') },
    { id: 'me', name: t(lang, 'tabMe') },
  ];

  const learnedCount = VOCAB.filter((w) => learned[w.id]).length;
  const headerXp = xpFromActivity(activity);
  const headerStreak = currentStreak(activity, todayStr());
  const headerLevel = levelFromXp(headerXp);
  const dueCount = dueWordIds(VOCAB, srs, todayStr()).length;
  const dailyWordObj = dailyWord && dailyWord.wordId ? VOCAB.find((w) => w.id === dailyWord.wordId) || null : null;
  const dailyIdiomObj = dailyWord && dailyWord.idiomId ? idiomById(dailyWord.idiomId) : null;
  const allWordsLearned = learnedCount >= VOCAB.length;

  return (
    <ErrorBoundary>
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.headerTitles}>
            <Text style={styles.appName}>Chineasy Lab</Text>
            <Text style={styles.appSub}>{t(lang, 'subtitle')} · v{APP_VERSION}</Text>
          </View>
          <TouchableOpacity style={styles.accountBtn} onPress={() => setShowAccount(true)}>
            <Text style={styles.accountBtnText}>
              {account ? '👤 ' + account.displayName : t(lang, 'login')}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.headerStats}>
          <Text style={styles.headerStat}>🔥 {headerStreak} {t(lang, 'nodeStreak')}</Text>
          <Text style={styles.headerStat}>🪙 {headerXp} {t(lang, 'nodeCoins')}</Text>
          <Text style={styles.headerStat}>{t(lang, 'nodeLevel')} {headerLevel}</Text>
        </View>
      </View>
      <View style={styles.body}>
        {showPremium ? (
          <PremiumScreen
            lang={lang}
            account={publicProfile(account)}
            onBuy={handleBuyPremium}
            onTrial={handleTrialPremium}
            onBack={() => setShowPremium(false)}
          />
        ) : showAccount ? (
          <AccountScreen
            lang={lang}
            account={publicProfile(account)}
            learnedCount={learnedCount}
            totalWords={VOCAB.length}
            quizStats={quizStats}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onClose={() => setShowAccount(false)}
          />
        ) : quizWords ? (
          <QuizScreen
            words={quizWords}
            onFinish={handleQuizFinish}
            onReviewWords={(ws) => { setQuizWords(null); setFlashWords(ws); }}
            onAnswer={handleAnswer}
            lang={lang}
            script={script}
            onClose={() => setQuizWords(null)}
          />
        ) : flashWords ? (
          <FlashcardScreen
            words={flashWords}
            learned={learned}
            lang={lang}
            script={script}
            onToggleLearned={toggleLearned}
            onClose={() => setFlashWords(null)}
          />
        ) : tab === 'learn' ? (
          renderSubView(<LearnHubScreen lang={lang} script={script} dueCount={dueCount} dueReview={dueReviewCount} premium={premium} activity={activity} dailyWord={dailyWordObj} dailyLearned={!!(dailyWordObj && learned[dailyWordObj.id])} onOpen={openLearn} />)
        ) : tab === 'practice' ? (
          renderSubView(<PracticeHubScreen lang={lang} dueReview={dueReviewCount} onOpen={openLearn} />)
        ) : tab === 'stories' ? (
          <ReaderLibraryScreen lang={lang} script={script} readerProgress={readerProgress} onSaveReaderProgress={handleSaveReaderProgress} onSession={handleSession} onScheduleWords={handleScheduleWords} />
        ) : tab === 'dialog' ? (
          <DialogScreen lang={lang} script={script} onSession={handleSession} onScheduleWords={handleScheduleWords} onBack={() => setTab('learn')} />
        ) : (
          <ProgressScreen
            learned={learned}
            quizStats={quizStats}
            premium={premium}
            premiumDays={premiumDaysLeft(account)}
            lang={lang}
            script={script}
            activity={activity}
            mistakes={mistakes}
            reminder={reminder}
            soundOn={soundOn}
            srs={srs}
            notebook={notebook}
            notes={notes}
            levelTests={levelTests}
            account={publicProfile(account)}
            dueReminder={dueReminder}
            smartReminder={smartReminder}
            onOpenPremium={() => setShowPremium(true)}
            onResetProgress={handleResetProgress}
            onSetGoal={handleSetGoal}
            onSetReminder={handleSetReminder}
            onSetSound={handleSetSound}
            onSetDueReminder={handleSetDueReminder}
            onSetSmartReminder={handleSetSmartReminder}
            onPickLang={pickLang}
            onPickScript={pickScript}
            syncConfig={syncConfig}
            syncStatus={syncStatus}
            onSaveSyncConfig={handleSaveSyncConfig}
            onSyncNow={handleSyncNow}
          />
        )}
      </View>
      {!flashWords && !quizWords && !showAccount && !showPremium && (
        <View style={styles.tabbar}>
          {tabs.map((tb) => (
            <TouchableOpacity
              key={tb.id}
              style={[styles.tab, tab === tb.id && styles.tabOn]}
              onPress={() => { setTab(tb.id); setLearnView(null); }}
            >
              <Text style={[styles.tabText, tab === tb.id && styles.tabTextOn]}>{tb.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
      <Celebration
        visible={!!celebration}
        title={celebration ? celebration.title : ''}
        subtitle={celebration ? celebration.subtitle : ''}
        onDone={() => setCelebration(null)}
      />
    </View>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingTop: 48, paddingHorizontal: 16, paddingBottom: 8 },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  headerTitles: { flex: 1 },
  appName: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  appSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  accountBtn: {
    backgroundColor: COLORS.brown, borderRadius: 999,
    paddingHorizontal: 14, paddingVertical: 8, marginTop: 6, maxWidth: 160,
  },
  accountBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' },
  headerStats: { flexDirection: 'row', gap: 14, marginTop: 8 },
  headerStat: { fontSize: 13, color: COLORS.brown, fontWeight: '700' },
  body: { flex: 1 },
  tabbar: {
    flexDirection: 'row', borderTopWidth: 1, borderTopColor: COLORS.border,
    backgroundColor: COLORS.card, paddingBottom: 20, paddingTop: 8,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12, marginHorizontal: 6 },
  tabOn: { backgroundColor: COLORS.accentSoft },
  tabText: { fontSize: 14, color: COLORS.muted },
  tabTextOn: { color: COLORS.brown, fontWeight: 'bold' },
});
