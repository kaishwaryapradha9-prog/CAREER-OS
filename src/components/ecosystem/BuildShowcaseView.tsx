import React, { useState } from 'react';
import { Check, ExternalLink, Plus, Trash2 } from 'lucide-react';
import type { ProjectIdea, StudentProject, StudentSkillLevel } from '../../types/careerOs';

interface BuildShowcaseViewProps {
  ideas: ProjectIdea[];
  completedProjects: StudentProject[];
  onToggleAdoptIdea: (idea: ProjectIdea) => void;
  onAddCompletedProject: (proj: StudentProject) => void;
  onDeleteCompletedProject: (id: string) => void;
}

const LEVELS: StudentSkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export const BuildShowcaseView: React.FC<BuildShowcaseViewProps> = ({
  ideas,
  completedProjects,
  onToggleAdoptIdea,
  onAddCompletedProject,
  onDeleteCompletedProject,
}) => {
  const [tab, setTab] = useState<'ideas' | 'portfolio'>('ideas');
  const [levelFilter, setLevelFilter] = useState<'All' | StudentSkillLevel>('All');
  const [formError, setFormError] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    title: '',
    description: '',
    techStackText: '',
    githubUrl: '',
    liveUrl: '',
    outcome: '',
  });

  const filteredIdeas =
    levelFilter === 'All' ? ideas : ideas.filter((i) => i.difficulty === levelFilter);

  const handleSaveProject = () => {
    if (!draft.title.trim()) {
      setFormError('Please enter a project title.');
      return;
    }
    if (!draft.description.trim()) {
      setFormError('Please add a brief project description.');
      return;
    }
    setFormError(null);
    onAddCompletedProject({
      id: `proj-${Date.now()}`,
      title: draft.title.trim(),
      description: draft.description.trim(),
      techStack: draft.techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      githubUrl: draft.githubUrl.trim(),
      liveUrl: draft.liveUrl.trim(),
      outcome: draft.outcome.trim() || 'Deployed working prototype on GitHub',
      date: new Date().toISOString().slice(0, 10),
      featured: true,
    });
    setDraft({
      title: '',
      description: '',
      techStackText: '',
      githubUrl: '',
      liveUrl: '',
      outcome: '',
    });
    setTab('portfolio');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs text-blue-700">Building Block 04 · Build & Showcase</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            What Can I Create?
          </h1>
          <p className="text-sm text-slate-600">
            Pick scoped project ideas matched to your skill level and showcase completed work with GitHub links. Saving a project automatically updates your Evidence Log and Resume.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setTab('ideas')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === 'ideas' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Project Ideas ({ideas.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('portfolio')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === 'portfolio'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            My Portfolio ({completedProjects.length})
          </button>
        </div>
      </div>

      {tab === 'ideas' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 w-fit">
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
                {lvl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredIdeas.map((idea) => (
              <div
                key={idea.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700">{idea.difficulty}</span>
                    <span className="font-mono tabular-nums">~{idea.estimatedHours} hrs</span>
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900">{idea.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{idea.description}</p>

                  <div className="space-y-1.5 pt-1">
                    <p className="text-xs font-semibold text-slate-500">Learning Objectives</p>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {idea.objectives.map((obj, idx) => (
                        <li key={idx}>
                          <span className="font-mono text-slate-400 mr-1.5">0{idx + 1}.</span>
                          {obj}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">Required Tech: </span>
                    {idea.techStack.join(' · ')}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onToggleAdoptIdea(idea)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      idea.adopted
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-blue-700 text-white hover:bg-blue-800'
                    }`}
                  >
                    {idea.adopted ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Added to Roadmap
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Adopt Project into Roadmap
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDraft({
                        title: idea.title,
                        description: idea.description,
                        techStackText: idea.techStack.join(', '),
                        githubUrl: '',
                        liveUrl: '',
                        outcome: '',
                      });
                      setTab('portfolio');
                    }}
                    className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Log as Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'portfolio' && (
        <div className="space-y-6">
          {/* Add Completed Project Form */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              Record a Completed Project or Hackathon Build
            </h2>

            {formError && (
              <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {formError}
              </p>
            )}

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="Project title *"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
              <input
                type="text"
                value={draft.techStackText}
                onChange={(e) => setDraft({ ...draft, techStackText: e.target.value })}
                placeholder="Technologies used (comma-separated, e.g. React, Python, SQL)"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
              <input
                type="url"
                value={draft.githubUrl}
                onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
                placeholder="GitHub repository URL (https://github.com/...)"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
              <input
                type="url"
                value={draft.liveUrl}
                onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value })}
                placeholder="Live demo URL (optional)"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <textarea
              rows={2}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              placeholder="What problem does it solve and how does it work? *"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={draft.outcome}
                onChange={(e) => setDraft({ ...draft, outcome: e.target.value })}
                placeholder="Outcome or achievement (e.g. Used by 30 students, or Finalist at Campus Hack)"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveProject}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="h-4 w-4" />
                Publish to Portfolio
              </button>
            </div>
          </div>

          {/* Portfolio Showcase */}
          {completedProjects.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-medium text-slate-900">Your portfolio showcase is empty.</p>
              <p className="text-xs text-slate-500">
                Switch to Project Ideas to adopt a beginner build, or record an existing class project above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {completedProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {proj.date}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteCompletedProject(proj.id)}
                        aria-label={`Remove ${proj.title}`}
                        className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">{proj.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{proj.description}</p>
                    <p className="text-xs font-medium text-emerald-700">{proj.outcome}</p>
                    {proj.techStack.length > 0 && (
                      <p className="text-xs text-slate-500">{proj.techStack.join(' · ')}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline"
                      >
                        GitHub Repo
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:underline"
                      >
                        Live Demo
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
