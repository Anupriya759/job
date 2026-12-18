import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Mail, Phone, ChevronRight, MessageSquare, MoreHorizontal } from 'lucide-react';

export const CandidateCard = ({ candidate, onMoveStatus, stages }) => {
  return (
    <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all group">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <img
            src={candidate.avatar}
            alt={candidate.name}
            className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
          />
          <div>
            <Link
              to={`/recruiter/candidates/${candidate.id}`}
              className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-1"
            >
              {candidate.name}
            </Link>
            <p className="text-[11px] text-slate-500 line-clamp-1">{candidate.role}</p>
          </div>
        </div>

        {candidate.matchScore && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 shrink-0">
            {candidate.matchScore}%
          </span>
        )}
      </div>

      {/* Experience & Location */}
      <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1 mb-3">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Exp:</span> {candidate.experienceYears}
        </div>
        <div className="flex items-center gap-1 truncate">
          <MapPin className="w-3 h-3 text-slate-400 shrink-0" /> {candidate.location}
        </div>
      </div>

      {/* Skills Badges */}
      <div className="flex flex-wrap gap-1 mb-3">
        {candidate.skills?.slice(0, 3).map((s, i) => (
          <span
            key={i}
            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300"
          >
            {s}
          </span>
        ))}
        {candidate.skills?.length > 3 && (
          <span className="text-[10px] text-slate-400">+{candidate.skills.length - 3}</span>
        )}
      </div>

      {/* Stage Selector Dropdown */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <select
          value={candidate.status}
          onChange={(e) => onMoveStatus(candidate.id, e.target.value)}
          className="text-[11px] font-semibold bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-brand-500"
        >
          {stages.map(stage => (
            <option key={stage} value={stage}>{stage}</option>
          ))}
        </select>

        <div className="flex items-center gap-1">
          <Link
            to="/messages"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-brand-600 hover:border-brand-500 transition-colors"
            title="Message candidate"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </Link>
          <Link
            to={`/recruiter/candidates/${candidate.id}`}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
            title="View full profile"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
