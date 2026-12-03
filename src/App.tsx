import React, { useEffect, useState } from 'react';
import { Download, SlidersHorizontal } from 'lucide-react';
import type { CareerOsState, IntakeProfile, ModuleKey } from './types/careerOs';
import { IntakeWizard } from './components/IntakeWizard';
import { ModuleScaffold } from './components/ModuleScaffold';
import { NorthStarModule } from './components/modules/NorthStarModule';
import { SkillsMapModule } from './components/modules/SkillsMapModule';
import { EvidenceLogModule } from './components/modules/EvidenceLogModule';
import { OpportunityPipelineModule } from './components/modules/OpportunityPipelineModule';
import { NetworkEngineModule } from './components/modules/NetworkEngineModule';
import { LearningPlanModule } from './components/modules/LearningPlanModule';
import { DecisionFrameworkModule } from './components/modules/DecisionFrameworkModule';
import { ReviewCadenceModule } from './components/modules/ReviewCadenceModule';
import { MetricsDashboardModule } from './components/modules/MetricsDashboardModule';
import { GuardrailsView, LaunchPlanView } from './components/LaunchAndGuardrailsView';
import { buildCareerOsMarkdown } from './utils/exportMarkdown';

const STORAGE_KEY = 'compass_career_os_v1';

const EMPTY_PROFILE: IntakeProfile = {
  roleAndIndustry: '',
  yearsExperience: '',
  horizons: '',
  optimizingFor: '',
  constraints: '',
  biggestFrustration: '',
  strengthsAndCadence: '',
};

type ActiveSection = 'overview' | ModuleKey | 'launchPlan' | 'guardrails';

const MODULE_LIST: Array<{
  key: ModuleKey;
  index: string;
  label: string;
  subtitle: string;
}> = [
  {
    key: 'northStar',
    index: '01',
    label: 'North Star',
    subtitle: 'One-page direction statement, non-negotiables, career bets, and explicit tradeoffs.',
  },
  {
    key: 'skillsMap',
    index: '02',
    label: 'Skills & Leverage Map',
    subtitle: 'Strength vs. market demand ratings, critical gaps, and compounding advantages.',
  },
  {
    key: 'evidenceLog',
    index: '03',
    label: 'Evidence Log',
    subtitle: 'Running proof of wins, metrics, stakeholder feedback, and interview stories.',
  },
  {
    key: 'opportunityPipeline',
    index: '04',
    label: 'Opportunity Pipeline',
    subtitle: 'Roles, internal projects, and conversations tracked by stage and next action.',
  },
  {
    key: 'networkEngine',
    index: '05',
    label: 'Network Engine',
    subtitle: 'Repeatable relationship cadence with weekly touchpoint quota and value-add prompts.',
  },
  {
    key: 'learningPlan',
    index: '06',
    label: 'Learning Plan',
    subtitle: 'Focused 90-day skill goals anchored to practice projects and concrete proof.',
  },
  {
    key: 'decisionFramework',
    index: '07',
    label: 'Decision Framework',
    subtitle: 'Weighted scorecard for evaluating offers, pivots, and side projects objectively.',
  },
  {
    key: 'reviewCadence',
    index: '08',
    label: 'Review Cadence',
    subtitle: 'Guided 15-minute weekly, 1-hour monthly, and half-day quarterly review sessions.',
  },
  {
    key: 'metricsDashboard',
    index: '09',
    label: 'Metrics Dashboard',
    subtitle: '5–8 leading and lagging indicators tying weekly habits to career outcomes.',
  },
];

