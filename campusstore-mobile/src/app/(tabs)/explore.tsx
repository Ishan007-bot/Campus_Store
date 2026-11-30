import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '../../components/CategoryCard';
import { categories } from '../../data/categories';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <Text style={styles.eyebrow}>AROUND YOUR CAMPUS</Text>
          <Text style={styles.title}>Explore the good stuff.</Text>
          <Text style={styles.description}>
            Find a little something for lectures, study breaks, and everything
            in between.
          </Text>
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard
                category={category}
                key={category.id}
                onPress={() =>
                  router.push({
                    pathname: '/category/[id]',
                    params: { id: category.id },
                  })
                }
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F3EA',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 32,
  },
  page: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  eyebrow: {
    color: '#69756D',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.25,
  },
  title: {
    color: '#192D25',
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '800',
    letterSpacing: -1,
    marginTop: 8,
  },
  description: {
    maxWidth: 380,
    color: '#69756D',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 22,
  },
});
