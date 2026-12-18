import React from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { Briefcase, Users, UserCheck, Calendar, PlusCircle, ArrowRight, Sparkles, Bot } from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { useChat } from '../../context/ChatContext';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { StatCard } from '../../components/dashboard/StatCard';

const APPLICATIONS_TREND = [
  { day: 'Mon', apps: 12 },
  { day: 'Tue', apps: 28 },
  { day: 'Wed', apps: 45 },
  { day: 'Thu', apps: 38 },
  { day: 'Fri', apps: 56 },
  { day: 'Sat', apps: 32 },
  { day: 'Sun', apps: 41 },
];

const SOURCE_DATA = [
  { name: 'AI Smart Match', value: 58, color: '#2563EB' },
  { name: 'Direct Search', value: 24, color: '#8B5CF6' },
  { name: 'Referral', value: 18, color: '#10B981' },
];

export const RecruiterDashboard = () => {
  const { jobs, candidates } = useJobs();
  const { openChat, sendMessage } = useChat();

  const activeJobsCount = jobs.filter(j => j.company === 'Google' || j.companyId === 'comp-google').length || 4;
  const totalApplicants = candidates.length;
  const shortlisted = candidates.filter(c => c.status === 'Shortlisted' || c.status === 'Interview').length;

  const handleAskRecruiterAi = () => {
    openChat();
    sendMessage('Analyze my applicant pool and give me the top 3 best-fit candidates for our Senior Frontend Engineer role.');
  };

  return (
    <DashboardLayout
      title="Recruiter Overview"
      subtitle="Monitor your active listings, hiring pipeline velocity, and candidate match scores."
      action={
        <div className="flex items-center gap-2">
          <button
            onClick={handleAskRecruiterAi}
            className="px-3.5 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800 hover:bg-purple-100 flex items-center gap-1.5 transition-colors"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Talent Copilot</span>
          </button>
          <Link
            to="/recruiter/post-job"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs font-bold shadow-md shadow-brand-500/20 flex items-center gap-1.5 hover:opacity-95 transition-all"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Post a Job</span>
          </Link>
        </div>
      }
    >
      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Active Job Listings"
          value={activeJobsCount}
          subtitle="2 posted this week"
          icon={Briefcase}
          color="brand"
        />
        <StatCard
          title="Total Applicants"
          value={totalApplicants}
          subtitle="98% AI Parsed"
          icon={Users}
          trend="+18% vs last week"
          trendType="up"
          color="purple"
        />
        <StatCard
          title="Shortlisted & In Review"
          value={shortlisted}
          subtitle="High compatibility"
          icon={UserCheck}
          trend="8 ready for screen"
          trendType="up"
          color="emerald"
        />
        <StatCard
          title="Interviews Scheduled"
          value="4"
          subtitle="Next: Roshni Sharma (Tue)"
          icon={Calendar}
          color="cyan"
        />
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Applications Over Time Area Graph */}
        <div className="lg:col-span-8 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Applicant Volume (This Week)</h3>
              <p className="text-xs text-slate-500">Real-time incoming job applications</p>
            </div>
            <span className="text-xs font-bold text-brand-600 bg-brand-50 dark:bg-brand-950 px-2.5 py-1 rounded-xl">
              252 Total Inflow
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={APPLICATIONS_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="appGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(val) => [`${val} Candidates`, 'Applicants']}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
                />
                <Area type="monotone" dataKey="apps" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#appGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Candidate Source Breakdown */}
        <div className="lg:col-span-4 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Candidate Source</h3>
            <p className="text-xs text-slate-500">Channel distribution for top 10% applicants</p>

            <div className="h-44 w-full flex items-center justify-center pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={SOURCE_DATA}
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {SOURCE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}%`, 'Share']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            {SOURCE_DATA.map(s => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-slate-600 dark:text-slate-300">{s.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Matching Candidates Table */}
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Recent Top Candidate Matches</h3>
          <Link to="/recruiter/candidates" className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1">
            <span>View All Candidates ({candidates.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                <th className="pb-3">Candidate</th>
                <th className="pb-3">Target Role</th>
                <th className="pb-3">Experience</th>
                <th className="pb-3">AI Match</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {candidates.slice(0, 5).map(c => (
                <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40 transition-colors">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={c.avatar} alt={c.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{c.name}</div>
                        <div className="text-[10px] text-slate-400">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 font-medium text-slate-700 dark:text-slate-300">{c.role}</td>
                  <td className="py-3.5 text-slate-500">{c.experienceYears}</td>
                  <td className="py-3.5">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                      {c.matchScore}%
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className="font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-2 py-0.5 rounded-full">
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <Link
                      to={`/recruiter/candidates/${c.id}`}
                      className="px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs transition-colors"
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};
