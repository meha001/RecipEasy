import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './styles/colors';

// Импорт экранов
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import RecipeViewScreen from './screens/RecipeViewScreen';
import CookingStepsScreen from './screens/CookingStepsScreen';
import CreateRecipeScreen from './screens/CreateRecipeScreen';
import ShoppingListScreen from './screens/ShoppingListScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Главный стек для экранов с рецептами
function RecipeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
        transitionSpec: {
          open: {
            animation: 'spring',
            config: {
              stiffness: 1000,
              damping: 500,
              mass: 3,
              overshootClamping: true,
              restDisplacementThreshold: 0.01,
              restSpeedThreshold: 0.01,
            },
          },
          close: {
            animation: 'spring',
            config: {
              stiffness: 1000,
              damping: 500,
              mass: 3,
              overshootClamping: true,
              restDisplacementThreshold: 0.01,
              restSpeedThreshold: 0.01,
            },
          },
        },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="RecipeView" component={RecipeViewScreen} />
      <Stack.Screen name="CookingSteps" component={CookingStepsScreen} />
    </Stack.Navigator>
  );
}

// Стек для поиска
function SearchStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="RecipeView" component={RecipeViewScreen} />
      <Stack.Screen name="CookingSteps" component={CookingStepsScreen} />
    </Stack.Navigator>
  );
}

// Стек для избранного
function FavoritesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      <Stack.Screen name="Favorites" component={FavoritesScreen} />
      <Stack.Screen name="RecipeView" component={RecipeViewScreen} />
      <Stack.Screen name="CookingSteps" component={CookingStepsScreen} />
    </Stack.Navigator>
  );
}

// Стек для создания рецепта
function CreateRecipeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      <Stack.Screen name="CreateRecipe" component={CreateRecipeScreen} />
    </Stack.Navigator>
  );
}

// Главная навигация с нижними вкладками
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'SearchTab') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'CreateTab') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'FavoritesTab') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'ShoppingTab') {
            iconName = focused ? 'cart' : 'cart-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height:60,

          paddingBottom: 10,
          paddingTop: 5,
          shadowColor: colors.shadow,
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 8,
        },
        tabBarLabelStyle: {
          display: 'none',
        },
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={RecipeStack}
        options={{ tabBarLabel: 'Главная' }}
      />
      <Tab.Screen 
        name="SearchTab" 
        component={SearchStack}
        options={{ tabBarLabel: 'Поиск' }}
      />
      <Tab.Screen 
        name="CreateTab" 
        component={CreateRecipeStack}
        options={{ tabBarLabel: 'Создать' }}
      />
      <Tab.Screen 
        name="FavoritesTab" 
        component={FavoritesStack}
        options={{ tabBarLabel: 'Избранное' }}
      />
      <Tab.Screen 
        name="ShoppingTab" 
        component={ShoppingListScreen}
        options={{ tabBarLabel: 'Покупки' }}
      />
    </Tab.Navigator>
  );
}

export default function Navigate() {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
}
