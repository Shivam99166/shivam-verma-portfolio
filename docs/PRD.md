# Product Requirements Document (PRD)
## Personal Developer Portfolio — Shivam Verma

**Version:** 1.0  
**Phase:** Phase 0 (Planning & Architecture)  
**Status:** In Review  
**Target Delivery:** Phased implementation via Vite, React, TypeScript, and Tailwind CSS  

---

## 1. Executive Summary & Product Vision

### 1.1 Product Vision
To build a high-performance, minimalist, dark-themed personal developer portfolio that credibly demonstrates Shivam Verma's software engineering, machine learning, and full-stack development capabilities. 

The portfolio is designed to communicate clear technical value to hiring teams, engineering recruiters, and technical interviewers within **30–60 seconds** of landing on the page. It prioritizes factual integrity, technical depth, clean ergonomics, and production-grade frontend engineering over decorative gimmicks or AI-generated template cliches.

### 1.2 Core Philosophy & Tenets
1. **Facts Over Fluff:** Zero fabricated metrics, zero fake skill progress bars, zero animated terminal mockups with invented commands. Every project is backed by verified repository code, architectural reality, and explicit personal contribution boundaries.
2. **Speed & Clarity:** Fast first paint, instant interactive responsiveness, intuitive navigation, and direct access to source code, project case studies, and resume downloads.
3. **Engineering Credibility:** Project presentations highlight real engineering decisions—such as candidate blocking algorithms in ML, JWT authorization flows in full-stack web applications, and ATS scoring mechanics in NLP tools.
4. **Accessible & Responsive:** Built from the ground up to adhere to WCAG 2.1 AA standards, full keyboard navigability, and seamless responsiveness across mobile, tablet, and desktop viewports.

---

## 2. Target Audience & User Personas

| Persona | Primary Goal | What They Look For | Typical Time on Page |
| :--- | :--- | :--- | :--- |
| **SWE Internship Recruiter** | Rapidly screen for core qualifications, tech stack alignment, and academic/project credibility. | Clean summary, clear education/CGPA, downloadable resume, modern tech stack (React, Node, Python, C++, Java), active GitHub link. | 30–45 seconds |
| **Full-Stack Engineering Hiring Manager** | Evaluate whether the candidate understands architecture, API design, security, and component structure. | Real project case studies, database choice rationale, backend separation, clean UI/UX taste, repository quality. | 1–3 minutes |
| **Technical Interviewer / Senior Engineer** | Deep-dive into technical claims, problem-solving, and algorithmic understanding. | Modular code, genuine ML pipelines (e.g., blocking, macro F0.5 metrics), authentication lifecycles, honest limitations. | 2–5 minutes |
| **Peer Developer / Hackathon Teammate** | Review collaboration history, open-source projects, and technical curiosity. | GitHub activity, competitive programming pedigree (CodeChef, Flipkart GRiD), UI finish. | 1–2 minutes |

---

## 3. Success Criteria & KPIs

- **Discoverability:** Recruiter can locate education, tech stack, and primary projects within 5 seconds of scan.
- **Project Discovery:** 1-click access from featured cards to live demos (where live) or GitHub repositories.
- **Clear Attribution:** Every featured project unambiguously distinguishes Shivam's personal contribution from team contributions.
- **Performance:** Lighthouse performance score >= 95, Largest Contentful Paint (LCP) <= 1.5s, Cumulative Layout Shift (CLS) <= 0.05.
- **Accessibility:** 100% keyboard navigable with visible focus states, WCAG 2.1 AA color contrast compliance, screen-reader semantic landmark coverage.
- **Production Readiness:** Clean TypeScript build (`tsc --noEmit`), zero console errors, zero dead links, responsive across viewports (320px to 4K).
- **Free-Tier Hostable:** Easily deployed on Vercel without reliance on local services or paid infrastructure.

> [!NOTE]
> Success is measured by professional credibility and presentation quality. The portfolio makes no unrealistic guarantees regarding guaranteed job or interview offers.

---

## 4. Developer Profile & Verified Source of Truth

