import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Kok Stack: Ana Giris ekrani ve her uygulamanin kendi grubu.
// Her grup kendi _layout.tsx'inde kendi gezinmesini kurar; burada yalnizca baslik gizlenir.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(app1)" />
        <Stack.Screen name="(app2)" />
        <Stack.Screen name="(app3)" />
      </Stack>
    </>
  );
}
