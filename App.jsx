import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { JobProvider } from './context/JobContext';
import { ChatProvider } from './context/ChatContext';

// Common Global Widgets
import { ToastContainer } from './components/common/ToastContainer';
import { Chatbot } from './components/chatbot/Chatbot';

// Pages
import { LandingPage } from './pages/Landing/LandingPage';
import { JobSearchPage } from './pages/Jobs/JobSearchPage';
import { JobDetailsPage } from './pages/Jobs/JobDetailsPage';
import { CompanyDirectoryPage } from './pages/Companies/CompanyDirectoryPage';
import { CompanyDetailPage } from './pages/Companies/CompanyDetailPage';

// Auth Pages
import { LoginPage } from './pages/Auth/LoginPage';
import { SignUpPage } from './pages/Auth/SignUpPage';
import { ForgotPasswordPage } from './pages/Auth/ForgotPasswordPage';

// Candidate Pages
import { SeekerDashboard } from './pages/Candidate/SeekerDashboard';
import { MyApplications } from './pages/Candidate/MyApplications';
import { SavedJobs } from './pages/Candidate/SavedJobs';
import { MessagesPage } from './pages/Candidate/MessagesPage';
import { AiCareerInsights } from './pages/Candidate/AiCareerInsights';
import { ResumeBuilderPage } from './pages/Candidate/ResumeBuilderPage';
import { InterviewPrepPage } from './pages/Candidate/InterviewPrepPage';
import { ProfilePage } from './pages/Candidate/ProfilePage';
import { SettingsPage } from './pages/Candidate/SettingsPage';

// Recruiter Pages
import { RecruiterDashboard } from './pages/Recruiter/RecruiterDashboard';
import { PostJobPage } from './pages/Recruiter/PostJobPage';
import { MyJobsPage } from './pages/Recruiter/MyJobsPage';
import { CandidatesPage } from './pages/Recruiter/CandidatesPage';
import { CandidateProfilePage } from './pages/Recruiter/CandidateProfilePage';
import { PipelinePage } from './pages/Recruiter/PipelinePage';

// Admin Pages
import { AdminDashboard } from './pages/Admin/AdminDashboard';
import { UserManagement } from './pages/Admin/UserManagement';
import { ModerationPage } from './pages/Admin/ModerationPage';

// Fallback
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <JobProvider>
              <ChatProvider>
                <div className="min-h-screen bg-slate-50 dark:bg-navy-950 font-sans">
                  <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/jobs" element={<JobSearchPage />} />
                    <Route path="/jobs/:id" element={<JobDetailsPage />} />
                    <Route path="/companies" element={<CompanyDirectoryPage />} />
                    <Route path="/companies/:id" element={<CompanyDetailPage />} />

                    {/* Auth */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignUpPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />

                    {/* Candidate / Job Seeker */}
                    <Route path="/dashboard" element={<SeekerDashboard />} />
                    <Route path="/my-applications" element={<MyApplications />} />
                    <Route path="/saved-jobs" element={<SavedJobs />} />
                    <Route path="/messages" element={<MessagesPage />} />
                    <Route path="/ai-insights" element={<AiCareerInsights />} />
                    <Route path="/resume-builder" element={<ResumeBuilderPage />} />
                    <Route path="/interview-prep" element={<InterviewPrepPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/settings" element={<SettingsPage />} />

                    {/* Recruiter */}
                    <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
                    <Route path="/recruiter/post-job" element={<PostJobPage />} />
                    <Route path="/recruiter/my-jobs" element={<MyJobsPage />} />
                    <Route path="/recruiter/candidates" element={<CandidatesPage />} />
                    <Route path="/recruiter/candidates/:id" element={<CandidateProfilePage />} />
                    <Route path="/recruiter/pipeline" element={<PipelinePage />} />

                    {/* Admin */}
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/users" element={<UserManagement />} />
                    <Route path="/admin/moderation" element={<ModerationPage />} />
                    <Route path="/admin/analytics" element={<AdminDashboard />} />

                    {/* 404 */}
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>

                  {/* Globally available Floating AI Career Assistant & Toasts */}
                  <Chatbot />
                  <ToastContainer />
                </div>
              </ChatProvider>
            </JobProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
