import React, { useState } from 'react';
import { Sparkles, Maximize2, Minimize2, Trash2, X, AlertTriangle } from 'lucide-react';

export const ChatHeader = ({
  isExpanded,
  onToggleExpand,
  onClose,
  onReset
}) => {
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <div className="relative px-4 py-3.5 bg-gradient-to-r from-navy-900 via-brand-900 to-navy-900 text-white flex items-center justify-between border-b border-white/10 shadow-md">
      {/* AI Identity */}
      <div className="flex items-center gap-3">
        <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-ai-purple flex items-center justify-center text-white shadow-md">
          <Sparkles className="w-5 h-5 animate-pulse" />
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-navy-900 rounded-full" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="font-bold text-sm leading-tight text-white">CareerBridge AI</h3>
            <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase tracking-wider rounded bg-ai-purple/30 text-purple-200 border border-purple-400/30">
              Copilot
            </span>
          </div>
          <p className="text-[11px] text-slate-300">Online • Intelligent Career Assistant</p>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-1">
        {/* Reset Chat */}
        <button
          onClick={() => setShowClearConfirm(true)}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          title="Clear Conversation"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        {/* Maximize / Restore */}
        <button
          onClick={onToggleExpand}
          className="hidden sm:inline-flex p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          title={isExpanded ? 'Minimize size' : 'Expand window'}
        >
          {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Close */}
        <button
          onClick={onClose}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          title="Close chat"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Confirmation Modal for Clearing Chat */}
      {showClearConfirm && (
        <div className="absolute inset-0 bg-navy-950/95 z-20 flex items-center justify-between px-4">
          <div className="flex items-center gap-2 text-xs text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Clear conversation history?</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onReset();
                setShowClearConfirm(false);
              }}
              className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors"
            >
              Clear
            </button>
            <button
              onClick={() => setShowClearConfirm(false)}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
