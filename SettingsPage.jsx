import React, { useState } from 'react';
import { Moon, Sun, Bell, Shield, Key, Sparkles, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';

export const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [aiJobMatches, setAiJobMatches] = useState(true);
  const [recruiterDMs, setRecruiterDMs] = useState(true);

  const handleSavePreferences = () => {
    addToast('Preferences saved successfully!', 'success');
  };

  return (
    <DashboardLayout
      title="Account Settings"
      subtitle="Customize your platform preferences, dark mode, privacy controls, and AI notification alerts."
    >
      <div className="max-w-4xl space-y-6">
        {/* Appearance Section */}
        <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-500" /> Appearance & Theme
          </h3>
          <p className="text-xs text-slate-500">
            Choose how CareerBridge AI looks on your screen.
          </p>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800">
            <div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {theme === 'dark' ? 'Dark Theme (Deep Navy)' : 'Light Theme (Clean White)'}
              </div>
              <div className="text-[11px] text-slate-400">Current mode active</div>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 text-xs font-bold shadow-xs hover:border-brand-500 transition-colors"
            >
              Toggle Mode
            </button>
          </div>
        </div>

        {/* Notifications & AI Alerts */}
        <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-brand-500" /> Notifications & AI Matching
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Instant AI Job Match Alerts</div>
                <div className="text-[11px] text-slate-500">Receive alerts when new openings exceed 90% compatibility</div>
              </div>
              <input
                type="checkbox"
                checked={aiJobMatches}
                onChange={(e) => setAiJobMatches(e.target.checked)}
                className="w-4 h-4 accent-brand-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Recruiter Messages & Invites</div>
                <div className="text-[11px] text-slate-500">Notifications when verified recruiters request interview screens</div>
              </div>
              <input
                type="checkbox"
                checked={recruiterDMs}
                onChange={(e) => setRecruiterDMs(e.target.checked)}
                className="w-4 h-4 accent-brand-600 rounded"
              />
            </label>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleSavePreferences}
              className="px-4 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 transition-colors shadow-xs"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
