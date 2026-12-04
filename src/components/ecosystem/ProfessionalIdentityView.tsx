import React, { useState } from 'react';
import { CheckSquare, Copy, Loader2, Plus, Sparkles, Square, Trash2 } from 'lucide-react';
import type {
  IntakeProfile,
  ProfessionalIdentityData,
  SkillItem,
  StudentProject,
} from '../../types/careerOs';

interface ProfessionalIdentityViewProps {
  profile: IntakeProfile;
  identity: ProfessionalIdentityData;
  skills: SkillItem[];
  completedProjects: StudentProject[];
  onChange: (next: ProfessionalIdentityData) => void;
}

interface AiReviewResult {
  improvedHeadline: string;
  improvedSummary: string;
  bulletSuggestions: string[];
  atsTips: string[];
}

export const ProfessionalIdentityView: React.FC<ProfessionalIdentityViewProps> = ({
  profile,
  identity,
  skills,
  completedProjects,
  onChange,
}) => {
  const [tab, setTab] = useState<'resume' | 'linkedin' | 'github'>('resume');
  const [newBullet, setNewBullet] = useState({ sourceTitle: '', bullet: '' });
  const [copiedResume, setCopiedResume] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [aiReview, setAiReview] = useState<AiReviewResult | null>(null);

  const liDone = identity.linkedinChecklist.filter((i) => i.done).length;
  const ghDone = identity.githubChecklist.filter((i) => i.done).length;

  const handleAiReview = async () => {
    setIsReviewing(true);
    setReviewError(null);
    try {
      const res = await fetch('/api/identity/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, identity, completedProjects }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not run AI identity review.');
      }
      setAiReview(data as AiReviewResult);
    } catch (err: unknown) {
      setReviewError(err instanceof Error ? err.message : 'AI review failed.');
    } finally {
      setIsReviewing(false);
    }
  };

  const buildResumeMarkdown = () => {
    const lines: string[] = [];
    lines.push(`# ${profile.studentName || 'Student Name'}`);
    lines.push(`${identity.headline}`);
    lines.push('');
    lines.push('## Education');
    lines.push(`- ${identity.educationLine}`);
    lines.push('');
    lines.push('## Technical Skills');
    lines.push(skills.map((s) => s.skill).join(', '));
    lines.push('');
    lines.push('## Projects & Experience');
    identity.resumeBullets.forEach((b) => {
      lines.push(`### ${b.sourceTitle}`);
      lines.push(`- ${b.bullet}`);
    });
    completedProjects.forEach((p) => {
      lines.push(`### ${p.title} (${p.techStack.join(', ')})`);
      lines.push(`- ${p.description} Outcome: ${p.outcome}`);
      if (p.githubUrl) lines.push(`- GitHub: ${p.githubUrl}`);
    });
    return lines.join('\n');
  };

  const handleCopyResume = async () => {
    try {
      await navigator.clipboard.writeText(buildResumeMarkdown());
      setCopiedResume(true);
      window.setTimeout(() => setCopiedResume(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const addBullet = () => {
    if (!newBullet.bullet.trim()) return;
    onChange({
      ...identity,
      resumeBullets: [
        ...identity.resumeBullets,
        {
          id: `rb-${Date.now()}`,
          sourceTitle: newBullet.sourceTitle.trim() || 'Student Project',
          bullet: newBullet.bullet.trim(),
        },
      ],
    });
    setNewBullet({ sourceTitle: '', bullet: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs text-blue-700">
            Building Block 06 · Professional Identity
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            How Do I Present Myself?
          </h1>
          <p className="text-sm text-slate-600">
            Turn your coursework, projects, and skills into a clean 1-page student resume, LinkedIn profile, and GitHub showcase.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setTab('resume')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === 'resume' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Resume Builder
          </button>
          <button
            type="button"
            onClick={() => setTab('linkedin')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === 'linkedin'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            LinkedIn ({liDone}/{identity.linkedinChecklist.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('github')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === 'github'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            GitHub ({ghDone}/{identity.githubChecklist.length})
          </button>
        </div>
      </div>

      {tab === 'resume' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Editor + AI Review */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-slate-900">Identity Editor</h2>
                <button
                  type="button"
                  onClick={handleAiReview}
                  disabled={isReviewing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                >
                  {isReviewing ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  {isReviewing ? 'Analyzing...' : 'AI Resume Critique'}
                </button>
              </div>

              {reviewError && (
                <div role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {reviewError}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="id-headline" className="block text-xs font-medium text-slate-600">
                  Student Headline
                </label>
                <input
                  id="id-headline"
                  type="text"
                  value={identity.headline}
                  onChange={(e) => onChange({ ...identity, headline: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="id-edu" className="block text-xs font-medium text-slate-600">
                  Education Line
                </label>
                <input
                  id="id-edu"
                  type="text"
                  value={identity.educationLine}
                  onChange={(e) => onChange({ ...identity, educationLine: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="id-summary" className="block text-xs font-medium text-slate-600">
                  3-Sentence About / Summary
                </label>
                <textarea
                  id="id-summary"
                  rows={3}
                  value={identity.summary}
                  onChange={(e) => onChange({ ...identity, summary: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-4">
                <h3 className="text-xs font-semibold text-slate-600">Resume Achievement Bullets</h3>
                <ul className="divide-y divide-slate-100">
                  {identity.resumeBullets.map((b) => (
                    <li key={b.id} className="py-2.5 flex items-start justify-between gap-3">
                      <div className="text-xs space-y-0.5">
                        <p className="font-semibold text-slate-800">{b.sourceTitle}</p>
                        <p className="text-slate-600 leading-relaxed">{b.bullet}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...identity,
                            resumeBullets: identity.resumeBullets.filter((item) => item.id !== b.id),
                          })
                        }
                        aria-label="Remove bullet"
                        className="p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 gap-2 pt-2">
                  <input
                    type="text"
                    value={newBullet.sourceTitle}
                    onChange={(e) => setNewBullet({ ...newBullet, sourceTitle: e.target.value })}
                    placeholder="Project or club name..."
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newBullet.bullet}
                      onChange={(e) => setNewBullet({ ...newBullet, bullet: e.target.value })}
                      placeholder="Built X using Y resulting in Z..."
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={addBullet}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {aiReview && (
              <div className="bg-white border border-blue-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    AI Recruiter Suggestions
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...identity,
                        headline: aiReview.improvedHeadline,
                        summary: aiReview.improvedSummary,
                      })
                    }
                    className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100"
                  >
                    Apply Headline & Summary
                  </button>
                </div>
                <div className="text-xs space-y-2 text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-900">Suggested Headline: </span>
                    {aiReview.improvedHeadline}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Suggested Summary: </span>
                    {aiReview.improvedSummary}
                  </p>
                  <div>
                    <p className="font-semibold text-slate-900 mb-1">Bullet Upgrades:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      {aiReview.bulletSuggestions.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 mb-1">Student ATS Checklist:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      {aiReview.atsTips.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Live 1-Page Student Resume Preview */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {profile.studentName || 'Student Name'}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">{identity.headline}</p>
              </div>
              <button
                type="button"
                onClick={handleCopyResume}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
              >
                <Copy className="h-3.5 w-3.5" />
                {copiedResume ? 'Copied Markdown' : 'Copy Resume'}
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-slate-500">Education</h3>
              <p className="text-sm font-medium text-slate-900">{identity.educationLine}</p>
            </div>

            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-slate-500">Summary</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{identity.summary}</p>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-500">Technical Skills</h3>
              <p className="text-sm text-slate-800">
                {skills.map((s) => s.skill).join(' · ') || 'Add skills in Skills & Leverage Map'}
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <h3 className="text-xs font-semibold text-slate-500">
                Projects & Highlighted Experience
              </h3>
              {identity.resumeBullets.map((b) => (
                <div key={b.id} className="space-y-0.5">
                  <p className="text-sm font-semibold text-slate-900">{b.sourceTitle}</p>
                  <p className="text-xs text-slate-700 leading-relaxed">• {b.bullet}</p>
                </div>
              ))}
              {completedProjects.map((p) => (
                <div key={p.id} className="space-y-0.5">
                  <p className="text-sm font-semibold text-slate-900">
                    {p.title}{' '}
                    <span className="font-normal text-xs text-slate-500">
                      ({p.techStack.join(', ')})
                    </span>
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    • {p.description} {p.outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'linkedin' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">
              LinkedIn Profile Guidance for Students
            </h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {liDone} / {identity.linkedinChecklist.length} complete
            </span>
          </div>
          <ul className="space-y-2.5">
            {identity.linkedinChecklist.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...identity,
                      linkedinChecklist: identity.linkedinChecklist.map((c) =>
                        c.id === item.id ? { ...c, done: !c.done } : c
                      ),
                    })
                  }
                  className={`w-full flex items-start gap-3 text-left p-3.5 rounded-lg border transition-colors ${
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
                  <span className="text-sm">{item.item}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === 'github' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">
              GitHub Portfolio Guidance
            </h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {ghDone} / {identity.githubChecklist.length} complete
            </span>
          </div>
          <ul className="space-y-2.5">
            {identity.githubChecklist.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...identity,
                      githubChecklist: identity.githubChecklist.map((c) =>
                        c.id === item.id ? { ...c, done: !c.done } : c
                      ),
                    })
                  }
                  className={`w-full flex items-start gap-3 text-left p-3.5 rounded-lg border transition-colors ${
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
                  <span className="text-sm">{item.item}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
