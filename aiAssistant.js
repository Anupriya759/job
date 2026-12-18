import { mockJobs } from '../data/mockJobs';
import { mockCandidates } from '../data/mockCandidates';

export const USER_PROFILE = {
  name: 'Roshni',
  fullName: 'Roshni Sharma',
  role: 'Frontend Developer',
  skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'SQL', 'Python', 'Git', 'REST APIs'],
  experience: '3.5 years',
  interests: ['Frontend Engineering', 'Full Stack Development', 'AI User Interfaces']
};

export const RECRUITER_PROFILE = {
  name: 'Sarah Jenkins',
  company: 'Google',
  role: 'Staff Technical Recruiter'
};

// Heuristic keyword intent matcher with realistic AI simulated delay & response formatting
export function generateAIResponse({ message, pathname = '/', userRole = 'seeker', activeJob = null }) {
  const query = message.toLowerCase().trim();

  // Recruiter Mode responses
  if (userRole === 'recruiter') {
    if (query.includes('candidate') || query.includes('find') || query.includes('talent') || query.includes('shortlist')) {
      const topCandidates = mockCandidates.slice(0, 3);
      return {
        text: `### 🎯 Top Candidate Matches for Your Open Roles\n\nI analyzed your applicant pool against your job requirements:\n\n` +
          topCandidates.map(c => `• **${c.name}** (${c.matchScore}% Match) — *${c.role}*\n  **Strengths:** ${c.strengths.join(', ')}\n  **Status:** \`${c.status}\``).join('\n\n') +
          `\n\n💡 **Recommendation:** Roshni Sharma and Alex Chen are in final review stages. Would you like me to draft an interview schedule invite?`,
        suggestions: ['Schedule interview with Roshni', 'Analyze Marcus Brody resume', 'Generate interview questions']
      };
    }

    if (query.includes('job description') || query.includes('improve') || query.includes('jd') || query.includes('write')) {
      return {
        text: `### 📝 Job Description Optimization Insights\n\nTo attract top 5% senior engineering talent, consider these ATS & candidate conversion enhancements:\n\n1. **Highlight Impact Over Laundry Lists:** Replace generic bullet points with quantified outcomes (e.g., *"Scale frontend architecture to 10M+ daily active users"*).\n2. **Include Clear Salary Transparency:** Listings with upfront salary brackets receive **47% more qualified applicants**.\n3. **Clarify Tech Stack & Growth:** Explicitly detail React, TypeScript, and microfrontend ownership.\n4. **Work Mode Policy:** Clearly state remote/hybrid flexibility and core overlap hours.`,
        suggestions: ['Post a new job now', 'View applicant pipeline', 'Find frontend candidates']
      };
    }

    if (query.includes('interview') || query.includes('question')) {
      return {
        text: `### 🎤 Suggested Technical & Culture Interview Questions\n\nHere are targeted interview questions for Senior Frontend & Full Stack candidates:\n\n1. **Technical Architecture:** *"How would you architect a real-time collaborative workspace with optimistic UI updates and offline sync?"*\n2. **Performance & Vitals:** *"Walk me through how you identify and fix layout shifts (CLS) and long rendering tasks on mobile devices."*\n3. **Collaboration:** *"Tell me about a time you had to push back on a design specification due to technical debt or performance constraints."*`,
        suggestions: ['Find best candidates', 'Review pipeline stages', 'Analyze candidate gaps']
      };
    }

    return {
      text: `Hello Sarah! 👋 I am your **Recruiter AI Copilot**.\n\nI can help you filter top applicants, benchmark salaries, refine job descriptions, and generate targeted interview questions.\n\nWhat position are we hiring for today?`,
      suggestions: ['👥 Find Best Candidates', '📝 Improve Job Description', '🎤 Generate Interview Questions', '📊 Pipeline Analytics']
    };
  }

  // Admin Mode responses
  if (userRole === 'admin') {
    return {
      text: `### 🛡️ Platform Administration AI Overview\n\nPlatform health is optimal:\n• **Active Users:** 52,430 (98.4% verified)\n• **Pending Recruiter Verifications:** 3\n• **Flagged Job Postings:** 0\n• **System Status:** 99.98% uptime with low latency.`,
      suggestions: ['Review pending recruiters', 'View platform analytics', 'Moderate job listings']
    };
  }

  // Job Seeker Mode responses

  // 1. Contextual: On Job Details Page
  if (pathname.startsWith('/jobs/') || query.includes('this job') || (activeJob && query.includes('match'))) {
    const job = activeJob || mockJobs[0];
    return {
      text: `### 📊 AI Match Analysis for **${job.title}** at **${job.company}**\n\n**Overall Compatibility: ${job.matchScore}% Match (Excellent)**\n\n#### ✅ Key Strengths:\n• Direct experience with **${job.skills.slice(0, 3).join(', ')}**\n• Strong background matching the **${job.department || 'engineering'}** team requirements\n• Proven capability building responsive, accessible web applications\n\n#### ⚠️ Potential Skill Gaps to Bridge:\n${job.missingSkills && job.missingSkills.length > 0 ? job.missingSkills.map(s => `• **${s}**: Not explicitly highlighted on your primary resume draft.`).join('\n') : '• None! Your profile covers all core requirements.'}\n\n💡 **Actionable Tip:** When applying, emphasize your work on frontend state optimization and performance tuning to maximize callback rates!`,
      suggestions: ['Quick Apply to this Job', 'Generate Cover Letter', 'Prepare Interview Questions for ' + job.company]
    };
  }

  // 2. Job Search intent
  if (query.includes('job') || query.includes('find') || query.includes('search') || query.includes('remote') || query.includes('frontend') || query.includes('react')) {
    const matchingJobs = mockJobs.filter(j => 
      j.title.toLowerCase().includes('frontend') || 
      j.title.toLowerCase().includes('react') ||
      j.workMode.toLowerCase() === 'remote'
    ).slice(0, 3);

    return {
      text: `### 🔍 Recommended Job Openings for ${USER_PROFILE.name}\n\nBased on your profile (**${USER_PROFILE.skills.slice(0, 4).join(', ')}**), here are the top curated matches:\n\n` +
        matchingJobs.map(j => `🏢 **${j.title}** — **${j.company}**\n📍 *${j.location} (${j.workMode})* • 💰 **${j.salaryDisplay}**\n✨ **Match Score:** \`${j.matchScore}%\` — *${j.matchReason}*\n[View Details & Apply](/jobs/${j.id})`).join('\n\n---\n\n') +
        `\n\nWould you like me to refine this search by remote-only, minimum salary, or specific tech stacks?`,
      suggestions: ['Show Remote only', 'Jobs above $150k', 'Analyze my match with Google', 'Prepare for technical screen']
    };
  }

  // 3. Resume Help & ATS Analysis intent
  if (query.includes('resume') || query.includes('ats') || query.includes('cv') || query.includes('score')) {
    return {
      text: `### 📄 Resume & ATS Health Audit (Score: 88/100)\n\nYour resume is well-structured and passes 92% of standard Applicant Tracking System (ATS) parsers. Here is how to take it to **95+**:\n\n#### 🚀 High-Impact Improvements:\n1. **Quantify Key Achievements:** Convert *"Built frontend features"* to *"Architected 12+ React components, reducing bundle payload by 38% and boosting page speed index by 1.2s"*.\n2. **Add Targeted High-Value Keywords:** Ensure **TypeScript**, **Next.js**, **REST APIs**, and **Jest / Playwright** appear naturally in your experience section.\n3. **Include Live Portfolio URLs:** Highlight your GitHub profile and production links for instant recruiter credibility.\n\nWould you like to customize your resume directly in our interactive **Resume Builder**?`,
      suggestions: ['Open Resume Builder', 'Recommend Keywords', 'Analyze Skill Gaps', 'Find Matching Jobs']
    };
  }

  // 4. Skills & Roadmap intent
  if (query.includes('skill') || query.includes('learn') || query.includes('gap') || query.includes('roadmap') || query.includes('next')) {
    return {
      text: `### 🧠 AI Skill Growth Roadmap for ${USER_PROFILE.role}\n\nHere is your step-by-step roadmap to level up from Mid-level to **Senior / Lead Frontend Architect**:\n\n\`\`\`mermaid\nReact Mastery -> TypeScript Strict -> Next.js SSR -> System Design & Microfrontends\n\`\`\`\n\n1. **TypeScript (Priority #1 - 2 weeks):** Generics, strict null checks, type narrowing, and typing React component props.\n2. **Next.js 15 & SSR/SSG (Priority #2 - 3 weeks):** App Router, React Server Components (RSC), and Server Actions.\n3. **Testing Suite (Priority #3 - 1 week):** Integration testing with Vitest, React Testing Library, and Playwright E2E.\n4. **System Design (Priority #4 - Ongoing):** Microfrontend architecture, CDN caching, state synchronization, and Web Vitals optimization.\n\nLearning TypeScript alone will boost your average job match score across top tech companies from **88% to 96%**!`,
      suggestions: ['Show TypeScript jobs', 'Practice React Interview Questions', 'View Salary Insights']
    };
  }

  // 5. Career Guidance & Path intent
  if (query.includes('career') || query.includes('path') || query.includes('role') || query.includes('salary') || query.includes('future')) {
    return {
      text: `### 🎯 Career Trajectory Analysis\n\nBased on current market hiring trends and your skill profile, here are 3 high-growth career paths:\n\n1. **Senior Frontend Engineer** (Match: 95%)\n   • Typical Range: **$140,000 - $210,000 / yr**\n   • Next steps: Master TypeScript, advanced state architecture, and web performance profiling.\n\n2. **Full Stack Developer** (Match: 89%)\n   • Typical Range: **$150,000 - $220,000 / yr**\n   • Next steps: Deepen Node.js, Express/Fastify, PostgreSQL, and Docker containerization.\n\n3. **AI Web Product Engineer** (Match: 86%)\n   • Typical Range: **$165,000 - $240,000 / yr**\n   • Next steps: Integrate LLM APIs, LangChain, embeddings, and prompt orchestration with React.\n\nWhich path excites you most?`,
      suggestions: ['Senior Frontend Path', 'Full Stack Path', 'AI Product Engineer Path', 'Find Jobs For Me']
    };
  }

  // 6. Interview Preparation intent
  if (query.includes('interview') || query.includes('question') || query.includes('prep') || query.includes('technical') || query.includes('behavioral')) {
    return {
      text: `### 🎤 AI Interview Preparation Coach\n\nLet's sharpen your interview readiness! Here are 3 essential questions frequently asked by companies like **Google**, **Spotify**, and **Microsoft**:\n\n#### 1. React Architecture & Performance:\n> *"Explain how React reconciliation works, why keys are essential in dynamic lists, and how you prevent unnecessary re-renders in large component trees."*\n\n#### 2. JavaScript Internals:\n> *"How does the JavaScript Event Loop handle microtasks (Promises) versus macrotasks (setTimeout)? What is the render pipeline order?"*\n\n#### 3. Behavioral (STAR Technique):\n> *"Tell me about a complex frontend bug you investigated under high pressure and how you resolved it."*\n\nWould you like me to evaluate your answer or generate more questions?`,
      suggestions: ['Explain React Reconciliation', 'Give me HR questions', 'Open Interview Prep Page', 'Explain REST vs GraphQL']
    };
  }

  // 7. Default / Conversational Greeting
  return {
    text: `Hi ${USER_PROFILE.name}! 👋\n\nI'm **CareerBridge AI**, your intelligent career partner. I can help you:\n\n• 🔍 **Discover & Match Jobs** tailored to your React and JavaScript skills\n• 📄 **Analyze your Resume & ATS Compatibility** for higher interview callbacks\n• 🧠 **Identify Skill Gaps** and provide structured learning roadmaps\n• 🎤 **Practice Technical & Behavioral Interview Questions**\n• 📊 **Explain Why You Match Specific Companies** like Google, Spotify & Netflix\n\nWhat would you like to explore today?`,
    suggestions: ['🔍 Find Jobs For Me', '📄 Analyze My Resume', '🎯 Career Guidance', '🧠 Skill Recommendations', '🎤 Interview Preparation', '📊 Explain My Job Match']
  };
}
