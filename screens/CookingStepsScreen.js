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
                color={completedSteps.has(currentStep) ? colors.success : colors.textSecondary}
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
    padding: 18,
    paddingBottom: 40,
  },
  progressContainer: {
    marginBottom: 28,
  },
  progressText: {
    fontSize: 17,
    fontFamily: 'mt-bold',
    color: colors.text,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  progressBar: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  stepCard: {
    minHeight: 220,
    marginBottom: 28,
  },
  stepHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepNumber: {
    fontSize: 56,
    fontFamily: 'mt-bold',
    color: colors.accent + '30',
  },
  checkbox: {
    padding: 6,
    borderRadius: 20,
  },
  stepText: {
    fontSize: 19,
    fontFamily: 'mt-light',
    color: colors.text,
    lineHeight: 30,
  },
  navigationButtons: {
    flexDirection: 'row',
    marginBottom: 28,
  },
  navButton: {
    minWidth: 130,
  },
  completionCard: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  completionText: {
    fontSize: 26,
    fontFamily: 'mt-bold',
    color: colors.text,
    marginTop: 20,
  },
  completionSubtext: {
    fontSize: 17,
    fontFamily: 'mt-light',
    color: colors.textSecondary,
    marginTop: 10,
  },
});

