import { View, Text, StyleSheet } from 'react-native';

export default function BookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Bookings</Text>
      <Text style={styles.subtitle}>Coming in Phase 3 & 5</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFDF9' },
  title: { fontSize: 22, fontWeight: '700', color: '#2B1D14' },
  subtitle: { fontSize: 15, color: '#6E5A4F', marginTop: 6 },
});
