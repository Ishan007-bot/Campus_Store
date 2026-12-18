import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase } from '../../../utils/supabase';
import ProductCard from '../../components/ProductCard';
import type { Category } from '../../types/category';
import type { Product } from '../../types/product';

// One grid cell. product is null only for the layout-only filler cell
// that keeps the last card half-width when the count is odd.
type GridItem = { key: string; product: Product | null };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Ignore a response for an old id after the screen changes or unmounts.
    let active = true;

    // Clear the previous category's data before loading the new one.
    setCategory(null);
    setCategoryProducts([]);
    setError('');
    setLoading(true);

    async function loadCategory() {
      // Database IDs are whole numbers, so anything else can't exist.
      if (!/^\d+$/.test(id ?? '')) {
        setLoading(false);
        return;
      }
      if (!supabase) {
        setError(
          'Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY to .env, then restart Expo.',
        );
        setLoading(false);
        return;
      }

      const [categoryResult, productsResult] = await Promise.all([
        supabase
          .from('category')
          .select('id,name,image')
          .eq('id', id)
          .maybeSingle(),
        supabase
          .from('products')
          .select('id,name,image,category_id,quantity,price')
          .eq('category_id', id)
          .order('name'),
      ]);

      if (!active) return;

      if (categoryResult.error) {
        setError(categoryResult.error.message);
      } else if (productsResult.error) {
        setError(productsResult.error.message);
      } else {
        const row = categoryResult.data;
        setCategory(
          row ? { id: String(row.id), name: row.name, image: row.image } : null,
        );
        setCategoryProducts(
          (productsResult.data ?? []).map((item) => ({
            id: String(item.id),
            name: item.name,
            image: item.image,
            category_id: String(item.category_id),
            quantity: item.quantity,
            price: Number(item.price),
          })),
        );
      }
      setLoading(false);
    }

    void loadCategory();
    return () => {
      active = false;
    };
  }, [id]);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon.');
  };

  const gridItems: GridItem[] = categoryProducts.map((product) => ({
    key: product.id,
    product,
  }));
  if (gridItems.length % 2 === 1) {
    gridItems.push({ key: 'empty-column', product: null });
  }

  let title = 'Category';
  if (loading) title = 'Loading…';
  else if (category) title = category.name;

  return (
    <>
      <Stack.Screen options={{ title }} />
      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        {loading ? (
          <View style={styles.notFound}>
            <Text style={styles.notFoundTitle}>Loading campus shelf…</Text>
            <Text style={styles.notFoundDescription}>
              Fetching this category’s products.
            </Text>
          </View>
        ) : error ? (
          <View accessibilityRole="alert" style={styles.notFound}>
            <View style={[styles.notFoundMark, styles.errorMark]}>
              <Text style={styles.notFoundMarkText}>!</Text>
            </View>
            <Text style={styles.notFoundTitle}>Couldn’t load this shelf</Text>
            <Text style={styles.notFoundDescription}>{error}</Text>
          </View>
        ) : category ? (
          <FlatList
            columnWrapperStyle={styles.productRow}
            contentContainerStyle={styles.productListContent}
            data={gridItems}
            keyExtractor={(item) => item.key}
            ListEmptyComponent={EmptyProducts}
            ListHeaderComponent={
              <View style={styles.listHeader}>
                <View style={styles.categoryHero}>
                  <View style={styles.heroOrb} />
                  <Text style={styles.eyebrow}>CAMPUS CATEGORY</Text>
                  <Text style={styles.categoryTitle}>{category.name}</Text>
                  <Text style={styles.categoryDescription}>
                    A little more of what makes campus days better.
                  </Text>
                </View>
                <View style={styles.productsHeading}>
                  <View>
                    <Text style={styles.productsEyebrow}>YOUR CAMPUS SHELF</Text>
                    <Text style={styles.productsTitle}>
                      Everyday essentials
                    </Text>
                  </View>
                  <View style={styles.productCount}>
                    <Text style={styles.productCountText}>
                      {categoryProducts.length}{' '}
                      {categoryProducts.length === 1 ? 'ITEM' : 'ITEMS'}
                    </Text>
                  </View>
                </View>
              </View>
            }
            numColumns={2}
            renderItem={({ item }) => (
              <View style={styles.gridCell}>
                {item.product ? (
                  <ProductCard onAdd={handleAdd} product={item.product} />
                ) : null}
              </View>
            )}
            showsVerticalScrollIndicator={false}
            style={styles.productList}
          />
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
  productList: {
    flex: 1,
    width: '100%',
    maxWidth: 564,
    alignSelf: 'center',
  },
  productListContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 32,
  },
  listHeader: {
    width: '100%',
    marginBottom: 14,
  },
  productRow: {
    gap: 13,
  },
  gridCell: {
    flex: 1,
    minWidth: 0,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#E3E4D9',
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
  },
  emptyMark: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#E9EEE2',
  },
  emptyMarkText: {
    color: '#174B39',
    fontSize: 20,
    lineHeight: 26,
  },
  emptyTitle: {
    color: '#192D25',
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 12,
  },
  emptyDescription: {
    maxWidth: 300,
    color: '#69756D',
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 6,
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
  productsHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
    marginBottom: 15,
  },
  productsEyebrow: {
    color: '#69756D',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  productsTitle: {
    color: '#192D25',
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 4,
  },
  productCount: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 14,
    backgroundColor: '#E9EEE2',
  },
  productCountText: {
    color: '#174B39',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.7,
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
  errorMark: {
    backgroundColor: '#F6D3C7',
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

function EmptyProducts() {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyMark}>
        <Text style={styles.emptyMarkText}>✳</Text>
      </View>
      <Text style={styles.emptyTitle}>No products here yet</Text>
      <Text style={styles.emptyDescription}>
        This category is available, but its campus picks haven’t arrived yet.
        Check back soon.
      </Text>
    </View>
  );
}
