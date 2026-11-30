import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}>
        {imageFailed ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackInitial}>{product.name.charAt(0)}</Text>
            <Text style={styles.fallbackCaption}>CAMPUS PICK</Text>
          </View>
        ) : (
          <Image
            accessible={false}
            onError={() => setImageFailed(true)}
            resizeMode="cover"
            source={{ uri: product.image }}
            style={styles.image}
          />
        )}
      </View>
      <View style={styles.details}>
        <Text numberOfLines={2} style={styles.productName}>
          {product.name}
        </Text>
        <Text numberOfLines={2} style={styles.quantity}>
          {product.quantity}
        </Text>
        <View style={styles.purchaseRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            accessibilityLabel={`Add ${product.name}`}
            accessibilityRole="button"
            onPress={() => onAdd(product)}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
          >
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48.2%',
    marginBottom: 13,
    overflow: 'hidden',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E8EADF',
    backgroundColor: '#FFFFFF',
    shadowColor: '#19392B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  imageFrame: {
    height: 120,
    overflow: 'hidden',
    backgroundColor: '#DFE8D8',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DDE8D6',
  },
  fallbackInitial: {
    color: '#174B39',
    fontSize: 36,
    lineHeight: 40,
    fontWeight: '800',
  },
  fallbackCaption: {
    color: '#526C5C',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 3,
  },
  details: {
    padding: 11,
  },
  productName: {
    minHeight: 36,
    color: '#192D25',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
  },
  quantity: {
    minHeight: 30,
    color: '#69756D',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },
  purchaseRow: {
    minHeight: 37,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    color: '#174B39',
    fontSize: 17,
    fontWeight: '800',
  },
  addButton: {
    minWidth: 48,
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 11,
    backgroundColor: '#D5F36A',
  },
  addButtonPressed: {
    opacity: 0.75,
  },
  addButtonText: {
    color: '#192D25',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
});
