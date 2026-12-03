import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, RotateCcw } from 'lucide-react';
import type { IntakeProfile } from '../types/careerOs';

interface QuestionDef {
  key: keyof IntakeProfile;
  title: string;
  prompt: string;
  strategistNote: string;
  placeholder: string;
  quickOptions: string[];
}

const QUESTIONS: QuestionDef[] = [
  {
    key: 'roleAndIndustry',
    title: 'Current Role & Industry',
    prompt: 'What is your current role, and what industry or domain do you work in?',
    strategistNote:
      'Sets the market reality for your Skills & Leverage Map, role benchmarks, and realistic opportunity types.',
    placeholder: 'e.g., Senior Product Manager in B2B fintech payments, or Staff Backend Engineer at a Series B healthtech startup...',
    quickOptions: [
      'Senior Software Engineer · B2B SaaS',
      'Product Manager · Fintech / Payments',
      'Operations / Strategy Lead · Healthcare',
      'UX / Product Designer · Consumer Tech',
    ],
  },
  {
    key: 'yearsExperience',
    title: 'Years of Experience & Level',
    prompt: 'How many years of professional experience do you have, and what scope do you currently own?',
    strategistNote:
      'Calibrates whether your 90-day leverage comes from execution depth, cross-functional influence, or leadership visibility.',
    placeholder: 'e.g., 6 years total — leading a squad of 5 engineers, owning roadmap & technical architecture...',
    quickOptions: [
      '2–3 years · Mid-level individual contributor',
      '5–7 years · Senior IC / tech or product lead',
      '8–12 years · Staff / Manager owning multi-team outcomes',
      '12+ years · Director / Executive / Independent advisor',
    ],
  },
  {
    key: 'horizons',
    title: '1-Year, 3-Year & 10-Year Direction',
    prompt: 'Where do you want to be in 1 year, 3 years, and 10 years—even if the 10-year picture is directional?',
    strategistNote:
      'Separates near-term momentum (next 12 months) from compounding optionality (3–10 years) so your weekly bets stay coherent.',
    placeholder: 'e.g., 1 yr: Staff PM or higher-comp role; 3 yr: Head of Product at a growth-stage company; 10 yr: Founder or operator-investor...',
    quickOptions: [
      '1y: Promotion or +25% move · 3y: Principal/Director · 10y: Independent / Advisory',
      '1y: Pivot into AI/product strategy · 3y: Lead a new product line · 10y: Executive',
      '1y: Build cash runway & side income · 3y: Fractional/Solo business · 10y: Full autonomy',
    ],
  },
  {
    key: 'optimizingFor',
    title: 'Primary Optimization & Tradeoffs',
    prompt: 'What are you optimizing for most right now (income, impact, autonomy, learning, stability), and what are you willing to trade off?',
    strategistNote:
      'Prevents indecisive scorecards. Every strong Career OS explicitly ranks one or two priorities above the rest.',
    placeholder: 'e.g., Optimizing for total compensation and high-leverage technical learning; willing to trade off brand prestige and some short-term comfort...',
    quickOptions: [
      'Income + Autonomy (willing to trade corporate title)',
      'Steep Learning + Impact (willing to trade short-term pay ceiling)',
      'Stability + Predictable Hours (willing to trade startup upside)',
      'Scope + Leadership Trajectory (willing to trade narrow craft time)',
    ],
  },
  {
    key: 'constraints',
    title: 'Real-World Constraints',
    prompt: 'What hard constraints shape your choices right now (weekly career time, location/remote, finances, family)?',
    strategistNote:
      'Determines the maximum size of your weekly operating system so it survives busy workweeks instead of being abandoned in Week 2.',
    placeholder: 'e.g., Max 2 hours/week outside work, remote or NYC hybrid only, 6 months financial runway, two young kids so no 60-hour weeks...',
    quickOptions: [
      '2 hours/week max · Remote or hybrid only · Mortgage/family obligations',
      '4 hours/week · Open to relocating · Solid 12-month savings runway',
      '1 hour/week maintenance · Stay in current city · Need steady paycheck',
    ],
  },
  {
    key: 'biggestFrustration',
    title: 'Biggest Career Frustration',
    prompt: 'What is your single biggest frustration or bottleneck in your career right now?',
    strategistNote:
      'Targets your 30-day launch plan and abandonment guardrails directly at the friction holding you back today.',
    placeholder: 'e.g., Doing high-impact glue work that never turns into promotion credit, or feeling stuck in a narrow niche with weak external network...',
    quickOptions: [
      'High workload, low visibility—my wins do not translate into promotions or comp',
      'Weak external network—I only look around when burned out',
      'Unclear next step—too many options and no objective way to choose',
      'Skills stagnating—day job uses yesterday’s stack instead of growing market value',
    ],
  },
  {
    key: 'strengthsAndCadence',
    title: 'Strengths, Missing Gaps & Weekly Cadence',
    prompt: 'What 1–2 strengths do people already rely on you for, what skill gap worries you most, and what weekly review slot can you realistically keep?',
    strategistNote:
      'Anchors your Compounding Advantages, 90-day Learning Plan, and exact 15-minute weekly review ritual.',
    placeholder: 'e.g., Strengths: turning messy ambiguity into shipped systems & executive storytelling. Gap: AI evals & P&L ownership. Cadence: Friday 4:30pm (15 min)...',
    quickOptions: [
      'Strength: Execution & cross-team trust · Gap: Executive presence/storytelling · Friday 15 min',
      'Strength: Deep technical architecture · Gap: Product/business metrics · Sunday evening 20 min',
      'Strength: Client/stakeholder alignment · Gap: Data/AI fluency · Monday morning 15 min',
    ],
  },
];

