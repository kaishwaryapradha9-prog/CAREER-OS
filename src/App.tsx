import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Menu, SlidersHorizontal, X } from 'lucide-react';
import type {
  ActiveSection,
  BuildingBlockKey,
  CareerOsState,
  CuratedOpportunity,
  IntakeProfile,
  ModuleKey,
  ProjectIdea,
  StudentProject,
} from './types/careerOs';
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
import { DiscoverBlockView } from './components/ecosystem/DiscoverBlockView';
import { LearnUpskillView } from './components/ecosystem/LearnUpskillView';
import { BuildShowcaseView } from './components/ecosystem/BuildShowcaseView';
import { OpportunitiesBlockView } from './components/ecosystem/OpportunitiesBlockView';
import { ProfessionalIdentityView } from './components/ecosystem/ProfessionalIdentityView';
import { InternshipPrepView } from './components/ecosystem/InternshipPrepView';
import { AiCareerAgentView } from './components/ecosystem/AiCareerAgentView';
import { buildCareerOsMarkdown } from './utils/exportMarkdown';
import { createDemoStudentOs, normalizeCareerOsState } from './utils/studentDefaults';

const STORAGE_KEY = 'compass_career_os_v1';

const EMPTY_PROFILE: IntakeProfile = {
  studentName: '',
  collegeAndMajor: '',
  skillLevel: 'Beginner',
  roleAndIndustry: '',
  yearsExperience: '',
  horizons: '',
  optimizingFor: '',
  constraints: '',
  biggestFrustration: '',
  strengthsAndCadence: '',
};

const BUILDING_BLOCKS: Array<{
  key: BuildingBlockKey;
  index: string;
  label: string;
  question: string;
}> = [
  { key: 'discover', index: '01', label: 'Discover', question: 'Where should I start?' },
  { key: 'roadmap', index: '02', label: 'Roadmap', question: "What's next?" },
  { key: 'learnUpskill', index: '03', label: 'Learn & Upskill', question: 'What should I learn?' },
  { key: 'buildShowcase', index: '04', label: 'Build & Showcase', question: 'What can I create?' },
  { key: 'opportunities', index: '05', label: 'Opportunities', question: 'Where can I participate?' },
  { key: 'identity', index: '06', label: 'Professional Identity', question: 'How do I present myself?' },
  { key: 'internshipsJobs', index: '07', label: 'Internships & Jobs', question: 'How do I get selected?' },
  { key: 'aiAgent', index: '08', label: 'AI Career Agent', question: 'Make everything connected' },
];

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
    subtitle: 'Student career vision, graduation targets, boundaries, and strategic bets.',
  },
  {
    key: 'skillsMap',
    index: '02',
    label: 'Skills & Leverage Map',
    subtitle: 'Skill level assessment, market demand ratings, and priority gaps.',
  },
  {
    key: 'evidenceLog',
    index: '03',
    label: 'Evidence Log',
    subtitle: 'Projects, certificates, hackathon wins, and internship interview stories.',
  },
  {
    key: 'opportunityPipeline',
    index: '04',
    label: 'Opportunity Pipeline',
    subtitle: 'Hackathons, internships, workshops, and competitions tracked by deadline.',
  },
  {
    key: 'networkEngine',
    index: '05',
    label: 'Network Engine',
    subtitle: 'Classmates, college seniors, mentors, and weekly check-in consistency.',
  },
  {
    key: 'learningPlan',
    index: '06',
    label: 'Learning Plan',
    subtitle: 'Short-term weekly and long-term semester milestones with proof artifacts.',
  },
  {
    key: 'decisionFramework',
    index: '07',
    label: 'Decision Framework',
    subtitle: 'Objective scorecard for clubs, hackathons, electives, and internship offers.',
  },
  {
    key: 'reviewCadence',
    index: '08',
    label: 'Review Cadence',
    subtitle: 'Guided 15-minute weekly check-in, monthly review, and semester reset.',
  },
  {
    key: 'metricsDashboard',
    index: '09',
    label: 'Metrics Dashboard',
    subtitle: 'Visual career development analytics and weekly execution indicators.',
  },
];

