import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import ActionButton from '@/components/ActionButton';
import LevelDetailInfo from '@/components/LevelDetailInfo';
import levelStyles from '@/styles/levelStyles';
import type { LevelDetailParams } from '@/types';
import { findLevelById } from '@/utils/levels';

export default function ChapterDetailScreen() {
  const { id } = useLocalSearchParams<LevelDetailParams>();
  const level = findLevelById(id);

  if (!level || level.locked) {
    return (
      <View style={levelStyles.detail}>
        <Stack.Screen options={{ title: level ? level.name : 'Bölüm bulunamadı' }} />
        <Text style={levelStyles.detailInfo}>
          {level ? '🔒 Bu bölüm henüz kilitli.' : 'Bölüm bulunamadı.'}
        </Text>
        <View style={levelStyles.actions}>
          <ActionButton title="Bölümlere Dön" onPress={() => router.dismissTo('/chapters')} />
        </View>
      </View>
    );
  }

  return (
    <View style={levelStyles.detail}>
      <Stack.Screen options={{ title: level.name }} />
      <LevelDetailInfo level={level} />
      <View style={levelStyles.actions}>
        <ActionButton title="Bölümlere Dön" onPress={() => router.back()} />
      </View>
    </View>
  );
}
