import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockJobs as initialJobs } from '../data/mockJobs';
import { mockCandidates as initialCandidates } from '../data/mockCandidates';
import { useToast } from './ToastContext';

const JobContext = createContext();

const INITIAL_APPLICATIONS = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Engineer',
    company: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=128&h=128&fit=crop&crop=faces&auto=format&q=80',
    location: 'Mountain View, CA (Hybrid)',
    salary: '$175,000 - $240,000 / yr',
    appliedDate: '2026-08-29',
    status: 'Interview',
    statusStep: 4, // 1: Applied, 2: Under Review, 3: Shortlisted, 4: Interview, 5: Offer, 6: Hired
    matchScore: 98,
    recruiterNotes: 'Technical screen scheduled for Tuesday 2:00 PM PST with Staff Eng lead.',
    timeline: [
      { step: 'Applied', date: 'Aug 29, 2026', done: true },
      { step: 'Under Review', date: 'Aug 30, 2026', done: true },
      { step: 'Shortlisted', date: 'Aug 31, 2026', done: true },
      { step: 'Interview', date: 'Sep 02, 2026', current: true },
      { step: 'Offer', date: 'Pending', done: false }
    ]
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    jobTitle: 'Full Stack React & Node Developer',
    company: 'Spotify',
    companyLogo: 'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?w=128&h=128&fit=crop&auto=format&q=80',
    location: 'New York, NY (Remote)',
    salary: '$140,000 - $185,000 / yr',
    appliedDate: '2026-08-30',
    status: 'Shortlisted',
    statusStep: 3,
    matchScore: 94,
    recruiterNotes: 'Portfolio reviewed favorably by the Creator Platform team.',
    timeline: [
      { step: 'Applied', date: 'Aug 30, 2026', done: true },
      { step: 'Under Review', date: 'Aug 31, 2026', done: true },
      { step: 'Shortlisted', date: 'Sep 01, 2026', current: true },
      { step: 'Interview', date: 'Pending', done: false },
      { step: 'Offer', date: 'Pending', done: false }
    ]
  },
  {
    id: 'app-3',
    jobId: 'job-6',
    jobTitle: 'Design Systems Engineer',
    company: 'Adobe',
    companyLogo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=128&h=128&fit=crop&auto=format&q=80',
    location: 'San Jose, CA (Hybrid)',
    salary: '$155,000 - $205,000 / yr',
    appliedDate: '2026-08-27',
    status: 'Under Review',
    statusStep: 2,
    matchScore: 96,
    recruiterNotes: 'Resume parsed and forwarded to hiring manager for Spectrum team.',
    timeline: [
      { step: 'Applied', date: 'Aug 27, 2026', done: true },
      { step: 'Under Review', date: 'Aug 28, 2026', current: true },
      { step: 'Shortlisted', date: 'Pending', done: false },
      { step: 'Interview', date: 'Pending', done: false },
      { step: 'Offer', date: 'Pending', done: false }
    ]
  }
];

