import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import RecipeCard from '../components/RecipeCard';
import Header from '../components/common/Header';
import LoadingIndicator from '../components/common/LoadingIndicator';

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Пример данных рецептов
  const [recipes] = useState([
    {
      id: '1',
      title: 'Паста Карбонара',
      time: 20,
      servings: 4,
      difficulty: 'Средне',
      image: null,
    },
    {
      id: '2',
      title: 'Салат Цезарь',
      time: 15,
      servings: 2,
      difficulty: 'Легко',
      image: null,
    },
    {
      id: '3',
      title: 'Тирамису',
      time: 30,
      servings: 6,
      difficulty: 'Сложно',
      image: null,
    },
  ]);

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRecipePress = (recipe) => {
    navigation.navigate('RecipeView', { recipe });
  };

  if (loading) {
    return <LoadingIndicator message="Загрузка рецептов..." />;
  }

  return (
    <View style={styles.container}>
      <Header title="Рецепты" />
      
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.tertiary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Поиск рецептов..."
          placeholderTextColor={colors.accent + '80'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Ionicons
            name="close-circle"
            size={20}
            color={colors.tertiary}
            style={styles.clearIcon}
            onPress={() => setSearchQuery('')}
          />
        )}
      </View>

      <FlatList
        data={filteredRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => handleRecipePress(item)} />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="restaurant-outline" size={64} color={colors.accent} />
            <Text style={styles.emptyText}>Рецепты не найдены</Text>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.accent + '40',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.primary,
    paddingVertical: 12,
  },
  clearIcon: {
    marginLeft: 8,
  },
  list: {
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.tertiary,
    marginTop: 16,
  },
});

