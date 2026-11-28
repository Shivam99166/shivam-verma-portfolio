import { SkillCategory } from '../types/skill';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code',
    skills: [
      { name: 'C++', context: 'DSA, Problem Solving & OOP' },
      { name: 'Java', context: 'Spring Boot, Collections, Multi-threading' },
      { name: 'Python', context: 'FastAPI, ML Pipelines, Automation' },
      { name: 'JavaScript', context: 'ES6+, Async/Await, DOM' },
      { name: 'TypeScript', context: 'Strict Types, Interfaces, Generics' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    iconName: 'Server',
    skills: [
      { name: 'Spring Boot', context: 'Enterprise REST Services, JPA' },
      { name: 'Spring Security', context: 'Stateless Auth & Filter Chains' },
      { name: 'FastAPI', context: 'Asynchronous Python Web APIs' },
      { name: 'Node.js', context: 'Event-driven Runtime & Async I/O' },
      { name: 'Express.js', context: 'REST Endpoints & Middleware' },
      { name: 'REST APIs', context: 'Contract Design, Status Codes, JSON' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconName: 'Layout',
    skills: [
      { name: 'React.js', context: 'Functional Components & Custom Hooks' },
      { name: 'Tailwind CSS', context: 'Utility-first Responsive UI' },
      { name: 'HTML5', context: 'Semantic Document Architecture' },
      { name: 'CSS3', context: 'Flexbox, Grid & Modern Styling' },
      { name: 'Vite', context: 'Optimized Bundling & HMR' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'Database',
    skills: [
      { name: 'PostgreSQL', context: 'Relational Modeling & Foreign Keys' },
      { name: 'MongoDB', context: 'Document Store & Aggregation' },
      { name: 'SQLite', context: 'Embedded Relational Testing' },
      { name: 'SQL', context: 'Complex Queries, Joins & Indexing' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    iconName: 'Cpu',
    skills: [
      { name: 'LLM Integration', context: 'Prompt Engineering & JSON Mode' },
      { name: 'Groq API', context: 'High-speed Llama 3 Inference' },
      { name: 'Feature Engineering', context: 'Text, Phonetic & Spatial Features' },
      { name: 'Entity Resolution', context: 'Candidate Blocking & Matching' },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    iconName: 'Wrench',
    skills: [
      { name: 'Git', context: 'Version Control & CLI' },
      { name: 'GitHub', context: 'Collaboration, PRs & Code Review' },
      { name: 'Docker', context: 'Containerization & Isolation' },
      { name: 'Maven', context: 'Java Dependency & Build Lifecycle' },
      { name: 'Vercel', context: 'Frontend Continuous Deployment' },
      { name: 'Render', context: 'Cloud Web Service Hosting' },
    ],
  },
  {
    id: 'computer-science',
    title: 'Computer Science Fundamentals',
    iconName: 'Terminal',
    skills: [
      { name: 'Data Structures', context: 'Trees, Graphs, Heaps, Arrays' },
      { name: 'Algorithms', context: 'Sorting, Searching, DP, Greedy' },
      { name: 'OOP', context: 'Encapsulation, Polymorphism, Abstraction' },
      { name: 'DBMS', context: 'ACID Properties, Normalization, Transactions' },
    ],
  },
  {
    id: 'application-security',
    title: 'Application Security',
    iconName: 'Shield',
    skills: [
      { name: 'JWT', context: 'Token Issuance, Verification & Expiry' },
      { name: 'RBAC', context: 'Role-based Access Control (Admin/User)' },
      { name: 'BCrypt', context: 'Salted Password Hashing' },
      { name: 'Authentication', context: 'Credential Validation & Sessions' },
      { name: 'Authorization', context: 'Endpoint & Route Guarding' },
    ],
  },
];
