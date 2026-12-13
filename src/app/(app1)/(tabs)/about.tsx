import { Text, View } from 'react-native';

import menuStyles from '@/styles/menuStyles';

export default function AboutScreen() {
  return (
    <View style={menuStyles.screen}>
      <Text style={menuStyles.text}>DOT311 dersi için geliştirilmiştir.</Text>
    </View>
  );
}
