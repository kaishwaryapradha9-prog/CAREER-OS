import type { CareerOsState, ModuleKey } from '../types/careerOs';

const MODULE_TITLES: Record<ModuleKey, string> = {
  northStar: '1. North Star',
  skillsMap: '2. Skills & Leverage Map',
  evidenceLog: '3. Evidence Log',
  opportunityPipeline: '4. Opportunity Pipeline',
  networkEngine: '5. Network Engine',
  learningPlan: '6. Learning Plan & Roadmap',
  decisionFramework: '7. Decision Framework',
  reviewCadence: '8. Review Cadence',
  metricsDashboard: '9. Metrics Dashboard',
};

export function buildCareerOsMarkdown(os: CareerOsState): string {
  const lines: string[] = [];

  lines.push(`# Compass OS — ${os.profile.studentName}`);
  lines.push('');
  lines.push(`Generated: ${new Date(os.generatedAt).toLocaleDateString()}`);
  lines.push('');
  lines.push('## 1. Discover — Student Profile & Direction');
  lines.push(`- **Student:** ${os.profile.studentName}`);
  lines.push(`- **College & Major:** ${os.profile.collegeAndMajor}`);
  lines.push(`- **Skill Level:** ${os.profile.skillLevel}`);
  lines.push(`- **Career Direction:** ${os.profile.roleAndIndustry}`);
  lines.push(`- **Horizons:** ${os.profile.horizons}`);
  lines.push(`- **Optimizing For:** ${os.profile.optimizingFor}`);
  lines.push(`- **Constraints:** ${os.profile.constraints}`);
  lines.push(`- **Biggest Challenge:** ${os.profile.biggestFrustration}`);
  lines.push('');
  lines.push(os.strategistOverview);
  lines.push('');

  const addGuidance = (key: ModuleKey) => {
    const g = os.moduleGuidance[key];
    if (!g) return;
    lines.push(`### Student Example (${MODULE_TITLES[key]})`);
    lines.push(g.exampleSummary);
    g.exampleItems.forEach((item) => {
      lines.push(`- **${item.label}:** ${item.detail}`);
    });
    lines.push('');
    lines.push(`### Quick Start (${g.mvpTimeMinutes} min)`);
    g.mvpSteps.forEach((step, idx) => {
      lines.push(`${idx + 1}. ${step}`);
    });
    lines.push('');
  };

  lines.push(`## ${MODULE_TITLES.northStar}`);
  lines.push(`**Direction Statement:** ${os.northStar.statement}`);
  lines.push(`- **1-Year Target:** ${os.northStar.oneYearTarget}`);
  lines.push(`- **3-Year Target:** ${os.northStar.threeYearTarget}`);
  lines.push(`- **Long-Term Direction:** ${os.northStar.tenYearDirection}`);
  lines.push(`- **Values:** ${os.northStar.values.join(', ')}`);
  lines.push(`- **Non-Negotiables:** ${os.northStar.nonNegotiables.join(' | ')}`);
  lines.push(`- **Tradeoff Rule:** ${os.northStar.tradeoffRecommendation}`);
  lines.push('');
  addGuidance('northStar');

  lines.push(`## ${MODULE_TITLES.skillsMap}`);
  lines.push(`- **Compounding Advantages:** ${os.skillsMap.compoundingAdvantages.join(' | ')}`);
  lines.push(`- **Priority Gaps:** ${os.skillsMap.priorityGaps.join(' | ')}`);
  lines.push('');
  os.skillsMap.skills.forEach((s) => {
    lines.push(`- **${s.skill}** (${s.category}) — Strength ${s.strength}/5 · Demand ${s.marketDemand}/5 — ${s.actionNote}`);
  });
  lines.push('');
  addGuidance('skillsMap');

  lines.push(`## ${MODULE_TITLES.learningPlan}`);
  lines.push(`**Quarter Theme:** ${os.learningPlan.quarterTheme}`);
  os.learningPlan.goals.forEach((g) => {
    lines.push(`- [${g.status === 'Shipped' ? 'x' : ' '}] (${g.timeframe} · ${g.level}) **${g.skillGoal}** — Project: ${g.practiceProject} | Proof: ${g.proofArtifact}`);
  });
  lines.push('');

  lines.push('## Learn & Upskill Resources');
  os.learnResources.forEach((r) => {
    lines.push(`- [${r.completed ? 'x' : ' '}] **${r.resourceTitle}** (${r.level} · ${r.languageOrSkill}) — ${r.provider} (${r.url})`);
  });
  lines.push('');

  lines.push('## Build & Showcase Portfolio');
  os.projectsPortfolio.completedProjects.forEach((p) => {
    lines.push(`- **${p.title}** (${p.techStack.join(', ')}) — ${p.outcome} | Repo: ${p.githubUrl}`);
  });
  lines.push('');

  lines.push('## Professional Identity');
  lines.push(`- **Headline:** ${os.professionalIdentity.headline}`);
  lines.push(`- **Summary:** ${os.professionalIdentity.summary}`);
  os.professionalIdentity.resumeBullets.forEach((b) => {
    lines.push(`- ${b.bullet}`);
  });
  lines.push('');

  lines.push('## 30-Day Launch Plan');
  os.launchPlan.forEach((w) => {
    lines.push(`### Week ${w.week}: ${w.title}`);
    w.tasks.forEach((t) => {
      lines.push(`- [${t.done ? 'x' : ' '}] ${t.text}`);
    });
    lines.push('');
  });

  return lines.join('\n');
}
