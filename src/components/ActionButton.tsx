import { Pressable, Text } from 'react-native';

import levelStyles from '@/styles/levelStyles';
import type { ActionButtonProps } from '@/types';

export default function ActionButton({ title, onPress, variant = 'primary' }: ActionButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        isPrimary ? levelStyles.button : levelStyles.secondaryButton,
        pressed && levelStyles.buttonPressed,
      ]}>
      <Text style={isPrimary ? levelStyles.buttonText : levelStyles.secondaryButtonText}>
        {title}
      </Text>
    </Pressable>
  );
}
