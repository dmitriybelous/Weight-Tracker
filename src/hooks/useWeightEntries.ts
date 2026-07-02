import { useState, useCallback } from 'react';
import type { WeightEntry, WeightUnit } from '../types';
import {
  getEntries,
  addEntry as storageAddEntry,
  deleteEntry as storageDeleteEntry,
} from '../storage/weightStorage';

export function useWeightEntries() {
  const [entries, setEntries] = useState<WeightEntry[]>(() => getEntries());

  const addEntry = useCallback(
    (weight: number, unit: WeightUnit, note: string, date: string) => {
      const newEntry = storageAddEntry({ weight, unit, note, date });
      setEntries((prev) => [newEntry, ...prev]);
      return newEntry;
    },
    []
  );

  const deleteEntry = useCallback((id: string) => {
    storageDeleteEntry(id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const latestEntry = entries[0] ?? null;

  const firstEntry = entries.length > 0 ? entries[entries.length - 1] : null;

  const weightChange =
    latestEntry && firstEntry && latestEntry.id !== firstEntry.id
      ? latestEntry.weight - firstEntry.weight
      : null;

  return { entries, addEntry, deleteEntry, latestEntry, firstEntry, weightChange };
}
