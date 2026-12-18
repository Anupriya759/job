import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  GitPullRequest,
  Bookmark,
  MessageSquare,
  TrendingUp,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Zap,
  FileText
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';
import { useChat } from '../../context/ChatContext';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { StatCard } from '../../components/dashboard/StatCard';
import { JobCard } from '../../components/jobs/JobCard';

export const SeekerDashboard = () => {
  const { currentUser } = useAuth();
  const { jobs, savedJobs, applications } = useJobs();
  const { openChat, sendMessage } = useChat();

  const highMatchJobs = jobs.filter(j => j.matchScore >= 90).slice(0, 3);
  const interviewsCount = applications.filter(a => a.status === 'Interview').length;

  return (
    <DashboardLayout
      title={`Good Day, ${currentUser?.name?.split(' ')[0] || 'Roshni'} 👋`}
      subtitle="Here is what's happening with your job applications and AI career matches today."
      action={
        <button
          onClick={() => {
            openChat();
            sendMessage('Analyze my profile and tell me which jobs I should prioritize applying to today.');
          }}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs font-bold shadow-md shadow-brand-500/25 hover:opacity-95 transition-all flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI Job Matcher</span>
        </button>
      }
    >
      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Applications Sent"
          value={applications.length}
          subtitle="3 active in review"
          icon={GitPullRequest}
          trend="+1 this week"
          trendType="up"
          color="brand"
        />
        <StatCard
          title="Interviews Scheduled"
          value={interviewsCount}
          subtitle="Next: Google (Tue 2:00 PM)"
          icon={Calendar}
          trend="Action Required"
          trendType="up"
          color="emerald"
        />
        <StatCard
          title="Saved Bookmarks"
          value={savedJobs.length}
          subtitle="Ready to quick-apply"
          icon={Bookmark}
          color="purple"
        />
        <StatCard
          title="Resume ATS Score"
          value="88 / 100"
          subtitle="Top 8% of applicants"
          icon={FileText}
          trend="+5 pts after rewrite"
          trendType="up"
          color="cyan"
        />
      </div>

      {/* AI Recommendations Section */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              AI Recommended Jobs For You
            </h2>
          </div>
          <Link to="/jobs" className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {highMatchJobs.map(job => (
            <div key={job.id} className="relative flex flex-col justify-between bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-2xl object-cover border" />
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                    {job.matchScore}% Match
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">{job.title}</h3>
                  <p className="text-xs text-slate-500">{job.company} • {job.location}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200/60 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                  <span className="font-bold text-brand-600 dark:text-brand-400 block mb-0.5">Why this matches you:</span>
                  {job.matchReason}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{job.salaryDisplay}</span>
                <Link
                  to={`/jobs/${job.id}`}
                  className="px-3 py-1.5 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Section: Recent Applications & Interview Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        {/* Recent Applications Pipeline */}
        <div className="lg:col-span-8 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Active Applications Pipeline</h3>
            <Link to="/my-applications" className="text-xs font-bold text-brand-600 hover:underline">
              Manage All ({applications.length})
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {applications.map(app => (
              <div key={app.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={app.companyLogo} alt={app.company} className="w-10 h-10 rounded-xl object-cover border" />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{app.jobTitle}</h4>
                    <p className="text-[11px] text-slate-500">{app.company} • Applied {app.appliedDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    app.status === 'Interview'
                      ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200'
                      : app.status === 'Shortlisted'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200'
                      : 'bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 border border-brand-200'
                  }`}>
                    {app.status}
                  </span>
                  <Link
                    to="/my-applications"
                    className="text-xs font-semibold text-slate-400 hover:text-brand-600 hidden sm:inline"
                  >
                    Track
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Scheduled Interview Card */}
        <div className="lg:col-span-4 bg-gradient-to-br from-indigo-950 via-navy-900 to-purple-950 text-white rounded-3xl p-6 border border-indigo-500/30 shadow-lg space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-ai-purple" />
            <h3 className="font-bold text-sm">Upcoming Interview</h3>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="text-xs font-bold text-purple-300">Technical Screen (45 mins)</div>
            <div className="text-sm font-black">Google — Senior Frontend Engineer</div>
            <div className="text-xs text-slate-300">Tuesday, Sep 08 • 2:00 PM PST</div>
            <p className="text-[11px] text-slate-400">With Sarah Jenkins & Staff UI Engineer</p>
          </div>

          <Link
            to="/interview-prep"
            className="w-full py-2.5 rounded-xl bg-white text-navy-950 font-bold text-xs hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>Practice Interview Questions</span>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};
