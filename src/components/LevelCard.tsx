import { Pressable, Text } from 'react-native';

import levelStyles from '@/styles/levelStyles';
import type { LevelCardProps } from '@/types';
import { difficultyStars } from '@/utils/levels';

export default function LevelCard({ level, onPress }: LevelCardProps) {
  return (
    <Pressable
      disabled={level.locked}
      onPress={() => onPress(level.id)}
      style={({ pressed }) => [
        levelStyles.card,
        level.locked && levelStyles.lockedCard,
        pressed && levelStyles.cardPressed,
      ]}>
      <Text style={levelStyles.cardTitle}>
        {level.locked ? '🔒 ' : ''}
        {level.name}
      </Text>
      <Text style={levelStyles.cardSubtitle}>
        {level.region} · {difficultyStars(level.difficulty)}
      </Text>
    </Pressable>
  );
}
