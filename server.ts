import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { CareerOsState, IntakeProfile } from './src/types/careerOs.ts';
import {
  DEFAULT_CURATED_OPPORTUNITIES,
  DEFAULT_IDENTITY,
  DEFAULT_INTERNSHIP_PREP,
  DEFAULT_LEARN_RESOURCES,
  DEFAULT_PROJECT_IDEAS,
} from './src/utils/studentDefaults.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const guidanceSchema = {
  type: Type.OBJECT,
  properties: {
    exampleSummary: { type: Type.STRING },
    exampleItems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ['label', 'detail'],
      },
    },
    mvpSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    mvpTimeMinutes: { type: Type.INTEGER },
  },
  required: ['exampleSummary', 'exampleItems', 'mvpSteps', 'mvpTimeMinutes'],
};

const careerOsResponseSchema = {
  type: Type.OBJECT,
  properties: {
    strategistOverview: { type: Type.STRING },
    northStar: {
      type: Type.OBJECT,
      properties: {
        statement: { type: Type.STRING },
        oneYearTarget: { type: Type.STRING },
        threeYearTarget: { type: Type.STRING },
        tenYearDirection: { type: Type.STRING },
        values: { type: Type.ARRAY, items: { type: Type.STRING } },
        nonNegotiables: { type: Type.ARRAY, items: { type: Type.STRING } },
        careerBets: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              bet: { type: Type.STRING },
              rationale: { type: Type.STRING },
              leadingSignal: { type: Type.STRING },
              killCriteria: { type: Type.STRING },
            },
            required: ['id', 'bet', 'rationale', 'leadingSignal', 'killCriteria'],
          },
        },
        tradeoffRecommendation: { type: Type.STRING },
      },
      required: [
        'statement',
        'oneYearTarget',
        'threeYearTarget',
        'tenYearDirection',
        'values',
        'nonNegotiables',
        'careerBets',
        'tradeoffRecommendation',
      ],
    },
    skillsMap: {
      type: Type.OBJECT,
      properties: {
        compoundingAdvantages: { type: Type.ARRAY, items: { type: Type.STRING } },
        priorityGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
        skills: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              skill: { type: Type.STRING },
              strength: { type: Type.INTEGER },
              marketDemand: { type: Type.INTEGER },
              category: { type: Type.STRING },
              actionNote: { type: Type.STRING },
            },
            required: ['id', 'skill', 'strength', 'marketDemand', 'category', 'actionNote'],
          },
        },
      },
      required: ['compoundingAdvantages', 'priorityGaps', 'skills'],
    },
    evidenceLog: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          date: { type: Type.STRING },
          title: { type: Type.STRING },
          category: { type: Type.STRING },
          impactMetric: { type: Type.STRING },
          storyContext: { type: Type.STRING },
        },
        required: ['id', 'date', 'title', 'category', 'impactMetric', 'storyContext'],
      },
    },
    opportunityPipeline: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          type: { type: Type.STRING },
          stage: { type: Type.STRING },
          nextAction: { type: Type.STRING },
          dueDate: { type: Type.STRING },
          northStarFit: { type: Type.INTEGER },
        },
        required: ['id', 'name', 'type', 'stage', 'nextAction', 'dueDate', 'northStarFit'],
      },
    },
    networkEngine: {
      type: Type.OBJECT,
      properties: {
        weeklyTouchpointTarget: { type: Type.INTEGER },
        contacts: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              roleAndOrg: { type: Type.STRING },
              tier: { type: Type.STRING },
              cadenceDays: { type: Type.INTEGER },
              lastTouchDate: { type: Type.STRING },
              valueAddIdea: { type: Type.STRING },
              touchedThisWeek: { type: Type.BOOLEAN },
            },
            required: [
              'id',
              'name',
              'roleAndOrg',
              'tier',
              'cadenceDays',
              'lastTouchDate',
              'valueAddIdea',
              'touchedThisWeek',
            ],
          },
        },
      },
      required: ['weeklyTouchpointTarget', 'contacts'],
    },
    learningPlan: {
      type: Type.OBJECT,
      properties: {
        quarterTheme: { type: Type.STRING },
        goals: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              skillGoal: { type: Type.STRING },
              whyItMatters: { type: Type.STRING },
              practiceProject: { type: Type.STRING },
              proofArtifact: { type: Type.STRING },
              targetDay: { type: Type.STRING },
              timeframe: { type: Type.STRING },
              level: { type: Type.STRING },
              status: { type: Type.STRING },
            },
            required: [
              'id',
              'skillGoal',
              'whyItMatters',
              'practiceProject',
              'proofArtifact',
              'targetDay',
              'timeframe',
              'level',
              'status',
            ],
          },
        },
      },
      required: ['quarterTheme', 'goals'],
    },
    learnResources: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          topic: { type: Type.STRING },
          languageOrSkill: { type: Type.STRING },
          level: { type: Type.STRING },
          resourceTitle: { type: Type.STRING },
          provider: { type: Type.STRING },
          url: { type: Type.STRING },
          isFree: { type: Type.BOOLEAN },
          reason: { type: Type.STRING },
          completed: { type: Type.BOOLEAN },
        },
        required: [
          'id',
          'topic',
          'languageOrSkill',
          'level',
          'resourceTitle',
          'provider',
          'url',
          'isFree',
          'reason',
          'completed',
        ],
      },
    },
    projectIdeas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          difficulty: { type: Type.STRING },
          description: { type: Type.STRING },
          objectives: { type: Type.ARRAY, items: { type: Type.STRING } },
          techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
          estimatedHours: { type: Type.INTEGER },
        },
        required: ['id', 'title', 'difficulty', 'description', 'objectives', 'techStack', 'estimatedHours'],
      },
    },
    professionalIdentity: {
      type: Type.OBJECT,
      properties: {
        headline: { type: Type.STRING },
        summary: { type: Type.STRING },
        educationLine: { type: Type.STRING },
        targetRoles: { type: Type.ARRAY, items: { type: Type.STRING } },
        resumeBullets: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              sourceTitle: { type: Type.STRING },
              bullet: { type: Type.STRING },
            },
            required: ['id', 'sourceTitle', 'bullet'],
          },
        },
      },
      required: ['headline', 'summary', 'educationLine', 'targetRoles', 'resumeBullets'],
    },
    decisionFramework: {
      type: Type.OBJECT,
      properties: {
        optionTitle: { type: Type.STRING },
        passesNonNegotiables: { type: Type.BOOLEAN },
        nonNegotiableCheckNote: { type: Type.STRING },
        criteria: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              criterion: { type: Type.STRING },
              weight: { type: Type.INTEGER },
              score: { type: Type.INTEGER },
              notes: { type: Type.STRING },
            },
            required: ['id', 'criterion', 'weight', 'score', 'notes'],
          },
        },
      },
      required: ['optionTitle', 'passesNonNegotiables', 'nonNegotiableCheckNote', 'criteria'],
    },
    reviewCadence: {
      type: Type.OBJECT,
      properties: {
        weeklyQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
        monthlyQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
        quarterlyQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['weeklyQuestions', 'monthlyQuestions', 'quarterlyQuestions'],
    },
    metricsDashboard: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          type: { type: Type.STRING },
          target: { type: Type.STRING },
          current: { type: Type.STRING },
          unit: { type: Type.STRING },
          cadence: { type: Type.STRING },
          note: { type: Type.STRING },
        },
        required: ['id', 'name', 'type', 'target', 'current', 'unit', 'cadence', 'note'],
      },
    },
    moduleGuidance: {
      type: Type.OBJECT,
      properties: {
        northStar: guidanceSchema,
        skillsMap: guidanceSchema,
        evidenceLog: guidanceSchema,
        opportunityPipeline: guidanceSchema,
        networkEngine: guidanceSchema,
        learningPlan: guidanceSchema,
        decisionFramework: guidanceSchema,
        reviewCadence: guidanceSchema,
        metricsDashboard: guidanceSchema,
      },
      required: [
        'northStar',
        'skillsMap',
        'evidenceLog',
        'opportunityPipeline',
        'networkEngine',
        'learningPlan',
        'decisionFramework',
        'reviewCadence',
        'metricsDashboard',
      ],
    },
    launchPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          week: { type: Type.INTEGER },
          title: { type: Type.STRING },
          focus: { type: Type.STRING },
          tasks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                text: { type: Type.STRING },
                done: { type: Type.BOOLEAN },
              },
              required: ['id', 'text', 'done'],
            },
          },
        },
        required: ['week', 'title', 'focus', 'tasks'],
      },
    },
    abandonmentGuardrails: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          failureMode: { type: Type.STRING },
          whyItHappens: { type: Type.STRING },
          counterRule: { type: Type.STRING },
        },
        required: ['id', 'failureMode', 'whyItHappens', 'counterRule'],
      },
    },
  },
  required: [
    'strategistOverview',
    'northStar',
    'skillsMap',
    'evidenceLog',
    'opportunityPipeline',
    'networkEngine',
    'learningPlan',
    'learnResources',
    'projectIdeas',
    'professionalIdentity',
    'decisionFramework',
    'reviewCadence',
    'metricsDashboard',
    'moduleGuidance',
    'launchPlan',
    'abandonmentGuardrails',
  ],
};

