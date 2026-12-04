import React, { useState } from 'react';
import { CheckSquare, Plus, Square, Trash2 } from 'lucide-react';
import type {
  ActiveSection,
  InternshipPrepData,
  OpportunityItem,
  PrepTopic,
} from '../../types/careerOs';

interface InternshipPrepViewProps {
  data: InternshipPrepData;
  pipeline: OpportunityItem[];
  onChange: (next: InternshipPrepData) => void;
  onNavigate: (section: ActiveSection) => void;
}

const CATEGORIES: PrepTopic['category'][] = [
  'DSA & Problem Solving',
  'Core CS',
  'Web & Systems',
  'Aptitude & Reasoning',
  'Communication',
];

export const InternshipPrepView: React.FC<InternshipPrepViewProps> = ({
  data,
  pipeline,
  onChange,
  onNavigate,
}) => {
  const [catFilter, setCatFilter] = useState<'All' | PrepTopic['category']>('All');
  const [draft, setDraft] = useState<{
    topic: string;
    category: PrepTopic['category'];
    nextDrill: string;
  }>({
    topic: '',
    category: 'DSA & Problem Solving',
    nextDrill: '',
  });

  const filteredTopics =
    catFilter === 'All'
      ? data.technicalTopics
      : data.technicalTopics.filter((t) => t.category === catFilter);

  const doneCount = data.technicalTopics.filter((t) => t.done).length;
  const pct =
    data.technicalTopics.length > 0
      ? Math.round((doneCount / data.technicalTopics.length) * 100)
      : 0;

  const internshipApplications = pipeline.filter(
    (p) => p.type === 'Internship' || p.type === 'Program'
  );

  const addTopic = () => {
    if (!draft.topic.trim()) return;
    onChange({
      ...data,
      technicalTopics: [
        ...data.technicalTopics,
        {
          id: `prep-${Date.now()}`,
          topic: draft.topic.trim(),
          category: draft.category,
          mastery: 1,
          nextDrill: draft.nextDrill.trim() || 'Practice 3 focused problems or mock questions',
          done: false,
        },
      ],
    });
    setDraft({ topic: '', category: 'DSA & Problem Solving', nextDrill: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs text-blue-700">
            Building Block 07 · Internships & Jobs
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            How Do I Get Selected?
          </h1>
          <p className="text-sm text-slate-600">
            Technical interview mastery, aptitude & communication practice, resume check, and internship application tracker.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('identity')}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            Improve Resume
          </button>
          <button
            type="button"
            onClick={() => onNavigate('opportunities')}
            className="px-3.5 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            Browse Internships
          </button>
        </div>
      </div>

      {/* Readiness Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Interview Topics Mastered</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {doneCount} / {data.technicalTopics.length} ({pct}%)
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">4-Week Prep Sprint Tasks</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {data.prepSchedule.filter((s) => s.done).length} / {data.prepSchedule.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-slate-500">Tracked Internships & Programs</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {internshipApplications.length}
          </p>
        </div>
      </div>

      {/* Technical, Aptitude & Communication Tracker */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(['All', ...CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  catFilter === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {filteredTopics.length} topics
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">Done</th>
                  <th className="py-2.5 pr-4">Topic</th>
                  <th className="py-2.5 pr-4">Area</th>
                  <th className="py-2.5 pr-4 text-right">Mastery (1–5)</th>
                  <th className="py-2.5 pr-4">Next Practice Drill</th>
                  <th className="py-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredTopics.map((topic) => (
                  <tr key={topic.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            technicalTopics: data.technicalTopics.map((t) =>
                              t.id === topic.id ? { ...t, done: !t.done } : t
                            ),
                          })
                        }
                        aria-label={`Toggle ${topic.topic}`}
                        className="text-slate-500 hover:text-blue-700"
                      >
                        {topic.done ? (
                          <CheckSquare className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-400" />
                        )}
                      </button>
                    </td>
                    <td
                      className={`py-3 pr-4 font-medium ${
                        topic.done ? 'line-through text-slate-400' : 'text-slate-900'
                      }`}
                    >
                      {topic.topic}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">
                      {topic.category}
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <select
                        aria-label={`Mastery for ${topic.topic}`}
                        value={topic.mastery}
                        onChange={(e) =>
                          onChange({
                            ...data,
                            technicalTopics: data.technicalTopics.map((t) =>
                              t.id === topic.id
                                ? { ...t, mastery: Number(e.target.value) }
                                : t
                            ),
                          })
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
                    <td className="py-3 pr-4 text-slate-600">{topic.nextDrill}</td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...data,
                            technicalTopics: data.technicalTopics.filter(
                              (t) => t.id !== topic.id
                            ),
                          })
                        }
                        aria-label={`Delete ${topic.topic}`}
                        className="p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-2.5 pt-2 border-t border-slate-100 sm:grid-cols-2 lg:grid-cols-4">
            <input
              type="text"
              value={draft.topic}
              onChange={(e) => setDraft({ ...draft, topic: e.target.value })}
              placeholder="Topic (e.g. Trees, OOP, Mock Pitch)..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={draft.category}
              onChange={(e) =>
                setDraft({ ...draft, category: e.target.value as PrepTopic['category'] })
              }
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={draft.nextDrill}
              onChange={(e) => setDraft({ ...draft, nextDrill: e.target.value })}
              placeholder="Next practice drill..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={addTopic}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              Add Prep Topic
            </button>
          </div>
        </div>
      </div>

      {/* 4-Week Prep Plan + Resume Guidance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            4-Week Interview Preparation Plan
          </h2>
          <ul className="space-y-2.5">
            {data.prepSchedule.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      prepSchedule: data.prepSchedule.map((s) =>
                        s.id === item.id ? { ...s, done: !s.done } : s
                      ),
                    })
                  }
                  className={`w-full flex items-start gap-3 text-left p-3 rounded-lg border transition-colors ${
                    item.done
                      ? 'bg-emerald-50/50 border-emerald-200 text-slate-500 line-through'
                      : 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100/70'
                  }`}
                >
                  {item.done ? (
                    <CheckSquare className="h-4 w-4 mt-0.5 shrink-0 text-emerald-600" />
                  ) : (
                    <Square className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" />
                  )}
                  <div className="text-sm">
                    <p className="font-semibold">
                      <span className="font-mono text-xs text-blue-700 mr-2">{item.weekLabel}</span>
                      {item.focus}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">{item.task}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            Resume & Application Improvement Notes
          </h2>
          <textarea
            rows={4}
            value={data.resumeNotes}
            onChange={(e) => onChange({ ...data, resumeNotes: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          />

          <div className="border-t border-slate-100 pt-4 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-500">
                Active Internships & Early Programs
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('opportunityPipeline')}
                className="text-xs font-medium text-blue-700 hover:underline"
              >
                Open Full Pipeline
              </button>
            </div>
            {internshipApplications.length === 0 ? (
              <p className="text-xs text-slate-500">
                No internships tracked yet—add early-career programs from the Opportunities block.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 text-sm">
                {internshipApplications.map((app) => (
                  <li key={app.id} className="py-2 flex items-center justify-between gap-3">
                    <span className="font-medium text-slate-900 truncate">{app.name}</span>
                    <span className="font-mono text-xs text-slate-600 shrink-0">{app.stage}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
