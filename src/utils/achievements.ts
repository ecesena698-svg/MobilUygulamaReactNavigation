import type { Achievement } from '@/data/achievements';

// filter kosula uyan tum elemanlari dondurur; sayisi icin length kullanilir.
export function countEarned(list: Achievement[]): number {
  return list.filter((achievement) => achievement.earned).length;
}
