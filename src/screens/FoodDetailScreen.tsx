import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  Alert,
  StyleSheet
} from 'react-native';
import { theme } from '../theme/theme';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { AppButton } from '../components/AppButton';
import { AppInput } from '../components/AppInput';
import { formatCurrency, formatDate } from '../utils/helpers';
import { useForm } from '../hooks/useForm';
import { validators } from '../utils/validation';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type FoodDetailScreenProps = {
  route: RouteProp<{ FoodDetail: { foodId: string } }, 'FoodDetail'>;
  navigation: StackNavigationProp<any>;
};

export const FoodDetailScreen: React.FC<any | FoodDetailScreenProps> = ({ route, navigation }) => {
  const { foodId } = route.params;
  const { foods, updateFood, deleteFood } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const food = foods.find(f => f.id === foodId);

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll
  } = useForm(
    {
      name: food?.name || '',
      category: food?.category || '',
      price: food?.price?.toString() || '',
      stock: food?.stock?.toString() || ''
    },
    {
      name: [validators.required],
      category: [validators.required],
      price: [validators.required, validators.number, validators.minValue(0)],
      stock: [validators.required, validators.number, validators.minValue(0)]
    }
  );

  if (!food) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header title="Food Not Found" onBack={() => navigation.goBack()} />
        <View style={styles.center}>
          <Text style={{ color: theme.colors.text }}>Food item not found</Text>
        </View>
      </View>
    );
  }

  const handleUpdate = async () => {
    if (!validateAll()) return;

    setLoading(true);
    await updateFood({
      ...food,
      name: values.name,
      category: values.category,
      price: parseFloat(values.price),
      stock: parseInt(values.stock)
    });
    setLoading(false);
    setIsEditing(false);
    Alert.alert('Success', 'Food item updated successfully');
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Food',
      `Are you sure you want to delete ${food.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteFood(food.id);
            navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header
        title={isEditing ? 'Edit Food' : 'Food Details'}
        onBack={() => navigation.goBack()}
      />

      <ScrollView style={styles.content}>
        {isEditing ? (
          <View style={styles.form}>
            <AppInput
              label="Food Name"
              value={values.name}
              onChangeText={(text) => handleChange('name', text)}
              onBlur={() => handleBlur('name')}
              error={errors.name}
              touched={touched.name}
              placeholder="Enter food name"
            />
            <AppInput
              label="Category"
              value={values.category}
              onChangeText={(text) => handleChange('category', text)}
              onBlur={() => handleBlur('category')}
              error={errors.category}
              touched={touched.category}
              placeholder="Enter category"
            />
            <AppInput
              label="Price"
              value={values.price}
              onChangeText={(text) => handleChange('price', text)}
              onBlur={() => handleBlur('price')}
              error={errors.price}
              touched={touched.price}
              placeholder="Enter price"
              keyboardType="decimal-pad"
            />
            <AppInput
              label="Stock Quantity"
              value={values.stock}
              onChangeText={(text) => handleChange('stock', text)}
              onBlur={() => handleBlur('stock')}
              error={errors.stock}
              touched={touched.stock}
              placeholder="Enter stock quantity"
              keyboardType="number-pad"
            />
          </View>
        ) : (
          <View style={styles.details}>
            <DetailRow label="Name" value={food.name} />
            <DetailRow label="Category" value={food.category} />
            <DetailRow label="Price" value={formatCurrency(food.price)} />
            <DetailRow label="Stock" value={food.stock.toString()} />
            <DetailRow label="Created" value={formatDate(food.createdAt)} />
          </View>
        )}

        <View style={styles.actions}>
          {isEditing ? (
            <>
              <AppButton
                title="Save Changes"
                onPress={handleUpdate}
                loading={loading}
                style={styles.actionButton}
              />
              <AppButton
                title="Cancel"
                onPress={() => setIsEditing(false)}
                variant="secondary"
                style={styles.actionButton}
              />
            </>
          ) : (
            <>
              <AppButton
                title="Edit"
                onPress={() => setIsEditing(true)}
                style={styles.actionButton}
              />
              <AppButton
                title="Delete"
                onPress={handleDelete}
                variant="danger"
                style={styles.actionButton}
              />
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.detailRow}>
    <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>
      {label}
    </Text>
    <Text style={[styles.detailValue, { color: theme.colors.text }]}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    flex: 1,
    padding: 16
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  form: {
    marginBottom: 20
  },
  details: {
    marginBottom: 20
  },
  detailRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border
  },
  detailLabel: {
    fontSize: 14,
    marginBottom: 4
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '600'
  },
  actions: {
    gap: 12,
    marginTop: 20
  },
  actionButton: {
    marginBottom: 8
  }
});