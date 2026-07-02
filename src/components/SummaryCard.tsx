import type { WeightEntry } from '../types';

interface SummaryCardProps {
  latestEntry: WeightEntry;
  totalChange: number | null;
  totalEntries: number;
}

export default function SummaryCard({ latestEntry, totalChange, totalEntries }: SummaryCardProps) {
  const changeColor =
    totalChange === null
      ? 'text-gray-400'
      : totalChange < 0
        ? 'text-green-500'
        : totalChange > 0
          ? 'text-red-500'
          : 'text-gray-400';

  const changePrefix = totalChange !== null && totalChange > 0 ? '+' : '';

  return (
    <div className="bg-blue-500 rounded-3xl px-6 py-6 text-white shadow-lg mx-4 mt-4">
      <p className="text-blue-100 text-sm font-medium uppercase tracking-wide mb-1">
        Current Weight
      </p>
      <div className="flex items-end gap-2 mb-4">
        <span className="text-5xl font-bold">{latestEntry.weight}</span>
        <span className="text-xl text-blue-200 pb-1">{latestEntry.unit}</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <div className="flex flex-col">
          <span className="text-blue-200">Total change</span>
          <span className={`font-semibold text-base ${changeColor}`}>
            {totalChange !== null
              ? `${changePrefix}${totalChange.toFixed(1)} ${latestEntry.unit}`
              : '—'}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-blue-200">Entries</span>
          <span className="font-semibold text-base text-white">{totalEntries}</span>
        </div>
      </div>
    </div>
  );
}
