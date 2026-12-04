import React, { useState } from 'react';
import { ArrowRight, Loader2, Send } from 'lucide-react';
import type { ActiveSection, AgentMessage, CareerOsState } from '../../types/careerOs';

interface AiCareerAgentViewProps {
  osState: CareerOsState;
  onAddMessage: (msg: AgentMessage) => void;
  onNavigate: (section: ActiveSection) => void;
}

const QUICK_PROMPTS = [
  'What is my single best next step this week based on my profile and progress?',
  'Which programming language and free resource should I focus on first?',
  'Suggest a 10-hour beginner project I can build this weekend and put on GitHub.',
  'How do I prepare for my first summer internship as an early-year student?',
];

export const AiCareerAgentView: React.FC<AiCareerAgentViewProps> = ({
  osState,
  onAddMessage,
  onNavigate,
}) => {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isSending) return;

    const userMsg: AgentMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    onAddMessage(userMsg);
    setInput('');
    setIsSending(true);
    setError(null);

    try {
      const res = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, osState }),
      });
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || `Agent request failed (${res.status})`);
      }

      const assistantMsg: AgentMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: payload.reply,
        nextBestAction: payload.nextBestAction,
        timestamp: new Date().toISOString(),
      };
      onAddMessage(assistantMsg);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI Career Agent.');
    } finally {
      setIsSending(false);
    }
  };

  const shippedGoals = osState.learningPlan.goals.filter((g) => g.status === 'Shipped').length;
  const prepDone = osState.internshipPrep.technicalTopics.filter((t) => t.done).length;

  return (
    <div className="space-y-6">
      <div className="space-y-1 border-b border-slate-200 pb-5">
        <p className="font-mono text-xs text-blue-700">Building Block 08 · AI Career Agent</p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Your Connected AI Career Advisor
        </h1>
        <p className="text-sm text-slate-600">
          Reads your live student profile, roadmap progress, portfolio projects, and pipeline to answer career questions and recommend your next best action.
        </p>
      </div>

      {/* Live Context Strip */}
      <div className="bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
        <span>
          <strong className="text-slate-900">Profile:</strong> {osState.profile.studentName} ·{' '}
          {osState.profile.skillLevel}
        </span>
        <span>
          <strong className="text-slate-900">Roadmap:</strong>{' '}
          <span className="font-mono tabular-nums">
            {shippedGoals}/{osState.learningPlan.goals.length}
          </span>{' '}
          shipped
        </span>
        <span>
          <strong className="text-slate-900">Portfolio:</strong>{' '}
          <span className="font-mono tabular-nums">
            {osState.projectsPortfolio.completedProjects.length}
          </span>{' '}
          projects
        </span>
        <span>
          <strong className="text-slate-900">Prep:</strong>{' '}
          <span className="font-mono tabular-nums">
            {prepDone}/{osState.internshipPrep.technicalTopics.length}
          </span>{' '}
          topics
        </span>
      </div>

      {/* Chat Panel */}
      <div className="bg-white border border-slate-200 rounded-xl flex flex-col">
        <div className="p-6 space-y-5 max-h-[520px] overflow-y-auto">
          {osState.agentMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-3xl rounded-xl px-4 py-3 text-sm leading-relaxed space-y-3 ${
                  msg.role === 'user'
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-50 border border-slate-200 text-slate-800'
                }`}
              >
                <p className="whitespace-pre-line">{msg.content}</p>
                {msg.role === 'assistant' && msg.nextBestAction && (
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-600">
                      Recommended Next Best Action
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(msg.nextBestAction!.targetSection as ActiveSection)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      {msg.nextBestAction.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isSending && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-blue-700" />
              Analyzing your profile, skills, and roadmap...
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 p-4 sm:p-6 space-y-3 bg-slate-50/40">
          {error && (
            <div role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
              {error}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isSending}
                onClick={() => sendQuestion(q)}
                className="px-3 py-1.5 text-xs text-left text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about languages, projects, hackathons, resume bullets, or exam balance..."
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" />
              Ask Agent
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
