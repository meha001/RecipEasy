import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  SafeAreaView,
  TouchableOpacity 
} from 'react-native';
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
      difficulty: 'Средняя',
      description: 'Классическая итальянская паста с беконом, яйцами и сыром. Простое в приготовлении, но невероятно вкусное блюдо.',
      image: 'https://img.povar.ru/uploads/b6/6c/e8/b6/pasta_karbonara_s_yaicom-575328.jpg',
      ingredients: [
        { id: '1', name: 'Спагетти', amount: 400, unit: 'г' },
        { id: '2', name: 'Бекон', amount: 200, unit: 'г' },
        { id: '3', name: 'Яйца', amount: 4, unit: 'шт' },
        { id: '4', name: 'Пармезан', amount: 100, unit: 'г' },
        { id: '5', name: 'Чеснок', amount: 2, unit: 'зубчика' },
        { id: '6', name: 'Соль', amount: 1, unit: 'ч.л.' },
        { id: '7', name: 'Черный перец', amount: 0.5, unit: 'ч.л.' },
      ],
      steps: [
        'Сварить спагетти до состояния аль денте',
        'Обжарить бекон на сковороде до хрустящей корочки',
        'Смешать яйца с тертым пармезаном',
        'Смешать все ингредиенты и подавать сразу',
      ],
    }
  };

  const handleStartCooking = () => {
    navigation.navigate('CookingSteps', { recipe });
  };

  const handleAddToShoppingList = () => {
    // Логика добавления в список покупок
    alert('Ингредиенты добавлены в список покупок!');
  };

  const handleAddToFavorites = () => {
    // Логика добавления в избранное
    alert('Рецепт добавлен в избранное!');
  };

  const formatIngredient = (ingredient) => {
    return `${ingredient.name} - ${ingredient.amount}${ingredient.unit}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header 
          title="Рецепт" 
          onBack={() => navigation.goBack()}
          rightIcon="heart-outline"
          onRightPress={handleAddToFavorites}
        />
        
        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Изображение рецепта */}
          <View style={styles.imageContainer}>
            <Image 
              source={{ uri: recipe.image }} 
              style={styles.image} 
              resizeMode="cover"
            />
            <View style={styles.imageOverlay} />
          </View>
          
          {/* Основная информация */}
          <View style={styles.mainInfo}>
            <Text style={styles.title}>{recipe.title}</Text>
            
            <View style={styles.metaContainer}>
              <View style={styles.metaItem}>
                <View style={styles.metaIconContainer}>
                  <Ionicons name="time-outline" size={18} color={colors.white} />
                </View>
                <Text style={styles.metaValue}>{recipe.time}</Text>
                <Text style={styles.metaLabel}>минут</Text>
              </View>
              
              <View style={styles.metaDivider} />
              
              <View style={styles.metaItem}>
                <View style={styles.metaIconContainer}>
                  <Ionicons name="people-outline" size={18} color={colors.white} />
                </View>
                <Text style={styles.metaValue}>{recipe.servings}</Text>
                <Text style={styles.metaLabel}>порции</Text>
              </View>
              
              <View style={styles.metaDivider} />
              
              <View style={styles.metaItem}>
                <View style={styles.metaIconContainer}>
                  <Ionicons name="star-outline" size={18} color={colors.white} />
                </View>
                <Text style={styles.metaValue}>{recipe.difficulty}</Text>
                <Text style={styles.metaLabel}>сложность</Text>
              </View>
            </View>
          </View>

          {/* Описание */}
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Описание</Text>
            <Text style={styles.description}>{recipe.description}</Text>
          </Card>

          {/* Ингредиенты */}
          <Card style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Ингредиенты</Text>
              <TouchableOpacity 
                style={styles.addToShoppingButton}
                onPress={handleAddToShoppingList}
              >
                <Ionicons name="cart-outline" size={20} color={colors.primary} />
                <Text style={styles.addToShoppingText}>В список</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.ingredientsList}>
              {recipe.ingredients?.map((ingredient, index) => (
                <View key={ingredient.id || index} style={styles.ingredientItem}>
                  <View style={styles.ingredientCheckbox}>
                    <Ionicons name="ellipse-outline" size={16} color={colors.textSecondary} />
                  </View>
                  <View style={styles.ingredientInfo}>
                    <Text style={styles.ingredientName}>{ingredient.name}</Text>
                    <Text style={styles.ingredientAmount}>
                      {ingredient.amount} {ingredient.unit}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </Card>

          {/* Быстрый просмотр шагов */}
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Приготовление</Text>
            <View style={styles.stepsPreview}>
              {recipe.steps?.slice(0, 3).map((step, index) => (
                <View key={index} style={styles.stepPreviewItem}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.stepPreviewText} numberOfLines={2}>
                    {step}
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Кнопка начала готовки */}
          <View style={styles.actionsContainer}>
            <Button
              title="Начать готовить"
              onPress={handleStartCooking}
              variant="primary"
              size="large"
              icon="play"
              style={styles.startButton}
            />
            
            <View style={styles.secondaryButtons}>
              <Button
                title="Поделиться"
                onPress={() => {}}
                variant="outline"
                size="medium"
                icon="share-outline"
                style={styles.secondaryButton}
              />
              <Button
                title="Сохранить"
                onPress={handleAddToFavorites}
                variant="outline"
                size="medium"
                icon="bookmark-outline"
                style={styles.secondaryButton}
              />
            </View>
          </View>
          
          {/* Отступ для безопасной зоны */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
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
  imageContainer: {
    position: 'relative',
    height: 260,
    borderRadius: 20,
    overflow: 'hidden',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 14,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.13)',
  },
  mainInfo: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 0,
    backgroundColor: colors.white,
    borderRadius: 14,
    marginHorizontal: 10,
    marginTop: -30,
    marginBottom: 5,
    elevation: 2,
    shadowColor: '#0003',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 8,
  },
  title: {
    fontSize: 27,
    fontFamily: 'mt-bold',
    color: colors.textPrimary,
    marginBottom: 10,
    lineHeight: 32,
    letterSpacing: 0.05,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaIconContainer: {
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 17,
    fontFamily: 'mt-bold',
    color: colors.white,
    marginBottom: 1,
  },
  metaLabel: {
    fontSize: 11,
    fontFamily: 'mt-regular',
    color: colors.white,
    opacity: 0.88,
    textTransform: 'uppercase',
    letterSpacing: 0.25,
  },
  metaDivider: {
    width: 1,
    height: 34,
    backgroundColor: 'rgba(255,255,255,0.20)',
    marginHorizontal: 4,
  },
  card: {
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 13,
    elevation: 1,
    backgroundColor: colors.white,
    shadowColor: '#0002',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    padding: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 17,
    fontFamily: 'mt-bold',
    color: colors.textPrimary,
    marginBottom: 11,
    letterSpacing: 0.05,
  },
  description: {
    fontSize: 16,
    fontFamily: 'mt-regular',
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 5,
  },
  addToShoppingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.primary + '13',
    borderRadius: 8,
    gap: 7,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  addToShoppingText: {
    fontSize: 14,
    fontFamily: 'mt-medium',
    color: colors.primary,
    letterSpacing: 0.12,
  },
  ingredientsList: {
    gap: 4,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    gap: 10,
  },
  ingredientCheckbox: {
    width: 24,
    alignItems: 'center',
  },
  ingredientInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ingredientName: {
    fontSize: 15.5,
    fontFamily: 'mt-regular',
    color: colors.textPrimary,
    flex: 1,
  },
  ingredientAmount: {
    fontSize: 13.5,
    fontFamily: 'mt-medium',
    color: colors.textSecondary,
    marginLeft: 7,
  },
  stepsPreview: {
    gap: 10,
  },
  stepPreviewItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stepNumber: {
    width: 25,
    height: 25,
    borderRadius: 12.5,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepNumberText: {
    fontSize: 13,
    fontFamily: 'mt-bold',
    color: colors.white,
  },
  stepPreviewText: {
    flex: 1,
    fontSize: 13.5,
    fontFamily: 'mt-regular',
    color: colors.textSecondary,
    lineHeight: 19.5,
  },
  actionsContainer: {
    marginHorizontal: 18,
    marginTop: 22,
    gap: 14,
  },
  startButton: {
    width: '100%',
    borderRadius: 9,
  },
  secondaryButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 9,
  },
  bottomSpacing: {
    height: 18,
  },
});