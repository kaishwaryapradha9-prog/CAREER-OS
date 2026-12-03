import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { OpportunityItem } from '../../types/careerOs';

interface OpportunityPipelineModuleProps {
  items: OpportunityItem[];
  onChange: (next: OpportunityItem[]) => void;
}

const STAGES: OpportunityItem['stage'][] = [
  'Target',
  'Warm Intro',
  'Active Loop',
  'Offer / Decision',
  'Archived',
];

const TYPES: OpportunityItem['type'][] = [
  'Role',
  'Internal Project',
  'Advisory / Side',
  'Exploratory Chat',
];

export const OpportunityPipelineModule: React.FC<OpportunityPipelineModuleProps> = ({
  items,
  onChange,
}) => {
  const [stageFilter, setStageFilter] = useState<'All' | OpportunityItem['stage']>('All');
  const [draft, setDraft] = useState<{
    name: string;
    type: OpportunityItem['type'];
    stage: OpportunityItem['stage'];
    nextAction: string;
    dueDate: string;
    northStarFit: number;
  }>({
    name: '',
    type: 'Role',
    stage: 'Target',
    nextAction: '',
    dueDate: new Date().toISOString().slice(0, 10),
    northStarFit: 4,
  });

  const filtered =
    stageFilter === 'All' ? items : items.filter((i) => i.stage === stageFilter);

  const updateItem = (id: string, patch: Partial<OpportunityItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const addItem = () => {
    if (!draft.name.trim()) return;
    onChange([
      {
        id: `opp-${Date.now()}`,
        ...draft,
        name: draft.name.trim(),
        nextAction: draft.nextAction.trim() || 'Define next concrete action',
      },
      ...items,
    ]);
    setDraft({
      name: '',
      type: 'Role',
      stage: 'Target',
      nextAction: '',
      dueDate: new Date().toISOString().slice(0, 10),
      northStarFit: 4,
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      {/* Stage filter bar */}
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {(['All', ...STAGES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStageFilter(st)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageFilter === st
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {items.filter((i) => i.stage !== 'Archived').length} active opportunities
        </span>
      </div>

      {/* Add row */}
      <div className="p-6 space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Add Role, Project, or Conversation</h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Role, project, or company..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none lg:col-span-2"
          />
          <select
            value={draft.type}
            onChange={(e) =>
              setDraft({ ...draft, type: e.target.value as OpportunityItem['type'] })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            value={draft.stage}
            onChange={(e) =>
              setDraft({ ...draft, stage: e.target.value as OpportunityItem['stage'] })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {STAGES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={draft.nextAction}
            onChange={(e) => setDraft({ ...draft, nextAction: e.target.value })}
            placeholder="Next action..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Item
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="p-6">
        {filtered.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <p className="text-sm font-medium text-slate-900">No opportunities in this stage.</p>
            <p className="text-xs text-slate-500">
              Keep at least 2–3 low-friction exploratory items active so you never negotiate from desperation.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">Opportunity</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4">Stage</th>
                  <th className="py-2.5 pr-4 text-right">Fit (1–5)</th>
                  <th className="py-2.5 pr-4">Next Action</th>
                  <th className="py-2.5 pr-4">Due</th>
                  <th className="py-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-medium text-slate-900">{item.name}</td>
                    <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">
                      {item.type}
                    </td>
                    <td className="py-3 pr-4">
                      <select
                        aria-label={`Stage for ${item.name}`}
                        value={item.stage}
                        onChange={(e) =>
                          updateItem(item.id, {
                            stage: e.target.value as OpportunityItem['stage'],
                          })
                        }
                        className="text-xs rounded border border-slate-300 bg-white px-2 py-1 text-slate-800"
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <select
                        aria-label={`North Star fit for ${item.name}`}
                        value={item.northStarFit}
                        onChange={(e) =>
                          updateItem(item.id, { northStarFit: Number(e.target.value) })
                        }
                        className="font-mono text-xs tabular-nums rounded border border-slate-300 bg-white px-2 py-1"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n}/5
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 pr-4">
                      <input
                        type="text"
                        value={item.nextAction}
                        onChange={(e) => updateItem(item.id, { nextAction: e.target.value })}
                        className="w-full min-w-[200px] rounded border border-transparent hover:border-slate-300 focus:border-blue-600 focus:outline-none px-2 py-1 text-sm text-slate-700"
                      />
                    </td>
                    <td className="py-3 pr-4">
                      <input
                        type="date"
                        aria-label={`Due date for ${item.name}`}
                        value={item.dueDate}
                        onChange={(e) => updateItem(item.id, { dueDate: e.target.value })}
                        className="font-mono text-xs tabular-nums rounded border border-slate-200 px-2 py-1 text-slate-600"
                      />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onChange(items.filter((i) => i.id !== item.id))}
                        aria-label={`Remove ${item.name}`}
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
