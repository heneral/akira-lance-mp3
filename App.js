import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { MusicProvider } from './src/context/MusicContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <MusicProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </MusicProvider>
  );
}
