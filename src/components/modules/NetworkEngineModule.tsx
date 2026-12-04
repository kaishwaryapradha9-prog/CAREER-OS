import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import type { NetworkContact } from '../../types/careerOs';

interface NetworkEngineData {
  weeklyTouchpointTarget: number;
  contacts: NetworkContact[];
}

interface NetworkEngineModuleProps {
  data: NetworkEngineData;
  onChange: (next: NetworkEngineData) => void;
}

const TIERS: NetworkContact['tier'][] = [
  'Classmate / Peer',
  'Senior / Alumni',
  'Faculty / Mentor',
  'Recruiter / Industry',
];

export const NetworkEngineModule: React.FC<NetworkEngineModuleProps> = ({ data, onChange }) => {
  const [draft, setDraft] = useState<{
    name: string;
    roleAndOrg: string;
    tier: NetworkContact['tier'];
    cadenceDays: number;
    valueAddIdea: string;
  }>({
    name: '',
    roleAndOrg: '',
    tier: 'Senior / Alumni',
    cadenceDays: 30,
    valueAddIdea: '',
  });

  const touchedCount = data.contacts.filter((c) => c.touchedThisWeek).length;
  const pct = Math.min(
    100,
    Math.round((touchedCount / Math.max(1, data.weeklyTouchpointTarget)) * 100)
  );

  const toggleTouched = (id: string) => {
    const today = new Date().toISOString().slice(0, 10);
    onChange({
      ...data,
      contacts: data.contacts.map((c) =>
        c.id === id
          ? {
              ...c,
              touchedThisWeek: !c.touchedThisWeek,
              lastTouchDate: !c.touchedThisWeek ? today : c.lastTouchDate,
            }
          : c
      ),
    });
  };

  const addContact = () => {
    if (!draft.name.trim()) return;
    onChange({
      ...data,
      contacts: [
        ...data.contacts,
        {
          id: `net-${Date.now()}`,
          name: draft.name.trim(),
          roleAndOrg: draft.roleAndOrg.trim() || 'Campus peer / mentor',
          tier: draft.tier,
          cadenceDays: draft.cadenceDays,
          lastTouchDate: new Date().toISOString().slice(0, 10),
          valueAddIdea:
            draft.valueAddIdea.trim() || 'Share project update or ask 1 specific question',
          touchedThisWeek: false,
        },
      ],
    });
    setDraft({
      name: '',
      roleAndOrg: '',
      tier: 'Senior / Alumni',
      cadenceDays: 30,
      valueAddIdea: '',
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
      <div className="p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-slate-900">
            Student Network Quota (Peers, Seniors & Mentors)
          </h3>
          <p className="text-xs text-slate-600">
            Great internships and hackathon teams come from genuine classmates, college seniors, and alumni—not cold mass messages.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
              {touchedCount} / {data.weeklyTouchpointTarget}
            </p>
            <p className="text-xs text-slate-500">check-ins this week</p>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-600">
            <span>Target/wk</span>
            <input
              type="number"
              min={1}
              max={15}
              value={data.weeklyTouchpointTarget}
              onChange={(e) =>
                onChange({
                  ...data,
                  weeklyTouchpointTarget: Math.max(1, Number(e.target.value) || 1),
                })
              }
              className="w-16 font-mono tabular-nums rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900"
            />
          </label>
        </div>
      </div>

      <div className="px-6 py-3 bg-slate-50/50">
        <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className={`h-full transition-all duration-200 ${
              touchedCount >= data.weeklyTouchpointTarget ? 'bg-emerald-600' : 'bg-blue-700'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="p-6 space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Add Peer, Senior, or Mentor</h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Name..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="text"
            value={draft.roleAndOrg}
            onChange={(e) => setDraft({ ...draft, roleAndOrg: e.target.value })}
            placeholder="Year / Club / Company..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <select
            value={draft.tier}
            onChange={(e) =>
              setDraft({ ...draft, tier: e.target.value as NetworkContact['tier'] })
            }
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {TIERS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            value={draft.cadenceDays}
            onChange={(e) => setDraft({ ...draft, cadenceDays: Number(e.target.value) })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value={14}>Every 14 days</option>
            <option value={30}>Every 30 days</option>
            <option value={60}>Every 60 days</option>
            <option value={90}>Every 90 days</option>
          </select>
          <input
            type="text"
            value={draft.valueAddIdea}
            onChange={(e) => setDraft({ ...draft, valueAddIdea: e.target.value })}
            placeholder="Conversation topic..."
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={addContact}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Person
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">This Week</th>
                <th className="py-2.5 pr-4">Person</th>
                <th className="py-2.5 pr-4">Group</th>
                <th className="py-2.5 pr-4 text-right">Cadence</th>
                <th className="py-2.5 pr-4">Last Touch</th>
                <th className="py-2.5 pr-4">How to Connect / Add Value</th>
                <th className="py-2.5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.contacts.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      onClick={() => toggleTouched(c.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                        c.touchedThisWeek
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      {c.touchedThisWeek ? 'Connected' : 'Log Check-In'}
                    </button>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="font-medium text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.roleAndOrg}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-slate-600 whitespace-nowrap">{c.tier}</td>
                  <td className="py-3 pr-4 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                    {c.cadenceDays}d
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                    {c.lastTouchDate}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{c.valueAddIdea}</td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          contacts: data.contacts.filter((item) => item.id !== c.id),
                        })
                      }
                      aria-label={`Remove ${c.name}`}
                      className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
