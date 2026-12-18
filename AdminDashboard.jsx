import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, ShieldCheck, AlertTriangle, ArrowRight, BarChart3, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { StatCard } from '../../components/dashboard/StatCard';
import { mockCandidates } from '../../data/mockCandidates';
import { mockJobs } from '../../data/mockJobs';

export const AdminDashboard = () => {
  return (
    <DashboardLayout
      title="Administrator Control Center"
      subtitle="Platform governance, trust & safety metrics, user verifications, and listing moderation."
    >
      {/* 4 Admin Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Registered Users"
          value="52,430"
          subtitle="98.4% Verified"
          icon={Users}
          trend="+1,240 this month"
          trendType="up"
          color="brand"
        />
        <StatCard
          title="Verified Employers"
          value="1,420"
          subtitle="Google, Microsoft, Meta..."
          icon={Briefcase}
          trend="3 pending verification"
          trendType="up"
          color="purple"
        />
        <StatCard
          title="Active Moderated Jobs"
          value={mockJobs.length}
          subtitle="Zero flagged spam"
          icon={ShieldCheck}
          color="emerald"
        />
        <StatCard
          title="Platform Uptime"
          value="99.98%"
          subtitle="Global latency: 42ms"
          icon={BarChart3}
          color="cyan"
        />
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        {/* User Management Quick Table */}
        <div className="lg:col-span-8 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Recent User Activity & Audits</h3>
            <Link to="/admin/users" className="text-xs font-bold text-brand-600 hover:underline">
              View All Users
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                  <th className="pb-3">User</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Verification</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {mockCandidates.slice(0, 4).map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                    <td className="py-3 font-bold text-slate-900 dark:text-white">
                      {u.name}
                      <span className="block text-[10px] font-normal text-slate-400">{u.email}</span>
                    </td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">Job Seeker</td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5" /> ID Verified
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Security & Moderation Status */}
        <div className="lg:col-span-4 bg-gradient-to-br from-indigo-950 via-navy-900 to-purple-950 text-white rounded-3xl p-6 border border-indigo-500/30 shadow-lg space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-sm">System Health & Compliance</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
              <span className="text-slate-300">Spam Guard Filter</span>
              <span className="font-bold text-emerald-400">100% Operational</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
              <span className="text-slate-300">ATS Heuristic Latency</span>
              <span className="font-bold text-cyan-400">0.12s avg</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
              <span className="text-slate-300">Recruiter Fraud Audits</span>
              <span className="font-bold text-emerald-400">Clean</span>
            </div>
          </div>

          <Link
            to="/admin/moderation"
            className="w-full py-2.5 rounded-xl bg-white text-navy-950 font-bold text-xs hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Review Moderation Queue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};