export const JobProvider = ({ children }) => {
  const { addToast } = useToast();

  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('careerbridge_jobs_list');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return initialJobs;
  });

  const [savedJobIds, setSavedJobIds] = useState(() => {
    try {
      const saved = localStorage.getItem('careerbridge_saved_jobs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ['job-1', 'job-4', 'job-9'];
  });

  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem('careerbridge_applications');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_APPLICATIONS;
  });

  const [candidates, setCandidates] = useState(() => {
    try {
      const saved = localStorage.getItem('careerbridge_candidates');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return initialCandidates;
  });

  useEffect(() => {
    localStorage.setItem('careerbridge_jobs_list', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('careerbridge_saved_jobs', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  useEffect(() => {
    localStorage.setItem('careerbridge_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('careerbridge_candidates', JSON.stringify(candidates));
  }, [candidates]);

  // Toggle Bookmark
  const toggleSaveJob = (jobId) => {
    setSavedJobIds(prev => {
      const exists = prev.includes(jobId);
      if (exists) {
        addToast('Removed job from your saved bookmarks', 'info');
        return prev.filter(id => id !== jobId);
      } else {
        addToast('Saved job to your bookmarks collection!', 'success');
        return [...prev, jobId];
      }
    });
  };

  const isJobSaved = (jobId) => savedJobIds.includes(jobId);

  // Apply to Job
  const applyToJob = (job, applicationDetails = {}) => {
    const existing = applications.find(a => a.jobId === job.id);
    if (existing) {
      addToast('You have already applied to this position!', 'warning');
      return false;
    }

    const newApp = {
      id: 'app-' + Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      companyLogo: job.logo,
      location: `${job.location} (${job.workMode})`,
      salary: job.salaryDisplay,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Applied',
      statusStep: 1,
      matchScore: job.matchScore || 90,
      pitch: applicationDetails.pitch || '',
      resumeName: applicationDetails.resumeName || 'Roshni_Sharma_Frontend_Resume_2026.pdf',
      timeline: [
        { step: 'Applied', date: 'Just now', current: true },
        { step: 'Under Review', date: 'Pending', done: false },
        { step: 'Shortlisted', date: 'Pending', done: false },
        { step: 'Interview', date: 'Pending', done: false },
        { step: 'Offer', date: 'Pending', done: false }
      ]
    };

    setApplications(prev => [newApp, ...prev]);

    // Also add to candidate pipeline for recruiter view
    const newCand = {
      id: 'cand-' + Date.now(),
      name: 'Roshni Sharma',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'Frontend Developer',
      targetRole: job.title,
      email: 'roshni.sharma@example.com',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco, CA',
      experienceYears: '3.5 years',
      matchScore: job.matchScore || 92,
      status: 'Applied',
      appliedJobId: job.id,
      appliedJobTitle: job.title,
      appliedCompany: job.company,
      appliedDate: new Date().toISOString().split('T')[0],
      bio: 'Passionate frontend developer specializing in React, component libraries, and responsive UI performance.',
      skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'SQL', 'Git'],
      strengths: ['Strong React component development', 'High performance UI polish'],
      skillGaps: []
    };

    setCandidates(prev => [newCand, ...prev]);
    addToast(`Successfully applied to ${job.title} at ${job.company}! 🎉`, 'success');
    return true;
  };

  const withdrawApplication = (appId) => {
    setApplications(prev => prev.filter(a => a.id !== appId));
    addToast('Application withdrawn successfully.', 'info');
  };

  // Recruiter: Post Job
  const postNewJob = (newJobData) => {
    const newJob = {
      id: 'job-' + Date.now(),
      title: newJobData.title,
      company: newJobData.company || 'Google',
      companyId: newJobData.companyId || 'comp-google',
      logo: newJobData.logo || 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=128&h=128&fit=crop&crop=faces&auto=format&q=80',
      location: newJobData.location || 'Remote',
      workMode: newJobData.workMode || 'Remote',
      jobType: newJobData.jobType || 'Full-time',
      experienceLevel: newJobData.experienceLevel || 'Mid Level',
      experienceYears: newJobData.experienceYears || '3+ years',
      salaryMin: Number(newJobData.salaryMin) || 130000,
      salaryMax: Number(newJobData.salaryMax) || 180000,
      salaryDisplay: `$${Number(newJobData.salaryMin).toLocaleString()} - $${Number(newJobData.salaryMax).toLocaleString()} / yr`,
      currency: 'USD',
      postedDate: new Date().toISOString().split('T')[0],
      postedRelative: 'Just now',
      applicantsCount: 0,
      matchScore: 92,
      matchReason: 'Recently posted high-demand role matching frontend and cloud capabilities.',
      skills: newJobData.skills || ['React', 'JavaScript', 'TypeScript'],
      missingSkills: [],
      department: newJobData.department || 'Engineering',
      description: newJobData.description || 'Join our fast-growing engineering team to build world-class products.',
      responsibilities: newJobData.responsibilities || ['Develop scalable features', 'Collaborate with cross-functional teams'],
      preferredQualifications: newJobData.preferredQualifications || ['Strong web development foundation', 'Experience with modern stacks'],
      benefits: newJobData.benefits || ['Comprehensive Healthcare', '401(k) Matching', 'Flexible Remote Work']
    };

    setJobs(prev => [newJob, ...prev]);
    addToast(`Job listing for "${newJob.title}" published successfully! 🚀`, 'success');
    return newJob;
  };

  // Recruiter: Update Candidate Status (Kanban DND)
  const updateCandidateStatus = (candidateId, newStatus) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === candidateId) {
        return { ...c, status: newStatus };
      }
      return c;
    }));
    addToast(`Candidate moved to ${newStatus}`, 'info', 2000);
  };

  return (
    <JobContext.Provider value={{
      jobs,
      savedJobIds,
      savedJobs: jobs.filter(j => savedJobIds.includes(j.id)),
      applications,
      candidates,
      toggleSaveJob,
      isJobSaved,
      applyToJob,
      withdrawApplication,
      postNewJob,
      updateCandidateStatus
    }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) throw new Error('useJobs must be used within JobProvider');
  return context;
};
