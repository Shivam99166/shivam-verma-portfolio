# Shivam Verma — Personal Developer Portfolio

> **Project Phase:** Phase 0 — Planning, Requirements, Design System & Architecture  
> **Status:** Architecture & Requirements Ready for Review. Implementation begins in Phase 1 upon approval.

---

## 1. Project Overview

This repository contains the architecture, design system, and upcoming implementation of the personal developer portfolio for **Shivam Verma**, an Electronics and Communication Engineering undergraduate at ABES Engineering College (AKTU) specializing in **Software Engineering, Full-Stack Web Development, and Applied Machine Learning**.

The portfolio is designed to communicate technical credibility and engineering value to technical recruiters, hiring managers, and interviewers within **30–60 seconds**. It replaces generic templates with an intentional, dark-mode, high-performance interface backed by factual project evidence.

---

## 2. Planned Features

- **Hero Section:** Concise technical positioning, headline, and primary call-to-action buttons ("View Projects", "Download Resume").
- **About Section:** Narrative on engineering trajectory, systems thinking, full-stack competencies, and academic background.
- **Technical Skills Matrix:** Categorized competencies across Languages (C++, Python, JS, TS, Java), Frontend, Backend, Databases, AI/ML, and Developer Tools — free of fake percentage meters.
- **Featured Projects Showcase:** Deep-dive presentations of 4 shortlisted candidate projects:
  1. **Digital Certificate Verification Platform:** Full-stack MERN platform with cryptographic ID and QR verification. Developed during an internship at Amdox Technologies.
  2. **AI Resume Screener (HireSense AI):** FastAPI + React application leveraging Groq/Llama 3 8B and `pdfplumber` for ATS-style candidate evaluation and ranking.
  3. **Amazon ML Challenge 2026 (Business Entity Resolution):** Scalable candidate blocking, feature extraction, and gradient boosting pipeline optimizing macro $F_{0.5}$ metric across ~12.5M noisy records.
  4. **Retail Inventory Management System:** Enterprise Java Spring Boot backend with PostgreSQL, Spring Security, and JWT role-based access control.
