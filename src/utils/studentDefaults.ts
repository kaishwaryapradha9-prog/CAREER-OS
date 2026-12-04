import type {
  CareerOsState,
  CuratedOpportunity,
  IntakeProfile,
  InternshipPrepData,
  LearnResource,
  ProfessionalIdentityData,
  ProjectIdea,
  StudentProject,
} from '../types/careerOs';

export const SAMPLE_FIRST_YEAR_PROFILE: IntakeProfile = {
  studentName: 'Aarav Sharma',
  collegeAndMajor: 'B.Tech Computer Science & Engineering · 1st Year (Semester 2)',
  skillLevel: 'Beginner',
  roleAndIndustry: 'First-year CS & AI engineering undergraduate aiming for Software / AI Product Engineering',
  yearsExperience: '0 years industry · 1st-year student (completed basic C & Python lab coursework)',
  horizons: '1 yr: Build 3 deployed projects + attend 2 hackathons · 2–3 yrs: Summer SWE/AI internship · Graduation: High-growth product engineering role',
  optimizingFor: 'Strong technical fundamentals, visible shipped projects, and landing my first internship without burning out on coursework',
  constraints: '6 hours/week outside classes & exams · Laptop + campus Wi-Fi · Zero paid bootcamp budget (free resources only)',
  biggestFrustration: 'Overwhelmed by too many languages and tutorials—do not know what to learn first or how to go from tutorials to real projects',
  strengthsAndCadence: 'Strengths: Curious problem solver, consistent note-taker, good at team coordination · Gap: Git/GitHub, web APIs, DSA · Sunday 15-min review',
};

export const DEFAULT_LEARN_RESOURCES: LearnResource[] = [
  {
    id: 'res-1',
    topic: 'Programming Foundations',
    languageOrSkill: 'Python',
    level: 'Beginner',
    resourceTitle: 'CS50P: Introduction to Programming with Python',
    provider: 'Harvard CS50 (Free)',
    url: 'https://cs50.harvard.edu/python/',
    isFree: true,
    reason: 'Teaches clean problem-solving, functions, file I/O, and unit testing without syntax overwhelm.',
    completed: false,
  },
  {
    id: 'res-2',
    topic: 'Version Control & Collaboration',
    languageOrSkill: 'Git & GitHub',
    level: 'Beginner',
    resourceTitle: 'Git & GitHub Crash Course + Pull Request Practice',
    provider: 'freeCodeCamp / GitHub Skills',
    url: 'https://skills.github.com/',
    isFree: true,
    reason: 'Required for every hackathon, team project, and internship portfolio.',
    completed: false,
  },
  {
    id: 'res-3',
    topic: 'Full-Stack Web Foundations',
    languageOrSkill: 'HTML, CSS, JavaScript & React',
    level: 'Beginner',
    resourceTitle: 'The Odin Project — Foundations & JavaScript Path',
    provider: 'The Odin Project',
    url: 'https://www.theodinproject.com/',
    isFree: true,
    reason: 'Project-first curriculum that avoids passive video tutorial loops.',
    completed: false,
  },
  {
    id: 'res-4',
    topic: 'Data Structures & Algorithms',
    languageOrSkill: 'Arrays, HashMaps, Trees & Recursion',
    level: 'Intermediate',
    resourceTitle: 'NeetCode 150 Roadmap & Visual Walkthroughs',
    provider: 'NeetCode (Free Tier)',
    url: 'https://neetcode.io/roadmap',
    isFree: true,
    reason: 'Structured pattern-by-pattern prep for technical internship screening tests.',
    completed: false,
  },
  {
    id: 'res-5',
    topic: 'Backend & API Engineering',
    languageOrSkill: 'TypeScript, Node.js & SQL',
    level: 'Intermediate',
    resourceTitle: 'Full Stack Open — Modern Web & APIs',
    provider: 'University of Helsinki',
    url: 'https://fullstackopen.com/en/',
    isFree: true,
    reason: 'University-grade free course covering REST APIs, databases, testing, and deployment.',
    completed: false,
  },
  {
    id: 'res-6',
    topic: 'Applied AI Engineering',
    languageOrSkill: 'LLM APIs, Structured Outputs & RAG',
    level: 'Advanced',
    resourceTitle: 'Google AI Studio & Gemini API Quickstarts',
    provider: 'Google AI for Developers',
    url: 'https://ai.google.dev/gemini-api/docs',
    isFree: true,
    reason: 'Turns foundational coding skills into modern AI-powered hackathon & portfolio apps.',
    completed: false,
  },
];

