import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import Header from '../components/common/Header';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

export default function CookingStepsScreen({ route, navigation }) {
  const { recipe } = route.params || {
    recipe: {
      id: '1',
      title: 'Паста Карбонара',
      steps: [
        'Сварить спагетти до состояния аль денте в подсоленной воде',
        'Обжарить бекон на сковороде до хрустящего состояния',
        'В миске смешать яйца с тертым пармезаном, солью и перцем',
        'Смешать готовые спагетти с беконом и яичной смесью, подавать горячим',
      ],
    }
  };

  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const steps = recipe.steps || [];

  const toggleStep = (index) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedSteps(newCompleted);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isAllCompleted = completedSteps.size === steps.length;

  return (
    <View style={styles.container}>
      <Header 
        title="Приготовление" 
        onBack={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Шаг {currentStep + 1} из {steps.length}
          </Text>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${((currentStep + 1) / steps.length) * 100}%` }
              ]} 
            />
          </View>
        </View>

        <Card style={styles.stepCard}>
          <View style={styles.stepHeader}>
            <Text style={styles.stepNumber}>{currentStep + 1}</Text>
            <TouchableOpacity
              onPress={() => toggleStep(currentStep)}
              style={styles.checkbox}
            >
              <Ionicons
                name={completedSteps.has(currentStep) ? "checkmark-circle" : "checkmark-circle-outline"}
                size={32}
                color={completedSteps.has(currentStep) ? colors.primary : colors.accent}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.stepText}>{steps[currentStep]}</Text>
        </Card>

        <View style={styles.navigationButtons}>
          <Button
            title="Назад"
            onPress={prevStep}
            variant="outline"
            disabled={currentStep === 0}
            style={[styles.navButton, { flex: 1 }]}
          />
          <View style={{ width: 12 }} />
          <Button
            title={currentStep === steps.length - 1 ? "Завершить" : "Далее"}
            onPress={nextStep}
            variant="primary"
            disabled={currentStep === steps.length - 1 && !isAllCompleted}
            style={[styles.navButton, { flex: 1 }]}
          />
        </View>

        {isAllCompleted && (
          <Card style={styles.completionCard}>
            <Ionicons name="checkmark-circle" size={64} color={colors.primary} />
            <Text style={styles.completionText}>Поздравляем!</Text>
            <Text style={styles.completionSubtext}>Вы завершили приготовление</Text>
          </Card>
        )}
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
    padding: 16,
    paddingBottom: 40,
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressText: {
    fontSize: 16,
    fontFamily: 'mt-bold',
    color: colors.primary,
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.accent + '30',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  stepCard: {
    minHeight: 200,
    marginBottom: 24,
  },
  stepHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepNumber: {
    fontSize: 48,
    fontFamily: 'mt-bold',
    color: colors.accent + '40',
  },
  checkbox: {
    padding: 4,
  },
  stepText: {
    fontSize: 18,
    fontFamily: 'mt-light',
    color: colors.tertiary,
    lineHeight: 28,
  },
  navigationButtons: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  navButton: {
    minWidth: 120,
  },
  completionCard: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  completionText: {
    fontSize: 24,
    fontFamily: 'mt-bold',
    color: colors.primary,
    marginTop: 16,
  },
  completionSubtext: {
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.tertiary,
    marginTop: 8,
  },
});

