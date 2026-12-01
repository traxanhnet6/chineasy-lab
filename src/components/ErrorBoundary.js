import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { logCrash } from '../bootlog';
import { COLORS } from '../theme';

// Hàng rào lỗi render (v1.29): màn hình nào vỡ khi vẽ thì hiện thông báo +
// nút thử lại thay vì làm sập cả app; lỗi được ghi vào nhật ký khởi động.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    logCrash('render', error);
    if (info && info.componentStack) {
      logCrash('render-stack', new Error(String(info.componentStack).slice(0, 600)));
    }
  }

  render() {
    if (this.state.error) {
      const msg = this.state.error && this.state.error.message
        ? this.state.error.message
        : String(this.state.error);
      return (
        <View style={styles.wrap}>
          <Text style={styles.title}>Màn hình gặp lỗi</Text>
          <Text style={styles.body}>{msg}</Text>
          <Text style={styles.hint}>
            Lỗi đã được ghi vào Nhật ký khởi động (tab Tiến độ). Bấm Thử lại để quay về.
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => this.setState({ error: null })}>
            <Text style={styles.btnText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg, padding: 24, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.brownDark, marginBottom: 12 },
  body: { fontSize: 15, color: COLORS.text, marginBottom: 12 },
  hint: { fontSize: 13, color: COLORS.muted, marginBottom: 20 },
  btn: { backgroundColor: COLORS.accent, borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#4A2C17', fontSize: 16, fontWeight: 'bold' },
});