export default function App() {
  const [osState, setOsState] = useState<CareerOsState | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? normalizeCareerOsState(JSON.parse(saved) as Partial<CareerOsState>) : null;
    } catch {
      return null;
    }
  });
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview');
  const [showIntake, setShowIntake] = useState<boolean>(() => !osState);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!osState) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(osState));
    } catch {
      // Ignore storage quota errors
    }
  }, [osState]);

  const navigateTo = (section: ActiveSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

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
      setOsState(normalizeCareerOsState(payload as CareerOsState));
      setShowIntake(false);
      setActiveSection('overview');
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to generate Student Career Operating System. Please try again.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUseDemoMode = (profile: IntakeProfile) => {
    setErrorMessage(null);
    setOsState(createDemoStudentOs(profile));
    setShowIntake(false);
    setActiveSection('overview');
  };

  const handleExportMarkdown = () => {
    if (!osState) return;
    const md = buildCareerOsMarkdown(osState);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `compass-student-os-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExportSuccess(true);
    window.setTimeout(() => setExportSuccess(false), 2500);
  };

  const handleToggleAdoptIdea = (idea: ProjectIdea) => {
    if (!osState) return;
    const nextAdopted = !idea.adopted;
    const nextIdeas = osState.projectsPortfolio.ideas.map((item) =>
      item.id === idea.id ? { ...item, adopted: nextAdopted } : item
    );

    let nextGoals = osState.learningPlan.goals;
    if (nextAdopted && !nextGoals.some((g) => g.skillGoal === `Build: ${idea.title}`)) {
      nextGoals = [
        ...nextGoals,
        {
          id: `goal-proj-${idea.id}`,
          skillGoal: `Build: ${idea.title}`,
          whyItMatters: idea.description,
          practiceProject: idea.techStack.join(', '),
          proofArtifact: 'Deployed GitHub repo + README',
          targetDay: `~${idea.estimatedHours} hrs`,
          timeframe: 'Monthly',
          level: idea.difficulty,
          status: 'In Progress',
        },
      ];
    }

    setOsState({
      ...osState,
      projectsPortfolio: { ...osState.projectsPortfolio, ideas: nextIdeas },
      learningPlan: { ...osState.learningPlan, goals: nextGoals },
    });
  };

  const handleAddCompletedProject = (proj: StudentProject) => {
    if (!osState) return;
    setOsState({
      ...osState,
      projectsPortfolio: {
        ...osState.projectsPortfolio,
        completedProjects: [proj, ...osState.projectsPortfolio.completedProjects],
      },
      evidenceLog: [
        {
          id: `ev-proj-${proj.id}`,
          date: proj.date,
          title: proj.title,
          category: 'Project',
          impactMetric: proj.outcome,
          storyContext: `${proj.description} Tech: ${proj.techStack.join(', ')}`,
        },
        ...osState.evidenceLog,
      ],
      professionalIdentity: {
        ...osState.professionalIdentity,
        resumeBullets: [
          {
            id: `rb-proj-${proj.id}`,
            sourceTitle: proj.title,
            bullet: `Built ${proj.title} using ${proj.techStack.join(', ') || 'modern web tools'}; ${proj.outcome}.`,
          },
          ...osState.professionalIdentity.resumeBullets,
        ],
      },
    });
  };

  const handleDeleteCompletedProject = (id: string) => {
    if (!osState) return;
    setOsState({
      ...osState,
      projectsPortfolio: {
        ...osState.projectsPortfolio,
        completedProjects: osState.projectsPortfolio.completedProjects.filter((p) => p.id !== id),
      },
    });
  };

  const handleSaveCuratedToPipeline = (opp: CuratedOpportunity) => {
    if (!osState) return;
    setOsState({
      ...osState,
      curatedOpportunities: osState.curatedOpportunities.map((c) =>
        c.id === opp.id ? { ...c, savedToPipeline: true } : c
      ),
      opportunityPipeline: [
        {
          id: `opp-cur-${opp.id}`,
          name: opp.title,
          type: opp.category,
          stage: 'Target',
          nextAction: `Review eligibility & register before ${opp.deadline}`,
          dueDate: opp.deadline,
          northStarFit: 5,
        },
        ...osState.opportunityPipeline,
      ],
    });
  };

  if (showIntake || !osState) {
    return (
      <IntakeWizard
        initialProfile={osState?.profile ?? EMPTY_PROFILE}
        isGenerating={isGenerating}
        errorMessage={errorMessage}
        onSubmit={handleGenerateOs}
        onUseDemoMode={handleUseDemoMode}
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
  const completedResources = osState.learnResources.filter((r) => r.completed).length;
  const prepDone = osState.internshipPrep.technicalTopics.filter((t) => t.done).length;
  const totalLaunchTasks = osState.launchPlan.reduce((s, w) => s + w.tasks.length, 0);
  const doneLaunchTasks = osState.launchPlan.reduce(
    (s, w) => s + w.tasks.filter((t) => t.done).length,
    0
  );

  const currentModuleMeta = MODULE_LIST.find((m) => m.key === activeSection);
  const latestAgentSuggestion = [...osState.agentMessages]
    .reverse()
    .find((m) => m.role === 'assistant' && m.nextBestAction);

  const getBlockMetric = (key: BuildingBlockKey): string => {
    switch (key) {
      case 'discover':
        return `${osState.profile.skillLevel} Level`;
      case 'roadmap':
        return `${shippedGoals}/${osState.learningPlan.goals.length} shipped`;
      case 'learnUpskill':
        return `${completedResources}/${osState.learnResources.length} completed`;
      case 'buildShowcase':
        return `${osState.projectsPortfolio.completedProjects.length} in portfolio`;
      case 'opportunities':
        return `${activeOpportunities} tracked`;
      case 'identity':
        return `${osState.professionalIdentity.resumeBullets.length} resume bullets`;
      case 'internshipsJobs':
        return `${prepDone}/${osState.internshipPrep.technicalTopics.length} topics ready`;
      case 'aiAgent':
        return `${osState.agentMessages.length} messages`;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-1.5 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('overview')}
              className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left"
            >
              Compass OS
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => navigateTo('overview')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'overview' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => navigateTo('roadmap')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                BUILDING_BLOCKS.some((b) => b.key === activeSection)
                  ? 'text-slate-900 underline underline-offset-4'
                  : ''
              }`}
            >
              Student Blocks
            </button>
            <button
              type="button"
              onClick={() => navigateTo('northStar')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                currentModuleMeta ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Core Modules
            </button>
            <button
              type="button"
              onClick={() => navigateTo('aiAgent')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'aiAgent' ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              AI Agent
            </button>
            <button
              type="button"
              onClick={() => navigateTo('launchPlan')}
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
              {exportSuccess ? 'Exported .md' : 'Export OS'}
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Shell */}
      <div className="mx-auto w-full max-w-[1440px] flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar (desktop permanent, mobile toggleable) */}
        <aside
          className={`${
            mobileMenuOpen ? 'block' : 'hidden'
          } lg:flex border-b border-slate-200 bg-white lg:col-span-3 xl:col-span-2 lg:border-b-0 lg:border-r lg:min-h-[calc(100vh-57px)] p-4 flex-col justify-between gap-6`}
        >
          <div className="space-y-5">
            <div>
              <button
                type="button"
                onClick={() => navigateTo('overview')}
                className={`w-full flex items-center justify-between px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                  activeSection === 'overview'
                    ? 'bg-blue-50 text-blue-800 font-medium'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>Ecosystem Overview</span>
              </button>
            </div>

            <div>
              <p className="px-2.5 text-xs font-semibold text-slate-400 mb-1.5">
                8 Building Blocks
              </p>
              <nav aria-label="Student building blocks" className="space-y-0.5">
                {BUILDING_BLOCKS.map((block) => {
                  const active = activeSection === block.key;
                  return (
                    <button
                      key={block.key}
                      type="button"
                      onClick={() => navigateTo(block.key)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                        active
                          ? 'bg-blue-50 text-blue-800 font-medium'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        {block.index}
                      </span>
                      <span className="truncate">{block.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="px-2.5 text-xs font-semibold text-slate-400 mb-1.5">
                9 Core OS Modules
              </p>
              <nav aria-label="Career OS modules" className="space-y-0.5">
                {MODULE_LIST.map((mod) => {
                  const active = activeSection === mod.key;
                  return (
                    <button
                      key={mod.key}
                      type="button"
                      onClick={() => navigateTo(mod.key)}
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
                  onClick={() => navigateTo('launchPlan')}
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
                  onClick={() => navigateTo('guardrails')}
                  className={`w-full flex items-center justify-between px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                    activeSection === 'guardrails'
                      ? 'bg-blue-50 text-blue-800 font-medium'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>Student Guardrails</span>
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setShowIntake(true);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Edit Student Profile
            </button>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="lg:col-span-9 xl:col-span-10 p-5 sm:p-6 lg:p-10">
          {activeSection === 'overview' && (
            <div className="space-y-8">
              <div className="space-y-2 border-b border-slate-200 pb-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-800">
                    {osState.profile.studentName || 'Student Builder'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{osState.profile.collegeAndMajor}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-700">
                    {osState.profile.skillLevel} Level
                  </span>
                  {osState.isDemoMode && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 font-medium">
                        Offline Demo Preview (Run AI Discovery anytime for live Gemini synthesis)
                      </span>
                    </>
                  )}
                </div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                  Student Career Operating Ecosystem
                </h1>
                <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
                  {osState.strategistOverview}
                </p>
              </div>

              {/* Connected AI Next Best Action */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-blue-700">
                    AI Career Agent · Next Best Action
                  </p>
                  <p className="text-sm font-medium text-slate-900">
                    {latestAgentSuggestion?.nextBestAction?.label ||
                      'Pick a beginner milestone in your Roadmap and ship one GitHub project this month.'}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigateTo('aiAgent')}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    Ask AI Agent
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo(
                        (latestAgentSuggestion?.nextBestAction?.targetSection as ActiveSection) ||
                          'roadmap'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Take Next Step
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* 8 Connected Building Blocks Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-slate-900">
                    The 8 Connected Career Building Blocks
                  </h2>
                  <span className="text-xs text-slate-500">Discover to Placement</span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {BUILDING_BLOCKS.map((block) => (
                    <button
                      key={block.key}
                      type="button"
                      onClick={() => navigateTo(block.key)}
                      className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-blue-600 transition-colors flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-mono tabular-nums text-blue-700">
                            {block.index}
                          </span>
                          <span className="font-mono tabular-nums">
                            {getBlockMetric(block.key)}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-slate-900">{block.label}</h3>
                        <p className="text-xs text-slate-600">{block.question}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 9 Core Modules Directory */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-slate-900">
                    9 Core Operating Modules
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigateTo('metricsDashboard')}
                    className="text-xs font-medium text-blue-700 hover:underline"
                  >
                    Open Visual Analytics
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {MODULE_LIST.map((mod) => (
                    <button
                      key={mod.key}
                      type="button"
                      onClick={() => navigateTo(mod.key)}
                      className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-blue-600 transition-colors space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono tabular-nums">{mod.index}</span>
                        <span>
                          {osState.moduleGuidance[mod.key]?.mvpTimeMinutes ?? 15}-min quick start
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

          {/* 8 Student Building Blocks */}
          {activeSection === 'discover' && (
            <DiscoverBlockView
              osState={osState}
              onUpdateProfile={(patch) =>
                setOsState({ ...osState, profile: { ...osState.profile, ...patch } })
              }
              onRecalibrate={() => setShowIntake(true)}
              onNavigate={navigateTo}
            />
          )}

          {activeSection === 'roadmap' && (
            <ModuleScaffold
              indexLabel="Building Block 02 · Roadmap"
              title="What's Next? — Short-Term & Long-Term Roadmap"
              subtitle="Weekly and monthly learning milestones synced with your Learning Plan."
              guidance={osState.moduleGuidance.learningPlan}
            >
              <LearningPlanModule
                data={osState.learningPlan}
                onChange={(learningPlan) => setOsState({ ...osState, learningPlan })}
              />
            </ModuleScaffold>
          )}

          {activeSection === 'learnUpskill' && (
            <LearnUpskillView
              resources={osState.learnResources}
              studentLevel={osState.profile.skillLevel}
              onChange={(learnResources) => setOsState({ ...osState, learnResources })}
              onNavigate={navigateTo}
            />
          )}

          {activeSection === 'buildShowcase' && (
            <BuildShowcaseView
              ideas={osState.projectsPortfolio.ideas}
              completedProjects={osState.projectsPortfolio.completedProjects}
              onToggleAdoptIdea={handleToggleAdoptIdea}
              onAddCompletedProject={handleAddCompletedProject}
              onDeleteCompletedProject={handleDeleteCompletedProject}
            />
          )}

          {activeSection === 'opportunities' && (
            <OpportunitiesBlockView
              curated={osState.curatedOpportunities}
              pipeline={osState.opportunityPipeline}
              onSaveCuratedToPipeline={handleSaveCuratedToPipeline}
              onUpdatePipeline={(opportunityPipeline) =>
                setOsState({ ...osState, opportunityPipeline })
              }
            />
          )}

          {activeSection === 'identity' && (
            <ProfessionalIdentityView
              profile={osState.profile}
              identity={osState.professionalIdentity}
              skills={osState.skillsMap.skills}
              completedProjects={osState.projectsPortfolio.completedProjects}
              onChange={(professionalIdentity) =>
                setOsState({ ...osState, professionalIdentity })
              }
            />
          )}

          {activeSection === 'internshipsJobs' && (
            <InternshipPrepView
              data={osState.internshipPrep}
              pipeline={osState.opportunityPipeline}
              onChange={(internshipPrep) => setOsState({ ...osState, internshipPrep })}
              onNavigate={navigateTo}
            />
          )}

          {activeSection === 'aiAgent' && (
            <AiCareerAgentView
              osState={osState}
              onAddMessage={(msg) =>
                setOsState((prev) =>
                  prev ? { ...prev, agentMessages: [...prev.agentMessages, msg] } : prev
                )
              }
              onNavigate={navigateTo}
            />
          )}

          {/* 9 Core Modules */}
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
                  skills={osState.skillsMap.skills}
                  liveCounts={{
                    activeOpportunities,
                    weeklyTouchpoints,
                    weeklyTarget: osState.networkEngine.weeklyTouchpointTarget,
                    evidenceCount: osState.evidenceLog.length,
                    shippedGoals,
                    totalGoals: osState.learningPlan.goals.length,
                    completedProjects: osState.projectsPortfolio.completedProjects.length,
                    prepDone,
                    prepTotal: osState.internshipPrep.technicalTopics.length,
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
