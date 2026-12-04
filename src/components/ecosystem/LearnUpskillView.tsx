import React, { useState } from 'react';
import { CheckSquare, ExternalLink, Plus, Search, Square, Trash2 } from 'lucide-react';
import type { ActiveSection, LearnResource, StudentSkillLevel } from '../../types/careerOs';

interface LearnUpskillViewProps {
  resources: LearnResource[];
  studentLevel: StudentSkillLevel;
  onChange: (next: LearnResource[]) => void;
  onNavigate: (section: ActiveSection) => void;
}

const LEVELS: StudentSkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export const LearnUpskillView: React.FC<LearnUpskillViewProps> = ({
  resources,
  studentLevel,
  onChange,
  onNavigate,
}) => {
  const [levelFilter, setLevelFilter] = useState<'All' | StudentSkillLevel>('All');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState<{
    topic: string;
    languageOrSkill: string;
    level: StudentSkillLevel;
    resourceTitle: string;
    provider: string;
    url: string;
    reason: string;
  }>({
    topic: '',
    languageOrSkill: '',
    level: studentLevel,
    resourceTitle: '',
    provider: '',
    url: '',
    reason: '',
  });

  const filtered = resources.filter((r) => {
    const matchesLevel = levelFilter === 'All' || r.level === levelFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.resourceTitle.toLowerCase().includes(q) ||
      r.languageOrSkill.toLowerCase().includes(q) ||
      r.topic.toLowerCase().includes(q);
    return matchesLevel && matchesQuery;
  });

  const completedCount = resources.filter((r) => r.completed).length;
  const pct = resources.length > 0 ? Math.round((completedCount / resources.length) * 100) : 0;

  const toggleCompleted = (id: string) => {
    onChange(resources.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r)));
  };

  const addResource = () => {
    if (!draft.resourceTitle.trim() || !draft.languageOrSkill.trim()) return;
    onChange([
      {
        id: `res-${Date.now()}`,
        topic: draft.topic.trim() || 'Technical Skill',
        languageOrSkill: draft.languageOrSkill.trim(),
        level: draft.level,
        resourceTitle: draft.resourceTitle.trim(),
        provider: draft.provider.trim() || 'Self-Added Free Resource',
        url: draft.url.trim() || 'https://developer.mozilla.org/',
        isFree: true,
        reason: draft.reason.trim() || 'Aligned with target career roadmap',
        completed: false,
      },
      ...resources,
    ]);
    setDraft({
      topic: '',
      languageOrSkill: '',
      level: studentLevel,
      resourceTitle: '',
      provider: '',
      url: '',
      reason: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs text-blue-700">Building Block 03 · Learn & Upskill</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            What Should I Learn?
          </h1>
          <p className="text-sm text-slate-600">
            Structured Beginner, Intermediate, and Advanced paths with free, high-signal engineering resources.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
              {completedCount} / {resources.length}
            </p>
            <p className="text-xs text-slate-500">resources completed ({pct}%)</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('skillsMap')}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            Skills & Gaps Map
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        <div className="px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-slate-50/50">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start">
            {(['All', ...LEVELS] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  levelFilter === lvl
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl === 'All' ? 'All Paths' : `${lvl} Path`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, Git, DSA..."
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-1.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Resource List */}
        <div className="divide-y divide-slate-100">
          {filtered.map((res) => (
            <div
              key={res.id}
              className="p-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between hover:bg-slate-50/60"
            >
              <div className="flex items-start gap-3.5 flex-1">
                <button
                  type="button"
                  onClick={() => toggleCompleted(res.id)}
                  aria-label={`Mark ${res.resourceTitle} completed`}
                  className="mt-0.5 text-slate-500 hover:text-blue-700 transition-colors shrink-0"
                >
                  {res.completed ? (
                    <CheckSquare className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-400" />
                  )}
                </button>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700">{res.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{res.languageOrSkill}</span>
                    <span aria-hidden="true">·</span>
                    <span>{res.provider}</span>
                    {res.isFree && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 font-medium">Free Resource</span>
                      </>
                    )}
                  </div>
                  <h2
                    className={`text-base font-semibold ${
                      res.completed ? 'line-through text-slate-400' : 'text-slate-900'
                    }`}
                  >
                    {res.resourceTitle}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{res.reason}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pl-8 sm:pl-0">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  Open Resource
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onChange(resources.filter((r) => r.id !== res.id))}
                  aria-label={`Delete ${res.resourceTitle}`}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Custom Resource */}
        <div className="p-6 space-y-3 bg-slate-50/40">
          <h3 className="text-sm font-semibold text-slate-900">Add Custom Learning Resource</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            <input
              type="text"
              value={draft.languageOrSkill}
              onChange={(e) => setDraft({ ...draft, languageOrSkill: e.target.value })}
              placeholder="Language or skill (e.g. SQL)..."
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
            <select
              value={draft.level}
              onChange={(e) =>
                setDraft({ ...draft, level: e.target.value as StudentSkillLevel })
              }
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={draft.resourceTitle}
              onChange={(e) => setDraft({ ...draft, resourceTitle: e.target.value })}
              placeholder="Course or docs title..."
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
            <input
              type="url"
              value={draft.url}
              onChange={(e) => setDraft({ ...draft, url: e.target.value })}
              placeholder="https://..."
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
            <button
              type="button"
              onClick={addResource}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              Add Resource
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
