import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin, CheckCircle2, AlertCircle, ArrowLeft, MessageSquare, Calendar, Award, BookOpen } from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { useChat } from '../../context/ChatContext';
import { useToast } from '../../context/ToastContext';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';

export const CandidateProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { candidates, updateCandidateStatus } = useJobs();
  const { openChat, sendMessage } = useChat();
  const { addToast } = useToast();

  const candidate = candidates.find(c => c.id === id) || candidates[0];

  const handleGenerateQuestions = () => {
    openChat();
    sendMessage(`Generate 4 specific technical interview questions to test ${candidate.name}'s expertise in React and identify if their missing skill in TypeScript will be an issue.`);
  };

  const handleShortlist = () => {
    updateCandidateStatus(candidate.id, 'Shortlisted');
    addToast(`${candidate.name} has been moved to Shortlisted! 🌟`, 'success');
  };

  return (
    <DashboardLayout
      title="Candidate Profile & AI Audit"
      subtitle={`Comprehensive evaluation for ${candidate.name} (${candidate.role})`}
      action={
        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerateQuestions}
            className="px-3.5 py-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800 hover:bg-purple-100 flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Interview Questions</span>
          </button>
          <Link
            to="/messages"
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-500/20 flex items-center gap-1.5 transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Message Candidate</span>
          </Link>
        </div>
      }
    >
      <div className="space-y-6">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to candidates list</span>
          </button>
        </div>

        {/* Top Profile Card */}
        <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <img
                src={candidate.avatar}
                alt={candidate.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-4 border-brand-500/20 shadow-md"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{candidate.name}</h1>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400">
                    {candidate.status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">{candidate.role} • {candidate.experienceYears} Experience</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {candidate.location}</span>
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {candidate.email}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleShortlist}
                className="px-4 py-2.5 rounded-xl border border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-100 transition-colors"
              >
                Shortlist Candidate
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Evaluation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-6">
            {/* Bio */}
            <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Candidate Overview</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {candidate.bio}
              </p>
            </div>

            {/* Skills */}
            <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Verified Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((s, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 font-semibold text-xs text-slate-800 dark:text-slate-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Match Breakdown Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-br from-indigo-950 via-navy-900 to-purple-950 text-white rounded-3xl p-6 border border-indigo-500/30 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-ai-purple" />
                  <h3 className="font-bold text-sm">AI Candidate Analysis</h3>
                </div>
                <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-500 text-navy-950">
                  {candidate.matchScore}% Match
                </span>
              </div>

              {/* Strengths */}
              <div className="space-y-2 text-xs">
                <span className="font-bold text-emerald-400 uppercase tracking-wider text-[10px]">
                  ✓ Verified Strong Matches
                </span>
                <ul className="space-y-1.5 text-slate-200">
                  {candidate.strengths?.map((st, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{st}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gaps */}
              {candidate.skillGaps && candidate.skillGaps.length > 0 && (
                <div className="space-y-2 text-xs pt-2 border-t border-white/10">
                  <span className="font-bold text-amber-300 uppercase tracking-wider text-[10px]">
                    △ Potential Skill Gaps
                  </span>
                  <ul className="space-y-1 text-slate-300">
                    {candidate.skillGaps.map((gap, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{gap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
