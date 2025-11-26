import React from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
import { AppProvider } from './src/context/AppContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        {/* <ThemeProvider> */}
          <AppProvider>
            <StatusBar barStyle="light-content" />
            <AppContent />
          </AppProvider>
        {/* </ThemeProvider> */}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const AppContent = () => {
  return <AppNavigator />;
};