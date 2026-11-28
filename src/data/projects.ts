import { Project } from '../types/project';

export const projectsData: Project[] = [
  {
    id: 'retail-inventory-system',
    slug: 'retail-inventory-system',
    title: 'Retail Inventory Management System',
    tagline: 'Enterprise multi-warehouse inventory tracking with Java Spring Boot, Spring Security & PostgreSQL.',
    summary:
      'A full-stack, enterprise-grade inventory management system designed for multi-warehouse retail logistics. Features role-based access control, secure JWT authentication, stock tracking, purchase/outbound order lifecycles, and cross-warehouse stock transfer workflows.',
    category: 'Full-Stack',
    status: 'Completed',
    technologies: [
      'Java',
      'Spring Boot',
      'React',
      'PostgreSQL',
      'Spring Security',
      'JWT',
      'BCrypt',
      'Tailwind CSS',
      'REST APIs',
    ],
    featuredOrder: 1,
    featured: true,
    thumbnailUrl: '/projects/retail-inventory/admin-dashboard.webp',
    thumbnailAlt: 'Retail Inventory Management System Admin Dashboard interface preview',
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/Shivam99166/Retail-Inventory-Management-',
        type: 'github',
        isExternal: true,
      },
      {
        label: 'Web Application',
        url: 'https://retail-inventory-management-ten.vercel.app/login',
        type: 'live',
        isExternal: true,
      },
    ],
    verifiedStatus: {
      repoVerified: true,
      demoVerified: true,
      hasCaseStudy: true,
    },
    caseStudy: {
      overview:
        'An enterprise-oriented stock management system engineered to manage store inventory, supplier logistics, and role-segregated administrative workflows across multiple warehouse nodes.',
      problemStatement:
        'Retail operations require robust inventory tracking with audit trails and strict role separation to prevent shrinkage, unauthorized stock changes, and stockout errors across multiple distribution centers.',
      intendedUsers: 'Store managers, warehouse administrators, procurement teams, and inventory auditors.',
      developmentContext: 'Independent flagship engineering project; completed full-stack implementation with multi-warehouse workflows.',
      teamSize: 'Solo project (1 developer)',
      myContribution: [
        'Architected Java Spring Boot service layers with Spring Data JPA and PostgreSQL entity relationships.',
        'Configured Spring Security filter chains with stateless JWT validation and BCrypt password encryption for Admin and User roles.',
        'Developed comprehensive REST APIs for Product and Category CRUD, Warehouse management, Stock Transfers, Purchase Orders, and Outbound Orders.',
        'Implemented global exception handling (@ControllerAdvice) and transaction integrity across stock movement operations.',
        'Built modern, responsive React interface styled with Tailwind CSS, integrating authentication guard routes.',
      ],
      keyFeatures: [
        'Product & Category Lifecycle: Granular SKU tracking, categories, price points, and minimum stock alerts.',
        'Multi-Warehouse Management: Dedicated facility tracking with physical address and storage capacity records.',
        'Purchase & Outbound Orders: Complete procurement and dispatch workflows with status tracking.',
        'Cross-Warehouse Stock Transfers: Atomic stock transfers moving items between locations with transactional guards.',
        'Role-Based Dashboards: Segregated analytical Admin dashboard vs operative User inventory views.',
      ],
      systemArchitecture:
        'React frontend deployed on Vercel communicating with a Spring Boot REST API secured with stateless JWT filter chains and BCrypt password hashing, persisting into a PostgreSQL relational database.',
      architectureNodes: [
        {
          title: 'Client Layer',
          role: 'Interactive UI, state management, and protected routes',
          technologies: ['React 18', 'Tailwind CSS', 'Vite', 'React Router'],
        },
        {
          title: 'Security Layer',
          role: 'Stateless request authentication & role authorization',
          technologies: ['Spring Security 6', 'JWT (io.jsonwebtoken)', 'BCrypt'],
        },
        {
          title: 'Backend API Service',
          role: 'Domain logic, REST controllers, and exception management',
          technologies: ['Java 17+', 'Spring Boot 3', 'Spring MVC', '@ControllerAdvice'],
        },
        {
          title: 'Persistence Layer',
          role: 'Object-relational mapping and database transactions',
          technologies: ['Spring Data JPA', 'Hibernate', 'PostgreSQL', '@Transactional'],
        },
      ],
      technicalWorkflow: [
        'User submits credentials -> Spring Security filter authenticates via BCrypt and issues signed JWT bearer token.',
        'Client stores token and attaches Bearer header on all subsequent REST requests.',
        'Spring Security OncePerRequestFilter validates token signature and injects UserDetails and GrantedAuthorities.',
        'Service layer executes business rules within transactional boundaries, querying PostgreSQL via JPA repositories.',
        'Responses serialize to consistent JSON structures, with exceptions handled centrally via @RestControllerAdvice.',
      ],
      engineeringDecisions: [
        {
          topic: 'Authentication Model',
          decision: 'Stateless JWT over Session-based Cookies',
          rationale: 'Decouples the React frontend from the Spring backend, allowing independent edge deployment without sticky sessions.',
        },
        {
          topic: 'Persistence Layer',
          decision: 'PostgreSQL with JPA/Hibernate',
          rationale: 'Ensures strict foreign-key integrity between warehouses, inventory batches, and order line-items.',
        },
      ],
      technicalChallenges: [
        {
          challenge: 'Maintaining transactional consistency during cross-warehouse stock transfers.',
          solution: 'Utilized Spring @Transactional boundaries with atomic deduction and incrementation logic to prevent partial transfers.',
          tradeoff: 'Slightly higher database lock contention during concurrent peak transfer spikes.',
        },
        {
          challenge: 'Enforcing granular role-based authorization without redundant security checks.',
          solution: 'Built centralized Spring Security configuration with PreAuthorize method-level security and JWT claim validation.',
        },
      ],
      testingAndValidation: [
        'Endpoint contract verification with unit and manual integration test payloads.',
        'JWT token validation tests covering expired, malformed, and tampered token rejection.',
      ],
      verifiedResults: [
        'Frontend successfully deployed and accessible on Vercel with responsive layouts across mobile and desktop.',
        'Working authentication guard routes distinguishing unauthorized vs authenticated interface states.',
      ],
      limitationsAndFutureWork: [
        'Automated low-stock threshold alerting and PDF report generation for audit logs.',
        'Integration with third-party logistics and shipping provider webhooks.',
      ],
      screenshots: [
        {
          url: '/projects/retail-inventory/admin-dashboard.webp',
          caption: 'Admin Dashboard: Key inventory metrics, category breakdown, and total stock overview.',
          alt: 'Retail Inventory Management System Admin Dashboard view',
        },
        {
          url: '/projects/retail-inventory/user-dashboard.webp',
          caption: 'User Dashboard: Operator-level stock lookup, order queue, and inventory actions.',
          alt: 'Retail Inventory Management System User Dashboard view',
        },
        {
          url: '/projects/retail-inventory/stock-management.webp',
          caption: 'Stock Management: Item quantities, unit prices, location mapping, and status indicators.',
          alt: 'Retail Inventory Management System Stock Management view',
        },
        {
          url: '/projects/retail-inventory/warehouse-management.webp',
          caption: 'Warehouse Management: Facility registry, operational status, and capacity metrics.',
          alt: 'Retail Inventory Management System Warehouse Management view',
        },
      ],
    },
  },
  {
    id: 'digital-certificate-verification',
    slug: 'digital-certificate-verification',
    title: 'Digital Certificate Verification Platform',
    tagline: 'Tamper-evident certificate issuance & instant QR-based verification system.',
    summary:
      'A full-stack credential verification platform built during internship at Amdox Technologies enabling organizations to issue verifiable digital certificates, and third parties to publicly verify authenticity via unique identifiers or QR codes.',
    category: 'Full-Stack',
    status: 'Completed',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'QR Codes'],
    featuredOrder: 2,
    featured: true,
    thumbnailUrl: '/projects/certificate-verification/certificate-verification.webp',
    thumbnailAlt: 'Digital Certificate Verification Platform live verification interface',
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/Shivam99166/digital-certificate-verification-platform',
        type: 'github',
        isExternal: true,
      },
      {
        label: 'Live Website',
        url: 'https://digital-certificate-verification-pl.vercel.app/',
        type: 'live',
        isExternal: true,
      },
    ],
    verifiedStatus: {
      repoVerified: true,
      demoVerified: true,
      hasCaseStudy: true,
    },
    caseStudy: {
      overview:
        'A comprehensive web platform that addresses academic and corporate credential fraud by introducing verifiable digital certificate lifecycles.',
      problemStatement:
        'Traditional certificates in physical or static PDF formats are easily forged and require tedious manual HR verification with issuing bodies.',
      intendedUsers: 'Issuing organizations, credential recipients, and third-party verifiers/recruiters.',
      developmentContext: 'Internship project at Amdox Technologies (June 2026 – September 2026).',
      teamSize: 'Engineering team collaboration at Amdox Technologies',
      myContribution: [
        'Designed backend REST API routes in Node.js/Express for certificate generation, unique identifier lookup, and lifecycle transitions (Issued, Valid, Revoked, Expired).',
        'Implemented client and server QR integration using html5-qrcode for dynamic camera and file upload scanning.',
        'Engineered JWT authorization middleware with bcrypt password encryption for organization and recipient accounts.',
        'Note: Team scope encompassed organization onboarding and general frontend views; personally responsible for verification logic, QR decoding integration, and certificate status endpoints.',
      ],
      keyFeatures: [
        'Unique Credential Generation: Alphanumeric certificate identifiers coupled with encoded URL-based QR codes.',
        'Live Public Verification: Instant validity checks without requiring verifiers to create accounts or log in.',
        'Camera & File QR Scanner: Dual-mode scanner utilizing device webcams or uploaded certificate image files.',
        'Certificate Lifecycle State Machine: Transitions between Issued, Active/Valid, Revoked, and Expired states.',
        'Organization Data Isolation: Multi-organization architecture isolating issued credentials by institutional tenant.',
      ],
      systemArchitecture:
        'React client deployed on Vercel communicating with an Express.js/Node.js REST API backed by MongoDB Atlas with Mongoose schema validation.',
      architectureNodes: [
        {
          title: 'Frontend Portal',
          role: 'Public verification page, QR scanner, and issuer dashboards',
          technologies: ['React', 'Vite', 'Tailwind CSS', 'html5-qrcode'],
        },
        {
          title: 'API & Auth Gateway',
          role: 'JWT token verification, route security, and input sanitation',
          technologies: ['Node.js', 'Express.js', 'jsonwebtoken', 'bcrypt'],
        },
        {
          title: 'Certificate Services',
          role: 'Lifecycle transitions, QR payload generation, and lookup handlers',
          technologies: ['Express Routes', 'qrcode', 'UUID generators'],
        },
        {
          title: 'Document Database',
          role: 'Persistent credential records and institutional profiles',
          technologies: ['MongoDB Atlas', 'Mongoose Schemas', 'Indexes'],
        },
      ],
      technicalWorkflow: [
        'Organization issues certificate -> Backend generates unique UUID identifier and stores hashed credential metadata in MongoDB.',
        'QR code generator encodes verification URL: `domain/verify?id={certificateId}`.',
        'Verifier scans QR code via camera or enters UUID directly into public search.',
        'Backend queries MongoDB index on certificateId, checks revocation status, and returns verified credential details.',
      ],
      engineeringDecisions: [
        {
          topic: 'Verification Usability',
          decision: 'Zero-friction Public Verification Route',
          rationale: 'Third-party recruiters and employers do not need to register an account to verify a candidate\'s certificate.',
        },
        {
          topic: 'Database Selection',
          decision: 'MongoDB Document Model',
          rationale: 'Flexible schema accommodating varying certificate attributes (e.g., custom grades, fields, and issuing department details).',
        },
      ],
      technicalChallenges: [
        {
          challenge: 'Instant client-side QR scanning across varied mobile device cameras and orientations.',
          solution: 'Standardized camera stream aspect ratios and added fallback file upload QR parsing using html5-qrcode.',
          tradeoff: 'Slightly higher initial bundle size due to QR parsing library inclusion.',
        },
        {
          challenge: 'Preventing unauthorized certificate revocation or tampering across organizations.',
          solution: 'Implemented organization-scoped data isolation enforced via verified JWT claims on all mutating endpoints.',
        },
      ],
      testingAndValidation: [
        'Cross-browser camera stream tests on Chrome, Firefox, and Safari mobile viewports.',
        'Tested edge cases: revoked certificates, non-existent UUIDs, and expired credentials.',
      ],
      verifiedResults: [
        'Live deployed web application successfully verifying certificates in real time.',
        'Sub-second QR decode and verification response over standard 4G connections.',
      ],
      limitationsAndFutureWork: [
        'Bulk certificate issuance via CSV/Excel upload.',
        'Cryptographic PDF export with embedded digital signatures.',
      ],
      screenshots: [
        {
          url: '/projects/certificate-verification/certificate-verification.webp',
          caption: 'Verification Portal: Real-time public lookup confirming certificate validity and issuer identity.',
          alt: 'Digital Certificate Verification Portal live view',
        },
        {
          url: '/projects/certificate-verification/certificate-issuance.webp',
          caption: 'Certificate Issuance: Administrative panel for generating verifiable credentials with QR integration.',
          alt: 'Digital Certificate Verification Issuance Dashboard view',
        },
      ],
    },
  },
  {
    id: 'ai-resume-screener',
    slug: 'ai-resume-screener',
    title: 'HireSense AI — Resume Screener & Analyzer',
    tagline: 'ATS-style resume analyzer and skills-gap evaluation powered by FastAPI & Groq (Llama 3).',
    summary:
      'An automated candidate evaluation tool that extracts text from PDF resumes, performs deep job-description matching via Groq-accelerated Llama 3 8B, and generates structured analysis including match scores, detected skills, and missing competencies.',
    category: 'Full-Stack',
    status: 'Completed',
    technologies: ['React', 'FastAPI', 'Python', 'Groq API', 'Llama 3', 'pdfplumber', 'REST APIs'],
    featuredOrder: 3,
    featured: true,
    thumbnailUrl: '/projects/hiresense-ai/analysis-results.webp',
    thumbnailAlt: 'HireSense AI Resume analysis score and skills gap results dashboard',
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/Shivam99166/AI-Resume-Screener',
        type: 'github',
        isExternal: true,
      },
    ],
    verifiedStatus: {
      repoVerified: true,
      demoVerified: false,
      hasCaseStudy: true,
    },
    caseStudy: {
      overview:
        'A high-throughput resume evaluation engine that accelerates first-stage screening for technical recruiters by analyzing qualification alignment with structured LLM prompts.',
      problemStatement:
        'Manual candidate screening is prone to fatigue, subjective bias, and excessive latency when handling large batches of applicant resumes.',
      intendedUsers: 'Technical recruiters, hiring managers, and applicant review panels.',
      developmentContext: 'Full-stack AI integration project; tested locally with sample technical candidate profiles.',
      teamSize: 'Solo project (1 developer)',
      myContribution: [
        'Built asynchronous FastAPI backend handling multi-file PDF uploads and text extraction via pdfplumber.',
        'Engineered structured JSON prompting for Groq API (Llama 3 8B) returning match scores (0–100), detected skills, and missing competencies.',
        'Developed interactive React frontend dashboard featuring ATS-style evaluation metrics and candidate analysis cards.',
      ],
      keyFeatures: [
        'PDF Parsing Engine: Robust text extraction from multi-page resumes utilizing pdfplumber.',
        'Job-Description Alignment: Side-by-side contextual evaluation of candidate qualifications against job requirements.',
        'Groq / Llama 3 Inference: High-speed LLM processing generating structured evaluation payloads.',
        'Skills-Gap Breakdown: Explicit visual separation of matched candidate skills versus missing requirements.',
        'Match Scoring & Rationale: 0–100 match index with qualitative justification for recruiter review.',
      ],
      systemArchitecture:
        'React frontend communicating with an asynchronous FastAPI Python backend, which parses PDF resumes with pdfplumber and queries the Groq API (Llama 3 8B) in JSON mode.',
      architectureNodes: [
        {
          title: 'React Client',
          role: 'Resume drag-and-drop, job description input, and score visualization',
          technologies: ['React', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
        },
        {
          title: 'FastAPI Backend',
          role: 'Multipart upload handling, asynchronous execution, and validation',
          technologies: ['Python 3', 'FastAPI', 'Uvicorn', 'Pydantic'],
        },
        {
          title: 'Text Extraction Engine',
          role: 'PDF layout parsing, string cleanup, and whitespace normalization',
          technologies: ['pdfplumber', 'Regex tokenizers'],
        },
        {
          title: 'Groq Cloud Inference',
          role: 'High-speed Llama 3 8B LLM evaluation with strict JSON schema constraints',
          technologies: ['Groq Python SDK', 'Llama 3 8B', 'Prompt Templates'],
        },
      ],
      technicalWorkflow: [
        'Recruiter enters target job description and uploads candidate PDF resume.',
        'FastAPI backend receives multipart/form-data upload and passes byte stream to pdfplumber.',
        'Extracted text is cleansed of control characters and formatted into structured prompt context.',
        'Groq API executes Llama 3 8B model with strict JSON formatting instructions.',
        'Pydantic model parses and validates the response before returning structured evaluation data to React.',
      ],
      engineeringDecisions: [
        {
          topic: 'LLM Inference Provider',
          decision: 'Groq Cloud API over Local Ollama/HuggingFace',
          rationale: 'Groq\'s LPU architecture delivers sub-second inference latency, essential for interactive recruiter tools.',
        },
        {
          topic: 'Output Enforcement',
          decision: 'Explicit JSON-mode System Prompting with Pydantic',
          rationale: 'Guarantees the frontend receives deterministic schema keys without hallucinations or markdown syntax noise.',
        },
      ],
      technicalChallenges: [
        {
          challenge: 'Inconsistent resume formatting and varied multi-column layouts across PDF documents.',
          solution: 'Applied text cleaning and token normalization before passing context into the Llama 3 prompt.',
          tradeoff: 'Non-standard graphical elements or icons in PDFs are stripped out.',
        },
        {
          challenge: 'Enforcing deterministic, valid JSON output from LLM responses.',
          solution: 'Used strict system prompts with explicit schema keys and JSON-mode parsing validation.',
        },
      ],
      testingAndValidation: [
        'Evaluated across 20+ sample software engineering resumes against frontend and backend job descriptions.',
        'Verified graceful degradation when invalid or corrupt PDF files are uploaded.',
      ],
      verifiedResults: [
        'Demonstrated fast ~800ms average LLM inference response times via Groq hardware acceleration.',
        'Consistent schema output allowing reliable UI rendering of scores and skills.',
      ],
      limitationsAndFutureWork: [
        'AI scores provide assistive screening signals and must not replace human judgment or be treated as ground truth.',
        'Persistent candidate database with PostgreSQL for saving evaluation histories.',
        'OCR integration for non-selectable scanned image PDFs.',
      ],
      screenshots: [
        {
          url: '/projects/hiresense-ai/analysis-results.webp',
          caption: 'HireSense AI Analysis: Candidate match score, key matched strengths, and identified skill gaps.',
          alt: 'HireSense AI resume analysis results screen',
        },
      ],
    },
  },
  {
    id: 'amazon-ml-challenge-2026',
    slug: 'amazon-ml-challenge-2026',
    title: 'Amazon ML Challenge 2026 — Entity Resolution',
    tagline: 'Large-scale pairwise entity matching pipeline evaluated on macro F0.5 metric.',
    summary:
      'A competitive machine learning pipeline engineered to resolve duplicate commercial business entities across three heterogeneous, noisy data sources using candidate blocking and gradient boosting.',
    category: 'Machine Learning',
    status: 'Completed',
    technologies: ['Python', 'Scikit-learn', 'LightGBM', 'Pandas', 'Candidate Blocking', 'F0.5 Metric'],
    featuredOrder: 4,
    featured: true,
    thumbnailUrl: undefined, // Pure data pipeline - handled gracefully without broken thumbnail
    thumbnailAlt: 'Amazon ML Challenge 2026 pipeline diagram and blocking architecture',
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/Shivam99166/Amazon-ML-2026',
        type: 'github',
        isExternal: true,
      },
    ],
    verifiedStatus: {
      repoVerified: true,
      demoVerified: false,
      hasCaseStudy: true,
    },
    caseStudy: {
      overview:
        'Engineered for the Amazon ML Challenge to resolve business identity data from multiple independent sources characterized by abbreviations, missing fields, and noisy transliterations.',
      problemStatement:
        'Given reference source S1, identify all matching business entities from sources S2 and S3 amidst ~12.5M raw records and ~17.2 trillion theoretical pairs.',
      intendedUsers: 'E-commerce platform catalog teams, entity resolution researchers.',
      developmentContext: 'Amazon ML Challenge 2026 nationwide hackathon competition.',
      teamSize: 'Hackathon team entry',
      myContribution: [
        'Engineered candidate blocking rules (03_blocking.py) to drastically reduce pairwise search space to top-k candidates without sacrificing recall.',
        'Extracted string, address, token, and phonetic similarity features (04_features.py).',
        'Built cross-validation and threshold optimization routine (06_validate.py) calibrated against the competition\'s macro-averaged F0.5 metric.',
        'Note: Team entry in Amazon ML Challenge 2026; personally engineered candidate blocking algorithms, feature generation, and metric calibration routines.',
      ],
      keyFeatures: [
        'Candidate Blocking Pipeline: Reduced computational complexity by over 99.8% using multi-key inverted index blocking.',
        'Multi-Domain Feature Extraction: Jaro-Winkler, Levenshtein, token set ratios, and phonetic Soundex features.',
        'Gradient Boosted Classifiers: Trained LightGBM and HistGradientBoosting binary match classifiers.',
        'Macro F0.5 Optimization: Custom precision-weighted metric optimization maximizing competition evaluation scores.',
      ],
      systemArchitecture:
        'End-to-end Python pipeline: Raw TSV ingestion -> Normalization -> Candidate Blocking -> Feature Engineering -> HistGradientBoosting / LightGBM -> Macro F0.5 Threshold Optimization.',
      architectureNodes: [
        {
          title: 'Ingestion & Normalization',
          role: 'Text cleaning, lowercase normalization, and noise removal',
          technologies: ['Python', 'Pandas', 'Regular Expressions'],
        },
        {
          title: 'Candidate Blocking Engine',
          role: 'Inverted token indexing and geographic key pruning',
          technologies: ['Custom Python Algorithms', 'Set Intersection'],
        },
        {
          title: 'Feature Engineering',
          role: 'Synthesizing pairwise lexical, phonetic, and spatial distances',
          technologies: ['Levenshtein', 'Jaro-Winkler', 'N-gram Overlap'],
        },
        {
          title: 'Model Evaluation',
          role: 'Binary classification and precision-biased threshold tuning',
          technologies: ['LightGBM', 'Scikit-learn', 'Macro F0.5 Grid Search'],
        },
      ],
      technicalWorkflow: [
        'Raw entity records ingested from heterogeneous TSV files.',
        'Blocking step creates candidate entity pairs sharing high-probability token signatures.',
        'Pairwise feature matrix generated computing multi-dimensional string similarities.',
        'LightGBM classifier predicts matching probabilities on candidate pairs.',
        'Threshold tuning selects decision cutoff optimizing precision-weighted F0.5 evaluation metric.',
      ],
      engineeringDecisions: [
        {
          topic: 'Pair Reduction Strategy',
          decision: 'Multi-Key Inverted Index Blocking',
          rationale: 'Computing 17.2 trillion pairwise distances is computationally infeasible; blocking pruned candidate space by 99.8% while preserving recall.',
        },
        {
          topic: 'Loss & Metric Calibration',
          decision: 'Macro F0.5 Grid Search Optimization',
          rationale: 'Because F0.5 weights precision twice as heavily as recall, default 0.5 decision thresholds severely penalize false positives.',
        },
      ],
      technicalChallenges: [
        {
          challenge: 'Scalability bottleneck: ~17.2 trillion pairwise combinations impossible to compute naively in memory.',
          solution: 'Implemented multi-key blocking combining inverted token indices and geographic prefixes to prune candidate pairs.',
          tradeoff: 'Small risk of dropping true positive pairs that share zero blocking keys.',
        },
        {
          challenge: 'Precision-heavy evaluation metric (Macro F0.5 penalizes false positives heavily).',
          solution: 'Formulated a grid-search threshold tuning routine specifically calibrated against the precision-weighted F0.5 curve.',
        },
      ],
      testingAndValidation: [
        'Stratified K-Fold cross validation ensuring generalizability across entity clusters.',
        'Confusion matrix inspections tracking precision vs recall tradeoff curves.',
      ],
      verifiedResults: [
        'Successfully processed dataset within competition compute constraints.',
        'Verified blocking efficiency reducing search space by >99.8%.',
      ],
      limitationsAndFutureWork: [
        'Exploration of deep bidirectional transformer embeddings (e.g. DeBERTa) for semantic entity representations.',
      ],
      screenshots: [],
    },
  },
];
