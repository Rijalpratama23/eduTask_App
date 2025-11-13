// src/App.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigations from './navigations/AppNavigations';
import { StatusBar, StyleSheet, View } from 'react-native';

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f9f9" />
      <AppNavigations />
    </NavigationContainer>
  );
};


export default App;