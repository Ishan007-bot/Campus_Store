import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter(
    (product) => product.categoryId === id,
  );

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon.');
  };

  return (
    <>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        {category ? (
          <FlatList
            columnWrapperStyle={styles.productRow}
            contentContainerStyle={styles.productListContent}
            data={categoryProducts}
            keyExtractor={(item) => item.id}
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
                      {categoryProducts.length} ITEMS
                    </Text>
                  </View>
                </View>
              </View>
            }
            numColumns={2}
            renderItem={({ item }) => (
              <ProductCard onAdd={handleAdd} product={item} />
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
    justifyContent: 'space-between',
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