export const DEFAULT_PROJECT_IDEAS: ProjectIdea[] = [
  {
    id: 'idea-1',
    title: 'Campus Study & Deadline CLI / Web Tracker',
    difficulty: 'Beginner',
    description: 'Build a clean tracker for semester assignments, lab deadlines, and attendance targets with local persistence.',
    objectives: [
      'Practice DOM/React state management and form validation',
      'Push clean commits and write a visual README on GitHub',
      'Deploy publicly so classmates can actually test it',
    ],
    techStack: ['HTML/CSS', 'TypeScript', 'React', 'GitHub Pages / Vercel'],
    estimatedHours: 10,
    adopted: false,
  },
  {
    id: 'idea-2',
    title: 'Smart Notes & Flashcard Quizzer from Lecture PDFs',
    difficulty: 'Intermediate',
    description: 'Upload class notes or paste a syllabus topic to generate practice quizzes and track weak chapters.',
    objectives: [
      'Build a real client-server Express route calling an AI API',
      'Design structured JSON responses and error handling',
      'Benchmark accuracy across 3 university subjects',
    ],
    techStack: ['React', 'Node.js', 'Express', 'Gemini API'],
    estimatedHours: 18,
    adopted: false,
  },
  {
    id: 'idea-3',
    title: 'Open-Source Campus Bus / Mess Menu API & Status Board',
    difficulty: 'Intermediate',
    description: 'Create a lightweight REST API + mobile-friendly dashboard solving a daily student campus friction.',
    objectives: [
      'Design REST endpoints with input validation and caching',
      'Collaborate via GitHub Issues & Pull Requests with 2 peers',
      'Collect real user feedback from 20+ hostel/campus peers',
    ],
    techStack: ['TypeScript', 'Express', 'PostgreSQL / SQLite', 'Tailwind CSS'],
    estimatedHours: 24,
    adopted: false,
  },
  {
    id: 'idea-4',
    title: 'Real-Time Code Review & Complexity Helper',
    difficulty: 'Advanced',
    description: 'Analyze student DSA submissions for time/space complexity bottlenecks and edge-case test failures.',
    objectives: [
      'Implement AST or structured code analysis workflows',
      'Run automated test cases and display latency/complexity metrics',
      'Present live architecture trade-offs as an interview capstone',
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'Gemini API'],
    estimatedHours: 32,
    adopted: false,
  },
];

export const DEFAULT_COMPLETED_PROJECTS: StudentProject[] = [
  {
    id: 'proj-1',
    title: 'First-Year Grade & Attendance Calculator',
    description: 'Responsive web tool helping engineering freshmen track 75% attendance thresholds and SGPA targets per subject.',
    techStack: ['JavaScript', 'HTML/CSS', 'LocalStorage'],
    githubUrl: 'https://github.com/student-demo/attendance-sgpa-tracker',
    liveUrl: 'https://attendance-sgpa-demo.example.com',
    outcome: 'Used by 35 classmates during mid-semester exams; cut manual spreadsheet errors.',
    date: '2026-10-18',
    featured: true,
  },
];

export const DEFAULT_CURATED_OPPORTUNITIES: CuratedOpportunity[] = [
  {
    id: 'opp-cur-1',
    title: 'MLH Global Hack Week: Beginners Edition',
    organizer: 'Major League Hacking',
    category: 'Hackathon',
    eligibility: 'All college students · Beginner-friendly (no prior hackathon needed)',
    deadline: '2027-01-15',
    registrationUrl: 'https://ghw.mlh.io/',
    requirements: 'GitHub account + 1–4 person team (solo allowed) + 48h mini-project demo',
    difficulty: 'Beginner-Friendly',
    savedToPipeline: false,
  },
  {
    id: 'opp-cur-2',
    title: 'Google Summer of Code (GSoC) Prep Track',
    organizer: 'Google Open Source',
    category: 'Program',
    eligibility: 'University students 18+ · Open-source contributors',
    deadline: '2027-03-31',
    registrationUrl: 'https://summerofcode.withgoogle.com/',
    requirements: '2–3 merged PRs in a target org + strong technical proposal',
    difficulty: 'Intermediate',
    savedToPipeline: false,
  },
  {
    id: 'opp-cur-3',
    title: 'Smart India Hackathon / Campus Innovation Challenge',
    organizer: 'National / University Innovation Cell',
    category: 'Hackathon',
    eligibility: 'Undergraduate engineering & CS teams (6 members, min 1 female member)',
    deadline: '2027-02-10',
    registrationUrl: 'https://www.sih.gov.in/',
    requirements: 'Problem statement selection + 5-slide pitch deck + working prototype',
    difficulty: 'Beginner-Friendly',
    savedToPipeline: false,
  },
  {
    id: 'opp-cur-4',
    title: 'STEP / Freshman-Sophomore Engineering Internship Prep',
    organizer: 'Tech University Early-Career Programs',
    category: 'Internship',
    eligibility: '1st & 2nd year CS/Engineering undergraduates',
    deadline: '2027-02-28',
    registrationUrl: 'https://buildyourfuture.withgoogle.com/programs',
    requirements: '1-page resume, 2 completed coding projects, foundational arrays/strings DSA',
    difficulty: 'Intermediate',
    savedToPipeline: false,
  },
  {
    id: 'opp-cur-5',
    title: 'Git & Open Source First-Contribution Workshop',
    organizer: 'Campus Developer Student Club',
    category: 'Workshop',
    eligibility: 'Open to all first-year & beginner students',
    deadline: '2026-12-20',
    registrationUrl: 'https://gdg.community.dev/',
    requirements: 'Laptop with Git installed + GitHub student account',
    difficulty: 'Beginner-Friendly',
    savedToPipeline: false,
  },
  {
    id: 'opp-cur-6',
    title: 'ICPC / Weekly Rated Coding Contests (Div 3–4)',
    organizer: 'Codeforces & Campus CP Club',
    category: 'Competition',
    eligibility: 'All undergraduate students',
    deadline: '2026-12-30',
    registrationUrl: 'https://codeforces.com/',
    requirements: 'C++ / Python / Java fluency for timed 2-hour algorithmic rounds',
    difficulty: 'Intermediate',
    savedToPipeline: false,
  },
];

