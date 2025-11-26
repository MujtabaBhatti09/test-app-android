import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { StorageService } from '../storage/asyncStorage';
import { MOCK_FOODS, MOCK_SALES, MOCK_EXPENSES } from '../services/mockData';
import { syncService } from '../services/syncService';
import { generateId } from '../utils/helpers';
import { AppState, AppAction, Food, Expense, AppConfig, Sale } from '../types';

interface AppContextType extends AppState {
  addFood: (foodData: Omit<Food, 'id' | 'createdAt'>) => Promise<void>;
  updateFood: (foodData: Food) => Promise<void>;
  deleteFood: (foodId: string) => Promise<void>;
  addExpense: (expenseData: Omit<Expense, 'id'>) => Promise<void>;
  deleteExpense: (expenseId: string) => Promise<void>;
  updateAppConfig: (config: AppConfig | null) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialState: AppState = {
  foods: [],
  sales: [],
  expenses: [],
  employees: [],
  appConfig: null,
  loading: true
};

const reducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    case 'SET_FOODS':
      return { ...state, foods: action.payload };

    case 'ADD_FOOD':
      return { ...state, foods: [...state.foods, action.payload] };

    case 'UPDATE_FOOD':
      return {
        ...state,
        foods: state.foods.map(food =>
          food.id === action.payload.id ? action.payload : food
        )
      };

    case 'DELETE_FOOD':
      return {
        ...state,
        foods: state.foods.filter(food => food.id !== action.payload)
      };

    case 'SET_SALES':
      return { ...state, sales: action.payload };

    case 'ADD_SALE':
      return { ...state, sales: [...state.sales, action.payload] };

    case 'SET_EXPENSES':
      return { ...state, expenses: action.payload };

    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };

    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload)
      };

    case 'SET_APP_CONFIG':
      return { ...state, appConfig: action.payload };

    default:
      return state;
  }
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async (): Promise<void> => {
    try {
      let foods = await StorageService.get<Food[]>(StorageService.KEYS.FOODS);
      let sales = await StorageService.get<Sale[]>(StorageService.KEYS.SALES);
      let expenses = await StorageService.get<Expense[]>(StorageService.KEYS.EXPENSES);
      const appConfig = await StorageService.get<AppConfig>(StorageService.KEYS.APP_CONFIG);

      if (!foods || foods.length === 0) {
        foods = MOCK_FOODS;
        await StorageService.save(StorageService.KEYS.FOODS, foods);
      }
      if (!sales || sales.length === 0) {
        sales = MOCK_SALES;
        await StorageService.save(StorageService.KEYS.SALES, sales);
      }
      if (!expenses || expenses.length === 0) {
        expenses = MOCK_EXPENSES;
        await StorageService.save(StorageService.KEYS.EXPENSES, expenses);
      }

      dispatch({ type: 'SET_FOODS', payload: foods });
      dispatch({ type: 'SET_SALES', payload: sales });
      dispatch({ type: 'SET_EXPENSES', payload: expenses });
      dispatch({ type: 'SET_APP_CONFIG', payload: appConfig });
      dispatch({ type: 'SET_LOADING', payload: false });
    } catch (error) {
      console.error('App initialization error:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const addFood = async (foodData: Omit<Food, 'id' | 'createdAt'>): Promise<void> => {
    const newFood: Food = {
      ...foodData,
      id: generateId(),
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_FOOD', payload: newFood });

    const updatedFoods = [...state.foods, newFood];
    await StorageService.save(StorageService.KEYS.FOODS, updatedFoods);
    syncService.addToQueue({ type: 'ADD_FOOD', data: newFood });
  };

  const updateFood = async (foodData: Food): Promise<void> => {
    dispatch({ type: 'UPDATE_FOOD', payload: foodData });

    const updatedFoods = state.foods.map(f => f.id === foodData.id ? foodData : f);
    await StorageService.save(StorageService.KEYS.FOODS, updatedFoods);
    syncService.addToQueue({ type: 'UPDATE_FOOD', data: foodData });
  };

  const deleteFood = async (foodId: string): Promise<void> => {
    dispatch({ type: 'DELETE_FOOD', payload: foodId });

    const updatedFoods = state.foods.filter(f => f.id !== foodId);
    await StorageService.save(StorageService.KEYS.FOODS, updatedFoods);
    syncService.addToQueue({ type: 'DELETE_FOOD', data: { id: foodId } });
  };

  const addExpense = async (expenseData: Omit<Expense, 'id'>): Promise<void> => {
    const newExpense: Expense = { ...expenseData, id: generateId() };
    dispatch({ type: 'ADD_EXPENSE', payload: newExpense });

    const updatedExpenses = [...state.expenses, newExpense];
    await StorageService.save(StorageService.KEYS.EXPENSES, updatedExpenses);
    syncService.addToQueue({ type: 'ADD_EXPENSE', data: newExpense });
  };

  const deleteExpense = async (expenseId: string): Promise<void> => {
    dispatch({ type: 'DELETE_EXPENSE', payload: expenseId });

    const updatedExpenses = state.expenses.filter(e => e.id !== expenseId);
    await StorageService.save(StorageService.KEYS.EXPENSES, updatedExpenses);
    syncService.addToQueue({ type: 'DELETE_EXPENSE', data: { id: expenseId } });
  };

  const updateAppConfig = async (config: AppConfig | null): Promise<void> => {
    dispatch({ type: 'SET_APP_CONFIG', payload: config });
    await StorageService.save(StorageService.KEYS.APP_CONFIG, config);
  };

  return (
    <AppContext.Provider value={{
      ...state,
      addFood,
      updateFood,
      deleteFood,
      addExpense,
      deleteExpense,
      updateAppConfig
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};