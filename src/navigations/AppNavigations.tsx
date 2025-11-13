// src/navigations/AppNavigator.tsx

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from '../navigations/BottomTabs';
import AddTaskScreen from '../screens/AddTaskScreen';
import IntroScreen from '../screens/IntroScreen';
import LoginScreen from '../screens/LoginScreen';
import AboutScreen from '../screens/AboutScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();

const AppNavigations = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Intro" // pertama kali aplikasi dibuka

    >
      {/* Intro pertama kali muncul */}
      <Stack.Screen name="Intro" component={IntroScreen} />

      {/* Setelah tekan "Get Started" di Intro → ke Login */}
      <Stack.Screen name="Login" component={LoginScreen} />

      {/* Setelah Login → masuk ke Home (MainTabs) */}
      <Stack.Screen name="MainTabs" component={BottomTabs} />

      {/* Halaman tambahan di luar tabs */}
      <Stack.Screen name="AddTaskScreen" component={AddTaskScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="DetailScreen" component={DetailScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigations;
