import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';
import { guideSections } from '../i18n';

export default function GuideScreen({ lang }) {
  const sections = guideSections(lang);
  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {sections.map((s) => (
        <View key={s.title} style={styles.card}>
          <Text style={styles.title}>{s.title}</Text>
          <Text style={styles.body}>{s.body}</Text>
        </View>
      ))}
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
  title: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 8 },
  body: { fontSize: 15, color: COLORS.text, lineHeight: 22 },
});
