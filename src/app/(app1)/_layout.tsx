import { Stack } from 'expo-router';

import { Colors } from '@/constants/Colors';

// Uygulama 1'in dis katmani: Stack.
// (tabs) grubu sekmeleri tasir; play ise sekmelerin ustune tam ekran acilir.
export default function App1Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.navy },
        headerTintColor: Colors.gold,
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="play" options={{ title: 'Oyna' }} />
    </Stack>
  );
}
