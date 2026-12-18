import React, { useState } from 'react';
import { Sparkles, User, Copy, Check, RotateCw, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';

export const ChatMessage = ({ message, isLatestAi, onSuggestionClick, onRegenerate }) => {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();
  const isAi = message.sender === 'ai';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    addToast('Copied to clipboard!', 'info', 1500);
    setTimeout(() => setCopied(false), 2000);
  };

  // Simple clean markdown-like parser for formatting AI responses
  const renderFormattedContent = (content) => {
    if (!content) return null;

    const lines = content.split('\n');
    return lines.map((line, idx) => {
      // Header 3
      if (line.startsWith('### ')) {
        return (
          <h4 key={idx} className="font-bold text-sm text-slate-900 dark:text-white mt-2 mb-1">
            {line.replace('### ', '')}
          </h4>
        );
      }
      // Header 4
      if (line.startsWith('#### ')) {
        return (
          <h5 key={idx} className="font-semibold text-xs text-brand-600 dark:text-brand-400 mt-2 mb-1">
            {line.replace('#### ', '')}
          </h5>
        );
      }
      // Bullet list
      if (line.startsWith('• ') || line.startsWith('- ') || line.startsWith('* ')) {
        const text = line.replace(/^[•\-\*]\s*/, '');
        return (
          <li key={idx} className="ml-4 list-disc text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-1">
            {renderInlineMarkdown(text)}
          </li>
        );
      }
      // Numbered list
      if (/^\d+\.\s/.test(line)) {
        return (
          <div key={idx} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed my-1 pl-1">
            {renderInlineMarkdown(line)}
          </div>
        );
      }
      // Horizontal rule
      if (line.trim() === '---') {
        return <hr key={idx} className="my-2.5 border-slate-200 dark:border-slate-800" />;
      }
      // Empty line
      if (!line.trim()) {
        return <div key={idx} className="h-1.5" />;
      }

      return (
        <p key={idx} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-1">
          {renderInlineMarkdown(line)}
        </p>
      );
    });
  };

  // Handle bold, inline code, links
  const renderInlineMarkdown = (text) => {
    // Check for internal links [Text](/path)
    const linkRegex = /\[(.*?)\]\((.*?)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(renderBoldAndCode(text.substring(lastIndex, match.index)));
      }
      const label = match[1];
      const href = match[2];
      parts.push(
        <Link
          key={match.index}
          to={href}
          className="inline-flex items-center gap-0.5 text-brand-600 dark:text-brand-400 hover:underline font-bold"
        >
          {label} <ExternalLink className="w-3 h-3 inline" />
        </Link>
      );
      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(renderBoldAndCode(text.substring(lastIndex)));
    }

    return parts;
  };

  const renderBoldAndCode = (str) => {
    // Basic bold **text** and `code`
    const boldParts = str.split(/(\*\*.*?\*\*|`.*?`)/g);
    return boldParts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-900 dark:text-white">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-200 dark:bg-navy-800 text-brand-600 dark:text-brand-300 font-mono text-[11px]">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  return (
    <div className={`flex flex-col ${isAi ? 'items-start' : 'items-end'} my-2.5 group`}>
      <div className={`flex items-start gap-2.5 max-w-[88%] ${isAi ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Avatar */}
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${
          isAi
            ? 'bg-gradient-to-br from-brand-600 to-ai-purple text-white'
            : 'bg-slate-700 dark:bg-slate-300 text-white dark:text-navy-900'
        }`}>
          {isAi ? <Sparkles className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
        </div>

        {/* Bubble */}
        <div className={`p-4 rounded-2xl shadow-sm text-sm ${
          isAi
            ? 'bg-white dark:bg-navy-900/90 border border-slate-200/80 dark:border-slate-800 rounded-tl-sm text-slate-800 dark:text-slate-100'
            : 'bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-tr-sm'
        }`}>
          {isAi ? renderFormattedContent(message.text) : (
            <p className="whitespace-pre-wrap leading-relaxed text-xs">{message.text}</p>
          )}

          {/* Message Footer & Actions */}
          <div className="flex items-center justify-between gap-3 mt-2 pt-1 border-t border-slate-100 dark:border-slate-800/60 text-[10px] opacity-70">
            <span>{message.timestamp}</span>

            {isAi && (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCopy}
                  className="hover:opacity-100 transition-opacity p-0.5"
                  title="Copy message"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                </button>
                {isLatestAi && onRegenerate && (
                  <button
                    onClick={onRegenerate}
                    className="hover:opacity-100 transition-opacity p-0.5"
                    title="Regenerate response"
                  >
                    <RotateCw className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Suggested Next Questions Chips */}
      {isAi && message.suggestions && message.suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2.5 ml-9 max-w-[90%]">
          {message.suggestions.map((sug, i) => (
            <button
              key={i}
              onClick={() => onSuggestionClick(sug)}
              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800/90 text-slate-700 dark:text-slate-300 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-950 dark:hover:text-brand-300 border border-slate-200 dark:border-slate-700/60 transition-colors shadow-xs"
            >
              {sug}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
