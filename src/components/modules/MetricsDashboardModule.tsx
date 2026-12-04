import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { MetricIndicator, SkillItem } from '../../types/careerOs';

interface MetricsDashboardModuleProps {
  metrics: MetricIndicator[];
  onChange: (next: MetricIndicator[]) => void;
  skills: SkillItem[];
  liveCounts: {
    activeOpportunities: number;
    weeklyTouchpoints: number;
    weeklyTarget: number;
    evidenceCount: number;
    shippedGoals: number;
    totalGoals: number;
    completedProjects: number;
    prepDone: number;
    prepTotal: number;
  };
}

export const MetricsDashboardModule: React.FC<MetricsDashboardModuleProps> = ({
  metrics,
  onChange,
  skills,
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

  const roadmapPct =
    liveCounts.totalGoals > 0
      ? Math.round((liveCounts.shippedGoals / liveCounts.totalGoals) * 100)
      : 0;
  const prepPct =
    liveCounts.prepTotal > 0
      ? Math.round((liveCounts.prepDone / liveCounts.prepTotal) * 100)
      : 0;
  const networkPct = Math.min(
    100,
    Math.round((liveCounts.weeklyTouchpoints / Math.max(1, liveCounts.weeklyTarget)) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Live telemetry KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Portfolio Projects Shipped</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.completedProjects}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Roadmap Milestones Shipped</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.shippedGoals} / {liveCounts.totalGoals}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Interview Prep Topics Ready</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.prepDone} / {liveCounts.prepTotal}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Tracked Events & Internships</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {liveCounts.activeOpportunities}
          </p>
        </div>
      </div>

      {/* Visual Career Development Analytics Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Chart 1: Skill Strength vs Market Demand */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Skill Strength vs. Market Demand
            </h3>
            <span className="text-xs text-slate-500">Scale 1–5</span>
          </div>
          <div className="space-y-3.5">
            {skills.slice(0, 6).map((s) => (
              <div key={s.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800 truncate pr-2">{s.skill}</span>
                  <span className="font-mono text-slate-500 tabular-nums shrink-0">
                    You {s.strength}/5 · Market {s.marketDemand}/5
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-full rounded bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-blue-700 rounded"
                      style={{ width: `${(s.strength / 5) * 100}%` }}
                    />
                  </div>
                  <div className="h-1.5 w-full rounded bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-slate-400 rounded"
                      style={{ width: `${(s.marketDemand / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 pt-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-4 rounded bg-blue-700 inline-block" />
              Current Strength
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-4 rounded bg-slate-400 inline-block" />
              Market Demand
            </span>
          </div>
        </div>

        {/* Chart 2: Student Career Readiness Breakdown */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Ecosystem Readiness Analytics
          </h3>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-800">Roadmap Execution</span>
                <span className="font-mono tabular-nums text-slate-600">{roadmapPct}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-blue-700 rounded-full" style={{ width: `${roadmapPct}%` }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-800">Internship & Technical Prep</span>
                <span className="font-mono tabular-nums text-slate-600">{prepPct}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${prepPct}%` }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-800">Weekly Peer & Mentor Quota</span>
                <span className="font-mono tabular-nums text-slate-600">{networkPct}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-amber-600 rounded-full" style={{ width: `${networkPct}%` }} />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-xs text-slate-600">
              <span>Evidence Entries Recorded</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {liveCounts.evidenceCount} proof points
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Indicators Table */}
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
