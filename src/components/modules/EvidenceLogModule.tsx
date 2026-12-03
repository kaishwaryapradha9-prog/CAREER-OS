import React, { useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import type { EvidenceEntry } from '../../types/careerOs';

interface EvidenceLogModuleProps {
  entries: EvidenceEntry[];
  onChange: (next: EvidenceEntry[]) => void;
}

const CATEGORIES: EvidenceEntry['category'][] = [
  'Win & Metric',
  'Feedback',
  'Interview Story',
];

export const EvidenceLogModule: React.FC<EvidenceLogModuleProps> = ({ entries, onChange }) => {
  const [query, setQuery] = useState('');
  const [filterCat, setFilterCat] = useState<'All' | EvidenceEntry['category']>('All');
  const [draft, setDraft] = useState<{
    date: string;
    title: string;
    category: EvidenceEntry['category'];
    impactMetric: string;
    storyContext: string;
  }>({
    date: new Date().toISOString().slice(0, 10),
    title: '',
    category: 'Win & Metric',
    impactMetric: '',
    storyContext: '',
  });

  const filtered = entries.filter((e) => {
    const matchesCat = filterCat === 'All' || e.category === filterCat;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.impactMetric.toLowerCase().includes(q) ||
      e.storyContext.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const addEntry = () => {
    if (!draft.title.trim()) return;
    onChange([
      {
        id: `ev-${Date.now()}`,
        date: draft.date,
        title: draft.title.trim(),
        category: draft.category,
        impactMetric: draft.impactMetric.trim() || 'Pending quantification',
        storyContext: draft.storyContext.trim(),
      },
      ...entries,
    ]);
    setDraft({
      date: new Date().toISOString().slice(0, 10),
      title: '',
      category: 'Win & Metric',
      impactMetric: '',
      storyContext: '',
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      {/* Toolbar */}
      <div className="px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-slate-50/50">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterCat === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter wins, metrics, stories..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-1.5 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Add entry form */}
      <div className="p-6 space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Log New Proof Point</h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="date"
            value={draft.date}
            onChange={(e) => setDraft({ ...draft, date: e.target.value })}
            className="font-mono text-sm rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none"
          />
          <select
            value={draft.category}
            onChange={(e) =>
              setDraft({ ...draft, category: e.target.value as EvidenceEntry['category'] })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="Win or story headline..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={draft.impactMetric}
            onChange={(e) => setDraft({ ...draft, impactMetric: e.target.value })}
            placeholder="Quantified metric (e.g. -32% latency)..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={draft.storyContext}
            onChange={(e) => setDraft({ ...draft, storyContext: e.target.value })}
            placeholder="Challenge, action taken, and stakeholder quote or outcome..."
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addEntry}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Save Entry
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="p-6">
        {filtered.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <p className="text-sm font-medium text-slate-900">No evidence entries match this filter.</p>
            <p className="text-xs text-slate-500">
              Capture one win, metric, or piece of feedback above—takes under 2 minutes.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Category</th>
                  <th className="py-2.5 pr-4">Headline</th>
                  <th className="py-2.5 pr-4">Quantified Impact</th>
                  <th className="py-2.5 pr-4">Context & Story</th>
                  <th className="py-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((entry) => (
                  <tr key={entry.id} className="align-top hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      {entry.date}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">
                      {entry.category}
                    </td>
                    <td className="py-3 pr-4 font-medium text-slate-900">{entry.title}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-emerald-700 tabular-nums">
                      {entry.impactMetric}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 leading-relaxed">
                      {entry.storyContext}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onChange(entries.filter((e) => e.id !== entry.id))}
                        aria-label={`Delete ${entry.title}`}
                        className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
