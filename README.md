# Shivam Verma — Personal Developer Portfolio

> **Status:** ✅ Live in Production  
> **Live URL:** [shivam-verma-portfolio-seven.vercel.app](https://shivam-verma-portfolio-seven.vercel.app/)  
> **Repository:** [github.com/Shivam99166/shivam-verma-portfolio](https://github.com/Shivam99166/shivam-verma-portfolio)  
> **Deployed:** Vercel (Automatic Git Integration)

---

## 1. Project Overview

This repository contains the architecture, design system, and upcoming implementation of the personal developer portfolio for **Shivam Verma**, an Electronics and Communication Engineering undergraduate at ABES Engineering College (AKTU) specializing in **Software Engineering, Full-Stack Web Development, and Applied Machine Learning**.

The portfolio is designed to communicate technical credibility and engineering value to technical recruiters, hiring managers, and interviewers within **30–60 seconds**. It replaces generic templates with an intentional, dark-mode, high-performance interface backed by factual project evidence.

---

## 2. Features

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

## 4. Local Setup & Development

### Prerequisites
- Node.js 18.0.0 or higher
- npm

### Setup
```bash
# 1. Clone the repository
git clone https://github.com/Shivam99166/shivam-verma-portfolio.git
cd shivam-verma-portfolio

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Run type check and production build
npm run build
```

---

## 5. Development Roadmap & Phase Status

- [x] **Phase 0 — Planning & Requirements:** PRD, Design System, Architecture, Task Roadmap, AGENTS.md
- [x] **Phase 1 — Project Foundation & Scaffolding:** Vite + React + TypeScript + Tailwind CSS + typed data layer
- [x] **Phase 2 — Homepage Implementation:** Navbar, Hero, About, Skills, Projects, Experience, Achievements, Education, Contact, Footer
- [x] **Phase 2.1 — Content Refresh & Repositioning:** SDE role, Retail Inventory flagship, 8-domain skills matrix, verified achievements
- [x] **Phase 3 — Project Case Studies:** Accessible modal, 4 deep-dive case studies, real assets (profile photo, screenshots, resume PDF)
- [x] **Phase 4 — QA, Accessibility & Performance:** WCAG 2.2 AA, responsive audit, 95% photo compression, WebP screenshots, code-split modal, SEO meta tags, structured data
- [x] **Phase 5 — Production Deployment:** Git repository initialized, pushed to GitHub, deployed on Vercel, production URL verified
- [x] **Phase 5 (Post-Deploy) — Final Configuration:** Canonical URL, absolute OG/Twitter image URLs, Person JSON-LD, robots.txt, sitemap.xml, README and docs updated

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
