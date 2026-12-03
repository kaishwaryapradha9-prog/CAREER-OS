import React from 'react';
import { CheckSquare, Square } from 'lucide-react';
import type { AbandonmentGuardrail, LaunchWeek } from '../types/careerOs';

interface LaunchPlanViewProps {
  launchPlan: LaunchWeek[];
  onChange: (next: LaunchWeek[]) => void;
}

export const LaunchPlanView: React.FC<LaunchPlanViewProps> = ({ launchPlan, onChange }) => {
  const toggleTask = (weekNum: number, taskId: string) => {
    onChange(
      launchPlan.map((week) =>
        week.week === weekNum
          ? {
              ...week,
              tasks: week.tasks.map((t) =>
                t.id === taskId ? { ...t, done: !t.done } : t
              ),
            }
          : week
      )
    );
  };

  const totalTasks = launchPlan.reduce((sum, w) => sum + w.tasks.length, 0);
  const doneTasks = launchPlan.reduce(
    (sum, w) => sum + w.tasks.filter((t) => t.done).length,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs text-slate-500">Rollout Schedule</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            30-Day Launch Plan
          </h1>
          <p className="text-sm text-slate-600">
            Week-by-week sequence calibrated to your stated time constraints so the system sticks.
          </p>
        </div>
        <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
          {doneTasks} / {totalTasks} completed
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {launchPlan.map((week) => {
          const weekDone = week.tasks.filter((t) => t.done).length;
          return (
            <div
              key={week.week}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
                <div>
                  <p className="font-mono text-xs text-blue-700 tabular-nums">
                    Week {week.week}
                  </p>
                  <h2 className="text-base font-semibold text-slate-900">{week.title}</h2>
                  <p className="text-xs text-slate-600 mt-1">{week.focus}</p>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                  {weekDone}/{week.tasks.length}
                </span>
              </div>

              <ul className="space-y-2.5">
                {week.tasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => toggleTask(week.week, task.id)}
                      className={`w-full flex items-start gap-3 text-left text-sm p-2.5 rounded-lg transition-colors ${
                        task.done
                          ? 'text-slate-400 line-through bg-slate-50'
                          : 'text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {task.done ? (
                        <CheckSquare className="h-4 w-4 mt-0.5 shrink-0 text-emerald-600" />
                      ) : (
                        <Square className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" />
                      )}
                      <span>{task.text}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface GuardrailsViewProps {
  guardrails: AbandonmentGuardrail[];
}

export const GuardrailsView: React.FC<GuardrailsViewProps> = ({ guardrails }) => {
  return (
    <div className="space-y-6">
      <div className="space-y-1 border-b border-slate-200 pb-5">
        <p className="font-mono text-xs text-slate-500">System Resilience</p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Why People Abandon Career Systems & How to Avoid It
        </h1>
        <p className="text-sm text-slate-600">
          Tailored failure modes based on your constraints and current bottleneck, paired with concrete counter-rules.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {guardrails.map((item, idx) => (
          <div
            key={item.id}
            className="p-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-4 space-y-1">
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                0{idx + 1}
              </span>
              <h2 className="text-base font-semibold text-slate-900">{item.failureMode}</h2>
            </div>
            <div className="lg:col-span-4 space-y-1">
              <p className="text-xs font-medium text-slate-500">Why It Happens</p>
              <p className="text-sm text-slate-700 leading-relaxed">{item.whyItHappens}</p>
            </div>
            <div className="lg:col-span-4 space-y-1">
              <p className="text-xs font-medium text-emerald-700">Counter-Rule</p>
              <p className="text-sm font-medium text-slate-900 leading-relaxed">
                {item.counterRule}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
