import React, { useEffect, useState } from 'react';
import { CheckSquare, Play, Pause, RotateCcw, Square } from 'lucide-react';
import type { ModuleGuidance } from '../types/careerOs';

export type ModuleViewMode = 'template' | 'example' | 'mvp';

interface ModuleScaffoldProps {
  indexLabel: string;
  title: string;
  subtitle: string;
  guidance: ModuleGuidance;
  children: React.ReactNode;
}

export const ModuleScaffold: React.FC<ModuleScaffoldProps> = ({
  indexLabel,
  title,
  subtitle,
  guidance,
  children,
}) => {
  const [viewMode, setViewMode] = useState<ModuleViewMode>('template');
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const totalSeconds = Math.min(30, Math.max(5, guidance.mvpTimeMinutes || 20)) * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setViewMode('template');
    setCheckedSteps({});
    const initialSecs = Math.min(30, Math.max(5, guidance.mvpTimeMinutes || 20)) * 60;
    setSecondsLeft(initialSecs);
    setTimerRunning(false);
  }, [title, guidance.mvpTimeMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1 max-w-2xl">
          <p className="font-mono text-xs text-slate-500">{indexLabel}</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
          <p className="text-sm text-slate-600">{subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label={`${title} views`}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start sm:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'template'}
            onClick={() => setViewMode('template')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'template'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Interactive Template
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'example'}
            onClick={() => setViewMode('example')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'example'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tailored Example
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'mvp'}
            onClick={() => setViewMode('mvp')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'mvp'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {guidance.mvpTimeMinutes}-Min MVP
          </button>
        </div>
      </div>

      {viewMode === 'template' && <div>{children}</div>}

      {viewMode === 'example' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="space-y-1.5 border-b border-slate-100 pb-4">
            <h2 className="text-base font-semibold text-slate-900">
              Filled-In Example for Your Situation
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {guidance.exampleSummary}
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {guidance.exampleItems.map((item, idx) => (
              <div key={idx} className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4">
                <div className="sm:col-span-4 text-sm font-medium text-slate-900">
                  {item.label}
                </div>
                <div className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'mvp' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900">
                Start Today in Under {guidance.mvpTimeMinutes} Minutes
              </h2>
              <p className="text-sm text-slate-600">
                Complete only these minimum steps right now—skip perfection and get the first version live.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums px-3 py-1.5 bg-slate-100 rounded-lg">
                {mins}:{secs}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'Pause' : 'Start Timer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(totalSeconds);
                }}
                aria-label="Reset timer"
                className="p-2 text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <ol className="space-y-3">
            {guidance.mvpSteps.map((step, idx) => {
              const checked = !!checkedSteps[idx];
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() =>
                      setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className={`w-full flex items-start gap-3 text-left p-3.5 rounded-lg border transition-colors ${
                      checked
                        ? 'bg-emerald-50/50 border-emerald-200 text-slate-500 line-through'
                        : 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100/70'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-4 w-4 mt-0.5 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" />
                    )}
                    <span className="text-sm leading-relaxed">
                      <span className="font-mono text-xs text-slate-400 mr-2">0{idx + 1}.</span>
                      {step}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
};
