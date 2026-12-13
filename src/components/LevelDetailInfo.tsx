import { Text } from 'react-native';

import levelStyles from '@/styles/levelStyles';
import type { LevelDetailInfoProps } from '@/types';
import { difficultyStars } from '@/utils/levels';

// Uygulama 2 ve Uygulama 3'un detay ekranlarinda ortak kullanilan bolum bilgileri.
export default function LevelDetailInfo({ level }: LevelDetailInfoProps) {
  return (
    <>
      <Text style={levelStyles.detailTitle}>{level.name}</Text>
      <Text style={levelStyles.detailInfo}>Bölge: {level.region}</Text>
      <Text style={levelStyles.detailInfo}>Zorluk: {difficultyStars(level.difficulty)}</Text>
      <Text style={levelStyles.detailInfo}>Düşman sayısı: {level.enemyCount}</Text>
      <Text style={levelStyles.description}>{level.description}</Text>
    </>
  );
}
