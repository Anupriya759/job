import React, { useState, useRef, useEffect } from 'react';
import { Send, CornerDownLeft, Sparkles } from 'lucide-react';

export const ChatInput = ({ onSend, isTyping }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const maxLength = 500;

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!text.trim() || isTyping) return;
    onSend(text.trim());
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChange = (e) => {
    const val = e.target.value;
    if (val.length <= maxLength) {
      setText(val);
      // Auto-grow height up to 120px
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900">
      <div className="relative flex items-end bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 transition-all">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about your career, jobs, or resume..."
          rows={1}
          className="w-full resize-none bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none max-h-28"
        />

        <div className="flex items-center gap-1.5 pb-1 pr-1">
          <button
            type="submit"
            disabled={!text.trim() || isTyping}
            className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
              text.trim() && !isTyping
                ? 'bg-gradient-to-r from-brand-600 to-ai-purple text-white shadow-md hover:opacity-90'
                : 'bg-slate-200 dark:bg-navy-800 text-slate-400 cursor-not-allowed'
            }`}
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-brand-500" /> Powered by CareerBridge Heuristic AI
        </span>
        <span>
          {text.length}/{maxLength}
        </span>
      </div>
    </form>
  );
};
