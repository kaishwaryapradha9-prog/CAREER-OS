import React, { useEffect, useState } from 'react';
import { Check, Pause, Play, RotateCcw, Trash2 } from 'lucide-react';
import type { ReviewCadenceConfig, ReviewEntry } from '../../types/careerOs';

interface ReviewCadenceModuleProps {
  data: ReviewCadenceConfig;
  onChange: (next: ReviewCadenceConfig) => void;
}

type CadenceMode = ReviewEntry['cadence'];

const CADENCE_SECONDS: Record<CadenceMode, number> = {
  'Weekly (15m)': 15 * 60,
  'Monthly (1h)': 60 * 60,
  'Quarterly (Half-Day)': 240 * 60,
};

export const ReviewCadenceModule: React.FC<ReviewCadenceModuleProps> = ({ data, onChange }) => {
  const [cadence, setCadence] = useState<CadenceMode>('Weekly (15m)');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(CADENCE_SECONDS['Weekly (15m)']);
  const [running, setRunning] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const questions =
    cadence === 'Weekly (15m)'
      ? data.weeklyQuestions
      : cadence === 'Monthly (1h)'
      ? data.monthlyQuestions
      : data.quarterlyQuestions;

  useEffect(() => {
    setRunning(false);
    setSecondsLeft(CADENCE_SECONDS[cadence]);
    setAnswers({});
  }, [cadence]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const hrs = Math.floor(secondsLeft / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const formattedTime =
    hrs > 0
      ? `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const saveReview = () => {
    const hasAny = questions.some((q) => (answers[q] || '').trim().length > 0);
    if (!hasAny) return;
    const entry: ReviewEntry = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      cadence,
      answers: { ...answers },
    };
    onChange({
      ...data,
      entries: [entry, ...data.entries],
    });
    setAnswers({});
    setRunning(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {/* Cadence selector + built-in review timer */}
        <div className="p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-slate-50/50">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start">
            {(['Weekly (15m)', 'Monthly (1h)', 'Quarterly (Half-Day)'] as CadenceMode[]).map(
              (mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setCadence(mode)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    cadence === mode
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums px-3 py-1.5 bg-white border border-slate-200 rounded-lg">
              {formattedTime}
            </span>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {running ? 'Pause' : 'Start Session'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(CADENCE_SECONDS[cadence]);
              }}
              aria-label="Reset session timer"
              className="p-2 text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Questions */}
        <div className="p-6 space-y-5">
          {questions.map((question, idx) => (
            <div key={idx} className="space-y-2">
              <label
                htmlFor={`rev-q-${idx}`}
                className="block text-sm font-medium text-slate-900"
              >
                <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">
                  0{idx + 1}.
                </span>
                {question}
              </label>
              <textarea
                id={`rev-q-${idx}`}
                rows={2}
                value={answers[question] || ''}
                onChange={(e) => setAnswers({ ...answers, [question]: e.target.value })}
                placeholder="Write a crisp, honest note—1 to 3 sentences is enough..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          ))}

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-emerald-700 font-medium">
              {savedNotice ? 'Review entry saved to your log.' : ''}
            </span>
            <button
              type="button"
              onClick={saveReview}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Check className="h-4 w-4" />
              Save {cadence} Entry
            </button>
          </div>
        </div>
      </div>

      {/* Saved Review Log */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">Completed Review Log</h3>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {data.entries.length} logged
          </span>
        </div>

        {data.entries.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">
            No reviews logged yet. Run your first 15-minute check-in above and save it here.
          </p>
        ) : (
          <div className="divide-y divide-slate-200">
            {data.entries.map((entry) => (
              <div key={entry.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <span className="font-mono tabular-nums font-medium text-slate-900">
                      {entry.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.cadence}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        entries: data.entries.filter((item) => item.id !== entry.id),
                      })
                    }
                    aria-label="Delete review entry"
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <dl className="space-y-2 text-sm">
                  {Object.entries(entry.answers).map(([q, a]) =>
                    a.trim() ? (
                      <div key={q}>
                        <dt className="text-xs font-medium text-slate-500">{q}</dt>
                        <dd className="text-slate-800 mt-0.5">{a}</dd>
                      </div>
                    ) : null
                  )}
                </dl>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
