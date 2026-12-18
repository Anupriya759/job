# CareerBridge AI 🚀
> *"Connecting Talent with Opportunities, Intelligently."*

An AI-powered, modern, SaaS-grade job portal web app connecting **Job Seekers**, **Recruiters**, and **Administrators** with heuristic job matching, an interactive ATS resume scorer, simulated mock interview practice, and a global AI Career Assistant chatbot.

---

## 🌟 Key Features

### 👤 Multi-Role Ecosystem & Instant Switching
- **Job Seeker Portal** — Personalized AI recommendations, application pipeline (`Applied → Under Review → Shortlisted → Interview → Offer`), saved bookmarks, recruiter messaging inbox.
- **Recruiter Suite** — 5-step Job Posting Wizard, Candidate Directory (Table & Card views), interactive 6-stage Kanban recruitment pipeline (`Applied, Screening, Shortlisted, Interview, Offer, Hired`), AI candidate match breakdown.
- **Administrator Console** — Platform governance, user verification badges, salary compliance moderation, platform health telemetry.

### 🤖 Autonomous AI Career Assistant Chatbot
- Floating widget with page-context awareness — offers relevant prompts on Job Search, Job Details, Resume Builder, and Recruiter Dashboard.
- Simulated AI engine (`src/utils/aiAssistant.js`) with intent recognition for job search, ATS audit, skill roadmaps, STAR-format interview feedback, and JD optimization.
- Typing delay, markdown rendering, copy-to-clipboard, regenerate, and chat history persisted via LocalStorage.

### 📄 Interactive ATS Resume Builder
- Modular sections: Personal Info, AI-rewritten Summary, Experience, Skills, Projects, Education, Certifications.
- Real-time ATS score indicator with keyword density suggestions.
- Multiple templates (Modern Tech, Minimalist Slate, Executive Clean) with color accent pickers.
- 1-click Download PDF / Print.

### 💼 Advanced Job Search & Discovery
- Multi-facet filters: keyword, location, work mode, experience level, salary slider, skills tags.
- Sort by AI Match %, Most Recent, or Highest Salary.
- 1-click Quick Apply modal with resume selection and confetti celebration.

### 🎨 Design System
- Deep navy + royal blue + violet gradient theme, with dark/light mode toggle.
- `Ctrl + K` command palette.
- Animated KPI cards and charts via Recharts.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS + PostCSS + Autoprefixer
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Effects**: Canvas Confetti
- **Routing**: React Router DOM v6, with `vercel.json` SPA rewrite

All data (jobs, candidates, companies, interview questions) is mocked locally in `src/data/` — no backend or API keys required.

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Run the dev server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## ☁️ Deploy to Vercel

1. Push this repo to GitHub (already at `Roshni61/job`).
2. In Vercel, **Import Project** → select the repo.
3. **Framework Preset**: Vite (select manually if it defaults to "Other").
4. **Build Command**: `npm run build`
5. **Output Directory**: `dist`
6. **Install Command**: `npm install`
7. **Environment Variables**: none needed.
8. Click **Deploy**.

The included `vercel.json` rewrites all routes to `/`, so client-side routing (React Router) won't 404 on refresh or direct links.

> Tip: make sure `node_modules/` is in `.gitignore` before pushing — it doesn't need to be committed since Vercel installs dependencies during the build.

---

## 📁 Project Structure

```
src/
├── components/   # chatbot, common, dashboard, jobs, recruiter, resume
├── pages/        # Landing, Auth, Jobs, Companies, Candidate, Recruiter, Admin
├── data/         # mock jobs, candidates, companies, conversations, interview data
├── utils/        # aiAssistant.js and other helpers
├── context/      # app-wide React context
├── App.jsx
└── main.jsx
```
