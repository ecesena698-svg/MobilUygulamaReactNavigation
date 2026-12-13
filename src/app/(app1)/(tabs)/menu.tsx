import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import MenuButton from '@/components/MenuButton';
import { GAME_TITLE } from '@/constants/app';
import menuStyles from '@/styles/menuStyles';

export default function MainMenuScreen() {
  return (
    <View style={menuStyles.mainMenu}>
      <Text style={menuStyles.gameTitle}>{GAME_TITLE}</Text>
      <MenuButton title="Oyna" onPress={() => router.push('/play')} />
      <MenuButton title="Ayarlar" onPress={() => router.navigate('/settings')} />
      <MenuButton title="Hakkında" onPress={() => router.navigate('/about')} />

      <Pressable
        onPress={() => router.dismissTo('/')}
        style={({ pressed }) => [menuStyles.secondaryButton, pressed && menuStyles.buttonPressed]}>
        <Text style={menuStyles.secondaryButtonText}>Ana Girişe Dön</Text>
      </Pressable>
    </View>
  );
}
