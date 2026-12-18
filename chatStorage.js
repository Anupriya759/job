const CHAT_STORAGE_KEY = 'careerbridge_chat_history_v1';

export const initialGreetingMessage = {
  id: 'msg-init-1',
  sender: 'ai',
  text: `Hi Roshni! 👋\n\nI'm **CareerBridge AI**, your personal career assistant.\n\nI can help you discover jobs, improve your resume, prepare for interviews, understand career paths, and identify skills you should learn next.\n\nWhat would you like help with today?`,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  suggestions: [
    '🔍 Find Jobs For Me',
    '📄 Analyze My Resume',
    '🎯 Career Guidance',
    '🧠 Skill Recommendations',
    '🎤 Interview Preparation',
    '📊 Explain My Job Match'
  ]
};

export const getStoredMessages = () => {
  try {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error reading chat history', e);
  }
  return [initialGreetingMessage];
};

export const saveStoredMessages = (messages) => {
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
  } catch (e) {
    console.error('Error saving chat history', e);
  }
};

export const clearStoredMessages = () => {
  try {
    localStorage.removeItem(CHAT_STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing chat history', e);
  }
};
