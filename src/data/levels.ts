// Uygulama 2 (ve ileride Uygulama 3) icin bolum verisi - Ders notu Bolum 11, Adim 1.
export type Bolum = {
  id: number;
  name: string;
  region: string;
  difficulty: number;
  enemyCount: number;
  locked: boolean;
  description: string;
};

const levels: Bolum[] = [
  {
    id: 1,
    name: 'Sisli Orman',
    region: 'Kuzey',
    difficulty: 1,
    enemyCount: 8,
    locked: false,
    description: 'Sisin içinde kaybolan köylüleri bul.',
  },
  {
    id: 2,
    name: 'Terk Edilmiş Maden',
    region: 'Dağlar',
    difficulty: 2,
    enemyCount: 14,
    locked: false,
    description: 'Madenin derinliklerindeki kızıl kristali çıkar.',
  },
  {
    id: 3,
    name: 'Kum Fırtınası',
    region: 'Çöl',
    difficulty: 2,
    enemyCount: 18,
    locked: false,
    description: 'Fırtına dinmeden kervanı vahaya ulaştır.',
  },
  {
    id: 4,
    name: 'Buz Kalesi',
    region: 'Kuzey',
    difficulty: 3,
    enemyCount: 25,
    locked: true,
    description: 'Kalenin buzdan muhafızlarını yen.',
  },
  {
    id: 5,
    name: 'Ejderin İni',
    region: 'Volkan',
    difficulty: 3,
    enemyCount: 1,
    locked: true,
    description: 'Son savaş: kadim ejderle yüzleş.',
  },
];

export default levels;