interface IntakeWizardProps {
  initialProfile: IntakeProfile;
  isGenerating: boolean;
  errorMessage: string | null;
  onSubmit: (profile: IntakeProfile) => void;
  onCancel?: () => void;
}

export const IntakeWizard: React.FC<IntakeWizardProps> = ({
  initialProfile,
  isGenerating,
  errorMessage,
  onSubmit,
  onCancel,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [profile, setProfile] = useState<IntakeProfile>(initialProfile);

  const currentQuestion = QUESTIONS[stepIndex];
  const currentValue = profile[currentQuestion.key];
  const answeredCount = QUESTIONS.filter((q) => profile[q.key].trim().length > 0).length;

  const updateField = (val: string) => {
    setProfile((prev) => ({
      ...prev,
      [currentQuestion.key]: val,
    }));
  };

  const handleNext = () => {
    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      onSubmit(profile);
    }
  };

  const handleSkip = () => {
    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      onSubmit(profile);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleNext();
    }
  };

  const canGenerate = answeredCount >= 2 && !isGenerating;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Compass OS
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <span className="text-slate-900 whitespace-nowrap shrink-0">1. Clarifying Intake</span>
            <span className="text-slate-400 whitespace-nowrap shrink-0">2. 9-Module System</span>
            <span className="text-slate-400 whitespace-nowrap shrink-0">3. 30-Day Launch</span>
          </nav>
          <div className="flex items-center gap-3 shrink-0">
            {onCancel ? (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                Return to Workspace
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setProfile({
                  roleAndIndustry: '',
                  yearsExperience: '',
                  horizons: '',
                  optimizingFor: '',
                  constraints: '',
                  biggestFrustration: '',
                  strengthsAndCadence: '',
                })}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Answers
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Context & 7-question progression */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium text-blue-700">
                Career Strategist Discovery · {answeredCount} of 7 answered
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                Build a career system calibrated to your actual week.
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Before generating your 9 modules, answer up to 7 brief questions one at a time. Skip any that do not apply—the more specific your constraints and tradeoffs, the sharper your system.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h2 className="text-xs font-semibold text-slate-500 mb-3">
                Clarifying Questions
              </h2>
              <ol className="space-y-1.5">
                {QUESTIONS.map((q, idx) => {
                  const isCurrent = idx === stepIndex;
                  const isFilled = profile[q.key].trim().length > 0;
                  return (
                    <li key={q.key}>
                      <button
                        type="button"
                        onClick={() => setStepIndex(idx)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left text-sm rounded-lg transition-colors ${
                          isCurrent
                            ? 'bg-white border border-slate-300 font-medium text-slate-900'
                            : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <span className="font-mono text-xs tabular-nums text-slate-400">
                            0{idx + 1}
                          </span>
                          <span className="truncate">{q.title}</span>
                        </span>
                        {isFilled && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-label="Answered" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="border-t border-slate-200 pt-6 text-xs text-slate-500 space-y-2">
              <p className="font-medium text-slate-700">What will be generated from your answers:</p>
              <p className="leading-relaxed">
                9 interactive modules (North Star, Skills Map, Evidence Log, Pipeline, Network Engine, 90-Day Learning Plan, Decision Scorecard, Review Cadence, Metrics), a tailored example and 30-minute MVP for each, plus a 4-week launch plan and failure guardrails.
              </p>
            </div>
          </div>

          {/* Right column: Active single question */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                  Question {stepIndex + 1} of {QUESTIONS.length}
                </span>
                <span className="text-xs text-slate-500">
                  {currentQuestion.title}
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-slate-900 text-balance">
                  {currentQuestion.prompt}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {currentQuestion.strategistNote}
                </p>
              </div>

              <div className="space-y-3">
                <label htmlFor={`intake-${currentQuestion.key}`} className="sr-only">
                  {currentQuestion.title}
                </label>
                <textarea
                  id={`intake-${currentQuestion.key}`}
                  rows={4}
                  value={currentValue}
                  onChange={(e) => updateField(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={currentQuestion.placeholder}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />

                <div className="space-y-2">
                  <p className="text-xs text-slate-500">
                    Optional starting points (click to insert and edit):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentQuestion.quickOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateField(opt)}
                        className="px-3 py-1.5 text-xs text-left text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:border-slate-300 transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {errorMessage}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                    disabled={stepIndex === 0 || isGenerating}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>

                  {stepIndex < QUESTIONS.length - 1 && (
                    <button
                      type="button"
                      onClick={handleSkip}
                      disabled={isGenerating}
                      className="px-3.5 py-2 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      Skip
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {stepIndex < QUESTIONS.length - 1 ? (
                    <>
                      {canGenerate && (
                        <button
                          type="button"
                          onClick={() => onSubmit(profile)}
                          className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
                        >
                          Build Now
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={isGenerating}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                      >
                        Next Question
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSubmit(profile)}
                      disabled={isGenerating || answeredCount === 0}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-50 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Designing Your Career OS...
                        </>
                      ) : (
                        <>
                          Generate Career OS
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
