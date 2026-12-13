import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { Colors } from '@/constants/Colors';
import achievements from '@/data/achievements';
import tabStyles from '@/styles/tabStyles';
import { countEarned } from '@/utils/achievements';

const unearnedCount = achievements.length - countEarned(achievements);

// Uygulama 3'un dis katmani: alt sekmeler (Ders notu Bolum 12, Adim 3).
// "(chapters)" bir gruptur ve kendi Stack'ini tasir ((chapters)/_layout.tsx).
export default function App3TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: tabStyles.header,
        headerTitleStyle: tabStyles.headerTitle,
        tabBarStyle: tabStyles.tabBar,
        tabBarActiveTintColor: Colors.blue,
        tabBarInactiveTintColor: Colors.muted,
      }}>
      <Tabs.Screen
        name="(chapters)"
        options={{
          title: 'Bölümler',
          // Basligi ve geri okunu sekmenin icindeki Stack gosterir; yoksa iki baslik olusur.
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'map.fill', android: 'map', web: 'map' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="achievements"
        options={{
          title: 'Başarımlar',
          tabBarBadge: unearnedCount > 0 ? unearnedCount : undefined,
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'trophy.fill', android: 'emoji_events', web: 'emoji_events' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'person.fill', android: 'person', web: 'person' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
