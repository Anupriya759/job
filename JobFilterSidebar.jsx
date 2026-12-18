import React from 'react';
import { Filter, RotateCcw, MapPin, Briefcase, DollarSign, Award, Check } from 'lucide-react';

export const JobFilterSidebar = ({
  filters,
  setFilters,
  onReset,
  totalResults
}) => {
  const workModes = ['All', 'Remote', 'Hybrid', 'On-site'];
  const experienceLevels = ['All', 'Entry Level', 'Mid Level', 'Senior Level', 'Lead'];
  const popularSkills = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'SQL', 'AWS', 'Tailwind CSS'];

  const toggleSkill = (skill) => {
    setFilters(prev => {
      const exists = prev.skills.includes(skill);
      return {
        ...prev,
        skills: exists ? prev.skills.filter(s => s !== skill) : [...prev.skills, skill]
      };
    });
  };

  return (
    <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-500" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Filters</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 font-semibold">
            {totalResults}
          </span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 font-semibold"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Work Mode */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
          Work Mode
        </label>
        <div className="grid grid-cols-2 gap-2">
          {workModes.map(mode => (
            <button
              key={mode}
              onClick={() => setFilters(prev => ({ ...prev, workMode: mode }))}
              className={`text-xs font-semibold py-2 px-3 rounded-xl border text-center transition-all ${
                filters.workMode === mode
                  ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-700 dark:text-brand-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
          Experience Level
        </label>
        <div className="space-y-1.5">
          {experienceLevels.map(lvl => (
            <label
              key={lvl}
              className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer hover:text-brand-600"
            >
              <input
                type="radio"
                name="experience"
                checked={filters.experienceLevel === lvl}
                onChange={() => setFilters(prev => ({ ...prev, experienceLevel: lvl }))}
                className="w-4 h-4 text-brand-600 focus:ring-brand-500 border-slate-300 rounded"
              />
              <span>{lvl === 'All' ? 'All Experience Levels' : lvl}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Minimum Salary Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Min Salary ($ / yr)
          </label>
          <span className="text-xs font-bold text-brand-600 dark:text-brand-400">
            ${filters.minSalary.toLocaleString()}k+
          </span>
        </div>
        <input
          type="range"
          min="50"
          max="250"
          step="10"
          value={filters.minSalary}
          onChange={(e) => setFilters(prev => ({ ...prev, minSalary: Number(e.target.value) }))}
          className="w-full accent-brand-600 h-1.5 bg-slate-200 dark:bg-navy-800 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>$50k</span>
          <span>$150k</span>
          <span>$250k+</span>
        </div>
      </div>

      {/* Skills Required */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
          Target Tech Skills
        </label>
        <div className="flex flex-wrap gap-1.5">
          {popularSkills.map(skill => {
            const isSelected = filters.skills.includes(skill);
            return (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`text-xs font-medium px-2.5 py-1.5 rounded-xl border transition-all flex items-center gap-1 ${
                  isSelected
                    ? 'bg-brand-600 text-white border-brand-600 shadow-xs'
                    : 'bg-slate-50 dark:bg-navy-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-brand-500'
                }`}
              >
                {isSelected && <Check className="w-3 h-3" />}
                <span>{skill}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
