import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LIFE_SCENES, lifeSceneTitle, scoreLifeScene, lifeSceneWordIds } from '../data/lifegame';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

// Trò chơi theo chủ đề đời sống (mới v1.24): đi chợ, nhà hàng, du lịch.
// Mỗi bước đọc câu của người đối diện rồi chọn câu trả lời đúng.
export default function LifeGameScreen({ lang, script, onSession, onScheduleWords, onBack }) {
  const [sceneId, setSceneId] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const scene = LIFE_SCENES.find((s) => s.id === sceneId) || null;
  const line = (obj) => (lang === 'en' ? obj.en : obj.vi);

  const start = (id) => {
    setSceneId(id);
    setStepIdx(0);
    setAnswers([]);
    setDone(false);
  };

  const pick = (optIdx) => {
    const next = [...answers, optIdx];
    setAnswers(next);
    if (stepIdx + 1 >= scene.steps.length) {
      setDone(true);
      const score = scoreLifeScene(scene, next);
      if (onSession) onSession({ correct: score.correct, total: score.total });
      if (onScheduleWords) onScheduleWords(lifeSceneWordIds(scene));
    } else {
      setStepIdx(stepIdx + 1);
    }
  };

  if (!scene) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'lifeTitle')}</Text>
        </View>
        <Text style={styles.intro}>{t(lang, 'lifeIntro')}</Text>
        {LIFE_SCENES.map((s) => (
          <TouchableOpacity key={s.id} style={styles.sceneCard} onPress={() => start(s.id)}>
            <Text style={styles.sceneTitle}>{lifeSceneTitle(s, lang)}</Text>
            <Text style={styles.sceneSub}>{t(lang, 'lifeSteps', { n: s.steps.length })}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  if (done) {
    const score = scoreLifeScene(scene, answers);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setSceneId(null)}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{lifeSceneTitle(scene, lang)}</Text>
        </View>
        <View style={styles.resultCard}>
          <Text style={styles.resultScore}>{t(lang, 'lifeScore', { c: score.correct, n: score.total })}</Text>
          <Text style={styles.resultPct}>{score.pct}%</Text>
          <TouchableOpacity style={styles.mainBtn} onPress={() => start(scene.id)}>
            <Text style={styles.mainBtnText}>{t(lang, 'lifeAgain')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  const step = scene.steps[stepIdx];
  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => setSceneId(null)}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{lifeSceneTitle(scene, lang)}</Text>
      </View>
      <Text style={styles.progress}>{t(lang, 'lifeProgress', { i: stepIdx + 1, n: scene.steps.length })}</Text>

      <TouchableOpacity style={styles.npcCard} onPress={() => speakHanzi(step.npc.zh)}>
        <Text style={styles.npcHanzi}>{displayHanzi(step.npc.zh, script)}</Text>
        <Text style={styles.npcPinyin}>{step.npc.pinyin}</Text>
        <Text style={styles.npcVi}>{line(step.npc)}</Text>
      </TouchableOpacity>

      <Text style={styles.pickLabel}>{t(lang, 'lifePick')}</Text>
      {step.options.map((o, i) => (
        <TouchableOpacity key={i} style={styles.optionCard} onPress={() => pick(i)}>
          <Text style={styles.optHanzi}>{displayHanzi(o.zh, script)}</Text>
          <Text style={styles.optPinyin}>{o.pinyin}</Text>
          <Text style={styles.optVi}>{line(o)}</Text>
        </TouchableOpacity>
      ))}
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
  sceneCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  sceneTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  sceneSub: { color: COLORS.muted, fontSize: 13, marginTop: 4 },
  progress: { color: COLORS.muted, fontSize: 13, fontWeight: '700', marginBottom: 10 },
  npcCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.border, marginBottom: 16 },
  npcHanzi: { fontSize: 24, fontWeight: '800', color: COLORS.text, lineHeight: 34 },
  npcPinyin: { color: COLORS.accent, fontSize: 15, fontWeight: '700', marginTop: 4 },
  npcVi: { color: COLORS.muted, fontSize: 15, marginTop: 4 },
  pickLabel: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  optionCard: { backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  optHanzi: { fontSize: 19, fontWeight: '700', color: COLORS.text },
  optPinyin: { color: COLORS.accent, fontSize: 13, fontWeight: '700', marginTop: 2 },
  optVi: { color: COLORS.muted, fontSize: 14, marginTop: 2 },
  resultCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  resultScore: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  resultPct: { fontSize: 40, fontWeight: '900', color: COLORS.accent, marginVertical: 8 },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 24, alignItems: 'center', marginTop: 8 },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
