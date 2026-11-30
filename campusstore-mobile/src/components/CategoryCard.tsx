import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category } from '../data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

export default function CategoryCard({
  category,
  onPress,
}: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      accessibilityLabel={`Browse ${category.name}`}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.imageFrame}>
        {imageFailed ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackInitial}>{category.name.charAt(0)}</Text>
            <Text style={styles.fallbackCaption}>CAMPUS PICK</Text>
          </View>
        ) : (
          <Image
            accessible={false}
            onError={() => setImageFailed(true)}
            resizeMode="cover"
            source={{ uri: category.image }}
            style={styles.image}
          />
        )}
      </View>
      <View style={styles.cardFooter}>
        <Text numberOfLines={1} style={styles.categoryName}>
          {category.name}
        </Text>
        <View style={styles.arrowBadge}>
          <Text style={styles.arrowText}>↗</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48.2%',
    marginBottom: 12,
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
  cardPressed: {
    opacity: 0.82,
  },
  imageFrame: {
    height: 108,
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
  cardFooter: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 12,
    paddingRight: 9,
  },
  categoryName: {
    flex: 1,
    color: '#192D25',
    fontSize: 13,
    fontWeight: '700',
    marginRight: 6,
  },
  arrowBadge: {
    width: 27,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#D5F36A',
  },
  arrowText: {
    color: '#192D25',
    fontSize: 15,
    lineHeight: 18,
    fontWeight: '700',
  },
});