export const DEFAULT_IDENTITY: ProfessionalIdentityData = {
  headline: 'First-Year CS Undergraduate · Learning Full-Stack Web & Applied AI',
  summary:
    'Curious first-year Computer Science student building practical web tools and strengthening Python, TypeScript, and data structures fundamentals. Seeking beginner hackathons, open-source issues, and campus builder teams.',
  educationLine: 'B.Tech in Computer Science & Engineering · Expected 2030',
  targetRoles: ['Software Engineering Intern', 'Frontend / Full-Stack Builder', 'AI Hackathon Contributor'],
  linkedinChecklist: [
    { id: 'li-1', item: 'Use a clean headshot and specific student headline (Role Interest + Top Stack)', done: true },
    { id: 'li-2', item: 'Write a 3-sentence About section highlighting what you are building right now', done: false },
    { id: 'li-3', item: 'Add Featured links to 2 deployed projects or GitHub repos', done: false },
    { id: 'li-4', item: 'Connect with 5 college seniors, club leads, and hackathon teammates with a short note', done: false },
  ],
  githubChecklist: [
    { id: 'gh-1', item: 'Create a clean profile README listing current skills and what you are learning', done: false },
    { id: 'gh-2', item: 'Pin top 3 repositories (never pin empty fork repos)', done: false },
    { id: 'gh-3', item: 'Every pinned repo has a clear README: Problem, Screenshot/Demo, Tech Stack, Run Steps', done: false },
    { id: 'gh-4', item: 'Consistent small commits across project weeks rather than one giant upload', done: false },
  ],
  resumeBullets: [
    {
      id: 'rb-1',
      sourceTitle: 'First-Year Grade & Attendance Calculator',
      bullet:
        'Built a responsive attendance and SGPA tracker in JavaScript and HTML/CSS used by 35+ classmates to monitor 75% eligibility thresholds.',
    },
  ],
};

export const DEFAULT_INTERNSHIP_PREP: InternshipPrepData = {
  technicalTopics: [
    {
      id: 'prep-1',
      topic: 'Arrays, Strings & Two Pointers',
      category: 'DSA & Problem Solving',
      mastery: 2,
      nextDrill: 'Solve 5 easy problems on NeetCode without looking at hints',
      done: false,
    },
    {
      id: 'prep-2',
      topic: 'Git Branching, PRs & Debugging',
      category: 'Web & Systems',
      mastery: 2,
      nextDrill: 'Create a feature branch, open a PR, and merge cleanly on a practice repo',
      done: false,
    },
    {
      id: 'prep-3',
      topic: 'HTTP, REST APIs & JSON Handling',
      category: 'Web & Systems',
      mastery: 1,
      nextDrill: 'Build a small client calling a public API with loading & error states',
      done: false,
    },
    {
      id: 'prep-4',
      topic: 'Quantitative & Logical Reasoning Basics',
      category: 'Aptitude & Reasoning',
      mastery: 3,
      nextDrill: 'Complete one 20-minute timed campus placement aptitude practice set',
      done: false,
    },
    {
      id: 'prep-5',
      topic: '60-Second Project Walkthrough Pitch',
      category: 'Communication',
      mastery: 2,
      nextDrill: 'Record a 1-minute explanation of your latest project (Problem -> Build -> Impact)',
      done: false,
    },
  ],
  prepSchedule: [
    {
      id: 'ps-1',
      weekLabel: 'Week 1',
      focus: 'Resume & GitHub Cleanup',
      task: 'Finalize a clean 1-page student resume and polish 1 pinned GitHub README.',
      done: false,
    },
    {
      id: 'ps-2',
      weekLabel: 'Week 2',
      focus: 'Core DSA Patterns',
      task: 'Complete 8 beginner array/hashmap problems and log mistakes in a review note.',
      done: false,
    },
    {
      id: 'ps-3',
      weekLabel: 'Week 3',
      focus: 'Mock Behavioral + Project Story',
      task: 'Practice explaining 2 projects using Problem -> Action -> Measurable Result.',
      done: false,
    },
    {
      id: 'ps-4',
      weekLabel: 'Week 4',
      focus: 'Applications & Hackathon Ship',
      task: 'Apply to 3 beginner programs/internships and submit 1 hackathon demo.',
      done: false,
    },
  ],
  resumeNotes:
    'Keep your student resume strictly 1 page. Lead with Education + Technical Skills + 2–3 real Projects with measurable outcomes before adding club volunteer work.',
};

