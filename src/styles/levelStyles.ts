import { StyleSheet } from 'react-native';

import { Colors } from '@/constants/Colors';

// Uygulama 2 (Bolum Secimi ve Detayi) stilleri - Ders notu Bolum 11, Adim 1.
// Uygulama 3 de ayni kart/detay stillerini kullanacak.
const levelStyles = StyleSheet.create({
  list: { flex: 1, backgroundColor: Colors.background },
  listContent: { padding: 12 },
  card: { backgroundColor: Colors.white, padding: 16, borderRadius: 12, marginBottom: 10 },
  cardPressed: { opacity: 0.7 },
  lockedCard: { opacity: 0.4 },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  cardSubtitle: { color: Colors.muted, marginTop: 4 },
  detail: { flex: 1, backgroundColor: Colors.background, padding: 24 },
  detailTitle: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
  detailInfo: { fontSize: 17, marginBottom: 6 },
  description: { fontSize: 16, fontStyle: 'italic', color: Colors.mutedDark, marginVertical: 16 },
  actions: { marginTop: 12, gap: 10 },
  button: { backgroundColor: Colors.blue, padding: 14, borderRadius: 10 },
  buttonText: { color: Colors.white, fontWeight: 'bold', textAlign: 'center' },
  secondaryButton: {
    borderWidth: 2,
    borderColor: Colors.blue,
    padding: 12,
    borderRadius: 10,
  },
  secondaryButtonText: { color: Colors.blue, fontWeight: 'bold', textAlign: 'center' },
  buttonPressed: { opacity: 0.7 },
});

export default levelStyles;
