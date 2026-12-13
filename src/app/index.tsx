import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppCard from '@/components/AppCard';
import { APP_ENTRIES, HOME_TITLE } from '@/constants/app';
import homeStyles from '@/styles/homeStyles';

export default function HomeScreen() {
  return (
    <SafeAreaView style={homeStyles.container}>
      <ScrollView contentContainerStyle={homeStyles.content}>
        <Text style={homeStyles.title}>{HOME_TITLE}</Text>
        {APP_ENTRIES.map((entry) => (
          <AppCard key={entry.id} entry={entry} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
