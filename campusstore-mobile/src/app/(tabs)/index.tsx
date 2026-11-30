import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '../../components/CategoryCard';
import { categories } from '../../data/categories';

const colors = {
  background: '#F5F3EA',
  ink: '#192D25',
  muted: '#69756D',
  forest: '#174B39',
  forestLight: '#2A654F',
  lime: '#D5F36A',
  white: '#FFFFFF',
  line: '#E3E4D9',
};

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.page}>
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>C</Text>
                <View style={styles.brandMarkDot} />
              </View>
              <View>
                <Text style={styles.brandName}>CampusStore</Text>
                <Text style={styles.tagline}>Good things for campus days.</Text>
              </View>
            </View>

            <View style={styles.locationRow}>
              <View style={styles.locationDot} />
              <Text style={styles.locationText}>NORTH CAMPUS</Text>
              <View style={styles.locationDivider} />
              <Text style={styles.locationSubtext}>STUDENT HUB</Text>
            </View>
          </View>

          <View style={styles.hero}>
            <View style={styles.heroOrb} />
            <View style={styles.heroOrbInner} />
            <View style={styles.heroEyebrow}>
              <View style={styles.heroEyebrowDot} />
              <Text style={styles.heroEyebrowText}>THE CAMPUS EDIT</Text>
            </View>
            <Text style={styles.heroTitle}>
              Ready for your{'\n'}next class?
            </Text>
            <Text style={styles.heroDescription}>
              The little essentials that make big campus days better.
            </Text>
            <View style={styles.heroFooter}>
              <Text style={styles.heroFooterText}>MADE FOR THE IN-BETWEEN</Text>
              <View style={styles.heroFooterLine} />
              <Text style={styles.heroFooterNumber}>01</Text>
            </View>
          </View>

          <View style={styles.searchSection}>
            <Text style={styles.overline}>A LITTLE SOMETHING, QUICKLY</Text>
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon} accessibilityElementsHidden>
                ⌕
              </Text>
              <TextInput
                accessibilityLabel="Search campus essentials"
                accessibilityHint="Enter a campus item to see a search preview"
                onChangeText={setSearchQuery}
                placeholder="Search notebooks, snacks..."
                placeholderTextColor="#879189"
                returnKeyType="search"
                style={styles.searchInput}
                value={searchQuery}
              />
              {searchQuery.length > 0 && (
                <Pressable
                  accessibilityLabel="Clear search"
                  accessibilityRole="button"
                  onPress={() => setSearchQuery('')}
                  style={styles.clearButton}
                >
                  <Text style={styles.clearButtonText}>Clear</Text>
                </Pressable>
              )}
            </View>
            {searchQuery.trim().length > 0 && (
              <View
                accessibilityLiveRegion="polite"
                style={styles.searchPreview}
              >
                <Text style={styles.searchPreviewText}>
                  Searching for:{' '}
                  <Text style={styles.searchPreviewQuery}>
                    {searchQuery.trim()}
                  </Text>
                </Text>
              </View>
            )}
          </View>

          <View style={styles.categorySection}>
            <View style={styles.sectionRule} />
            <Text style={styles.overline}>YOUR EVERYDAY, BETTER</Text>
            <Text style={styles.sectionTitle}>Shop by category</Text>
            <Text style={styles.sectionDescription}>
              From lecture essentials to late-night study fuel, find your
              campus-day favourites all in one place.
            </Text>
            <View style={styles.categoriesGrid}>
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
            <View style={styles.sectionFooter}>
              <Text style={styles.sectionFooterText}>MADE FOR CAMPUS LIFE</Text>
              <View style={styles.sectionFooterMark} />
              <Text style={styles.sectionFooterText}>ALWAYS CLOSE BY</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 34,
  },
  page: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  header: {
    marginBottom: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandMark: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  brandMarkText: {
    color: colors.ink,
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '900',
  },
  brandMarkDot: {
    position: 'absolute',
    right: 9,
    top: 9,
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.forest,
  },
  brandName: {
    color: colors.ink,
    fontSize: 21,
    lineHeight: 25,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tagline: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 11,
    borderRadius: 20,
    backgroundColor: '#EAEDE2',
  },
  locationDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#5D8D4B',
    marginRight: 8,
  },
  locationText: {
    color: colors.ink,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  locationDivider: {
    width: 1,
    height: 11,
    backgroundColor: '#C6CEC1',
    marginHorizontal: 9,
  },
  locationSubtext: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  hero: {
    minHeight: 258,
    overflow: 'hidden',
    borderRadius: 28,
    backgroundColor: colors.forest,
    padding: 23,
    justifyContent: 'center',
  },
  heroOrb: {
    position: 'absolute',
    top: -50,
    right: -34,
    width: 176,
    height: 176,
    borderRadius: 88,
    backgroundColor: colors.forestLight,
  },
  heroOrbInner: {
    position: 'absolute',
    top: 14,
    right: 20,
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.lime,
    opacity: 0.95,
  },
  heroEyebrow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 17,
  },
  heroEyebrowDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.lime,
    marginRight: 8,
  },
  heroEyebrowText: {
    color: '#D8E9DD',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: colors.white,
    fontSize: 36,
    lineHeight: 41,
    fontWeight: '800',
    letterSpacing: -1.3,
  },
  heroDescription: {
    maxWidth: 260,
    color: '#D5E4DB',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 11,
  },
  heroFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
  },
  heroFooterText: {
    color: '#D5E4DB',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  heroFooterLine: {
    width: 28,
    height: 1,
    backgroundColor: '#7C9C8B',
    marginHorizontal: 9,
  },
  heroFooterNumber: {
    color: colors.lime,
    fontSize: 10,
    fontWeight: '800',
  },
  searchSection: {
    marginTop: 27,
  },
  overline: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.25,
  },
  searchBox: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 17,
    backgroundColor: colors.white,
  },
  searchIcon: {
    color: colors.forest,
    fontSize: 25,
    lineHeight: 28,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    minHeight: 52,
    color: colors.ink,
    fontSize: 14,
    paddingVertical: 0,
  },
  clearButton: {
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#EAF0E6',
  },
  clearButtonText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: '800',
  },
  searchPreview: {
    marginTop: 9,
    paddingVertical: 11,
    paddingHorizontal: 13,
    borderRadius: 13,
    backgroundColor: '#E9EEE2',
  },
  searchPreviewText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  searchPreviewQuery: {
    color: colors.ink,
    fontWeight: '800',
  },
  categorySection: {
    marginTop: 29,
  },
  sectionRule: {
    height: 1,
    backgroundColor: colors.line,
    marginBottom: 20,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 27,
    lineHeight: 33,
    fontWeight: '800',
    letterSpacing: -0.8,
    marginTop: 7,
  },
  sectionDescription: {
    maxWidth: 380,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  sectionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
  },
  sectionFooterText: {
    color: colors.forest,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  sectionFooterMark: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#A0AF9D',
    marginHorizontal: 9,
  },
});
