// Kiểm thử offline: dữ liệu 160 từ + logic quiz. Chạy: node test/run-tests.mjs
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'chineasylab-test-'));

function loadAsEsm(rel, name, rewrites) {
  let src = readFileSync(join(root, rel), 'utf8');
  if (rewrites) for (const [from, to] of rewrites) src = src.split(from).join(to);
  const p = join(tmp, name);
  writeFileSync(p, src);
  return import('file://' + p);
}

let pass = 0;
let fail = 0;
function check(name, cond) {
  if (cond) { pass += 1; console.log('PASS', name); }
  else { fail += 1; console.log('FAIL', name); }
}

await loadAsEsm('src/i18n/meanings.js', 'meanings.mjs');
await loadAsEsm('src/i18n/ui.js', 'ui.mjs');
await loadAsEsm('src/i18n/languages.js', 'languages.mjs');
const scriptMod = await loadAsEsm('src/data/script.js', 'script.mjs');
const vocab = await loadAsEsm('src/data/vocab.js', 'vocab.mjs', [
  ["from '../i18n/meanings'", "from './meanings.mjs'"],
  ["from './script'", "from './script.mjs'"],
]);
const i18n = await loadAsEsm('src/i18n/index.js', 'i18n.mjs', [
  ["from './languages'", "from './languages.mjs'"],
  ["from './ui'", "from './ui.mjs'"],
  ["from './meanings'", "from './meanings.mjs'"],
]);
const quiz = await loadAsEsm('src/data/quiz.js', 'quiz.mjs');
const accounts = await loadAsEsm('src/data/accounts.js', 'accounts.mjs');
const stories = await loadAsEsm('src/data/stories.js', 'stories.mjs');
const blocks = await loadAsEsm('src/data/blocks.js', 'blocks.mjs');
const game = await loadAsEsm('src/data/game.js', 'game.mjs');
const path = await loadAsEsm('src/data/path.js', 'path.mjs');
const srs = await loadAsEsm('src/data/srs.js', 'srs.mjs');
const strokes = await loadAsEsm('src/data/strokes.js', 'strokes.mjs');
const speed = await loadAsEsm('src/data/speed.js', 'speed.mjs');
const listening = await loadAsEsm('src/data/listening.js', 'listening.mjs');
const exam = await loadAsEsm('src/data/exam.js', 'exam.mjs');
const premium = await loadAsEsm('src/data/premium.js', 'premium.mjs');
const { VOCAB, TOPICS, wordsByTopic, searchWords, filterByLearned } = vocab;

check('đủ 160 từ', VOCAB.length === 160);
check('đủ 16 nhóm chủ đề', TOPICS.length === 16);
check('mỗi nhóm đúng 10 từ', TOPICS.every((t) => wordsByTopic(t.id).length === 10));
check('id không trùng', new Set(VOCAB.map((w) => w.id)).size === 160);
check('chữ Hán không trùng', new Set(VOCAB.map((w) => w.hanzi)).size === 160);
check(
  'mọi từ đủ chữ Hán + Pinyin + nghĩa + icon',
  VOCAB.every((w) => w.hanzi && w.pinyin && w.meaning && w.icon && w.topic)
);
check(
  'mọi topic của từ đều có trong TOPICS',
  VOCAB.every((w) => TOPICS.some((t) => t.id === w.topic))
);
check('tìm theo nghĩa "mèo" ra 猫', searchWords('mèo').some((w) => w.hanzi === '猫'));
check('tìm theo Pinyin "xie" ra 谢谢', searchWords('xie').some((w) => w.hanzi === '谢谢'));
check('tìm theo chữ Hán "水" ra nước', searchWords('水').some((w) => w.meaning === 'Nước'));
check('tìm rỗng trả đủ 160', searchWords('').length === 160);
check('wordsByTopic all = 160', wordsByTopic('all').length === 160);
check('tìm theo nghĩa "Việt Nam" ra 越南', searchWords('Việt Nam').some((w) => w.hanzi === '越南'));
check('tìm theo Pinyin "lao shi" ra 老师', searchWords('lao shi').some((w) => w.hanzi === '老师'));

