import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, RotateCcw } from 'lucide-react';
import type { IntakeProfile, StudentSkillLevel } from '../types/careerOs';
import { SAMPLE_FIRST_YEAR_PROFILE } from '../utils/studentDefaults';

interface QuestionDef {
  key: keyof Pick<
    IntakeProfile,
    | 'roleAndIndustry'
    | 'yearsExperience'
    | 'horizons'
    | 'optimizingFor'
    | 'constraints'
    | 'biggestFrustration'
    | 'strengthsAndCadence'
  >;
  title: string;
  prompt: string;
  strategistNote: string;
  placeholder: string;
  quickOptions: string[];
}

const QUESTIONS: QuestionDef[] = [
  {
    key: 'roleAndIndustry',
    title: 'Interests & Target Path',
    prompt: 'Which areas of tech or engineering excite you most right now (e.g., software, AI, web, embedded, data)?',
    strategistNote:
      'Focuses your Learn & Upskill path, beginner project ideas, and relevant student programs.',
    placeholder:
      'e.g., Full-stack web development and applied AI, or cybersecurity and systems engineering...',
    quickOptions: [
      'Full-Stack Software Engineering & AI Apps',
      'Data Science, Machine Learning & Analytics',
      'Cloud, DevOps & Backend Systems',
      'Embedded Systems, Robotics & IoT',
    ],
  },
  {
    key: 'yearsExperience',
    title: 'Educational Background & Coding Exposure',
    prompt: 'What coursework, languages, or small projects have you touched so far?',
    strategistNote:
      'Zero prior experience is completely fine—this prevents recommending advanced tasks before core basics.',
    placeholder:
      'e.g., 1st-year B.Tech CSE, learned basic C/Python loops in semester 1, never built a web app or used Git yet...',
    quickOptions: [
      'Total beginner — only college intro C/Python lectures so far',
      'Know 1 language basics — built 1–2 small scripts or static pages',
      'Built 2+ full projects — comfortable with Git and ready for internships',
    ],
  },
  {
    key: 'horizons',
    title: 'Short-Term & Graduation Goals',
    prompt: 'What do you want to achieve in the next 6–12 months, by Year 3, and by graduation?',
    strategistNote:
      'Breaks a scary 4-year degree into realistic semester milestones and internship targets.',
    placeholder:
      'e.g., 1 yr: Build 3 GitHub projects + join 1 hackathon · 2–3 yrs: Summer internship · Graduation: Software engineer role...',
    quickOptions: [
      '1y: 3 GitHub projects + 1 hackathon · 3y: Summer SWE internship · Grad: Product Engineer',
      '1y: Python + SQL foundations · 3y: Data/AI internship · Grad: ML Engineer',
      '1y: First open-source PRs · 3y: GSoC / Research internship · Grad: Systems Engineer',
    ],
  },
  {
    key: 'optimizingFor',
    title: 'Learning & Career Priorities',
    prompt: 'What matters most to you right now (hands-on projects, GPA stability, early internships, hackathons, or research)?',
    strategistNote:
      'Helps your Decision Framework weigh club roles, hackathons, and exam prep without burnout.',
    placeholder:
      'e.g., Strong coding fundamentals and visible shipped projects while protecting my semester CGPA...',
    quickOptions: [
      'Hands-on projects + hackathon experience while keeping solid GPA',
      'DSA & problem-solving readiness for early internships',
      'Exploring multiple domains before picking a specialization',
    ],
  },
  {
    key: 'constraints',
    title: 'Study Hours & Constraints',
    prompt: 'How many hours per week outside classes can you realistically give, and what constraints do you have?',
    strategistNote:
      'Sizes your weekly roadmap and 30-day launch plan to fit around college lectures, labs, and exams.',
    placeholder:
      'e.g., 5–6 hours/week outside classes, hostel Wi-Fi, free learning resources only...',
    quickOptions: [
      '5 hours/week outside classes · Free resources only · Heavy lab schedule',
      '8–10 hours/week · Laptop + GitHub · Ready for weekend hackathons',
      '3 hours/week during semester · More time during winter/summer break',
    ],
  },
  {
    key: 'biggestFrustration',
    title: 'Biggest Confusion Right Now',
    prompt: 'What is holding you back most today as a student?',
    strategistNote:
      'Shapes your Abandonment Guardrails and AI Career Agent recommendations.',
    placeholder:
      'e.g., Too many tutorials and roadmaps—I watch videos but freeze when building from scratch...',
    quickOptions: [
      'Stuck in tutorial loops—do not know how to start building real projects',
      'Confused which programming language or tech stack to focus on first',
      'Do not know how to stand out for internships with zero experience',
      'Hard to balance college exams with self-paced coding practice',
    ],
  },
  {
    key: 'strengthsAndCadence',
    title: 'Strengths & Weekly Check-In Slot',
    prompt: 'What strengths do peers notice in you, and which 15-minute slot each week will you review your progress?',
    strategistNote:
      'Anchors your Compounding Advantages and Review Cadence habit.',
    placeholder:
      'e.g., Strengths: curious, reliable teammate, clear writer · Check-in: Sunday 7pm for 15 minutes...',
    quickOptions: [
      'Strengths: Curious & consistent · Sunday evening 15-min review',
      'Strengths: Math & logical debugging · Saturday morning 15-min review',
      'Strengths: Communication & organizing team work · Friday afternoon 15-min review',
    ],
  },
];

