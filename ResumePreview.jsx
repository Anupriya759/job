import React from 'react';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, ExternalLink, Award, BookOpen, Briefcase, Sparkles } from 'lucide-react';

export const ResumePreview = ({ resumeData, template = 'modern', accentColor = '#2563EB' }) => {
  const { personal, summary, experience, education, skills, projects, certifications } = resumeData;

  return (
    <div
      id="resume-printable"
      className="bg-white text-slate-900 shadow-xl rounded-2xl overflow-hidden p-8 sm:p-10 font-sans border border-slate-200 min-h-[1050px] text-left transition-all"
      style={{ '--accent': accentColor }}
    >
      {/* Header Section */}
      <div className={`pb-6 border-b ${template === 'modern' ? 'border-[var(--accent)]/30' : 'border-slate-200'}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: accentColor }}>
              {personal.fullName || 'Roshni Sharma'}
            </h1>
            <p className="text-base font-bold text-slate-700 mt-0.5">
              {personal.title || 'Senior Frontend Engineer'}
            </p>
          </div>

          <div className="flex flex-col sm:items-end text-xs text-slate-600 space-y-1">
            {personal.email && (
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" style={{ color: accentColor }} /> {personal.email}
              </span>
            )}
            {personal.phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" style={{ color: accentColor }} /> {personal.phone}
              </span>
            )}
            {personal.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" style={{ color: accentColor }} /> {personal.location}
              </span>
            )}
            <div className="flex items-center gap-3 pt-1">
              {personal.website && (
                <span className="flex items-center gap-1 text-[var(--accent)] font-semibold">
                  <Globe className="w-3 h-3" /> {personal.website.replace('https://', '')}
                </span>
              )}
              {personal.github && (
                <span className="flex items-center gap-1 text-[var(--accent)] font-semibold">
                  <Github className="w-3 h-3" /> GitHub
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      {summary && (
        <div className="py-5 border-b border-slate-100">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {summary}
          </p>
        </div>
      )}

      {/* Experience Section */}
      {experience && experience.length > 0 && (
        <div className="py-5 border-b border-slate-100">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" style={{ color: accentColor }} /> Work Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{exp.title}</span>
                    <span className="text-slate-600 font-semibold ml-2">@ {exp.company}</span>
                  </div>
                  <span className="text-slate-500 font-medium">{exp.duration} • {exp.location}</span>
                </div>
                {exp.highlights && (
                  <ul className="list-disc ml-4 space-y-1 text-xs text-slate-700 leading-relaxed">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Section */}
      {skills && skills.length > 0 && (
        <div className="py-5 border-b border-slate-100">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" style={{ color: accentColor }} /> Technical Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects Section */}
      {projects && projects.length > 0 && (
        <div className="py-5 border-b border-slate-100">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
            <Award className="w-3.5 h-3.5" style={{ color: accentColor }} /> Key Engineering Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((proj, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="font-bold text-xs text-slate-900 flex items-center justify-between mb-1">
                  <span>{proj.name}</span>
                  {proj.link && (
                    <span className="text-[11px] text-[var(--accent)] font-semibold flex items-center gap-0.5">
                      Demo <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed mb-2">{proj.description}</p>
                <div className="text-[10px] font-bold text-slate-500">{proj.techStack}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5">
        {education && education.length > 0 && (
          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2.5 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" style={{ color: accentColor }} /> Education
            </h2>
            {education.map((edu, i) => (
              <div key={i} className="text-xs space-y-0.5">
                <div className="font-bold text-slate-900">{edu.degree}</div>
                <div className="text-slate-600">{edu.institution}</div>
                <div className="text-slate-400 text-[11px]">{edu.year} • GPA {edu.gpa}</div>
              </div>
            ))}
          </div>
        )}

        {certifications && certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2.5 flex items-center gap-2">
              <Award className="w-3.5 h-3.5" style={{ color: accentColor }} /> Certifications
            </h2>
            <ul className="space-y-1 text-xs text-slate-700">
              {certifications.map((cert, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: accentColor }} />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
