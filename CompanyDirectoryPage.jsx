import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, MapPin, Users, ArrowRight, Building2 } from 'lucide-react';
import { mockCompanies } from '../../data/mockCompanies';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';

export const CompanyDirectoryPage = () => {
  const [search, setSearch] = useState('');

  const filteredCompanies = mockCompanies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Discover Top Tech Employers
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Explore verified company cultures, benefits, tech stacks, and active open positions
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search companies or industry..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 shadow-xs"
            />
          </div>
        </div>

        {/* Company Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map(comp => (
            <div
              key={comp.id}
              className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Banner */}
                <div className="h-28 w-full overflow-hidden relative">
                  <img
                    src={comp.banner}
                    alt={comp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="p-6 pt-0 relative space-y-4">
                  {/* Logo overlay */}
                  <div className="-mt-9 mb-2 flex items-end justify-between">
                    <img
                      src={comp.logo}
                      alt={comp.name}
                      className="w-16 h-16 rounded-2xl object-cover border-4 border-white dark:border-navy-900 shadow-md bg-white"
                    />
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-white dark:bg-navy-950 px-2 py-1 rounded-xl shadow-xs border border-slate-100 dark:border-slate-800">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{comp.rating}</span>
                      <span className="text-slate-400 font-normal">({comp.reviewsCount.toLocaleString()})</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">{comp.name}</h3>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold">{comp.industry}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {comp.location.split('/')[0]}</span>
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {comp.size}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {comp.openPositions} Active Positions
                  </span>
                  <Link
                    to={`/companies/${comp.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white transition-colors shadow-sm"
                  >
                    <span>View Company</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};
