import React from 'react';
import { Sparkles } from 'lucide-react';

export const TypingIndicator = () => {
  return (
    <div className="flex items-start gap-2.5 my-2">
      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-600 to-ai-purple flex items-center justify-center text-white shrink-0 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 animate-spin" />
      </div>
      <div className="bg-slate-100 dark:bg-navy-800/80 border border-slate-200/80 dark:border-slate-700/60 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-brand-500 animate-bounce [animation-delay:-0.3s]" />
        <span className="w-2 h-2 rounded-full bg-ai-purple animate-bounce [animation-delay:-0.15s]" />
        <span className="w-2 h-2 rounded-full bg-ai-cyan animate-bounce" />
        <span className="text-xs text-slate-400 font-medium ml-2">CareerBridge AI is thinking...</span>
      </div>
    </div>
  );
};
