import React, { useState, useEffect } from 'react';
import { Printer, Download, Sparkles, RefreshCw, Palette, Layout, Check, FileCheck } from 'lucide-react';
import { ResumeForm } from '../../components/resume/ResumeForm';
import { ResumePreview } from '../../components/resume/ResumePreview';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useToast } from '../../context/ToastContext';
import { useChat } from '../../context/ChatContext';

const INITIAL_RESUME_DATA = {
  personal: {
    fullName: 'Roshni Sharma',
    title: 'Senior Frontend Engineer',
    email: 'roshni.sharma@example.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA (Open to Remote)',
    website: 'https://roshnisharma.dev',
    github: 'https://github.com/roshni-dev'
  },
  summary: 'Results-driven Senior Frontend Engineer with 3.5+ years of expertise in architecting modular React applications, modern design systems, and responsive user interfaces. Proven track record reducing bundle payloads by 38% and elevating Core Web Vitals across high-traffic web products.',
  experience: [
    {
      title: 'Frontend Developer',
      company: 'NovaTech Solutions',
      duration: '2023 - Present',
      location: 'San Francisco, CA',
      highlights: [
        'Architected 12+ reusable customer-facing dashboard features in React and Tailwind CSS.',
        'Reduced client bundle payload by 38% through lazy loading, image optimization, and tree shaking.',
        'Collaborated in an agile scrum squad of 8 engineers, QA, and UX designers.'
      ]
    },
    {
      title: 'Junior Web Developer',
      company: 'PixelCraft Agency',
      duration: '2021 - 2023',
      location: 'Remote',
      highlights: [
        'Built custom interactive web applications for 20+ enterprise clients with 99.8% uptime.',
        'Integrated RESTful APIs for authentication, search indexing, and real-time alerts.'
      ]
    }
  ],
  skills: [
    'React', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'HTML5 & CSS3', 'REST APIs', 'GraphQL', 'Git / GitHub', 'Jest & Playwright', 'System Design'
  ],
  projects: [
    {
      name: 'CloudMetrics Studio',
      description: 'Real-time telemetry and micro-service observability dashboard with 60fps rendering.',
      techStack: 'React, Recharts, Tailwind, WebSockets',
      link: 'https://cloudmetrics.demo'
    },
    {
      name: 'HyperUI Component Library',
      description: 'Accessible, headless component library compliant with WCAG 2.1 AA standards.',
      techStack: 'React, TypeScript, Storybook',
      link: 'https://hyperui.demo'
    }
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      institution: 'University of California, Berkeley',
      year: '2018 - 2022',
      gpa: '3.8 / 4.0'
    }
  ],
  certifications: [
    'Meta Frontend Developer Professional Certificate',
    'AWS Certified Cloud Practitioner'
  ]
};

export const ResumeBuilderPage = () => {
  const { addToast } = useToast();
  const { openChat, sendMessage } = useChat();

  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem('careerbridge_resume_draft');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_RESUME_DATA;
  });

  const [accentColor, setAccentColor] = useState('#2563EB');
  const [template, setTemplate] = useState('modern');

  useEffect(() => {
    localStorage.setItem('careerbridge_resume_draft', JSON.stringify(resumeData));
  }, [resumeData]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    addToast('Opening print dialog. Select "Save as PDF" to download your ATS Resume!', 'info', 4000);
    window.print();
  };

  const colors = [
    { name: 'Royal Blue', hex: '#2563EB' },
    { name: 'Emerald', hex: '#059669' },
    { name: 'Purple', hex: '#7C3AED' },
    { name: 'Indigo', hex: '#4F46E5' },
    { name: 'Slate Dark', hex: '#334155' }
  ];

  return (
    <DashboardLayout
      title="ATS Resume Builder"
      subtitle="Craft, preview, and download ATS-optimized resumes that pass recruiter screening systems."
      action={
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              openChat();
              sendMessage('Review my current resume draft and suggest high-impact keyword improvements for senior frontend roles.');
            }}
            className="px-3.5 py-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800 hover:bg-purple-100 flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Review</span>
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-500/25 flex items-center gap-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      }
    >
      {/* Design Customization Bar */}
      <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-4 no-print">
        {/* Template Choice */}
        <div className="flex items-center gap-2 text-xs">
          <Layout className="w-4 h-4 text-slate-400" />
          <span className="font-bold text-slate-700 dark:text-slate-300">Template:</span>
          <div className="flex gap-1">
            {['modern', 'minimal', 'executive'].map(t => (
              <button
                key={t}
                onClick={() => setTemplate(t)}
                className={`px-3 py-1.5 rounded-xl font-semibold capitalize transition-all ${
                  template === t
                    ? 'bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800'
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Color Accent Picker */}
        <div className="flex items-center gap-2 text-xs">
          <Palette className="w-4 h-4 text-slate-400" />
          <span className="font-bold text-slate-700 dark:text-slate-300">Accent:</span>
          <div className="flex gap-1.5">
            {colors.map(c => (
              <button
                key={c.hex}
                onClick={() => setAccentColor(c.hex)}
                className="w-6 h-6 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              >
                {accentColor === c.hex && <Check className="w-3.5 h-3.5 text-white" />}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print</span>
        </button>
      </div>

      {/* 2-Column Split: Form Left, Preview Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Editor Form */}
        <div className="xl:col-span-5 no-print">
          <ResumeForm
            resumeData={resumeData}
            onChange={setResumeData}
          />
        </div>

        {/* Live Resume Sheet Preview */}
        <div className="xl:col-span-7 sticky top-20">
          <ResumePreview
            resumeData={resumeData}
            template={template}
            accentColor={accentColor}
          />
        </div>
      </div>
    </DashboardLayout>
  );
};
