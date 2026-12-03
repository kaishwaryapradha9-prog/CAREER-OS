import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { IntakeProfile, CareerOsState } from './src/types/careerOs.ts';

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
              status: { type: Type.STRING },
            },
            required: [
              'id',
              'skillGoal',
              'whyItMatters',
              'practiceProject',
              'proofArtifact',
              'targetDay',
              'status',
            ],
          },
        },
      },
      required: ['quarterTheme', 'goals'],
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
  if (val.toLowerCase().includes('compound') || val.toLowerCase().includes('advantage')) {
    return 'Compounding Advantage';
  }
  if (val.toLowerCase().includes('bridge') || val.toLowerCase().includes('gap')) {
    return 'Bridge Priority';
  }
  if (val.toLowerCase().includes('ignore') || val.toLowerCase().includes('delegate')) {
    return 'Ignore';
  }
  return 'Maintain';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/generate-os', async (req, res) => {
    try {
      const profile = req.body?.profile as IntakeProfile | undefined;
      if (!profile || typeof profile !== 'object') {
        res.status(400).json({ error: 'Missing intake profile payload.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets and try again.',
        });
        return;
      }

      const systemInstruction = `You are an elite career strategist and systems designer. Build a lightweight, repeatable, zero-fluff Career Operating System tailored strictly to this specific person's role, years of experience, horizons, optimization priorities, real-world constraints, biggest frustration, and operating capacity.

Rules:
- Be direct, practical, and sharp. Never give generic career platitudes. Tie every recommendation, bet, skill gap, contact archetype, 90-day project, decision weight, and guardrail directly to the user's stated situation.
- Where tradeoffs exist (for example income vs. autonomy, depth vs. breadth, internal promotion vs. external move), make an explicit recommendation and explain why.
- Keep the system small enough that someone with their stated time constraints will actually run it every week.
- Use valid enum strings:
  - skillsMap.skills[].category must be one of: "Compounding Advantage", "Bridge Priority", "Maintain", "Ignore"
  - evidenceLog[].category must be one of: "Win & Metric", "Feedback", "Interview Story"
  - opportunityPipeline[].type must be one of: "Role", "Internal Project", "Advisory / Side", "Exploratory Chat"
  - opportunityPipeline[].stage must be one of: "Target", "Warm Intro", "Active Loop", "Offer / Decision", "Archived"
  - networkEngine.contacts[].tier must be one of: "Inner Circle", "Peer Ally", "Sponsor / Mentor", "Target Connection"
  - learningPlan.goals[].status must be one of: "Not Started", "In Progress", "Shipped"
  - metricsDashboard[].type must be one of: "Leading", "Lagging"
  - metricsDashboard[].cadence must be one of: "Weekly", "Monthly", "Quarterly"
- For decisionFramework.criteria, ensure the integer weights sum to exactly 100 across 4-5 criteria.
- For metricsDashboard, provide 6 to 7 crisp leading and lagging indicators.
- For moduleGuidance, every single one of the 9 modules MUST include:
  1. A concrete example filled in for this exact user's situation (exampleSummary + 2-4 exampleItems)
  2. A minimum viable version they can execute today in under 30 minutes (mvpSteps with 3-4 steps + mvpTimeMinutes <= 30).
- Provide a 4-week launchPlan (weeks 1..4, each with 3 realistic tasks with done: false) and 5 abandonmentGuardrails explaining how people with similar constraints abandon career systems and the exact counter-rule to prevent it.
- Keep sample entries realistic and clearly marked as starter examples in the user's domain so they can immediately edit or replace them.`;

      const prompt = `Build a personalized Career Operating System for this user:
1. Current role & industry: ${profile.roleAndIndustry || 'Not specified'}
2. Years of experience: ${profile.yearsExperience || 'Not specified'}
3. 1-year / 3-year / 10-year direction: ${profile.horizons || 'Not specified'}
4. Optimizing for & tradeoffs: ${profile.optimizingFor || 'Not specified'}
5. Constraints (time, location, finances, family): ${profile.constraints || 'Not specified'}
6. Biggest career frustration right now: ${profile.biggestFrustration || 'Not specified'}
7. Existing strengths, suspected gaps & weekly cadence capacity: ${profile.strengthsAndCadence || 'Not specified'}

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

      const parsed = JSON.parse(rawText) as Omit<
        CareerOsState,
        'generatedAt' | 'profile'
      > & {
        reviewCadence: {
          weeklyQuestions: string[];
          monthlyQuestions: string[];
          quarterlyQuestions: string[];
        };
      };

      const state: CareerOsState = {
        generatedAt: new Date().toISOString(),
        profile,
        strategistOverview: parsed.strategistOverview,
        northStar: parsed.northStar,
        skillsMap: {
          ...parsed.skillsMap,
          skills: (parsed.skillsMap?.skills ?? []).map((s) => ({
            ...s,
            strength: Math.min(5, Math.max(1, Number(s.strength) || 3)),
            marketDemand: Math.min(5, Math.max(1, Number(s.marketDemand) || 3)),
            category: normalizeCategory(s.category),
          })),
        },
        evidenceLog: parsed.evidenceLog ?? [],
        opportunityPipeline: (parsed.opportunityPipeline ?? []).map((o) => ({
          ...o,
          northStarFit: Math.min(5, Math.max(1, Number(o.northStarFit) || 3)),
        })),
        networkEngine: {
          weeklyTouchpointTarget: Math.max(
            1,
            Number(parsed.networkEngine?.weeklyTouchpointTarget) || 2
          ),
          contacts: parsed.networkEngine?.contacts ?? [],
        },
        learningPlan: parsed.learningPlan,
        decisionFramework: parsed.decisionFramework,
        reviewCadence: {
          weeklyQuestions: parsed.reviewCadence?.weeklyQuestions ?? [],
          monthlyQuestions: parsed.reviewCadence?.monthlyQuestions ?? [],
          quarterlyQuestions: parsed.reviewCadence?.quarterlyQuestions ?? [],
          entries: [],
        },
        metricsDashboard: parsed.metricsDashboard ?? [],
        moduleGuidance: parsed.moduleGuidance,
        launchPlan: parsed.launchPlan ?? [],
        abandonmentGuardrails: parsed.abandonmentGuardrails ?? [],
      };

      res.json(state);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate Career Operating System.';
      console.error('Error in /api/generate-os:', err);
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
    console.log(`Career Operating System server running on http://localhost:${PORT}`);
  });
}

startServer();