export default function App() {
  const [osState, setOsState] = useState<CareerOsState | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CareerOsState) : null;
    } catch {
      return null;
    }
  });
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview');
  const [showIntake, setShowIntake] = useState<boolean>(() => !osState);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [exportSuccess, setExportSuccess] = useState(false);

  useEffect(() => {
    if (!osState) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(osState));
    } catch {
      // Ignore storage quota errors
    }
  }, [osState]);

  const handleGenerateOs = async (profile: IntakeProfile) => {
    setIsGenerating(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/generate-os', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile }),
      });
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || `Request failed (${res.status})`);
      }
      setOsState(payload as CareerOsState);
      setShowIntake(false);
      setActiveSection('overview');
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to generate Career Operating System. Please try again.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportMarkdown = () => {
    if (!osState) return;
    const md = buildCareerOsMarkdown(osState);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `career-operating-system-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExportSuccess(true);
    window.setTimeout(() => setExportSuccess(false), 2500);
  };

  if (showIntake || !osState) {
    return (
      <IntakeWizard
        initialProfile={osState?.profile ?? EMPTY_PROFILE}
        isGenerating={isGenerating}
        errorMessage={errorMessage}
        onSubmit={handleGenerateOs}
        onCancel={osState ? () => setShowIntake(false) : undefined}
      />
    );
  }

  const activeOpportunities = osState.opportunityPipeline.filter(
    (o) => o.stage !== 'Archived'
  ).length;
  const weeklyTouchpoints = osState.networkEngine.contacts.filter(
    (c) => c.touchedThisWeek
  ).length;
  const shippedGoals = osState.learningPlan.goals.filter(
    (g) => g.status === 'Shipped'
  ).length;
  const totalLaunchTasks = osState.launchPlan.reduce((s, w) => s + w.tasks.length, 0);
  const doneLaunchTasks = osState.launchPlan.reduce(
    (s, w) => s + w.tasks.filter((t) => t.done).length,
    0
  );

  const currentModuleMeta = MODULE_LIST.find((m) => m.key === activeSection);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5">
          <button
            type="button"
            onClick={() => setActiveSection('overview')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left"
          >
            Compass OS
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setActiveSection('overview')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'overview' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('northStar')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                currentModuleMeta ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Modules
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('reviewCadence')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'reviewCadence' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Weekly Review
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('launchPlan')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'launchPlan' || activeSection === 'guardrails'
                  ? 'text-slate-900 underline underline-offset-4'
                  : ''
              }`}
            >
              Launch Plan
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              {exportSuccess ? 'Exported .md' : 'Export Markdown'}
            </button>
          </div>
        </div>
      </header>

      {/* Workspace shell */}
      <div className="mx-auto w-full max-w-[1440px] flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="border-b border-slate-200 bg-white lg:col-span-3 xl:col-span-2 lg:border-b-0 lg:border-r lg:min-h-[calc(100vh-57px)] p-4 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="px-2.5 text-xs font-semibold text-slate-400 mb-1.5">System</p>
              <button
                type="button"
                onClick={() => setActiveSection('overview')}
                className={`w-full flex items-center justify-between px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                  activeSection === 'overview'
                    ? 'bg-blue-50 text-blue-800 font-medium'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>Executive Overview</span>
              </button>
            </div>

            <div>
              <p className="px-2.5 text-xs font-semibold text-slate-400 mb-1.5">9 Modules</p>
              <nav aria-label="Career OS modules" className="space-y-0.5">
                {MODULE_LIST.map((mod) => {
                  const active = activeSection === mod.key;
                  return (
                    <button
                      key={mod.key}
                      type="button"
                      onClick={() => setActiveSection(mod.key)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                        active
                          ? 'bg-blue-50 text-blue-800 font-medium'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        {mod.index}
                      </span>
                      <span className="truncate">{mod.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="px-2.5 text-xs font-semibold text-slate-400 mb-1.5">Execution</p>
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => setActiveSection('launchPlan')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                    activeSection === 'launchPlan'
                      ? 'bg-blue-50 text-blue-800 font-medium'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>30-Day Launch Plan</span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {doneLaunchTasks}/{totalLaunchTasks}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('guardrails')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                    activeSection === 'guardrails'
                      ? 'bg-blue-50 text-blue-800 font-medium'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>Abandonment Guardrails</span>
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => setShowIntake(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Recalibrate Profile
            </button>
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="lg:col-span-9 xl:col-span-10 p-6 lg:p-10">
          {activeSection === 'overview' && (
            <div className="space-y-8">
              <div className="space-y-2 border-b border-slate-200 pb-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{osState.profile.roleAndIndustry || 'Custom Profile'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{osState.profile.yearsExperience || 'Tailored System'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Updated {new Date(osState.generatedAt).toLocaleDateString()}
                  </span>
                </div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                  Your Career Operating System
                </h1>
                <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
                  {osState.strategistOverview}
                </p>
              </div>

              {/* KPI summary row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <p className="text-xs text-slate-500">Active Career Bets</p>
                  <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                    {osState.northStar.careerBets.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <p className="text-xs text-slate-500">Weekly Network Touchpoints</p>
                  <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                    {weeklyTouchpoints} / {osState.networkEngine.weeklyTouchpointTarget}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <p className="text-xs text-slate-500">Evidence & Active Pipeline</p>
                  <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                    {osState.evidenceLog.length} · {activeOpportunities}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <p className="text-xs text-slate-500">30-Day Launch Progress</p>
                  <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                    {doneLaunchTasks} / {totalLaunchTasks}
                  </p>
                </div>
              </div>

              {/* Strategist Tradeoff Callout + North Star Snapshot */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="space-y-2">
                  <h2 className="text-sm font-semibold text-slate-900">North Star Statement</h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {osState.northStar.statement}
                  </p>
                </div>
                <div className="space-y-2 border-t border-slate-200 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Recommended Tradeoff Rule
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {osState.northStar.tradeoffRecommendation}
                  </p>
                </div>
              </div>

              {/* All 9 Modules directory */}
              <div className="space-y-3">
                <h2 className="text-base font-semibold text-slate-900">
                  All 9 Operating Modules
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {MODULE_LIST.map((mod) => (
                    <button
                      key={mod.key}
                      type="button"
                      onClick={() => setActiveSection(mod.key)}
                      className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-blue-600 transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono tabular-nums">{mod.index}</span>
                        <span>
                          {osState.moduleGuidance[mod.key]?.mvpTimeMinutes ?? 20}-min MVP ready
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">{mod.label}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{mod.subtitle}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentModuleMeta && (
            <ModuleScaffold
              indexLabel={`Module ${currentModuleMeta.index} of 09`}
              title={currentModuleMeta.label}
              subtitle={currentModuleMeta.subtitle}
              guidance={osState.moduleGuidance[currentModuleMeta.key]}
            >
              {activeSection === 'northStar' && (
                <NorthStarModule
                  data={osState.northStar}
                  onChange={(northStar) => setOsState({ ...osState, northStar })}
                />
              )}
              {activeSection === 'skillsMap' && (
                <SkillsMapModule
                  data={osState.skillsMap}
                  onChange={(skillsMap) => setOsState({ ...osState, skillsMap })}
                />
              )}
              {activeSection === 'evidenceLog' && (
                <EvidenceLogModule
                  entries={osState.evidenceLog}
                  onChange={(evidenceLog) => setOsState({ ...osState, evidenceLog })}
                />
              )}
              {activeSection === 'opportunityPipeline' && (
                <OpportunityPipelineModule
                  items={osState.opportunityPipeline}
                  onChange={(opportunityPipeline) =>
                    setOsState({ ...osState, opportunityPipeline })
                  }
                />
              )}
              {activeSection === 'networkEngine' && (
                <NetworkEngineModule
                  data={osState.networkEngine}
                  onChange={(networkEngine) => setOsState({ ...osState, networkEngine })}
                />
              )}
              {activeSection === 'learningPlan' && (
                <LearningPlanModule
                  data={osState.learningPlan}
                  onChange={(learningPlan) => setOsState({ ...osState, learningPlan })}
                />
              )}
              {activeSection === 'decisionFramework' && (
                <DecisionFrameworkModule
                  data={osState.decisionFramework}
                  onChange={(decisionFramework) =>
                    setOsState({ ...osState, decisionFramework })
                  }
                />
              )}
              {activeSection === 'reviewCadence' && (
                <ReviewCadenceModule
                  data={osState.reviewCadence}
                  onChange={(reviewCadence) => setOsState({ ...osState, reviewCadence })}
                />
              )}
              {activeSection === 'metricsDashboard' && (
                <MetricsDashboardModule
                  metrics={osState.metricsDashboard}
                  onChange={(metricsDashboard) => setOsState({ ...osState, metricsDashboard })}
                  liveCounts={{
                    activeOpportunities,
                    weeklyTouchpoints,
                    weeklyTarget: osState.networkEngine.weeklyTouchpointTarget,
                    evidenceCount: osState.evidenceLog.length,
                    shippedGoals,
                    totalGoals: osState.learningPlan.goals.length,
                  }}
                />
              )}
            </ModuleScaffold>
          )}

          {activeSection === 'launchPlan' && (
            <LaunchPlanView
              launchPlan={osState.launchPlan}
              onChange={(launchPlan) => setOsState({ ...osState, launchPlan })}
            />
          )}

          {activeSection === 'guardrails' && (
            <GuardrailsView guardrails={osState.abandonmentGuardrails} />
          )}
        </main>
      </div>
    </div>
  );
}
