import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Bookmark,
  MessageSquare,
  Sparkles,
  FileText,
  User,
  Settings,
  PlusCircle,
  Users,
  GitPullRequest,
  BarChart3,
  ShieldCheck,
  Building,
  Menu,
  X,
  Bot,
  LogOut,
  ChevronRight,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';

export const DashboardLayout = ({ children, title, subtitle, action }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, userRole, logout } = useAuth();
  const { openChat } = useChat();

  // Navigation Items per role
  const seekerNav = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Find Jobs', path: '/jobs', icon: Briefcase },
    { name: 'My Applications', path: '/my-applications', icon: GitPullRequest },
    { name: 'Saved Jobs', path: '/saved-jobs', icon: Bookmark },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
    { name: 'AI Career Insights', path: '/ai-insights', icon: Sparkles, badge: 'AI' },
    { name: 'Resume Builder', path: '/resume-builder', icon: FileText },
    { name: 'Interview Prep', path: '/interview-prep', icon: HelpCircle },
    { name: 'Profile & Portfolio', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const recruiterNav = [
    { name: 'Overview', path: '/recruiter/dashboard', icon: LayoutDashboard },
    { name: 'Post a Job', path: '/recruiter/post-job', icon: PlusCircle, highlight: true },
    { name: 'My Job Listings', path: '/recruiter/my-jobs', icon: Briefcase },
    { name: 'Candidate Directory', path: '/recruiter/candidates', icon: Users },
    { name: 'Hiring Pipeline', path: '/recruiter/pipeline', icon: GitPullRequest, badge: 'Kanban' },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
    { name: 'Company Profile', path: '/companies/comp-google', icon: Building },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const adminNav = [
    { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'User Management', path: '/admin/users', icon: Users },
    { name: 'Job Moderation', path: '/admin/moderation', icon: ShieldCheck },
    { name: 'Platform Analytics', path: '/admin/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const navItems = userRole === 'recruiter' ? recruiterNav : userRole === 'admin' ? adminNav : seekerNav;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Sidebar Toggle Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-bold text-sm">Dashboard Menu</span>
        </div>
        <span className="text-xs font-bold px-2 py-1 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 capitalize">
          {userRole} Mode
        </span>
      </div>

      {/* Sidebar Backdrop on Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 z-50 md:z-30 h-screen w-72 bg-white dark:bg-navy-900 border-r border-slate-200/90 dark:border-slate-800 flex flex-col justify-between transition-transform duration-200 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-5 flex flex-col h-full overflow-y-auto">
          {/* Top Logo & User Mini-Profile */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-ai-purple flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="font-black text-base text-slate-900 dark:text-white">CareerBridge</span>
                <span className="text-[10px] block font-bold text-brand-600 uppercase tracking-widest -mt-1">AI Ecosystem</span>
              </div>
            </Link>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Profile Pill */}
          <div className="p-3 mb-5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
            <img
              src={currentUser?.avatar}
              alt={currentUser?.name}
              className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
            />
            <div className="min-w-0 flex-1">
              <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">{currentUser?.name}</h4>
              <p className="text-[11px] text-slate-500 truncate capitalize">{userRole} Portal</p>
            </div>
          </div>

          {/* Nav List */}
          <nav className="space-y-1 flex-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800/80 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                    <span>{item.name}</span>
                  </div>

                  {item.badge && (
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-white/20 text-white' : 'bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* AI Copilot Callout Card */}
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-900/90 via-navy-900 to-purple-950 text-white border border-indigo-700/40 shadow-lg relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-lg bg-white/10">
                <Bot className="w-4 h-4 text-ai-purple" />
              </div>
              <span className="font-bold text-xs">AI Career Assistant</span>
            </div>
            <p className="text-[11px] text-indigo-200 leading-relaxed mb-3">
              Need personalized career guidance, ATS tips, or interview prep?
            </p>
            <button
              onClick={openChat}
              className="w-full py-2 px-3 rounded-xl bg-white text-navy-900 font-bold text-xs hover:bg-indigo-50 transition-colors shadow-sm flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>Ask AI Copilot</span>
            </button>
          </div>

          {/* Logout */}
          <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header Bar */}
          {(title || subtitle || action) && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                {title && <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">{title}</h1>}
                {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
              </div>
              {action && <div>{action}</div>}
            </div>
          )}

          {/* Children View */}
          {children}
        </div>
      </main>
    </div>
  );
};
