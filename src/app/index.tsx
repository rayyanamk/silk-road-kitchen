import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
        }}
        style={styles.heroImage}
      />

      <View style={styles.content}>
        <Text style={styles.title}>Silk Road Kitchen</Text>
        <Text style={styles.subtitle}>
          Traditional flavors, warm hospitality, and easy table booking.
        </Text>

        <View style={styles.hoursCard}>
          <Text style={styles.hoursLabel}>Opening Hours</Text>
          <Text style={styles.hoursValue}>Daily: 11:00 – 23:00</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/bookings')}
          >
            <Text style={styles.primaryButtonText}>Book a table</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/menu')}
          >
            <Text style={styles.secondaryButtonText}>View menu</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFDF9',
  },
  heroImage: {
    width: '100%',
    height: 260,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2B1D14',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#6E5A4F',
    lineHeight: 22,
    marginBottom: 20,
  },
  hoursCard: {
    backgroundColor: '#F5EDE4',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  hoursLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8C6E5D',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  hoursValue: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2B1D14',
  },
  buttonsContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#C85A32',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#C85A32',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#C85A32',
    fontSize: 16,
    fontWeight: '700',
  },
});