import { View, Text, Image, StyleSheet, SectionList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { MENU_ITEMS, MenuItem, formatUZS } from '../data/menu';

const CATEGORIES: MenuItem['category'][] = ['Main Dishes', 'Starters', 'Drinks', 'Desserts'];

export default function MenuScreen() {
  const router = useRouter();

  const sections = CATEGORIES.map((category) => ({
    title: category,
    data: MENU_ITEMS.filter((item) => item.category === category),
  })).filter((section) => section.data.length > 0);

  return (
    <SectionList
      style={styles.container}
      contentContainerStyle={styles.content}
      sections={sections}
      keyExtractor={(item) => item.id}
      renderSectionHeader={({ section: { title } }) => (
        <Text style={styles.sectionHeader}>{title}</Text>
      )}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push(/dish/)}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
            <Text style={styles.price}>{formatUZS(item.priceUZS)}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF9' },
  content: { padding: 16, paddingBottom: 32 },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2B1D14',
    marginTop: 16,
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EFE4D8',
  },
  image: { width: 104, height: 104 },
  info: { flex: 1, padding: 12, justifyContent: 'space-between' },
  name: { fontSize: 16, fontWeight: '700', color: '#2B1D14' },
  description: { fontSize: 13, color: '#6E5A4F', marginTop: 2 },
  price: { fontSize: 15, fontWeight: '700', color: '#C85A32', marginTop: 6 },
});
