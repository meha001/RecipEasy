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
              <Ionicons name="trash-outline" size={20} color={colors.tertiary} />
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.accent + '20',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: colors.accent + '40',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'mt-light',
    color: colors.primary,
    backgroundColor: colors.white,
  },
  addButton: {
    padding: 4,
  },
  progressText: {
    fontSize: 14,
    fontFamily: 'mt-light',
    color: colors.tertiary,
    marginTop: 12,
    textAlign: 'center',
  },
  list: {
    padding: 16,
    paddingBottom: 20,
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
    gap: 12,
  },
  itemText: {
    fontSize: 18,
    fontFamily: 'mt-light',
    color: colors.primary,
    flex: 1,
  },
  itemTextChecked: {
    textDecorationLine: 'line-through',
    color: colors.tertiary,
    opacity: 0.6,
  },
  removeButton: {
    padding: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: 'mt-bold',
    color: colors.primary,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'mt-light',
    color: colors.tertiary,
    marginTop: 8,
  },
});

