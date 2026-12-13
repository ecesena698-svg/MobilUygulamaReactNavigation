import { StyleSheet } from 'react-native';

import { Colors } from '@/constants/Colors';

// Uygulama 1 (Oyun Menusu) stilleri - Ders notu Bolum 10, Adim 2.
const menuStyles = StyleSheet.create({
  mainMenu: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 32 },
  gameTitle: {
    color: Colors.gold,
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  screen: { flex: 1, backgroundColor: Colors.navyLight, justifyContent: 'center', padding: 32 },
  text: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: Colors.gold, padding: 16, borderRadius: 12, marginBottom: 12 },
  buttonPressed: { opacity: 0.7 },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  secondaryButton: {
    borderWidth: 2,
    borderColor: Colors.gold,
    padding: 14,
    borderRadius: 12,
    marginTop: 24,
  },
  secondaryButtonText: { color: Colors.gold, fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
});

export default menuStyles;
