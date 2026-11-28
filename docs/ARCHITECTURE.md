# Architecture & Technical Design Document
## Personal Developer Portfolio — Shivam Verma

**Version:** 1.0  
**Phase:** Phase 0 (Planning & Architecture)  
**File Location:** `docs/ARCHITECTURE.md`  

---

## 1. Architectural Strategy & Guiding Principles

The portfolio architecture follows a **static, client-rendered Single Page Application (SPA)** model built with modern React, TypeScript, and Vite. 

### 1.1 Invariant Architectural Principles
1. **Zero Unnecessary Infrastructure:** No custom backend server, no database, no authentication, and no third-party CMS for version 1. The portfolio operates entirely as high-performance, statically deliverable HTML, JS, CSS, and optimized static media.
2. **Strict Separation of Data & Presentation:** All project metadata, internship history, skill groups, achievements, and educational facts are modeled as strongly typed TypeScript data structures stored in `src/data/`. Components never hardcode factual content.
3. **Type Safety & Schema Integrity:** Every content structure is typed (`Project`, `ExperienceItem`, `SkillCategory`, `AchievementItem`, `EducationItem`). This prevents rendering regressions, enforces uniform formatting, and makes future additions trivial.
4. **Accessible Component Composition:** UI components are divided into atomic primitives (`Button`, `Card`, `Badge`, `Modal`), domain sections (`Hero`, `About`, `Projects`, `Experience`), and global layouts (`Navbar`, `Footer`).
5. **Deterministic Production Builds:** Zero circular dependencies, clean code-splitting, tree-shaken icons from `lucide-react`, and instant asset serving via Vercel Edge Network.

---

## 2. Proposed Technology Stack

| Layer / Domain | Technology | Version / Spec | Technical Rationale |
| :--- | :--- | :--- | :--- |
| **Runtime & Core** | **React** | `^18.3.1` | Declarative UI, ecosystem stability, robust component patterns. |
| **Language** | **TypeScript** | `^5.5.0` | Strict type checking, code maintainability, schema validation. |
| **Bundler & Dev Server**| **Vite** | `^5.4.0` | Lightning-fast HMR, optimized Rollup-based production builds. |
| **CSS & Design System** | **Tailwind CSS** | `^3.4.0` | Zero-runtime CSS, precise token mapping, purgeable utility classes. |
| **Iconography** | **Lucide React** | `^0.400.0` | Clean, accessible SVG icons with tree-shaking support. |
| **Animation (Subtle)** | **Motion for React** | `^11.0.0` | Hardware-accelerated transitions respecting `prefers-reduced-motion`. |
| **Hosting & CI/CD** | **Vercel** | Git Integration | Free tier compliance, instant edge caching, automatic preview builds. |

---

## 3. Project File Structure Proposal

