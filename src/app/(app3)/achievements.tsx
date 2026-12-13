import { FlatList } from 'react-native';

import AchievementCard from '@/components/AchievementCard';
import achievements from '@/data/achievements';
import levelStyles from '@/styles/levelStyles';

export default function AchievementsScreen() {
  return (
    <FlatList
      style={levelStyles.list}
      contentContainerStyle={levelStyles.listContent}
      data={achievements}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <AchievementCard achievement={item} />}
    />
  );
}
