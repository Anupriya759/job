import React from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Sparkles, CheckCircle2, AlertTriangle, ArrowRight, TrendingUp, DollarSign, Award, BookOpen, Bot } from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useChat } from '../../context/ChatContext';

const SALARY_DATA = [
  { level: 'Junior (0-2 yrs)', min: 85, avg: 105, max: 125 },
  { level: 'Mid (2-5 yrs)', min: 130, avg: 155, max: 180 },
  { level: 'Senior (5-8 yrs)', min: 175, avg: 210, max: 245 },
  { level: 'Lead / Staff (8+ yrs)', min: 220, avg: 275, max: 330 },
];

export const AiCareerInsights = () => {
  const { openChat, sendMessage } = useChat();

  const handleAskRoadmap = () => {
    openChat();
    sendMessage('Create a 4-week step-by-step learning roadmap to master TypeScript and Next.js to increase my ATS score.');
  };

  return (
    <DashboardLayout
      title="AI Career Insights & Analytics"
      subtitle="Intelligent breakdown of your ATS score, market salary benchmarks, and actionable skill gap recommendations."
      action={
        <button
          onClick={handleAskRoadmap}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs font-bold shadow-md shadow-brand-500/25 hover:opacity-95 transition-all flex items-center gap-2"
        >
          <Bot className="w-3.5 h-3.5" />
          <span>Generate AI Learning Roadmap</span>
        </button>
      }
    >
      {/* Top Row: Circular Resume ATS Score & Actionable Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ATS Score Card */}
        <div className="lg:col-span-5 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">ATS Resume Health Score</h3>
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60">
                Top Tier
              </span>
            </div>

            {/* Circular Graphic */}
            <div className="py-6 flex flex-col items-center justify-center text-center">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="40"
                    className="text-slate-200 dark:text-slate-800"
                    strokeWidth="9"
                    stroke="currentColor"
                    fill="transparent"
                  />
                  <circle
                    cx="50" cy="50" r="40"
                    className="text-brand-600 transition-all duration-1000 ease-out"
                    strokeWidth="9"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 * (1 - 0.88)}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">88</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">out of 100</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2 max-w-xs">
                Your resume successfully parses 92% of enterprise ATS systems (Workday, Greenhouse, Lever).
              </p>
            </div>
          </div>

          {/* Sub-categories */}
          <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">ATS Formatting & Layout</span>
              <span className="font-bold text-emerald-600">95%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Skills Keyword Density</span>
              <span className="font-bold text-brand-600">88%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Quantified Impact & Metrics</span>
              <span className="font-bold text-amber-500">82%</span>
            </div>
          </div>
        </div>

        {/* High-Impact Improvement Recommendations */}
        <div className="lg:col-span-7 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
              AI Improvement Recommendations
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Apply these 3 AI suggestions to raise your profile ATS score from 88 to 96+.
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-amber-900 dark:text-amber-200 block mb-0.5">
                    Add Quantifiable Performance Achievements
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Include measurable outcomes (e.g. <em>"Reduced bundle payload by 38%, improving initial page load time by 1.2s"</em>).
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-900/40 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-ai-purple shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-purple-900 dark:text-purple-200 block mb-0.5">
                    Integrate In-Demand Target Keywords
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Add <strong>TypeScript</strong> and <strong>Next.js</strong> to your primary skills list to match senior-level Tier 1 criteria.
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-blue-900 dark:text-blue-200 block mb-0.5">
                    Link GitHub & Interactive Demos
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Recruiters spend 2.4x more time on candidates with live project URLs in the resume header.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <Link
              to="/resume-builder"
              className="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 transition-colors"
            >
              Open ATS Resume Builder
            </Link>
          </div>
        </div>
      </div>

      {/* Skill Gap Analysis & Career Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Skill Gap Visual Comparison */}
        <div className="lg:col-span-6 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            Skill Gap & Competency Analysis
          </h3>
          <p className="text-xs text-slate-500">
            Comparison between your detected skills and high-demand industry requisites:
          </p>

          <div className="space-y-4 pt-2">
            <div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block mb-2">
                ✓ Verified Current Skills:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['React', 'JavaScript', 'Python', 'SQL', 'HTML5/CSS3', 'Tailwind CSS', 'REST APIs', 'Git'].map(s => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-ai-purple block mb-2">
                🚀 Recommended Skills to Elevate Level:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['TypeScript (+15% match)', 'Next.js 15 (+12%)', 'Docker & Containers', 'AWS Serverless', 'System Design'].map(s => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-semibold border border-purple-200 dark:border-purple-800">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3 High-Growth Career Paths */}
        <div className="lg:col-span-6 bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            AI Career Trajectory Matches
          </h3>
          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-white">Senior Frontend Engineer</div>
                <div className="text-[11px] text-slate-500">Benchmark: $160k - $240k / yr</div>
              </div>
              <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 border border-emerald-200">
                95% Match
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-white">Full Stack React & Node Developer</div>
                <div className="text-[11px] text-slate-500">Benchmark: $150k - $210k / yr</div>
              </div>
              <span className="text-xs font-black px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 border border-brand-200">
                89% Match
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-white">AI Product / UI Engineer</div>
                <div className="text-[11px] text-slate-500">Benchmark: $170k - $250k / yr</div>
              </div>
              <span className="text-xs font-black px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-600 border border-purple-200">
                86% Match
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recharts Salary Benchmark */}
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              2026 Tech Salary Benchmark ($ in thousands / yr)
            </h3>
            <p className="text-xs text-slate-500">Based on verified frontend & web engineering market compensation</p>
          </div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-xl">
            Updated August 2026
          </span>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SALARY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="level" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(value) => [`$${value}k / yr`, 'Salary']}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
              />
              <Bar dataKey="min" fill="#93c5fd" name="Minimum" radius={[4, 4, 0, 0]} />
              <Bar dataKey="avg" fill="#2563eb" name="Average" radius={[4, 4, 0, 0]} />
              <Bar dataKey="max" fill="#6366f1" name="Maximum" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
};
