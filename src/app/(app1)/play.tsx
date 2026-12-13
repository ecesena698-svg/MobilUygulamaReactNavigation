import { router } from 'expo-router';
import { Text, View } from 'react-native';

import MenuButton from '@/components/MenuButton';
import menuStyles from '@/styles/menuStyles';

export default function PlayScreen() {
  return (
    <View style={menuStyles.screen}>
      <Text style={menuStyles.text}>Oyun burada başlayacak...</Text>
      <Text style={menuStyles.text}>Bu ekran Stack ile açıldı; alt sekmeler görünmez.</Text>
      <MenuButton title="Ana Menüye Dön" onPress={() => router.back()} />
    </View>
  );
}