// Quiz: dùng rand cố định cho ổn định
let seed = 42;
const rand = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
const q10 = quiz.makeQuiz(VOCAB, 10, rand);
check('quiz có 10 câu', q10.length === 10);
check('mỗi câu đúng 4 đáp án', q10.every((q) => q.options.length === 4));
check(
  'đáp án đúng nằm trong 4 lựa chọn',
  q10.every((q) => q.options.some((o) => o.id === q.answerId))
);
check(
  '4 đáp án trong một câu không trùng id',
  q10.every((q) => new Set(q.options.map((o) => o.id)).size === 4)
);
check('10 câu không trùng từ', new Set(q10.map((q) => q.wordId)).size === 10);
const allRight = quiz.scoreQuiz(q10, q10.map((q) => q.answerId));
check('chấm điểm: đúng hết = 10/10', allRight.correct === 10 && allRight.total === 10);
const allWrong = quiz.scoreQuiz(q10, q10.map(() => 'khong-ton-tai'));
check('chấm điểm: sai hết = 0/10', allWrong.correct === 0);
const qSmall = quiz.makeQuiz(wordsByTopic('so-dem'), 50, rand);
check('quiz nhóm nhỏ tự kẹp số câu = 10', qSmall.length === 10);

// Lọc theo trạng thái đã học (mới v1.11)
const fakeLearned = { mao: true, gou: true, shui: true };
check('lọc "đã học" ra đúng 3 từ', filterByLearned(VOCAB, fakeLearned, 'learned').length === 3);
check('lọc "chưa học" ra 157 từ', filterByLearned(VOCAB, fakeLearned, 'unlearned').length === 157);
check('lọc "tất cả" ra 160 từ', filterByLearned(VOCAB, fakeLearned, 'all').length === 160);
check('lọc với learned rỗng không vỡ', filterByLearned(VOCAB, {}, 'learned').length === 0
  && filterByLearned(VOCAB, null, 'unlearned').length === 160);
check('lọc không sửa mảng gốc', VOCAB.length === 160);

// Trộn thẻ + danh sách từ sai (mới v1.11)
const shuffled = quiz.shuffleWords(VOCAB, rand);
check('trộn thẻ giữ đủ 160 từ, không trùng',
  shuffled.length === 160 && new Set(shuffled.map((w) => w.id)).size === 160);
check('trộn thẻ không sửa mảng gốc', VOCAB[0].id === 'ni-hao');
const halfWrong = q10.map((q, i) => (i % 2 === 0 ? q.answerId : 'sai'));
check('wrongWordIds ra đúng 5 từ sai', quiz.wrongWordIds(q10, halfWrong).length === 5);
check('wrongWordIds đúng hết = rỗng', quiz.wrongWordIds(q10, q10.map((q) => q.answerId)).length === 0);

