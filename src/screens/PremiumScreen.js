import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import { t } from '../i18n';
import { PREMIUM_PLANS, isPremium, premiumDaysLeft } from '../data/premium';

// Màn hình gói Premium: trạng thái theo tài khoản + 2 gói cước + quyền lợi.
// LƯU Ý: chưa thu tiền thật — nút mua gọi điểm nối CH Play (hiện trả 'not-connected'),
// nút dùng thử kích hoạt Premium ngay trên máy để Bui xem trạng thái mở khóa.
const BENEFITS = ['benefitLevels', 'benefitStories', 'benefitStrokes', 'benefitListen', 'benefitExam', 'benefitSpeed', 'benefitSpeak'];

export default function PremiumScreen({ lang, account, onBuy, onTrial, onBack }) {
  const [msg, setMsg] = useState('');
  const premium = isPremium(account);
  const daysLeft = premiumDaysLeft(account);

  const buy = (planId) => {
    const res = onBuy(planId);
    if (res && res.ok) setMsg(t(lang, 'premiumBought'));
    else setMsg(t(lang, 'premiumNotConnected'));
  };

  const trial = (planId) => {
    onTrial(planId);
    setMsg(t(lang, 'premiumTrialOn'));
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backText}>{'‹ ' + t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{'⭐ ' + t(lang, 'premiumTitle')}</Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>{t(lang, 'premiumStatus')}</Text>
        {premium ? (
          <Text style={styles.statusOn}>{t(lang, 'premiumActive', { n: daysLeft })}</Text>
        ) : (
          <Text style={styles.statusOff}>{t(lang, 'premiumFree')}</Text>
        )}
        {!account ? <Text style={styles.note}>{t(lang, 'premiumNeedLogin')}</Text> : null}
      </View>

      <Text style={styles.sectionTitle}>{t(lang, 'premiumBenefits')}</Text>
      {BENEFITS.map((k) => (
        <Text key={k} style={styles.benefit}>{'✓ ' + t(lang, k)}</Text>
      ))}

      <Text style={styles.sectionTitle}>{t(lang, 'premiumPlans')}</Text>
      {PREMIUM_PLANS.map((p) => (
        <View key={p.id} style={styles.planCard}>
          <View style={styles.planMid}>
            <Text style={styles.planName}>{t(lang, p.id === 'monthly' ? 'planMonthly' : 'planYearly')}</Text>
            <Text style={styles.planPrice}>
              {p.priceVnd.toLocaleString('vi-VN') + '₫ / ' + t(lang, p.id === 'monthly' ? 'planPerMonth' : 'planPerYear')}
            </Text>
            {p.id === 'yearly' ? <Text style={styles.planSave}>{t(lang, 'planSaveNote')}</Text> : null}
          </View>
          <TouchableOpacity style={styles.buyBtn} onPress={() => buy(p.id)}>
            <Text style={styles.buyText}>{t(lang, 'premiumBuy')}</Text>
          </TouchableOpacity>
        </View>
      ))}

      <TouchableOpacity style={styles.trialBtn} onPress={() => trial('monthly')}>
        <Text style={styles.trialText}>{t(lang, 'premiumTrial')}</Text>
      </TouchableOpacity>
      <Text style={styles.note}>{t(lang, 'premiumTrialNote')}</Text>
      <Text style={styles.note}>{t(lang, 'premiumNote')}</Text>
      {msg ? <Text style={styles.msg}>{msg}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  backBtn: { paddingVertical: 8 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 14 },
  statusCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 18,
  },
  statusLabel: { fontSize: 13, color: COLORS.muted },
  statusOn: { fontSize: 18, color: COLORS.ok, fontWeight: 'bold', marginTop: 4 },
  statusOff: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 4 },
  sectionTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6, marginBottom: 8 },
  benefit: { fontSize: 15, color: COLORS.brownDark, lineHeight: 22, marginBottom: 4 },
  planCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 18,
    borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12,
  },
  planMid: { flex: 1 },
  planName: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold' },
  planPrice: { fontSize: 15, color: COLORS.brown, marginTop: 3 },
  planSave: { fontSize: 12, color: COLORS.ok, marginTop: 2 },
  buyBtn: { backgroundColor: COLORS.brown, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 10 },
  buyText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  trialBtn: {
    borderWidth: 1, borderColor: COLORS.brown, borderRadius: 999, alignItems: 'center',
    paddingVertical: 12, marginTop: 4, marginBottom: 8, backgroundColor: COLORS.accentSoft,
  },
  trialText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  note: { fontSize: 12, color: COLORS.muted, lineHeight: 17, marginTop: 6 },
  msg: { fontSize: 14, color: COLORS.ok, fontWeight: 'bold', marginTop: 12 },
});
