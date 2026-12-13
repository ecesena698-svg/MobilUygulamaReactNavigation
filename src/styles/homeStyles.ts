import { StyleSheet } from 'react-native';

import { Colors } from '@/constants/Colors';

// Ana Giris ekrani stilleri.
const homeStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: {
    color: Colors.gold,
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  card: {
    backgroundColor: Colors.navyLight,
    borderColor: Colors.gold,
    borderWidth: 1,
    borderRadius: 14,
    padding: 18,
  },
  cardPressed: { opacity: 0.7 },
  cardDisabled: { borderColor: Colors.muted, opacity: 0.6 },
  cardTitle: { color: Colors.gold, fontSize: 18, fontWeight: 'bold' },
  cardTitleDisabled: { color: Colors.white },
  cardDescription: { color: Colors.white, fontSize: 14, marginTop: 6 },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.muted,
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
});

export default homeStyles;