export function createDemoStudentOs(profile: IntakeProfile = SAMPLE_FIRST_YEAR_PROFILE): CareerOsState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    generatedAt: new Date().toISOString(),
    isDemoMode: true,
    profile,
    strategistOverview:
      'Demo Student Preview (Offline Sample — run "Generate Career OS" with Gemini for live AI synthesis). As a first-year engineering student, your single highest-leverage move is escaping passive tutorial loops by shipping 2 small, real projects on GitHub and entering 1 beginner hackathon this semester.',
    northStar: {
      statement:
        'Become a builder-first CS undergraduate who learns core fundamentals by shipping practical software and collaborating in student teams.',
      oneYearTarget:
        'Ship 3 public GitHub projects, master Python + TypeScript basics, and complete 1 beginner hackathon with a working demo.',
      threeYearTarget:
        'Secure a strong software or AI product engineering summer internship through proven project work and DSA readiness.',
      tenYearDirection:
        'Lead high-impact engineering products or found a technical startup solving real-world workflow problems.',
      values: ['Learning by building', 'Consistent weekly habits', 'Generous peer collaboration'],
      nonNegotiables: [
        'Protect core semester GPA and exam weeks',
        'Zero paid bootcamp upsells—use free high-signal resources',
        'Never stay stuck watching tutorials without writing code',
      ],
      careerBets: [
        {
          id: 'bet-1',
          bet: 'Build-First Full-Stack + AI Portfolio',
          rationale: 'Recruiters and hackathon teams filter on live demos and GitHub commits far more than course certificates.',
          leadingSignal: '2 deployed projects with clean READMEs within 90 days',
          killCriteria: 'If a stack blocks progress for >2 weeks, switch to a simpler template and ship.',
        },
        {
          id: 'bet-2',
          bet: 'Campus & Online Beginner Hackathons',
          rationale: '48-hour sprints compress months of teamwork, Git, and presentation skills into one weekend.',
          leadingSignal: '1 hackathon team formed and 1 demo submitted this semester',
          killCriteria: 'Skip overlapping hackathons during mid-term exam weeks.',
        },
      ],
      tradeoffRecommendation:
        'Optimize for depth in 1 primary language (Python or TypeScript) and 2 finished projects rather than collecting 6 half-finished certificates. Finished small tools beat ambitious unfinished clones.',
    },
    skillsMap: {
      compoundingAdvantages: [
        'Early curiosity and low-ego willingness to ship small utilities for classmates',
        'Organized study habits that make 6 focused hours/week compound across 4 years',
      ],
      priorityGaps: [
        'Git & GitHub workflow (branches, PRs, clean READMEs)',
        'Connecting frontend UI to backend APIs and solving beginner DSA patterns',
      ],
      skills: [
        {
          id: 'sk-1',
          skill: 'Python & Programming Logic',
          strength: 2,
          marketDemand: 5,
          category: 'Bridge Priority',
          actionNote: 'Finish CS50P problem sets and build 1 script tool.',
        },
        {
          id: 'sk-2',
          skill: 'Git & GitHub Collaboration',
          strength: 1,
          marketDemand: 5,
          category: 'Bridge Priority',
          actionNote: 'Use Git branches & meaningful commits on every class project.',
        },
        {
          id: 'sk-3',
          skill: 'HTML, CSS & TypeScript/React',
          strength: 2,
          marketDemand: 5,
          category: 'Bridge Priority',
          actionNote: 'Build 2 clean interactive UI projects without copying blindly.',
        },
        {
          id: 'sk-4',
          skill: 'Team Communication & Documentation',
          strength: 4,
          marketDemand: 4,
          category: 'Compounding Advantage',
          actionNote: 'Own README docs and demo pitch decks in hackathon teams.',
        },
      ],
    },
    evidenceLog: [
      {
        id: 'ev-1',
        date: '2026-10-18',
        title: 'Built First-Year Grade & Attendance Calculator',
        category: 'Project',
        impactMetric: '35+ classmates used tool before mid-sems',
        storyContext: 'Turned a personal spreadsheet frustration into a clean browser app with persistent storage.',
      },
      {
        id: 'ev-2',
        date: '2026-11-05',
        title: 'Completed Intro Python Lab Capstone',
        category: 'Certificate',
        impactMetric: '100% lab test pass · 0 late submissions',
        storyContext: 'Built foundational confidence with loops, functions, and file parsing.',
      },
    ],
    opportunityPipeline: [
      {
        id: 'op-1',
        name: 'MLH Global Hack Week: Beginners Edition',
        type: 'Hackathon',
        stage: 'Target',
        nextAction: 'Register and ask 2 classmates to form a beginner squad',
        dueDate: '2027-01-10',
        northStarFit: 5,
      },
      {
        id: 'op-2',
        name: 'Campus Developer Club Web Jam',
        type: 'Workshop',
        stage: 'Applied',
        nextAction: 'Attend Saturday Git & React starter session',
        dueDate: '2026-12-14',
        northStarFit: 4,
      },
    ],
    curatedOpportunities: DEFAULT_CURATED_OPPORTUNITIES,
    networkEngine: {
      weeklyTouchpointTarget: 2,
      contacts: [
        {
          id: 'nc-1',
          name: 'Riya Patel',
          roleAndOrg: '3rd-Year CSE Senior · GDSC Web Lead',
          tier: 'Senior / Alumni',
          cadenceDays: 30,
          lastTouchDate: today,
          valueAddIdea: 'Share your latest project link and ask 1 specific question on hackathon prep',
          touchedThisWeek: false,
        },
        {
          id: 'nc-2',
          name: 'Kabir Verma',
          roleAndOrg: '1st-Year Classmate · Backend Curious',
          tier: 'Classmate / Peer',
          cadenceDays: 14,
          lastTouchDate: today,
          valueAddIdea: 'Invite to pair-program for 45 mins on a beginner hackathon idea',
          touchedThisWeek: true,
        },
      ],
    },
    learningPlan: {
      quarterTheme: 'From Tutorials to Two Shipped Projects + Git Fluency',
      goals: [
        {
          id: 'lg-1',
          skillGoal: 'Git, GitHub & Clean Repo Documentation',
          whyItMatters: 'Prerequisite for team hackathons and internship credibility.',
          practiceProject: 'Migrate existing class mini-programs into documented GitHub repos',
          proofArtifact: 'Pinned GitHub profile with 2 repos + screenshots',
          targetDay: 'Week 2',
          timeframe: 'Weekly',
          level: 'Beginner',
          status: 'In Progress',
        },
        {
          id: 'lg-2',
          skillGoal: 'Interactive Frontend with React & TypeScript',
          whyItMatters: 'Fastest way for first-year students to turn ideas into live demos.',
          practiceProject: 'Campus Study & Deadline Tracker',
          proofArtifact: 'Live deployed URL tested by 5 peers',
          targetDay: 'Month 2',
          timeframe: 'Monthly',
          level: 'Beginner',
          status: 'Not Started',
        },
        {
          id: 'lg-3',
          skillGoal: 'Beginner Data Structures (Arrays, HashMaps, Stacks)',
          whyItMatters: 'Builds problem-solving speed for sophomore internship tests.',
          practiceProject: 'Solve 20 curated easy problems with written explanations',
          proofArtifact: 'GitHub DSA study log with complexity notes',
          targetDay: 'End of Semester',
          timeframe: 'Semester',
          level: 'Intermediate',
          status: 'Not Started',
        },
      ],
    },
    learnResources: DEFAULT_LEARN_RESOURCES,
    projectsPortfolio: {
      ideas: DEFAULT_PROJECT_IDEAS,
      completedProjects: DEFAULT_COMPLETED_PROJECTS,
    },
    professionalIdentity: DEFAULT_IDENTITY,
    internshipPrep: DEFAULT_INTERNSHIP_PREP,
    decisionFramework: {
      optionTitle: 'Joining a Weekend Beginner Hackathon vs. Passive Video Course',
      passesNonNegotiables: true,
      nonNegotiableCheckNote: 'Does not clash with exam week and uses free tools only.',
      criteria: [
        { id: 'dc-1', criterion: 'Hands-on building & shipped output', weight: 35, score: 5, notes: 'Forces a real demo in 48 hours' },
        { id: 'dc-2', criterion: 'Resume & portfolio proof value', weight: 25, score: 5, notes: 'Adds GitHub repo + teamwork story' },
        { id: 'dc-3', criterion: 'Peer network & mentorship gain', weight: 20, score: 4, notes: 'Meet seniors and teammates' },
        { id: 'dc-4', criterion: 'Academic GPA protection', weight: 20, score: 4, notes: 'Weekend-only commitment' },
      ],
    },
    reviewCadence: {
      weeklyQuestions: [
        'What code or project artifact did I ship or push to GitHub this week?',
        'Did I protect my coursework/exam priorities while keeping my 6-hour builder habit?',
        'Which 1–2 seniors, classmates, or mentors did I connect with this week?',
        'What is the single smallest coding task I will finish next week?',
      ],
      monthlyQuestions: [
        'Which skill moved forward most this month, and where am I stuck in tutorial mode?',
        'Is my Evidence Log / Portfolio updated with every mini-project and workshop win?',
        'Are there upcoming beginner hackathons or early-career programs closing next month?',
      ],
      quarterlyQuestions: [
        'Looking back at this semester, which career bet produced real excitement and proof?',
        'Do my 1-year and graduation targets still reflect what I enjoy building?',
        'What is my single theme for next semester (e.g. DSA + Open Source, or Full-Stack + Hackathon)?',
      ],
      entries: [],
    },
    metricsDashboard: [
      { id: 'm-1', name: 'Focused Coding Hours / Week', type: 'Leading', target: '6', current: '4', unit: 'hrs', cadence: 'Weekly', note: 'Hands-on coding outside lectures' },
      { id: 'm-2', name: 'GitHub Commits / Week', type: 'Leading', target: '5', current: '3', unit: 'commits', cadence: 'Weekly', note: 'Small steady commits over cramming' },
      { id: 'm-3', name: 'DSA Problems Solved', type: 'Leading', target: '3', current: '2', unit: 'probs/wk', cadence: 'Weekly', note: 'Focus on understanding patterns' },
      { id: 'm-4', name: 'Network Touchpoints', type: 'Leading', target: '2', current: '1', unit: 'chats/wk', cadence: 'Weekly', note: 'Peers, seniors, or alumni' },
      { id: 'm-5', name: 'Shipped Portfolio Projects', type: 'Lagging', target: '3', current: '1', unit: 'projects', cadence: 'Semester', note: 'Deployed with clean README' },
      { id: 'm-6', name: 'Hackathons & Programs Entered', type: 'Lagging', target: '2', current: '0', unit: 'events', cadence: 'Semester', note: 'Submit working demo' },
    ],
    agentMessages: [
      {
        id: 'msg-welcome',
        role: 'assistant',
        content:
          'Welcome to your Student Career Operating System. Ask me anything—from what language to learn next, which beginner project to build this weekend, how to rewrite a resume bullet, or how to prepare for your first technical interview.',
        nextBestAction: {
          label: 'Pick Your First Beginner Project in Build & Showcase',
          targetSection: 'buildShowcase',
        },
        timestamp: new Date().toISOString(),
      },
    ],
    moduleGuidance: {
      northStar: {
        exampleSummary: 'Example tailored for a 1st-year CS undergraduate avoiding tutorial overwhelm.',
        exampleItems: [
          { label: '1-Year Focus', detail: 'Ship 3 small real-world tools and participate in 1 beginner hackathon.' },
          { label: 'Non-Negotiable', detail: 'Never sacrifice semester exam fundamentals for random side quests.' },
        ],
        mvpSteps: [
          'Write one honest 1-year target that feels achievable alongside classes.',
          'Add 2 hard boundaries (such as exam weeks and zero paid courses).',
          'Pick 1 main career bet for this semester.',
        ],
        mvpTimeMinutes: 15,
      },
      skillsMap: {
        exampleSummary: 'Honest beginner audit separating high-demand fundamentals from nice-to-have distractions.',
        exampleItems: [
          { label: 'Bridge First', detail: 'Git/GitHub and 1 core programming language before chasing 5 frameworks.' },
          { label: 'Advantage', detail: 'Clear documentation and reliability in student team projects.' },
        ],
        mvpSteps: [
          'Rate your top 4 technical & soft skills honestly from 1 to 5.',
          'Mark only 1–2 skills as Bridge Priority for this month.',
          'Set distracting buzzword frameworks to Ignore for now.',
        ],
        mvpTimeMinutes: 15,
      },
      evidenceLog: {
        exampleSummary: 'Track every lab project, club workshop, and hackathon demo while details are fresh.',
        exampleItems: [
          { label: 'Project Win', detail: 'Attendance calculator used by 35 classmates during mid-sems.' },
        ],
        mvpSteps: [
          'Log 1 class assignment or personal mini-project you already completed.',
          'Write down 1 concrete result or what problem it solved.',
        ],
        mvpTimeMinutes: 10,
      },
      opportunityPipeline: {
        exampleSummary: 'Keep 2–3 beginner-friendly hackathons or campus programs queued ahead of deadlines.',
        exampleItems: [
          { label: 'Target', detail: 'MLH Global Hack Week Beginners Edition — zero prior wins required.' },
        ],
        mvpSteps: [
          'Open the Opportunities block and save 2 beginner-friendly events to your tracker.',
          'Set a concrete Next Action with a date for the nearest deadline.',
        ],
        mvpTimeMinutes: 15,
      },
      networkEngine: {
        exampleSummary: 'Start with 2 approachable contacts: a helpful 3rd-year senior and a motivated classmate.',
        exampleItems: [
          { label: 'Peer Ally', detail: 'Classmate to pair-program with on Saturday mornings.' },
          { label: 'Senior', detail: 'Campus club lead who recently finished an internship.' },
        ],
        mvpSteps: [
          'Add 1 classmate and 1 college senior or professor to your engine.',
          'Send one short, specific message asking for 10 minutes of advice.',
        ],
        mvpTimeMinutes: 15,
      },
      learningPlan: {
        exampleSummary: 'Pair every concept you study with a concrete micro-project so learning sticks.',
        exampleItems: [
          { label: 'Weekly Milestone', detail: 'Set up Git branches and push clean READMEs on existing code.' },
        ],
        mvpSteps: [
          'Limit your active roadmap to 3 milestones (Weekly, Monthly, Semester).',
          'Attach a specific Proof Artifact to each goal.',
        ],
        mvpTimeMinutes: 15,
      },
      decisionFramework: {
        exampleSummary: 'Use objective weights when deciding between a hackathon, club role, or extra coursework.',
        exampleItems: [
          { label: 'Rule', detail: 'Anything scoring below 3.2/5 or threatening exam prep gets skipped politely.' },
        ],
        mvpSteps: [
          'Enter one club, hackathon, or elective decision you are weighing this week.',
          'Check the non-negotiables gate first before scoring.',
        ],
        mvpTimeMinutes: 10,
      },
      reviewCadence: {
        exampleSummary: 'A 15-minute Sunday evening check-in keeps your week deliberate without stealing study time.',
        exampleItems: [
          { label: 'Sunday Habit', detail: 'Check what code you shipped, log 1 win, and pick Monday’s first step.' },
        ],
        mvpSteps: [
          'Start the 15-minute Weekly timer and answer the 4 reflection prompts.',
          'Save your first check-in entry to start your streak.',
        ],
        mvpTimeMinutes: 15,
      },
      metricsDashboard: {
        exampleSummary: 'Track controllable weekly effort (coding hours, commits, problems) alongside outcomes.',
        exampleItems: [
          { label: 'Leading Focus', detail: '6 coding hours/week matters more in Year 1 than internship offer counts.' },
        ],
        mvpSteps: [
          'Update your current weekly numbers in the table.',
          'Pick 1 metric to nudge up by +1 this coming week.',
        ],
        mvpTimeMinutes: 10,
      },
    },
    launchPlan: [
      {
        week: 1,
        title: 'Foundation & Git Setup',
        focus: 'Stop guessing what to learn and establish your baseline.',
        tasks: [
          { id: 'lw-1-1', text: 'Complete Discover profile and lock 1 primary programming language', done: false },
          { id: 'lw-1-2', text: 'Create or clean up your GitHub account and push 1 existing lab/mini project', done: false },
          { id: 'lw-1-3', text: 'Bookmark 2 free resources in Learn & Upskill and ignore the rest', done: false },
        ],
      },
      {
        week: 2,
        title: 'First Mini-Project & Peer Circle',
        focus: 'Move from passive watching to building something small.',
        tasks: [
          { id: 'lw-2-1', text: 'Adopt 1 Beginner project idea in Build & Showcase and build the MVP', done: false },
          { id: 'lw-2-2', text: 'Invite 1 classmate or senior into your Network Engine for project feedback', done: false },
          { id: 'lw-2-3', text: 'Run your first 15-minute Sunday Weekly Review', done: false },
        ],
      },
      {
        week: 3,
        title: 'Deploy, Document & Identity',
        focus: 'Turn code into visible proof on LinkedIn, GitHub, and your resume.',
        tasks: [
          { id: 'lw-3-1', text: 'Deploy your mini-project and write a clear README with screenshots', done: false },
          { id: 'lw-3-2', text: 'Record the project in Evidence Log and generate 1 resume bullet in Identity', done: false },
          { id: 'lw-3-3', text: 'Save 2 beginner hackathons or student programs from Opportunities', done: false },
        ],
      },
      {
        week: 4,
        title: 'Hackathon / Prep Sprint',
        focus: 'Test your skills in a real deadline or beginner interview drill.',
        tasks: [
          { id: 'lw-4-1', text: 'Solve 5 beginner DSA problems in Internships & Jobs prep tracker', done: false },
          { id: 'lw-4-2', text: 'Submit an application or register for your first hackathon/workshop', done: false },
          { id: 'lw-4-3', text: 'Ask the AI Career Agent to audit your 30-day progress and set Month 2 goals', done: false },
        ],
      },
    ],
    abandonmentGuardrails: [
      {
        id: 'ag-1',
        failureMode: 'Tutorial Hell (Watching Without Shipping)',
        whyItHappens: 'Watching 20-hour video courses feels productive without risking the frustration of bugs.',
        counterRule: 'Cap video learning at 30% of weekly hours. Every resource must end with a mini-project pushed to GitHub.',
      },
      {
        id: 'ag-2',
        failureMode: 'Tech Stack Hopping Every Two Weeks',
        whyItHappens: 'Seeing seniors or social media hype new AI/web frameworks makes beginners restart from zero.',
        counterRule: 'Commit to one language and stack for 90 days; park new tools in a "Later" note.',
      },
      {
        id: 'ag-3',
        failureMode: 'Exam-Week System Collapse',
        whyItHappens: 'Students abandon weekly career habits completely during mid-terms and never restart afterwards.',
        counterRule: 'Switch to a 10-minute "Exam Survival Mode" (just 1 check-in) during exams, then resume normal pace.',
      },
      {
        id: 'ag-4',
        failureMode: 'Imposter Syndrome & Comparison Trap',
        whyItHappens: 'Comparing your Year 1 Day 10 to a 4th-year student’s internship resume kills motivation.',
        counterRule: 'Measure only against your own Metrics Dashboard and shipped Evidence Log from 30 days ago.',
      },
    ],
  };
}

