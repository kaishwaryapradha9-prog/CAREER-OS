import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { DecisionCriterion, DecisionEvaluation } from '../../types/careerOs';

interface DecisionFrameworkModuleProps {
  data: DecisionEvaluation;
  onChange: (next: DecisionEvaluation) => void;
}

export const DecisionFrameworkModule: React.FC<DecisionFrameworkModuleProps> = ({
  data,
  onChange,
}) => {
  const [newCriterion, setNewCriterion] = useState({
    criterion: '',
    weight: 15,
    score: 4,
    notes: '',
  });

  const totalWeight = data.criteria.reduce((sum, c) => sum + c.weight, 0);
  const weightedScore =
    totalWeight > 0
      ? data.criteria.reduce((sum, c) => sum + (c.score * c.weight) / totalWeight, 0)
      : 0;

  let verdict = 'Pass — Does not clear your bar';
  let verdictTone = 'text-red-700';
  if (!data.passesNonNegotiables) {
    verdict = 'Automatic Fail — Violates a hard non-negotiable';
    verdictTone = 'text-red-700';
  } else if (weightedScore >= 4.0) {
    verdict = 'Strong Yes — High North Star alignment';
    verdictTone = 'text-emerald-700';
  } else if (weightedScore >= 3.2) {
    verdict = 'Conditional — Negotiate weak criteria first';
    verdictTone = 'text-amber-700';
  }

  const updateCriterion = (id: string, patch: Partial<DecisionCriterion>) => {
    onChange({
      ...data,
      criteria: data.criteria.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    });
  };

  const addCriterion = () => {
    if (!newCriterion.criterion.trim()) return;
    onChange({
      ...data,
      criteria: [
        ...data.criteria,
        {
          id: `crit-${Date.now()}`,
          criterion: newCriterion.criterion.trim(),
          weight: Math.max(0, Math.min(100, newCriterion.weight)),
          score: Math.max(1, Math.min(5, newCriterion.score)),
          notes: newCriterion.notes.trim(),
        },
      ],
    });
    setNewCriterion({ criterion: '', weight: 15, score: 4, notes: '' });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      {/* Option header + computed verdict */}
      <div className="p-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 space-y-2">
          <label htmlFor="decision-option" className="block text-xs font-medium text-slate-500">
            Offer, Pivot, or Project Being Evaluated
          </label>
          <input
            id="decision-option"
            type="text"
            value={data.optionTitle}
            onChange={(e) => onChange({ ...data, optionTitle: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div>
            <p className="text-xs text-slate-500">Weighted Score</p>
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {weightedScore.toFixed(2)} <span className="text-sm font-normal text-slate-400">/ 5.00</span>
            </p>
          </div>
          <div className="border-l border-slate-200 pl-6 max-w-xs">
            <p className="text-xs text-slate-500">Decision Rule Output</p>
            <p className={`text-sm font-semibold ${verdictTone}`}>{verdict}</p>
          </div>
        </div>
      </div>

      {/* Non-Negotiables Gate */}
      <div className="p-6 bg-slate-50/60 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 flex-1">
          <p className="text-sm font-semibold text-slate-900">Step 1: Hard Non-Negotiables Gate</p>
          <input
            type="text"
            value={data.nonNegotiableCheckNote}
            onChange={(e) => onChange({ ...data, nonNegotiableCheckNote: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-blue-600 focus:outline-none"
          />
        </div>
        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={() => onChange({ ...data, passesNonNegotiables: true })}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              data.passesNonNegotiables
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Passes All Boundaries
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...data, passesNonNegotiables: false })}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              !data.passesNonNegotiables
                ? 'bg-white text-red-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Fails Boundary
          </button>
        </div>
      </div>

      {/* Criteria table */}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">Step 2: Weighted Scorecard</h3>
          <span
            className={`font-mono text-xs tabular-nums ${
              totalWeight === 100 ? 'text-slate-500' : 'text-amber-700 font-semibold'
            }`}
          >
            Total weight: {totalWeight}% {totalWeight !== 100 ? '(adjust weights to equal 100%)' : ''}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Criterion</th>
                <th className="py-2.5 pr-4 text-right">Weight (%)</th>
                <th className="py-2.5 pr-4 text-right">Score (1–5)</th>
                <th className="py-2.5 pr-4 text-right">Weighted</th>
                <th className="py-2.5 pr-4">Evidence / Notes</th>
                <th className="py-2.5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.criteria.map((c) => {
                const contribution = totalWeight > 0 ? (c.score * c.weight) / totalWeight : 0;
                return (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-medium text-slate-900">{c.criterion}</td>
                    <td className="py-3 pr-4 text-right">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        aria-label={`Weight for ${c.criterion}`}
                        value={c.weight}
                        onChange={(e) =>
                          updateCriterion(c.id, { weight: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="w-16 text-right font-mono text-xs tabular-nums rounded border border-slate-300 px-2 py-1"
                      />
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <select
                        aria-label={`Score for ${c.criterion}`}
                        value={c.score}
                        onChange={(e) =>
                          updateCriterion(c.id, { score: Number(e.target.value) })
                        }
                        className="font-mono text-xs tabular-nums rounded border border-slate-300 bg-white px-2 py-1"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                      {contribution.toFixed(2)}
                    </td>
                    <td className="py-3 pr-4">
                      <input
                        type="text"
                        value={c.notes}
                        onChange={(e) => updateCriterion(c.id, { notes: e.target.value })}
                        className="w-full min-w-[200px] rounded border border-transparent hover:border-slate-300 focus:border-blue-600 focus:outline-none px-2 py-1 text-sm text-slate-700"
                      />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            criteria: data.criteria.filter((item) => item.id !== c.id),
                          })
                        }
                        aria-label={`Remove ${c.criterion}`}
                        className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-2.5 pt-2 border-t border-slate-100 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            value={newCriterion.criterion}
            onChange={(e) => setNewCriterion({ ...newCriterion, criterion: e.target.value })}
            placeholder="New criterion..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="number"
            min={0}
            max={100}
            value={newCriterion.weight}
            onChange={(e) =>
              setNewCriterion({ ...newCriterion, weight: Number(e.target.value) || 0 })
            }
            placeholder="Weight %"
            className="font-mono rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={newCriterion.score}
            onChange={(e) => setNewCriterion({ ...newCriterion, score: Number(e.target.value) })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                Score: {n}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newCriterion.notes}
            onChange={(e) => setNewCriterion({ ...newCriterion, notes: e.target.value })}
            placeholder="Notes..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addCriterion}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Criterion
          </button>
        </div>
      </div>
    </div>
  );
};
