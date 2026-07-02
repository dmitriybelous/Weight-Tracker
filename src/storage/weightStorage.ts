import type { WeightEntry } from '../types';

const STORAGE_KEY = 'weight_entries';

export function getEntries(): WeightEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEntries(entries: WeightEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function addEntry(entry: Omit<WeightEntry, 'id' | 'createdAt'>): WeightEntry {
  const entries = getEntries();
  const newEntry: WeightEntry = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  entries.unshift(newEntry);
  saveEntries(entries);
  return newEntry;
}

export function deleteEntry(id: string): void {
  const entries = getEntries().filter((e) => e.id !== id);
  saveEntries(entries);
}
