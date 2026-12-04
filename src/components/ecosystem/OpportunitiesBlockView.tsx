import React, { useState } from 'react';
import { Check, ExternalLink, Plus } from 'lucide-react';
import type { CuratedOpportunity, OpportunityItem } from '../../types/careerOs';
import { OpportunityPipelineModule } from '../modules/OpportunityPipelineModule';

interface OpportunitiesBlockViewProps {
  curated: CuratedOpportunity[];
  pipeline: OpportunityItem[];
  onSaveCuratedToPipeline: (opp: CuratedOpportunity) => void;
  onUpdatePipeline: (next: OpportunityItem[]) => void;
}

const CATEGORIES: Array<'All' | CuratedOpportunity['category']> = [
  'All',
  'Hackathon',
  'Internship',
  'Workshop',
  'Competition',
  'Program',
];

export const OpportunitiesBlockView: React.FC<OpportunitiesBlockViewProps> = ({
  curated,
  pipeline,
  onSaveCuratedToPipeline,
  onUpdatePipeline,
}) => {
  const [tab, setTab] = useState<'discover' | 'tracker'>('discover');
  const [catFilter, setCatFilter] = useState<'All' | CuratedOpportunity['category']>('All');

  const filtered =
    catFilter === 'All' ? curated : curated.filter((c) => c.category === catFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs text-blue-700">Building Block 05 · Opportunities</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Where Can I Participate?
          </h1>
          <p className="text-sm text-slate-600">
            Student hackathons, beginner programs, workshops, coding contests, and internships—save any event straight into your Opportunity Pipeline.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setTab('discover')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === 'discover'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Student Directory ({curated.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('tracker')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === 'tracker'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Application Tracker ({pipeline.filter((p) => p.stage !== 'Archived').length})
          </button>
        </div>
      </div>

      {tab === 'discover' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 w-fit">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  catFilter === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filtered.map((opp) => (
              <div
                key={opp.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      <span className="font-medium text-blue-700">{opp.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{opp.difficulty}</span>
                    </span>
                    <span className="font-mono tabular-nums">Deadline: {opp.deadline}</span>
                  </div>

                  <h2 className="text-lg font-semibold text-slate-900">{opp.title}</h2>
                  <p className="text-xs text-slate-500">Organizer: {opp.organizer}</p>

                  <dl className="space-y-1.5 pt-1 text-xs">
                    <div>
                      <dt className="font-semibold text-slate-700 inline">Eligibility: </dt>
                      <dd className="text-slate-600 inline">{opp.eligibility}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-700 inline">Requirements: </dt>
                      <dd className="text-slate-600 inline">{opp.requirements}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSaveCuratedToPipeline(opp)}
                    disabled={opp.savedToPipeline}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      opp.savedToPipeline
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-blue-700 text-white hover:bg-blue-800'
                    }`}
                  >
                    {opp.savedToPipeline ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Tracked in Pipeline
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Track in Pipeline
                      </>
                    )}
                  </button>

                  <a
                    href={opp.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    Official Registration
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'tracker' && (
        <OpportunityPipelineModule items={pipeline} onChange={onUpdatePipeline} />
      )}
    </div>
  );
};
