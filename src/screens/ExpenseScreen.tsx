import React, { useState } from 'react';
import { 
  View, 
  FlatList, 
  Text, 
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal
} from 'react-native';
import { theme } from '../theme/theme';
import { useApp } from '../context/AppContext';
import { AppButton } from '../components/AppButton';
import { AppInput } from '../components/AppInput';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency, formatDate } from '../utils/helpers';
import { useForm } from '../hooks/useForm';
import { validators } from '../utils/validation';

export const ExpenseScreen: React.FC = () => {
  const { expenses, addExpense, deleteExpense } = useApp();
  const [modalVisible, setModalVisible] = useState(false);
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
      category: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      description: ''
    },
    {
      category: [validators.required],
      amount: [validators.required, validators.number, validators.minValue(0)]
    }
  );

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const handleAddExpense = async () => {
    if (!validateAll()) return;

    setLoading(true);
    await addExpense({
      category: values.category,
      amount: parseFloat(values.amount),
      date: values.date,
      description: values.description
    });
    setLoading(false);
    reset();
    setModalVisible(false);
    Alert.alert('Success', 'Expense added successfully');
  };

  const handleDelete = (id: string, category: string) => {
    Alert.alert(
      'Delete Expense',
      `Delete ${category} expense?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteExpense(id)
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Summary Card */}
      <View style={[styles.summaryCard, { 
        backgroundColor: theme.colors.card,
        borderColor: theme.colors.border 
      }]}>
        <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
          Total Expenses
        </Text>
        <Text style={[styles.summaryValue, { color: theme.colors.error }]}>
          {formatCurrency(totalExpenses)}
        </Text>
        <Text style={[styles.summaryCount, { color: theme.colors.textSecondary }]}>
          {expenses.length} transactions
        </Text>
      </View>

      {/* Expenses List */}
      <FlatList
        data={expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.expenseItem, { 
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border 
          }]}>
            <View style={styles.expenseInfo}>
              <Text style={[styles.expenseCategory, { color: theme.colors.text }]}>
                {item.category}
              </Text>
              <Text style={[styles.expenseDate, { color: theme.colors.textSecondary }]}>
                {formatDate(item.date)}
              </Text>
            </View>
            <View style={styles.expenseRight}>
              <Text style={[styles.expenseAmount, { color: theme.colors.error }]}>
                {formatCurrency(item.amount)}
              </Text>
              <TouchableOpacity onPress={() => handleDelete(item.id, item.category)}>
                <Text style={[styles.deleteText, { color: theme.colors.error }]}>×</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="No expenses recorded yet" />}
      />

      {/* Add Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Add Expense Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              Add Expense
            </Text>

            <AppInput
              label="Category"
              value={values.category}
              onChangeText={(text) => handleChange('category', text)}
              onBlur={() => handleBlur('category')}
              error={errors.category}
              touched={touched.category}
              placeholder="e.g., Rent, Utilities"
            />

            <AppInput
              label="Amount"
              value={values.amount}
              onChangeText={(text) => handleChange('amount', text)}
              onBlur={() => handleBlur('amount')}
              error={errors.amount}
              touched={touched.amount}
              placeholder="0.00"
              keyboardType="decimal-pad"
            />

            <AppInput
              label="Date"
              value={values.date}
              onChangeText={(text) => handleChange('date', text)}
              placeholder="YYYY-MM-DD"
            />

            <AppInput
              label="Description (Optional)"
              value={values.description}
              onChangeText={(text) => handleChange('description', text)}
              placeholder="Add notes..."
              multiline
            />

            <View style={styles.modalActions}>
              <AppButton
                title="Add Expense"
                onPress={handleAddExpense}
                loading={loading}
                style={styles.modalButton}
              />
              <AppButton
                title="Cancel"
                onPress={() => {
                  setModalVisible(false);
                  reset();
                }}
                variant="secondary"
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  summaryCard: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center'
  },
  summaryLabel: {
    fontSize: 16,
    marginBottom: 8
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4
  },
  summaryCount: {
    fontSize: 14
  },
  list: {
    padding: 16
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8
  },
  expenseInfo: {
    flex: 1
  },
  expenseCategory: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4
  },
  expenseDate: {
    fontSize: 14
  },
  expenseRight: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 12
  },
  expenseAmount: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  deleteText: {
    fontSize: 28,
    fontWeight: 'bold'
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
  },
  fabText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end'
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%'
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  modalActions: {
    gap: 12,
    marginTop: 20
  },
  modalButton: {
    marginBottom: 0
  }
});