import { StyleSheet } from 'react-native';

import { Colors } from '@/constants/Colors';

// Uygulama 3'e ozgu stiller. Kart ve detay stilleri levelStyles'tan gelir.
const tabStyles = StyleSheet.create({
  tabBar: { backgroundColor: Colors.white },
  header: { backgroundColor: Colors.white },
  headerTitle: { color: Colors.navy },
});

export default tabStyles;
