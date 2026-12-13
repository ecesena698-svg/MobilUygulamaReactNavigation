import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

import homeStyles from '@/styles/homeStyles';
import type { AppCardProps } from '@/types';

export default function AppCard({ entry }: AppCardProps) {
  const { href } = entry;
  const disabled = href === undefined;

  return (
    <Pressable
      disabled={disabled}
      onPress={() => href && router.push(href)}
      style={({ pressed }) => [
        homeStyles.card,
        disabled && homeStyles.cardDisabled,
        pressed && homeStyles.cardPressed,
      ]}>
      <Text style={[homeStyles.cardTitle, disabled && homeStyles.cardTitleDisabled]}>
        {entry.title}
      </Text>
      <Text style={homeStyles.cardDescription}>{entry.description}</Text>
      {disabled && <Text style={homeStyles.badge}>Yakında</Text>}
    </Pressable>
  );
}
