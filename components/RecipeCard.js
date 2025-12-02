import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import Card from './common/Card';

export default function RecipeCard({ 
  recipe, 
  onPress 
}) {
  return (
    <Card onPress={onPress} style={styles.recipeCard}>
      {recipe.image && (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      )}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{recipe.title}</Text>
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.metaText}>{recipe.time} мин</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="people-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.metaText}>{recipe.servings} порций</Text>
          </View>
          {recipe.difficulty && (
            <View style={styles.metaItem}>
              <Ionicons name="star-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.metaText}>{recipe.difficulty}</Text>
            </View>
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  recipeCard: {
    marginHorizontal: 16,
    marginVertical: 10,
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: colors.accent + '30',
    resizeMode: 'cover',
  },
  content: {
    padding: 18,
    backgroundColor: colors.surface,
  },
  title: {
    fontSize: 20,
    fontFamily: 'mt-bold',
    color: colors.text,
    marginBottom: 14,
    lineHeight: 26,
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.background,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  metaText: {
    fontSize: 14,
    fontFamily: 'mt-light',
    color: colors.textSecondary,
  },
});

