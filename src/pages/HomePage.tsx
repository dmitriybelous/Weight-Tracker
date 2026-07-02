import type { WeightEntry } from '../types';
import EntryCard from '../components/EntryCard';
import EmptyState from '../components/EmptyState';
import SummaryCard from '../components/SummaryCard';

interface HomePageProps {
  entries: WeightEntry[];
  latestEntry: WeightEntry | null;
  weightChange: number | null;
  onAdd: () => void;
  onDelete: (id: string) => void;
}

export default function HomePage({
  entries,
  latestEntry,
  weightChange,
  onAdd,
  onDelete,
}: HomePageProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white px-4 pt-14 pb-4 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Weight Tracker</h1>
        <p className="text-gray-500 text-sm">Monitor your progress over time</p>
      </header>

      {/* Content */}
      <main className="flex-1 pb-28">
        {latestEntry ? (
          <>
            <SummaryCard
              latestEntry={latestEntry}
              totalChange={weightChange}
              totalEntries={entries.length}
            />

            <section className="mt-6 px-4">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                History
              </h2>
              <div className="flex flex-col gap-3">
                {entries.map((entry) => (
                  <EntryCard key={entry.id} entry={entry} onDelete={onDelete} />
                ))}
              </div>
            </section>
          </>
        ) : (
          <EmptyState onAdd={onAdd} />
        )}
      </main>

      {/* Bottom FAB */}
      {latestEntry && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2">
          <button
            onClick={onAdd}
            className="flex items-center gap-2 bg-blue-500 text-white px-6 py-3.5 rounded-full font-semibold text-sm shadow-xl active:scale-95 transition-transform"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
            </svg>
            Log Weight
          </button>
        </div>
      )}
    </div>
  );
}
