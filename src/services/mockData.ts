import { Food, Sale, Expense } from '../types';

export const MOCK_FOODS: Food[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 12.99,
    stock: 25,
    image: 'https://via.placeholder.com/150',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Chicken Burger',
    category: 'Burgers',
    price: 8.99,
    stock: 30,
    image: 'https://via.placeholder.com/150',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Caesar Salad',
    category: 'Salads',
    price: 6.99,
    stock: 20,
    image: 'https://via.placeholder.com/150',
    createdAt: new Date().toISOString()
  }
];

export const MOCK_SALES: Sale[] = [
  { id: '1', date: '2025-01-15', amount: 450, items: 15 },
  { id: '2', date: '2025-01-16', amount: 520, items: 18 },
  { id: '3', date: '2025-01-17', amount: 380, items: 12 },
  { id: '4', date: '2025-01-18', amount: 610, items: 22 },
  { id: '5', date: '2025-01-19', amount: 490, items: 16 }
];

export const MOCK_EXPENSES: Expense[] = [
  { id: '1', date: '2025-01-15', category: 'Rent', amount: 1500 },
  { id: '2', date: '2025-01-16', category: 'Supplies', amount: 250 },
  { id: '3', date: '2025-01-17', category: 'Utilities', amount: 180 },
  { id: '4', date: '2025-01-18', category: 'Wages', amount: 800 }
];