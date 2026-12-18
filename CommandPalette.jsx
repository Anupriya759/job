import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Briefcase, Building2, User, Sparkles, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { mockJobs } from '../../data/mockJobs';
import { mockCompanies } from '../../data/mockCompanies';
import { mockCandidates } from '../../data/mockCandidates';
import { useAuth } from '../../context/AuthContext';

export const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { userRole } = useAuth();

  // Listen for Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Trigger open via parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredJobs = query ? mockJobs.filter(j => 
    j.title.toLowerCase().includes(query.toLowerCase()) || 
    j.company.toLowerCase().includes(query.toLowerCase()) ||
    j.skills.some(s => s.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 4) : mockJobs.slice(0, 3);

  const filteredCompanies = query ? mockCompanies.filter(c => 
    c.name.toLowerCase().includes(query.toLowerCase()) || 
    c.industry.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3) : mockCompanies.slice(0, 3);

  const filteredCandidates = userRole === 'recruiter' && query ? mockCandidates.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.role.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3) : [];

  const handleSelect = (url) => {
    navigate(url);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
        >
          {/* Search Header */}
          <div className="relative flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 mr-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jobs, skills, companies, candidate profiles..."
              className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-base focus:outline-none"
              autoFocus
            />
            {query && (
              <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-2">
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold text-slate-500 bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 rounded-md">
              ESC
            </kbd>
          </div>

          {/* Results List */}
          <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
            {/* Quick Pages */}
            {!query && (
              <div>
                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 px-3 mb-1 uppercase tracking-wider">
                  Quick Navigation
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => handleSelect('/jobs')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-navy-800/80 transition-colors group text-sm text-slate-700 dark:text-slate-200"
                  >
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-brand-500" />
                      <span>Explore All Job Listings</span>
                    </div>
                    <CornerDownLeft className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button
                    onClick={() => handleSelect('/ai-insights')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-navy-800/80 transition-colors group text-sm text-slate-700 dark:text-slate-200"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-purple-500" />
                      <span>AI Career Insights & Resume Score</span>
                    </div>
                    <CornerDownLeft className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button
                    onClick={() => handleSelect('/resume-builder')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-navy-800/80 transition-colors group text-sm text-slate-700 dark:text-slate-200"
                  >
                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-emerald-500" />
                      <span>Interactive Resume Builder</span>
                    </div>
                    <CornerDownLeft className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </div>
            )}

            {/* Jobs Results */}
            {filteredJobs.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 px-3 mb-1 uppercase tracking-wider">
                  Jobs & Roles
                </div>
                <div className="space-y-1">
                  {filteredJobs.map(job => (
                    <button
                      key={job.id}
                      onClick={() => handleSelect(`/jobs/${job.id}`)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-navy-800/80 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img src={job.logo} alt={job.company} className="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-slate-700" />
                        <div>
                          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400">
                            {job.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {job.company} • {job.location} • {job.salaryDisplay}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60">
                        {job.matchScore}% Match
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Companies Results */}
            {filteredCompanies.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 px-3 mb-1 uppercase tracking-wider">
                  Top Companies
                </div>
                <div className="space-y-1">
                  {filteredCompanies.map(comp => (
                    <button
                      key={comp.id}
                      onClick={() => handleSelect(`/companies/${comp.id}`)}
                      className="w-full flex items-center justify-between p-2 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-navy-800/80 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img src={comp.logo} alt={comp.name} className="w-7 h-7 rounded-lg object-cover" />
                        <div>
                          <div className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-brand-600 dark:group-hover:text-brand-400">
                            {comp.name}
                          </div>
                          <div className="text-xs text-slate-500">{comp.industry} • {comp.openPositions} open jobs</div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Recruiter Candidate Results */}
            {filteredCandidates.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 px-3 mb-1 uppercase tracking-wider">
                  Candidates
                </div>
                <div className="space-y-1">
                  {filteredCandidates.map(cand => (
                    <button
                      key={cand.id}
                      onClick={() => handleSelect(`/recruiter/candidates/${cand.id}`)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-navy-800/80 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img src={cand.avatar} alt={cand.name} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                            {cand.name}
                          </div>
                          <div className="text-xs text-slate-500">{cand.role} • {cand.experienceYears} exp</div>
                        </div>
                      </div>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400">
                        {cand.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-navy-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <span>Navigate with <kbd className="px-1.5 py-0.5 bg-white dark:bg-navy-800 border rounded">↑</kbd> <kbd className="px-1.5 py-0.5 bg-white dark:bg-navy-800 border rounded">↓</kbd></span>
              <span>Select <kbd className="px-1.5 py-0.5 bg-white dark:bg-navy-800 border rounded">↵</kbd></span>
            </div>
            <span className="text-brand-600 dark:text-brand-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> CareerBridge AI Search
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