function normalizeCategory(
  val: string
): 'Compounding Advantage' | 'Bridge Priority' | 'Maintain' | 'Ignore' {
  if (
    val === 'Compounding Advantage' ||
    val === 'Bridge Priority' ||
    val === 'Maintain' ||
    val === 'Ignore'
  ) {
    return val;
  }
  const lower = val.toLowerCase();
  if (lower.includes('compound') || lower.includes('advantage')) return 'Compounding Advantage';
  if (lower.includes('bridge') || lower.includes('gap')) return 'Bridge Priority';
  if (lower.includes('ignore') || lower.includes('delegate')) return 'Ignore';
  return 'Maintain';
}

function normalizeLevel(val: string): 'Beginner' | 'Intermediate' | 'Advanced' {
  const lower = (val || '').toLowerCase();
  if (lower.includes('adv')) return 'Advanced';
  if (lower.includes('inter')) return 'Intermediate';
  return 'Beginner';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.post('/api/generate-os', async (req, res) => {
    try {
      const profile = req.body?.profile as IntakeProfile | undefined;
      if (!profile || typeof profile !== 'object') {
        res.status(400).json({ error: 'Missing student intake profile payload.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets, or use the offline Demo Preview option.',
        });
        return;
      }

      const systemInstruction = `You are an encouraging, sharp student career strategist and engineering mentor. Build a realistic, beginner-accessible, AI-connected Student Career Operating System tailored specifically to this college student's degree, year, current skill level (${profile.skillLevel}), career goals, constraints, and frustrations.

Critical guidelines:
- Make everything realistic for college students (especially 1st-year or early-career engineering students if indicated—never fabricate corporate director/VP experience!).
- Recommend FREE, reputable learning resources (e.g. CS50, freeCodeCamp, The Odin Project, MIT OCW, NeetCode, Full Stack Open, MDN, Kaggle, official docs) with real URLs.
- Suggest 4 concrete projectIdeas spanning Beginner, Intermediate, and Advanced levels matched to their interests.
- Use valid enum strings:
  - skillsMap.skills[].category: "Compounding Advantage" | "Bridge Priority" | "Maintain" | "Ignore"
  - evidenceLog[].category: "Project" | "Certificate" | "Hackathon Win" | "Feedback" | "Interview Story"
  - opportunityPipeline[].type: "Hackathon" | "Internship" | "Workshop" | "Competition" | "Program" | "Project"
  - opportunityPipeline[].stage: "Target" | "Applied" | "Active Loop" | "Offer / Selected" | "Archived"
  - networkEngine.contacts[].tier: "Classmate / Peer" | "Senior / Alumni" | "Faculty / Mentor" | "Recruiter / Industry"
  - learningPlan.goals[].timeframe: "Weekly" | "Monthly" | "Semester"
  - learningPlan.goals[].level: "Beginner" | "Intermediate" | "Advanced"
  - learningPlan.goals[].status: "Not Started" | "In Progress" | "Shipped"
  - learnResources[].level: "Beginner" | "Intermediate" | "Advanced"
  - projectIdeas[].difficulty: "Beginner" | "Intermediate" | "Advanced"
  - metricsDashboard[].type: "Leading" | "Lagging"
  - metricsDashboard[].cadence: "Weekly" | "Monthly" | "Semester"
- For decisionFramework.criteria, weights must sum to 100 across 4 criteria.
- For moduleGuidance, every one of the 9 modules MUST include a realistic student example and a <=30 min MVP checklist.`;

      const prompt = `Build a complete Student Career Operating System for:
- Name: ${profile.studentName || 'Student'}
- College & Major / Year: ${profile.collegeAndMajor || 'Undergraduate CS / Engineering'}
- Current Skill Level: ${profile.skillLevel || 'Beginner'}
- Target Career Direction: ${profile.roleAndIndustry || 'Software / AI Engineering'}
- Background & Experience: ${profile.yearsExperience || 'College student'}
- 1-Year / 3-Year / Graduation Goals: ${profile.horizons || 'Learn fundamentals, build projects, land first internship'}
- Optimizing For & Tradeoffs: ${profile.optimizingFor || 'Fundamentals and shipped projects'}
- Weekly Hours & Constraints: ${profile.constraints || '6 hrs/week outside classes, free resources'}
- Biggest Challenge Right Now: ${profile.biggestFrustration || 'Not sure where to start'}
- Strengths, Missing Skills & Weekly Check-In Slot: ${profile.strengthsAndCadence || 'Consistent learner, Sunday 15m review'}

Today's date is ${new Date().toISOString().slice(0, 10)}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: careerOsResponseSchema,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response returned by Gemini model.' });
        return;
      }

      const parsed = JSON.parse(rawText);

      const state: CareerOsState = {
        generatedAt: new Date().toISOString(),
        isDemoMode: false,
        profile,
        strategistOverview: parsed.strategistOverview,
        northStar: parsed.northStar,
        skillsMap: {
          ...parsed.skillsMap,
          skills: (parsed.skillsMap?.skills ?? []).map((s: any) => ({
            ...s,
            strength: Math.min(5, Math.max(1, Number(s.strength) || 2)),
            marketDemand: Math.min(5, Math.max(1, Number(s.marketDemand) || 4)),
            category: normalizeCategory(s.category || ''),
          })),
        },
        evidenceLog: (parsed.evidenceLog ?? []).map((e: any) => ({
          ...e,
          category:
            e.category === 'Project' ||
            e.category === 'Certificate' ||
            e.category === 'Hackathon Win' ||
            e.category === 'Feedback' ||
            e.category === 'Interview Story'
              ? e.category
              : 'Project',
        })),
        opportunityPipeline: (parsed.opportunityPipeline ?? []).map((o: any) => ({
          ...o,
          northStarFit: Math.min(5, Math.max(1, Number(o.northStarFit) || 4)),
        })),
        curatedOpportunities: DEFAULT_CURATED_OPPORTUNITIES,
        networkEngine: {
          weeklyTouchpointTarget: Math.max(
            1,
            Number(parsed.networkEngine?.weeklyTouchpointTarget) || 2
          ),
          contacts: parsed.networkEngine?.contacts ?? [],
        },
        learningPlan: {
          quarterTheme: parsed.learningPlan?.quarterTheme || 'Build & Ship Fundamentals',
          goals: (parsed.learningPlan?.goals ?? []).map((g: any) => ({
            ...g,
            timeframe:
              g.timeframe === 'Weekly' || g.timeframe === 'Monthly' || g.timeframe === 'Semester'
                ? g.timeframe
                : 'Monthly',
            level: normalizeLevel(g.level),
            status:
              g.status === 'Not Started' || g.status === 'In Progress' || g.status === 'Shipped'
                ? g.status
                : 'Not Started',
          })),
        },
        learnResources:
          Array.isArray(parsed.learnResources) && parsed.learnResources.length > 0
            ? parsed.learnResources.map((r: any) => ({
                ...r,
                level: normalizeLevel(r.level),
                isFree: r.isFree !== false,
                completed: Boolean(r.completed),
              }))
            : DEFAULT_LEARN_RESOURCES,
        projectsPortfolio: {
          ideas:
            Array.isArray(parsed.projectIdeas) && parsed.projectIdeas.length > 0
              ? parsed.projectIdeas.map((p: any) => ({
                  ...p,
                  difficulty: normalizeLevel(p.difficulty),
                  adopted: false,
                }))
              : DEFAULT_PROJECT_IDEAS,
          completedProjects: [],
        },
        professionalIdentity: {
          ...DEFAULT_IDENTITY,
          headline: parsed.professionalIdentity?.headline || DEFAULT_IDENTITY.headline,
          summary: parsed.professionalIdentity?.summary || DEFAULT_IDENTITY.summary,
          educationLine:
            parsed.professionalIdentity?.educationLine || profile.collegeAndMajor,
          targetRoles:
            parsed.professionalIdentity?.targetRoles || DEFAULT_IDENTITY.targetRoles,
          resumeBullets:
            parsed.professionalIdentity?.resumeBullets || DEFAULT_IDENTITY.resumeBullets,
        },
        internshipPrep: DEFAULT_INTERNSHIP_PREP,
        decisionFramework: parsed.decisionFramework,
        reviewCadence: {
          weeklyQuestions: parsed.reviewCadence?.weeklyQuestions ?? [],
          monthlyQuestions: parsed.reviewCadence?.monthlyQuestions ?? [],
          quarterlyQuestions: parsed.reviewCadence?.quarterlyQuestions ?? [],
          entries: [],
        },
        metricsDashboard: (parsed.metricsDashboard ?? []).map((m: any) => ({
          ...m,
          cadence:
            m.cadence === 'Weekly' || m.cadence === 'Monthly' || m.cadence === 'Semester'
              ? m.cadence
              : 'Weekly',
        })),
        agentMessages: [
          {
            id: `msg-${Date.now()}`,
            role: 'assistant',
            content: `Hi ${profile.studentName || 'there'} — your Career Operating System is ready for ${profile.collegeAndMajor || 'your degree path'}. Based on your ${profile.skillLevel} level and goal (${profile.roleAndIndustry}), start by locking in your first weekly roadmap milestone and picking one beginner project to ship to GitHub.`,
            nextBestAction: {
              label: 'Open Roadmap & Lock Week 1 Milestone',
              targetSection: 'roadmap',
            },
            timestamp: new Date().toISOString(),
          },
        ],
        moduleGuidance: parsed.moduleGuidance,
        launchPlan: parsed.launchPlan ?? [],
        abandonmentGuardrails: parsed.abandonmentGuardrails ?? [],
      };

      res.json(state);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate Student Career OS.';
      console.error('Error in /api/generate-os:', err);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/agent/chat', async (req, res) => {
    try {
      const question = String(req.body?.question || '').trim();
      const osState = req.body?.osState as CareerOsState | undefined;
      if (!question || !osState) {
        res.status(400).json({ error: 'Question and student Career OS context are required.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to chat with the AI Career Agent.',
        });
        return;
      }

      const contextSummary = {
        student: osState.profile,
        northStarStatement: osState.northStar.statement,
        skills: osState.skillsMap.skills.map((s) => `${s.skill} (${s.strength}/5, ${s.category})`),
        roadmapGoals: osState.learningPlan.goals.map(
          (g) => `${g.skillGoal} [${g.timeframe}, ${g.status}]`
        ),
        completedProjects: osState.projectsPortfolio.completedProjects.map((p) => p.title),
        pipeline: osState.opportunityPipeline.map((o) => `${o.name} (${o.type}, ${o.stage})`),
        prepTopicsDone: osState.internshipPrep.technicalTopics.filter((t) => t.done).length,
        totalPrepTopics: osState.internshipPrep.technicalTopics.length,
        weeklyReviewsLogged: osState.reviewCadence.entries.length,
      };

      const agentSchema = {
        type: Type.OBJECT,
        properties: {
          reply: { type: Type.STRING },
          nextBestActionLabel: { type: Type.STRING },
          nextBestActionTarget: { type: Type.STRING },
        },
        required: ['reply', 'nextBestActionLabel', 'nextBestActionTarget'],
      };

      const validTargets = [
        'discover',
        'roadmap',
        'learnUpskill',
        'buildShowcase',
        'opportunities',
        'identity',
        'internshipsJobs',
        'northStar',
        'skillsMap',
        'evidenceLog',
        'opportunityPipeline',
        'networkEngine',
        'decisionFramework',
        'reviewCadence',
        'metricsDashboard',
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Student Context:\n${JSON.stringify(contextSummary, null, 2)}\n\nStudent Question:\n${question}`,
        config: {
          systemInstruction: `You are the AI Career Agent inside Compass OS, a student career ecosystem.
Analyze the student's live profile, skill level, roadmap progress, shipped projects, and pipeline.
Give direct, practical, step-by-step advice tailored specifically to their current level and constraints—never vague fluff.
Also pick ONE concrete nextBestActionLabel (short action phrase) and nextBestActionTarget strictly from this list: ${validTargets.join(', ')}.`,
          responseMimeType: 'application/json',
          responseSchema: agentSchema,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const parsed = JSON.parse((response.text || '{}').trim());
      const target = validTargets.includes(parsed.nextBestActionTarget)
        ? parsed.nextBestActionTarget
        : 'roadmap';

      res.json({
        reply: parsed.reply,
        nextBestAction: {
          label: parsed.nextBestActionLabel || 'Review Your Roadmap',
          targetSection: target,
        },
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'AI Career Agent request failed.';
      console.error('Error in /api/agent/chat:', err);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/identity/improve', async (req, res) => {
    try {
      const { profile, identity, completedProjects } = req.body ?? {};
      if (!profile || !identity) {
        res.status(400).json({ error: 'Profile and identity data are required.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to use AI Resume & Identity Review.',
        });
        return;
      }

      const reviewSchema = {
        type: Type.OBJECT,
        properties: {
          improvedHeadline: { type: Type.STRING },
          improvedSummary: { type: Type.STRING },
          bulletSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          atsTips: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['improvedHeadline', 'improvedSummary', 'bulletSuggestions', 'atsTips'],
      };

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Student Profile: ${JSON.stringify(profile)}
Current Identity: ${JSON.stringify(identity)}
Completed Projects: ${JSON.stringify(completedProjects ?? [])}`,
        config: {
          systemInstruction:
            'You are a university career coach and technical recruiter. Improve this student headline, 3-sentence summary, project resume bullets (action verb + tech used + real student outcome, never inventing fake metrics), and give 3 crisp ATS tips for student resumes.',
          responseMimeType: 'application/json',
          responseSchema: reviewSchema,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      res.json(JSON.parse((response.text || '{}').trim()));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Identity review failed.';
      console.error('Error in /api/identity/improve:', err);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Compass OS Student Career Ecosystem running on http://localhost:${PORT}`);
  });
}

startServer();
