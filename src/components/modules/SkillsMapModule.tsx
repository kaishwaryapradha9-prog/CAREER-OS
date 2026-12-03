import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { SkillItem } from '../../types/careerOs';

interface SkillsMapData {
  compoundingAdvantages: string[];
  priorityGaps: string[];
  skills: SkillItem[];
}

interface SkillsMapModuleProps {
  data: SkillsMapData;
  onChange: (next: SkillsMapData) => void;
}

const CATEGORIES: SkillItem['category'][] = [
  'Compounding Advantage',
  'Bridge Priority',
  'Maintain',
  'Ignore',
];

export const SkillsMapModule: React.FC<SkillsMapModuleProps> = ({ data, onChange }) => {
  const [filterCat, setFilterCat] = useState<'All' | SkillItem['category']>('All');
  const [newSkill, setNewSkill] = useState<{
    skill: string;
    strength: number;
    marketDemand: number;
    category: SkillItem['category'];
    actionNote: string;
  }>({
    skill: '',
    strength: 3,
    marketDemand: 4,
    category: 'Bridge Priority',
    actionNote: '',
  });

  const filtered =
    filterCat === 'All' ? data.skills : data.skills.filter((s) => s.category === filterCat);

  const updateSkill = (id: string, patch: Partial<SkillItem>) => {
    onChange({
      ...data,
      skills: data.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  };

  const addSkill = () => {
    if (!newSkill.skill.trim()) return;
    onChange({
      ...data,
      skills: [
        ...data.skills,
        {
          id: `skill-${Date.now()}`,
          ...newSkill,
          skill: newSkill.skill.trim(),
          actionNote: newSkill.actionNote.trim(),
        },
      ],
    });
    setNewSkill({
      skill: '',
      strength: 3,
      marketDemand: 4,
      category: 'Bridge Priority',
      actionNote: '',
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      {/* Compounding Advantages & Priority Gaps */}
      <div className="p-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-900">1–2 Compounding Advantages</h3>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {data.compoundingAdvantages.map((adv, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-xs text-blue-700 mt-0.5 tabular-nums">0{idx + 1}.</span>
                <span>{adv}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-900">Gaps That Matter Most</h3>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {data.priorityGaps.map((gap, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-xs text-amber-700 mt-0.5 tabular-nums">0{idx + 1}.</span>
                <span>{gap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Filter bar */}
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 bg-slate-50/50">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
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
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {filtered.length} skills shown
        </span>
      </div>

      {/* Table */}
      <div className="p-6 space-y-5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Skill / Capability</th>
                <th className="py-2.5 pr-4 text-right">Strength (1–5)</th>
                <th className="py-2.5 pr-4 text-right">Demand (1–5)</th>
                <th className="py-2.5 pr-4 text-right">Gap</th>
                <th className="py-2.5 pr-4">Classification</th>
                <th className="py-2.5 pr-4">Action Note</th>
                <th className="py-2.5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((item) => {
                const gap = item.marketDemand - item.strength;
                return (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-medium text-slate-900">{item.skill}</td>
                    <td className="py-3 pr-4 text-right">
                      <select
                        aria-label={`Strength for ${item.skill}`}
                        value={item.strength}
                        onChange={(e) =>
                          updateSkill(item.id, { strength: Number(e.target.value) })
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
                    <td className="py-3 pr-4 text-right">
                      <select
                        aria-label={`Market demand for ${item.skill}`}
                        value={item.marketDemand}
                        onChange={(e) =>
                          updateSkill(item.id, { marketDemand: Number(e.target.value) })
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
                    <td
                      className={`py-3 pr-4 text-right font-mono text-xs tabular-nums ${
                        gap >= 2
                          ? 'text-amber-700 font-semibold'
                          : gap <= -1
                          ? 'text-emerald-700'
                          : 'text-slate-600'
                      }`}
                    >
                      {gap > 0 ? `+${gap} gap` : gap < 0 ? `${gap} surplus` : '0 aligned'}
                    </td>
                    <td className="py-3 pr-4">
                      <select
                        aria-label={`Category for ${item.skill}`}
                        value={item.category}
                        onChange={(e) =>
                          updateSkill(item.id, {
                            category: e.target.value as SkillItem['category'],
                          })
                        }
                        className="text-xs rounded border border-slate-300 bg-white px-2 py-1 text-slate-700"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 pr-4">
                      <input
                        type="text"
                        value={item.actionNote}
                        onChange={(e) => updateSkill(item.id, { actionNote: e.target.value })}
                        className="w-full min-w-[180px] rounded border border-transparent hover:border-slate-300 focus:border-blue-600 focus:outline-none px-2 py-1 text-sm text-slate-700"
                      />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            skills: data.skills.filter((s) => s.id !== item.id),
                          })
                        }
                        aria-label={`Delete ${item.skill}`}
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

        {/* Add row */}
        <div className="grid grid-cols-1 gap-2.5 pt-2 border-t border-slate-100 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            value={newSkill.skill}
            onChange={(e) => setNewSkill({ ...newSkill, skill: e.target.value })}
            placeholder="Skill name..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none lg:col-span-2"
          />
          <select
            value={newSkill.strength}
            onChange={(e) => setNewSkill({ ...newSkill, strength: Number(e.target.value) })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                Strength: {n}
              </option>
            ))}
          </select>
          <select
            value={newSkill.marketDemand}
            onChange={(e) =>
              setNewSkill({ ...newSkill, marketDemand: Number(e.target.value) })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                Demand: {n}
              </option>
            ))}
          </select>
          <select
            value={newSkill.category}
            onChange={(e) =>
              setNewSkill({
                ...newSkill,
                category: e.target.value as SkillItem['category'],
              })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addSkill}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Skill
          </button>
        </div>
      </div>
    </div>
  );
};
