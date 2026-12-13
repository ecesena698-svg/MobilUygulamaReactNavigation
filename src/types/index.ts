import type { Href } from 'expo-router';

import type { Achievement } from '@/data/achievements';
import type { Bolum } from '@/data/levels';

export type AppId = 'app1' | 'app2' | 'app3';

export type AppEntry = {
  id: AppId;
  title: string;
  description: string;
  // Tanimsizsa kart pasif ("Yakında") gosterilir.
  href?: Href;
};

export type MenuButtonProps = {
  title: string;
  onPress: () => void;
};

export type AppCardProps = {
  entry: AppEntry;
};

export type LevelCardProps = {
  level: Bolum;
  onPress: (id: number) => void;
};

export type ActionButtonVariant = 'primary' | 'secondary';

export type ActionButtonProps = {
  title: string;
  onPress: () => void;
  variant?: ActionButtonVariant;
};

export type LevelDetailInfoProps = {
  level: Bolum;
};

export type AchievementCardProps = {
  achievement: Achievement;
};

// Detay ekrani dinamik rotasinin ([id].tsx) adres parametreleri.
export type LevelDetailParams = {
  id: string;
};
