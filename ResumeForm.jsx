import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, User, Briefcase, GraduationCap, Code2, Award, FolderGit2 } from 'lucide-react';

export const ResumeForm = ({ resumeData, onChange, onSuggestKeywords }) => {
  const [activeTab, setActiveTab] = useState('personal');

  const tabs = [
    { id: 'personal', name: 'Personal', icon: User },
    { id: 'summary', name: 'Summary', icon: Sparkles },
    { id: 'experience', name: 'Experience', icon: Briefcase },
    { id: 'skills', name: 'Skills', icon: Code2 },
    { id: 'projects', name: 'Projects', icon: FolderGit2 },
    { id: 'education', name: 'Education', icon: GraduationCap },
  ];

  // Helpers to update nested state
  const handlePersonalChange = (field, value) => {
    onChange({
      ...resumeData,
      personal: { ...resumeData.personal, [field]: value }
    });
  };

  const handleSummaryChange = (value) => {
    onChange({
      ...resumeData,
      summary: value
    });
  };

  const handleSkillAdd = (newSkill) => {
    if (!newSkill || !newSkill.trim()) return;
    if (!resumeData.skills.includes(newSkill.trim())) {
      onChange({
        ...resumeData,
        skills: [...resumeData.skills, newSkill.trim()]
      });
    }
  };

  const handleSkillRemove = (index) => {
    onChange({
      ...resumeData,
      skills: resumeData.skills.filter((_, i) => i !== index)
    });
  };

  const [skillInput, setSkillInput] = useState('');

  return (
    <div className="bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6">
      {/* Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 border-b border-slate-100 dark:border-slate-800">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}

      {/* 1. Personal Info */}
      {activeTab === 'personal' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={resumeData.personal.fullName || ''}
                onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Target Title
              </label>
              <input
                type="text"
                value={resumeData.personal.title || ''}
                onChange={(e) => handlePersonalChange('title', e.target.value)}
                className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={resumeData.personal.email || ''}
                onChange={(e) => handlePersonalChange('email', e.target.value)}
                className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Phone Number
              </label>
              <input
                type="text"
                value={resumeData.personal.phone || ''}
                onChange={(e) => handlePersonalChange('phone', e.target.value)}
                className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={resumeData.personal.location || ''}
                onChange={(e) => handlePersonalChange('location', e.target.value)}
                className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Portfolio Website
              </label>
              <input
                type="text"
                value={resumeData.personal.website || ''}
                onChange={(e) => handlePersonalChange('website', e.target.value)}
                className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. Summary */}
      {activeTab === 'summary' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Professional Pitch & Summary
            </label>
            <button
              onClick={() => {
                handleSummaryChange(
                  'Results-driven Frontend Engineer with 3.5+ years of experience architecting high-performance React applications, design systems, and responsive user interfaces. Proven track record reducing web bundle sizes by 38% and elevating Core Web Vitals.'
                );
              }}
              className="text-xs text-brand-600 dark:text-brand-400 font-bold hover:underline flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" /> AI Rewrite
            </button>
          </div>
          <textarea
            value={resumeData.summary}
            onChange={(e) => handleSummaryChange(e.target.value)}
            rows={5}
            className="w-full text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 leading-relaxed"
          />
        </div>
      )}

      {/* 3. Experience */}
      {activeTab === 'experience' && (
        <div className="space-y-4 animate-fadeIn">
          {resumeData.experience.map((exp, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={exp.title}
                  onChange={(e) => {
                    const newExp = [...resumeData.experience];
                    newExp[idx].title = e.target.value;
                    onChange({ ...resumeData, experience: newExp });
                  }}
                  placeholder="Job Title"
                  className="text-xs rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                />
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => {
                    const newExp = [...resumeData.experience];
                    newExp[idx].company = e.target.value;
                    onChange({ ...resumeData, experience: newExp });
                  }}
                  placeholder="Company Name"
                  className="text-xs rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={exp.duration}
                  onChange={(e) => {
                    const newExp = [...resumeData.experience];
                    newExp[idx].duration = e.target.value;
                    onChange({ ...resumeData, experience: newExp });
                  }}
                  placeholder="Duration (e.g. 2023 - Present)"
                  className="text-xs rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                />
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => {
                    const newExp = [...resumeData.experience];
                    newExp[idx].location = e.target.value;
                    onChange({ ...resumeData, experience: newExp });
                  }}
                  placeholder="Location"
                  className="text-xs rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. Skills */}
      {activeTab === 'skills' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSkillAdd(skillInput);
                  setSkillInput('');
                }
              }}
              placeholder="Add a new skill (e.g., TypeScript, Next.js, Docker)"
              className="flex-1 text-xs rounded-xl p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />
            <button
              onClick={() => {
                handleSkillAdd(skillInput);
                setSkillInput('');
              }}
              className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
            >
              Add
            </button>
          </div>

          {/* Current Skills Chips */}
          <div className="flex flex-wrap gap-2">
            {resumeData.skills.map((s, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-800 dark:text-slate-200 text-xs font-semibold"
              >
                <span>{s}</span>
                <button
                  onClick={() => handleSkillRemove(i)}
                  className="text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          {/* AI Recommended Skills to Add */}
          <div className="p-4 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/40">
            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-purple-300 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Recommended ATS Keywords to boost score:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['TypeScript', 'Next.js', 'Docker', 'GraphQL', 'Jest / Vitest', 'CI/CD'].map(rec => (
                <button
                  key={rec}
                  onClick={() => handleSkillAdd(rec)}
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-navy-900 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:bg-purple-600 hover:text-white transition-colors"
                >
                  + {rec}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. Projects */}
      {activeTab === 'projects' && (
        <div className="space-y-4 animate-fadeIn">
          {resumeData.projects.map((proj, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <input
                type="text"
                value={proj.name}
                onChange={(e) => {
                  const newProj = [...resumeData.projects];
                  newProj[idx].name = e.target.value;
                  onChange({ ...resumeData, projects: newProj });
                }}
                className="w-full text-xs font-bold rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                placeholder="Project Name"
              />
              <textarea
                value={proj.description}
                onChange={(e) => {
                  const newProj = [...resumeData.projects];
                  newProj[idx].description = e.target.value;
                  onChange({ ...resumeData, projects: newProj });
                }}
                className="w-full text-xs rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                placeholder="Project Description"
                rows={2}
              />
            </div>
          ))}
        </div>
      )}

      {/* 6. Education */}
      {activeTab === 'education' && (
        <div className="space-y-4 animate-fadeIn">
          {resumeData.education.map((edu, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => {
                  const newEdu = [...resumeData.education];
                  newEdu[idx].degree = e.target.value;
                  onChange({ ...resumeData, education: newEdu });
                }}
                className="w-full text-xs font-bold rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                placeholder="Degree"
              />
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => {
                  const newEdu = [...resumeData.education];
                  newEdu[idx].institution = e.target.value;
                  onChange({ ...resumeData, education: newEdu });
                }}
                className="w-full text-xs rounded-xl p-2.5 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800"
                placeholder="University / College"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
