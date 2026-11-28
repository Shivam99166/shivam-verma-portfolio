# Project Implementation Tasks & Roadmap
## Personal Developer Portfolio — Shivam Verma

**Version:** 1.0  
**Phase:** Phase 0 (Planning & Architecture)  
**File Location:** `docs/TASKS.md`  

---

## 1. Project Phase Overview

```
Phase 0: Planning & Requirements [CURRENT - IN REVIEW]
   │
   ▼
Phase 1: Project Foundation & Scaffolding [PENDING APPROVAL]
   │
   ▼
Phase 2: Homepage Sections & Core Components
   │
   ▼
Phase 3: Project Case Studies & Deep-Dives
   │
   ▼
Phase 4: Quality Assurance, Accessibility & Performance
   │
   ▼
Phase 5: Production Deployment & Verification
```

---

## 2. Phase-by-Phase Task Breakdown

### Phase 0: Workspace Inspection, Product Requirements & Architecture
*Status: Completed (Awaiting User Sign-Off)*

| ID | Task Description | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T0.1** | Inspect current working directory & identify existing codebase status. | None | Complete workspace inventory performed; verified empty initial folder. | `[x] Completed` |
| **T0.2** | Inspect public GitHub repositories for developer profile and featured projects. | Network access | Analyzed `Shivam99166`, `Amazon-ML-2026`, `AI-Resume-Screener`, and `digital-certificate-verification-platform`. | `[x] Completed` |
| **T0.3** | Create Product Requirements Document (`docs/PRD.md`). | T0.1, T0.2 | Complete document defining vision, personas, verified baseline, project shortlist, and scope. | `[x] Completed` |
| **T0.4** | Create Design System Specification (`docs/DESIGN_SYSTEM.md`). | None | Complete tokens for `#101114`, `#191B20`, `#93B4FF`, typography scale, component styles, and a11y rules. | `[x] Completed` |
| **T0.5** | Create System Architecture Document (`docs/ARCHITECTURE.md`). | T0.3, T0.4 | Full tech stack definition, proposed directory tree, typed TypeScript schemas, and deployment architecture. | `[x] Completed` |
| **T0.6** | Create Task Roadmap & Dependency Tracker (`docs/TASKS.md`). | T0.5 | Detailed task lists across all phases with strict acceptance criteria. | `[x] Completed` |
| **T0.7** | Create AI Pair-Programming Rules (`AGENTS.md`). | T0.3, T0.5 | Invariants, content integrity, coding rules, and constraints codified for all AI sessions. | `[x] Completed` |
| **T0.8** | Create Initial Project Readme (`README.md`). | T0.3, T0.5 | Documented project overview, planned stack, planned setup, and development status. | `[x] Completed` |
| **T0.9** | Provide Phase 0 Completion Report and request user approval before Phase 1. | T0.1 - T0.8 | Concise summary report presented without premature code execution. | `[x] Completed` |

---

### Phase 1: Project Foundation & Scaffolding
*Status: Completed (Verified via Production Build)*

| ID | Task Description | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T1.1** | Initialize React 18 + TypeScript application with Vite. | Phase 0 Approval | `package.json`, `tsconfig.json`, `vite.config.ts` created and functional. | `[x] Completed` |
| **T1.2** | Install and configure Tailwind CSS with custom design system tokens. | T1.1 | `tailwind.config.js` configures `#101114`, `#191B20`, `#93B4FF`, custom fonts, and surface colors. | `[x] Completed` |
| **T1.3** | Install approved dependencies (`lucide-react`, `framer-motion`). | T1.1 | Pinned clean installations with compatible package versions. | `[x] Completed` |
| **T1.4** | Configure typography (Inter/Geist) and base CSS reset in `src/index.css`. | T1.2 | Smooth font rendering, background canvas color `#101114`, custom scrollbar, reduced-motion rules. | `[x] Completed` |
| **T1.5** | Implement core TypeScript types (`src/types/`). | T1.1 | `project.ts`, `experience.ts`, `skill.ts`, `profile.ts` compiled with strict TypeScript without errors. | `[x] Completed` |
| **T1.6** | Create structured data layer (`src/data/`). | T1.5 | Verified data populated for projects, skills, experience, achievements, and profile links. | `[x] Completed` |
| **T1.7** | Build foundational UI primitives (`Button`, `Card`, `Badge`, `SectionHeader`). | T1.2 | Reusable components tested in isolation with visible focus rings and responsive states. | `[x] Completed` |
| **T1.8** | Verify initial dev build and type check. | T1.1 - T1.7 | `npm run build` succeeds with zero errors. | `[x] Completed` |

