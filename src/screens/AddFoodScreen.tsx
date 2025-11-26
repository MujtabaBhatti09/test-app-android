import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet,
  Alert 
} from 'react-native';
import { theme } from '../theme/theme';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { AppButton } from '../components/AppButton';
import { AppInput } from '../components/AppInput';
import { useForm } from '../hooks/useForm';
import { validators } from '../utils/validation';
import { StackNavigationProp } from '@react-navigation/stack';

type AddFoodScreenProps = {
  navigation: StackNavigationProp<any>;
};

export const AddFoodScreen: React.FC<AddFoodScreenProps> = ({ navigation }) => {
  const { addFood } = useApp();
  const [loading, setLoading] = useState(false);

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    reset
  } = useForm(
    {
      name: '',
      category: '',
      price: '',
      stock: '',
      image: ''
    },
    {
      name: [validators.required, validators.maxLength(50)],
      category: [validators.required],
      price: [validators.required, validators.number, validators.minValue(0)],
      stock: [validators.required, validators.number, validators.minValue(0)]
    }
  );

  const handleSubmit = async () => {
    if (!validateAll()) {
      Alert.alert('Validation Error', 'Please fix the errors before submitting');
      return;
    }

    setLoading(true);
    
    try {
      await addFood({
        name: values.name,
        category: values.category,
        price: parseFloat(values.price),
        stock: parseInt(values.stock),
        image: values.image || 'https://via.placeholder.com/150'
      });

      Alert.alert('Success', 'Food item added successfully', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
      reset();
    } catch (error) {
      Alert.alert('Error', 'Failed to add food item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Add New Food" onBack={() => navigation.goBack()} />
      
      <ScrollView style={styles.content}>
        <AppInput
          label="Food Name *"
          value={values.name}
          onChangeText={(text) => handleChange('name', text)}
          onBlur={() => handleBlur('name')}
          error={errors.name}
          touched={touched.name}
          placeholder="e.g., Margherita Pizza"
        />

        <AppInput
          label="Category *"
          value={values.category}
          onChangeText={(text) => handleChange('category', text)}
          onBlur={() => handleBlur('category')}
          error={errors.category}
          touched={touched.category}
          placeholder="e.g., Pizza"
        />

        <AppInput
          label="Price *"
          value={values.price}
          onChangeText={(text) => handleChange('price', text)}
          onBlur={() => handleBlur('price')}
          error={errors.price}
          touched={touched.price}
          placeholder="0.00"
          keyboardType="decimal-pad"
        />

        <AppInput
          label="Stock Quantity *"
          value={values.stock}
          onChangeText={(text) => handleChange('stock', text)}
          onBlur={() => handleBlur('stock')}
          error={errors.stock}
          touched={touched.stock}
          placeholder="0"
          keyboardType="number-pad"
        />

        <AppInput
          label="Image URL (Optional)"
          value={values.image}
          onChangeText={(text) => handleChange('image', text)}
          placeholder="https://example.com/image.jpg"
        />

        <AppButton
          title="Add Food Item"
          onPress={handleSubmit}
          loading={loading}
          style={styles.submitButton}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    padding: 16
  },
  submitButton: {
    marginTop: 20,
    marginBottom: 40
  }
});