import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  FOODS: '@foods',
  SALES: '@sales',
  EXPENSES: '@expenses',
  EMPLOYEES: '@employees',
  SYNC_QUEUE: '@sync_queue',
  SETTINGS: '@settings',
  APP_CONFIG: '@app_config'
} as const;

export const StorageService = {
  async save<T>(key: string, value: T): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Storage save error:', error);
      return false;
    }
  },

  async get<T>(key: string, defaultValue: T | null = null): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : defaultValue;
    } catch (error) {
      console.error('Storage get error:', error);
      return defaultValue;
    }
  },

  async remove(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage remove error:', error);
      return false;
    }
  },

  async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  },

  KEYS
};