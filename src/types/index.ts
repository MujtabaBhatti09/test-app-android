export interface Food {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image?: string;
  createdAt: string;
}

export interface Sale {
  id: string;
  date: string;
  amount: number;
  items: number;
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  amount: number;
  description?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  salary: number;
}

export interface AppConfig {
  appName: string;
  version: string;
  primaryColor: string;
  secondaryColor: string;
  logo?: string;
  appIcon?: string;
  taxRates: TaxRate[];
}

export interface TaxRate {
  id: string;
  name: string;
  rate: number;
}

export interface AppState {
  foods: Food[];
  sales: Sale[];
  expenses: Expense[];
  employees: Employee[];
  appConfig: AppConfig | null;
  loading: boolean;
}

export type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_FOODS'; payload: Food[] }
  | { type: 'ADD_FOOD'; payload: Food }
  | { type: 'UPDATE_FOOD'; payload: Food }
  | { type: 'DELETE_FOOD'; payload: string }
  | { type: 'SET_SALES'; payload: Sale[] }
  | { type: 'ADD_SALE'; payload: Sale }
  | { type: 'SET_EXPENSES'; payload: Expense[] }
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'SET_APP_CONFIG'; payload: AppConfig | null };

export interface ValidationRule {
  (value: any): string | null;
}

export interface FormErrors {
  [key: string]: string | null;
}

export interface FormTouched {
  [key: string]: boolean;
}