import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Briefcase,
  Sparkles,
  TrendingUp,
  Building2,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  Bot,
  Brain,
  FileCheck2,
  Star
} from 'lucide-react';
import { mockJobs } from '../../data/mockJobs';
import { mockCompanies } from '../../data/mockCompanies';
import { JobCard } from '../../components/jobs/JobCard';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [expTerm, setExpTerm] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?q=${encodeURIComponent(searchTerm)}&loc=${encodeURIComponent(locationTerm)}&exp=${encodeURIComponent(expTerm)}`);
  };

  const popularSearches = [
    'Software Engineer',
    'Frontend Developer',
    'Data Analyst',
    'UI/UX Designer',
    'Product Manager',
    'AI Engineer'
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-600/15 to-ai-purple/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Headline & Search */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200/80 dark:border-brand-800/60 text-brand-700 dark:text-brand-300 text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-ai-purple animate-pulse" />
                <span>CareerBridge AI 2.0 • Autonomous Career Guidance</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Find Work That Moves You{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-ai-purple">
                  Forward.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Discover opportunities matched to your skills, ambitions, and career goals with the power of AI. Real-time ATS scoring, heuristic job matching, and recruiter connections.
              </p>

              {/* Large Modern Job Search Component */}
              <form
                onSubmit={handleHeroSearch}
                className="p-3 bg-white dark:bg-navy-900 rounded-3xl shadow-xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row gap-2"
              >
                <div className="flex-1 flex items-center gap-3 px-3 py-2 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-slate-800">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Job title or skills (e.g., React, AI)"
                    className="w-full text-xs sm:text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                  />
                </div>

                <div className="flex-1 flex items-center gap-3 px-3 py-2 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-slate-800">
                  <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={locationTerm}
                    onChange={(e) => setLocationTerm(e.target.value)}
                    placeholder="Location (e.g., San Francisco, Remote)"
                    className="w-full text-xs sm:text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs sm:text-sm font-bold shadow-lg shadow-brand-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Jobs</span>
                </button>
              </form>

              {/* Popular Searches */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs">
                <span className="font-bold text-slate-400 dark:text-slate-500">Popular:</span>
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => navigate(`/jobs?q=${encodeURIComponent(term)}`)}
                    className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-navy-900 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-200 dark:hover:bg-navy-800 font-medium transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Modern AI Hero Preview Card */}
            <div className="lg:col-span-5 relative flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-md bg-white dark:bg-navy-900 rounded-3xl p-6 shadow-2xl border border-slate-200/90 dark:border-slate-800"
              >
                {/* Top Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-600 to-ai-purple flex items-center justify-center text-white">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white">AI Career Match</h4>
                      <p className="text-[10px] text-slate-400">Live Profile Compatibility</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-xs font-black border border-emerald-200 dark:border-emerald-800/60">
                    98% Match
                  </span>
                </div>

                {/* Match Details */}
                <div className="my-5 space-y-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span className="text-slate-700 dark:text-slate-300">Target Compatibility</span>
                      <span className="text-emerald-500">Excellent Match</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-brand-500 to-emerald-500 h-full rounded-full w-[98%]" />
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
                      Skills Detected & Verified
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['React', 'JavaScript', 'Python', 'SQL', 'Tailwind CSS'].map((sk) => (
                        <span
                          key={sk}
                          className="px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 text-xs font-bold border border-brand-200 dark:border-brand-900"
                        >
                          ✓ {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Micro UI cards */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="p-3 rounded-2xl bg-white/95 dark:bg-navy-800/95 shadow-lg border border-slate-200 dark:border-slate-700 flex items-center gap-3"
                >
                  <img
                    src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=128&h=128&fit=crop&crop=faces&auto=format&q=80"
                    alt="Google"
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">Senior Frontend Engineer</div>
                    <div className="text-[10px] text-slate-400">Google • Mountain View (Hybrid)</div>
                  </div>
                  <Link
                    to="/jobs/job-1"
                    className="px-3 py-1.5 rounded-xl bg-brand-600 text-white text-[11px] font-bold shrink-0 shadow-xs"
                  >
                    View
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Statistics Section */}
      <section className="py-12 border-y border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-navy-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">10K+</h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">Active High-Pay Jobs</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">5K+</h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">Vetted Tech Companies</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">50K+</h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">Placed Candidates</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">95%</h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">Successful Match Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest mb-1">
                <Zap className="w-3.5 h-3.5" /> Curated Opportunities
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Featured Career Openings
              </h2>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              <span>Explore all 15+ job listings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockJobs.slice(0, 6).map((job) => (
              <JobCard key={job.id} job={job} layout="grid" />
            ))}
          </div>
        </div>
      </section>

      {/* Top Companies Section */}
      <section className="py-20 bg-slate-100/50 dark:bg-navy-900/30 border-y border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Hiring at Top Tier Tech & Innovators
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Connect directly with verified hiring teams and talent leads across the world's most admired engineering cultures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockCompanies.slice(0, 8).map((comp) => (
              <div
                key={comp.id}
                className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <img
                      src={comp.logo}
                      alt={comp.name}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                    />
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{comp.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{comp.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{comp.industry}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                    {comp.openPositions} Open Roles
                  </span>
                  <Link
                    to={`/companies/${comp.id}`}
                    className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-brand-600 hover:text-white transition-colors"
                  >
                    View Jobs
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (3-step section) */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-ai-purple uppercase tracking-widest">
              Simple 3-Step Process
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              How CareerBridge AI Elevates Your Career
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-8 shadow-xs relative">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600 font-black text-lg flex items-center justify-center mb-6">
                01
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Create Your Profile</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Build your professional profile, upload or generate an ATS-friendly resume, and showcase verified skills and portfolio achievements.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-8 shadow-xs relative">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950 text-purple-600 font-black text-lg flex items-center justify-center mb-6">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Discover Opportunities</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Receive continuous AI job compatibility scores, actionable skill gap bridges, and direct recommendations tailored to your experience.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-8 shadow-xs relative">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 font-black text-lg flex items-center justify-center mb-6">
                03
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Get Hired Intelligently</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Apply in 1-click, simulate mock technical interview questions, chat with recruiters, and track offers in a realtime pipeline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Features Showcase Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 via-brand-950 to-navy-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-ai-purple text-xs font-bold border border-white/10">
                <Sparkles className="w-3.5 h-3.5" /> Next-Gen AI Suite
              </div>

              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Your Autonomous AI-Powered Career Partner
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Say goodbye to cold, black-hole job boards. CareerBridge AI acts as your dedicated agent, matching you with opportunities, optimizing your resume for modern ATS filters, and preparing you for tough interview rounds.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI Heuristic Job Matching</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>ATS Resume Audit (88/100)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Skill Gap Bridge Roadmaps</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Mock Technical Interview Prep</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/ai-insights"
                  className="px-6 py-3.5 rounded-2xl bg-white text-navy-950 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors shadow-lg"
                >
                  Explore AI Features
                </Link>
                <Link
                  to="/jobs"
                  className="px-6 py-3.5 rounded-2xl border border-white/20 hover:bg-white/10 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  Browse Matching Roles
                </Link>
              </div>
            </div>

            {/* AI Interactive Graphic */}
            <div className="lg:col-span-6">
              <div className="bg-navy-950/80 rounded-3xl p-6 border border-white/10 shadow-2xl backdrop-blur-md space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-ai-purple" />
                    <span className="font-bold text-sm">CareerBridge AI Engine</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-800/60">
                    Active Heuristics
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="font-bold text-purple-300">Skill Growth Gap Detected:</span>
                    <p className="text-slate-300 mt-1">
                      Adding <strong>TypeScript</strong> and <strong>Next.js</strong> to your React foundation elevates match rate from 88% to 96% across Google & Microsoft listings.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="font-bold text-cyan-300">Salary Benchmark Forecast:</span>
                    <p className="text-slate-300 mt-1">
                      Senior Frontend Engineer range for San Francisco / Remote is <strong>$160k - $220k</strong> (+12% YoY).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
