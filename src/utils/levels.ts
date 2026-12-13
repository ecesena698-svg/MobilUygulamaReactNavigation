import levels, { type Bolum } from '@/data/levels';

// Adresten gelen id her zaman metindir ("2"); verideki id sayidir (2).
// Bu yuzden karsilastirmadan once Number() ile cevrilir (Ders notu Bolum 11, Adim 4).
export function findLevelById(id: string | undefined): Bolum | undefined {
  const numericId = Number(id);
  return levels.find((level) => level.id === numericId);
}

// Zorluk 2 ise "⭐⭐".
export function difficultyStars(difficulty: number): string {
  return '⭐'.repeat(difficulty);
}
