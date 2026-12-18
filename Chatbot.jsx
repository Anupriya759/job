import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Bot, MessageSquare } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { ChatHeader } from './ChatHeader';
import { ChatMessages } from './ChatMessages';
import { QuickActions } from './QuickActions';
import { ChatInput } from './ChatInput';

export const Chatbot = () => {
  const {
    isOpen,
    toggleChat,
    closeChat,
    isExpanded,
    toggleExpand,
    messages,
    sendMessage,
    isTyping,
    regenerateLastMessage,
    resetChat,
    contextualSuggestions
  } = useChat();

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleChat}
            className="group relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-ai-purple text-white shadow-xl shadow-brand-500/35 hover:shadow-brand-500/50 transition-all cursor-pointer"
            aria-label="Ask CareerBridge AI"
          >
            {/* Pulsing ring */}
            <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-500 to-ai-purple opacity-70 blur-xs group-hover:opacity-100 animate-pulse transition duration-500" />
            
            <div className="relative flex items-center justify-center">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>

            {/* Tooltip */}
            <div className="absolute right-16 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold whitespace-nowrap shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
              Ask CareerBridge AI ✨
            </div>
          </motion.button>
        )}
      </div>

      {/* Main Chatbot Interface Window */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-none">
            {/* Backdrop for mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeChat}
              className="sm:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-xs pointer-events-auto"
            />

            {/* Chat Panel Box */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.92, transition: { duration: 0.2 } }}
              className={`pointer-events-auto flex flex-col bg-white dark:bg-navy-900 rounded-none sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden w-full transition-all duration-300 ${
                isExpanded
                  ? 'sm:w-[750px] sm:h-[800px] max-w-[95vw] max-h-[90vh]'
                  : 'sm:w-[420px] sm:h-[620px] max-w-full h-full max-h-screen'
              }`}
            >
              {/* Header */}
              <ChatHeader
                isExpanded={isExpanded}
                onToggleExpand={toggleExpand}
                onClose={closeChat}
                onReset={resetChat}
              />

              {/* Messages Area */}
              <ChatMessages
                messages={messages}
                isTyping={isTyping}
                onSuggestionClick={sendMessage}
                onRegenerate={regenerateLastMessage}
              />

              {/* Contextual Quick Actions */}
              <QuickActions
                suggestions={contextualSuggestions}
                onSelect={sendMessage}
              />

              {/* Input Area */}
              <ChatInput
                onSend={sendMessage}
                isTyping={isTyping}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
