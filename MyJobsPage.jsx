import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Users, ExternalLink, MoreVertical, Briefcase } from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';

export const MyJobsPage = () => {
  const { jobs } = useJobs();

  return (
    <DashboardLayout
      title="My Posted Jobs"
      subtitle="Manage your team's active job listings, review applicant volume, and edit open postings."
      action={
        <Link
          to="/recruiter/post-job"
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs font-bold shadow-md shadow-brand-500/20 flex items-center gap-1.5 hover:opacity-95 transition-all"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Post New Job</span>
        </Link>
      }
    >
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                <th className="pb-3">Job Title & Work Mode</th>
                <th className="pb-3">Location</th>
                <th className="pb-3">Applicants</th>
                <th className="pb-3">Compensation</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {jobs.slice(0, 8).map(job => (
                <tr key={job.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40 transition-colors">
                  <td className="py-4 font-bold text-slate-900 dark:text-white">
                    <div>{job.title}</div>
                    <div className="text-[11px] font-normal text-slate-500">{job.department} • {job.workMode}</div>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">{job.location}</td>
                  <td className="py-4">
                    <span className="font-bold text-brand-600 bg-brand-50 dark:bg-brand-950 px-2.5 py-1 rounded-full">
                      {job.applicantsCount || 24} Applicants
                    </span>
                  </td>
                  <td className="py-4 font-semibold text-emerald-600 dark:text-emerald-400">{job.salaryDisplay}</td>
                  <td className="py-4">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border border-emerald-200">
                      Active
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Link
                      to={`/jobs/${job.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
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
