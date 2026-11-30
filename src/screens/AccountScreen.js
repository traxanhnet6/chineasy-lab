import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import { t } from '../i18n';

// Màn hình tài khoản: đăng ký / đăng nhập / hồ sơ / đăng xuất / xóa tài khoản.
// Tài khoản lưu ngay trên máy này; đồng bộ máy chủ là điểm chờ (cần tài khoản
// dịch vụ của Bui) — xem src/data/accounts.js.
export default function AccountScreen({
  lang, account, learnedCount, totalWords, quizStats,
  onLogin, onRegister, onLogout, onDeleteAccount, onClose,
}) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [errorKey, setErrorKey] = useState('');

  const submit = async () => {
    setErrorKey('');
    const err = mode === 'login'
      ? await onLogin(username, password)
      : await onRegister(username, password, confirm, displayName);
    if (err) setErrorKey(err);
  };

  const confirmDelete = () => {
    Alert.alert(t(lang, 'deleteAccountTitle'), t(lang, 'deleteAccountBody'), [
      { text: t(lang, 'cancel'), style: 'cancel' },
      { text: t(lang, 'deleteConfirm'), style: 'destructive', onPress: () => onDeleteAccount() },
    ]);
  };

  if (account) {
    const since = (account.createdAt || '').slice(0, 10);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t(lang, 'account')}</Text>
        <View style={styles.card}>
          <Text style={styles.bigName}>{account.displayName}</Text>
          <Text style={styles.line}>@{account.username}</Text>
          {!!since && <Text style={styles.line}>{t(lang, 'memberSince', { date: since })}</Text>}
          <Text style={styles.line}>
            {t(lang, 'learnedLine', {
              done: learnedCount,
              total: totalWords,
              pct: totalWords ? Math.round((learnedCount / totalWords) * 100) : 0,
            })}
          </Text>
          <Text style={styles.line}>
            {t(lang, 'correctLine', { correct: quizStats.correct, total: quizStats.total })}
          </Text>
        </View>
        <Text style={styles.note}>{t(lang, 'accountNote')}</Text>
        <TouchableOpacity style={styles.btn} onPress={onLogout}>
          <Text style={styles.btnText}>{t(lang, 'logout')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.dangerBtn} onPress={confirmDelete}>
          <Text style={styles.dangerText}>{t(lang, 'deleteAccount')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeText}>{t(lang, 'close')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t(lang, 'account')}</Text>
      <Text style={styles.guestNote}>{t(lang, 'guestMode')}</Text>
      <View style={styles.modeBar}>
        <TouchableOpacity
          style={[styles.modeChip, mode === 'login' && styles.modeChipOn]}
          onPress={() => { setMode('login'); setErrorKey(''); }}
        >
          <Text style={[styles.modeText, mode === 'login' && styles.modeTextOn]}>{t(lang, 'login')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeChip, mode === 'register' && styles.modeChipOn]}
          onPress={() => { setMode('register'); setErrorKey(''); }}
        >
          <Text style={[styles.modeText, mode === 'register' && styles.modeTextOn]}>{t(lang, 'register')}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.label}>{t(lang, 'username')}</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        placeholder={t(lang, 'usernamePlaceholder')}
        placeholderTextColor={COLORS.muted}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {mode === 'register' && (
        <>
          <Text style={styles.label}>{t(lang, 'displayName')}</Text>
          <TextInput
            style={styles.input}
            value={displayName}
            onChangeText={setDisplayName}
            placeholder={t(lang, 'displayNamePlaceholder')}
            placeholderTextColor={COLORS.muted}
          />
        </>
      )}
      <Text style={styles.label}>{t(lang, 'password')}</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder={t(lang, 'passwordPlaceholder')}
        placeholderTextColor={COLORS.muted}
        secureTextEntry
      />
      {mode === 'register' && (
        <>
          <Text style={styles.label}>{t(lang, 'confirmPassword')}</Text>
          <TextInput
            style={styles.input}
            value={confirm}
            onChangeText={setConfirm}
            placeholder={t(lang, 'passwordPlaceholder')}
            placeholderTextColor={COLORS.muted}
            secureTextEntry
          />
        </>
      )}
      {!!errorKey && <Text style={styles.error}>{t(lang, errorKey)}</Text>}
      <TouchableOpacity style={[styles.btn, styles.submitBtn]} onPress={submit}>
        <Text style={styles.btnText}>{mode === 'login' ? t(lang, 'login') : t(lang, 'register')}</Text>
      </TouchableOpacity>
      <Text style={styles.note}>{t(lang, 'accountNote')}</Text>
      <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
        <Text style={styles.closeText}>{t(lang, 'close')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 8 },
  guestNote: { fontSize: 14, color: COLORS.muted, marginBottom: 14, lineHeight: 20 },
  modeBar: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  modeChip: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 10, alignItems: 'center',
  },
  modeChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  modeText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  modeTextOn: { color: '#FFFFFF' },
  label: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold', marginBottom: 6 },
  input: {
    backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 11, fontSize: 16, color: COLORS.text, marginBottom: 12,
  },
  error: { color: COLORS.bad, fontSize: 14, marginBottom: 10 },
  btn: {
    backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13,
    alignItems: 'center', marginBottom: 12,
  },
  submitBtn: { backgroundColor: COLORS.accent, marginTop: 4 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  dangerBtn: {
    borderWidth: 1, borderColor: COLORS.bad, borderRadius: 14,
    paddingVertical: 12, alignItems: 'center', marginBottom: 12,
  },
  dangerText: { color: COLORS.bad, fontSize: 15, fontWeight: 'bold' },
  card: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 12,
  },
  bigName: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  line: { fontSize: 15, color: COLORS.text, marginTop: 6 },
  note: { fontSize: 13, color: COLORS.muted, lineHeight: 19, marginBottom: 14 },
  closeBtn: { padding: 10, alignItems: 'center' },
  closeText: { color: COLORS.brown, fontSize: 16 },
});
