import React from 'react';
import { ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { mockJobs } from '../../data/mockJobs';

export const ModerationPage = () => {
  return (
    <DashboardLayout
      title="Job Moderation Queue"
      subtitle="Automated spam detection and compliance checks on published requisitions."
    >
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <span><strong>All Systems Clear:</strong> All {mockJobs.length} active listings have passed automated compensation compliance and salary transparency checks.</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                <th className="pb-3">Company & Job Title</th>
                <th className="pb-3">Posted Date</th>
                <th className="pb-3">Salary Transparency</th>
                <th className="pb-3 text-right">Moderation Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {mockJobs.slice(0, 6).map(j => (
                <tr key={j.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                  <td className="py-3 font-bold text-slate-900 dark:text-white">
                    {j.title}
                    <span className="block text-[10px] font-normal text-slate-400">{j.company}</span>
                  </td>
                  <td className="py-3 text-slate-500">{j.postedDate}</td>
                  <td className="py-3 font-semibold text-emerald-600">{j.salaryDisplay} (Compliant)</td>
                  <td className="py-3 text-right">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border border-emerald-200">
                      Approved
                    </span>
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
