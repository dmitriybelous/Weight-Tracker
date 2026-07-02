import { useState } from 'react';
import type { WeightUnit } from './types';
import { useWeightEntries } from './hooks/useWeightEntries';
import HomePage from './pages/HomePage';
import AddEntryPage from './pages/AddEntryPage';

type Page = 'home' | 'add';

function App() {
  const [page, setPage] = useState<Page>('home');
  const { entries, addEntry, deleteEntry, latestEntry, weightChange } = useWeightEntries();

  const defaultUnit: WeightUnit = latestEntry?.unit ?? 'kg';

  function handleSave(weight: number, unit: WeightUnit, note: string, date: string) {
    addEntry(weight, unit, note, date);
    setPage('home');
  }

  return (
    <div className="max-w-sm mx-auto min-h-screen">
      {page === 'home' ? (
        <HomePage
          entries={entries}
          latestEntry={latestEntry}
          weightChange={weightChange}
          onAdd={() => setPage('add')}
          onDelete={deleteEntry}
        />
      ) : (
        <AddEntryPage
          defaultUnit={defaultUnit}
          onSave={handleSave}
          onBack={() => setPage('home')}
        />
      )}
    </div>
  );
}

export default App;
