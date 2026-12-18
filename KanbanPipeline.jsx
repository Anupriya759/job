import React from 'react';
import { CandidateCard } from './CandidateCard';
import { Sparkles, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

export const KanbanPipeline = ({ candidates, onMoveStatus }) => {
  const STAGES = ['Applied', 'Screening', 'Shortlisted', 'Interview', 'Offer', 'Hired'];

  const getStageColor = (stage) => {
    switch (stage) {
      case 'Applied':
        return 'border-t-blue-500';
      case 'Screening':
        return 'border-t-purple-500';
      case 'Shortlisted':
        return 'border-t-cyan-500';
      case 'Interview':
        return 'border-t-amber-500';
      case 'Offer':
        return 'border-t-indigo-500';
      case 'Hired':
        return 'border-t-emerald-500';
      default:
        return 'border-t-slate-400';
    }
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-thin">
      {STAGES.map(stage => {
        const stageCandidates = candidates.filter(c => c.status.toLowerCase() === stage.toLowerCase());

        return (
          <div
            key={stage}
            className={`flex-shrink-0 w-80 bg-slate-100/70 dark:bg-navy-950/60 rounded-3xl p-4 border border-slate-200/80 dark:border-slate-800/80 border-t-4 ${getStageColor(stage)} flex flex-col`}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{stage}</h4>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 shadow-xs">
                  {stageCandidates.length}
                </span>
              </div>
            </div>

            {/* Candidates Stack */}
            <div className="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-320px)] pr-1">
              {stageCandidates.length === 0 ? (
                <div className="h-32 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 flex flex-col items-center justify-center text-center p-4">
                  <p className="text-xs text-slate-400 font-medium">No candidates in {stage}</p>
                </div>
              ) : (
                stageCandidates.map(candidate => (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    onMoveStatus={onMoveStatus}
                    stages={STAGES}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
