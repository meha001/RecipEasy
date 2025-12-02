import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import Header from '../components/common/Header';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

export default function RecipeViewScreen({ route, navigation }) {
  const { recipe } = route.params || {
    recipe: {
      id: '1',
      title: 'Паста Карбонара',
      time: 20,
      servings: 4,
      difficulty: 'Средне',
      description: 'Классическая итальянская паста с беконом, яйцами и сыром.',
      ingredients: [
        '400г спагетти',
        '200г бекона',
        '4 яйца',
        '100г пармезана',
        'Соль, перец',
      ],
      steps: [
        'Сварить спагетти до состояния аль денте',
        'Обжарить бекон на сковороде',
        'Смешать яйца с пармезаном',
        'Смешать все ингредиенты',
      ],
    }
  };

  const handleStartCooking = () => {
    navigation.navigate('CookingSteps', { recipe });
  };

  return (
    <View style={styles.container}>
      <Header 
        title="Рецепт" 
        onBack={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {recipe.image && (
          <Image source={{ uri: recipe.image }} style={styles.image} />
        )}
        
        <View style={styles.header}>
          <Text style={styles.title}>{recipe.title}</Text>
          <View style={styles.meta}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={20} color={colors.tertiary} />
              <Text style={styles.metaText}>{recipe.time} мин</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="people-outline" size={20} color={colors.tertiary} />
              <Text style={styles.metaText}>{recipe.servings} порций</Text>
            </View>
            {recipe.difficulty && (
              <View style={styles.metaItem}>
                <Ionicons name="star-outline" size={20} color={colors.tertiary} />
                <Text style={styles.metaText}>{recipe.difficulty}</Text>
              </View>
            )}
          </View>
        </View>

        {recipe.description && (
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Описание</Text>
            <Text style={styles.description}>{recipe.description}</Text>
          </Card>
        )}

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Ингредиенты</Text>
          {recipe.ingredients?.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <Ionicons name="checkmark-circle-outline" size={20} color={colors.primary} />
              <Text style={styles.ingredientText}>{ingredient}</Text>
            </View>
          ))}
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title="Начать готовить"
            onPress={handleStartCooking}
            variant="primary"
            style={styles.button}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: 20,
  },
  image: {
    width: '100%',
    height: 250,
    backgroundColor: colors.accent + '20',
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: 'mt-bold',
    color: colors.primary,
    marginBottom: 12,
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.tertiary,
  },
  section: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'mt-bold',
    color: colors.primary,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.tertiary,
    lineHeight: 24,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 8,
  },
  ingredientText: {
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.tertiary,
    flex: 1,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  button: {
    width: '100%',
  },
});

