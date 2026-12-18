import React, { useState } from 'react';
import { Search, ShieldCheck, ShieldAlert, CheckCircle2, UserX, UserCheck } from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { mockCandidates } from '../../data/mockCandidates';
import { useToast } from '../../context/ToastContext';

export const UserManagement = () => {
  const { addToast } = useToast();
  const [users, setUsers] = useState(mockCandidates);
  const [search, setSearch] = useState('');

  const toggleVerify = (id) => {
    addToast('User verification status updated', 'info');
  };

  return (
    <DashboardLayout
      title="User Account Management"
      subtitle="View, verify, and moderate registered Job Seekers and Recruiter accounts."
    >
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user name, email..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                <th className="pb-3">User & Contact</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Location</th>
                <th className="pb-3">Trust Badge</th>
                <th className="pb-3 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                  <td className="py-4 font-bold text-slate-900 dark:text-white">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <div>{u.name}</div>
                        <div className="text-[10px] font-normal text-slate-400">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-slate-700 dark:text-slate-300 font-medium">{u.role}</td>
                  <td className="py-4 text-slate-500">{u.location}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button
                      onClick={() => toggleVerify(u.id)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-colors"
                    >
                      Audit
                    </button>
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
