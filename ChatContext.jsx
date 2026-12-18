import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { getStoredMessages, saveStoredMessages, clearStoredMessages, initialGreetingMessage } from '../utils/chatStorage';
import { generateAIResponse } from '../utils/aiAssistant';
import { useAuth } from './AuthContext';
import { useJobs } from './JobContext';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState(() => getStoredMessages());
  const [isTyping, setIsTyping] = useState(false);
  
  const location = useLocation();
  const { userRole, currentUser } = useAuth();
  const { jobs } = useJobs();

  // Save messages to local storage whenever updated
  useEffect(() => {
    saveStoredMessages(messages);
  }, [messages]);

  // Determine active job if user is on /jobs/:id
  const getActiveJob = useCallback(() => {
    if (location.pathname.startsWith('/jobs/')) {
      const parts = location.pathname.split('/');
      const jobId = parts[2];
      return jobs.find(j => j.id === jobId) || null;
    }
    return null;
  }, [location.pathname, jobs]);

  // Contextual initial suggestions based on current pathname & role
  const getContextualSuggestions = useCallback(() => {
    const path = location.pathname;
    const activeJob = getActiveJob();

    if (userRole === 'recruiter') {
      return [
        '👥 Find Best Candidates',
        '📊 Analyze Top Applicants',
        '📝 Improve Job Description',
        '🎤 Generate Interview Questions'
      ];
    }

    if (activeJob) {
      return [
        `Am I a good match for ${activeJob.company}?`,
        'Explain required skills vs my profile',
        'Help me tailor my resume for this role',
        'Generate interview questions for ' + activeJob.company
      ];
    }

    if (path.includes('resume')) {
      return [
        'How can I optimize my resume for ATS?',
        'Suggest high-impact action verbs for React',
        'Identify missing keywords on my draft',
        'Analyze my professional summary'
      ];
    }

    if (path.includes('interview')) {
      return [
        'Quiz me on React reconciliation',
        'Give me top behavioral interview questions',
        'Explain REST vs GraphQL with examples',
        'How to answer "Tell me about yourself"?'
      ];
    }

    if (path.includes('insights')) {
      return [
        'How can I bridge my skill gap to Senior level?',
        'Show salary benchmarks for React in San Francisco',
        'Recommend next 3 certifications',
        'Explain my 88/100 resume score breakdown'
      ];
    }

    return [
      '🔍 Find Jobs For Me',
      '📄 Analyze My Resume',
      '🎯 Career Guidance',
      '🧠 Skill Recommendations',
      '🎤 Interview Preparation',
      '📊 Explain My Job Match'
    ];
  }, [location.pathname, userRole, getActiveJob]);

  // Send a message and trigger realistic AI typing response
  const sendMessage = useCallback((userText) => {
    if (!userText || !userText.trim()) return;

    const userMessage = {
      id: 'msg-user-' + Date.now(),
      sender: 'user',
      text: userText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI thinking and typing latency
    const typingDelay = Math.min(1800, Math.max(700, userText.length * 20));

    setTimeout(() => {
      const activeJob = getActiveJob();
      const aiResult = generateAIResponse({
        message: userText,
        pathname: location.pathname,
        userRole,
        activeJob
      });

      const aiMessage = {
        id: 'msg-ai-' + Date.now(),
        sender: 'ai',
        text: aiResult.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: aiResult.suggestions || getContextualSuggestions()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, typingDelay);
  }, [location.pathname, userRole, getActiveJob, getContextualSuggestions]);

  // Regenerate last response
  const regenerateLastMessage = () => {
    const lastUserMsg = [...messages].reverse().find(m => m.sender === 'user');
    if (lastUserMsg) {
      sendMessage(lastUserMsg.text);
    }
  };

  // Reset / Clear chat
  const resetChat = () => {
    clearStoredMessages();
    setMessages([
      {
        ...initialGreetingMessage,
        id: 'msg-init-' + Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: getContextualSuggestions()
      }
    ]);
  };

  return (
    <ChatContext.Provider value={{
      isOpen,
      setIsOpen,
      openChat: () => setIsOpen(true),
      closeChat: () => setIsOpen(false),
      toggleChat: () => setIsOpen(prev => !prev),
      isExpanded,
      toggleExpand: () => setIsExpanded(prev => !prev),
      messages,
      sendMessage,
      isTyping,
      regenerateLastMessage,
      resetChat,
      contextualSuggestions: getContextualSuggestions()
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatProvider');
  return context;
};
