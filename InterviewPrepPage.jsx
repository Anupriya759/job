import React, { useState } from 'react';
import { Sparkles, HelpCircle, CheckCircle2, ChevronDown, ChevronUp, Bot, BookOpen, Lightbulb } from 'lucide-react';
import { mockInterviewData } from '../../data/mockInterviewData';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useChat } from '../../context/ChatContext';

export const InterviewPrepPage = () => {
  const { openChat, sendMessage } = useChat();
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState('int-1');

  const categories = ['All', 'Technical Interview', 'HR Interview', 'Behavioral Interview'];

  const filteredQuestions = mockInterviewData.filter(q =>
    activeCategory === 'All' || q.category.toLowerCase() === activeCategory.toLowerCase()
  );

  const getDifficultyBadge = (diff) => {
    switch (diff.toLowerCase()) {
      case 'beginner':
        return 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400';
      case 'advanced':
        return 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950 dark:text-rose-400';
      case 'intermediate':
      default:
        return 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950 dark:text-amber-400';
    }
  };

  const handleStartMockInterview = () => {
    openChat();
    sendMessage('Start a mock technical interview for a Senior React Engineer position. Ask me one question at a time and evaluate my answers.');
  };

  return (
    <DashboardLayout
      title="AI Interview Preparation Hub"
      subtitle="Master top questions asked by hiring teams at Google, Spotify, Microsoft, and Netflix with instant model answers."
      action={
        <button
          onClick={handleStartMockInterview}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs font-bold shadow-md shadow-brand-500/25 hover:opacity-95 transition-all flex items-center gap-2"
        >
          <Bot className="w-3.5 h-3.5" />
          <span>Start Interactive Mock Interview</span>
        </button>
      }
    >
      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-xs font-bold px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-brand-600 text-white shadow-xs'
                : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => {
          const isExpanded = expandedId === q.id;

          return (
            <div
              key={q.id}
              className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4 transition-all"
            >
              {/* Question Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : q.id)}
                className="flex items-start justify-between gap-4 cursor-pointer select-none"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                      {q.category} • {q.role}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyBadge(q.difficulty)}`}>
                      {q.difficulty}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                    "{q.question}"
                  </h3>
                </div>

                <div className="p-2 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-500 shrink-0">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </div>

              {/* Collapsible Model Answer & Points */}
              {isExpanded && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4 animate-fadeIn">
                  {/* Expected Key Evaluation Points */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      Key Points Hiring Managers Look For:
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 ml-4 list-disc">
                      {q.expectedPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  {/* AI Model Answer */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-ai-purple">
                      <Sparkles className="w-3.5 h-3.5" /> Ideal Candidate Response:
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {q.aiModelAnswer}
                    </p>
                  </div>

                  {/* Tips */}
                  {q.tips && (
                    <div className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                      <span><strong>Pro Tip:</strong> {q.tips}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
};
