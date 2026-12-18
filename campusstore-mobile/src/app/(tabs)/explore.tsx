import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase } from '../../../utils/supabase';
import CategoryCard from '../../components/CategoryCard';
import type { Category } from '../../types/category';

export default function ExploreScreen() {
  const router = useRouter();
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      if (!supabase) {
        setError(
          'Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY to .env, then restart Expo.',
        );
        setLoading(false);
        return;
      }

      const { data, error: requestError } = await supabase
        .from('category')
        .select('id,name,image')
        .order('name');

      if (!active) return;

      if (requestError) {
        setError(requestError.message);
      } else {
        setCategoryList(
          (data ?? []).map((row) => ({
            id: String(row.id),
            name: row.name,
            image: row.image,
          })),
        );
      }
      setLoading(false);
    }

    void loadCategories();
    return () => {
      active = false;
    };
  }, []);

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
          {loading ? (
            <View style={styles.statusCard}>
              <Text style={styles.statusTitle}>Loading campus shelves…</Text>
            </View>
          ) : error ? (
            <View
              accessibilityRole="alert"
              style={[styles.statusCard, styles.statusCardError]}
            >
              <Text style={styles.statusTitle}>Couldn’t load categories</Text>
              <Text style={styles.statusText}>{error}</Text>
            </View>
          ) : categoryList.length === 0 ? (
            <View style={styles.statusCard}>
              <Text style={styles.statusTitle}>No categories yet</Text>
              <Text style={styles.statusText}>Check back soon.</Text>
            </View>
          ) : (
          <View style={styles.categoryGrid}>
            {categoryList.map((category) => (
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
          )}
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
  statusCard: {
    marginTop: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E3E4D9',
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
  },
  statusCardError: {
    borderColor: '#E8B4A6',
    backgroundColor: '#FFF6F2',
  },
  statusTitle: {
    color: '#192D25',
    fontSize: 16,
    fontWeight: '800',
  },
  statusText: {
    color: '#69756D',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 22,
  },
});
