import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { LearningGoal, StudentSkillLevel } from '../../types/careerOs';

interface LearningPlanData {
  quarterTheme: string;
  goals: LearningGoal[];
}

interface LearningPlanModuleProps {
  data: LearningPlanData;
  onChange: (next: LearningPlanData) => void;
}

const STATUSES: LearningGoal['status'][] = ['Not Started', 'In Progress', 'Shipped'];
const TIMEFRAMES: LearningGoal['timeframe'][] = ['Weekly', 'Monthly', 'Semester'];
const LEVELS: StudentSkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export const LearningPlanModule: React.FC<LearningPlanModuleProps> = ({ data, onChange }) => {
  const [timeframeFilter, setTimeframeFilter] = useState<'All' | LearningGoal['timeframe']>('All');
  const [draft, setDraft] = useState<{
    skillGoal: string;
    whyItMatters: string;
    practiceProject: string;
    proofArtifact: string;
    targetDay: string;
    timeframe: LearningGoal['timeframe'];
    level: StudentSkillLevel;
  }>({
    skillGoal: '',
    whyItMatters: '',
    practiceProject: '',
    proofArtifact: '',
    targetDay: 'Week 3',
    timeframe: 'Weekly',
    level: 'Beginner',
  });

  const filtered =
    timeframeFilter === 'All'
      ? data.goals
      : data.goals.filter((g) => g.timeframe === timeframeFilter);

  const shippedCount = data.goals.filter((g) => g.status === 'Shipped').length;
  const inProgressCount = data.goals.filter((g) => g.status === 'In Progress').length;
  const pct = data.goals.length > 0 ? Math.round((shippedCount / data.goals.length) * 100) : 0;

  let adaptiveAdvice =
    'Start with one Weekly beginner milestone and keep scope small enough to finish by Sunday.';
  if (shippedCount > 0 && shippedCount === data.goals.length) {
    adaptiveAdvice =
      'All current milestones are shipped. Add a Monthly or Semester Intermediate goal—or pick a Build & Showcase project next.';
  } else if (inProgressCount >= 3) {
    adaptiveAdvice =
      'You have 3+ goals active at once. Pause new additions and finish one Proof Artifact before starting another.';
  } else if (shippedCount >= 1) {
    adaptiveAdvice =
      'Great momentum. Record your shipped proof artifact in Evidence Log and apply it inside a beginner project.';
  }

  const addGoal = () => {
    if (!draft.skillGoal.trim()) return;
    onChange({
      ...data,
      goals: [
        ...data.goals,
        {
          id: `learn-${Date.now()}`,
          skillGoal: draft.skillGoal.trim(),
          whyItMatters: draft.whyItMatters.trim() || 'Builds core engineering readiness',
          practiceProject: draft.practiceProject.trim() || 'Mini practice build',
          proofArtifact: draft.proofArtifact.trim() || 'GitHub repo link',
          targetDay: draft.targetDay.trim() || 'Month 1',
          timeframe: draft.timeframe,
          level: draft.level,
          status: 'Not Started',
        },
      ],
    });
    setDraft({
      skillGoal: '',
      whyItMatters: '',
      practiceProject: '',
      proofArtifact: '',
      targetDay: 'Week 4',
      timeframe: 'Weekly',
      level: 'Beginner',
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      {/* Progress & Adaptive Recommendation */}
      <div className="p-6 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 flex-1">
            <label htmlFor="quarter-theme" className="block text-sm font-semibold text-slate-900">
              Current Semester / 90-Day Roadmap Theme
            </label>
            <input
              id="quarter-theme"
              type="text"
              value={data.quarterTheme}
              onChange={(e) => onChange({ ...data, quarterTheme: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="text-left sm:text-right shrink-0">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {shippedCount} / {data.goals.length}
            </p>
            <p className="text-xs text-slate-500">milestones shipped ({pct}%)</p>
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-blue-700 transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>

        <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
          <span className="font-semibold text-slate-900">Adaptive Next Step: </span>
          {adaptiveAdvice}
        </p>
      </div>

      {/* Timeframe filter */}
      <div className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {(['All', ...TIMEFRAMES] as const).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframeFilter(tf)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                timeframeFilter === tf
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tf === 'All' ? 'All Horizons' : `${tf} Milestones`}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {filtered.length} milestones
        </span>
      </div>

      {/* Goals table */}
      <div className="p-6 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Milestone</th>
                <th className="py-2.5 pr-4">Horizon</th>
                <th className="py-2.5 pr-4">Level</th>
                <th className="py-2.5 pr-4">Practice Project</th>
                <th className="py-2.5 pr-4">Proof Artifact</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((g) => (
                <tr key={g.id} className="align-top hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-slate-900">{g.skillGoal}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{g.whyItMatters}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">
                    {g.timeframe} · <span className="font-mono tabular-nums">{g.targetDay}</span>
                  </td>
                  <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">{g.level}</td>
                  <td className="py-3 pr-4 text-slate-700">{g.practiceProject}</td>
                  <td className="py-3 pr-4 text-slate-700">{g.proofArtifact}</td>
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

        {/* Add milestone */}
        <div className="grid grid-cols-1 gap-2.5 pt-3 border-t border-slate-100 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            value={draft.skillGoal}
            onChange={(e) => setDraft({ ...draft, skillGoal: e.target.value })}
            placeholder="Skill milestone..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none lg:col-span-2"
          />
          <select
            value={draft.timeframe}
            onChange={(e) =>
              setDraft({ ...draft, timeframe: e.target.value as LearningGoal['timeframe'] })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {TIMEFRAMES.map((tf) => (
              <option key={tf} value={tf}>
                {tf}
              </option>
            ))}
          </select>
          <select
            value={draft.level}
            onChange={(e) =>
              setDraft({ ...draft, level: e.target.value as StudentSkillLevel })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={draft.practiceProject}
            onChange={(e) => setDraft({ ...draft, practiceProject: e.target.value })}
            placeholder="Practice project..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addGoal}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Milestone
          </button>
        </div>
      </div>
    </div>
  );
};