```
portfolio/
├── .github/                     # Optional CI workflows (linting, build verification)
├── docs/                        # Project governance & architecture documentation
│   ├── PRD.md                   # Product Requirements Document
│   ├── DESIGN_SYSTEM.md         # Visual design tokens, typography, component specs
│   ├── ARCHITECTURE.md          # System architecture and technical design (this document)
│   └── TASKS.md                 # Detailed roadmap, task dependencies, status tracking
├── public/                      # Static assets served untouched at root
│   ├── favicon.svg              # Minimalist geometric SVG favicon
│   ├── og-image.png             # Social sharing preview image (1200x630)
│   ├── resume.pdf               # Downloadable resume asset
│   └── images/
│       ├── projects/            # Real project screenshots & pipeline diagrams
│       └── avatar.jpg           # Profile photograph (optional / verified)
├── src/
│   ├── assets/                  # Bundled assets (SVGs, icons)
│   ├── components/              # Reusable UI primitives
│   │   ├── Badge.tsx            # Tag/badge pill component
│   │   ├── Button.tsx           # Standardized button variants (primary, outline, ghost)
│   │   ├── Card.tsx             # Surface card with border and hover treatment
│   │   ├── Modal.tsx            # Accessible dialog for project case studies
│   │   ├── Navbar.tsx           # Sticky navigation header with mobile drawer
│   │   ├── Footer.tsx           # Semantic footer with verified links
│   │   └── SectionHeader.tsx    # Reusable section kicker + title + lead paragraph
│   ├── sections/                # Major homepage sections
│   │   ├── HeroSection.tsx      # Introduction, core positioning, primary CTAs
│   │   ├── AboutSection.tsx     # Narrative, engineering focus, academic context
│   │   ├── SkillsSection.tsx    # Categorized technical competencies
│   │   ├── ProjectsSection.tsx  # Featured projects grid with case study triggers
│   │   ├── ExperienceSection.tsx# Internship timeline and contributions
│   │   ├── AchievementsSection.tsx # Competitive programming & hackathon recognitions
│   │   ├── EducationSection.tsx # College, university, degree, CGPA
│   │   └── ContactSection.tsx   # Verified contact details, mailto, profile links
│   ├── data/                    # Strongly typed content source-of-truth
│   │   ├── projects.ts          # Featured projects data & case studies
│   │   ├── skills.ts            # Grouped technical skill items
│   │   ├── experience.ts        # Amdox internship details & verified scope
│   │   ├── achievements.ts      # Flipkart GRiD, CodeChef, SIH records
│   │   └── profile.ts           # Bio, social URLs, verified contact metadata
│   ├── types/                   # TypeScript interfaces & domain models
│   │   ├── project.ts           # Project, ProjectLink, CaseStudy schemas
│   │   ├── experience.ts        # Experience, Responsibilities schema
│   │   ├── skill.ts             # SkillCategory, SkillItem schema
│   │   └── profile.ts           # Developer profile schema
│   ├── hooks/                   # Custom reusable React hooks
│   │   ├── useScrollSpy.ts      # Active navigation link highlighter based on scroll
│   │   └── useReducedMotion.ts  # Fallback helper for reduced motion detection
│   ├── App.tsx                  # Main application orchestrator
│   ├── main.tsx                 # Application DOM entry point
│   └── index.css                # Tailwind directives, font imports, CSS reset
├── AGENTS.md                    # Invariants and guidelines for AI coding sessions
├── README.md                    # Project overview, planned setup, and development log
├── package.json                 # Pinned dependencies & build scripts
├── tsconfig.json                # Strict TypeScript configuration
├── tsconfig.node.json           # Vite node configuration
├── tailwind.config.js           # Design tokens, custom colors, fonts
└── vite.config.ts               # Vite bundler configuration
```

---

## 4. Domain Data Model & TypeScript Schemas

All project content is governed by strict TypeScript interfaces to guarantee that required fields (such as repository links, accurate stack tags, and contribution boundaries) cannot be omitted.

### 4.1 Project Schema (`src/types/project.ts`)

```typescript
export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'live' | 'paper' | 'demo';
  isExternal: boolean;
}

export interface CaseStudySection {
  title: string;
  content: string; // Markdown or structured text
  subsections?: { subtitle: string; details: string[] }[];
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  intendedUsers: string;
  myContribution: string[];
  systemArchitecture: string;
  technicalChallenges: {
    challenge: string;
    solution: string;
    tradeoff?: string;
  }[];
  evaluationAndMetrics?: string[];
  limitationsAndFutureWork: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: 'Full-Stack' | 'Machine Learning' | 'Systems & APIs';
  technologies: string[];
  featuredOrder: number;
  featured: boolean;
  links: ProjectLink[];
  thumbnailUrl: string;
  thumbnailAlt: string;
  verifiedStatus: {
    repoVerified: boolean;
    demoVerified: boolean;
    hasCaseStudy: boolean;
  };
  caseStudy?: ProjectCaseStudy;
}
```

### 4.2 Experience Schema (`src/types/experience.ts`)

```typescript
export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string; // e.g. "Summer 2024" or verified dates
  summary: string;
  responsibilities: string[];
  technologies: string[];
  associatedProjectId?: string; // links to Digital Certificate Platform
  attributionNote: string; // explicitly details individual vs team contribution
}
```

### 4.3 Skill Category Schema (`src/types/skill.ts`)

