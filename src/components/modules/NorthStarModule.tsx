import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { CareerBet, NorthStarData } from '../../types/careerOs';

interface NorthStarModuleProps {
  data: NorthStarData;
  onChange: (next: NorthStarData) => void;
}

export const NorthStarModule: React.FC<NorthStarModuleProps> = ({ data, onChange }) => {
  const [newValue, setNewValue] = useState('');
  const [newNonNeg, setNewNonNeg] = useState('');
  const [newBet, setNewBet] = useState({
    bet: '',
    rationale: '',
    leadingSignal: '',
    killCriteria: '',
  });

  const addValue = () => {
    const trimmed = newValue.trim();
    if (!trimmed) return;
    onChange({ ...data, values: [...data.values, trimmed] });
    setNewValue('');
  };

  const addNonNeg = () => {
    const trimmed = newNonNeg.trim();
    if (!trimmed) return;
    onChange({ ...data, nonNegotiables: [...data.nonNegotiables, trimmed] });
    setNewNonNeg('');
  };

  const addBet = () => {
    if (!newBet.bet.trim()) return;
    const bet: CareerBet = {
      id: `bet-${Date.now()}`,
      bet: newBet.bet.trim(),
      rationale: newBet.rationale.trim(),
      leadingSignal: newBet.leadingSignal.trim(),
      killCriteria: newBet.killCriteria.trim(),
    };
    onChange({ ...data, careerBets: [...data.careerBets, bet] });
    setNewBet({ bet: '', rationale: '', leadingSignal: '', killCriteria: '' });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      {/* Direction Statement & Horizons */}
      <div className="p-6 space-y-5">
        <div className="space-y-2">
          <label htmlFor="ns-statement" className="block text-sm font-semibold text-slate-900">
            One-Sentence Direction Statement
          </label>
          <textarea
            id="ns-statement"
            rows={2}
            value={data.statement}
            onChange={(e) => onChange({ ...data, statement: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="ns-1y" className="block text-xs font-medium text-slate-600">
              1-Year Target
            </label>
            <textarea
              id="ns-1y"
              rows={3}
              value={data.oneYearTarget}
              onChange={(e) => onChange({ ...data, oneYearTarget: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="ns-3y" className="block text-xs font-medium text-slate-600">
              3-Year Target
            </label>
            <textarea
              id="ns-3y"
              rows={3}
              value={data.threeYearTarget}
              onChange={(e) => onChange({ ...data, threeYearTarget: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="ns-10y" className="block text-xs font-medium text-slate-600">
              10-Year Direction
            </label>
            <textarea
              id="ns-10y"
              rows={3}
              value={data.tenYearDirection}
              onChange={(e) => onChange({ ...data, tenYearDirection: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Values & Non-Negotiables */}
      <div className="p-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">Core Values</h3>
          <ul className="divide-y divide-slate-100 border-t border-slate-100">
            {data.values.map((val, idx) => (
              <li key={idx} className="flex items-center justify-between gap-2 py-2 text-sm text-slate-700">
                <span>{val}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      values: data.values.filter((_, i) => i !== idx),
                    })
                  }
                  aria-label={`Remove value ${val}`}
                  className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addValue()}
              placeholder="Add value..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-blue-600 focus:outline-none"
            />
            <button
              type="button"
              onClick={addValue}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">Hard Non-Negotiables</h3>
          <ul className="divide-y divide-slate-100 border-t border-slate-100">
            {data.nonNegotiables.map((item, idx) => (
              <li key={idx} className="flex items-center justify-between gap-2 py-2 text-sm text-slate-700">
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      nonNegotiables: data.nonNegotiables.filter((_, i) => i !== idx),
                    })
                  }
                  aria-label={`Remove non-negotiable ${item}`}
                  className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newNonNeg}
              onChange={(e) => setNewNonNeg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addNonNeg()}
              placeholder="Add hard boundary..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-blue-600 focus:outline-none"
            />
            <button
              type="button"
              onClick={addNonNeg}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Explicit Tradeoff Recommendation */}
      <div className="p-6 space-y-2 bg-slate-50/60">
        <label htmlFor="ns-tradeoff" className="block text-sm font-semibold text-slate-900">
          Recommended Tradeoff Rule
        </label>
        <textarea
          id="ns-tradeoff"
          rows={3}
          value={data.tradeoffRecommendation}
          onChange={(e) => onChange({ ...data, tradeoffRecommendation: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
        />
      </div>

      {/* 2-3 Career Bets */}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Active Career Bets</h3>
            <p className="text-xs text-slate-500">
              Keep 2–3 deliberate hypotheses with explicit leading signals and kill criteria.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {data.careerBets.length} active
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Bet / Hypothesis</th>
                <th className="py-2.5 pr-4">Rationale</th>
                <th className="py-2.5 pr-4">Leading Signal</th>
                <th className="py-2.5 pr-4">Kill Criteria</th>
                <th className="py-2.5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.careerBets.map((bet) => (
                <tr key={bet.id} className="align-top hover:bg-slate-50/70">
                  <td className="py-3 pr-4 font-medium text-slate-900">{bet.bet}</td>
                  <td className="py-3 pr-4 text-slate-600">{bet.rationale}</td>
                  <td className="py-3 pr-4 text-emerald-700">{bet.leadingSignal}</td>
                  <td className="py-3 pr-4 text-amber-700">{bet.killCriteria}</td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          careerBets: data.careerBets.filter((b) => b.id !== bet.id),
                        })
                      }
                      aria-label={`Remove bet ${bet.bet}`}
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

        <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            value={newBet.bet}
            onChange={(e) => setNewBet({ ...newBet, bet: e.target.value })}
            placeholder="New career bet..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={newBet.rationale}
            onChange={(e) => setNewBet({ ...newBet, rationale: e.target.value })}
            placeholder="Why it compounds..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={newBet.leadingSignal}
            onChange={(e) => setNewBet({ ...newBet, leadingSignal: e.target.value })}
            placeholder="90-day leading signal..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={newBet.killCriteria}
            onChange={(e) => setNewBet({ ...newBet, killCriteria: e.target.value })}
            placeholder="When to pivot/kill..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addBet}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Bet
          </button>
        </div>
      </div>
    </div>
  );
};
