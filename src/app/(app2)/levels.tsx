import { router } from 'expo-router';
import { FlatList, View } from 'react-native';

import ActionButton from '@/components/ActionButton';
import LevelCard from '@/components/LevelCard';
import levels from '@/data/levels';
import levelStyles from '@/styles/levelStyles';

export default function LevelListScreen() {
  // Detay ekranina yalnizca id gonderilir; id adresin icinde tasinir.
  // Nesne bicimi, typedRoutes ile [id] parametresinin adini da denetler; adres yine /level/2 olur.
  const openLevel = (id: number) =>
    router.push({ pathname: '/level/[id]', params: { id: String(id) } });

  return (
    <FlatList
      style={levelStyles.list}
      contentContainerStyle={levelStyles.listContent}
      data={levels}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <LevelCard level={item} onPress={openLevel} />}
      ListFooterComponent={
        <View style={levelStyles.actions}>
          <ActionButton
            title="1. Uygulama: Oyun Menüsü"
            variant="secondary"
            onPress={() => router.push('/menu')}
          />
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
