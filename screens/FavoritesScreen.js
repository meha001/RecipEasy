import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import RecipeCard from '../components/RecipeCard';
import Header from '../components/common/Header';

export default function FavoritesScreen({ navigation }) {
  // Пример избранных рецептов
  const [favorites] = useState([
    {
      id: '1',
      title: 'Паста Карбонара',
      time: 20,
      servings: 4,
      difficulty: 'Средне',
      image: null,
    },
  ]);

  const handleRecipePress = (recipe) => {
    navigation.navigate('RecipeView', { recipe });
  };

  return (
    <View style={styles.container}>
      <Header title="Избранное" />
      
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => handleRecipePress(item)} />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-outline" size={64} color={colors.accent} />
            <Text style={styles.emptyText}>Нет избранных рецептов</Text>
            <Text style={styles.emptySubtext}>Добавьте рецепты в избранное</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 20,
    fontFamily: 'mt-bold',
    color: colors.text,
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 15,
    fontFamily: 'mt-light',
    color: colors.textSecondary,
    marginTop: 10,
  },
});

