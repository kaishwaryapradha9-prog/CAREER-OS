export interface IntakeProfile {
  roleAndIndustry: string;
  yearsExperience: string;
  horizons: string;
  optimizingFor: string;
  constraints: string;
  biggestFrustration: string;
  strengthsAndCadence: string;
}

export interface CareerBet {
  id: string;
  bet: string;
  rationale: string;
  leadingSignal: string;
  killCriteria: string;
}

export interface NorthStarData {
  statement: string;
  oneYearTarget: string;
  threeYearTarget: string;
  tenYearDirection: string;
  values: string[];
  nonNegotiables: string[];
  careerBets: CareerBet[];
  tradeoffRecommendation: string;
}

export interface SkillItem {
  id: string;
  skill: string;
  strength: number; // 1-5
  marketDemand: number; // 1-5
  category: 'Compounding Advantage' | 'Bridge Priority' | 'Maintain' | 'Ignore';
  actionNote: string;
}

export interface EvidenceEntry {
  id: string;
  date: string;
  title: string;
  category: 'Win & Metric' | 'Feedback' | 'Interview Story';
  impactMetric: string;
  storyContext: string;
}

export interface OpportunityItem {
  id: string;
  name: string;
  type: 'Role' | 'Internal Project' | 'Advisory / Side' | 'Exploratory Chat';
  stage: 'Target' | 'Warm Intro' | 'Active Loop' | 'Offer / Decision' | 'Archived';
  nextAction: string;
  dueDate: string;
  northStarFit: number; // 1-5
}

export interface NetworkContact {
  id: string;
  name: string;
  roleAndOrg: string;
  tier: 'Inner Circle' | 'Peer Ally' | 'Sponsor / Mentor' | 'Target Connection';
  cadenceDays: number;
  lastTouchDate: string;
  valueAddIdea: string;
  touchedThisWeek: boolean;
}

export interface LearningGoal {
  id: string;
  skillGoal: string;
  whyItMatters: string;
  practiceProject: string;
  proofArtifact: string;
  targetDay: string;
  status: 'Not Started' | 'In Progress' | 'Shipped';
}

export interface DecisionCriterion {
  id: string;
  criterion: string;
  weight: number; // percentage summing to 100
  score: number; // 1-5
  notes: string;
}

export interface DecisionEvaluation {
  optionTitle: string;
  passesNonNegotiables: boolean;
  nonNegotiableCheckNote: string;
  criteria: DecisionCriterion[];
}

export interface ReviewEntry {
  id: string;
  date: string;
  cadence: 'Weekly (15m)' | 'Monthly (1h)' | 'Quarterly (Half-Day)';
  answers: Record<string, string>;
}

export interface ReviewCadenceConfig {
  weeklyQuestions: string[];
  monthlyQuestions: string[];
  quarterlyQuestions: string[];
  entries: ReviewEntry[];
}

export interface MetricIndicator {
  id: string;
  name: string;
  type: 'Leading' | 'Lagging';
  target: string;
  current: string;
  unit: string;
  cadence: 'Weekly' | 'Monthly' | 'Quarterly';
  note: string;
}

export interface ModuleGuidance {
  exampleSummary: string;
  exampleItems: Array<{ label: string; detail: string }>;
  mvpSteps: string[];
  mvpTimeMinutes: number;
}

export type ModuleKey =
  | 'northStar'
  | 'skillsMap'
  | 'evidenceLog'
  | 'opportunityPipeline'
  | 'networkEngine'
  | 'learningPlan'
  | 'decisionFramework'
  | 'reviewCadence'
  | 'metricsDashboard';

export interface LaunchWeek {
  week: number;
  title: string;
  focus: string;
  tasks: Array<{ id: string; text: string; done: boolean }>;
}

export interface AbandonmentGuardrail {
  id: string;
  failureMode: string;
  whyItHappens: string;
  counterRule: string;
}

export interface CareerOsState {
  generatedAt: string;
  profile: IntakeProfile;
  strategistOverview: string;
  northStar: NorthStarData;
  skillsMap: {
    compoundingAdvantages: string[];
    priorityGaps: string[];
    skills: SkillItem[];
  };
  evidenceLog: EvidenceEntry[];
  opportunityPipeline: OpportunityItem[];
  networkEngine: {
    weeklyTouchpointTarget: number;
    contacts: NetworkContact[];
  };
  learningPlan: {
    quarterTheme: string;
    goals: LearningGoal[];
  };
  decisionFramework: DecisionEvaluation;
  reviewCadence: ReviewCadenceConfig;
  metricsDashboard: MetricIndicator[];
  moduleGuidance: Record<ModuleKey, ModuleGuidance>;
  launchPlan: LaunchWeek[];
  abandonmentGuardrails: AbandonmentGuardrail[];
}
