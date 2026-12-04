import React from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import type { ActiveSection, CareerOsState, StudentSkillLevel } from '../../types/careerOs';

interface DiscoverBlockViewProps {
  osState: CareerOsState;
  onUpdateProfile: (patch: Partial<CareerOsState['profile']>) => void;
  onRecalibrate: () => void;
  onNavigate: (section: ActiveSection) => void;
}

export const DiscoverBlockView: React.FC<DiscoverBlockViewProps> = ({
  osState,
  onUpdateProfile,
  onRecalibrate,
  onNavigate,
}) => {
  const { profile, northStar, skillsMap } = osState;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs text-blue-700">Building Block 01 · Discover</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Where Should I Start?
          </h1>
          <p className="text-sm text-slate-600">
            Your student profile, current technical skill level, and personalized career direction.
          </p>
        </div>
        <button
          type="button"
          onClick={onRecalibrate}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Re-run 7-Question AI Discovery
        </button>
      </div>

      {/* Personalized Career Direction Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            Personalized Career Direction
          </h2>
          <span className="font-mono text-xs text-slate-500">
            Skill Level: {profile.skillLevel}
          </span>
        </div>
        <p className="text-sm text-slate-800 leading-relaxed">{northStar.statement}</p>
        <p className="text-sm text-slate-600 leading-relaxed">{osState.strategistOverview}</p>

        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-2">
          <div className="border-t border-slate-100 pt-3 space-y-1.5">
            <h3 className="text-xs font-semibold text-slate-500">Your Compounding Strengths</h3>
            <ul className="space-y-1 text-sm text-slate-700">
              {skillsMap.compoundingAdvantages.map((a, idx) => (
                <li key={idx}>
                  <span className="font-mono text-xs text-blue-700 mr-2">0{idx + 1}.</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-slate-100 pt-3 space-y-1.5">
            <h3 className="text-xs font-semibold text-slate-500">Priority Gaps to Bridge First</h3>
            <ul className="space-y-1 text-sm text-slate-700">
              {skillsMap.priorityGaps.map((g, idx) => (
                <li key={idx}>
                  <span className="font-mono text-xs text-amber-700 mr-2">0{idx + 1}.</span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Editable Student Registration & Baseline */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <h2 className="text-base font-semibold text-slate-900">
          Student Registration & Baseline Details
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="disc-name" className="block text-xs font-medium text-slate-600">
              Student Name
            </label>
            <input
              id="disc-name"
              type="text"
              value={profile.studentName}
              onChange={(e) => onUpdateProfile({ studentName: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="disc-major" className="block text-xs font-medium text-slate-600">
              College, Degree & Year
            </label>
            <input
              id="disc-major"
              type="text"
              value={profile.collegeAndMajor}
              onChange={(e) => onUpdateProfile({ collegeAndMajor: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-slate-600">Current Skill Level</span>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
              {(['Beginner', 'Intermediate', 'Advanced'] as StudentSkillLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onUpdateProfile({ skillLevel: lvl })}
                  className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    profile.skillLevel === lvl
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="disc-interests" className="block text-xs font-medium text-slate-600">
              Career Interests & Target Field
            </label>
            <textarea
              id="disc-interests"
              rows={2}
              value={profile.roleAndIndustry}
              onChange={(e) => onUpdateProfile({ roleAndIndustry: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="disc-goals" className="block text-xs font-medium text-slate-600">
              1-Year / 3-Year / Graduation Goals
            </label>
            <textarea
              id="disc-goals"
              rows={2}
              value={profile.horizons}
              onChange={(e) => onUpdateProfile({ horizons: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-500">
            Changes save automatically and inform your AI Career Agent.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('skillsMap')}
              className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4"
            >
              Open Skills & Leverage Map
            </button>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              Next: View Your Roadmap
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