export function normalizeCareerOsState(raw: Partial<CareerOsState>): CareerOsState {
  const demo = createDemoStudentOs();
  const profile: IntakeProfile = {
    ...demo.profile,
    ...(raw.profile ?? {}),
    studentName: raw.profile?.studentName || 'Student Builder',
    collegeAndMajor:
      raw.profile?.collegeAndMajor || raw.profile?.roleAndIndustry || demo.profile.collegeAndMajor,
    skillLevel:
      raw.profile?.skillLevel === 'Beginner' ||
      raw.profile?.skillLevel === 'Intermediate' ||
      raw.profile?.skillLevel === 'Advanced'
        ? raw.profile.skillLevel
        : 'Beginner',
  };

  return {
    ...demo,
    ...raw,
    profile,
    curatedOpportunities:
      raw.curatedOpportunities && raw.curatedOpportunities.length > 0
        ? raw.curatedOpportunities
        : demo.curatedOpportunities,
    learnResources:
      raw.learnResources && raw.learnResources.length > 0
        ? raw.learnResources
        : demo.learnResources,
    projectsPortfolio: {
      ideas:
        raw.projectsPortfolio?.ideas && raw.projectsPortfolio.ideas.length > 0
          ? raw.projectsPortfolio.ideas
          : demo.projectsPortfolio.ideas,
      completedProjects:
        raw.projectsPortfolio?.completedProjects ?? demo.projectsPortfolio.completedProjects,
    },
    professionalIdentity: {
      ...demo.professionalIdentity,
      ...(raw.professionalIdentity ?? {}),
    },
    internshipPrep: {
      ...demo.internshipPrep,
      ...(raw.internshipPrep ?? {}),
    },
    agentMessages:
      raw.agentMessages && raw.agentMessages.length > 0
        ? raw.agentMessages
        : demo.agentMessages,
    learningPlan: {
      quarterTheme: raw.learningPlan?.quarterTheme || demo.learningPlan.quarterTheme,
      goals: (raw.learningPlan?.goals ?? demo.learningPlan.goals).map((g) => ({
        ...g,
        timeframe: g.timeframe || 'Monthly',
        level: g.level || profile.skillLevel,
      })),
    },
  };
}
