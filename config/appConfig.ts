import { AppConfig } from "../src/types";

export const APP_CONFIG: AppConfig = {
  appName: 'FoodPOS',
  version: '1.0.0',
  primaryColor: '#818cf8',
  secondaryColor: '#a78bfa',
  logo: undefined,
  appIcon: undefined,
  taxRates: [
    { id: '1', name: 'GST', rate: 18 },
    { id: '2', name: 'Service Tax', rate: 5 }
  ]
};