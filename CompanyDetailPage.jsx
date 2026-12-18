import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, MapPin, Users, Globe, Building2, Sparkles, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { mockCompanies } from '../../data/mockCompanies';
import { useJobs } from '../../context/JobContext';
import { JobCard } from '../../components/jobs/JobCard';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';

export const CompanyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs } = useJobs();

  const company = mockCompanies.find(c => c.id === id) || mockCompanies[0];
  const companyJobs = jobs.filter(j => j.company.toLowerCase() === company.name.toLowerCase());

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to directory</span>
          </button>
        </div>

        {/* Company Banner & Profile Card */}
        <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs">
          <div className="h-48 sm:h-64 w-full relative">
            <img src={company.banner} alt={company.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </div>

          <div className="p-6 sm:p-8 pt-0 relative space-y-6">
            <div className="-mt-12 sm:-mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-white dark:border-navy-900 shadow-xl bg-white"
                />
                <div className="mb-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                    {company.name} <ShieldCheck className="w-5 h-5 text-brand-500 inline" />
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold text-brand-600 dark:text-brand-400">{company.industry}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>Website</span>
                </a>
              </div>
            </div>

            {/* Key stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Headquarters</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{company.location}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Company Size</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{company.size}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Founded</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{company.founded}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Employee Rating</span>
                <span className="font-bold text-amber-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {company.rating} / 5.0
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">About {company.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
                {company.description}
              </p>
            </div>

            {/* Benefits */}
            {company.benefits && (
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Featured Perks & Benefits</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {company.benefits.map((b, i) => (
                    <div key={i} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Open Positions at this Company */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Open Positions at {company.name} ({companyJobs.length})
            </h2>
          </div>

          {companyJobs.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white dark:bg-navy-900 border text-center text-sm text-slate-400">
              No active job openings currently posted for this company.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companyJobs.map(job => (
                <JobCard key={job.id} job={job} layout="grid" />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};
