import React from 'react';
import { Sparkles } from 'lucide-react';

export const QuickActions = ({ suggestions = [], onSelect }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-navy-950/40">
      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
        <Sparkles className="w-3 h-3 text-brand-500" />
        <span>Contextual Quick Inquiries</span>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {suggestions.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(item)}
            className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-full bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-all shadow-xs"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};
