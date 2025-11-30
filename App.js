import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './src/navigation/Navigation';
import { DataProvider } from './src/context/DataContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <DataProvider>
        <Navigation />
      </DataProvider>
    </SafeAreaProvider>
  );
}