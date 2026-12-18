import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Check, ArrowRight, ArrowLeft, Briefcase, DollarSign, Building, CheckCircle2, Rocket } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useJobs } from '../../context/JobContext';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';

export const PostJobPage = () => {
  const navigate = useNavigate();
  const { postNewJob } = useJobs();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: 'Staff Full Stack React & Node Architect',
    company: 'Google',
    companyId: 'comp-google',
    location: 'Mountain View, CA / Remote',
    workMode: 'Hybrid',
    jobType: 'Full-time',
    department: 'Cloud & Developer Platforms',
    experienceLevel: 'Senior Level',
    experienceYears: '5+ years',
    skills: ['React', 'Node.js', 'TypeScript', 'System Design', 'GCP'],
    description: 'We are seeking an experienced Staff Full Stack Engineer to lead the architecture of high-scale cloud developer tooling and realtime monitoring portals.',
    salaryMin: 185000,
    salaryMax: 260000,
    benefits: ['Comprehensive Health & Dental', '20% Time Innovation', '401(k) Match', 'Relocation Package']
  });

  const [skillInput, setSkillInput] = useState('');
  const [isPublished, setIsPublished] = useState(false);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 4));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  const handleAddSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const handlePublish = () => {
    postNewJob(formData);
    setIsPublished(true);

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      navigate('/recruiter/my-jobs');
    }, 2200);
  };

  const steps = [
    { num: 1, title: 'Basic Info' },
    { num: 2, title: 'Requirements' },
    { num: 3, title: 'Compensation' },
    { num: 4, title: 'Preview & Publish' }
  ];

  return (
    <DashboardLayout
      title="Post a New Job Opportunity"
      subtitle="Reach top 5% verified engineering talent using AI match scoring."
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Step Indicator */}
        <div className="grid grid-cols-4 gap-2 text-center">
          {steps.map(s => {
            const isDone = s.num < step;
            const isCurrent = s.num === step;

            return (
              <div key={s.num} className="space-y-2">
                <div className={`h-2 rounded-full transition-all ${
                  isCurrent ? 'bg-brand-600' : isDone ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-navy-800'
                }`} />
                <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>Step {s.num}:</span>
                  <span className="hidden sm:inline">{s.title}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Wizard Card */}
        <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          {isPublished ? (
            <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-500 flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                <Rocket className="w-10 h-10 animate-bounce" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">Job Successfully Published! 🚀</h3>
              <p className="text-sm text-slate-500 max-w-md">
                "{formData.title}" is now live. Candidates with matching profiles are being notified via AI heuristics.
              </p>
            </div>
          ) : (
            <>
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Step 1: Role Overview</h3>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Job Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Work Mode
                      </label>
                      <select
                        value={formData.workMode}
                        onChange={(e) => setFormData({ ...formData, workMode: e.target.value })}
                        className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-brand-500"
                      >
                        <option value="Remote">Remote</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="On-site">On-site</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Location / Timezone
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-brand-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Job Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Requirements */}
              {step === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Step 2: Candidate Requirements & Skills</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Experience Level
                      </label>
                      <select
                        value={formData.experienceLevel}
                        onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                        className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800"
                      >
                        <option value="Entry Level">Entry Level (0-2 yrs)</option>
                        <option value="Mid Level">Mid Level (2-5 yrs)</option>
                        <option value="Senior Level">Senior Level (5+ yrs)</option>
                        <option value="Lead / Principal">Lead / Principal (8+ yrs)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Target Experience Years
                      </label>
                      <input
                        type="text"
                        value={formData.experienceYears}
                        onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                        className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Required Tech Skills
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                        placeholder="Add required skill (e.g., React, TypeScript)"
                        className="flex-1 text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800"
                      />
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        className="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
                      >
                        Add
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {formData.skills.map((sk, i) => (
                        <span key={i} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-navy-800 text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Compensation */}
              {step === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Step 3: Compensation & Benefits</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Minimum Base Salary ($ / yr)
                      </label>
                      <input
                        type="number"
                        value={formData.salaryMin}
                        onChange={(e) => setFormData({ ...formData, salaryMin: Number(e.target.value) })}
                        className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Maximum Base Salary ($ / yr)
                      </label>
                      <input
                        type="number"
                        value={formData.salaryMax}
                        onChange={(e) => setFormData({ ...formData, salaryMax: Number(e.target.value) })}
                        className="w-full text-xs sm:text-sm rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Preview */}
              {step === 4 && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Step 4: Live Listing Preview</h3>
                  <div className="p-6 rounded-3xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">{formData.company} • {formData.workMode}</span>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{formData.title}</h2>
                        <p className="text-xs text-slate-500">{formData.location} • {formData.experienceYears}</p>
                      </div>
                      <span className="text-sm font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-xl">
                        ${formData.salaryMin.toLocaleString()} - ${formData.salaryMax.toLocaleString()} / yr
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {formData.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {formData.skills.map((s, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-white dark:bg-navy-900 border text-xs font-semibold">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Wizard Nav Buttons */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50"
                  >
                    Back
                  </button>
                ) : <div />}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePublish}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-ai-purple text-white text-xs font-bold shadow-lg shadow-brand-500/25 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Publish Job Listing</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