```typescript
export interface SkillItem {
  name: string;
  context?: string; // e.g. "DSA, algorithms" or "Spring Security"
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: SkillItem[];
}
```

---

## 5. Page Layout & Information Architecture

The homepage is organized as a single flowing narrative designed for effortless scanning:

```
┌────────────────────────────────────────────────────────┐
│  Navbar (Sticky Glassmorphic Header)                   │
│  [Logo / Name]   About  Skills  Projects  Exp  Contact │
│  [Resume CTA] [GitHub] [LinkedIn]                      │
├────────────────────────────────────────────────────────┤
│  1. Hero Section                                       │
│     - Name: Shivam Verma                               │
│     - Positioning: Full-Stack & Systems Engineer       │
│     - Primary CTA: View Projects                       │
│     - Secondary CTA: Download Resume / GitHub          │
├────────────────────────────────────────────────────────┤
│  2. About Section                                      │
│     - Technical narrative & academic background (ECE)  │
│     - Problem-solving philosophy                       │
├────────────────────────────────────────────────────────┤
│  3. Technical Skills Grid                              │
│     - 6 Categorized groups (Languages, Frontend,       │
│       Backend, Databases, AI/ML, Developer Tools)      │
├────────────────────────────────────────────────────────┤
│  4. Featured Projects (4 Shortlisted Candidates)       │
│     - Digital Certificate Verification Platform (Live) │
│     - AI Resume Screener / HireSense AI                │
│     - Amazon ML Challenge 2026 (Entity Resolution)     │
│     - Retail Inventory Management System (Spring Boot) │
├────────────────────────────────────────────────────────┤
│  5. Internship & Professional Experience               │
│     - Amdox Technologies Timeline & Verification Flow  │
├────────────────────────────────────────────────────────┤
│  6. Extracurriculars & Verified Achievements           │
│     - Flipkart GRiD 8.0 (Round 3)                      │
│     - CodeChef 2-Star                                  │
│     - SIH'25 Internal Round                            │
│     - ECSoC'26 Contribution                            │
├────────────────────────────────────────────────────────┤
│  7. Education                                          │
│     - ABES Engineering College (AKTU), ECE, CGPA: 8.62 │
├────────────────────────────────────────────────────────┤
│  8. Contact & Footer                                   │
│     - Verified Email Link, Social Links, Resume        │
│     - Copyright, Tech Stack Badge                      │
└────────────────────────────────────────────────────────┘
```

---

## 6. Case Study Presentation Strategy

To avoid heavyweight multi-page routing while maintaining deep technical credibility, project case studies are presented via an **Accessible Full-Screen Drawer / Dialog Modal**:
- **URL Hash Sync:** Clicking "Read Case Study" updates the browser hash (e.g., `#project-amazon-ml`) so links can be shared or bookmarked directly.
- **Scroll Lock & Focus Trap:** Opening a case study locks background scrolling, focuses the modal dialog, and supports `Esc` key closing.
- **Structured Sections:** Overview, Problem Statement, Shivam's Personal Contribution, System Architecture, Technical Challenges & Solutions, Evaluation & Metrics, and Limitations.

---

## 7. Asset Optimization & Management

1. **Images:** All project screenshots and diagrams are pre-scaled and saved in modern **WebP** or optimized PNG formats to guarantee load times under 300ms.
2. **Icons:** Exclusively imported from `lucide-react` on an individual named basis to allow full tree-shaking by Vite/Rollup.
3. **Resume Asset:** Stored statically at `/public/resume.pdf` with `download="Shivam_Verma_Resume.pdf"` metadata for 100% reliable local/cloud delivery.

---

## 8. Deployment & CI/CD Architecture

- **Host Platform:** Vercel (Hobby Free Tier).
- **Deployment Trigger:** Git `push` to `main` branch.
- **Build Command:** `npm run build` (`tsc && vite build`).
- **Output Directory:** `dist/`.
- **Pre-deployment Verification:**
  - Strict TypeScript check (`tsc --noEmit`).
  - Linting clean check.
  - Verification that no dead links or local file references exist.
