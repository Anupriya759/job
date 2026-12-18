import React, { useState } from 'react';
import { Search, Send, Paperclip, CheckCheck, MoreVertical, Sparkles, UserCheck, ShieldCheck } from 'lucide-react';
import { mockConversations as initialConversations } from '../../data/mockConversations';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const MessagesPage = () => {
  const { currentUser } = useAuth();
  const { addToast } = useToast();

  const [conversations, setConversations] = useState(initialConversations);
  const [activeConvId, setActiveConvId] = useState('conv-1');
  const [inputText, setInputText] = useState('');
  const [search, setSearch] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const activeConv = conversations.find(c => c.id === activeConvId) || conversations[0];

  const filteredConversations = conversations.filter(c =>
    c.participant.name.toLowerCase().includes(search.toLowerCase()) ||
    c.participant.company.toLowerCase().includes(search.toLowerCase())
  );

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      id: 'm-' + Date.now(),
      sender: currentUser?.name || 'Roshni Sharma',
      senderId: currentUser?.id || 'cand-1',
      isRecruiter: false,
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'read'
    };

    setConversations(prev => prev.map(c => {
      if (c.id === activeConvId) {
        return {
          ...c,
          lastMessageTimestamp: 'Just now',
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    }));

    setInputText('');

    // Simulate recruiter reply after 1.5s
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const replyMsg = {
        id: 'm-reply-' + Date.now(),
        sender: activeConv.participant.name,
        senderId: activeConv.participant.id,
        isRecruiter: true,
        text: `Thanks for the update! That sounds perfect. I've sent the calendar invite with the Google Meet link to your email. Looking forward to our discussion!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read'
      };

      setConversations(prev => prev.map(c => {
        if (c.id === activeConvId) {
          return {
            ...c,
            lastMessageTimestamp: 'Just now',
            messages: [...c.messages, replyMsg]
          };
        }
        return c;
      }));
      addToast(`New message from ${activeConv.participant.name}`, 'info');
    }, 1800);
  };

  return (
    <DashboardLayout
      title="Direct Messages"
      subtitle="Connect in realtime with verified recruiters, talent partners, and hiring managers."
    >
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs h-[720px] flex flex-col md:flex-row">
        {/* Left Side: Conversation Threads */}
        <div className="w-full md:w-80 border-r border-slate-200/80 dark:border-slate-800 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
            {filteredConversations.map(conv => {
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isSelected = conv.id === activeConvId;

              return (
                <button
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  className={`w-full p-4 flex items-start gap-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-brand-50/60 dark:bg-brand-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-navy-800/40'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={conv.participant.avatar}
                      alt={conv.participant.name}
                      className="w-11 h-11 rounded-2xl object-cover border"
                    />
                    {conv.participant.status === 'online' && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-navy-900 rounded-full" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                        {conv.participant.name}
                      </h4>
                      <span className="text-[10px] text-slate-400">{conv.lastMessageTimestamp}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-brand-600 dark:text-brand-400 mb-1">
                      {conv.participant.company} • {conv.jobTitle}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{lastMsg?.text}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Message Thread */}
        <div className="flex-1 flex flex-col bg-slate-50/50 dark:bg-navy-950/30">
          {/* Header */}
          <div className="p-4 bg-white dark:bg-navy-900 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={activeConv.participant.avatar}
                alt={activeConv.participant.name}
                className="w-10 h-10 rounded-xl object-cover border"
              />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  {activeConv.participant.name} <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
                </h3>
                <p className="text-xs text-slate-500">
                  {activeConv.participant.role} @ <strong>{activeConv.participant.company}</strong>
                </p>
              </div>
            </div>

            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              Verified Recruiter
            </span>
          </div>

          {/* Messages Stack */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {activeConv.messages.map(m => {
              const isMe = !m.isRecruiter;
              return (
                <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
                    isMe
                      ? 'bg-brand-600 text-white rounded-tr-xs'
                      : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-xs'
                  }`}>
                    <p>{m.text}</p>
                    <div className="flex items-center justify-end gap-1 mt-1 text-[10px] opacity-70">
                      <span>{m.timestamp}</span>
                      {isMe && <CheckCheck className="w-3 h-3" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:0.4s]" />
                  <span>{activeConv.participant.name} is typing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSendMessage} className="p-4 bg-white dark:bg-navy-900 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
            <button
              type="button"
              className="p-2.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
              title="Attach resume or file"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Reply to ${activeConv.participant.name}...`}
              className="flex-1 py-2.5 px-4 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />

            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white transition-all shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};
