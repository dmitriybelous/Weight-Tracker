export type WeightUnit = 'kg' | 'lbs';

export interface WeightEntry {
  id: string;
  weight: number;
  unit: WeightUnit;
  note: string;
  date: string; // ISO date string YYYY-MM-DD
  createdAt: number; // Unix timestamp ms
}
