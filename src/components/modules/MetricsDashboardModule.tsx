import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { MetricIndicator } from '../../types/careerOs';

interface MetricsDashboardModuleProps {
  metrics: MetricIndicator[];
  onChange: (next: MetricIndicator[]) => void;
  liveCounts: {
    activeOpportunities: number;
    weeklyTouchpoints: number;
    weeklyTarget: number;
    evidenceCount: number;
    shippedGoals: number;
    totalGoals: number;
  };
}

export const MetricsDashboardModule: React.FC<MetricsDashboardModuleProps> = ({
  metrics,
  onChange,
  liveCounts,
}) => {
  const [typeFilter, setTypeFilter] = useState<'All' | 'Leading' | 'Lagging'>('All');
  const [draft, setDraft] = useState<{
    name: string;
    type: MetricIndicator['type'];
    target: string;
    current: string;
    unit: string;
    cadence: MetricIndicator['cadence'];
    note: string;
  }>({
    name: '',
    type: 'Leading',
    target: '',
    current: '',
    unit: '',
    cadence: 'Weekly',
    note: '',
  });

  const filtered =
    typeFilter === 'All' ? metrics : metrics.filter((m) => m.type === typeFilter);

  const updateMetric = (id: string, patch: Partial<MetricIndicator>) => {
    onChange(metrics.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const addMetric = () => {
    if (!draft.name.trim()) return;
    onChange([
      ...metrics,
      {
        id: `met-${Date.now()}`,
        ...draft,
        name: draft.name.trim(),
      },
    ]);
    setDraft({
      name: '',
      type: 'Leading',
      target: '',
      current: '',
      unit: '',
      cadence: 'Weekly',
      note: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Live computed telemetry strip from user's active trackers */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Weekly Network Touchpoints</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.weeklyTouchpoints} / {liveCounts.weeklyTarget}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Evidence Entries Logged</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.evidenceCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Active Pipeline Items</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.activeOpportunities}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">90-Day Skills Shipped</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.shippedGoals} / {liveCounts.totalGoals}
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        <div className="px-6 py-4 flex items-center justify-between gap-4 bg-slate-50/50">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(['All', 'Leading', 'Lagging'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  typeFilter === t
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {filtered.length} indicators
          </span>
        </div>

        <div className="p-6 space-y-5">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">Indicator</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4">Cadence</th>
                  <th className="py-2.5 pr-4 text-right">Current</th>
                  <th className="py-2.5 pr-4 text-right">Target</th>
                  <th className="py-2.5 pr-4">Unit</th>
                  <th className="py-2.5 pr-4">Note</th>
                  <th className="py-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-medium text-slate-900">{m.name}</td>
                    <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">{m.type}</td>
                    <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">
                      {m.cadence}
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <input
                        type="text"
                        aria-label={`Current value for ${m.name}`}
                        value={m.current}
                        onChange={(e) => updateMetric(m.id, { current: e.target.value })}
                        className="w-20 text-right font-mono text-xs tabular-nums rounded border border-slate-300 px-2 py-1"
                      />
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <input
                        type="text"
                        aria-label={`Target value for ${m.name}`}
                        value={m.target}
                        onChange={(e) => updateMetric(m.id, { target: e.target.value })}
                        className="w-20 text-right font-mono text-xs tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-1"
                      />
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-500 whitespace-nowrap">
                      {m.unit}
                    </td>
                    <td className="py-3 pr-4 text-slate-600">{m.note}</td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onChange(metrics.filter((item) => item.id !== m.id))}
                        aria-label={`Remove ${m.name}`}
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

          <div className="grid grid-cols-1 gap-2.5 pt-3 border-t border-slate-100 sm:grid-cols-2 lg:grid-cols-6">
            <input
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Indicator name..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none lg:col-span-2"
            />
            <select
              value={draft.type}
              onChange={(e) =>
                setDraft({ ...draft, type: e.target.value as MetricIndicator['type'] })
              }
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="Leading">Leading</option>
              <option value="Lagging">Lagging</option>
            </select>
            <input
              type="text"
              value={draft.current}
              onChange={(e) => setDraft({ ...draft, current: e.target.value })}
              placeholder="Current..."
              className="font-mono rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={draft.target}
              onChange={(e) => setDraft({ ...draft, target: e.target.value })}
              placeholder="Target..."
              className="font-mono rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={addMetric}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              Add Metric
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
