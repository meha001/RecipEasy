import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import Header from '../components/common/Header';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';

export default function CreateRecipeScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState('');
  const [servings, setServings] = useState('');
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const removeIngredient = (index) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const updateIngredient = (index, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const addStep = () => {
    setSteps([...steps, '']);
  };

  const removeStep = (index) => {
    if (steps.length > 1) {
      setSteps(steps.filter((_, i) => i !== index));
    }
  };

  const updateStep = (index, value) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
  };

  const handleSave = () => {
    // Здесь будет логика сохранения рецепта
    console.log('Сохранение рецепта:', { title, description, time, servings, ingredients, steps });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Header 
        title="Создать рецепт" 
        onBack={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Input
          label="Название рецепта"
          value={title}
          onChangeText={setTitle}
          placeholder="Введите название"
        />

        <Input
          label="Описание"
          value={description}
          onChangeText={setDescription}
          placeholder="Опишите рецепт"
          multiline
          numberOfLines={4}
        />

        <View style={styles.row}>
          <View style={[styles.halfWidth, { marginRight: 8 }]}>
            <Input
              label="Время (мин)"
              value={time}
              onChangeText={setTime}
              placeholder="30"
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.halfWidth, { marginLeft: 8 }]}>
            <Input
              label="Порций"
              value={servings}
              onChangeText={setServings}
              placeholder="4"
              keyboardType="numeric"
            />
          </View>
        </View>

        <Card style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ингредиенты</Text>
            <TouchableOpacity onPress={addIngredient} style={styles.addButton}>
              <Ionicons name="add-circle" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>
          {ingredients.map((ingredient, index) => (
            <View key={index} style={styles.listItem}>
              <TextInput
                style={styles.listInput}
                value={ingredient}
                onChangeText={(value) => updateIngredient(index, value)}
                placeholder={`Ингредиент ${index + 1}`}
                placeholderTextColor={colors.accent + '80'}
              />
              {ingredients.length > 1 && (
                <TouchableOpacity onPress={() => removeIngredient(index)}>
                  <Ionicons name="close-circle" size={24} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </Card>

        <Card style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Шаги приготовления</Text>
            <TouchableOpacity onPress={addStep} style={styles.addButton}>
              <Ionicons name="add-circle" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>
          {steps.map((step, index) => (
            <View key={index} style={styles.stepItem}>
              <View style={styles.stepNumberContainer}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
              </View>
              <TextInput
                style={styles.stepInput}
                value={step}
                onChangeText={(value) => updateStep(index, value)}
                placeholder={`Шаг ${index + 1}`}
                placeholderTextColor={colors.accent + '80'}
                multiline
              />
              {steps.length > 1 && (
                <TouchableOpacity onPress={() => removeStep(index)} style={styles.removeButton}>
                  <Ionicons name="close-circle" size={24} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </Card>

        <Button
          title="Сохранить рецепт"
          onPress={handleSave}
          variant="primary"
          style={styles.saveButton}
        />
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
    padding: 18,
    paddingBottom: 40,
  },
  row: {
    flexDirection: 'row',
  },
  halfWidth: {
    flex: 1,
  },
  section: {
    marginTop: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'mt-bold',
    color: colors.text,
    letterSpacing: 0.3,
  },
  addButton: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 10,
  },
  listInput: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.text,
    backgroundColor: colors.surface,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
    gap: 14,
  },
  stepNumberContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  stepNumber: {
    fontSize: 17,
    fontFamily: 'mt-bold',
    color: colors.white,
  },
  stepInput: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.text,
    backgroundColor: colors.surface,
    minHeight: 70,
    textAlignVertical: 'top',
  },
  removeButton: {
    marginTop: 6,
    padding: 4,
  },
  saveButton: {
    marginTop: 28,
  },
});

