import type { AppEntry } from '@/types';

export const GAME_TITLE = 'GÖLGE DİYARI';

export const HOME_TITLE = 'DOT311 - 9. Hafta Uygulamaları';

// Ana Giris ekranindaki kartlar. href'i olmayan kartlar "Yakında" olarak gosterilir;
// (app2) ve (app3) eklendiginde yalnizca href alani doldurulacak.
export const APP_ENTRIES: AppEntry[] = [
  {
    id: 'app1',
    title: '1. Uygulama: Oyun Menüsü',
    description: 'İç içe Stack + Tabs: Menü, Ayarlar, Hakkında ve tam ekran Oyna.',
    href: '/menu',
  },
  {
    id: 'app2',
    title: '2. Uygulama: Bölüm Seçimi ve Detayı',
    description: 'FlatList ile bölüm listesi ve dinamik detay ekranı.',
    href: '/levels',
  },
  {
    id: 'app3',
    title: '3. Uygulama: Sekmeli Oyun Uygulaması',
    description: 'Bölümler, Başarımlar ve Profil sekmeleri.',
    href: '/chapters',
  },
];