### 4.1 Verified Baseline Details
- **Full Name:** Shivam Verma
- **Academic Background:** B.Tech in Electronics and Communication Engineering (ECE), ABES Engineering College, affiliated with Dr. A.P.J. Abdul Kalam Technical University (AKTU).
- **Reported CGPA:** 8.62 *(Requires confirmation of semester/year cutoff)*
- **Primary Technical Specializations:**
  - **Languages:** C++, JavaScript, TypeScript, Python, Java
  - **Frontend:** React, Tailwind CSS, HTML5, CSS3
  - **Backend:** Node.js, Express.js, FastAPI, Spring Boot (Java)
  - **Databases:** MongoDB, PostgreSQL
  - **AI / Applied ML:** Groq API, Llama 3 8B, Scikit-learn, LightGBM / HistGradientBoosting, pdfplumber
  - **Tools & Ecosystem:** Git, GitHub, REST APIs, JWT, Vite, Vercel
- **Competitive Programming & Extracurriculars:**
  - CodeChef 2-Star *(handle to be confirmed)*
  - Flipkart GRiD 8.0 — Qualified through Round 3
  - Smart India Hackathon (SIH) 2025 — Internal Round Selection/Participation
  - ECSoC'26 (Electronics & Communication Society) — Contributor
- **Verified Profile Links:**
  - GitHub: [https://github.com/Shivam99166](https://github.com/Shivam99166)
  - LinkedIn: [https://www.linkedin.com/in/shivam-verma-907823307/](https://www.linkedin.com/in/shivam-verma-907823307/)
  - LeetCode: `Arc_4i` *(Public link to be verified)*

### 4.2 Content Requiring Explicit Confirmation (Unresolved Facts)
The following facts are **marked as pending verification** and will **not** be published as hard facts until confirmed:
1. **Primary Professional Email Address:** Must not be guessed or fabricated.
2. **Exact Graduation Year / Batch:** E.g., 2022–2026 or 2023–2027.
3. **Internship Dates & Exact Title at Amdox Technologies:** Start month/year and end month/year, exact designation (e.g., Software Engineering Intern / Full-Stack Intern).
4. **Current Status of Retail Inventory Management System Repository:** Clarify if repository is private, under a team organization, or stored locally.
5. **Resume Asset:** Need the actual `resume.pdf` to be placed in `public/resume.pdf`.

---

## 5. Featured Projects Shortlist & Analysis

Based on repository inspection conducted during Phase 0, four projects are shortlisted with the following evidence-backed profiles:

### Project 1: Digital Certificate Verification Platform
- **Repository URL:** [https://github.com/Shivam99166/digital-certificate-verification-platform](https://github.com/Shivam99166/digital-certificate-verification-platform) *(Verified)*
- **Live Demo URL:** [https://digital-certificate-verification-pl.vercel.app/](https://digital-certificate-verification-pl.vercel.app/) *(Verified in README/meta)*
- **Core Stack:** React (Vite), Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt, `html5-qrcode`, `qrcode`.
- **Project Problem:** Traditional academic/organizational certificate verification is manual, paper-heavy, and susceptible to document forgery.
- **Architectural Flow:**
  1. Organization registers/logs in via JWT-protected auth.
  2. Organization issues certificate; system generates unique cryptographic ID and embeds it into a generated QR code.
  3. Recipient accesses their certificate portal.
  4. Public verifier scans QR or enters ID; system evaluates database state (`Issued` -> `Valid` / `Revoked` / `Expired`) without requiring verifier login.
- **Personal vs Team Contribution:** Internship project at Amdox Technologies; Shivam contributed to core verification API logic, QR integration, and frontend verification interface. *(Precise team boundary to be documented in case study).*

### Project 2: AI Resume Screener (HireSense AI)
- **Repository URL:** [https://github.com/Shivam99166/AI-Resume-Screener](https://github.com/Shivam99166/AI-Resume-Screener) *(Verified)*
- **Live Demo URL:** None verified yet *(Marked as Repository-only)*
- **Core Stack:** React.js, FastAPI (Python), Uvicorn, Groq API (Llama 3 8B), `pdfplumber`, `python-dotenv`.
- **Project Problem:** Recruiters receive hundreds of resumes per posting; manual parsing and cross-comparison against job descriptions is slow and inconsistent.
- **Input-to-Output Flow:**
  1. Recruiter uploads single or batch PDF resumes along with job description text.
  2. `pdfplumber` extracts raw resume text in the FastAPI backend.
  3. Llama 3 8B (via Groq high-speed inference) analyzes candidate skills, experience, and role alignment.
  4. Backend returns structured JSON: 0–100 match score, detected matching skills, missing skills, and recruiter summary.
  5. Frontend displays circular score visualization, candidate ranking cards, and side-by-side comparison.
- **Factual Constraints:** Vector search/embeddings, PostgreSQL, and OCR are roadmap items listed in the README, NOT active features. The portfolio will describe only text extraction + Groq Llama 3 analysis.

### Project 3: Amazon ML Challenge 2026 — Business Entity Resolution
- **Repository URL:** [https://github.com/Shivam99166/Amazon-ML-2026](https://github.com/Shivam99166/Amazon-ML-2026) *(Verified)*
- **Project Type:** Competitive Machine Learning Pipeline (Replaces ThermaGuard completely).
- **Core Stack:** Python, Scikit-learn (HistGradientBoosting / LightGBM), Pandas, RapidFuzz / String distance metrics.
- **Competition Problem:** Multimodal entity resolution across independent commercial platform sources. Given reference records in Source 1 (`S1-`), identify corresponding matching business records in Source 2 (`S2-`) and Source 3 (`S3-`) amidst severe noise, abbreviations, and missing fields.
- **Engineered Pipeline:**
  1. **Preparation:** Data normalization, text cleaning, handling nulls across ~12.5M raw records.
  2. **Candidate Blocking (`03_blocking.py`):** Efficiently pruning pairwise comparisons from ~17.2 trillion potential pairs down to top-k high-probability candidate pairs.
  3. **Feature Extraction (`04_features.py`):** Pairwise string distance, token overlap, address similarity, phonetic encodings.
  4. **Model Training (`05_train.py`):** Histogram-based Gradient Boosting / LightGBM.
  5. **Threshold Optimization (`06_validate.py`):** Custom threshold tuning strictly maximizing macro-averaged $F_{0.5}$ score (precision-weighted).
- **Attribution & Claims:** Team project (3 members); Shivam implemented core blocking and feature extraction components. Local cross-validation metrics will be cited, without claiming unverified competition ranks.

### Project 4: Retail Inventory Management System
- **Repository URL:** Requiring confirmation *(No public repository found on GitHub profile; may be private or local)*.
- **Core Stack:** React, Java (Spring Boot), PostgreSQL, Spring Security, JWT.
- **Known Context:** Product & category CRUD, stock tracking, role-based access control (Admin vs User), protected Spring Security endpoints, inventory transaction logging.
- **Factual Constraints:** Will NOT be represented as a multi-tenant SaaS or production-deployed enterprise platform unless verified. Flagged as requiring repo confirmation.

---

## 6. Functional Requirements

### 6.1 Navigation Bar
- Prominent personal branding (Name: "Shivam Verma").
- Smooth navigation links: `About`, `Skills`, `Projects`, `Experience`, `Contact`.
- Action buttons: `Resume` (direct trigger/download of verified `resume.pdf`), `GitHub` icon link, `LinkedIn` icon link.
- Mobile responsive hamburger menu with accessible modal/drawer behavior.

### 6.2 Hero Section
- Direct, credible heading stating name and technical positioning (e.g., "Full-Stack Developer & Software Engineering Student").
- Concise value proposition: Building robust web architectures, scalable backend services, and applied AI systems.
- Primary CTA: "View Projects" (smooth scrolls to `#projects`).
- Secondary CTA: "Download Resume" or "GitHub Profile".
- Status indicator: Subtle badge (e.g., "Open to Software Engineering Internships").

### 6.3 About Section
- Narrative outlining engineering trajectory, passion for systems and problem-solving, and hands-on experience spanning frontend, backend, databases, and ML pipelines.
- Highlight current academic context (ECE at ABES Engineering College, AKTU).

### 6.4 Technical Skills Grid
- Categorized presentation:
  1. **Programming Languages:** C++, Python, JavaScript, TypeScript, Java, SQL
  2. **Frontend Development:** React, Vite, Tailwind CSS, HTML5, CSS3, Responsive Design
  3. **Backend & APIs:** Node.js, Express.js, FastAPI, Spring Boot, REST APIs, JWT Auth
  4. **Databases & Storage:** MongoDB, PostgreSQL, Mongoose
  5. **AI & Applied ML:** Groq / Llama 3, Scikit-learn, LightGBM, Data Blocking, NLP & Text Extraction
  6. **Developer Tools & Workflow:** Git, GitHub, Postman, Linux / Shell, Vercel
- No percentage bars or arbitrary "95% proficiency" metrics.

### 6.5 Featured Projects Section
- Filterable or orderly presentation of the 4 featured projects.
- Recommended display order:
  1. **Digital Certificate Verification Platform** (Full-stack MERN, live demo, verified internship context)
  2. **AI Resume Screener / HireSense AI** (Full-stack FastAPI + React + Applied LLM)
  3. **Amazon ML Challenge 2026** (Complex data processing, blocking, gradient boosting)
  4. **Retail Inventory Management System** (Enterprise Java Spring Boot + PostgreSQL)
- Card elements: Title, subtitle/problem summary, technology badges, key contribution takeaway, direct repository link, live demo link (if verified), and "View Case Study" trigger.

### 6.6 Experience & Internship
- Structured timeline card for **Amdox Technologies** internship.
- Responsibilities: End-to-end certificate verification workflow, QR generation and scanning integration, REST API security with JWT.
- Explicit note separating individual contributions from team scope.

### 6.7 Extracurriculars & Achievements
- Verified cards for:
  - Flipkart GRiD 8.0 — Round 3 Qualifier
  - CodeChef 2-Star Coder
  - Smart India Hackathon (SIH) 2025 — Internal Round
  - ECSoC'26 Technical Contributor

### 6.8 Education Section
- ABES Engineering College, Ghaziabad (AKTU)
- B.Tech in Electronics and Communication Engineering
- CGPA: 8.62

### 6.9 Contact & Footer
- Clear contact invitation.
- Verified email link (`mailto:`) once confirmed.
- Clickable profile links: GitHub, LinkedIn, LeetCode.
- Clean copyright, tech stack disclosure ("Built with React, TypeScript & Tailwind CSS"), and timestamp.

---

## 7. Non-Functional Requirements

### 7.1 Performance & Reliability
- Bundle size kept minimal (< 150kB gzipped initial JS chunk).
- Zero external CSS/font render-blocking issues.
- Fast, asynchronous asset loading.

### 7.2 Accessibility (a11y)
- Full compliance with WCAG 2.1 AA standards.
- Minimum 4.5:1 contrast ratio for all standard body copy against dark background (`#101114`).
- High-visibility keyboard focus rings (`focus-visible:ring-2 focus-visible:ring-[#93B4FF]`).
- Screen reader ARIA landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- Respect `prefers-reduced-motion` media queries for all CSS/Motion animations.

### 7.3 SEO & Open Graph
- Metadata: Title tag (`Shivam Verma | Software Engineer & Full-Stack Developer`), description, canonical URL.
- Open Graph tags (`og:title`, `og:description`, `og:image`, `og:type`).
- Twitter Card tags (`twitter:card`, `twitter:title`, `twitter:description`).
- Valid favicon and Web App manifest setup.

---

## 8. Out-of-Scope (Version 1)
- Custom backend server or database for portfolio visitors.
- User authentication, login, or admin CMS.
- Broken/fake contact form endpoints (email link will be used instead of non-functional forms).
- Interactive 3D Canvas / Three.js scenes that degrade mobile performance and battery life.
- Automated visitor tracking or third-party ad pixels.
- ThermaGuard project (strictly excluded per requirements).

---

## 9. Sign-off & Next Steps
Upon user approval of this PRD, the project will advance to Phase 1 foundation setup in accordance with the Task Plan in `docs/TASKS.md`.
