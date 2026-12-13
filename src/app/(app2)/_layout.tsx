import { Stack } from 'expo-router';

import { Colors } from '@/constants/Colors';

// Uygulama 2: Bolum Listesi -> Bolum Detayi Stack'i.
// Detay ekraninin basligi bolume gore degistigi icin ekranin kendisi verir.
export default function App2Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.white },
        headerTintColor: Colors.blue,
        headerTitleStyle: { color: Colors.navy },
      }}>
      <Stack.Screen name="levels" options={{ title: 'Bölümler' }} />
      <Stack.Screen name="level/[id]" options={{ title: 'Bölüm' }} />
    </Stack>
  );
}
