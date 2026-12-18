import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, LayoutGrid, List, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useJobs } from '../../context/JobContext';
import { JobCard } from '../../components/jobs/JobCard';
import { JobFilterSidebar } from '../../components/jobs/JobFilterSidebar';
import { EmptyState } from '../../components/common/EmptyState';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';

export const JobSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { jobs } = useJobs();

  const initialQuery = searchParams.get('q') || '';
  const initialLoc = searchParams.get('loc') || '';

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [locationQuery, setLocationQuery] = useState(initialLoc);
  const [layout, setLayout] = useState('grid');
  const [sortBy, setSortBy] = useState('match'); // 'match', 'recent', 'salary'
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    workMode: 'All',
    experienceLevel: 'All',
    minSalary: 50,
    skills: []
  });

  const resetFilters = () => {
    setFilters({
      workMode: 'All',
      experienceLevel: 'All',
      minSalary: 50,
      skills: []
    });
    setSearchTerm('');
    setLocationQuery('');
    setSearchParams({});
  };

  // Filter and sort jobs
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Keyword search
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesCompany = job.company.toLowerCase().includes(q);
        const matchesSkill = job.skills.some(s => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCompany && !matchesSkill) return false;
      }

      // Location search
      if (locationQuery) {
        const loc = locationQuery.toLowerCase();
        if (!job.location.toLowerCase().includes(loc) && !job.workMode.toLowerCase().includes(loc)) {
          return false;
        }
      }

      // Work mode
      if (filters.workMode !== 'All' && job.workMode.toLowerCase() !== filters.workMode.toLowerCase()) {
        return false;
      }

      // Experience level
      if (filters.experienceLevel !== 'All' && !job.experienceLevel.toLowerCase().includes(filters.experienceLevel.toLowerCase().split(' ')[0])) {
        return false;
      }

      // Salary filter (in thousands)
      if (job.salaryMin && (job.salaryMin / 1000) < filters.minSalary) {
        return false;
      }

      // Skills filter (AND/OR logic)
      if (filters.skills.length > 0) {
        const hasSkill = filters.skills.some(sk => job.skills.includes(sk));
        if (!hasSkill) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'match') return (b.matchScore || 0) - (a.matchScore || 0);
      if (sortBy === 'salary') return (b.salaryMax || 0) - (a.salaryMax || 0);
      if (sortBy === 'recent') return new Date(b.postedDate) - new Date(a.postedDate);
      return 0;
    });
  }, [jobs, searchTerm, locationQuery, filters, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      {/* Search Header Banner */}
      <div className="bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Explore Tech Opportunities
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Showing {filteredJobs.length} verified listings tailored to your skills & ambitions
              </p>
            </div>

            {/* View Layout Controls & Sort */}
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-semibold px-3 py-2 rounded-xl bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                <option value="match">✨ Sort by AI Match %</option>
                <option value="recent">⏱️ Most Recent</option>
                <option value="salary">💰 Highest Salary</option>
              </select>

              <div className="hidden sm:flex items-center bg-slate-100 dark:bg-navy-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setLayout('grid')}
                  className={`p-1.5 rounded-lg transition-colors ${layout === 'grid' ? 'bg-white dark:bg-navy-900 text-brand-600 shadow-xs' : 'text-slate-400 hover:text-slate-700'}`}
                  aria-label="Grid layout"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayout('list')}
                  className={`p-1.5 rounded-lg transition-colors ${layout === 'list' ? 'bg-white dark:bg-navy-900 text-brand-600 shadow-xs' : 'text-slate-400 hover:text-slate-700'}`}
                  aria-label="List layout"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => setShowMobileFilters(prev => !prev)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Search Bar */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search job title, keywords, or tech stack..."
                className="w-full text-xs sm:text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="sm:w-72 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800">
              <input
                type="text"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                placeholder="Location / Remote..."
                className="w-full text-xs sm:text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              {locationQuery && (
                <button onClick={() => setLocationQuery('')} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: Sidebar + Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-4 xl:col-span-3 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <JobFilterSidebar
              filters={filters}
              setFilters={setFilters}
              onReset={resetFilters}
              totalResults={filteredJobs.length}
            />
          </div>

          {/* Job Listings Grid */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            {filteredJobs.length === 0 ? (
              <EmptyState
                title="No matching job listings"
                description="Try lowering your salary threshold, removing specific skills, or clearing the location search."
                actionText="Reset All Filters"
                onActionClick={resetFilters}
              />
            ) : (
              <div className={layout === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'space-y-4'}>
                {filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} layout={layout} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
