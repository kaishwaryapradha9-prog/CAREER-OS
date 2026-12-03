import type { CareerOsState, ModuleKey } from '../types/careerOs';

const MODULE_TITLES: Record<ModuleKey, string> = {
  northStar: '1. North Star',
  skillsMap: '2. Skills & Leverage Map',
  evidenceLog: '3. Evidence Log',
  opportunityPipeline: '4. Opportunity Pipeline',
  networkEngine: '5. Network Engine',
  learningPlan: '6. Learning Plan (90-Day)',
  decisionFramework: '7. Decision Framework',
  reviewCadence: '8. Review Cadence',
  metricsDashboard: '9. Metrics Dashboard',
};

export function buildCareerOsMarkdown(os: CareerOsState): string {
  const lines: string[] = [];

  lines.push('# Career Operating System');
  lines.push('');
  lines.push(`Generated: ${new Date(os.generatedAt).toLocaleDateString()}`);
  lines.push('');
  lines.push('## Profile & Strategist Overview');
  lines.push(`- **Role & Industry:** ${os.profile.roleAndIndustry}`);
  lines.push(`- **Experience:** ${os.profile.yearsExperience}`);
  lines.push(`- **Horizons (1y / 3y / 10y):** ${os.profile.horizons}`);
  lines.push(`- **Optimizing For:** ${os.profile.optimizingFor}`);
  lines.push(`- **Constraints:** ${os.profile.constraints}`);
  lines.push(`- **Biggest Frustration:** ${os.profile.biggestFrustration}`);
  lines.push(`- **Strengths & Weekly Capacity:** ${os.profile.strengthsAndCadence}`);
  lines.push('');
  lines.push(os.strategistOverview);
  lines.push('');

  const addGuidance = (key: ModuleKey) => {
    const g = os.moduleGuidance[key];
    if (!g) return;
    lines.push(`### Personalized Example (${MODULE_TITLES[key]})`);
    lines.push(g.exampleSummary);
    g.exampleItems.forEach((item) => {
      lines.push(`- **${item.label}:** ${item.detail}`);
    });
    lines.push('');
    lines.push(`### 30-Minute Minimum Viable Version (${g.mvpTimeMinutes} min)`);
    g.mvpSteps.forEach((step, idx) => {
      lines.push(`${idx + 1}. ${step}`);
    });
    lines.push('');
  };

  // 1. North Star
  lines.push(`## ${MODULE_TITLES.northStar}`);
  lines.push(`**Direction Statement:** ${os.northStar.statement}`);
  lines.push(`- **1-Year Target:** ${os.northStar.oneYearTarget}`);
  lines.push(`- **3-Year Target:** ${os.northStar.threeYearTarget}`);
  lines.push(`- **10-Year Direction:** ${os.northStar.tenYearDirection}`);
  lines.push(`- **Values:** ${os.northStar.values.join(', ')}`);
  lines.push(`- **Non-Negotiables:** ${os.northStar.nonNegotiables.join(' | ')}`);
  lines.push(`- **Tradeoff Recommendation:** ${os.northStar.tradeoffRecommendation}`);
  lines.push('');
  lines.push('| Career Bet | Rationale | Leading Signal | Kill Criteria |');
  lines.push('| --- | --- | --- | --- |');
  os.northStar.careerBets.forEach((b) => {
    lines.push(`| ${b.bet} | ${b.rationale} | ${b.leadingSignal} | ${b.killCriteria} |`);
  });
  lines.push('');
  addGuidance('northStar');

  // 2. Skills & Leverage Map
  lines.push(`## ${MODULE_TITLES.skillsMap}`);
  lines.push(`- **Compounding Advantages:** ${os.skillsMap.compoundingAdvantages.join(' | ')}`);
  lines.push(`- **Priority Gaps:** ${os.skillsMap.priorityGaps.join(' | ')}`);
  lines.push('');
  lines.push('| Skill | Strength (1-5) | Market Demand (1-5) | Category | Action Note |');
  lines.push('| --- | --- | --- | --- | --- |');
  os.skillsMap.skills.forEach((s) => {
    lines.push(`| ${s.skill} | ${s.strength} | ${s.marketDemand} | ${s.category} | ${s.actionNote} |`);
  });
  lines.push('');
  addGuidance('skillsMap');

  // 3. Evidence Log
  lines.push(`## ${MODULE_TITLES.evidenceLog}`);
  lines.push('| Date | Title | Category | Impact Metric | Story Context |');
  lines.push('| --- | --- | --- | --- | --- |');
  os.evidenceLog.forEach((e) => {
    lines.push(`| ${e.date} | ${e.title} | ${e.category} | ${e.impactMetric} | ${e.storyContext} |`);
  });
  lines.push('');
  addGuidance('evidenceLog');

  // 4. Opportunity Pipeline
  lines.push(`## ${MODULE_TITLES.opportunityPipeline}`);
  lines.push('| Opportunity | Type | Stage | Fit (1-5) | Next Action | Due Date |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  os.opportunityPipeline.forEach((o) => {
    lines.push(`| ${o.name} | ${o.type} | ${o.stage} | ${o.northStarFit} | ${o.nextAction} | ${o.dueDate} |`);
  });
  lines.push('');
  addGuidance('opportunityPipeline');

  // 5. Network Engine
  lines.push(`## ${MODULE_TITLES.networkEngine}`);
  lines.push(`**Weekly Touchpoint Target:** ${os.networkEngine.weeklyTouchpointTarget}`);
  lines.push('');
  lines.push('| Name | Role & Org | Tier | Cadence (Days) | Last Touch | Value-Add Idea |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  os.networkEngine.contacts.forEach((c) => {
    lines.push(
      `| ${c.name} | ${c.roleAndOrg} | ${c.tier} | ${c.cadenceDays} | ${c.lastTouchDate} | ${c.valueAddIdea} |`
    );
  });
  lines.push('');
  addGuidance('networkEngine');

  // 6. Learning Plan
  lines.push(`## ${MODULE_TITLES.learningPlan}`);
  lines.push(`**Quarter Theme:** ${os.learningPlan.quarterTheme}`);
  lines.push('');
  lines.push('| Skill Goal | Practice Project | Proof Artifact | Target Day | Status |');
  lines.push('| --- | --- | --- | --- | --- |');
  os.learningPlan.goals.forEach((g) => {
    lines.push(`| ${g.skillGoal} | ${g.practiceProject} | ${g.proofArtifact} | ${g.targetDay} | ${g.status} |`);
  });
  lines.push('');
  addGuidance('learningPlan');

  // 7. Decision Framework
  lines.push(`## ${MODULE_TITLES.decisionFramework}`);
  lines.push(`**Evaluating:** ${os.decisionFramework.optionTitle}`);
  lines.push(
    `**Non-Negotiables Gate:** ${os.decisionFramework.passesNonNegotiables ? 'PASS' : 'FAIL'} — ${os.decisionFramework.nonNegotiableCheckNote}`
  );
  lines.push('');
  lines.push('| Criterion | Weight (%) | Score (1-5) | Notes |');
  lines.push('| --- | --- | --- | --- |');
  os.decisionFramework.criteria.forEach((c) => {
    lines.push(`| ${c.criterion} | ${c.weight}% | ${c.score} | ${c.notes} |`);
  });
  lines.push('');
  addGuidance('decisionFramework');

  // 8. Review Cadence
  lines.push(`## ${MODULE_TITLES.reviewCadence}`);
  lines.push('### Weekly Review (15 min)');
  os.reviewCadence.weeklyQuestions.forEach((q, idx) => lines.push(`${idx + 1}. ${q}`));
  lines.push('');
  lines.push('### Monthly Review (1 hour)');
  os.reviewCadence.monthlyQuestions.forEach((q, idx) => lines.push(`${idx + 1}. ${q}`));
  lines.push('');
  lines.push('### Quarterly Reset (Half-Day)');
  os.reviewCadence.quarterlyQuestions.forEach((q, idx) => lines.push(`${idx + 1}. ${q}`));
  lines.push('');
  addGuidance('reviewCadence');

  // 9. Metrics Dashboard
  lines.push(`## ${MODULE_TITLES.metricsDashboard}`);
  lines.push('| Indicator | Type | Cadence | Target | Current | Note |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  os.metricsDashboard.forEach((m) => {
    lines.push(`| ${m.name} | ${m.type} | ${m.cadence} | ${m.target} ${m.unit} | ${m.current} ${m.unit} | ${m.note} |`);
  });
  lines.push('');
  addGuidance('metricsDashboard');

  // 30-Day Launch Plan
  lines.push('## 30-Day Launch Plan');
  os.launchPlan.forEach((w) => {
    lines.push(`### Week ${w.week}: ${w.title}`);
    lines.push(`Focus: ${w.focus}`);
    w.tasks.forEach((t) => {
      lines.push(`- [${t.done ? 'x' : ' '}] ${t.text}`);
    });
    lines.push('');
  });

  // Abandonment Guardrails
  lines.push('## Common Failure Modes & How to Avoid Them');
  os.abandonmentGuardrails.forEach((g) => {
    lines.push(`### ${g.failureMode}`);
    lines.push(`- **Why it happens:** ${g.whyItHappens}`);
    lines.push(`- **Counter-rule:** ${g.counterRule}`);
    lines.push('');
  });

  return lines.join('\n');
}
