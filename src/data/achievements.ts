// Uygulama 3 icin basarim verisi - Ders notu Bolum 12, Adim 4.
export type Achievement = {
  id: number;
  name: string;
  description: string;
  earned: boolean;
};

const achievements: Achievement[] = [
  { id: 1, name: 'İlk Adım', description: 'İlk bölümü bitir', earned: true },
  { id: 2, name: 'Madenci', description: "Terk Edilmiş Maden'i bitir", earned: true },
  { id: 3, name: 'Buz Kıran', description: "Buz Kalesi'ni bitir", earned: false },
  { id: 4, name: 'Ejder Avcısı', description: 'Son savaşı kazan', earned: false },
];

export default achievements;
