import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import RecipeCard from '../components/RecipeCard';
import Header from '../components/common/Header';

export default function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  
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
  ]);

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRecipePress = (recipe) => {
    navigation.navigate('RecipeView', { recipe });
  };

  return (
    <View style={styles.container}>
      <Header title="Поиск рецептов" />
      
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Поиск рецептов..."
          placeholderTextColor={colors.accent + '80'}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus
        />
        {searchQuery.length > 0 && (
          <Ionicons
            name="close-circle"
            size={20}
            color={colors.textSecondary}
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
            <Ionicons name="search-outline" size={64} color={colors.accent} />
            <Text style={styles.emptyText}>Начните поиск рецептов</Text>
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
    marginHorizontal: 18,
    marginVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.text,
    paddingVertical: 14,
  },
  clearIcon: {
    marginLeft: 10,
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
    fontSize: 17,
    fontFamily: 'mt-light',
    color: colors.textSecondary,
    marginTop: 20,
  },
});