- **Structured Project Case Studies:** Interactive dialog/modal detailing problem statements, personal contributions, system architectures, technical tradeoffs, and limitations.
- **Internship & Experience:** Documented timeline of work at Amdox Technologies with explicit separation of personal and team scope.
- **Extracurriculars & Achievements:** Verified records for Flipkart GRiD 8.0 (Round 3 qualifier), CodeChef 2-Star coder, Smart India Hackathon (SIH'25 internal), and ECSoC'26.
- **Education:** B.Tech in Electronics & Communication Engineering from ABES Engineering College (AKTU) with reported CGPA of 8.62.
- **Contact & Action Links:** Verified email contact, downloadable resume PDF, and direct links to GitHub and LinkedIn.

---

## 3. Technology Stack

- **Framework:** React 18+ (Functional Components & Hooks)
- **Language:** TypeScript 5.5+ (Strict Type Checking)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (configured with the custom design system)
- **Icons:** Lucide React (Tree-shaken SVG icons)
- **Animations:** Motion for React / Framer Motion (Restrained transitions with reduced-motion support)
- **Deployment:** Vercel (Edge-cached static delivery)

---

## 4. Planned Setup & Development Instructions

> [!NOTE]
> The steps below are planned instructions for when the application codebase is scaffolded in Phase 1. Currently, the repository contains planning and architecture specifications.

### Prerequisites
- Node.js (version 18.0.0 or higher recommended)
- npm or pnpm

### Planned Local Setup (Phase 1+)
```bash
# 1. Clone the repository
git clone https://github.com/Shivam99166/Portfolio.git
cd Portfolio

# 2. Install dependencies (once scaffolded)
npm install

# 3. Start local development server
npm run dev

# 4. Run type check and production build
npm run build
```

---

## 5. Development Roadmap & Phase Status

- [x] **Phase 0 — Planning & Requirements:**
  - Workspace inspection & public repository analysis
  - Product Requirements Document (`docs/PRD.md`)
  - Visual Design System (`docs/DESIGN_SYSTEM.md`)
  - System Architecture & Data Models (`docs/ARCHITECTURE.md`)
  - Task Roadmap & Dependency Tracker (`docs/TASKS.md`)
  - AI Pair-Programming Rules (`AGENTS.md`)
- [x] **Phase 1 — Project Foundation & Scaffolding:**
  - Vite + React + TypeScript initialization
  - Tailwind CSS design token setup
  - Typography, base CSS, and core UI primitives
  - Strongly typed data layer scaffolding
- [x] **Phase 2 — Homepage Implementation:**
  - Navbar, Hero, About, Skills, Projects, Experience, Achievements, Education, Contact, and Footer
- [x] **Phase 2.1 — Portfolio Content Refresh & Professional Repositioning:**
  - Repositioned primary role to Software Development Engineer (SDE)
  - Retail Inventory Management System elevated to Flagship Project (Order #1)
  - Technical skills structured across 8 domains (Languages, Backend, Frontend, Databases, AI/ML, Tools, CS Fundamentals, Application Security)
  - Verified achievements categorized into qualifications, shortlists, contributions, ratings, and milestones
- [x] **Phase 3 — Project Case Studies & Deep-Dives:**
  - Accessible `ProjectCaseStudyModal` with focus trapping, `Esc` dismiss, scroll lock, and enlarged screenshot lightboxes
  - Detailed case studies for all 4 featured projects with architecture flows, engineering decisions, and personal contributions
  - Real asset integration: professional profile photo in Hero, active `resume.pdf` download across site, real screenshots for Retail Inventory, Certificate Verification, and HireSense AI
- [x] **Phase 4 — Quality Assurance & Optimization:**
  - Standardized all project asset directories to lowercase (`public/projects/`)
  - Hero profile photo compressed from 2,055 KB to 105 KB (95% reduction) with original preserved in `assets_backup/`
  - High-performance WebP screenshots generated for all project case studies (saving up to 88% bandwidth)
  - Accessible skip-to-content anchor, Tab key focus trapping, and hierarchical Escape key dismissal
  - Code-split `ProjectCaseStudyModal` via React `lazy` & `Suspense` reducing initial bundle size
  - Comprehensive SEO meta tags, OpenGraph sharing, Twitter cards, and schema.org Person JSON-LD
- [x] **Phase 5 — Production Deployment Preparation & Git Initialization:**
  - Initialized main Git repository with verified `.gitignore` exclusions
  - Committed clean release tree (`feat: launch professional software engineering portfolio`)
  - Configured zero-config Vercel build settings (`vite build`, `dist`)
  - Documented complete project handoff, maintenance workflows, and CI/CD redeployment guidelines
  - Vercel deployment, live URL verification, final review

---

## 6. Architecture & Governance Documentation

For complete technical specifications, see:
- [`docs/PRD.md`](file:///c:/Users/91900/OneDrive/Desktop/Portfolio/docs/PRD.md): Product vision, personas, scope, and acceptance criteria.
- [`docs/DESIGN_SYSTEM.md`](file:///c:/Users/91900/OneDrive/Desktop/Portfolio/docs/DESIGN_SYSTEM.md): Color tokens, typography, spacing, and accessibility rules.
- [`docs/ARCHITECTURE.md`](file:///c:/Users/91900/OneDrive/Desktop/Portfolio/docs/ARCHITECTURE.md): Technical stack, directory layout, TypeScript data models, and deployment design.
- [`docs/TASKS.md`](file:///c:/Users/91900/OneDrive/Desktop/Portfolio/docs/TASKS.md): Step-by-step task breakdown and status tracker.
- [`AGENTS.md`](file:///c:/Users/91900/OneDrive/Desktop/Portfolio/AGENTS.md): Coding rules, invariants, and guidelines for AI coding sessions.

---

## 7. License & Credits

Designed and developed by **Shivam Verma**. All rights reserved.
