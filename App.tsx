import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import Onboarding from './src/screens/Onboarding';

export default function App() {
  const [onboarded, setOnboarded] = useState(false);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        {onboarded ? (
          <RootNavigator />
        ) : (
          <Onboarding onDone={() => setOnboarded(true)} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