---

### Phase 2: Homepage Implementation
*Status: Completed (Verified via Production Build)*

| ID | Task Description | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T2.1** | Build responsive navigation header (`Navbar.tsx`). | T1.7 | Sticky header with blur backdrop, section links, active scroll spy, mobile hamburger drawer, and resume action. | `[x] Completed` |
| **T2.2** | Build Hero section (`HeroSection.tsx`). | T1.7 | Credible introduction, headline, positioning statement, "View Projects" and "Download Resume" CTAs. | `[x] Completed` |
| **T2.3** | Build About section (`AboutSection.tsx`). | T1.7 | Technical background, ECE engineering perspective, full-stack interests, and problem-solving focus. | `[x] Completed` |
| **T2.4** | Build Technical Skills section (`SkillsSection.tsx`). | T1.6, T1.7 | Categorized 6-group grid (Languages, Frontend, Backend, Databases, AI/ML, Tools) without fake percentage bars. | `[x] Completed` |
| **T2.5** | Build Featured Projects section (`ProjectsSection.tsx`). | T1.6, T1.7 | 4 Featured project cards with verified tech tags, concise summaries, repo links, demo links, and case study triggers. | `[x] Completed` |
| **T2.6** | Build Internship Experience section (`ExperienceSection.tsx`). | T1.6, T1.7 | Amdox Technologies timeline, certificate verification workflow description, and personal vs team attribution. | `[x] Completed` |
| **T2.7** | Build Achievements & Extracurriculars section (`AchievementsSection.tsx`). | T1.6, T1.7 | Flipkart GRiD 8.0, CodeChef 2-Star, SIH'25 internal, and ECSoC'26 verified records. | `[x] Completed` |
| **T2.8** | Build Education section (`EducationSection.tsx`). | T1.6, T1.7 | ABES Engineering College, AKTU, B.Tech ECE, and verified CGPA display. | `[x] Completed` |
| **T2.9** | Build Contact & Footer sections (`ContactSection.tsx`, `Footer.tsx`). | T1.6, T1.7 | Working mailto email link, GitHub/LinkedIn links, copyright, and architecture badge. | `[x] Completed` |
| **T2.10**| Integrate all sections into `App.tsx` and verify layout. | T2.1 - T2.9 | Seamless single-page scrolling, zero horizontal overflow, cohesive visual hierarchy. | `[x] Completed` |

---

### Phase 2.1: Portfolio Content Refresh & Professional Repositioning
*Status: Completed (Verified via Production Build)*

| ID | Task Description | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T2.1.1** | Reposition professional role & headline. | Phase 2 | SDE role, "I build software that solves real problems.", 3rd-year engineering student background. | `[x] Completed` |
| **T2.1.2** | Restructure project order to flagship Retail Inventory. | Phase 2 | 1. Retail Inventory (Spring Boot/React/PostgreSQL), 2. Certificate Platform, 3. HireSense AI, 4. Amazon ML 2026. | `[x] Completed` |
| **T2.1.3** | Categorize skills into 8 technical groups. | Phase 2 | Languages, Backend, Frontend, Databases, AI/ML, Developer Tools, CS Fundamentals, Application Security. | `[x] Completed` |
| **T2.1.4** | Refactor About section narrative and pillars. | Phase 2 | Emphasize backend engineering, full-stack, secure APIs, databases, applied AI, Amdox, and 300+ LeetCode DSA. | `[x] Completed` |
| **T2.1.5** | Update verified achievements with categories. | Phase 2 | Categorized: Flipkart GRiD 8.0 (Qual), CodeChef (Rating), LeetCode 300+ (Milestone), Amazon ML (Part), Adobe Hackathon (Shortlisted), SIH'25 (Shortlisted), AWS Env Hacks (Part), ECSoC'26 (Contrib). | `[x] Completed` |
| **T2.1.6** | Inspect resume.pdf status and report. | Phase 2 | Checked public/resume.pdf; confirmed missing and documented for user input. | `[x] Completed` |

