import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '../../data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        {category ? (
          <View style={styles.page}>
            <View style={styles.categoryHero}>
              <View style={styles.heroOrb} />
              <Text style={styles.eyebrow}>CAMPUS CATEGORY</Text>
              <Text style={styles.categoryTitle}>{category.name}</Text>
              <Text style={styles.categoryDescription}>
                A little more of what makes campus days better.
              </Text>
            </View>
            <View style={styles.placeholder}>
              <Text style={styles.placeholderMark}>✳</Text>
              <Text style={styles.placeholderTitle}>Products coming next</Text>
              <Text style={styles.placeholderDescription}>
                We’re getting the {category.name.toLowerCase()} picks ready.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.notFound}>
            <View style={styles.notFoundMark}>
              <Text style={styles.notFoundMarkText}>?</Text>
            </View>
            <Text style={styles.notFoundTitle}>Category not found</Text>
            <Text style={styles.notFoundDescription}>
              That campus shelf isn’t here. Go back and choose a category to
              explore.
            </Text>
          </View>
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F3EA',
  },
  page: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 24,
  },
  categoryHero: {
    minHeight: 230,
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 26,
    backgroundColor: '#174B39',
    padding: 24,
  },
  heroOrb: {
    position: 'absolute',
    top: -45,
    right: -25,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#2A654F',
  },
  eyebrow: {
    color: '#D5F36A',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  categoryTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '800',
    letterSpacing: -0.8,
    marginTop: 14,
  },
  categoryDescription: {
    maxWidth: 270,
    color: '#D5E4DB',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  placeholder: {
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#E3E4D9',
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
  },
  placeholderMark: {
    color: '#174B39',
    fontSize: 24,
    lineHeight: 30,
  },
  placeholderTitle: {
    color: '#192D25',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 8,
  },
  placeholderDescription: {
    color: '#69756D',
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 5,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  notFoundMark: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 29,
    backgroundColor: '#D5F36A',
  },
  notFoundMarkText: {
    color: '#174B39',
    fontSize: 28,
    fontWeight: '800',
  },
  notFoundTitle: {
    color: '#192D25',
    fontSize: 23,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 17,
  },
  notFoundDescription: {
    maxWidth: 320,
    color: '#69756D',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },
});
