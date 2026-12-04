export type StudentSkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface IntakeProfile {
  studentName: string;
  collegeAndMajor: string;
  skillLevel: StudentSkillLevel;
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
  category: 'Project' | 'Certificate' | 'Hackathon Win' | 'Feedback' | 'Interview Story';
  impactMetric: string;
  storyContext: string;
}

export interface OpportunityItem {
  id: string;
  name: string;
  type: 'Hackathon' | 'Internship' | 'Workshop' | 'Competition' | 'Program' | 'Project';
  stage: 'Target' | 'Applied' | 'Active Loop' | 'Offer / Selected' | 'Archived';
  nextAction: string;
  dueDate: string;
  northStarFit: number; // 1-5
}

export interface CuratedOpportunity {
  id: string;
  title: string;
  organizer: string;
  category: 'Hackathon' | 'Internship' | 'Workshop' | 'Competition' | 'Program';
  eligibility: string;
  deadline: string;
  registrationUrl: string;
  requirements: string;
  difficulty: 'Beginner-Friendly' | 'Intermediate' | 'Competitive';
  savedToPipeline: boolean;
}

export interface NetworkContact {
  id: string;
  name: string;
  roleAndOrg: string;
  tier: 'Classmate / Peer' | 'Senior / Alumni' | 'Faculty / Mentor' | 'Recruiter / Industry';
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
  timeframe: 'Weekly' | 'Monthly' | 'Semester';
  level: StudentSkillLevel;
  status: 'Not Started' | 'In Progress' | 'Shipped';
}

export interface LearnResource {
  id: string;
  topic: string;
  languageOrSkill: string;
  level: StudentSkillLevel;
  resourceTitle: string;
  provider: string;
  url: string;
  isFree: boolean;
  reason: string;
  completed: boolean;
}

export interface ProjectIdea {
  id: string;
  title: string;
  difficulty: StudentSkillLevel;
  description: string;
  objectives: string[];
  techStack: string[];
  estimatedHours: number;
  adopted: boolean;
}

export interface StudentProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  outcome: string;
  date: string;
  featured: boolean;
}

export interface ProfessionalIdentityData {
  headline: string;
  summary: string;
  educationLine: string;
  targetRoles: string[];
  linkedinChecklist: Array<{ id: string; item: string; done: boolean }>;
  githubChecklist: Array<{ id: string; item: string; done: boolean }>;
  resumeBullets: Array<{ id: string; sourceTitle: string; bullet: string }>;
}

export interface PrepTopic {
  id: string;
  topic: string;
  category: 'DSA & Problem Solving' | 'Core CS' | 'Web & Systems' | 'Aptitude & Reasoning' | 'Communication';
  mastery: number; // 1-5
  nextDrill: string;
  done: boolean;
}

export interface PrepScheduleItem {
  id: string;
  weekLabel: string;
  focus: string;
  task: string;
  done: boolean;
}

export interface InternshipPrepData {
  technicalTopics: PrepTopic[];
  prepSchedule: PrepScheduleItem[];
  resumeNotes: string;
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
  cadence: 'Weekly (15m)' | 'Monthly (1h)' | 'Semester Reset';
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
  cadence: 'Weekly' | 'Monthly' | 'Semester';
  note: string;
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  nextBestAction?: {
    label: string;
    targetSection: string;
  };
  timestamp: string;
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

export type BuildingBlockKey =
  | 'discover'
  | 'roadmap'
  | 'learnUpskill'
  | 'buildShowcase'
  | 'opportunities'
  | 'identity'
  | 'internshipsJobs'
  | 'aiAgent';

export type ActiveSection =
  | 'overview'
  | BuildingBlockKey
  | ModuleKey
  | 'launchPlan'
  | 'guardrails';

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
  isDemoMode?: boolean;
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
  curatedOpportunities: CuratedOpportunity[];
  networkEngine: {
    weeklyTouchpointTarget: number;
    contacts: NetworkContact[];
  };
  learningPlan: {
    quarterTheme: string;
    goals: LearningGoal[];
  };
  learnResources: LearnResource[];
  projectsPortfolio: {
    ideas: ProjectIdea[];
    completedProjects: StudentProject[];
  };
  professionalIdentity: ProfessionalIdentityData;
  internshipPrep: InternshipPrepData;
  decisionFramework: DecisionEvaluation;
  reviewCadence: ReviewCadenceConfig;
  metricsDashboard: MetricIndicator[];
  agentMessages: AgentMessage[];
  moduleGuidance: Record<ModuleKey, ModuleGuidance>;
  launchPlan: LaunchWeek[];
  abandonmentGuardrails: AbandonmentGuardrail[];
}
