import React from 'react';

export const JobCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm shimmer-wrapper">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-2">
            <div className="w-48 h-5 rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="w-32 h-4 rounded-md bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
        <div className="w-20 h-7 rounded-full bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="flex flex-wrap gap-2 my-4">
        <div className="w-20 h-6 rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="w-24 h-6 rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="w-28 h-6 rounded-md bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
        <div className="w-32 h-5 rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
          <div className="w-24 h-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
};

export const TableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="w-full bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shimmer-wrapper">
      <div className="h-12 bg-slate-100 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800" />
      <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="space-y-1.5">
                <div className="w-36 h-4 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="w-24 h-3 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>
            <div className="w-28 h-4 rounded bg-slate-200 dark:bg-slate-800 hidden sm:block" />
            <div className="w-20 h-6 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="w-16 h-8 rounded-lg bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    </div>
  );
};
