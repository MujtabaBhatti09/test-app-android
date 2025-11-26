import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';
import { formatCurrency } from '../utils/helpers';
import { Food } from '../types';

interface FoodCardProps {
  food: Food;
  onPress: () => void;
  onEdit?: () => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, onPress, onEdit }) => {
  const isLowStock = food.stock < 10;
  
  return (
    <TouchableOpacity
      style={[styles.card, { 
        backgroundColor: theme.colors.card,
        borderColor: theme.colors.border 
      }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.info}>
          <Text style={[styles.name, { color: theme.colors.text }]}>
            {food.name}
          </Text>
          <Text style={[styles.category, { color: theme.colors.textSecondary }]}>
            {food.category}
          </Text>
          <View style={styles.row}>
            <Text style={[styles.price, { color: theme.colors.primary }]}>
              {formatCurrency(food.price)}
            </Text>
            <Text style={[
              styles.stock, 
              { color: isLowStock ? theme.colors.error : theme.colors.success }
            ]}>
              Stock: {food.stock}
            </Text>
          </View>
        </View>
        {onEdit && (
          <TouchableOpacity onPress={onEdit} style={styles.editButton}>
            <Text style={[styles.editText, { color: theme.colors.primary }]}>✎</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  info: {
    flex: 1
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4
  },
  category: {
    fontSize: 14,
    marginBottom: 8
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  stock: {
    fontSize: 14,
    fontWeight: '500'
  },
  editButton: {
    padding: 8
  },
  editText: {
    fontSize: 20
  }
});