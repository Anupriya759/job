import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Bookmark,
  Share2,
  MapPin,
  DollarSign,
  Briefcase,
  Clock,
  Building2,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Check,
  ExternalLink,
  ShieldCheck,
  Bot
} from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { useChat } from '../../context/ChatContext';
import { useToast } from '../../context/ToastContext';
import { QuickApplyModal } from '../../components/jobs/QuickApplyModal';
import { JobCard } from '../../components/jobs/JobCard';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';

export const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, isJobSaved, toggleSaveJob, applications } = useJobs();
  const { openChat, sendMessage } = useChat();
  const { addToast } = useToast();

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const job = jobs.find(j => j.id === id) || jobs[0];
  const isSaved = isJobSaved(job.id);
  const isApplied = applications.some(a => a.jobId === job.id);

  const similarJobs = jobs.filter(j => j.id !== job.id && (j.company === job.company || j.workMode === job.workMode)).slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${job.title} at ${job.company}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast('Job link copied to clipboard!', 'info');
    }
  };

  const handleAskAiAboutJob = () => {
    openChat();
    sendMessage(`Analyze my match for the ${job.title} position at ${job.company} and give me interview tips.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8">
        {/* Back Link */}
        <div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to search results</span>
          </button>
        </div>

        {/* Top Header Card */}
        <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <Link to={`/companies/${job.companyId}`}>
                <img
                  src={job.logo}
                  alt={job.company}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shadow-xs"
                />
              </Link>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{job.title}</h1>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
                    {job.workMode}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  <Link to={`/companies/${job.companyId}`} className="font-bold text-slate-800 dark:text-slate-200 hover:underline flex items-center gap-1">
                    {job.company} <ShieldCheck className="w-3.5 h-3.5 text-brand-500 inline" />
                  </Link>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                    <DollarSign className="w-3.5 h-3.5" /> {job.salaryDisplay}
                  </span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Posted {job.postedRelative}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
              <button
                onClick={() => toggleSaveJob(job.id)}
                className={`p-3 rounded-2xl border transition-colors ${
                  isSaved
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800'
                }`}
                title="Save Job"
              >
                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                title="Share Job"
              >
                <Share2 className="w-5 h-5" />
              </button>

              {isApplied ? (
                <button
                  disabled
                  className="px-6 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 text-slate-400 font-bold text-sm flex items-center gap-2 cursor-default"
                >
                  <Check className="w-4 h-4 text-emerald-500" /> Applied
                </button>
              ) : (
                <button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-ai-purple text-white font-bold text-sm shadow-md shadow-brand-500/25 hover:opacity-95 transition-all"
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Description */}
          <div className="lg:col-span-8 space-y-8">
            {/* About Role */}
            <section className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">About the Role</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {job.description}
              </p>
            </section>

            {/* Responsibilities */}
            {job.responsibilities && (
              <section className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Key Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Required Skills Badges */}
            <section className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Required Skills & Technologies</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Preferred Qualifications */}
            {job.preferredQualifications && (
              <section className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Preferred Qualifications</h2>
                <ul className="space-y-3">
                  {job.preferredQualifications.map((pref, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <div className="w-2 h-2 rounded-full bg-ai-purple shrink-0 mt-2" />
                      <span>{pref}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Benefits Cards */}
            {job.benefits && (
              <section className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Perks & Benefits</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {job.benefits.map((b, i) => (
                    <div key={i} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar: AI Match Analysis & Overview */}
          <div className="lg:col-span-4 space-y-6">
            {/* AI Match Analysis Card */}
            <div className="bg-gradient-to-br from-indigo-950 via-navy-900 to-purple-950 text-white rounded-3xl p-6 border border-indigo-500/30 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-ai-purple" />
                  <h3 className="font-bold text-base">AI Match Analysis</h3>
                </div>
                <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-500 text-navy-950">
                  {job.matchScore}% Match
                </span>
              </div>

              {/* Strengths */}
              <div className="space-y-2 text-xs">
                <span className="font-bold text-emerald-400 uppercase tracking-wider text-[10px]">
                  ✓ Verified Strengths
                </span>
                <ul className="space-y-1.5 text-slate-200">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Your React & JavaScript proficiency</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>3.5 years relevant frontend experience</span>
                  </li>
                </ul>
              </div>

              {/* Skill Gaps */}
              {job.missingSkills && job.missingSkills.length > 0 && (
                <div className="space-y-2 text-xs pt-2 border-t border-white/10">
                  <span className="font-bold text-amber-300 uppercase tracking-wider text-[10px]">
                    △ Potential Skill Gaps
                  </span>
                  <ul className="space-y-1 text-slate-300">
                    {job.missingSkills.map((gap, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{gap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action */}
              <button
                onClick={handleAskAiAboutJob}
                className="w-full py-2.5 px-4 rounded-xl bg-white text-navy-950 font-bold text-xs hover:bg-slate-100 transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4 text-brand-600" />
                <span>Ask AI Copilot for Tailored Tips</span>
              </button>
            </div>

            {/* Job Quick Facts */}
            <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4 text-xs">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Job Overview</h3>
              <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="pt-2 flex justify-between">
                  <span className="text-slate-400">Department</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{job.department || 'Engineering'}</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span className="text-slate-400">Experience</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{job.experienceYears}</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span className="text-slate-400">Work Mode</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{job.workMode}</span>
                </div>
                <div className="pt-2 flex justify-between">
                  <span className="text-slate-400">Base Salary</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">{job.salaryDisplay}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Jobs */}
        {similarJobs.length > 0 && (
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Similar Recommended Positions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarJobs.map(sj => (
                <JobCard key={sj.id} job={sj} layout="grid" />
              ))}
            </div>
          </div>
        )}
      </main>

      <QuickApplyModal
        job={job}
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />

      <Footer />
    </div>
  );
};
