import { Text, View } from 'react-native';

import levelStyles from '@/styles/levelStyles';
import type { AchievementCardProps } from '@/types';

export default function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <View style={[levelStyles.card, !achievement.earned && levelStyles.lockedCard]}>
      <Text style={levelStyles.cardTitle}>
        {achievement.earned ? '🏆 ' : '🔒 '}
        {achievement.name}
      </Text>
      <Text style={levelStyles.cardSubtitle}>{achievement.description}</Text>
    </View>
  );
}
