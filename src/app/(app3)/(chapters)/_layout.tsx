import { Stack } from 'expo-router';

import { Colors } from '@/constants/Colors';

// "Bölümler" sekmesinin kendi Stack'i: liste -> detay.
// Detay acikken baska sekmeye gecip donunce bu Stack kaldigi yeri korur.
export default function ChaptersStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.white },
        headerTintColor: Colors.blue,
        headerTitleStyle: { color: Colors.navy },
      }}>
      <Stack.Screen name="chapters" options={{ title: 'Bölümler' }} />
      <Stack.Screen name="chapter/[id]" options={{ title: 'Bölüm' }} />
    </Stack>
  );
}
