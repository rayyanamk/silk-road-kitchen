import { View, Text, StyleSheet } from 'react-native';

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu</Text>
      <Text style={styles.subtitle}>Coming in Phase 2</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFDF9' },
  title: { fontSize: 22, fontWeight: '700', color: '#2B1D14' },
  subtitle: { fontSize: 15, color: '#6E5A4F', marginTop: 6 },
});
