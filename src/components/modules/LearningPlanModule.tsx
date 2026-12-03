import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { LearningGoal } from '../../types/careerOs';

interface LearningPlanData {
  quarterTheme: string;
  goals: LearningGoal[];
}

interface LearningPlanModuleProps {
  data: LearningPlanData;
  onChange: (next: LearningPlanData) => void;
}

const STATUSES: LearningGoal['status'][] = ['Not Started', 'In Progress', 'Shipped'];

export const LearningPlanModule: React.FC<LearningPlanModuleProps> = ({ data, onChange }) => {
  const [draft, setDraft] = useState({
    skillGoal: '',
    whyItMatters: '',
    practiceProject: '',
    proofArtifact: '',
    targetDay: 'Day 45',
  });

  const addGoal = () => {
    if (!draft.skillGoal.trim()) return;
    onChange({
      ...data,
      goals: [
        ...data.goals,
        {
          id: `learn-${Date.now()}`,
          skillGoal: draft.skillGoal.trim(),
          whyItMatters: draft.whyItMatters.trim(),
          practiceProject: draft.practiceProject.trim(),
          proofArtifact: draft.proofArtifact.trim(),
          targetDay: draft.targetDay.trim() || 'Day 60',
          status: 'Not Started',
        },
      ],
    });
    setDraft({
      skillGoal: '',
      whyItMatters: '',
      practiceProject: '',
      proofArtifact: '',
      targetDay: 'Day 60',
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      <div className="p-6 space-y-2">
        <label htmlFor="quarter-theme" className="block text-sm font-semibold text-slate-900">
          90-Day Quarter Theme
        </label>
        <input
          id="quarter-theme"
          type="text"
          value={data.quarterTheme}
          onChange={(e) => onChange({ ...data, quarterTheme: e.target.value })}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
        <p className="text-xs text-slate-500">
          Rule of thumb: cap at 2–3 goals per 90 days. Passive courses without a shipped proof artifact do not count.
        </p>
      </div>

      <div className="p-6 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Focused Skill Goal</th>
                <th className="py-2.5 pr-4">Practice Project</th>
                <th className="py-2.5 pr-4">Proof Artifact</th>
                <th className="py-2.5 pr-4">Target</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.goals.map((g) => (
                <tr key={g.id} className="align-top hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-slate-900">{g.skillGoal}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{g.whyItMatters}</p>
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{g.practiceProject}</td>
                  <td className="py-3 pr-4 text-slate-700">{g.proofArtifact}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                    {g.targetDay}
                  </td>
                  <td className="py-3 pr-4">
                    <select
                      aria-label={`Status for ${g.skillGoal}`}
                      value={g.status}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          goals: data.goals.map((item) =>
                            item.id === g.id
                              ? { ...item, status: e.target.value as LearningGoal['status'] }
                              : item
                          ),
                        })
                      }
                      className="text-xs rounded border border-slate-300 bg-white px-2 py-1 text-slate-800"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          goals: data.goals.filter((item) => item.id !== g.id),
                        })
                      }
                      aria-label={`Remove ${g.skillGoal}`}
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

        <div className="grid grid-cols-1 gap-2.5 pt-3 border-t border-slate-100 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            value={draft.skillGoal}
            onChange={(e) => setDraft({ ...draft, skillGoal: e.target.value })}
            placeholder="Skill goal..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={draft.practiceProject}
            onChange={(e) => setDraft({ ...draft, practiceProject: e.target.value })}
            placeholder="Hands-on practice project..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={draft.proofArtifact}
            onChange={(e) => setDraft({ ...draft, proofArtifact: e.target.value })}
            placeholder="How you will prove it..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={draft.targetDay}
            onChange={(e) => setDraft({ ...draft, targetDay: e.target.value })}
            placeholder="e.g. Day 45"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addGoal}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Goal
          </button>
        </div>
      </div>
    </div>
  );
};
