import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, CheckCircle2, Clock, Trash2, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';

export const MyApplications = () => {
  const { applications, withdrawApplication } = useJobs();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const statuses = ['All', 'Applied', 'Under Review', 'Shortlisted', 'Interview', 'Offer'];

  const filteredApps = applications.filter(app => {
    if (statusFilter !== 'All' && app.status.toLowerCase() !== statusFilter.toLowerCase()) {
      return false;
    }
    if (search) {
      const q = search.toLowerCase();
      return app.jobTitle.toLowerCase().includes(q) || app.company.toLowerCase().includes(q);
    }
    return true;
  });

  const getStepProgress = (status) => {
    switch (status.toLowerCase()) {
      case 'applied': return 1;
      case 'under review': return 2;
      case 'shortlisted': return 3;
      case 'interview': return 4;
      case 'offer': return 5;
      case 'hired': return 6;
      default: return 1;
    }
  };

  return (
    <DashboardLayout
      title="My Applications"
      subtitle="Track your application pipeline, recruiter responses, and interview schedules."
      action={
        <Link
          to="/jobs"
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-500/20 transition-all flex items-center gap-1.5"
        >
          <span>Find More Jobs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      {/* Controls & Filter Bar */}
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Status Pills */}
        <div className="flex gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {statuses.map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applications..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      {/* Applications List with Pipeline Step Visualization */}
      {filteredApps.length === 0 ? (
        <EmptyState
          title="No applications found"
          description="You don't have any applications matching the selected criteria."
          actionText="Explore Open Jobs"
          actionLink="/jobs"
        />
      ) : (
        <div className="space-y-4">
          {filteredApps.map(app => {
            const currentStep = getStepProgress(app.status);
            const pipelineStages = ['Applied', 'Review', 'Shortlist', 'Interview', 'Offer'];

            return (
              <div
                key={app.id}
                className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4">
                    <img
                      src={app.companyLogo}
                      alt={app.company}
                      className="w-12 h-12 rounded-2xl object-cover border"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-slate-900 dark:text-white">{app.jobTitle}</h3>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          {app.matchScore}% Match
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {app.company} • {app.location} • Applied on {app.appliedDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/jobs/${app.jobId}`}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 transition-colors"
                    >
                      View Job
                    </Link>
                    <button
                      onClick={() => withdrawApplication(app.id)}
                      className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500 hover:border-rose-300 transition-colors"
                      title="Withdraw Application"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Visual Pipeline Bar */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Application Status Pipeline
                  </div>
                  <div className="grid grid-cols-5 gap-2 text-center">
                    {pipelineStages.map((stage, idx) => {
                      const stepNum = idx + 1;
                      const isComplete = stepNum <= currentStep;
                      const isCurrent = stepNum === currentStep;

                      return (
                        <div key={stage} className="space-y-1.5">
                          <div className={`h-2 rounded-full transition-all ${
                            isCurrent
                              ? 'bg-brand-500 animate-pulse'
                              : isComplete
                              ? 'bg-emerald-500'
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`} />
                          <span className={`text-[11px] font-bold block ${
                            isCurrent
                              ? 'text-brand-600 dark:text-brand-400'
                              : isComplete
                              ? 'text-slate-800 dark:text-slate-200'
                              : 'text-slate-400'
                          }`}>
                            {stage}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recruiter Notes or Feedback */}
                {app.recruiterNotes && (
                  <div className="p-3.5 rounded-2xl bg-brand-50/50 dark:bg-brand-950/30 border border-brand-200/60 dark:border-brand-900 text-xs text-brand-900 dark:text-brand-200 flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-brand-600 shrink-0" />
                    <span><strong>Recruiter Update:</strong> {app.recruiterNotes}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
};