---

### Phase 3: Project Case Studies & Deep-Dives
*Status: Completed (Verified via Production Build)*

| ID | Task Description | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T3.1** | Implement Accessible Modal component (`ProjectCaseStudyModal.tsx`). | Phase 2.1 | Accessible dialog with keyboard trapping, `Esc` dismiss, scroll lock, lightbox image viewing, and clean close controls. | `[x] Completed` |
| **T3.2** | Write Case Study: Retail Inventory Management System. | T3.1 | Spring Boot architecture, Spring Security JWT, PostgreSQL relational schema, multi-warehouse stock transfer, role-based dashboards, and screenshots. | `[x] Completed` |
| **T3.3** | Write Case Study: Digital Certificate Verification Platform. | T3.1 | Problem statement, JWT auth flow, QR verification lifecycle, Amdox context, personal attribution, and verified screenshots. | `[x] Completed` |
| **T3.4** | Write Case Study: HireSense AI / AI Resume Screener. | T3.1 | PDF parsing with `pdfplumber`, Groq / Llama 3 prompt engineering, skills-gap visualization, limitations, and screenshot. | `[x] Completed` |
| **T3.5** | Write Case Study: Amazon ML Challenge 2026. | T3.1 | Entity resolution problem statement, candidate blocking mechanics, feature extraction, LightGBM classifier, macro $F_{0.5}$. | `[x] Completed` |
| **T3.6** | Real Asset Integration. | T3.1-T3.5 | Integrated profile photo in Hero, linked `resume.pdf` across header/hero/contact, real project card thumbnails, and screenshot galleries. | `[x] Completed` |

---

### Phase 4: Quality Assurance, Accessibility & Performance
*Status: Completed (Verified via Production Build)*

| ID | Task Description | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T4.1** | Accessibility Audit (WCAG 2.2 AA). | Phase 3 | Keyboard navigation, focus trapping in modal/lightbox, Escape hierarchical dismissal, skip-to-content anchor, visible focus rings. | `[x] Completed` |
| **T4.2** | Responsive & Cross-Browser Audit. | Phase 3 | Tested layout across 320px, 375px, 768px, 1024px, 1440px viewports without horizontal overflow. | `[x] Completed` |
| **T4.3** | Asset & Performance Optimization. | Phase 3 | Hero profile photo optimized from 2.1MB to 105KB; project screenshots generated in WebP; code-split modal (-14kB on initial JS bundle). | `[x] Completed` |
| **T4.4** | SEO & Structured Metadata. | Phase 3 | Added OpenGraph, Twitter cards, meta descriptions, Google Fonts preconnect, and schema.org Person structured JSON-LD. | `[x] Completed` |
| **T4.5** | Production Build Validation. | Phase 3 | `tsc --noEmit` and `vite build` completed cleanly with separate chunks for modal. | `[x] Completed` |

---

### Phase 5: Production Deployment & Verification
*Status: ✅ Fully Deployed & Verified*

| ID | Task Description | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T5.1** | Prepare Git repository & documentation sync. | Phase 4 | Clean commit history, all documentation (`docs/`, `AGENTS.md`, `README.md`) updated, initial release commit `70b7aef` created. | `[x] Completed` |
| **T5.2** | Push to GitHub & connect Vercel. | T5.1 | Remote `origin` added; pushed `main` to `https://github.com/Shivam99166/shivam-verma-portfolio`; Vercel GitHub integration active. | `[x] Completed` |
| **T5.3** | Production URL Verification. | T5.2 | Live at `https://shivam-verma-portfolio-seven.vercel.app/`; Vercel edge-cached static delivery confirmed. | `[x] Completed` |
| **T5.4** | Post-deploy final configuration. | T5.3 | Canonical URL, absolute OG/Twitter image URLs, Person JSON-LD with production URL, `robots.txt`, `sitemap.xml`, README and TASKS.md updated; TypeScript and production build verified clean; committed and pushed. | `[x] Completed` |
