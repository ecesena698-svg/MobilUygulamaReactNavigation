import { router } from 'expo-router';
import { Text, View } from 'react-native';

import ActionButton from '@/components/ActionButton';
import achievements from '@/data/achievements';
import player from '@/data/player';
import levelStyles from '@/styles/levelStyles';
import { countEarned } from '@/utils/achievements';

export default function ProfileScreen() {
  const earned = countEarned(achievements);

  return (
    <View style={levelStyles.detail}>
      <Text style={levelStyles.detailTitle}>{player.name}</Text>
      <Text style={levelStyles.detailInfo}>Seviye {player.level}</Text>
      <Text style={levelStyles.detailInfo}>
        Başarımlar: {earned} / {achievements.length}
      </Text>

      <View style={levelStyles.actions}>
        <ActionButton title="Bölümlere Git" onPress={() => router.navigate('/chapters')} />
        <ActionButton
          title="Ana Girişe Dön"
          variant="secondary"
          onPress={() => router.dismissTo('/')}
        />
      </View>
    </View>
  );
}
