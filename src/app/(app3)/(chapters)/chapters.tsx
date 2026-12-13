import { router } from 'expo-router';
import { FlatList, View } from 'react-native';

import ActionButton from '@/components/ActionButton';
import LevelCard from '@/components/LevelCard';
import levels from '@/data/levels';
import levelStyles from '@/styles/levelStyles';

export default function ChapterListScreen() {
  const openChapter = (id: number) =>
    router.push({ pathname: '/chapter/[id]', params: { id: String(id) } });

  return (
    <FlatList
      style={levelStyles.list}
      contentContainerStyle={levelStyles.listContent}
      data={levels}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <LevelCard level={item} onPress={openChapter} />}
      ListFooterComponent={
        <View style={levelStyles.actions}>
          <ActionButton
            title="Ana Girişe Dön"
            variant="secondary"
            onPress={() => router.dismissTo('/')}
          />
        </View>
      }
    />
  );
}