interface IntakeWizardProps {
  initialProfile: IntakeProfile;
  isGenerating: boolean;
  errorMessage: string | null;
  onSubmit: (profile: IntakeProfile) => void;
  onUseDemoMode: (profile: IntakeProfile) => void;
  onCancel?: () => void;
}

export const IntakeWizard: React.FC<IntakeWizardProps> = ({
  initialProfile,
  isGenerating,
  errorMessage,
  onSubmit,
  onUseDemoMode,
  onCancel,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [profile, setProfile] = useState<IntakeProfile>(initialProfile);
  const [validationError, setValidationError] = useState<string | null>(null);

  const currentQuestion = QUESTIONS[stepIndex];
  const currentValue = profile[currentQuestion.key];
  const answeredCount = QUESTIONS.filter((q) => profile[q.key].trim().length > 0).length;

  const updateField = (val: string) => {
    setValidationError(null);
    setProfile((prev) => ({
      ...prev,
      [currentQuestion.key]: val,
    }));
  };

  const validateAndSubmit = () => {
    if (!profile.studentName.trim()) {
      setValidationError('Please enter your name so your student profile and resume template are personalized.');
      return;
    }
    if (!profile.collegeAndMajor.trim()) {
      setValidationError('Please enter your degree, major, and current year (e.g., B.Tech CSE, 1st Year).');
      return;
    }
    if (answeredCount < 2) {
      setValidationError('Please answer at least 2 discovery questions so the AI can tailor your roadmap.');
      return;
    }
    setValidationError(null);
    onSubmit(profile);
  };

  const handleNext = () => {
    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      validateAndSubmit();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Compass OS
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <span className="text-slate-900 whitespace-nowrap shrink-0">1. Student Discover</span>
            <span className="text-slate-400 whitespace-nowrap shrink-0">2. 8 Career Blocks</span>
            <span className="text-slate-400 whitespace-nowrap shrink-0">3. AI Career Agent</span>
          </nav>
          <div className="flex items-center gap-3 shrink-0">
            {onCancel ? (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                Return to Ecosystem
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setValidationError(null);
                  setProfile({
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
                  });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Student registration + 7-question checklist */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-blue-700">
                Block 1 · Discover — Student Registration & Assessment
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                Where should you start your engineering career?
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Built for college students and beginners. Register your baseline below and answer up to 7 quick questions so Compass OS designs a realistic roadmap, project ideas, and internship prep plan.
              </p>
            </div>

            {/* Student Registration Core Fields */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900">Student Profile</h2>
                <button
                  type="button"
                  onClick={() => {
                    setValidationError(null);
                    setProfile(SAMPLE_FIRST_YEAR_PROFILE);
                  }}
                  className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
                >
                  Prefill 1st-Year CS Sample
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="student-name" className="block text-xs font-medium text-slate-600">
                  Full Name *
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={profile.studentName}
                  onChange={(e) => {
                    setValidationError(null);
                    setProfile({ ...profile, studentName: e.target.value });
                  }}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="student-major" className="block text-xs font-medium text-slate-600">
                  College / Degree & Year *
                </label>
                <input
                  id="student-major"
                  type="text"
                  value={profile.collegeAndMajor}
                  onChange={(e) => {
                    setValidationError(null);
                    setProfile({ ...profile, collegeAndMajor: e.target.value });
                  }}
                  placeholder="e.g., B.Tech Computer Science · 1st Year"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-600">
                  Current Technical Skill Level
                </span>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                  {(['Beginner', 'Intermediate', 'Advanced'] as StudentSkillLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setProfile({ ...profile, skillLevel: lvl })}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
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

            {/* 7-question progression */}
            <div className="border-t border-slate-200 pt-5">
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-xs font-semibold text-slate-500">Discovery Questions</h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {answeredCount}/7 answered
                </span>
              </div>
              <ol className="space-y-1">
                {QUESTIONS.map((q, idx) => {
                  const isCurrent = idx === stepIndex;
                  const isFilled = profile[q.key].trim().length > 0;
                  return (
                    <li key={q.key}>
                      <button
                        type="button"
                        onClick={() => setStepIndex(idx)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-left text-sm rounded-lg transition-colors ${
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
          </div>

          {/* Right column: Active single question */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                  Question {stepIndex + 1} of {QUESTIONS.length}
                </span>
                <span className="text-xs text-slate-500">{currentQuestion.title}</span>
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
                    Common student answers (click to insert and edit):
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

              {(validationError || errorMessage) && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 space-y-2"
                >
                  <p>{validationError || errorMessage}</p>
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
                      onClick={handleNext}
                      disabled={isGenerating}
                      className="px-3.5 py-2 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      Skip
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {stepIndex < QUESTIONS.length - 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={validateAndSubmit}
                        disabled={isGenerating}
                        className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
                      >
                        {isGenerating ? 'Generating...' : 'Generate Now'}
                      </button>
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
                      onClick={validateAndSubmit}
                      disabled={isGenerating}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-50 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Synthesizing Career Ecosystem...
                        </>
                      ) : (
                        <>
                          Generate AI Career OS
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Clearly-labeled Offline Hackathon Demo Preview option */}
            <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-800">
                  Demo Mode (Offline Student Preview — No AI Key Required)
                </p>
                <p className="text-xs text-slate-500">
                  Want to explore all 8 building blocks immediately using a realistic 1st-year B.Tech CS sample?
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUseDemoMode(
                    profile.studentName.trim() ? profile : SAMPLE_FIRST_YEAR_PROFILE
                  )
                }
                disabled={isGenerating}
                className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                Load Offline Student Demo
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
