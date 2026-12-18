import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send, FileText, CheckCircle2, User, Mail, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../../context/AuthContext';
import { useJobs } from '../../context/JobContext';

export const QuickApplyModal = ({ job, isOpen, onClose }) => {
  const { currentUser } = useAuth();
  const { applyToJob } = useJobs();

  const [pitch, setPitch] = useState('');
  const [resumeChoice, setResumeChoice] = useState('primary');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !job) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const success = applyToJob(job, {
        pitch,
        resumeName: resumeChoice === 'primary' ? 'Roshni_Sharma_Frontend_Resume.pdf' : 'Roshni_Custom_Tailored.pdf'
      });

      setIsSubmitting(false);

      if (success) {
        setSubmitted(true);
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });

        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 1800);
      }
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white dark:bg-navy-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
        >
          {/* Header */}
          <div className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <img
                src={job.logo}
                alt={job.company}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/60 px-2 py-0.5 rounded-full border border-brand-200 dark:border-brand-800/50">
                    Quick Apply
                  </span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {job.matchScore}% AI Match
                  </span>
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-1">{job.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{job.company} • {job.location}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          {submitted ? (
            <div className="p-10 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-500 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 animate-bounce" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Application Submitted!</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
                Your profile and tailored resume have been delivered directly to {job.company}'s recruiting team.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Candidate Info Summary */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                <div className="flex items-center justify-between font-semibold text-slate-800 dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-brand-500" /> {currentUser?.name}
                  </span>
                  <span className="text-slate-400">Profile 85% Complete</span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {currentUser?.email}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {currentUser?.phone}</span>
                </div>
              </div>

              {/* Resume Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Attach Resume
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                      resumeChoice === 'primary'
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="resume"
                      value="primary"
                      checked={resumeChoice === 'primary'}
                      onChange={() => setResumeChoice('primary')}
                      className="sr-only"
                    />
                    <FileText className="w-4 h-4 text-brand-500 shrink-0" />
                    <div className="text-left min-w-0">
                      <div className="text-xs font-bold truncate">Default ATS Resume</div>
                      <div className="text-[10px] text-slate-400">Score: 88/100</div>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                      resumeChoice === 'tailored'
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="resume"
                      value="tailored"
                      checked={resumeChoice === 'tailored'}
                      onChange={() => setResumeChoice('tailored')}
                      className="sr-only"
                    />
                    <Sparkles className="w-4 h-4 text-purple-500 shrink-0" />
                    <div className="text-left min-w-0">
                      <div className="text-xs font-bold truncate">AI Tailored Draft</div>
                      <div className="text-[10px] text-slate-400">Score: 95/100</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Pitch */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Short Pitch to Hiring Manager (Optional)
                </label>
                <textarea
                  value={pitch}
                  onChange={(e) => setPitch(e.target.value)}
                  placeholder="Hi team! I am excited about this role because my background in React performance and component architecture directly aligns with..."
                  rows={3}
                  className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs font-bold shadow-md shadow-brand-500/25 hover:opacity-95 transition-opacity disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Sending Application...' : 'Submit Application'}</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
