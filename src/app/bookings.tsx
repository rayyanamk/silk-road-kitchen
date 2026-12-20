$code = @'
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface Booking {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}

const TIME_SLOTS = ['12:00', '14:00', '16:00', '18:00', '19:30', '21:00'];

export default function BookingsScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-21');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(2);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const handleBook = () => {
    if (!name.trim() || !phone.trim() || !date.trim()) {
      Alert.alert('Missing info', 'Please fill in your name, phone, and date.');
      return;
    }

    const newBooking: Booking = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      date: date.trim(),
      time,
      guests,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setName('');
    setPhone('');
  };

  const handleCancel = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Book a table</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Your name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="+998 90 123 45 67"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.label}>Date</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          value={date}
          onChangeText={setDate}
        />

        <Text style={styles.label}>Time</Text>
        <View style={styles.chipRow}>
          {TIME_SLOTS.map((slot) => (
            <TouchableOpacity
              key={slot}
              style={[styles.chip, time === slot && styles.chipActive]}
              onPress={() => setTime(slot)}
            >
              <Text style={[styles.chipText, time === slot && styles.chipTextActive]}>
                {slot}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Guests</Text>
        <View style={styles.guestRow}>
          <TouchableOpacity
            style={styles.counterBtn}
            onPress={() => setGuests((g) => Math.max(1, g - 1))}
          >
            <Text style={styles.counterText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.guestCount}>{guests}</Text>
          <TouchableOpacity
            style={styles.counterBtn}
            onPress={() => setGuests((g) => Math.min(12, g + 1))}
          >
            <Text style={styles.counterText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={handleBook}>
          <Text style={styles.primaryButtonText}>Confirm booking</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.heading, { marginTop: 24 }]}>My Bookings</Text>
      {bookings.length === 0 ? (
        <Text style={styles.emptyText}>No bookings yet.</Text>
      ) : (
        bookings.map((item) => (
          <View key={item.id} style={styles.bookingCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.bookingTitle}>
                {item.date} at {item.time}
              </Text>
              <Text style={styles.bookingMeta}>
                {item.name} · {item.guests} guest{item.guests > 1 ? 's' : ''}
              </Text>
              <Text style={styles.bookingMeta}>{item.phone}</Text>
            </View>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => handleCancel(item.id)}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF9' },
  content: { padding: 16, paddingBottom: 32 },
  heading: { fontSize: 22, fontWeight: '800', color: '#2B1D14', marginBottom: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFE4D8',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8C6E5D',
    marginTop: 12,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2D4C5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#2B1D14',
    backgroundColor: '#FFFDF9',
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2D4C5',
    backgroundColor: '#FFFDF9',
  },
  chipActive: { backgroundColor: '#C85A32', borderColor: '#C85A32' },
  chipText: { fontSize: 14, fontWeight: '600', color: '#2B1D14' },
  chipTextActive: { color: '#FFFFFF' },
  guestRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  counterBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F5EDE4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: { fontSize: 20, fontWeight: '700', color: '#2B1D14' },
  guestCount: { fontSize: 18, fontWeight: '700', color: '#2B1D14' },
  primaryButton: {
    backgroundColor: '#C85A32',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  emptyText: { fontSize: 15, color: '#6E5A4F' },
  bookingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EFE4D8',
  },
  bookingTitle: { fontSize: 16, fontWeight: '700', color: '#2B1D14' },
  bookingMeta: { fontSize: 13, color: '#6E5A4F', marginTop: 2 },
  cancelBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#FBECE7',
  },
  cancelBtnText: { fontSize: 13, fontWeight: '700', color: '#C85A32' },
});
'@
[System.IO.File]::WriteAllText("$PWD\src\app\bookings.tsx", $code, [System.Text.UTF8Encoding]::new($false))