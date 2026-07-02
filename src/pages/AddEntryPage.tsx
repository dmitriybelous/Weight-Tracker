import { useState } from 'react';
import type { FormEvent } from 'react';
import type { WeightUnit } from '../types';

interface AddEntryPageProps {
  defaultUnit: WeightUnit;
  onSave: (weight: number, unit: WeightUnit, note: string, date: string) => void;
  onBack: () => void;
}

function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function AddEntryPage({ defaultUnit, onSave, onBack }: AddEntryPageProps) {
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState<WeightUnit>(defaultUnit);
  const [note, setNote] = useState('');
  const [date, setDate] = useState(todayISO);
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = parseFloat(weight);
    if (!weight || isNaN(parsed) || parsed <= 0) {
      setError('Please enter a valid weight greater than 0.');
      return;
    }
    if (parsed > 635) {
      setError('Please enter a realistic weight value.');
      return;
    }
    setError('');
    onSave(parsed, unit, note.trim(), date);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white px-4 pt-14 pb-4 flex items-center gap-3 shadow-sm">
        <button
          onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Go back"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5 text-blue-500"
          >
            <path
              fillRule="evenodd"
              d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900">Log Weight</h1>
      </header>

      {/* Form */}
      <main className="flex-1 px-4 pt-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Weight input */}
          <div className="bg-white rounded-2xl px-4 py-4 shadow-sm">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
              Weight
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                min="0.1"
                max="635"
                placeholder="0.0"
                value={weight}
                onChange={(e) => {
                  setWeight(e.target.value);
                  setError('');
                }}
                className="flex-1 text-4xl font-bold text-gray-900 bg-transparent outline-none placeholder:text-gray-200"
                autoFocus
              />
              {/* Unit toggle */}
              <div className="flex rounded-xl overflow-hidden border border-gray-200">
                {(['kg', 'lbs'] as WeightUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                      unit === u
                        ? 'bg-blue-500 text-white'
                        : 'bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
            {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
          </div>

          {/* Date */}
          <div className="bg-white rounded-2xl px-4 py-4 shadow-sm">
            <label
              htmlFor="entry-date"
              className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2"
            >
              Date
            </label>
            <input
              id="entry-date"
              type="date"
              value={date}
              max={todayISO()}
              onChange={(e) => setDate(e.target.value)}
              className="w-full text-base text-gray-900 bg-transparent outline-none"
            />
          </div>

          {/* Note */}
          <div className="bg-white rounded-2xl px-4 py-4 shadow-sm">
            <label
              htmlFor="entry-note"
              className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2"
            >
              Note <span className="normal-case font-normal">(optional)</span>
            </label>
            <textarea
              id="entry-note"
              rows={3}
              placeholder="How are you feeling today?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={200}
              className="w-full text-base text-gray-900 bg-transparent outline-none resize-none placeholder:text-gray-300"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white py-4 rounded-2xl font-semibold text-base shadow-md active:scale-95 transition-transform mt-2"
          >
            Save Entry
          </button>
        </form>
      </main>
    </div>
  );
}
