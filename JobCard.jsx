import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Sparkles, MapPin, DollarSign, Clock, Briefcase, ChevronRight, Check } from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { QuickApplyModal } from './QuickApplyModal';

export const JobCard = ({ job, layout = 'grid' }) => {
  const { isJobSaved, toggleSaveJob, applications } = useJobs();
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const navigate = useNavigate();

  const saved = isJobSaved(job.id);
  const isApplied = applications.some(a => a.jobId === job.id);

  const getMatchBadgeColor = (score) => {
    if (score >= 90) return 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/60';
    if (score >= 80) return 'bg-brand-50 text-brand-600 border-brand-200 dark:bg-brand-950/60 dark:text-brand-400 dark:border-brand-800/60';
    return 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800/60';
  };

  const getWorkModeBadge = (mode) => {
    switch (mode) {
      case 'Remote':
        return 'bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800/50';
      case 'Hybrid':
        return 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/50';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-navy-800 dark:text-slate-300 dark:border-slate-700';
    }
  };

  if (layout === 'list') {
    return (
      <>
        <motion.div
          whileHover={{ y: -2 }}
          className="group relative bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:shadow-lg hover:border-brand-500/40 dark:hover:border-brand-500/40 transition-all duration-200"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Left: Info */}
            <div className="flex items-start gap-4 min-w-0">
              <Link to={`/companies/${job.companyId}`} className="shrink-0">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="w-13 h-13 rounded-xl object-cover border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Link
                    to={`/jobs/${job.id}`}
                    className="font-bold text-base text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors truncate"
                  >
                    {job.title}
                  </Link>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${getWorkModeBadge(job.workMode)}`}>
                    {job.workMode}
                  </span>
                  {job.matchScore && (
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${getMatchBadgeColor(job.matchScore)}`}>
                      <Sparkles className="w-3 h-3" /> {job.matchScore}% Match
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{job.company}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <DollarSign className="w-3.5 h-3.5" /> {job.salaryDisplay}
                  </span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {job.postedRelative}</span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {job.skills?.slice(0, 4).map((skill, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                  {job.skills?.length > 4 && (
                    <span className="text-[11px] font-medium px-1.5 py-0.5 rounded text-slate-400">
                      +{job.skills.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center justify-end gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
              <button
                onClick={() => toggleSaveJob(job.id)}
                className={`p-2.5 rounded-xl border transition-colors ${
                  saved
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:border-slate-300'
                }`}
                aria-label="Save Job"
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              </button>

              {isApplied ? (
                <button
                  disabled
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-400 text-xs font-bold flex items-center gap-1.5 cursor-default"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> Applied
                </button>
              ) : (
                <button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm shadow-brand-500/20 transition-all flex items-center gap-1.5"
                >
                  Quick Apply
                </button>
              )}

              <Link
                to={`/jobs/${job.id}`}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                title="View Full Details"
              >
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>

        <QuickApplyModal
          job={job}
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
        />
      </>
    );
  }

  // Grid Layout
  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        className="group relative flex flex-col justify-between bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-xl hover:border-brand-500/40 dark:hover:border-brand-500/40 transition-all duration-200"
      >
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <Link to={`/companies/${job.companyId}`} className="shrink-0">
              <img
                src={job.logo}
                alt={job.company}
                className="w-12 h-12 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform"
              />
            </Link>

            <div className="flex items-center gap-2">
              {job.matchScore && (
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${getMatchBadgeColor(job.matchScore)}`}>
                  <Sparkles className="w-3 h-3" /> {job.matchScore}% Match
                </span>
              )}

              <button
                onClick={() => toggleSaveJob(job.id)}
                className={`p-2 rounded-xl border transition-colors ${
                  saved
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:border-slate-300'
                }`}
                aria-label="Save Job"
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Job Info */}
          <div className="space-y-1.5 mb-3">
            <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getWorkModeBadge(job.workMode)}`}>
              {job.workMode} • {job.jobType}
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1">
              <Link to={`/jobs/${job.id}`}>{job.title}</Link>
            </h3>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{job.company}</p>
          </div>

          <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-500 dark:text-slate-400 mb-4">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
            <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {job.experienceYears}</span>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {job.skills?.slice(0, 3).map((skill, i) => (
              <span
                key={i}
                className="text-[11px] font-medium px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
            {job.skills?.length > 3 && (
              <span className="text-[11px] font-medium px-1.5 py-0.5 rounded text-slate-400">
                +{job.skills.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-slate-400">Salary</div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">{job.salaryDisplay}</div>
          </div>

          <div className="flex items-center gap-1.5">
            {isApplied ? (
              <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-400 text-xs font-bold flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-500" /> Applied
              </span>
            ) : (
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm shadow-brand-500/20 transition-all"
              >
                Apply
              </button>
            )}

            <Link
              to={`/jobs/${job.id}`}
              className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>

      <QuickApplyModal
        job={job}
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />
    </>
  );
};