// Tài khoản người dùng (mới v1.11): băm mật khẩu + kiểm tra đăng ký
check('SHA-256 đúng vector chuẩn "abc"',
  accounts.sha256Hex('abc') === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
check('SHA-256 chuỗi rỗng đúng vector chuẩn',
  accounts.sha256Hex('') === 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
let aseed = 7;
const arand = () => { aseed = (aseed * 1103515245 + 12345) % 2147483648; return aseed / 2147483648; };
const acc1 = accounts.createAccountRecord(' Bui123 ', 'matkhau1', 'Bùi', arand);
check('tên đăng nhập được chuẩn hóa (bỏ khoảng trắng, chữ thường)', acc1.username === 'bui123');
check('bản ghi tài khoản không chứa mật khẩu chữ rõ',
  !JSON.stringify(acc1).includes('matkhau1') && acc1.passHash.length === 64 && acc1.salt.length === 16);
check('đăng nhập đúng mật khẩu thì qua', accounts.verifyPassword(acc1, 'matkhau1') === true);
check('đăng nhập sai mật khẩu thì chặn', accounts.verifyPassword(acc1, 'sai-roi') === false);
const acc2 = accounts.createAccountRecord('bui123', 'matkhau1', '', arand);
check('cùng mật khẩu nhưng salt khác → hash khác', acc2.passHash !== acc1.passHash);
check('đăng ký thiếu ô → errFillAll', accounts.validateRegistration('', '', '', []) === 'errFillAll');
check('tên đăng nhập ngắn → errUsernameShort',
  accounts.validateRegistration('ab', 'matkhau1', 'matkhau1', []) === 'errUsernameShort');
check('tên đăng nhập có ký tự lạ → errUsernameChars',
  accounts.validateRegistration('bui@123', 'matkhau1', 'matkhau1', []) === 'errUsernameChars');
check('mật khẩu ngắn → errPasswordShort',
  accounts.validateRegistration('bui123', '123', '123', []) === 'errPasswordShort');
check('mật khẩu nhập lại không khớp → errPasswordMismatch',
  accounts.validateRegistration('bui123', 'matkhau1', 'matkhau2', []) === 'errPasswordMismatch');
check('tên đăng nhập trùng → errUsernameTaken',
  accounts.validateRegistration('BUI123', 'matkhau1', 'matkhau1', [acc1]) === 'errUsernameTaken');
check('đăng ký hợp lệ → không lỗi',
  accounts.validateRegistration('nguoi2', 'matkhau1', 'matkhau1', [acc1]) === null);
check('tìm tài khoản theo tên không phân biệt hoa thường',
  accounts.findAccount([acc1], 'Bui123') === acc1 && accounts.findAccount([acc1], 'khongco') === null);
const pub = accounts.publicProfile(acc1);
check('hồ sơ công khai không lộ salt/hash',
  pub.username === 'bui123' && pub.passHash === undefined && pub.salt === undefined);

// Gợi nhớ tượng hình + đối chiếu icon với Illustration.js
check(
  'mọi từ đều có câu gợi nhớ tượng hình',
  VOCAB.every((w) => typeof w.hint === 'string' && w.hint.trim().length > 0)
);
const illuSrc = readFileSync(join(root, 'src/components/Illustration.js'), 'utf8');
const iconKeys = new Set([...illuSrc.matchAll(/^ {2}([A-Za-z][A-Za-z0-9]*):/gm)].map((m) => m[1]));
check(
  'mọi icon của từ đều có hình trong Illustration.js',
  VOCAB.every((w) => iconKeys.has(w.icon))
);
check('Illustration.js có ít nhất 157 khóa hình', iconKeys.size >= 157);

// Câu ví dụ song ngữ: mọi từ đều có câu ví dụ chữ Hán + Pinyin + dịch tiếng Việt,
// và câu ví dụ phải chứa chính chữ Hán của từ đó.
check(
  'mọi từ đều có câu ví dụ song ngữ (zh + pinyin + vi)',
  VOCAB.every(
    (w) =>
      w.example &&
      typeof w.example.zh === 'string' && w.example.zh.trim().length > 0 &&
      typeof w.example.pinyin === 'string' && w.example.pinyin.trim().length > 0 &&
      typeof w.example.vi === 'string' && w.example.vi.trim().length > 0
  )
);
check(
  'câu ví dụ chứa chữ Hán của từ',
  VOCAB.every((w) => w.example.zh.includes(w.hanzi))
);
check(
  'mọi đáp án quiz đủ chữ Hán + Pinyin + nghĩa (cho 3 chế độ bài tập)',
  q10.every((q) => q.options.every((o) => o.hanzi && o.pinyin && o.meaning))
);

// --- i18n: 5 thứ tiếng (Việt mặc định + Anh/Trung/Hàn/Nhật) ---
const { LANGUAGES, DEFAULT_LANG, t, meaningOf, exampleOf, hintOf, topicName, guideSections } = i18n;
check('đủ 5 ngôn ngữ, mặc định tiếng Việt', LANGUAGES.length === 5 && DEFAULT_LANG === 'vi');
check(
  'mọi từ có nghĩa đủ 4 tiếng còn lại (en/zh/ko/ja)',
  VOCAB.every((w) => ['en', 'zh', 'ko', 'ja'].every((l) => {
    const m = meaningOf(w, l);
    return typeof m === 'string' && m.trim().length > 0;
  }))
);
check(
  'mọi từ có bản dịch câu ví dụ đủ en/ko/ja, zh = chính câu chữ Hán',
  VOCAB.every((w) => ['en', 'ko', 'ja'].every((l) => exampleOf(w, l).text.trim().length > 0)
    && exampleOf(w, 'zh').text === w.example.zh)
);
check(
  'mọi từ có gợi nhớ tiếng Anh, gợi nhớ mặc định là tiếng Việt',
  VOCAB.every((w) => hintOf(w, 'en').trim().length > 0 && hintOf(w, 'vi') === w.hint)
);
check(
  'chuỗi giao diện đủ mọi khóa ở cả 5 tiếng',
  ['subtitle', 'tabWords', 'tabQuiz', 'tabProgress', 'tabGuide', 'language', 'searchPlaceholder',
    'allTopics', 'learnGroup', 'emptyGroup', 'back', 'tapToSee', 'exampleLabel', 'prev', 'next',
    'listen', 'listenExample', 'learned', 'markLearned', 'close', 'quizModeH2M', 'quizModeM2H',
    'quizModeListen', 'quizAskH2M', 'quizAskM2H', 'quizAskListen', 'result', 'scoreLine', 'retry',
    'questionCounter', 'listeningHint', 'listenPronunciation', 'correct', 'wrong', 'examplePrefix',
    'seeResult', 'nextQuestion', 'progressTitle', 'learnedLine', 'byTopic', 'quizStatsTitle',
    'playsLine', 'correctLine', 'bestLine', 'premiumName', 'premiumNote',
    'filterAll', 'filterUnlearned', 'filterLearned', 'resultCount', 'noResults',
    'shuffle', 'listenSlow', 'deckLearned', 'wrongTitle', 'reviewWrong', 'allCorrect',
    'resetProgress', 'resetTitle', 'resetBody', 'resetConfirm', 'cancel',
    'account', 'login', 'register', 'logout', 'username', 'password', 'confirmPassword',
    'displayName', 'usernamePlaceholder', 'passwordPlaceholder', 'displayNamePlaceholder',
    'guestMode', 'accountNote', 'memberSince', 'deleteAccount', 'deleteAccountTitle',
    'deleteAccountBody', 'deleteConfirm', 'errFillAll', 'errUsernameShort', 'errUsernameChars',
    'errPasswordShort', 'errPasswordMismatch', 'errUsernameTaken', 'errWrongLogin',
    'tabLearn', 'learnTitle', 'learnPath', 'learnPathDesc', 'learnStory', 'learnStoryDesc',
    'learnBlocks', 'learnBlocksDesc', 'learnGame', 'learnGameDesc', 'learnReview', 'learnReviewDesc',
    'dueBadge', 'pathTitle', 'levelLocked', 'levelDone', 'studyLevel', 'currentLevel',
    'storyTitle', 'storyWords', 'sentenceCounter', 'storyTapWord', 'storyDone', 'readAgain',
    'listenSentence', 'storyLevel', 'blocksTitle', 'blocksBrowse', 'blocksGame', 'blockWordsTitle',
    'buildAsk', 'blockCorrect', 'blockWrong', 'blockScore', 'playBlockGame',
    'gameTitle', 'gameIntro', 'flips', 'pairsDone', 'gameWin', 'playAgain', 'newGame',
    'reviewTitle', 'dueLine', 'noDue', 'gradeAgain', 'gradeHard', 'gradeEasy', 'reviewDone',
    'reviewAgain', 'tapToReveal', 'newWordTag', 'masteredLine',
    'learnStrokes', 'learnStrokesDesc', 'learnSpeed', 'learnSpeedDesc', 'strokesTitle',
    'strokePickChar', 'strokeWatch', 'strokePractice', 'strokePlay', 'strokeStop',
    'strokeCounter', 'strokeTapHint', 'strokeMistakes', 'strokeAllDone', 'strokeWrong',
    'speedTitle', 'speedIntro', 'speedStart', 'speedTimeLeft', 'speedScore', 'speedResult',
    'speedBest', 'speedPlayAgain',
    'learnListen', 'learnListenDesc', 'learnExam', 'learnExamDesc', 'listenTitle', 'listenModeHanzi',
    'listenModePinyin', 'listenAskHanzi', 'listenAskPinyin',
    'examTitle', 'examIntro', 'examStart', 'examAgain', 'examNote', 'examGradeExcellent',
    'examGradeGood', 'examGradeFair', 'examGradeKeepGoing',
    'premiumTitle', 'premiumStatus', 'premiumActive', 'premiumFree', 'premiumNeedLogin',
    'premiumBenefits', 'benefitLevels', 'benefitStories', 'benefitStrokes', 'benefitListen',
    'benefitExam', 'benefitSpeed', 'premiumPlans', 'planMonthly', 'planYearly', 'planPerMonth',
    'planPerYear', 'planSaveNote', 'premiumBuy', 'premiumBought', 'premiumNotConnected',
    'premiumTrial', 'premiumTrialNote', 'premiumTrialOn', 'premiumBadge', 'premiumOpen',
    'levelPremium'].every((k) =>
    LANGUAGES.every((l) => typeof t(l.code, k) === 'string' && t(l.code, k).length > 0))
);
check(
  'tên 16 nhóm chủ đề đủ cả 5 tiếng + Hướng dẫn có mục ở cả 5 tiếng',
  TOPICS.every((tp) => LANGUAGES.every((l) => topicName(tp.id, l.code).length > 0))
    && LANGUAGES.every((l) => guideSections(l.code).length >= 7)
);
check(
  'tìm kiếm được bằng nghĩa tiếng Anh và tiếng Hàn',
  searchWords('cat').some((w) => w.id === 'mao') && searchWords('고양이').some((w) => w.id === 'mao')
);

// --- Học qua câu chuyện (mới v1.12) ---
const vocabIds = new Set(VOCAB.map((w) => w.id));
check('có ít nhất 5 truyện tự soạn', stories.STORIES.length >= 5);
check('mỗi truyện có ít nhất 4 câu', stories.STORIES.every((s) => s.sentences.length >= 4));
check(
  'mọi câu đủ zh + pinyin + vi + en và wordIds đều tồn tại trong VOCAB',
  stories.STORIES.every((s) => s.sentences.every((sn) =>
    sn.zh && sn.pinyin && sn.vi && sn.en
    && (sn.wordIds || []).every((id) => vocabIds.has(id))))
);
check(
  'tiêu đề truyện đủ tiếng Việt + tiếng Anh, từ trong truyện không trùng',
  stories.STORIES.every((s) => s.titleVi && s.titleEn
    && new Set(stories.storyWordIds(s)).size === stories.storyWordIds(s).length)
);
check(
  'sentenceText: en trả bản dịch Anh, tiếng khác trả bản dịch Việt',
  stories.sentenceText(stories.STORIES[0].sentences[0], 'en') === stories.STORIES[0].sentences[0].en
    && stories.sentenceText(stories.STORIES[0].sentences[0], 'vi') === stories.STORIES[0].sentences[0].vi
);

// --- Gạch xây chữ (mới v1.12) ---
check('có ít nhất 20 gạch xây chữ', blocks.BLOCKS.length >= 20);
check(
  'mọi gạch đủ chữ + pinyin + nghĩa vi/en và wordIds đều tồn tại trong VOCAB',
  blocks.BLOCKS.every((b) => b.char && b.pinyin && b.vi && b.en
    && b.wordIds.every((id) => vocabIds.has(id)))
);
check(
  'mọi chữ ghép: parts đều là gạch có thật, wordId tồn tại, có ghi chú vi/en',
  blocks.COMPOUNDS.every((c) => vocabIds.has(c.wordId) && c.noteVi && c.noteEn
    && c.parts.every((p) => blocks.blockById(p)))
);
const bq = blocks.makeBlockQuestion(blocks.COMPOUNDS[0], rand);
check(
  'câu ghép chữ có 4 lựa chọn, chứa đáp án đúng, không trùng id',
  bq.options.length === 4 && bq.options.some((o) => o.id === bq.answerId)
    && new Set(bq.options.map((o) => o.id)).size === 4
);
const bgame = blocks.makeBlockGame(8, rand);
check('lượt ghép chữ 8 câu không trùng chữ ghép',
  bgame.length === 8 && new Set(bgame.map((q) => q.compoundId)).size === 8);

// --- Trò chơi lật thẻ nhớ cặp (mới v1.12) ---
const deck = game.makeMemoryDeck(VOCAB, 6, rand);
check('bộ thẻ 6 cặp = 12 thẻ, key không trùng',
  deck.length === 12 && new Set(deck.map((c) => c.key)).size === 12);
check(
  'mỗi từ trong bộ thẻ có đúng 1 thẻ chữ Hán + 1 thẻ nghĩa',
  [...new Set(deck.map((c) => c.wordId))].every((id) => {
    const cs = deck.filter((c) => c.wordId === id);
    return cs.length === 2 && cs.some((c) => c.kind === 'hanzi') && cs.some((c) => c.kind === 'meaning');
  })
);
check('isPair: cùng từ khác loại = cặp, cùng thẻ = không phải cặp',
  game.isPair(deck[0], deck.find((c) => c.wordId === deck[0].wordId && c.key !== deck[0].key)) === true
    && game.isPair(deck[0], deck[0]) === false);
check('countMatchedPairs đếm đúng số cặp đã khớp',
  game.countMatchedPairs(deck, deck.slice(0, 4).map((c) => c.key)) >= 0
    && game.countMatchedPairs(deck, deck.map((c) => c.key)) === 6
    && game.countMatchedPairs(deck, []) === 0);

// --- Lộ trình theo cấp độ (mới v1.12) ---
check('lộ trình có 8 cấp', path.LEVELS.length === 8);
const pathWordIds = path.LEVELS.flatMap((lv) => path.levelWords(lv, VOCAB).map((w) => w.id));
check('8 cấp phủ đủ 160 từ, mỗi từ đúng 1 lần',
  pathWordIds.length === 160 && new Set(pathWordIds).size === 160);
check('cấp 1 luôn mở, cấp 2 khóa khi chưa học gì',
  path.isLevelUnlocked(0, VOCAB, {}) === true && path.isLevelUnlocked(1, VOCAB, {}) === false);
const lv1Words = path.levelWords(path.LEVELS[0], VOCAB);
const learned16 = {};
lv1Words.slice(0, 16).forEach((w) => { learned16[w.id] = true; });
check('học đủ 80% cấp 1 (16/20) thì cấp 2 mở khóa',
  path.isLevelUnlocked(1, VOCAB, learned16) === true
    && path.levelProgress(path.LEVELS[0], VOCAB, learned16).ratio === 0.8);
check('cấp hiện tại khi chưa học gì là cấp 1', path.currentLevelIndex(VOCAB, {}) === 0);
check('tên 8 cấp đủ cả 5 tiếng',
  path.LEVELS.every((lv) => LANGUAGES.every((l) => path.levelName(lv.id, l.code).length > 0)));

// --- Ôn lặp lại SRS (mới v1.12) ---
const TODAY = '2026-11-30';
check('addDays cộng đúng qua tháng', srs.addDays('2026-11-30', 1) === '2026-12-01'
  && srs.addDays(TODAY, 0) === TODAY);
const stAgain = srs.gradeSrs(null, 'again', TODAY);
check('chấm Quên: reps=0, đến hạn hôm nay, lapses=1',
  stAgain.reps === 0 && stAgain.due === TODAY && stAgain.lapses === 1);
const stEasy1 = srs.gradeSrs(null, 'easy', TODAY);
check('chấm Dễ lần đầu: interval 1 ngày', stEasy1.interval === 1 && stEasy1.due === '2026-12-01');
const stEasy2 = srs.gradeSrs(stEasy1, 'easy', '2026-12-01');
check('chấm Dễ lần 2: interval 3 ngày', stEasy2.interval === 3 && stEasy2.due === '2026-12-04');
const stEasy3 = srs.gradeSrs(stEasy2, 'easy', '2026-12-04');
check('chấm Dễ lần 3: interval nhân hệ số dễ (> 3)', stEasy3.interval > 3 && stEasy3.reps === 3);
const stHard = srs.gradeSrs(stEasy2, 'hard', '2026-12-04');
check('chấm Nhớ khó: interval tăng chậm hơn Dễ', stHard.interval === 4 && stHard.interval < stEasy3.interval);
const srsMap = {
  mao: { reps: 2, interval: 3, ease: 2.5, due: '2026-11-29', lapses: 0 },
  gou: { reps: 2, interval: 3, ease: 2.5, due: '2026-12-05', lapses: 0 },
};
const dueIds = srs.dueWordIds(VOCAB, srsMap, TODAY);
check('đến hạn gồm từ mới + từ quá hạn, loại từ hẹn tương lai',
  dueIds.includes('mao') && !dueIds.includes('gou') && dueIds.length === 159);
const stats = srs.srsStats(VOCAB, srsMap, TODAY);
check('thống kê SRS đúng', stats.due === 159 && stats.inReview === 2 && stats.mastered === 0 && stats.total === 160);

// --- Luyện viết nét chữ (mới v1.13) ---
check('có ít nhất 15 chữ luyện nét', strokes.STROKE_CHARS.length >= 15);
check(
  'mọi chữ luyện nét đủ hanzi + pinyin + vi + en và có ít nhất 1 nét',
  strokes.STROKE_CHARS.every((c) => c.hanzi && c.pinyin && c.vi && c.en && strokes.strokeCount(c) >= 1)
);
check(
  'mọi nét là đường SVG bắt đầu bằng M',
  strokes.STROKE_CHARS.every((c) => c.strokes.every((d) => typeof d === 'string' && d.trim().startsWith('M')))
);
check(
  'wordId của chữ luyện nét (nếu có) đều tồn tại trong VOCAB',
  strokes.STROKE_CHARS.every((c) => !c.wordId || vocabIds.has(c.wordId))
);
check('id chữ luyện nét không trùng',
  new Set(strokes.STROKE_CHARS.map((c) => c.id)).size === strokes.STROKE_CHARS.length);
const haoChar = strokes.strokeCharById('hao');
check('chữ 好 có 6 nét, strokeCharById tra đúng',
  haoChar && strokes.strokeCount(haoChar) === 6 && strokes.strokeCharById('khong-co') === null);
check('isCorrectNextStroke: chỉ nét kế tiếp mới đúng',
  strokes.isCorrectNextStroke(0, 0) === true && strokes.isCorrectNextStroke(0, 1) === false
    && strokes.isCorrectNextStroke(3, 3) === true && strokes.isCorrectNextStroke(3, 2) === false);
check('isStrokeComplete: đủ nét mới hoàn thành',
  strokes.isStrokeComplete(haoChar, 6) === true && strokes.isStrokeComplete(haoChar, 5) === false);

// --- Đua tốc độ (mới v1.13) ---
check('thời gian đua là 30 giây', speed.SPEED_SECONDS === 30);
const sq = speed.makeSpeedQuestion(VOCAB, [], rand);
check('câu đua tốc độ có 4 lựa chọn, chứa đáp án đúng, không trùng id',
  sq && sq.options.length === 4 && sq.options.some((o) => o.id === sq.answerId)
    && new Set(sq.options.map((o) => o.id)).size === 4);
check('câu đua tốc độ không lấy lại từ đã dùng trong lượt',
  (() => {
    const used = [sq.wordId];
    const q2 = speed.makeSpeedQuestion(VOCAB, used, rand);
    return q2 && q2.wordId !== sq.wordId;
  })());
check('hết từ chưa dùng thì dùng lại được (không vỡ)',
  speed.makeSpeedQuestion(VOCAB, VOCAB.map((w) => w.id), rand) !== null);
check('không đủ từ thì trả null', speed.makeSpeedQuestion(VOCAB.slice(0, 3), [], rand) === null);
check('speedResult chấm điểm đúng',
  speed.speedResult(7, 10).score === 7 && speed.speedResult(7, 10).pct === 70
    && speed.speedResult(0, 0).pct === 0);


// --- Luyện nghe (mới v1.14) ---
check('LISTEN_QUESTIONS là 10', listening.LISTEN_QUESTIONS === 10);
const lq = listening.makeListenSession(VOCAB, 10);
check('câu luyện nghe: 10 câu, 4 lựa chọn, chứa đáp án, không trùng từ, không trùng Pinyin trong 1 câu',
  lq.length === 10
    && lq.every((q) => q.options.length === 4 && q.options.some((o) => o.id === q.answerId)
      && new Set(q.options.map((o) => o.id)).size === 4
      && new Set(q.options.map((o) => o.pinyin)).size === 4)
    && new Set(lq.map((q) => q.wordId)).size === 10);
const lqAns = lq.map((q) => q.answerId);
check('scoreListen chấm đúng + wrongListenWordIds rỗng khi đúng hết',
  listening.scoreListen(lq, lqAns).correct === 10
    && listening.wrongListenWordIds(lq, lqAns).length === 0
    && listening.scoreListen(lq, lqAns.map(() => 'khong-co')).correct === 0);
check('makeListenQuestion không đủ từ thì trả null',
  listening.makeListenQuestion(VOCAB.slice(0, 3), []) === null);

// --- Thi thử (mới v1.14) ---
check('EXAM_QUESTIONS là 20', exam.EXAM_QUESTIONS === 20);
const exq = exam.makeExam(VOCAB, 20);
check('đề thi thử: 20 câu trộn đủ 4 loại (5 câu mỗi loại), 4 lựa chọn, chứa đáp án, không trùng từ',
  exq.length === 20
    && exam.EXAM_TYPES.every((t) => exq.filter((q) => q.type === t).length === 5)
    && exq.every((q) => q.options.length === 4 && q.options.some((o) => o.id === q.answerId))
    && new Set(exq.map((q) => q.wordId)).size === 20);
check('examGrade xếp loại đúng theo phần trăm',
  exam.examGrade(100) === 'excellent' && exam.examGrade(90) === 'excellent'
    && exam.examGrade(75) === 'good' && exam.examGrade(50) === 'fair'
    && exam.examGrade(20) === 'keepGoing');
const exRes = exam.scoreExam(exq, exq.map((q) => q.answerId));
check('scoreExam đúng hết: pct 100, excellent, không từ sai',
  exRes.correct === 20 && exRes.pct === 100 && exRes.grade === 'excellent' && exRes.wrongIds.length === 0);
check('makeExam không đủ từ thì trả mảng rỗng', exam.makeExam(VOCAB.slice(0, 3)).length === 0);


// --- Gói Premium (mới v1.14, chưa thu tiền thật) ---
check('có 2 gói cước tháng/năm với productId CH Play',
  premium.PREMIUM_PLANS.length === 2
    && premium.PREMIUM_PLANS.every((p) => p.productId && p.days > 0 && p.priceVnd > 0));
const nowIso = '2026-11-30T00:00:00.000Z';
const accFree = { id: 'a1', premiumUntil: null };
check('tài khoản chưa mua thì không phải Premium, khách cũng không',
  premium.isPremium(accFree, nowIso) === false && premium.isPremium(null, nowIso) === false);
const accPrem = premium.activatePremium(accFree, 'monthly', nowIso);
check('kích hoạt gói tháng: Premium 30 ngày, bản ghi gốc không bị sửa',
  premium.isPremium(accPrem, nowIso) === true
    && premium.premiumDaysLeft(accPrem, nowIso) === 30
    && accFree.premiumUntil === null);
const accExt = premium.activatePremium(accPrem, 'yearly', '2026-12-15T00:00:00.000Z');
check('gia hạn khi còn hạn thì cộng dồn vào hạn cũ',
  premium.premiumDaysLeft(accExt, '2026-12-15T00:00:00.000Z') === 15 + 365);
check('hết hạn thì không còn Premium',
  premium.isPremium(accPrem, '2027-01-15T00:00:00.000Z') === false
    && premium.premiumDaysLeft(accPrem, '2027-01-15T00:00:00.000Z') === 0);
check('cấp 1–3 miễn phí, cấp 4–8 cần Premium',
  premium.levelNeedsPremium(0) === false && premium.levelNeedsPremium(2) === false
    && premium.levelNeedsPremium(3) === true && premium.levelNeedsPremium(7) === true);
check('tính năng Premium: truyện/viết nét/luyện nghe/thi thử/đua tốc độ cần Premium; thẻ/trắc nghiệm/gạch/trò chơi/ôn thì không',
  ['story', 'strokes', 'listen', 'exam', 'speed'].every((v) => premium.featureNeedsPremium(v) === true)
    && ['path', 'blocks', 'game', 'review'].every((v) => premium.featureNeedsPremium(v) === false));
check('canUseFeature: miễn phí bị chặn tính năng Premium, có Premium thì dùng được',
  premium.canUseFeature('listen', accFree, nowIso) === false
    && premium.canUseFeature('listen', accPrem, nowIso) === true
    && premium.canUseFeature('blocks', accFree, nowIso) === true);
check('điểm nối CH Play: chưa nối nên trả not-connected (chưa thu tiền thật)',
  premium.purchaseWithGooglePlay('monthly').ok === false
    && premium.purchaseWithGooglePlay('monthly').reason === 'not-connected'
    && premium.purchaseWithGooglePlay('khong-co').reason === 'unknown-plan');
check('tài khoản mới tạo có premiumUntil = null, publicProfile giữ trạng thái Premium',
  accounts.createAccountRecord('testuser', 'matkhau1', 'Test').premiumUntil === null
    && accounts.publicProfile(accPrem).premiumUntil === accPrem.premiumUntil);

// ---------- Dạng chữ giản thể / phồn thể (v1.15) ----------
const { toTraditional, displayHanzi, hanziOf, isSupportedScript, DEFAULT_SCRIPT } = scriptMod;
check('dạng chữ mặc định là giản thể, chỉ nhận simplified/traditional',
  DEFAULT_SCRIPT === 'simplified' && isSupportedScript('simplified') && isSupportedScript('traditional')
    && !isSupportedScript('') && !isSupportedScript('abc'));
check('giản thể hiển thị nguyên văn, phồn thể đổi đúng chữ',
  displayHanzi('谢谢', 'simplified') === '谢谢' && displayHanzi('谢谢', 'traditional') === '謝謝'
    && displayHanzi('妈妈', 'traditional') === '媽媽' && displayHanzi('汉语', 'traditional') === '漢語'
    && displayHanzi('飞机', 'traditional') === '飛機' && displayHanzi('面包', 'traditional') === '麵包'
    && displayHanzi('头发', 'traditional') === '頭髮' && displayHanzi('没关系', 'traditional') === '沒關係'
    && displayHanzi('钥匙', 'traditional') === '鑰匙' && displayHanzi('中国', 'traditional') === '中國');
check('chữ giống nhau hai dạng giữ nguyên, câu ví dụ đổi trọn câu',
  toTraditional('你好') === '你好' && toTraditional('我爱中国') === '我愛中國'
    && toTraditional('妈妈的头发很长。') === '媽媽的頭髮很長。'
    && toTraditional('我家有一只小猫。') === '我家有一隻小貓。');
check('đối chiếu theo từ: 手表 → 手錶',
  toTraditional('手表') === '手錶' && toTraditional('现在几点？看手表。') === '現在幾點？看手錶。');
check('bộ thủ giản → phồn: 纟→糸, 艹→艸, 钅→金, 马→馬, 门→門',
  toTraditional('纟') === '糸' && toTraditional('艹') === '艸' && toTraditional('钅') === '金'
    && toTraditional('马') === '馬' && toTraditional('门') === '門');
check('toàn bộ 160 từ: hanziOf phồn thể không còn chữ giản trong bảng đối chiếu',
  VOCAB.every((w) => {
    const trad = hanziOf(w, 'traditional');
    return trad === toTraditional(w.hanzi) && !/[谢谢请对没关系妈爷头脚发体红蓝绿黄饭面苹鸡鱼猫鸟马猪阳风云树书笔电语国课问试车飞机桥医护农厨画间厅卧灯墙楼卫裤袜镜来个这开欢帮内儿长灵张里兴运动叶爱萝会圆凉给习带们视乐气几骑条买两种厂卖东顶担吗热]/.test(trad);
  }));
check('tìm kiếm bằng chữ phồn thể ra đúng từ',
  searchWords('媽媽').some((w) => w.id === 'ma-ma') && searchWords('謝謝').some((w) => w.id === 'xie-xie'));
check('chuỗi chọn dạng chữ có đủ 5 tiếng + mục Hướng dẫn 11 đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => {
    const s = i18n.t(l, 'scriptLabel');
    const g = i18n.guideSections(l);
    return typeof s === 'string' && s.length > 0
      && i18n.t(l, 'scriptSimplified').includes('简体') && i18n.t(l, 'scriptTraditional').includes('繁體')
      && g.some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('11.'));
  }));

console.log(`\nKết quả: ${pass} PASS / ${fail} FAIL`);
if (fail > 0) process.exit(1);
