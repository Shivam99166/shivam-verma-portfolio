# AGENTS.md — AI Coding Agent Guidelines & Governance

**Project:** Personal Developer Portfolio — Shivam Verma  
**Scope:** Engineering guidelines, coding conventions, architectural invariants, and content integrity rules for all current and future AI pair-programming sessions.  

---

## 1. Project Overview & Context

This repository houses the personal developer portfolio for **Shivam Verma**, an Electronics and Communication Engineering undergraduate at ABES Engineering College (AKTU) targeting **Software Engineering and Full-Stack Development Internships**.

The website is engineered as a high-performance, minimalist, dark-themed Single Page Application (SPA). Its primary objective is to communicate technical value, architecture credibility, and engineering rigor to technical recruiters and hiring managers within **30–60 seconds**.

---

## 2. Invariant Architecture Constraints

Every AI agent working on this repository **MUST** respect the following boundaries:
1. **Client-Rendered Static Portfolio Only:** Version 1 has **NO custom backend**, **NO database**, **NO user authentication**, **NO admin dashboard**, and **NO CMS**. Do not introduce Express servers, Supabase, Firebase, or PostgreSQL backends into this repository.
2. **Approved Technology Stack:**
   - **Framework:** React 18+ (Functional Components & Hooks only)
   - **Language:** TypeScript (Strict mode enabled, zero untyped `any`)
   - **Bundler:** Vite
   - **Styling:** Tailwind CSS (configured strictly to the design system in `docs/DESIGN_SYSTEM.md`)
   - **Icons:** `lucide-react` (Named imports only to ensure Rollup tree-shaking)
   - **Animation:** `framer-motion` / Motion for React (Subtle transitions only; must respect `prefers-reduced-motion`)
   - **Hosting Target:** Vercel (Free tier, Git integrated)
3. **No Unapproved Dependencies:** Do NOT install heavy 3D canvas libraries (Three.js, React Three Fiber), particle canvas scripts, large charting engines, or UI component suites (MUI, Ant Design, Chakra) without explicit user discussion and approval.

---

## 3. Content & Factual Integrity Rules

**Zero Tolerance for Fabrication:**
1. **Never Invent Information:** Do NOT invent graduation dates, employment start/end dates, contact email addresses, phone numbers, or GPA scores.
2. **Never Fabricate Metrics or Outcomes:**
   - Do not invent user counts (e.g., "Served 50,000 users").
   - Do not claim a competition win, rank, or award (e.g., Amazon ML Challenge) without verified written evidence.
   - Do not claim that a project is in production or multi-tenant unless verified by code.
3. **No Fake Design Gimmicks:**
   - **No fake skill percentages:** Never render "React: 95%" or "Python: 88%".
   - **No fake terminal simulators:** Never output simulated hacking, fake bash scripts, or canned command execution.
   - **No fake testimonials or achievement counters.**
4. **Distinguish Personal vs. Team Contributions:** In team projects (such as Amdox Technologies internship and Amazon ML Challenge), clearly state what Shivam personally engineered (e.g., candidate blocking, QR verification flows) versus team scope.
5. **ThermaGuard Exclusion:** The project `ThermaGuard` is **strictly prohibited** and must not appear anywhere in project data or homepage plans. It has been replaced by `Amazon ML Challenge 2026`.

---

## 4. Visual Design System Invariants

All styling must adhere to `docs/DESIGN_SYSTEM.md`:
- **Main Canvas Background:** `#101114`
- **Secondary Surface (Cards, Nav):** `#191B20`
- **Elevated Surface (Card Hover, Dropdowns):** `#22252C`
- **Subtle Border:** `#262930`
- **Hover/Focus Border:** `#383D48`
- **Primary Text:** `#F5F5F5`
- **Secondary Text:** `#A1A1AA`
- **Muted Text:** `#71717A`
- **Accent Blue:** `#93B4FF`
- **Accent Glow/Tint:** `rgba(147, 180, 255, 0.12)`
- **Max Content Width:** Clamped at `1,100px – 1,200px` (`max-w-5xl` or `max-w-6xl`).
- **No Neon Purple Gradients:** Prohibit fluorescent magenta/purple glowing blobs.

---

## 5. Coding Conventions & Code Quality

### 5.1 TypeScript & Type Safety
- Enable strict mode in `tsconfig.json`.
- Define all domain models in `src/types/` (`project.ts`, `experience.ts`, `skill.ts`, `profile.ts`).
- Avoid `any`. If a type is uncertain during development, use `unknown` with a type guard.
- Separate data from presentation: keep content arrays inside `src/data/` instead of hardcoding text into JSX components.

### 5.2 Component Guidelines
- Write small, single-responsibility functional components.
- Use explicit prop interfaces:
  ```typescript
  interface ProjectCardProps {
    project: Project;
    onSelectCaseStudy: (project: Project) => void;
  }
  export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelectCaseStudy }) => { ... };
  ```
- Keep repeated layout, button, and badge styles inside reusable components (`Button`, `Card`, `Badge`).
- Avoid creating excessive one-line wrapper components for trivial HTML tags.

### 5.3 Accessibility (a11y)
- Use semantic HTML tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- Every interactive element (`<button>`, `<a>`, `<input>`) must have an accessible label or text content.
- Ensure visible focus indicator rings on all interactive elements: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]`.
- All `<img>` tags must supply descriptive, meaningful `alt` text explaining the content of the image.
- Respect `prefers-reduced-motion` in all CSS and Motion transitions.

---

## 6. Safe File Modification & Execution Rules

1. **Inspect Before Changing:** Always inspect existing files with `view_file` or `grep_search` before modifying them.
2. **Never Overwrite Working Code Blindly:** When modifying existing files, use surgical edits (`replace_file_content` or `multi_replace_file_content`).
3. **Verify Build After Modifications:** After any code change, execute a production build test (`npm run build`) to ensure TypeScript compiles without errors.
4. **Keep Documentation Synchronized:** If data schemas, routes, or dependencies change, update `docs/PRD.md`, `docs/DESIGN_SYSTEM.md`, `docs/ARCHITECTURE.md`, and `docs/TASKS.md` immediately.
5. **Phase-by-Phase Discipline:** Never proceed to the next implementation phase until the current phase is validated, tested, and reviewed by the user.
