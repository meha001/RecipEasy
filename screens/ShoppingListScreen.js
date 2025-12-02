import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import Header from '../components/common/Header';
import Card from '../components/common/Card';
import Input from '../components/common/Input';

export default function ShoppingListScreen({ navigation }) {
  const [newItem, setNewItem] = useState('');
  const [items, setItems] = useState([
    { id: '1', text: 'Мука', checked: false },
    { id: '2', text: 'Яйца', checked: true },
    { id: '3', text: 'Молоко', checked: false },
  ]);

  const addItem = () => {
    if (newItem.trim()) {
      setItems([
        ...items,
        { id: Date.now().toString(), text: newItem.trim(), checked: false },
      ]);
      setNewItem('');
    }
  };

  const toggleItem = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const checkedCount = items.filter((item) => item.checked).length;
  const totalCount = items.length;

  return (
    <View style={styles.container}>
      <Header title="Список покупок" />
      
      <View style={styles.addContainer}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Добавить продукт..."
            placeholderTextColor={colors.accent + '80'}
            value={newItem}
            onChangeText={setNewItem}
            onSubmitEditing={addItem}
          />
          <TouchableOpacity onPress={addItem} style={styles.addButton}>
            <Ionicons name="add-circle" size={32} color={colors.primary} />
          </TouchableOpacity>
        </View>
        {totalCount > 0 && (
          <Text style={styles.progressText}>
            {checkedCount} из {totalCount} куплено
          </Text>
        )}
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.itemCard}>
            <TouchableOpacity
              style={styles.itemContent}
              onPress={() => toggleItem(item.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={item.checked ? "checkmark-circle" : "ellipse-outline"}
                size={28}
                color={item.checked ? colors.primary : colors.accent}
              />
              <Text
                style={[
                  styles.itemText,
                  item.checked && styles.itemTextChecked,
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => removeItem(item.id)}
              style={styles.removeButton}
            >
              <Ionicons name="trash-outline" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </Card>
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={64} color={colors.accent} />
            <Text style={styles.emptyText}>Список покупок пуст</Text>
            <Text style={styles.emptySubtext}>Добавьте продукты для покупки</Text>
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
  addContainer: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.text,
    backgroundColor: colors.surface,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  addButton: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  progressText: {
    fontSize: 15,
    fontFamily: 'mt-light',
    color: colors.textSecondary,
    marginTop: 14,
    textAlign: 'center',
  },
  list: {
    padding: 18,
    paddingBottom: 24,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  itemText: {
    fontSize: 18,
    fontFamily: 'mt-light',
    color: colors.text,
    flex: 1,
    lineHeight: 26,
  },
  itemTextChecked: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
    opacity: 0.7,
  },
  removeButton: {
    padding: 10,
    borderRadius: 12,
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

