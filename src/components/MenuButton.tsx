import { Pressable, Text } from 'react-native';

import menuStyles from '@/styles/menuStyles';
import type { MenuButtonProps } from '@/types';

export default function MenuButton({ title, onPress }: MenuButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [menuStyles.button, pressed && menuStyles.buttonPressed]}>
      <Text style={menuStyles.buttonText}>{title}</Text>
    </Pressable>
  );
}
