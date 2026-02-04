import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { initMovieData } from './src/database/storage';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  useEffect(() => {
    initMovieData();
  }, []);

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
