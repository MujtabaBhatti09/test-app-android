import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

// Screens
import { FoodListScreen } from '../screens/FoodListScreen';
import { FoodDetailScreen } from '../screens/FoodDetailScreen';
import { AddFoodScreen } from '../screens/AddFoodScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ExpenseScreen } from '../screens/ExpenseScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { DeveloperPanelScreen } from '../screens/DeveloperPanelScreen';
import { theme } from '../theme/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Food Stack Navigator
const FoodStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FoodList" component={FoodListScreen} />
      <Stack.Screen name="FoodDetail" component={FoodDetailScreen} />
      <Stack.Screen name="AddFood" component={AddFoodScreen} />
    </Stack.Navigator>
  );
};

// Settings Stack Navigator
const SettingsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingsMain" component={SettingsScreen} />
      <Stack.Screen name="DeveloperPanel" component={DeveloperPanelScreen} />
    </Stack.Navigator>
  );
};

// Main Tab Navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1
        },
        headerStyle: {
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
          borderBottomWidth: 1
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: '600'
        }
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: () => '📊'
        }}
      />
      <Tab.Screen
        name="Foods"
        component={FoodStack}
        options={{
          tabBarLabel: 'Foods',
          tabBarIcon: () => '🍕',
          headerShown: false
        }}
      />
      <Tab.Screen
        name="Expenses"
        component={ExpenseScreen}
        options={{
          tabBarLabel: 'Expenses',
          tabBarIcon: () => '💰'
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsStack}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: () => '⚙️',
          headerShown: false
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {

  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};